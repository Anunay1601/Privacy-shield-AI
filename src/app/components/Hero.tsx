import { motion } from "motion/react";
import { FileText, Scan, Shield, Lock } from "lucide-react";

export function Hero() {
  return (
    <div className="relative pt-32 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Background gradient effects */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-20 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]"
          animate={{
            x: [0, -30, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-500/15 rounded-full blur-[120px]"
          animate={{
            x: [0, 40, 0],
            y: [0, -40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-primary/10 border border-primary/30 rounded-full backdrop-blur-sm">
            <FileText className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">PDF Only</span>
          </div>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-br from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          AI-Powered PDF Privacy Scanner
        </motion.h1>

        <motion.div
          className="flex items-center justify-center gap-3 text-primary flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-2">
            <Scan className="w-5 h-5" />
            <span className="font-semibold">Scan</span>
          </div>
          <span className="text-muted-foreground">•</span>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="font-semibold">Detect</span>
          </div>
          <span className="text-muted-foreground">•</span>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            <span className="font-semibold">Redact</span>
          </div>
          <span className="text-muted-foreground">•</span>
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            <span className="font-semibold">Secure your PDFs with AI</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}