# DarkWeb Drishti: Architecture & Security Overview

## 1. Introduction
**DarkWeb Drishti** (डार्कवेब दृष्टि) is a full-stack threat intelligence platform designed to address a critical blind spot in modern cybersecurity: the exposure of Indian Personally Identifiable Information (PII) on the dark web in regional Indian languages. 

Global Security Information and Event Management (SIEM) and Open-Source Intelligence (OSINT) tools primarily focus on English and Latin scripts. DarkWeb Drishti leverages Sarvam AI's advanced language models to detect, translate, and analyze threat data in languages like Hindi, Tamil, Telugu, and Bengali.

## 2. End-to-End Architecture
The application follows a modern decoupled client-server architecture.

### Frontend (Client-Side)
- **Framework:** React 18, Vite
- **Styling:** Tailwind CSS v4, Lucide React (Icons)
- **State Management:** React Context API (`BreachContext`)
- **Key Components:**
  - **Dashboard:** Provides a high-level overview of the threat landscape using `recharts` for data visualization and a custom SVG heatmap of India.
  - **Breach Scanner:** The core interactive pipeline interface where data is ingested and analyzed.
  - **Alert Generator:** A multilingual notification engine to alert affected parties.

### Backend (Server-Side)
- **Environment:** Node.js, Express
- **Responsibilities:**
  - **API Gateway:** Acts as a secure proxy to the Sarvam AI APIs, ensuring the `SARVAM_API_KEY` is never exposed to the client browser.
  - **Chunking Logic:** Handles API rate limits and token limits by breaking large text dumps into manageable chunks (e.g., 950 characters for Language ID, 900 characters for Translation) before sending them to Sarvam AI.
  - **Prompt Engineering:** Constructs the system and user prompts required to instruct the Sarvam LLM to act as a threat intelligence analyst.

## 3. Behind the Scenes: The Sarvam AI Pipeline
The core of DarkWeb Drishti is a sequential 3-step AI pipeline powered by Sarvam AI.

1. **Language Identification (`/text-lid`):** 
   - When raw data is pasted, the backend sends a chunk to the Sarvam Language ID API.
   - It identifies the exact regional language (e.g., `hi-IN` for Hindi) and the script used (e.g., Devanagari).

2. **Translation (`/translate`):**
   - If the detected language is not English, the backend chunks the text and translates it into English (`en-IN`) using Sarvam's translation API in `formal` mode with `enable_preprocessing` activated.
   - This normalizes the data, making it easier for the LLM to process and extract specific entities.

3. **PII Extraction & Threat Analysis (`/chat/completions`):**
   - Both the original regional text and the translated English text are fed into the `sarvam-m` LLM.
   - A strict System Prompt instructs the model to extract Indian-specific PII (Aadhaar, PAN, UPI IDs, etc.), classify the severity (CRITICAL, HIGH, MEDIUM, LOW), estimate victims, and output the result strictly in a structured JSON format.

## 4. Security and Safety Analysis

### Is it safe for me to run this?
**Yes, it is 100% safe.** 
The application you are running locally is entirely isolated and secure. 
- **No Direct Dark Web Connection:** The application does **not** connect to the Tor network, I2P, or any live dark web forums. 
- **Simulated Environment:** The "threats" and "breaches" you see in the interface are powered by hardcoded, fictional sample data located in `src/data/sampleBreaches.js`. 
- **No Real PII:** The Aadhaar numbers, PAN cards, and bank details in the sample data are entirely fabricated for demonstration purposes.

### Which Dark Web sources is it checking?
In this current demonstration build, **it is not checking any live sources.** It operates on the principle of "Bring Your Own Data" (BYOD) via the text input area, or by using the pre-loaded simulated samples.

In a real-world, enterprise deployment of this architecture, the platform would not scrape the dark web directly from the browser. Instead, the backend would ingest data streams from:
1. **Commercial Threat Intel Feeds:** (e.g., Recorded Future, Flashpoint, Kela).
2. **Specialized Scrapers:** Headless scripts running on isolated, secure proxy servers that monitor specific forums (e.g., BreachForums, Russian Market).
3. **Telegram APIs:** Monitoring public or leaked channels where hackers dump initial datasets.
4. **Paste Sites:** Scraping platforms similar to Pastebin where raw text dumps are temporarily hosted.

Because your local instance only communicates with the Sarvam AI API for language processing and does not execute any dark web scraping code, your IP address and local machine are completely safe from any malicious exposure.

## 5. Conclusion
DarkWeb Drishti demonstrates how Generative AI and specialized language models can be orchestrated to solve complex, region-specific cybersecurity challenges, all within a highly responsive, secure, and modern web application stack.
