# 🔍 DarkWeb Drishti (डार्कवेब दृष्टि)

> **"दृष्टि जो अंधेरे में भी देखे"** — Vision that sees even in darkness.

India's first multilingual dark web threat intelligence platform that detects, translates, and analyzes leaked Indian PII (Aadhaar, PAN, phone numbers, UPI IDs) from regional-language data dumps — completely invisible to global SIEM and OSINT tools.

![DarkWeb Drishti](https://img.shields.io/badge/Status-Live-brightgreen) ![Sarvam AI](https://img.shields.io/badge/Powered%20By-Sarvam%20AI-blue) ![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🎯 Problem Statement

Global threat intelligence tools miss **90%+ of India-targeted leaks** because leaked data dumps are increasingly posted in **Hindi, Tamil, Telugu, Bengali, Kannada** and other regional languages. DarkWeb Drishti bridges this critical gap.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                 DarkWeb Drishti UI                   │
│            (React + Vite + Tailwind CSS)             │
├───────────┬──────────────┬──────────────────────────┤
│ Dashboard │ Breach Scanner│   Alerts Page            │
│ (Stats &  │ (3-Step      │   (Regional Language     │
│  Charts)  │  Pipeline)   │    Alert Generation)     │
└─────┬─────┴──────┬───────┴────────┬─────────────────┘
      │            │                │
      ▼            ▼                ▼
┌─────────────────────────────────────────────────────┐
│              Express.js Backend (Port 3001)          │
├──────────────┬───────────────┬───────────────────────┤
│ /identify-   │ /translate    │ /analyze-breach       │
│  language    │               │ /generate-alert       │
└──────┬───────┴───────┬───────┴───────┬───────────────┘
       │               │               │
       ▼               ▼               ▼
┌──────────────────────────────────────────────────────┐
│                   Sarvam AI APIs                     │
├──────────────┬───────────────┬────────────────────────┤
│  Text LID    │  Translate    │  Chat Completions      │
│ /text-lid    │  /translate   │ /v1/chat/completions   │
│              │               │  (sarvam-105b-         │
│              │               │   conversations)       │
└──────────────┴───────────────┴────────────────────────┘
```

## 🤖 Sarvam AI APIs Used

| # | API | Endpoint | Purpose |
|---|-----|----------|---------|
| 1 | **Language Identification** | `POST /text-lid` | Detects if leaked content is in Hindi, Tamil, Telugu, Bengali, Kannada, or 10+ other Indian languages |
| 2 | **Translation** | `POST /translate` | Translates regional-language PII dumps to English for standardized analysis |
| 3 | **Chat Completions (LLM)** | `POST /v1/chat/completions` | Analyzes translated breach data using `sarvam-105b-conversations` model to extract PII, classify severity, and generate threat assessments |

### API Integration Details

- **Language Identification**: Accepts up to 950 characters of text, returns `language_code` (e.g., `hi-IN`, `ta-IN`, `bn-IN`) and `script_code`
- **Translation**: Chunks text into 900-char segments, translates from detected language → English (`en-IN`), with formal mode and preprocessing enabled
- **Chat Completions**: Uses `sarvam-105b-conversations` model with structured system prompts to return JSON with severity scores, PII extraction, sector analysis, and bilingual alerts

## ✨ Features

- **🔍 3-Stage Threat Pipeline**: Language Detection → Translation → AI Analysis
- **🌐 12+ Indian Languages**: Hindi, Tamil, Telugu, Bengali, Kannada, Malayalam, Marathi, Gujarati, Odia, Punjabi, Assamese, Urdu
- **🛡️ PII Detection**: Aadhaar numbers, PAN cards, phone numbers, emails, bank accounts, UPI IDs, names, addresses
- **📊 Real-time Dashboard**: Live threat statistics, severity distribution charts, and recent scan history
- **🚨 Regional Alerts**: Generate cybersecurity alerts in any Indian language for affected businesses
- **🎨 Cyberpunk UI**: Premium dark theme with neon accents, glassmorphism, and radar animations

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Sarvam AI API Key ([Get one here](https://www.sarvam.ai/))

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/DarkWeb-Drishti.git
cd DarkWeb-Drishti

# Install dependencies
npm install --legacy-peer-deps

# Create .env file
echo "SARVAM_API_KEY=your_sarvam_api_key_here" > .env

# Start both frontend & backend
npx concurrently "node --watch server/index.js" "npx vite --port 5173"
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
DarkWeb-Drishti/
├── server/
│   └── index.js              # Express backend with 4 API routes
├── src/
│   ├── api/
│   │   └── sarvamClient.js   # Frontend API client
│   ├── context/
│   │   └── ThreatContext.jsx  # Global threat state management
│   ├── pages/
│   │   ├── Dashboard.jsx      # Stats & charts dashboard
│   │   ├── BreachScannerPage.jsx  # 3-step analysis pipeline
│   │   └── AlertsPage.jsx    # Regional alert generation
│   ├── App.jsx               # Router & layout
│   ├── App.css               # Global styles & animations
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js            # Vite + Tailwind + proxy config
├── package.json
└── .env                      # SARVAM_API_KEY (not in repo)
```

## 🖥️ Screenshots

### Dashboard
Real-time threat monitoring with severity charts and scan statistics.

### Breach Scanner
Paste leaked data → detect language → translate → AI analysis in 3 steps.

### Alerts Page
Generate cybersecurity alerts in Hindi, Tamil, Telugu, and 9+ languages.

## 🔒 Security Notes

- **No real dark web scraping**: This is a demonstration/analysis tool. Users paste sample data manually.
- **API key is server-side only**: The Sarvam API key never reaches the browser.
- **`.env` is gitignored**: Your API key stays local.
- **All data is ephemeral**: No database — nothing is stored permanently.

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| AI/ML | Sarvam AI (LID, Translate, LLM) |
| Charts | Recharts |
| Routing | React Router v7 |

## 📄 License

MIT License — See [LICENSE](LICENSE) for details.

## 👨‍💻 Author

**SHIV** — Built for the Sarvam AI Hackathon

---

*DarkWeb Drishti is a hackathon project demonstrating how Sarvam AI's Indic language APIs can be used for cybersecurity threat intelligence. It does not connect to actual dark web sources.*
