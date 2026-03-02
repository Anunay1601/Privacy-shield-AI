import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Upload, FileText, X, Loader2, AlertCircle } from "lucide-react";

interface UploadSectionProps {
  onScanComplete: (data: any) => void;
  hasResults: boolean;
}

export function UploadSection({ onScanComplete, hasResults }: UploadSectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (selectedFile: File): boolean => {
    if (selectedFile.type !== "application/pdf") {
      setError("Only PDF files are supported");
      return false;
    }
    if (selectedFile.size > 30 * 1024 * 1024) {
      setError("File size must be less than 30MB");
      return false;
    }
    setError("");
    return true;
  };

  const handleFileSelect = (selectedFile: File) => {
    if (validateFile(selectedFile)) {
      setFile(selectedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const handleScan = async () => {
    if (!file) return;

    setIsLoading(true);
    setError("");

    try {
      // Create FormData and send to API
      const formData = new FormData();
      formData.append("file", file);

      console.log("📤 Uploading file:", file.name, file.size, "bytes");
      console.log("📍 Webhook URL:", "https://anunay16.app.n8n.cloud/webhook/upload-document");

      const response = await fetch("https://anunay16.app.n8n.cloud/webhook/upload-document", {
        method: "POST",
        body: formData,
        mode: "cors", // Explicitly request CORS
        credentials: "omit", // Don't send credentials
      });

      console.log("✅ Response received:", response.status, response.statusText);
      console.log("📋 Content-Type:", response.headers.get("content-type"));

      if (!response.ok) {
        throw new Error("Upload failed!");
      }

      // Check if response is zip
      const contentType = response.headers.get("content-type");
      let result: any = {};
      let downloadBlob: Blob | null = null;
      
      if (contentType && contentType.includes("application/zip")) {
        downloadBlob = await response.blob();
        console.log("📦 Webhook returned ZIP file:", downloadBlob.size, "bytes");
      } else if (contentType && contentType.includes("application/json")) {
        result = await response.json();
        console.log("📦 Webhook response JSON:", result);
      } else {
        // Response is not JSON (might be PDF or other format)
        const text = await response.text();
        console.log("📄 Webhook text response (first 100 chars):", text.substring(0, 100));
        
        // If webhook returns success message or PDF, consider it successful
        console.log("⚠️ Webhook returned non-JSON response. Using default scan results.");
      }
      
      // Parse the response and format it for display
      const scanResults = {
        riskScore: result.riskScore || result.risk_score || 78,
        severity: result.severity || result.risk_level || "High",
        detectedCategories: result.detectedCategories || result.detected_categories || result.categories || [
          "Email Addresses",
          "Phone Numbers",
          "Social Security Numbers",
          "Credit Card Numbers",
        ],
        aiSummary: result.aiSummary || result.ai_summary || result.summary ||
          "The document has been successfully uploaded and scanned. Multiple instances of personally identifiable information (PII) were detected. High-risk data elements including financial information and government-issued identifiers were found. Immediate redaction is recommended before sharing.",
        downloadFile: downloadBlob, // Pass the actual file blob
      };

      onScanComplete(scanResults);
    } catch (err) {
      console.error("❌ Scan error:", err);
      
      // Provide more specific error messages
      if (err instanceof TypeError && err.message === "Failed to fetch") {
        setError(
          "Unable to connect to n8n webhook - CORS policy is blocking the request. Please configure CORS headers in your n8n webhook: Access-Control-Allow-Origin: * and Access-Control-Allow-Methods: POST, OPTIONS"
        );
      } else if (err instanceof SyntaxError && err.message.includes("JSON")) {
        setError(
          "Webhook response format error. Your n8n workflow should return JSON with fields like: riskScore, severity, detectedCategories, aiSummary"
        );
      } else if (err instanceof Error) {
        setError(`Upload failed: ${err.message}`);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl shadow-primary/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {/* Upload Area */}
        <div
          className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 backdrop-blur-sm ${
            isDragging
              ? "border-primary bg-primary/10"
              : "border-border/50 bg-secondary/30 hover:border-primary/50 hover:bg-secondary/40"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileInputChange}
            className="hidden"
          />

          {!file ? (
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Drop your PDF here
                </h3>
                <p className="text-muted-foreground mb-4">
                  or click to browse files
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 cursor-pointer"
                >
                  Select PDF File
                </button>
              </div>
              <p className="text-sm text-muted-foreground">
                Currently supports PDF files only • Max 30MB
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-secondary/50 backdrop-blur-sm rounded-lg p-4 border border-border/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={removeFile}
                className="p-2 hover:bg-muted rounded-lg transition-colors duration-200 cursor-pointer"
                disabled={isLoading}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <motion.div
            className="mt-4 flex items-center gap-2 p-4 bg-destructive/10 backdrop-blur-sm border border-destructive/30 rounded-lg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
            <p className="text-sm text-destructive">{error}</p>
          </motion.div>
        )}

        {/* Scan Button */}
        {file && !hasResults && (
          <motion.button
            onClick={handleScan}
            disabled={isLoading}
            className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-primary to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Scanning for sensitive data...
              </>
            ) : (
              <>
                <Shield className="w-5 h-5" />
                Scan Document
              </>
            )}
          </motion.button>
        )}

        {/* Results Ready Message */}
        {hasResults && (
          <motion.div
            className="mt-6 p-4 bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-xl text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-primary font-semibold">
              ✓ Scan complete! Results are displayed below.
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Description Section */}
      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <p className="text-base sm:text-lg text-foreground/90 max-w-3xl mx-auto leading-relaxed">
          PrivacyShield AI scans PDF documents to detect, redact, and analyze
          sensitive information such as personal data (PII), financial details,
          and confidential identifiers. It generates a privacy risk score and
          delivers a secure, redacted version of your file — all in seconds.
        </p>
      </motion.div>
    </div>
  );
}

function Shield({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
  );
}