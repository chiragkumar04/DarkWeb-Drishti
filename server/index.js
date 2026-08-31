import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '..', '.env') });

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

const SARVAM_KEY = process.env.SARVAM_API_KEY;
const SARVAM_BASE = 'https://api.sarvam.ai';

const sarvamHeaders = {
  'api-subscription-key': SARVAM_KEY,
  'Content-Type': 'application/json'
};

// Route 1: Language Identification
app.post('/api/identify-language', async (req, res) => {
  try {
    const { text } = req.body;
    const chunk = text.slice(0, 950);
    const response = await axios.post(`${SARVAM_BASE}/text-lid`, { input: chunk }, { headers: sarvamHeaders });
    res.json(response.data);
  } catch (err) {
    console.error('Language ID error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Language identification failed', details: err.response?.data || err.message });
  }
});

// Route 2: Translate text to English
app.post('/api/translate', async (req, res) => {
  try {
    const { text, sourceLanguage } = req.body;
    const chunks = [];
    for (let i = 0; i < text.length; i += 900) chunks.push(text.slice(i, i + 900));
    
    const translated = [];
    for (const chunk of chunks) {
      const res2 = await axios.post(`${SARVAM_BASE}/translate`, {
        input: chunk,
        source_language_code: sourceLanguage || 'hi-IN',
        target_language_code: 'en-IN',
        mode: 'formal',
        enable_preprocessing: true
      }, { headers: sarvamHeaders });
      translated.push(res2.data.translated_text);
    }
    res.json({ translated_text: translated.join(' ') });
  } catch (err) {
    console.error('Translation error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Translation failed', details: err.response?.data || err.message });
  }
});

// Route 3: Analyze breach with LLM
app.post('/api/analyze-breach', async (req, res) => {
  try {
    const { text, detectedLanguage, translatedText } = req.body;
    
    const systemPrompt = `You are DarkWeb Drishti, India's premier cybersecurity threat intelligence AI. 
You analyze leaked data dumps from dark web forums and paste sites for Indian PII.

Analyze the provided text and return a JSON object ONLY (no markdown, no preamble) with this exact structure:
{
  "severity": "CRITICAL" | "HIGH" | "MEDIUM" | "LOW",
  "severity_score": 0-100,
  "breach_type": "string (e.g., Database Dump, Forum Leak, Credential Stuffing, KYC Data Breach)",
  "pii_found": {
    "aadhaar_numbers": ["list of found Aadhaar numbers, masked as XXXX-XXXX-1234"],
    "pan_numbers": ["list of PAN numbers, masked as ABCDE1234X"],
    "phone_numbers": ["list of phone numbers"],
    "email_addresses": ["list of emails, masked"],
    "bank_accounts": ["masked bank account numbers"],
    "upi_ids": ["found UPI IDs"],
    "names": ["found person names"],
    "addresses": ["found addresses"],
    "other": ["any other sensitive Indian PII"]
  },
  "pii_count": "total number of PII entities found",
  "sectors_affected": ["Banking", "Telecom", "Healthcare", etc.],
  "estimated_victims": "string estimate",
  "threat_actors": "string description of likely threat actor type",
  "recommended_actions": ["array of 3-4 immediate action items"],
  "alert_message_hindi": "2-sentence alert in Hindi for affected businesses",
  "alert_message_english": "2-sentence alert in English",
  "india_specific_risk": "1-sentence explanation of why this specifically threatens Indian citizens"
}`;

    const userPrompt = `Analyze this leaked data dump:

ORIGINAL TEXT (${detectedLanguage}):
${text.slice(0, 2000)}

TRANSLATED TEXT (English):
${translatedText.slice(0, 2000)}

Extract all Indian PII, classify the breach, and provide a threat assessment.`;

    const response = await axios.post(`${SARVAM_BASE}/v1/chat/completions`, {
      model: 'sarvam-105b-conversations',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 4096,
      temperature: 0.1
    }, { headers: sarvamHeaders });

    const raw = (response.data.choices[0].message.content || '').trim();
    const clean = raw.replace(/```json|```/g, '').trim();
    try {
      res.json(JSON.parse(clean));
    } catch (parseErr) {
      res.status(500).json({ error: 'Failed to parse LLM response', raw_response: raw });
    }
  } catch (err) {
    console.error('Breach analysis error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Breach analysis failed', details: err.response?.data || err.message });
  }
});

// Route 4: Generate alert in specific regional language
app.post('/api/generate-alert', async (req, res) => {
  try {
    const { analysis, targetLanguage, targetLanguageCode } = req.body;
    
    const prompt = `You are a cybersecurity alert system. Generate a clear, urgent 3-sentence alert for business owners in ${targetLanguage}.

The alert should explain:
1. What data was found leaked
2. How severe it is (severity: ${analysis.severity})
3. The most important action to take immediately

Breach type: ${analysis.breach_type}
PII Count: ${analysis.pii_count} entities
Sectors: ${analysis.sectors_affected?.join(', ') || 'Unknown'}

Write ONLY the alert text in ${targetLanguage}. No English. No labels. Just the 3-sentence alert.`;

    const response = await axios.post(`${SARVAM_BASE}/v1/chat/completions`, {
      model: 'sarvam-105b-conversations',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2048,
      temperature: 0.3
    }, { headers: sarvamHeaders });

    res.json({ alert: (response.data.choices[0].message.content || '').trim() });
  } catch (err) {
    console.error('Alert generation error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Alert generation failed', details: err.response?.data || err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`DarkWeb Drishti server running on port ${PORT}`));
