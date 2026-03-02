# 🔐 PrivacyShield AI (n8n-Powered Document Security Agent)

An intelligent, fully automated AI-powered PDF privacy scanner built using n8n workflow automation, AI APIs, and a modern SaaS-style frontend.
This system allows users to upload a PDF document and instantly receive a redacted version, a privacy risk score, and a structured security report — all generated automatically through an orchestrated backend pipeline.

🌐 Live Demo:
👉 https://privacy-shield-ai.vercel.app/


## ✨ Features

* **AI-Powered Sensitive Data Detection**
  Uses an AI model to identify PII(Personal Identifiable Information), financial data, and confidential identifiers within PDF documents.

* **Automated Redaction Engine**
Generates a privacy-safe redacted version of the uploaded file.

* **Risk Scoring System**
Calculates a structured privacy risk score (Low / Medium / High).

* **Downloadable Security Package**
Returns a ZIP file containing:
  * Redacted PDF
  * Structured JSON security report

* **Modern SaaS Frontend**
Responsive UI with file validation, loading states, and secure binary handling.

⚠️ Currently supports **PDF files only**



## 🛠 Tech Stack
**Backend Automation**
* **n8n** (Workflow Orchestration)
* AI API Integration (Sensitive data detection)
* Binary file processing & ZIP generation

**Frontend**
* Next.js 14 (App Router)
* React
* Tailwind CSS
* Fetch API (multipart/form-data handling)
* Deployed on Vercel

**Deployment**
* Vercel (Frontend)
* n8n (Cloud)

## ⚙️ How the Architecture Works
The backend operates as a multi-step automated workflow inside n8n:
1. **Webhook Trigger:** Receives a POST request containing the uploaded PDF file.
2. **Document Processing:** Extracts and prepares document content for AI analysis.
3. **AI Analysis Node:**
   Prompts the AI model to:
   * Detect sensitive information
   * Categorize detected data
   * Generate structured JSON output
   * Assign a privacy risk score
   * Tells about the severity
4. **Redaction & Packaging:**
   * Creates a redacted version of the document
   * Generates a structured JSON security report
   * Packages both into a ZIP file
5. **Webhook Response:** Returns the binary ZIP file back to the frontend for download.

This workflow functions as an automated **document security agent**, handling analysis and redaction without manual intervention.

## 🚀 How to Run This Project
### 1️. Setup n8n:
* Import the PrivacyShield AI.json file into your n8n workspace.
* Add your AI API key in the relevant node.
* Activate the workflow.
* Copy the **Production Webhook URL.**

### 2. Connect the Frontend:
* Open the project folder.
* Locate the API endpoint configuration (/api/scan or webhook URL).
* Paste your n8n Production Webhook URL.
* Run locally:
  npm install
  npm run dev
Or deploy to Vercel for production.

## 💡 Key Engineering Concepts Demonstrated
* Multipart file upload handling
* Binary response processing (ZIP download via blob)
* AI prompt structuring & structured JSON parsing
* Workflow automation using n8n
* Full-stack integration (Frontend ↔ Automation Backend)
* Production deployment & environment configuration

## 🔮 Future Improvements
PrivacyShield AI was built as a full-stack learning project to explore:
* AI-driven document analysis
* Backend workflow orchestration
* Secure file processing
* SaaS-style frontend design
* End-to-end deployment

## 👨‍💻 About the Author
Built by **Anunay Chhapre** Passionate about Computer Science, Artificial Intelligence, Machine Learning, and building automated AI Agents.

LinkedIn: https://www.linkedin.com/in/anunay-chhapre-3a3b7a331/


  
