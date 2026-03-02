Build a modern SaaS-style frontend for an AI-powered Document Privacy Scanner.

IMPORTANT:
- Only PDF files are supported.
- Do NOT allow DOCX or other file types.
- Show clear message: "Currently supports PDF files only."

Tech stack:
- Next.js 14 (App Router)
- React
- Tailwind CSS
- Fully responsive
- Clean, minimal, professional design
- Soft shadows, rounded-xl cards
- Light theme with subtle gradient background

App Purpose:
Users upload a PDF file, the system scans and redacts sensitive data, calculates a privacy risk score, and returns a downloadable ZIP file containing:
1) Redacted PDF
2) JSON security report

UI Structure:

1) Navbar
- Logo: "PrivacyShield AI"
- Right side: GitHub button

2) Hero Section
- Large headline:
  "AI-Powered PDF Privacy Scanner"
- Subtext:
  "Automatically detect, redact, and analyze sensitive data in PDF documents."
- Highlight badge:
  "PDF Only"

3) Upload Section (Main Card)
- Drag and Drop PDF area
- Accept only .pdf files
- File validation (show error if not PDF)
- Display selected file name
- Scan button
- Loading animation with text:
  "Scanning for sensitive data..."

4) Results Section (Appears after scan)
Display:
- Risk Score (big circular progress style)
- Severity badge (Low / Medium / High with color coding)
- Detected Categories (chips)
- AI Summary (clean paragraph box)
- Download Button:
  "Download Redacted Package"

5) Footer
- Short disclaimer:
  "This tool is for demonstration purposes."
- Built with n8n + Google Gemini

Functional Requirements:

- On upload, send POST request to:
  /api/scan
- Content-Type: multipart/form-data
- Field name: file

- Handle binary response (ZIP file)
- Automatically trigger file download
- Show error message if:
  - File is not PDF
  - File size exceeds limit
  - Server error

UX Requirements:

- Disable scan button while processing
- Smooth animations (framer-motion)
- Mobile responsive
- Professional color palette (slate + indigo)
- No clutter
- Clean enterprise look

Design Inspiration:
Modern SaaS landing pages like Stripe or Vercel.

Make the UI look production-ready, not like a demo.