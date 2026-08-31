const BASE = '/api';

export async function identifyLanguage(text) {
  const res = await fetch(`${BASE}/identify-language`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(err.error || 'Language identification failed');
  }
  return res.json();
}

export async function translateText(text, sourceLanguage) {
  const res = await fetch(`${BASE}/translate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, sourceLanguage })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(err.error || 'Translation failed');
  }
  return res.json();
}

export async function analyzeBreach(text, detectedLanguage, translatedText) {
  const res = await fetch(`${BASE}/analyze-breach`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, detectedLanguage, translatedText })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(err.error || 'Breach analysis failed');
  }
  return res.json();
}

export async function generateAlert(analysis, targetLanguage, targetLanguageCode) {
  const res = await fetch(`${BASE}/generate-alert`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ analysis, targetLanguage, targetLanguageCode })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(err.error || 'Alert generation failed');
  }
  return res.json();
}
