const { useState, useEffect, useCallback, useRef } = React;

// ─── STYLES ───────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  :root {
    --bg: #0d1117;
    --surface: #161b22;
    --surface2: #1c2430;
    --border: #30363d;
    --accent: #58a6ff;
    --accent2: #3fb950;
    --accent3: #f78166;
    --accent4: #d2a8ff;
    --accent5: #ffa657;
    --text: #e6edf3;
    --text2: #8b949e;
    --text3: #484f58;
    --danger: #f85149;
    --warn: #d29922;
    --radius: 12px;
    --radius-sm: 8px;
  }

  /* ── LIGHT THEME ── */
  [data-theme="light"] {
    --bg: #f6f8fa;
    --surface: #ffffff;
    --surface2: #f0f2f5;
    --border: #d0d7de;
    --accent: #0969da;
    --accent2: #1a7f37;
    --accent3: #cf222e;
    --accent4: #8250df;
    --accent5: #bc4c00;
    --text: #1f2328;
    --text2: #656d76;
    --text3: #adb8c2;
    --danger: #cf222e;
    --warn: #9a6700;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    font-size: 15px;
    line-height: 1.6;
    transition: background 0.2s, color 0.2s;
  }

  .app {
    display: grid;
    grid-template-columns: 220px 1fr;
    min-height: 100vh;
  }

  /* SIDEBAR */
  .sidebar {
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 20px 0;
    position: sticky;
    top: 0;
    height: 100vh;
  }

  .logo {
    padding: 0 20px 20px;
    border-bottom: 1px solid var(--border);
    margin-bottom: 16px;
  }

  .logo h1 {
    font-family: 'Syne', sans-serif;
    font-size: 17px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: var(--accent);
    line-height: 1.2;
  }

  .logo p {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 20px;
    cursor: pointer;
    border: none;
    background: none;
    color: var(--text2);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 400;
    text-align: left;
    width: 100%;
    border-radius: 0;
    transition: all 0.15s;
    position: relative;
  }

  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active {
    background: rgba(88,166,255,0.1);
    color: var(--accent);
    font-weight: 500;
  }
  [data-theme="light"] .nav-item.active {
    background: rgba(9,105,218,0.08);
  }
  .nav-item.active::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    background: var(--accent);
    border-radius: 0 2px 2px 0;
  }

  .nav-icon { font-size: 16px; width: 20px; text-align: center; }

  .sidebar-footer {
    margin-top: auto;
    padding: 16px 20px;
    border-top: 1px solid var(--border);
    font-size: 12px;
    color: var(--text3);
  }

  /* ── THEME TOGGLE ── */
  .theme-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 20px;
    cursor: pointer;
    border: none;
    background: none;
    color: var(--text2);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    width: 100%;
    text-align: left;
    transition: color 0.15s;
    margin-top: 4px;
  }
  .theme-toggle:hover { color: var(--text); }

  .toggle-track {
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--surface2);
    border: 1px solid var(--border);
    position: relative;
    transition: background 0.2s, border-color 0.2s;
    flex-shrink: 0;
  }
  .toggle-track.on {
    background: var(--accent);
    border-color: var(--accent);
  }
  .toggle-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #fff;
    position: absolute;
    top: 2px;
    left: 2px;
    transition: transform 0.2s;
    box-shadow: 0 1px 3px rgba(0,0,0,0.3);
  }
  .toggle-track.on .toggle-thumb {
    transform: translateX(16px);
  }

  /* MAIN */
  .main {
    overflow-y: auto;
    height: 100vh;
  }

  .page-header {
    padding: 28px 32px 0;
    margin-bottom: 24px;
  }

  .page-title {
    font-family: 'Syne', sans-serif;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.5px;
  }

  .page-subtitle { font-size: 14px; color: var(--text2); margin-top: 4px; }

  .content { padding: 0 32px 32px; }

  /* ── BACK BUTTON ── */
  .back-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text2);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }
  .back-btn:hover {
    background: var(--surface2);
    color: var(--text);
    border-color: var(--accent);
  }
  .back-btn .back-arrow {
    font-size: 15px;
    line-height: 1;
    margin-top: -1px;
  }

  /* CARDS */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px;
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--text2);
    margin-bottom: 12px;
  }

  /* STATS GRID */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-bottom: 20px;
  }

  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 16px;
  }

  .stat-label { font-size: 11px; color: var(--text2); text-transform: uppercase; letter-spacing: 0.6px; }
  .stat-value {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.1;
    margin-top: 4px;
  }
  .stat-sub { font-size: 11px; color: var(--text2); margin-top: 2px; }

  /* GRID LAYOUTS */
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }

  /* BUTTONS */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 8px 16px;
    border-radius: var(--radius-sm);
    border: 1px solid transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }

  .btn-primary { background: var(--accent); color: #fff; border-color: var(--accent); }
  [data-theme="dark"] .btn-primary { color: #0d1117; }
  .btn-primary:hover { filter: brightness(1.1); }

  .btn-secondary { background: transparent; color: var(--text); border-color: var(--border); }
  .btn-secondary:hover { background: var(--surface2); }

  .btn-danger { background: transparent; color: var(--danger); border-color: var(--danger); }
  .btn-danger:hover { background: rgba(248,81,73,0.1); }

  .btn-sm { padding: 5px 12px; font-size: 13px; }
  .btn-lg { padding: 11px 22px; font-size: 15px; }

  .btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* INPUTS */
  input, textarea, select {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    padding: 9px 13px;
    width: 100%;
    outline: none;
    transition: border-color 0.15s, background 0.2s;
  }
  input:focus, textarea:focus, select:focus { border-color: var(--accent); }
  textarea { resize: vertical; min-height: 80px; }

  .input-group { margin-bottom: 14px; }
  .input-label { font-size: 12px; font-weight: 500; color: var(--text2); margin-bottom: 5px; display: block; }

  /* BADGE */
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.3px;
  }

  .badge-blue { background: rgba(88,166,255,0.15); color: var(--accent); }
  .badge-green { background: rgba(63,185,80,0.15); color: var(--accent2); }
  .badge-red { background: rgba(248,81,73,0.15); color: var(--danger); }
  .badge-purple { background: rgba(210,168,255,0.15); color: var(--accent4); }
  .badge-orange { background: rgba(255,166,87,0.15); color: var(--accent5); }
  .badge-yellow { background: rgba(210,153,34,0.2); color: var(--warn); }

  /* VOCAB LIST */
  .vocab-item {
    padding: 14px 16px;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    margin-bottom: 8px;
    background: var(--surface);
    cursor: pointer;
    transition: border-color 0.15s;
  }
  .vocab-item:hover { border-color: var(--accent); }

  .vocab-word {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
  }

  .vocab-meaning { font-size: 13px; color: var(--text2); margin-top: 4px; }

  /* FLASHCARD */
  .flashcard-container {
    perspective: 1000px;
    max-width: 520px;
    margin: 0 auto 24px;
  }

  .flashcard {
    width: 100%;
    min-height: 280px;
    position: relative;
    transform-style: preserve-3d;
    transition: transform 0.5s ease;
    cursor: pointer;
  }

  .flashcard.flipped { transform: rotateY(180deg); }

  .flashcard-face {
    position: absolute;
    width: 100%;
    min-height: 280px;
    backface-visibility: hidden;
    border: 1px solid var(--border);
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px;
    text-align: center;
  }

  .flashcard-front { background: var(--surface); }
  .flashcard-back { background: var(--surface2); transform: rotateY(180deg); }

  .flashcard-word {
    font-family: 'Syne', sans-serif;
    font-size: 32px;
    font-weight: 800;
    color: var(--accent);
    margin-bottom: 8px;
  }

  .flashcard-type { font-size: 12px; color: var(--text2); margin-bottom: 8px; }
  .flashcard-hint { font-size: 13px; color: var(--text3); margin-top: 12px; }
  .flashcard-meaning { font-size: 16px; color: var(--text); margin-bottom: 10px; }
  .flashcard-example { font-size: 13px; color: var(--text2); font-style: italic; }

  /* PROGRESS BAR */
  .progress-bar {
    height: 6px;
    background: var(--surface2);
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 6px;
  }
  .progress-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 0.4s ease;
  }

  /* QUIZ */
  .quiz-option {
    padding: 13px 16px;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    margin-bottom: 8px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.15s;
    background: var(--surface);
  }
  .quiz-option:hover:not(.disabled) { border-color: var(--accent); background: rgba(88,166,255,0.05); }
  .quiz-option.correct { border-color: var(--accent2); background: rgba(63,185,80,0.1); color: var(--accent2); }
  .quiz-option.incorrect { border-color: var(--danger); background: rgba(248,81,73,0.1); color: var(--danger); }
  .quiz-option.disabled { cursor: default; }

  /* CHAT */
  .chat-messages {
    height: 380px;
    overflow-y: auto;
    padding: 16px;
    background: var(--surface2);
    border-radius: var(--radius-sm);
    margin-bottom: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .message { display: flex; gap: 10px; align-items: flex-start; }
  .message.assistant { flex-direction: row; }
  .message.user { flex-direction: row-reverse; }

  .message-avatar {
    width: 28px; height: 28px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
    flex-shrink: 0;
  }
  .message.assistant .message-avatar { background: rgba(88,166,255,0.2); color: var(--accent); }
  .message.user .message-avatar { background: rgba(63,185,80,0.2); color: var(--accent2); }

  .message-content {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    font-size: 14px;
    line-height: 1.6;
    max-width: 80%;
  }
  .message.user .message-content { background: rgba(88,166,255,0.1); border-color: rgba(88,166,255,0.2); }

  /* MASTERY INDICATOR */
  .mastery-dots { display: flex; gap: 3px; align-items: center; }
  .mastery-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    border: 1px solid var(--border);
  }
  .mastery-dot.filled { background: var(--accent2); border-color: var(--accent2); }

  /* UPLOAD ZONE */
  .upload-zone {
    border: 2px dashed var(--border);
    border-radius: var(--radius);
    padding: 40px;
    text-align: center;
    cursor: pointer;
    transition: all 0.15s;
  }
  .upload-zone:hover, .upload-zone.dragover {
    border-color: var(--accent);
    background: rgba(88,166,255,0.03);
  }

  .upload-icon { font-size: 40px; margin-bottom: 12px; }

  /* LOADING */
  .spinner {
    width: 18px; height: 18px;
    border: 2px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    display: inline-block;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .loading-overlay {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 32px;
    color: var(--text2);
    font-size: 14px;
  }

  /* MODAL */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 20px;
  }
  .modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 28px;
    max-width: 500px;
    width: 100%;
    max-height: 85vh;
    overflow-y: auto;
  }
  .modal-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 16px;
  }

  /* TABS */
  .tabs { display: flex; gap: 4px; margin-bottom: 20px; background: var(--surface2); padding: 4px; border-radius: 10px; }
  .tab {
    flex: 1;
    padding: 7px 12px;
    border: none;
    background: transparent;
    color: var(--text2);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border-radius: 7px;
    transition: all 0.15s;
    text-align: center;
  }
  .tab.active { background: var(--surface); color: var(--text); box-shadow: 0 1px 3px rgba(0,0,0,0.3); }

  /* RETENTION BAR */
  .retention-fill-blue { background: linear-gradient(90deg, var(--accent), var(--accent4)); }
  .retention-fill-green { background: linear-gradient(90deg, var(--accent2), var(--accent)); }
  .retention-fill-red { background: linear-gradient(90deg, var(--danger), var(--warn)); }

  /* EMPTY STATE */
  .empty-state {
    padding: 48px 20px;
    text-align: center;
    color: var(--text2);
  }
  .empty-state-icon { font-size: 48px; margin-bottom: 12px; opacity: 0.5; }
  .empty-state h3 { font-family: 'Syne', sans-serif; color: var(--text); margin-bottom: 6px; }
  .empty-state p { font-size: 13px; }

  /* NOTIFICATION TOAST */
  .toast {
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 12px 18px;
    font-size: 13px;
    max-width: 320px;
    z-index: 2000;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    animation: slideIn 0.3s ease;
  }
  @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  .toast-success { border-left: 3px solid var(--accent2); }
  .toast-error { border-left: 3px solid var(--danger); }
  .toast-info { border-left: 3px solid var(--accent); }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  /* MISC */
  .divider { border: none; border-top: 1px solid var(--border); margin: 16px 0; }
  .text-sm { font-size: 13px; }
  .text-xs { font-size: 11px; }
  .text-muted { color: var(--text2); }
  .text-accent { color: var(--accent); }
  .text-green { color: var(--accent2); }
  .text-red { color: var(--danger); }
  .text-bold { font-weight: 600; }
  .flex { display: flex; }
  .flex-col { flex-direction: column; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .gap-8 { gap: 8px; }
  .gap-12 { gap: 12px; }
  .mt-8 { margin-top: 8px; }
  .mt-16 { margin-top: 16px; }
  .mb-16 { margin-bottom: 16px; }
  .w-full { width: 100%; }

  @media (max-width: 768px) {
    .app { grid-template-columns: 1fr; }
    .sidebar { display: none; }
    .stats-grid { grid-template-columns: 1fr 1fr; }
    .two-col { grid-template-columns: 1fr; }
    .three-col { grid-template-columns: 1fr; }
  }
`;

// ─── GEMINI API ────────────────────────────────────────────────────────────────
const GEMINI_KEY = "AIzaSyCpoIKrcBETu3ciThQQk9vuocxV1bUU24s";
const OCR_API_KEY = "K84640592388957";

// ─── OCR.SPACE API ─────────────────────────────────────────────────────────────
async function ocrExtractText(file) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('language', 'eng');
  formData.append('isOverlayRequired', 'false');
  formData.append('OCREngine', '2'); // Engine 2 is better for varied fonts & backgrounds
  if (file.type === 'application/pdf' || file.name?.endsWith('.pdf')) {
    formData.append('isTable', 'true');
  }

  const res = await fetch('https://api.ocr.space/parse/image', {
    method: 'POST',
    headers: { 'apikey': OCR_API_KEY },
    body: formData
  });

  if (!res.ok) throw new Error(`OCR API error: ${res.status}`);
  const data = await res.json();
  if (data.IsErroredOnProcessing) {
    throw new Error(data.ErrorMessage?.[0] || 'OCR processing failed');
  }
  const pages = data.ParsedResults || [];
  return pages.map(p => p.ParsedText || '').join('\n').trim();
}

async function callGemini(prompt, systemPrompt = "", inlineData = null, maxRetries = 3) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`;
  
  const parts = [];
  if (inlineData) parts.push({ inlineData });
  parts.push({ text: prompt });

  const body = {
    contents: [{ role: "user", parts }],
    ...(systemPrompt && { systemInstruction: { parts: [{ text: systemPrompt }] } }),
    generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
  };

  // Exponential backoff (PRD Section 7 + Common Pitfalls)
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (res.ok) {
        const data = await res.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      }
      if (res.status === 429 || res.status >= 500) {
        if (attempt < maxRetries) {
          const delay = Math.pow(2, attempt) * 1000; // 1s, 2s, 4s
          await new Promise(r => setTimeout(r, delay));
          continue;
        }
      }
      const errText = await res.text();
      throw new Error(`Gemini error: ${res.status} - ${errText}`);
    } catch (e) {
      if (attempt >= maxRetries) throw e;
      const delay = Math.pow(2, attempt) * 1000;
      await new Promise(r => setTimeout(r, delay));
    }
  }
}

async function extractVocabWithGemini(text, inlineData = null) {
  const prompt = `You are a vocabulary extraction engine for competitive exam preparation.
Given the following ${inlineData ? 'audio/video content' : 'text'}, extract ALL vocabulary elements relevant for competitive exams (SSC, UPSC, CAT, GRE, IELTS, Bank PO).

Return ONLY a valid JSON array. No preamble, no markdown fences, no explanation.
Each object must have EXACTLY these fields:
{
  "word": "the vocabulary item",
  "type": "word|idiom|phrase|phrasal_verb|synonym_set|antonym_set|homophone|foreign_word",
  "meaning": "clear definition",
  "example": "usage in a sentence",
  "synonyms": ["word1", "word2"],
  "antonyms": ["word1", "word2"],
  "difficulty": "easy|medium|hard",
  "source_context": "brief phrase from source"
}

Include: difficult/uncommon words, idioms, phrases, phrasal verbs, synonym groups, antonym pairs, homophones, foreign-origin words.
Exclude: common words (the, is, and), proper nouns, numbers.
Extract at least 8-15 items if possible.

${text ? `TEXT:\n${text.substring(0, 3000)}` : ''}`;

  const raw = await callGemini(prompt, "", inlineData);
  const clean = raw.replace(/```json|```/g, "").trim();
  try {
    const arr = JSON.parse(clean);
    return Array.isArray(arr) ? arr : [];
  } catch {
    const match = clean.match(/\[[\s\S]*\]/);
    if (match) {
      try { return JSON.parse(match[0]); } catch { return []; }
    }
    return [];
  }
}

async function generateAnalyticsInsight(metrics) {
  const prompt = `You are a vocabulary learning analytics engine. Based on these metrics, generate a concise, actionable 4-hour learning report.

METRICS:
${JSON.stringify(metrics, null, 2)}

Write a 3-4 sentence report covering: performance summary, key concern, and 1-2 specific action recommendations.
Be data-specific and motivating. Keep it under 150 words.`;
  return callGemini(prompt);
}

async function chatWithGemini(userMessage, learningData, history) {
  const historyText = history.slice(-10).map(m => `${m.role.toUpperCase()}: ${m.content}`).join("\n");
  const prompt = `SYSTEM: You are an expert vocabulary learning strategist for competitive exams. Only discuss vocabulary learning.

USER LEARNING DATA:
- Total vocabulary: ${learningData.total}
- Active vocabulary: ${learningData.active}
- Mastered: ${learningData.mastered}
- Retention rate (7 days): ${learningData.retentionRate}%
- Revision backlog: ${learningData.backlog} words
- Pending queue: ${learningData.pending} words

RECENT CHAT:
${historyText}

USER: ${userMessage}

Respond with specific, data-driven advice. Be concise and friendly. 2-4 sentences.`;
  return callGemini(prompt);
}

// ─── INDEXEDDB PERSISTENCE (F2) ────────────────────────────────────────────────────────
const DB_KEY = "vocab_coach_db";
const IDB_NAME = "vocab_coach_idb";
const IDB_STORE = "state";

const defaultDB = {
  vocabulary: [],
  learning_events: [],
  reports: [],
  chat_history: [],
  daily_plan: { date: null, text: null },
  settings: { apiKey: GEMINI_KEY, dailyGoal: 20, notificationsEnabled: false },
  stats: { streak: 0, lastStudyDate: null, totalSessions: 0 }
};

async function initIndexedDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(IDB_NAME, 1);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = (e) => {
      const idb = e.target.result;
      const tx = idb.transaction(IDB_STORE, "readonly");
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(1); // root state tree
      req.onsuccess = () => {
        if (req.result) {
          resolve({ ...defaultDB, ...req.result.data });
        } else {
          // Migration from localStorage
          const migrated = loadDB(); // loads from localStorage fallback
          resolve(migrated);
        }
      }
      req.onerror = () => reject(req.error);
    };
    request.onerror = (e) => reject(e.target.error);
  });
}

function saveToIndexedDB(dbState) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(IDB_NAME, 1);
    request.onsuccess = (e) => {
      const idb = e.target.result;
      const tx = idb.transaction(IDB_STORE, "readwrite");
      const store = tx.objectStore(IDB_STORE);
      const req = store.put({ id: 1, data: dbState });
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    };
  });
}

// Fallback for migration
function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return { ...defaultDB };
    return { ...defaultDB, ...JSON.parse(raw) };
  } catch { return { ...defaultDB }; }
}

function saveDB(db) {
  saveToIndexedDB(db).catch(e => console.error("IDB save error:", e));
}

function generateId() { return Math.random().toString(36).substr(2, 9) + Date.now().toString(36); }

function speakWord(word) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(word);
  utt.rate = 0.85;
  utt.pitch = 1;
  window.speechSynthesis.speak(utt);
}

// SRS interval in ms
function getSRSInterval(masteryLevel) {
  const intervals = [4 * 3600000, 86400000, 3 * 86400000, 7 * 86400000, 14 * 86400000, 30 * 86400000];
  return intervals[Math.min(masteryLevel, 5)] || intervals[0];
}

function createVocabItem(extracted, source = "manual") {
  return {
    id: generateId(),
    word: extracted.word || "",
    type: extracted.type || "word",
    meaning: extracted.meaning || "",
    example: extracted.example || "",
    synonyms: extracted.synonyms || [],
    antonyms: extracted.antonyms || [],
    difficulty: extracted.difficulty || "medium",
    source,
    mastery_level: 0,
    last_review: null,
    next_review: Date.now(),
    error_count: 0,
    streak: 0,
    status: "pending"
  };
}

// ─── SAMPLE DATA ────────────────────────────────────────────────────────────────
const SAMPLE_VOCAB = [
  { word: "Ephemeral", type: "word", meaning: "Lasting for a very short time", example: "The ephemeral beauty of cherry blossoms draws millions of visitors every spring.", synonyms: ["transient", "fleeting", "momentary"], antonyms: ["permanent", "eternal"], difficulty: "medium", source: "sample" },
  { word: "Hit the nail on the head", type: "idiom", meaning: "To be exactly right about something", example: "She hit the nail on the head when she identified the core problem.", synonyms: ["spot on", "dead right"], antonyms: [], difficulty: "easy", source: "sample" },
  { word: "Look into", type: "phrasal_verb", meaning: "To investigate or research", example: "The committee decided to look into the allegations thoroughly.", synonyms: ["investigate", "examine", "probe"], antonyms: [], difficulty: "easy", source: "sample" },
  { word: "Schadenfreude", type: "foreign_word", meaning: "Pleasure derived from another's misfortune (German)", example: "He felt a twinge of schadenfreude watching his rival stumble.", synonyms: [], antonyms: ["sympathy", "empathy"], difficulty: "hard", source: "sample" },
  { word: "Ubiquitous", type: "word", meaning: "Present, appearing, or found everywhere", example: "Smartphones have become ubiquitous in modern society.", synonyms: ["omnipresent", "pervasive", "prevalent"], antonyms: ["rare", "scarce"], difficulty: "medium", source: "sample" },
  { word: "Counsel vs Council", type: "homophone", meaning: "Counsel = advice/advise; Council = governing body", example: "The legal counsel advised the town council on the new ordinance.", synonyms: [], antonyms: [], difficulty: "medium", source: "sample" },
  { word: "Ameliorate", type: "word", meaning: "To make something bad or unsatisfactory better", example: "Several measures were taken to ameliorate the living conditions.", synonyms: ["improve", "better", "enhance", "alleviate"], antonyms: ["worsen", "aggravate"], difficulty: "hard", source: "sample" },
  { word: "In the nick of time", type: "phrase", meaning: "Just in time; at the last possible moment", example: "The firefighters arrived in the nick of time to save the building.", synonyms: ["just in time", "barely in time"], antonyms: [], difficulty: "easy", source: "sample" },
];

// ─── COMPONENTS ────────────────────────────────────────────────────────────────
function MasteryDots({ level }) {
  return (
    <div className="mastery-dots">
      {[0,1,2,3,4,5].map(i => (
        <div key={i} className={`mastery-dot ${i < level ? 'filled' : ''}`} />
      ))}
    </div>
  );
}

function TypeBadge({ type }) {
  const map = {
    word: ["badge-blue", "Word"],
    idiom: ["badge-purple", "Idiom"],
    phrase: ["badge-orange", "Phrase"],
    phrasal_verb: ["badge-green", "Phrasal Verb"],
    synonym_set: ["badge-yellow", "Synonyms"],
    antonym_set: ["badge-red", "Antonyms"],
    homophone: ["badge-orange", "Homophone"],
    foreign_word: ["badge-purple", "Foreign"]
  };
  const [cls, label] = map[type] || ["badge-blue", type];
  return <span className={`badge ${cls}`}>{label}</span>;
}

function DifficultyBadge({ difficulty }) {
  const map = { easy: "badge-green", medium: "badge-yellow", hard: "badge-red" };
  return <span className={`badge ${map[difficulty] || 'badge-blue'}`}>{difficulty}</span>;
}

function Toast({ toast, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  if (!toast) return null;
  return (
    <div className={`toast toast-${toast.type || 'info'}`}>
      <span>{toast.type === 'success' ? '✓' : toast.type === 'error' ? '✗' : 'ℹ'}</span>
      <span>{toast.message}</span>
    </div>
  );
}

// ── NEW: Back Button Component ──────────────────────────────────────────────────
function BackButton({ onBack, label = "Back" }) {
  return (
    <button className="back-btn" onClick={onBack}>
      <span className="back-arrow">←</span>
      {label}
    </button>
  );
}

// ── NEW: Theme Toggle Component ─────────────────────────────────────────────────
function ThemeToggle({ isDark, onToggle }) {
  return (
    <button className="theme-toggle" onClick={onToggle} title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
      <div className={`toggle-track ${isDark ? '' : 'on'}`}>
        <div className="toggle-thumb" />
      </div>
      <span>{isDark ? '🌙 Dark' : '☀️ Light'}</span>
    </button>
  );
}

// ─── DASHBOARD PAGE ────────────────────────────────────────────────────────────
function DashboardPage({ db, onNavigate }) {
  const vocab = db.vocabulary;
  const total = vocab.length;
  const active = vocab.filter(v => v.status === 'active').length;
  const mastered = vocab.filter(v => v.status === 'mastered').length;
  const pending = vocab.filter(v => v.status === 'pending').length;
  const overdue = vocab.filter(v => v.status === 'active' && v.next_review <= Date.now()).length;

  const events7d = db.learning_events.filter(e => e.timestamp > Date.now() - 7 * 86400000);
  const correct7d = events7d.filter(e => e.result).length;
  const retention = events7d.length > 0 ? Math.round((correct7d / events7d.length) * 100) : 0;

  const todayStart = new Date(); todayStart.setHours(0,0,0,0);
  const todayEvents = db.learning_events.filter(e => e.timestamp >= todayStart.getTime());
  const todayWords = new Set(todayEvents.map(e => e.vocab_id)).size;

  const typeBreakdown = vocab.reduce((acc, v) => { acc[v.type] = (acc[v.type] || 0) + 1; return acc; }, {});

  const retentionColor = retention >= 85 ? 'retention-fill-green' : retention >= 70 ? 'retention-fill-blue' : 'retention-fill-red';

  const latestReport = db.reports[db.reports.length - 1];

  return (
    <div>
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <div className="page-title">Dashboard</div>
            <div className="page-subtitle">Your vocabulary learning overview</div>
          </div>
          <button className="btn btn-primary" onClick={() => onNavigate('learn')}>
            ▶ Start Learning
          </button>
        </div>
      </div>
      <div className="content">

        {/* Stats */}
        <div className="stats-grid">
          {[
            { label: "Total Vocab", value: total, sub: "all time", color: "var(--accent)" },
            { label: "Active", value: active, sub: "in learning cycle", color: "var(--accent5)" },
            { label: "Mastered", value: mastered, sub: "level 5", color: "var(--accent2)" },
            { label: "Due Now", value: overdue, sub: "needs review", color: overdue > 0 ? "var(--danger)" : "var(--accent2)" },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="two-col">
          {/* Retention */}
          <div className="card">
            <div className="card-title">7-Day Retention</div>
            <div style={{ marginBottom: 8 }}>
              <div className="flex items-center justify-between" style={{ marginBottom: 6 }}>
                <span className="text-bold" style={{ fontSize: 28, fontFamily: 'Syne', color: retention >= 85 ? 'var(--accent2)' : retention >= 70 ? 'var(--accent)' : 'var(--danger)' }}>{retention}%</span>
                <span className="text-sm text-muted">{events7d.length} reviews</span>
              </div>
              <div className="progress-bar">
                <div className={`progress-fill ${retentionColor}`} style={{ width: `${retention}%` }} />
              </div>
              <div className="flex justify-between text-xs text-muted mt-8">
                <span>Target: 85%</span>
                <span>{correct7d} / {events7d.length} correct</span>
              </div>
            </div>
            <hr className="divider" />
            <div className="flex justify-between text-sm">
              <span className="text-muted">Today's words</span>
              <span className="text-bold">{todayWords}</span>
            </div>
            <div className="flex justify-between text-sm mt-8">
              <span className="text-muted">Pending queue</span>
              <span className="text-bold">{pending}</span>
            </div>
            <div className="flex justify-between text-sm mt-8">
              <span className="text-muted">Streak</span>
              <span className="text-bold text-accent">🔥 {db.stats?.streak || 0} days</span>
            </div>
          </div>

          {/* Vocab breakdown */}
          <div className="card">
            <div className="card-title">Vocabulary Breakdown</div>
            {Object.entries(typeBreakdown).length === 0 ? (
              <div className="text-sm text-muted">No vocabulary yet. Upload a resource to get started.</div>
            ) : (
              Object.entries(typeBreakdown).sort((a,b) => b[1]-a[1]).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                  <div className="flex items-center gap-8">
                    <TypeBadge type={type} />
                    <span className="text-sm text-muted">{type.replace(/_/g,' ')}</span>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="progress-bar" style={{ width: 80, marginBottom: 0 }}>
                      <div style={{ width: `${Math.min((count / Math.max(total,1)) * 100, 100)}%`, height: '100%', background: 'var(--accent)', borderRadius: 3 }} />
                    </div>
                    <span className="text-sm text-bold" style={{ minWidth: 20 }}>{count}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Latest report */}
        {latestReport && (
          <div className="card">
            <div className="flex items-center justify-between mb-16">
              <div className="card-title" style={{ marginBottom: 0 }}>Latest AI Report</div>
              <span className="text-xs text-muted">{new Date(latestReport.generated_at).toLocaleString()}</span>
            </div>
            <p className="text-sm" style={{ color: 'var(--text)', lineHeight: 1.7 }}>{latestReport.insight}</p>
          </div>
        )}

        {/* Quick actions */}
        <div className="three-col mt-16">
          {[
            { icon: "📤", label: "Upload Resource", sub: "Extract vocabulary from PDF, text, or image", action: () => onNavigate('upload') },
            { icon: "📚", label: "Review Flashcards", sub: "Study with spaced repetition", action: () => onNavigate('learn') },
            { icon: "🤖", label: "AI Coach Chat", sub: "Get personalized strategy advice", action: () => onNavigate('chat') },
          ].map(q => (
            <button key={q.label} className="card" style={{ cursor: 'pointer', textAlign: 'left', border: '1px solid var(--border)', background: 'var(--surface)', width: '100%' }} onClick={q.action}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{q.icon}</div>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 4, fontSize: 14 }}>{q.label}</div>
              <div className="text-xs text-muted">{q.sub}</div>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}

// ─── UPLOAD PAGE ───────────────────────────────────────────────────────────────
function UploadPage({ db, onDBUpdate, onToast, onNavigate }) {
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");
  const [tab, setTab] = useState("text");
  const [extracted, setExtracted] = useState([]);
  const [dragover, setDragover] = useState(false);
  const fileRef = useRef();

  // ── Manual entry state ──
  const [manualWord, setManualWord] = useState('');
  const [manualType, setManualType] = useState('word');
  const [manualMeaning, setManualMeaning] = useState('');
  const [manualExample, setManualExample] = useState('');
  const [manualSynonyms, setManualSynonyms] = useState('');
  const [manualAntonyms, setManualAntonyms] = useState('');
  const [manualDifficulty, setManualDifficulty] = useState('medium');
  const [manualCategory, setManualCategory] = useState('');

  const doExtract = async (inputText) => {
    if (!inputText.trim()) { onToast({ type: 'error', message: 'Please enter some text first.' }); return; }
    setLoading(true);
    setExtracted([]);
    try {
      const items = await extractVocabWithGemini(inputText);
      if (items.length === 0) { onToast({ type: 'error', message: 'No vocabulary extracted. Try different text.' }); }
      else { setExtracted(items); onToast({ type: 'success', message: `Extracted ${items.length} vocabulary items!` }); }
    } catch (e) {
      onToast({ type: 'error', message: 'Extraction failed: ' + e.message });
    }
    setLoading(false);
  };

  const handleManualAdd = () => {
    if (!manualWord.trim() || !manualMeaning.trim()) {
      onToast({ type: 'error', message: 'Word and meaning are required.' });
      return;
    }
    const item = createVocabItem({
      word: manualWord.trim(),
      type: manualType,
      meaning: manualMeaning.trim(),
      example: manualExample.trim(),
      synonyms: manualSynonyms ? manualSynonyms.split(',').map(s => s.trim()).filter(Boolean) : [],
      antonyms: manualAntonyms ? manualAntonyms.split(',').map(s => s.trim()).filter(Boolean) : [],
      difficulty: manualDifficulty,
      source_context: manualCategory.trim() || 'manual'
    }, 'manual');
    const newDB = { ...db, vocabulary: [...db.vocabulary, item] };
    onDBUpdate(newDB);
    onToast({ type: 'success', message: `"${manualWord.trim()}" added to your vocabulary!` });
    // Reset form
    setManualWord(''); setManualMeaning(''); setManualExample('');
    setManualSynonyms(''); setManualAntonyms(''); setManualCategory('');
    setManualType('word'); setManualDifficulty('medium');
  };

  const handleManualBatchAdd = () => {
    if (extracted.length === 0) return;
    // Add all extracted to manual preview before saving
    saveToQueue();
  };

  const handleFile = async (file) => {
    if (!file) return;
    if (file.type === 'text/plain' || file.name.endsWith('.md') || file.name.endsWith('.txt')) {
      const reader = new FileReader();
      reader.onload = e => { setText(e.target.result); setTab('text'); };
      reader.readAsText(file);
    } else if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
      onToast({ type: 'info', message: 'Parsing PDF with OCR...' });
      try {
        // Try PDF.js first for digital PDFs
        let fullText = '';
        try {
          if (!window.pdfjsLib) {
            await new Promise((resolve, reject) => {
              const script = document.createElement('script');
              script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
              script.onload = resolve;
              script.onerror = reject;
              document.head.appendChild(script);
            });
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          }
          const arrayBuffer = await file.arrayBuffer();
          const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
          for (let i = 1; i <= Math.min(pdf.numPages, 20); i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            fullText += content.items.map(item => item.str).join(' ') + '\n';
          }
        } catch (pdfJsErr) {
          console.warn('PDF.js failed, falling back to OCR:', pdfJsErr);
        }

        // If PDF.js found no text (scanned PDF), use OCR.space
        if (!fullText.trim()) {
          onToast({ type: 'info', message: 'Scanned PDF detected, using OCR API...' });
          fullText = await ocrExtractText(file);
        }

        if (fullText.trim()) {
          setText(fullText.trim());
          setTab('text');
          onToast({ type: 'success', message: 'PDF text extracted successfully!' });
        } else {
          onToast({ type: 'error', message: 'No text could be extracted from PDF.' });
        }
      } catch (e) {
        onToast({ type: 'error', message: 'PDF parsing failed: ' + e.message });
      }
    } else if (file.type.startsWith('image/')) {
      onToast({ type: 'info', message: 'Extracting text from image via OCR...' });
      try {
        const ocrText = await ocrExtractText(file);
        if (ocrText.trim()) {
          setText(ocrText.trim());
          setTab('text');
          onToast({ type: 'success', message: 'OCR complete! Text extracted from image.' });
        } else {
          onToast({ type: 'error', message: 'No text detected in image.' });
        }
      } catch (e) {
        onToast({ type: 'error', message: 'OCR failed: ' + e.message });
      }
    } else if (file.type.startsWith('video/') || file.type.startsWith('audio/')) {
      if (file.size > 20 * 1024 * 1024) {
        onToast({ type: 'error', message: 'File too large. Maximum size is 20MB for direct extraction.' });
        return;
      }
      onToast({ type: 'info', message: `Processing ${file.type.startsWith('video') ? 'video' : 'audio'}, this may take a moment...` });
      setLoading(true);
      try {
        const reader = new FileReader();
        reader.onload = async (e) => {
          const base64Data = e.target.result.split(',')[1];
          const inlineData = {
            mimeType: file.type,
            data: base64Data
          };
          try {
            const items = await extractVocabWithGemini("", inlineData);
            if (items.length === 0) {
              onToast({ type: 'error', message: 'No vocabulary extracted from media.' });
            } else {
              setExtracted(items);
              onToast({ type: 'success', message: `Extracted ${items.length} vocabulary items from media!` });
            }
          } catch (err) {
            onToast({ type: 'error', message: 'Media extraction failed: ' + err.message });
          }
          setLoading(false);
        };
        reader.onerror = () => {
          onToast({ type: 'error', message: 'Failed to read media file.' });
          setLoading(false);
        };
        reader.readAsDataURL(file);
      } catch (e) {
        onToast({ type: 'error', message: 'Error processing media file: ' + e.message });
        setLoading(false);
      }
    } else {
      onToast({ type: 'info', message: 'File format not supported. Try PDF, image, video, audio, or text.' });
    }
  };

  const saveToQueue = () => {
    if (extracted.length === 0) return;
    const newItems = extracted.map(e => createVocabItem(e, 'upload-' + Date.now()));
    const newDB = { ...db, vocabulary: [...db.vocabulary, ...newItems] };
    onDBUpdate(newDB);
    setExtracted([]);
    setText("");
    onToast({ type: 'success', message: `Added ${newItems.length} words to your pending queue!` });
  };

  const addSample = () => {
    const existing = new Set(db.vocabulary.map(v => v.word.toLowerCase()));
    const newItems = SAMPLE_VOCAB
      .filter(s => !existing.has(s.word.toLowerCase()))
      .map(s => createVocabItem(s, 'sample'));
    if (newItems.length === 0) { onToast({ type: 'info', message: 'Sample vocabulary already loaded.' }); return; }
    const newDB = { ...db, vocabulary: [...db.vocabulary, ...newItems] };
    onDBUpdate(newDB);
    onToast({ type: 'success', message: `Added ${newItems.length} sample words!` });
  };

  return (
    <div>
      <div className="page-header">
        {/* ── BACK BUTTON ── */}
        <div style={{ marginBottom: 12 }}>
          <BackButton onBack={() => onNavigate('dashboard')} label="Dashboard" />
        </div>
        <div className="page-title">Upload Resource</div>
        <div className="page-subtitle">Extract vocabulary from your study materials</div>
      </div>
      <div className="content">
        <div className="two-col">
          <div>
            <div className="tabs">
              {['text', 'file', 'youtube', 'manual'].map(t => (
                <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                  {t === 'text' ? '📝 Paste Text' : t === 'file' ? '📁 Upload File' : t === 'youtube' ? '🎬 YouTube' : '✍️ Manual'}
                </button>
              ))}
            </div>

            {tab === 'text' && (
              <div>
                <div className="input-group">
                  <label className="input-label">Paste your study material text</label>
                  <textarea
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Paste any text from PDFs, notes, articles, or study materials. Gemini AI will extract relevant vocabulary for competitive exams..."
                    style={{ minHeight: 200 }}
                  />
                </div>
                <div className="flex gap-8">
                  <button className="btn btn-primary" disabled={loading || !text.trim()} onClick={() => doExtract(text)}>
                    {loading ? <><span className="spinner" /> Extracting...</> : '✨ Extract Vocabulary'}
                  </button>
                  <button className="btn btn-secondary" onClick={addSample}>📦 Load Sample Data</button>
                </div>
              </div>
            )}

            {tab === 'youtube' && (
              <div>
                <div className="input-group">
                  <label className="input-label">Paste YouTube URL</label>
                  <input
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={text}
                    onChange={e => setText(e.target.value)}
                  />
                  <div className="text-xs text-muted mt-8">Gemini will fetch and process the video content directly from YouTube URL.</div>
                </div>
                <button
                  className="btn btn-primary w-full mt-16"
                  disabled={loading || !text.trim() || !text.includes('youtu')}
                  onClick={async () => {
                    setLoading(true);
                    try {
                      const prompt = `Extract vocabulary from this YouTube video. The URL is: ${text.trim()}\n\nWatch/analyze the video content and extract all vocabulary items relevant for competitive exams (SSC, UPSC, CAT, GRE, IELTS). Return ONLY a valid JSON array with objects having fields: word, type, meaning, example, synonyms, antonyms, difficulty, source_context.`;
                      const raw = await callGemini(prompt);
                      const clean = raw.replace(/\`\`\`json|\`\`\`/g, "").trim();
                      let items = [];
                      try { items = JSON.parse(clean); } catch { const m = clean.match(/\[[\s\S]*\]/); if (m) try { items = JSON.parse(m[0]); } catch {} }
                      if (items.length > 0) {
                        setExtracted(items);
                        onToast({ type: 'success', message: `Extracted ${items.length} vocabulary items from YouTube!` });
                      } else {
                        onToast({ type: 'error', message: 'Could not extract vocabulary from this URL.' });
                      }
                    } catch (e) {
                      onToast({ type: 'error', message: 'YouTube extraction failed: ' + e.message });
                    }
                    setLoading(false);
                  }}
                >
                  {loading ? <><span className="spinner" /> Extracting...</> : '🎬 Extract from YouTube'}
                </button>
              </div>
            )}

            {tab === 'file' && (
              <div>
                <div
                  className={`upload-zone ${dragover ? 'dragover' : ''}`}
                  onClick={() => fileRef.current?.click()}
                  onDragOver={e => { e.preventDefault(); setDragover(true); }}
                  onDragLeave={() => setDragover(false)}
                  onDrop={e => { e.preventDefault(); setDragover(false); handleFile(e.dataTransfer.files[0]); }}
                >
                  <div className="upload-icon">📂</div>
                  <div style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 6 }}>Drop file here or click to browse</div>
                  <div className="text-sm text-muted">TXT, MD, PDF, JPG, PNG, MP4, MP3 (text / spoken vocab extracted automatically)</div>
                  <input type="file" ref={fileRef} style={{ display: 'none' }} accept=".txt,.md,.pdf,image/*,video/*,audio/*" onChange={e => handleFile(e.target.files[0])} />
                </div>
                {text && (
                  <div className="mt-16">
                    <div className="input-label">Extracted text from file:</div>
                    <textarea value={text} onChange={e => setText(e.target.value)} style={{ minHeight: 120 }} />
                    <button className="btn btn-primary mt-8" disabled={loading} onClick={() => doExtract(text)}>
                      {loading ? <><span className="spinner" /> Extracting...</> : '✨ Extract Vocabulary'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {tab === 'manual' && (
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16, marginBottom: 16, color: 'var(--accent)' }}>
                  ✍️ Add Vocabulary Manually
                </div>
                <div className="input-group">
                  <label className="input-label">Word / Phrase *</label>
                  <input value={manualWord} onChange={e => setManualWord(e.target.value)} placeholder="e.g., Ubiquitous, Break the ice" autoFocus />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="input-group">
                    <label className="input-label">Type / Category *</label>
                    <select value={manualType} onChange={e => setManualType(e.target.value)}>
                      <option value="word">Word</option>
                      <option value="idiom">Idiom</option>
                      <option value="phrase">Phrase</option>
                      <option value="phrasal_verb">Phrasal Verb</option>
                      <option value="synonym_set">Synonym Set</option>
                      <option value="antonym_set">Antonym Set</option>
                      <option value="homophone">Homophone</option>
                      <option value="foreign_word">Foreign Word</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Difficulty</label>
                    <select value={manualDifficulty} onChange={e => setManualDifficulty(e.target.value)}>
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Meaning / Definition *</label>
                  <textarea value={manualMeaning} onChange={e => setManualMeaning(e.target.value)} placeholder="Enter the definition..." style={{ minHeight: 60 }} />
                </div>
                <div className="input-group">
                  <label className="input-label">Example Sentence</label>
                  <textarea value={manualExample} onChange={e => setManualExample(e.target.value)} placeholder="Use the word/phrase in a sentence..." style={{ minHeight: 50 }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="input-group">
                    <label className="input-label">Synonyms <span className="text-xs text-muted">(comma separated)</span></label>
                    <input value={manualSynonyms} onChange={e => setManualSynonyms(e.target.value)} placeholder="e.g., big, large, huge" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Antonyms <span className="text-xs text-muted">(comma separated)</span></label>
                    <input value={manualAntonyms} onChange={e => setManualAntonyms(e.target.value)} placeholder="e.g., small, tiny" />
                  </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Custom Category Tag <span className="text-xs text-muted">(optional)</span></label>
                  <input value={manualCategory} onChange={e => setManualCategory(e.target.value)} placeholder="e.g., GRE, IELTS, Chapter 5, The Hindu Editorial" />
                </div>
                <div className="flex gap-8" style={{ marginTop: 8 }}>
                  <button className="btn btn-primary" onClick={handleManualAdd} disabled={!manualWord.trim() || !manualMeaning.trim()}>
                    ➕ Add to Vocabulary
                  </button>
                  <button className="btn btn-secondary" onClick={() => {
                    setManualWord(''); setManualMeaning(''); setManualExample('');
                    setManualSynonyms(''); setManualAntonyms(''); setManualCategory('');
                    setManualType('word'); setManualDifficulty('medium');
                  }}>
                    Clear Form
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Extracted preview */}
          <div className="card" style={{ height: 'fit-content' }}>
            <div className="card-title">Extracted Preview</div>
            {loading && (
              <div className="loading-overlay">
                <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />
                <div>Gemini is analyzing your text...</div>
              </div>
            )}
            {!loading && extracted.length === 0 && (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <p>Extracted vocabulary will appear here</p>
              </div>
            )}
            {extracted.length > 0 && (
              <>
                <div style={{ maxHeight: 350, overflowY: 'auto', marginBottom: 16 }}>
                  {extracted.map((item, i) => (
                    <div key={i} className="vocab-item">
                      <div className="flex items-center justify-between">
                        <span className="vocab-word" style={{ fontSize: 15 }}>{item.word}</span>
                        <div className="flex gap-8">
                          <TypeBadge type={item.type} />
                          <DifficultyBadge difficulty={item.difficulty} />
                        </div>
                      </div>
                      <div className="vocab-meaning">{item.meaning}</div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-primary w-full" onClick={saveToQueue}>
                  ✅ Add {extracted.length} Words to Queue
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── NEW: Error Analysis logic ───────────────────────────────────────────────────
function detectErrorPatterns(db) {
  const activeAndProblematic = db.vocabulary.filter(v => ['active', 'mastered'].includes(v.status) && v.error_count >= 2);
  const patterns = [];

  // 1. Phrasal verb root confusion
  const phrasalVerbs = activeAndProblematic.filter(v => v.type === 'phrasal_verb');
  const phrasalRoots = {};
  phrasalVerbs.forEach(v => {
    const root = v.word.split(' ')[0].toLowerCase();
    phrasalRoots[root] = phrasalRoots[root] || [];
    phrasalRoots[root].push(v);
  });
  Object.entries(phrasalRoots).forEach(([root, items]) => {
    if (items.length >= 2) {
      patterns.push({
        id: `phrasal_${root}`,
        icon: '🔄',
        title: `Phrasal Verbs with '${root}'`,
        description: `You frequently mix up phrasal verbs starting with '${root}'.`,
        items: items.map(i => i.id)
      });
    }
  });

  // 2. Idiom literal/figurative confusion
  const idioms = activeAndProblematic.filter(v => v.type === 'idiom');
  if (idioms.length >= 2) {
    patterns.push({
      id: `idiom_confusion`,
      icon: '🎭',
      title: `Idiom Trouble`,
      description: `Targeted practice for idioms you keep missing.`,
      items: idioms.slice(0, 5).map(i => i.id)
    });
  }

  // 3. Synonym pair confusion (e.g., affect vs effect)
  const synonymProblems = activeAndProblematic.filter(v => v.type === 'synonym_set' || (v.synonyms?.length > 0 && v.error_count >= 2));
  if (synonymProblems.length >= 2) {
    patterns.push({
      id: `synonym_confusion`,
      icon: '🔀',
      title: `Synonym Confusion`,
      description: `You mix up similar-meaning words. Practice distinguishing them.`,
      items: synonymProblems.slice(0, 5).map(i => i.id)
    });
  }

  // 4. Homophone mix-ups (e.g., council vs counsel)
  const homophones = activeAndProblematic.filter(v => v.type === 'homophone');
  if (homophones.length >= 1) {
    patterns.push({
      id: `homophone_mixup`,
      icon: '👂',
      title: `Homophone Mix-ups`,
      description: `Practice distinguishing words that sound alike but differ in meaning.`,
      items: homophones.slice(0, 5).map(i => i.id)
    });
  }

  // 5. Difficult words cluster (Catch-all for high errors)
  const hardWords = activeAndProblematic.filter(v => !['phrasal_verb', 'idiom', 'synonym_set', 'homophone'].includes(v.type) && v.error_count >= 3);
  if (hardWords.length >= 3) {
    patterns.push({
      id: `mixed_words`,
      icon: '🧠',
      title: `High Error Cluster`,
      description: `A customized comparison quiz for words you struggle to retain.`,
      items: hardWords.slice(0, 5).map(i => i.id)
    });
  }

  return patterns.slice(0, 4);
}

// ─── LEARN PAGE ────────────────────────────────────────────────────────────────
function LearnPage({ db, onDBUpdate, onToast, onNavigate }) {
  const [mode, setMode] = useState("menu");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizState, setQuizState] = useState(null);
  const [fillinState, setFillinState] = useState(null);
  const [synonymState, setSynonymState] = useState(null);
  const [sessionScore, setSessionScore] = useState({ correct: 0, total: 0 });
  const [quizPool, setQuizPool] = useState([]); // Support targeted practice pools
  const [sessionLimit, setSessionLimit] = useState(10);

  const activateItems = (database) => {
    const { retentionRate, backlog } = getDailyStats(database);
    let limit = 60;
    if (retentionRate < 80 || backlog > 60) limit = 0;
    else if (retentionRate < 85 || backlog > 30) limit = 30;
    else if (database.vocabulary.filter(v => v.status === 'active').length > 500) limit = 40;

    // Type balance: max 30% of daily intake from any single type (PRD F3)
    const typeCount = {};
    const maxPerType = Math.ceil(limit * 0.3);
    let activated = 0;
    const updated = database.vocabulary.map(v => {
      if (v.status === 'pending' && activated < limit) {
        const t = v.type || 'word';
        typeCount[t] = (typeCount[t] || 0);
        if (typeCount[t] < maxPerType) {
          typeCount[t]++;
          activated++;
          return { ...v, status: 'active', next_review: Date.now() };
        }
      }
      return v;
    });
    return { ...database, vocabulary: updated };
  };

  const getDailyStats = (database) => {
    const events7d = (database.learning_events || []).filter(e => e.timestamp > Date.now() - 7 * 86400000);
    const correct = events7d.filter(e => e.result).length;
    const retentionRate = events7d.length > 0 ? (correct / events7d.length) * 100 : 90;
    const backlog = (database.vocabulary || []).filter(v => v.status === 'active' && v.next_review <= Date.now()).length;
    return { retentionRate, backlog };
  };

  const dueItems = db.vocabulary.filter(v => v.status === 'active' && v.next_review <= Date.now());
  const activeItems = db.vocabulary.filter(v => v.status === 'active');

  const current = dueItems[currentIdx] || dueItems[0];

  const startSession = (m) => {
    const newDB = activateItems(db);
    onDBUpdate(newDB);
    setCurrentIdx(0);
    setFlipped(false);
    setSessionScore({ correct: 0, total: 0 });
    setSessionLimit(10);
    
    if (m === 'quiz') initQuiz(newDB);
    else if (m === 'fillin') initFillin(newDB, 0);
    else if (m === 'synonym') initSynonym(newDB, 0);
    
    setMode(m);
  };

  const startTargetedSession = (pattern) => {
    const items = db.vocabulary.filter(v => pattern.items.includes(v.id));
    if (items.length < 2) return;
    setQuizPool(items);
    setSessionLimit(Math.min(10, items.length * 2)); // Dynamic targeted session length
    setCurrentIdx(0);
    setSessionScore({ correct: 0, total: 0 });
    setMode('quiz');
    generateQuiz(items[0], items);
  };

  const initFillin = (database, idx) => {
    const pool = (database || db).vocabulary.filter(v => v.status === 'active' && v.example);
    if (!pool.length) return;
    const item = pool[idx % pool.length];
    const blanked = item.example.replace(new RegExp(item.word, 'gi'), '_____');
    setFillinState({ item, blanked, userInput: '', revealed: false, pool });
  };

  const initSynonym = (database, idx) => {
    const pool = (database || db).vocabulary.filter(v => v.status === 'active' && v.synonyms?.length > 0);
    if (pool.length < 2) return;
    const item = pool[idx % pool.length];
    const correctSyn = item.synonyms[0];
    const wrong = pool.filter(v => v.id !== item.id).sort(() => Math.random() - 0.5).slice(0, 3).map(v => v.word);
    const options = [...wrong, correctSyn].sort(() => Math.random() - 0.5);
    setSynonymState({ item, correctSyn, options, selected: null, pool });
  };

  const initQuiz = (database) => {
    const due = (database || db).vocabulary.filter(v => v.status === 'active');
    if (due.length < 2) return;
    setQuizPool(due);
    const item = due[currentIdx] || due[0];
    generateQuiz(item, due);
  };

  const generateQuiz = (item, pool) => {
    if (!item || !pool) return;
    // ensure others don't duplicate meaning correctly
    let others = pool.filter(v => v.id !== item.id && v.meaning !== item.meaning).sort(() => Math.random() - 0.5).slice(0, 3);
    // Pad from complete DB if pool is too small (e.g., targeted practice)
    if (others.length < 3) {
        const extra = db.vocabulary.filter(v => v.id !== item.id && v.meaning !== item.meaning).sort(() => Math.random() - 0.5).slice(0, 3 - others.length);
        others = [...others, ...extra];
    }
    const options = [...others.map(v => v.meaning), item.meaning].sort(() => Math.random() - 0.5);
    setQuizState({ item, options, correct: item.meaning, selected: null });
  };

  const recordEvent = (vocabId, result) => {
    const event = { id: generateId(), vocab_id: vocabId, timestamp: Date.now(), result, response_ms: 0, session_id: 'session-' + Date.now() };
    const updatedVocab = db.vocabulary.map(v => {
      if (v.id !== vocabId) return v;
      const newMastery = result ? Math.min(5, v.mastery_level + 1) : Math.max(0, v.mastery_level - 1);
      // PRD: On incorrect, next_review = now + 4h (line 448)
      const nextReview = result ? Date.now() + getSRSInterval(newMastery) : Date.now() + 4 * 3600000;
      const status = newMastery >= 5 ? 'mastered' : 'active';
      return { ...v, mastery_level: newMastery, last_review: Date.now(), next_review: nextReview, error_count: result ? v.error_count : v.error_count + 1, streak: result ? v.streak + 1 : 0, status };
    });
    const newDB = { ...db, vocabulary: updatedVocab, learning_events: [...db.learning_events, event] };
    onDBUpdate(newDB);
    return newDB;
  };

  const handleFlashcardResult = (result) => {
    if (!current) return;
    recordEvent(current.id, result);
    setSessionScore(s => ({ correct: s.correct + (result ? 1 : 0), total: s.total + 1 }));
    const newDue = db.vocabulary.filter(v => v.status === 'active' && v.next_review <= Date.now());
    if (currentIdx + 1 >= newDue.length) {
      onToast({ type: 'success', message: `Session done! ${sessionScore.correct + (result ? 1 : 0)}/${sessionScore.total + 1} correct` });
      setMode('menu');
    } else {
      setCurrentIdx(i => i + 1);
      setFlipped(false);
    }
  };

  const handleQuizAnswer = (option) => {
    if (!quizState || quizState.selected) return;
    const isCorrect = option === quizState.correct;
    setQuizState(s => ({ ...s, selected: option }));
    const newDB = recordEvent(quizState.item.id, isCorrect);
    setSessionScore(s => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
    setTimeout(() => {
      // Refresh the pool slightly for new db state (only for non targeted queries)
      const currentPool = quizPool.length > 0 ? quizPool : newDB.vocabulary.filter(v => v.status === 'active');
      const nextIdx = (currentIdx + 1) % currentPool.length;
      if (sessionScore.total + 1 >= sessionLimit) {
        onToast({ type: 'success', message: `${sessionLimit} Qs done! ${sessionScore.correct + (isCorrect ? 1 : 0)}/${sessionLimit} correct 🎉` });
        setMode('menu');
      } else {
        setCurrentIdx(nextIdx);
        generateQuiz(currentPool[nextIdx] || currentPool[0], currentPool);
      }
    }, 1200);
  };

  const dueCount = dueItems.length;

  if (mode === 'menu') {
    return (
      <div>
        <div className="page-header">
          {/* ── BACK BUTTON ── */}
          <div style={{ marginBottom: 12 }}>
            <BackButton onBack={() => onNavigate('dashboard')} label="Dashboard" />
          </div>
          <div className="page-title">Learn</div>
          <div className="page-subtitle">Spaced repetition learning engine</div>
        </div>
        <div className="content">
          {dueCount > 0 && (
            <div className="card mb-16" style={{ borderColor: 'var(--accent5)', background: 'rgba(255,166,87,0.05)' }}>
              <div className="flex items-center gap-12">
                <div style={{ fontSize: 32 }}>⏰</div>
                <div>
                  <div style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 4 }}>{dueCount} words are due for review</div>
                  <div className="text-sm text-muted">Start a session to maintain your retention rate</div>
                </div>
                <button className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={() => startSession('flashcard')}>Review Now</button>
              </div>
            </div>
          )}

          {/* Targeted Remediation (Error Patterns) */}
          {detectErrorPatterns(db).length > 0 && (
            <div className="card mb-16" style={{ borderColor: 'var(--danger)', background: 'rgba(248,81,73,0.05)' }}>
              <div className="card-title text-red" style={{ marginBottom: 12 }}>🚨 Targeted Practice Recommended</div>
              <div className="text-sm text-muted mb-16">We detected consistent confusion patterns. Fix them with a focused session.</div>
              {detectErrorPatterns(db).map(pattern => (
                <div key={pattern.id} className="flex items-center justify-between" style={{ background: 'var(--surface)', padding: '12px 14px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', marginBottom: 8 }}>
                  <div className="flex gap-12 items-center">
                    <div style={{ fontSize: 24 }}>{pattern.icon}</div>
                    <div>
                      <div className="text-sm text-bold">{pattern.title}</div>
                      <div className="text-xs text-muted">{pattern.description}</div>
                    </div>
                  </div>
                  <button className="btn btn-secondary btn-sm" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={() => startTargetedSession(pattern)}>
                    Fix Errors →
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="two-col">
            {[
              { icon: "🃏", title: "Flashcards", sub: `${activeItems.length} active words`, mode: 'flashcard', color: 'var(--accent)' },
              { icon: "🎯", title: "Quiz Mode", sub: `Multiple choice questions`, mode: 'quiz', color: 'var(--accent4)' },
              { icon: "✏️", title: "Fill in the Blank", sub: `Complete the sentence`, mode: 'fillin', color: 'var(--accent2)' },
              { icon: "🔗", title: "Synonym Match", sub: `Find the synonym`, mode: 'synonym', color: 'var(--accent5)' },
            ].map(m => (
              <button
                key={m.mode}
                onClick={() => {
                  if (activeItems.length < 2 && m.mode === 'quiz') { onToast({ type: 'error', message: 'Need at least 2 active words for quiz.' }); return; }
                  if (m.mode === 'fillin' && !db.vocabulary.some(v => v.status === 'active' && v.example)) { onToast({ type: 'error', message: 'No active words with example sentences yet.' }); return; }
                  if (m.mode === 'synonym' && !db.vocabulary.some(v => v.status === 'active' && v.synonyms?.length > 0)) { onToast({ type: 'error', message: 'No active words with synonyms yet.' }); return; }
                  startSession(m.mode);
                }}
                className="card"
                style={{ cursor: 'pointer', textAlign: 'left', border: `1px solid var(--border)`, width: '100%' }}
              >
                <div style={{ fontSize: 40, marginBottom: 12 }}>{m.icon}</div>
                <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 18, color: m.color, marginBottom: 6 }}>{m.title}</div>
                <div className="text-sm text-muted">{m.sub}</div>
              </button>
            ))}
          </div>

          {activeItems.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">📚</div>
              <h3>No words in learning queue</h3>
              <p>Upload study materials or load sample data to get started</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'flashcard') {
    if (!current) return (
      <div className="content" style={{ paddingTop: 40 }}>
        <div className="empty-state">
          <div className="empty-state-icon">✅</div>
          <h3>All caught up!</h3>
          <p>No words due for review right now. Check back later.</p>
          <button className="btn btn-secondary mt-16" onClick={() => setMode('menu')}>← Back to Learn</button>
        </div>
      </div>
    );

    return (
      <div>
        <div className="page-header">
          <div className="flex items-center gap-12">
            {/* ── BACK BUTTON ── */}
            <BackButton onBack={() => setMode('menu')} label="Learning Modes" />
            <div>
              <span className="text-muted text-sm">{currentIdx + 1} / {dueItems.length} due</span>
              <span className="text-sm" style={{ marginLeft: 12 }}>✓ {sessionScore.correct} / {sessionScore.total}</span>
            </div>
          </div>
        </div>
        <div className="content">
          <div className="progress-bar mb-16">
            <div className="progress-fill retention-fill-blue" style={{ width: `${((currentIdx) / dueItems.length) * 100}%` }} />
          </div>

          <div className="flashcard-container" onClick={() => setFlipped(f => !f)}>
            <div className={`flashcard ${flipped ? 'flipped' : ''}`}>
              <div className="flashcard-face flashcard-front">
                <TypeBadge type={current.type} />
                <div className="flashcard-word" style={{ marginTop: 16 }}>{current.word}</div>
                <DifficultyBadge difficulty={current.difficulty} />
                <MasteryDots level={current.mastery_level} />
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 12, fontSize: 13 }}
                  onClick={e => { e.stopPropagation(); speakWord(current.word); }}
                >🔊 Pronounce</button>
                <div className="flashcard-hint">Click card to reveal meaning</div>
              </div>
              <div className="flashcard-face flashcard-back">
                <TypeBadge type={current.type} />
                <div className="flashcard-word" style={{ fontSize: 20, marginTop: 12 }}>{current.word}</div>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ marginBottom: 8, fontSize: 12 }}
                  onClick={e => { e.stopPropagation(); speakWord(current.word); }}
                >🔊 Pronounce</button>
                <div className="flashcard-meaning">{current.meaning}</div>
                {current.example && <div className="flashcard-example">"{current.example}"</div>}
                {current.synonyms?.length > 0 && (
                  <div className="text-xs text-muted mt-8">Synonyms: {current.synonyms.slice(0,3).join(', ')}</div>
                )}
              </div>
            </div>
          </div>

          {flipped && (
            <div className="flex gap-12" style={{ justifyContent: 'center' }}>
              <button className="btn btn-danger btn-lg" onClick={() => { setFlipped(false); handleFlashcardResult(false); }}>✗ Missed</button>
              <button className="btn btn-secondary btn-lg" onClick={() => { setFlipped(false); handleFlashcardResult(false); }}>~ Unsure</button>
              <button className="btn btn-primary btn-lg" style={{ background: 'var(--accent2)', borderColor: 'var(--accent2)' }} onClick={() => { setFlipped(false); handleFlashcardResult(true); }}>✓ Got it!</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'quiz') {
    if (!quizState) return <div className="content" style={{ paddingTop: 40 }}><div className="loading-overlay"><div className="spinner" style={{ width: 32, height: 32 }} /><div>Loading quiz...</div></div></div>;

    return (
      <div>
        <div className="page-header">
          <div className="flex items-center gap-12">
            {/* ── BACK BUTTON ── */}
            <BackButton onBack={() => setMode('menu')} label="Learning Modes" />
            <div className="text-sm text-muted">Question {sessionScore.total + 1}/{sessionLimit} · Score: {sessionScore.correct}</div>
          </div>
        </div>
        <div className="content" style={{ maxWidth: 560 }}>
          <div className="progress-bar mb-16">
            <div className="progress-fill retention-fill-blue" style={{ width: `${(sessionScore.total / sessionLimit) * 100}%` }} />
          </div>
          <div className="card mb-16">
            <div className="text-xs text-muted mb-16">What does this mean?</div>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 26, color: 'var(--accent)', marginBottom: 8 }}>{quizState.item.word}</div>
            <div className="flex gap-8">
              <TypeBadge type={quizState.item.type} />
              <DifficultyBadge difficulty={quizState.item.difficulty} />
            </div>
          </div>
          {quizState.options.map((opt, i) => {
            let cls = '';
            if (quizState.selected) {
              if (opt === quizState.correct) cls = 'correct';
              else if (opt === quizState.selected) cls = 'incorrect';
            }
            return (
              <div key={i} className={`quiz-option ${cls} ${quizState.selected ? 'disabled' : ''}`} onClick={() => handleQuizAnswer(opt)}>
                <span style={{ opacity: 0.5, marginRight: 8 }}>{String.fromCharCode(65 + i)}.</span>
                {opt}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── FILL IN THE BLANK ──
  if (mode === 'fillin') {
    if (!fillinState) return <div className="content" style={{ paddingTop: 40 }}><div className="loading-overlay"><div className="spinner" style={{ width: 32, height: 32 }} /><div>Loading...</div></div></div>;
    const { item, blanked, revealed } = fillinState;
    return (
      <div>
        <div className="page-header">
          <div className="flex items-center gap-12">
            {/* ── BACK BUTTON ── */}
            <BackButton onBack={() => setMode('menu')} label="Learning Modes" />
            <div className="text-sm text-muted">Fill in the Blank · Score: {sessionScore.correct}/{sessionScore.total}</div>
          </div>
        </div>
        <div className="content" style={{ maxWidth: 560 }}>
          <div className="card mb-16">
            <div className="flex items-center justify-between mb-16">
              <div className="flex gap-8"><TypeBadge type={item.type} /><DifficultyBadge difficulty={item.difficulty} /></div>
              <button className="btn btn-secondary btn-sm" onClick={() => speakWord(item.word)}>🔊</button>
            </div>
            <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 15, marginBottom: 10, color: 'var(--text2)', letterSpacing: 0.5 }}>Complete the sentence:</div>
            <div style={{ fontSize: 18, lineHeight: 1.8, color: 'var(--text)', marginBottom: 20, background: 'var(--surface2)', padding: '16px 20px', borderRadius: 8 }}>
              {blanked}
            </div>
            {!revealed ? (
              <>
                <input
                  value={fillinState.userInput}
                  onChange={e => setFillinState(s => ({ ...s, userInput: e.target.value }))}
                  placeholder="Type the missing word..."
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      const correct = fillinState.userInput.trim().toLowerCase() === item.word.toLowerCase();
                      setFillinState(s => ({ ...s, revealed: true, wasCorrect: correct }));
                      setSessionScore(sc => ({ correct: sc.correct + (correct ? 1 : 0), total: sc.total + 1 }));
                      recordEvent(item.id, correct);
                    }
                  }}
                  style={{ marginBottom: 10 }}
                  autoFocus
                />
                <button className="btn btn-primary w-full" onClick={() => {
                  const correct = fillinState.userInput.trim().toLowerCase() === item.word.toLowerCase();
                  setFillinState(s => ({ ...s, revealed: true, wasCorrect: correct }));
                  setSessionScore(sc => ({ correct: sc.correct + (correct ? 1 : 0), total: sc.total + 1 }));
                  recordEvent(item.id, correct);
                }}>Check Answer</button>
              </>
            ) : (
              <>
                <div style={{ padding: '12px 16px', borderRadius: 8, marginBottom: 16, background: fillinState.wasCorrect ? 'rgba(63,185,80,0.1)' : 'rgba(248,81,73,0.1)', border: `1px solid ${fillinState.wasCorrect ? 'var(--accent2)' : 'var(--danger)'}`, color: fillinState.wasCorrect ? 'var(--accent2)' : 'var(--danger)' }}>
                  {fillinState.wasCorrect ? '✓ Correct!' : `✗ The answer was: ${item.word}`}
                </div>
                <div className="text-sm text-muted mb-16">{item.meaning}</div>
                <button className="btn btn-primary w-full" onClick={() => {
                  const newIdx = (currentIdx + 1) % fillinState.pool.length;
                  setCurrentIdx(newIdx);
                  initFillin(null, newIdx);
                }}>Next Word →</button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── SYNONYM MATCH ──
  if (mode === 'synonym') {
    if (!synonymState) return <div className="content" style={{ paddingTop: 40 }}><div className="loading-overlay"><div className="spinner" style={{ width: 32, height: 32 }} /><div>Loading...</div></div></div>;
    const { item, correctSyn, options, selected: sel } = synonymState;
    return (
      <div>
        <div className="page-header">
          <div className="flex items-center gap-12">
            {/* ── BACK BUTTON ── */}
            <BackButton onBack={() => setMode('menu')} label="Learning Modes" />
            <div className="text-sm text-muted">Synonym Match · Score: {sessionScore.correct}/{sessionScore.total}</div>
          </div>
        </div>
        <div className="content" style={{ maxWidth: 560 }}>
          <div className="card mb-16">
            <div className="text-xs text-muted mb-16">Which word is a synonym of...</div>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 28, color: 'var(--accent4)', marginBottom: 8 }}>{item.word}</div>
            <div className="flex gap-8 mb-16">
              <TypeBadge type={item.type} />
              <DifficultyBadge difficulty={item.difficulty} />
              <button className="btn btn-secondary btn-sm" onClick={() => speakWord(item.word)}>🔊</button>
            </div>
          </div>
          {options.map((opt, i) => {
            let cls = '';
            if (sel) {
              if (opt === correctSyn) cls = 'correct';
              else if (opt === sel) cls = 'incorrect';
            }
            return (
              <div key={i} className={`quiz-option ${cls} ${sel ? 'disabled' : ''}`} onClick={() => {
                if (sel) return;
                const correct = opt === correctSyn;
                setSynonymState(s => ({ ...s, selected: opt }));
                setSessionScore(sc => ({ correct: sc.correct + (correct ? 1 : 0), total: sc.total + 1 }));
                recordEvent(item.id, correct);
                setTimeout(() => {
                  const newIdx = (currentIdx + 1) % synonymState.pool.length;
                  setCurrentIdx(newIdx);
                  initSynonym(null, newIdx);
                }, 1200);
              }}>
                <span style={{ opacity: 0.5, marginRight: 8 }}>{String.fromCharCode(65 + i)}.</span>
                {opt}
              </div>
            );
          })}
        </div>
      </div>
    );
  }
}

// ─── VOCABULARY LIST PAGE ──────────────────────────────────────────────────────
function VocabPage({ db, onDBUpdate, onToast, onNavigate }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = db.vocabulary.filter(v => {
    const matchSearch = !search || v.word.toLowerCase().includes(search.toLowerCase()) || v.meaning.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'all' || v.type === filterType;
    const matchStatus = filterStatus === 'all' || v.status === filterStatus;
    return matchSearch && matchType && matchStatus;
  });

  const deleteWord = (id) => {
    const newDB = { ...db, vocabulary: db.vocabulary.filter(v => v.id !== id) };
    onDBUpdate(newDB);
    setSelected(null);
    onToast({ type: 'success', message: 'Word removed.' });
  };

  const types = ['all', ...new Set(db.vocabulary.map(v => v.type))];

  return (
    <div>
      <div className="page-header">
        {/* ── BACK BUTTON ── */}
        <div style={{ marginBottom: 12 }}>
          <BackButton onBack={() => onNavigate('dashboard')} label="Dashboard" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="page-title">Vocabulary</div>
            <div className="page-subtitle">{db.vocabulary.length} total words</div>
          </div>
        </div>
      </div>
      <div className="content">
        <div className="flex gap-8 mb-16">
          <input placeholder="Search words..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1 }} />
          <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ width: 160 }}>
            {types.map(t => <option key={t} value={t}>{t === 'all' ? 'All Types' : t.replace(/_/g,' ')}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 140 }}>
            {['all','pending','active','mastered'].map(s => <option key={s} value={s}>{s === 'all' ? 'All Status' : s}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <h3>No vocabulary found</h3>
            <p>Try adjusting your search or upload new resources</p>
          </div>
        ) : (
          filtered.map(v => (
            <div key={v.id} className="vocab-item" onClick={() => setSelected(v)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <span className="vocab-word">{v.word}</span>
                  <TypeBadge type={v.type} />
                  <DifficultyBadge difficulty={v.difficulty} />
                </div>
                <div className="flex items-center gap-8">
                  <MasteryDots level={v.mastery_level} />
                  <span className={`badge ${v.status === 'mastered' ? 'badge-green' : v.status === 'active' ? 'badge-blue' : 'badge-yellow'}`}>{v.status}</span>
                </div>
              </div>
              <div className="vocab-meaning">{v.meaning}</div>
            </div>
          ))
        )}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-16">
              <div>
                <div className="modal-title">{selected.word}</div>
                <div className="flex gap-8">
                  <TypeBadge type={selected.type} />
                  <DifficultyBadge difficulty={selected.difficulty} />
                </div>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="input-group">
              <div className="input-label">Meaning</div>
              <p className="text-sm">{selected.meaning}</p>
            </div>
            {selected.example && (
              <div className="input-group">
                <div className="input-label">Example</div>
                <p className="text-sm" style={{ fontStyle: 'italic', color: 'var(--text2)' }}>"{selected.example}"</p>
              </div>
            )}
            {selected.synonyms?.length > 0 && (
              <div className="input-group">
                <div className="input-label">Synonyms</div>
                <div className="flex gap-8" style={{ flexWrap: 'wrap' }}>{selected.synonyms.map(s => <span key={s} className="badge badge-blue">{s}</span>)}</div>
              </div>
            )}
            {selected.antonyms?.length > 0 && (
              <div className="input-group">
                <div className="input-label">Antonyms</div>
                <div className="flex gap-8" style={{ flexWrap: 'wrap' }}>{selected.antonyms.map(a => <span key={a} className="badge badge-red">{a}</span>)}</div>
              </div>
            )}
            <hr className="divider" />
            <div className="flex justify-between text-sm text-muted mb-16">
              <span>Mastery: {selected.mastery_level}/5</span>
              <span>Errors: {selected.error_count}</span>
              <span>Streak: {selected.streak}</span>
              <span>Status: {selected.status}</span>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => deleteWord(selected.id)}>🗑 Remove Word</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── NEW: Background Analytics logic ────────────────────────────────────────────────
async function generateBackgroundReport(db, onDBUpdate, force = false, notify = false) {
  const events4h = db.learning_events.filter(e => e.timestamp > Date.now() - 4 * 3600000);
  const events7d = db.learning_events.filter(e => e.timestamp > Date.now() - 7 * 86400000);
  const correct7d = events7d.filter(e => e.result).length;
  const retention = events7d.length > 0 ? Math.round((correct7d / events7d.length) * 100) : 0;

  const weakWords = db.vocabulary.filter(v => v.error_count >= 3).sort((a,b) => b.error_count - a.error_count);
  const errorsByType = db.vocabulary.reduce((acc, v) => {
    if (v.error_count > 0) acc[v.type] = (acc[v.type] || 0) + v.error_count;
    return acc;
  }, {});

  const metrics = {
    totalVocab: db.vocabulary.length,
    activeVocab: db.vocabulary.filter(v => v.status === 'active').length,
    masteredVocab: db.vocabulary.filter(v => v.status === 'mastered').length,
    retentionRate: retention,
    wordsReviewedLast4h: new Set(events4h.map(e => e.vocab_id)).size,
    correctLast4h: events4h.filter(e => e.result).length,
    backlogSize: db.vocabulary.filter(v => v.status === 'active' && v.next_review <= Date.now()).length,
    weakAreas: Object.entries(errorsByType).sort((a,b) => b[1]-a[1]).slice(0,3).map(([t,c]) => `${t}: ${c} errors`),
    topWeakWords: weakWords.slice(0,5).map(v => v.word)
  };

  const insight = await generateAnalyticsInsight(metrics);
  if (!insight) throw new Error("Could not reach Gemini API.");
  
  const report = { id: generateId(), generated_at: Date.now(), metrics, insight, cycle_hours: 4 };
  const newDB = { ...db, reports: [...(db.reports || []), report] };
  onDBUpdate(newDB);

  if (notify && 'Notification' in window && Notification.permission === 'granted' && db.settings?.notificationsEnabled) {
    new Notification('VocabCoach Report', { body: insight, icon: '/icons/icon-192.png' });
  }
}

// ─── ANALYTICS PAGE ────────────────────────────────────────────────────────────
function AnalyticsPage({ db, onDBUpdate, onToast, onNavigate }) {
  const [loading, setLoading] = useState(false);

  const events7d = db.learning_events.filter(e => e.timestamp > Date.now() - 7 * 86400000);
  const events4h = db.learning_events.filter(e => e.timestamp > Date.now() - 4 * 3600000);
  const correct7d = events7d.filter(e => e.result).length;
  const retention = events7d.length > 0 ? Math.round((correct7d / events7d.length) * 100) : 0;

  const weakWords = db.vocabulary.filter(v => v.error_count >= 3).sort((a,b) => b.error_count - a.error_count).slice(0, 10);
  const errorsByType = db.vocabulary.reduce((acc, v) => {
    if (v.error_count > 0) acc[v.type] = (acc[v.type] || 0) + v.error_count;
    return acc;
  }, {});

  const generateReport = async () => {
    setLoading(true);
    try {
      await generateBackgroundReport(db, onDBUpdate, true, false);
      onToast({ type: 'success', message: 'Report generated successfully!' });
    } catch (e) {
      onToast({ type: 'error', message: 'Report generation failed: ' + e.message });
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header">
        {/* ── BACK BUTTON ── */}
        <div style={{ marginBottom: 12 }}>
          <BackButton onBack={() => onNavigate('dashboard')} label="Dashboard" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="page-title">Analytics</div>
            <div className="page-subtitle">AI-powered insights every 4 hours</div>
          </div>
          <button className="btn btn-primary" disabled={loading} onClick={generateReport}>
            {loading ? <><span className="spinner" /> Generating...</> : '🤖 Generate Report'}
          </button>
        </div>
      </div>
      <div className="content">
        <div className="two-col">
          <div className="card">
            <div className="card-title">Performance Overview</div>
            {[
              { label: "Retention Rate (7d)", value: `${retention}%`, color: retention >= 85 ? 'var(--accent2)' : retention >= 70 ? 'var(--accent)' : 'var(--danger)' },
              { label: "Total Reviews (7d)", value: events7d.length },
              { label: "Reviews Last 4h", value: events4h.length },
              { label: "Weak Words (3+ errors)", value: weakWords.length, color: weakWords.length > 5 ? 'var(--danger)' : 'var(--text)' },
            ].map(s => (
              <div key={s.label} className="flex justify-between items-center" style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span className="text-sm text-muted">{s.label}</span>
                <span className="text-bold" style={{ color: s.color || 'var(--text)' }}>{s.value}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">Error Analysis by Type</div>
            {Object.keys(errorsByType).length === 0 ? (
              <div className="text-sm text-muted">No errors recorded yet.</div>
            ) : (
              Object.entries(errorsByType).sort((a,b) => b[1]-a[1]).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                  <TypeBadge type={type} />
                  <div className="flex items-center gap-8">
                    <div className="progress-bar" style={{ width: 80, marginBottom: 0 }}>
                      <div style={{ width: `${Math.min((count / Math.max(...Object.values(errorsByType))) * 100, 100)}%`, height: '100%', background: 'var(--danger)', borderRadius: 3 }} />
                    </div>
                    <span className="text-sm text-bold text-red">{count}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {weakWords.length > 0 && (
          <div className="card mt-16">
            <div className="card-title">Weak Words (≥3 Errors)</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
              {weakWords.map(v => (
                <div key={v.id} style={{ padding: '10px 12px', background: 'rgba(248,81,73,0.05)', border: '1px solid rgba(248,81,73,0.2)', borderRadius: 8 }}>
                  <div className="flex justify-between items-center">
                    <span className="text-bold" style={{ fontSize: 14 }}>{v.word}</span>
                    <span className="badge badge-red">{v.error_count}✗</span>
                  </div>
                  <div className="text-xs text-muted mt-8">{v.meaning.substring(0, 50)}...</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="card mt-16">
          <div className="card-title">Report History</div>
          {db.reports.length === 0 ? (
            <div className="text-sm text-muted">No reports generated yet. Click "Generate Report" to get AI insights.</div>
          ) : (
            [...db.reports].reverse().slice(0, 5).map(r => (
              <div key={r.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                <div className="flex justify-between items-center mb-16">
                  <span className="text-sm text-bold">Report</span>
                  <span className="text-xs text-muted">{new Date(r.generated_at).toLocaleString()}</span>
                </div>
                <p className="text-sm" style={{ lineHeight: 1.7, color: 'var(--text)' }}>{r.insight}</p>
                <div className="flex gap-8 mt-8">
                  <span className="badge badge-blue">Retention: {r.metrics.retentionRate}%</span>
                  <span className="badge badge-purple">Backlog: {r.metrics.backlogSize}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ─── CHAT PAGE ─────────────────────────────────────────────────────────────────
function ChatPage({ db, onDBUpdate, onToast, onNavigate }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef();

  const history = db.chat_history || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const getLearningData = () => {
    const events7d = db.learning_events.filter(e => e.timestamp > Date.now() - 7 * 86400000);
    const correct7d = events7d.filter(e => e.result).length;
    return {
      total: db.vocabulary.length,
      active: db.vocabulary.filter(v => v.status === 'active').length,
      mastered: db.vocabulary.filter(v => v.status === 'mastered').length,
      pending: db.vocabulary.filter(v => v.status === 'pending').length,
      retentionRate: events7d.length > 0 ? Math.round((correct7d / events7d.length) * 100) : 0,
      backlog: db.vocabulary.filter(v => v.status === 'active' && v.next_review <= Date.now()).length,
    };
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { id: generateId(), timestamp: Date.now(), role: 'user', content: input };
    const newHistory = [...history, userMsg];
    const newDB = { ...db, chat_history: newHistory };
    onDBUpdate(newDB);
    setInput("");
    setLoading(true);
    try {
      const reply = await chatWithGemini(input, getLearningData(), newHistory);
      const assistantMsg = { id: generateId(), timestamp: Date.now(), role: 'assistant', content: reply };
      const finalDB = { ...newDB, chat_history: [...newHistory, assistantMsg] };
      onDBUpdate(finalDB);
    } catch (e) {
      onToast({ type: 'error', message: 'Chat failed: ' + e.message });
    }
    setLoading(false);
  };

  const suggestedQuestions = [
    "How is my vocabulary retention?",
    "What should I focus on today?",
    "I have an exam in 2 weeks. What's my strategy?",
    "Why am I struggling with phrasal verbs?"
  ];

  return (
    <div>
      <div className="page-header">
        {/* ── BACK BUTTON ── */}
        <div style={{ marginBottom: 12 }}>
          <BackButton onBack={() => onNavigate('dashboard')} label="Dashboard" />
        </div>
        <div className="page-title">AI Strategy Coach</div>
        <div className="page-subtitle">Your personal Gemini-powered vocabulary strategist</div>
      </div>
      <div className="content">
        <div className="two-col">
          <div>
            <div className="chat-messages">
              {history.length === 0 && (
                <div className="message assistant">
                  <div className="message-avatar">🤖</div>
                  <div className="message-content">
                    <strong>Hi! I'm your AI Vocabulary Coach.</strong> I have full access to your learning data and can help you optimize your study strategy. What would you like to know?
                  </div>
                </div>
              )}
              {history.map(msg => (
                <div key={msg.id} className={`message ${msg.role}`}>
                  <div className="message-avatar">{msg.role === 'user' ? '👤' : '🤖'}</div>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))}
              {loading && (
                <div className="message assistant">
                  <div className="message-avatar">🤖</div>
                  <div className="message-content"><span className="spinner" /></div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="flex gap-8">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask your vocabulary coach..."
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
              />
              <button className="btn btn-primary" disabled={loading || !input.trim()} onClick={sendMessage}>
                {loading ? <span className="spinner" /> : '→'}
              </button>
            </div>
          </div>

          <div className="card" style={{ height: 'fit-content' }}>
            <div className="card-title">Quick Questions</div>
            {suggestedQuestions.map(q => (
              <button key={q} className="btn btn-secondary w-full" style={{ marginBottom: 8, textAlign: 'left', justifyContent: 'flex-start', fontSize: 13 }} onClick={() => { setInput(q); }}>
                {q}
              </button>
            ))}
            <hr className="divider" />
            <div className="card-title">Your Stats</div>
            {Object.entries(getLearningData()).map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm" style={{ marginBottom: 6 }}>
                <span className="text-muted">{k.replace(/([A-Z])/g,' $1').trim()}</span>
                <span className="text-bold">{typeof v === 'number' && k === 'retentionRate' ? `${v}%` : v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SETTINGS PAGE ─────────────────────────────────────────────────────────────
function SettingsPage({ db, onDBUpdate, onToast, onNavigate }) {
  const [settings, setSettings] = useState(db.settings || {});

  const save = () => {
    onDBUpdate({ ...db, settings });
    onToast({ type: 'success', message: 'Settings saved!' });
  };

  const handleNotificationToggle = (e) => {
    const enabled = e.target.checked;
    setSettings(s => ({ ...s, notificationsEnabled: enabled }));
    if (enabled && 'Notification' in window) {
      if (Notification.permission !== "granted") {
        Notification.requestPermission();
      }
    }
  };

  const clearData = () => {
    if (!confirm('Clear all vocabulary and learning data? This cannot be undone.')) return;
    onDBUpdate({ ...defaultDB });
    onToast({ type: 'success', message: 'All data cleared.' });
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'vocab_coach_backup.json'; a.click();
    URL.revokeObjectURL(url);
    onToast({ type: 'success', message: 'Data exported!' });
  };

  return (
    <div>
      <div className="page-header">
        {/* ── BACK BUTTON ── */}
        <div style={{ marginBottom: 12 }}>
          <BackButton onBack={() => onNavigate('dashboard')} label="Dashboard" />
        </div>
        <div className="page-title">Settings</div>
        <div className="page-subtitle">Configure your learning experience</div>
      </div>
      <div className="content">
        <div className="two-col">
          <div className="card">
            <div className="card-title">API Configuration</div>
            <div className="input-group">
              <label className="input-label">Gemini API Key</label>
              <input type="password" value={settings.apiKey || ''} onChange={e => setSettings(s => ({ ...s, apiKey: e.target.value }))} placeholder="AIza..." />
              <div className="text-xs text-muted mt-8">Pre-configured. Get your key at ai.google.dev</div>
            </div>
            <div className="input-group">
              <label className="input-label">Daily New Words Goal</label>
              <input type="number" value={settings.dailyGoal || 20} min={5} max={100} onChange={e => setSettings(s => ({ ...s, dailyGoal: +e.target.value }))} />
            </div>
            
            <div className="input-group flex items-center justify-between" style={{ marginTop: 20 }}>
              <div>
                <label className="input-label" style={{ marginBottom: 2 }}>Enable Notifications</label>
                <div className="text-xs text-muted">Get revision reminders and 4-hour AI reports</div>
              </div>
              <input type="checkbox" style={{ width: 18, height: 18, cursor: 'pointer' }} checked={settings.notificationsEnabled || false} onChange={handleNotificationToggle} />
            </div>

            <button className="btn btn-primary mt-16" onClick={save}>Save Settings</button>
          </div>

          <div className="card">
            <div className="card-title">Data Management</div>
            <div style={{ marginBottom: 12 }}>
              <div className="text-sm text-muted mb-16">Total vocabulary: <strong>{db.vocabulary.length}</strong> words</div>
              <div className="text-sm text-muted mb-16">Learning events: <strong>{db.learning_events.length}</strong></div>
              <div className="text-sm text-muted mb-16">Reports generated: <strong>{db.reports.length}</strong></div>
            </div>
            <div className="flex gap-8 flex-col">
              <button className="btn btn-secondary" onClick={exportData}>📥 Export Data</button>
              <button className="btn btn-danger" onClick={clearData}>🗑 Clear All Data</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PLANNER PAGE ──────────────────────────────────────────────────────────────
function PlannerPage({ db, onDBUpdate, onToast, onNavigate }) {
  const [planLoading, setPlanLoading] = useState(false);
  const [aiPlan, setAiPlan] = useState(db.reports?.find(r => r.plan)?.plan || null);

  const vocab = db.vocabulary;
  const events7d = db.learning_events.filter(e => e.timestamp > Date.now() - 7 * 86400000);
  const correct7d = events7d.filter(e => e.result).length;
  const retentionRate = events7d.length > 0 ? Math.round((correct7d / events7d.length) * 100) : 90;
  const backlog = vocab.filter(v => v.status === 'active' && v.next_review <= Date.now()).length;
  const pending = vocab.filter(v => v.status === 'pending').length;
  const active = vocab.filter(v => v.status === 'active').length;
  const mastered = vocab.filter(v => v.status === 'mastered').length;

  let intakeLimit = 60;
  let planStatus = 'optimal';
  let planMsg = '';
  if (retentionRate < 80 || backlog > 60) {
    intakeLimit = 0;
    planStatus = 'blocked';
    planMsg = 'Focus on revision — backlog is too high or retention is below 80%.';
  } else if (retentionRate < 85 || backlog > 30) {
    intakeLimit = 30;
    planStatus = 'reduced';
    planMsg = 'Moderate intake — clear your backlog before adding more.';
  } else {
    planMsg = 'Great retention! You can safely add up to 60 new words today.';
  }

  const typeGroups = vocab.filter(v => v.status === 'pending').reduce((acc, v) => {
    acc[v.type] = (acc[v.type] || 0) + 1; return acc;
  }, {});

  const todayIntake = Math.min(intakeLimit, pending);
  const typeAllocation = Object.entries(typeGroups).map(([type, count]) => ({
    type,
    available: count,
    today: Math.min(count, Math.floor(todayIntake * 0.3))
  }));

  const generateAIPlan = async () => {
    setPlanLoading(true);
    try {
      const prompt = `You are a vocabulary learning planner for competitive exam students.
Generate a concise daily study plan based on this data:
- Retention rate: ${retentionRate}%
- Backlog (overdue): ${backlog} words
- Pending (not started): ${pending} words
- Active in learning: ${active} words
- Mastered: ${mastered} words
- Today's new word intake limit: ${intakeLimit}
- Vocabulary type distribution pending: ${JSON.stringify(typeGroups)}

Write a friendly, specific 3-4 sentence daily plan. Include: what to focus on today, how many words to review vs learn new, and one motivational tip. Be direct and concise.`;
      const plan = await callGemini(prompt);
      setAiPlan(plan);
      const report = { id: generateId(), generated_at: Date.now(), plan, metrics: { retentionRate, backlog, intakeLimit } };
      onDBUpdate({ ...db, reports: [...(db.reports || []), report] });
      onToast({ type: 'success', message: 'Daily plan generated!' });
    } catch (e) {
      onToast({ type: 'error', message: 'Plan generation failed: ' + e.message });
    }
    setPlanLoading(false);
  };

  const statusColors = { optimal: 'var(--accent2)', reduced: 'var(--warn)', blocked: 'var(--danger)' };
  const statusLabels = { optimal: '✅ Optimal', reduced: '⚠️ Reduced Intake', blocked: '🚫 Revision Only' };

  return (
    <div>
      <div className="page-header">
        {/* ── BACK BUTTON ── */}
        <div style={{ marginBottom: 12 }}>
          <BackButton onBack={() => onNavigate('dashboard')} label="Dashboard" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="page-title">Daily Planner</div>
            <div className="page-subtitle">Intelligent vocabulary intake based on your performance</div>
          </div>
          <button className="btn btn-primary" disabled={planLoading} onClick={generateAIPlan}>
            {planLoading ? <><span className="spinner" /> Generating...</> : '🤖 Generate AI Plan'}
          </button>
        </div>
      </div>
      <div className="content">

        <div className="card mb-16" style={{ borderColor: statusColors[planStatus], background: `${statusColors[planStatus]}11` }}>
          <div className="flex items-center gap-12">
            <div style={{ fontSize: 40 }}>{planStatus === 'optimal' ? '🚀' : planStatus === 'reduced' ? '⚡' : '🔄'}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16, color: statusColors[planStatus], marginBottom: 4 }}>
                {statusLabels[planStatus]}
              </div>
              <div className="text-sm text-muted">{planMsg}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 36, color: statusColors[planStatus], lineHeight: 1 }}>{intakeLimit}</div>
              <div className="text-xs text-muted">new words/day</div>
            </div>
          </div>
        </div>

        <div className="two-col">
          <div className="card">
            <div className="card-title">Planner Inputs</div>
            {[
              { label: 'Retention Rate (7d)', value: `${retentionRate}%`, color: retentionRate >= 85 ? 'var(--accent2)' : retentionRate >= 70 ? 'var(--accent)' : 'var(--danger)' },
              { label: 'Revision Backlog', value: backlog, color: backlog > 60 ? 'var(--danger)' : backlog > 30 ? 'var(--warn)' : 'var(--accent2)' },
              { label: 'Pending Queue', value: pending, color: 'var(--text)' },
              { label: 'Active Words', value: active, color: 'var(--accent)' },
              { label: 'Mastered', value: mastered, color: 'var(--accent2)' },
            ].map(s => (
              <div key={s.label} className="flex justify-between items-center" style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span className="text-sm text-muted">{s.label}</span>
                <span className="text-bold" style={{ color: s.color }}>{s.value}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">Today's Word Allocation</div>
            {typeAllocation.length === 0 ? (
              <div className="text-sm text-muted">No pending words in queue.</div>
            ) : (
              typeAllocation.map(({ type, available, today }) => (
                <div key={type} style={{ marginBottom: 14 }}>
                  <div className="flex items-center justify-between" style={{ marginBottom: 5 }}>
                    <TypeBadge type={type} />
                    <span className="text-sm text-muted">{today} of {available} available</span>
                  </div>
                  <div className="progress-bar">
                    <div style={{ width: `${available > 0 ? (today / available) * 100 : 0}%`, height: '100%', background: 'var(--accent)', borderRadius: 3 }} />
                  </div>
                </div>
              ))
            )}
            <hr className="divider" />
            <div className="flex justify-between text-sm">
              <span className="text-muted">Total introducing today</span>
              <span className="text-bold text-accent">{todayIntake} words</span>
            </div>
          </div>
        </div>

        <div className="card mt-16">
          <div className="card-title">Spaced Repetition Schedule</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
            {[
              { level: 0, label: 'New', interval: '4 hrs', count: vocab.filter(v => v.mastery_level === 0 && v.status === 'active').length },
              { level: 1, label: 'Seen', interval: '1 day', count: vocab.filter(v => v.mastery_level === 1).length },
              { level: 2, label: 'Recognized', interval: '3 days', count: vocab.filter(v => v.mastery_level === 2).length },
              { level: 3, label: 'Familiar', interval: '7 days', count: vocab.filter(v => v.mastery_level === 3).length },
              { level: 4, label: 'Known', interval: '14 days', count: vocab.filter(v => v.mastery_level === 4).length },
              { level: 5, label: 'Mastered', interval: '30 days', count: vocab.filter(v => v.mastery_level === 5).length },
            ].map(s => (
              <div key={s.level} style={{ textAlign: 'center', padding: '14px 8px', background: 'var(--surface2)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 22, fontFamily: 'Syne', fontWeight: 800, color: s.level === 5 ? 'var(--accent2)' : s.level >= 3 ? 'var(--accent)' : 'var(--text2)' }}>{s.count}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', marginTop: 2 }}>{s.label}</div>
                <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 2 }}>{s.interval}</div>
                <MasteryDots level={s.level} />
              </div>
            ))}
          </div>
        </div>

        {aiPlan && (
          <div className="card mt-16" style={{ borderColor: 'var(--accent)', background: 'rgba(88,166,255,0.04)' }}>
            <div className="card-title" style={{ color: 'var(--accent)' }}>🤖 AI Daily Plan</div>
            <p className="text-sm" style={{ lineHeight: 1.8 }}>{aiPlan}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
function App() {
  const [db, setDB] = useState(null); // Init to null for async IndexedDB load
  const [page, setPage] = useState("dashboard");
  const [toast, setToast] = useState(null);

  // ── INIT FROM INDEXEDDB ──
  useEffect(() => {
    initIndexedDB()
      .then(loadedDB => setDB(loadedDB))
      .catch(e => {
        console.error("Failed to load IndexedDB", e);
        setDB(loadDB()); // fallback to localStorage load
      });
  }, []);

  // ── THEME STATE ──
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('vocab_coach_theme');
    return saved !== null ? saved === 'dark' : true; // default dark
  });

  // Apply theme and PWA
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('vocab_coach_theme', isDark ? 'dark' : 'light');

    // ── PWA INJECTION ──
    if (!document.getElementById('vocab-manifest')) {
      const link = document.createElement('link');
      link.id = 'vocab-manifest';
      link.rel = 'manifest';
      link.href = './manifest.json';
      document.head.appendChild(link);
    }
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(err => console.log('SW Registration skipped/failed', err.message));
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark(d => !d);
  }, []);

  const saveTimeout = useRef(null);

  const handleDBUpdate = useCallback((newDB) => {
    setDB(newDB);
    // Debounce IndexedDB writes
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => {
      saveDB(newDB);
    }, 500);
  }, []);

  const showToast = useCallback((t) => { setToast(t); }, []);

  // ── BACKGROUND SYNC / NOTIFICATIONS ──
  useEffect(() => {
    if (!db) return; // Wait until loaded

    // Attempt permission if active
    if (db.settings?.notificationsEnabled && 'Notification' in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    const interval = setInterval(() => {
      const now = Date.now();
      initIndexedDB().then(dbFresh => {
        // 1. Revision Reminders
        if (dbFresh.settings?.notificationsEnabled && 'Notification' in window && Notification.permission === "granted") {
          const lastDueNotif = localStorage.getItem('vocab_last_due_notif') || 0;
          if (now - lastDueNotif > 60 * 60 * 1000) { // Max 1 per hour
            const dueCount = dbFresh.vocabulary.filter(v => ['active', 'mastered'].includes(v.status) && v.next_review <= now).length;
            if (dueCount > 0) {
              new Notification('VocabCoach', { body: `You have ${dueCount} words due for review! Keep up your streak.`, icon: '/icons/icon-192.png' });
              localStorage.setItem('vocab_last_due_notif', now);
            }
          }
        }

        // 2. 4-Hour AI Analytics Background Sync
        const reports = dbFresh.reports || [];
        const lastReportTime = reports.length > 0 ? reports[reports.length - 1].generated_at : 0;
        if (now - lastReportTime > 4 * 3600 * 1000) {
          generateBackgroundReport(dbFresh, handleDBUpdate, false, true).catch(e => console.error("BG sync failed:", e));
        }

        // 3. Streak-at-risk alert (PRD F9)
        if (dbFresh.settings?.notificationsEnabled && 'Notification' in window && Notification.permission === "granted") {
          const lastStreak = localStorage.getItem('vocab_last_streak_notif') || 0;
          if (now - lastStreak > 12 * 3600 * 1000) { // Max once per 12h
            const todayEvents = (dbFresh.learning_events || []).filter(e => e.timestamp > now - 86400000);
            if (todayEvents.length === 0 && (dbFresh.stats?.streak || 0) > 0) {
              new Notification('VocabCoach 🔥', { body: `Your ${dbFresh.stats.streak}-day streak is at risk! Open the app and complete a quick review.`, icon: '/icons/icon-192.png' });
              localStorage.setItem('vocab_last_streak_notif', now);
            }
          }

          // 4. Morning daily planner notification (PRD F9)
          const hour = new Date().getHours();
          const lastPlanNotif = localStorage.getItem('vocab_last_plan_notif') || 0;
          if (hour >= 7 && hour <= 9 && (now - lastPlanNotif > 20 * 3600 * 1000)) {
            const pending = dbFresh.vocabulary.filter(v => v.status === 'pending').length;
            const due = dbFresh.vocabulary.filter(v => v.status === 'active' && v.next_review <= now).length;
            new Notification('VocabCoach 📅', { body: `Good morning! ${due} words due for review, ${pending} in queue. Start your session!`, icon: '/icons/icon-192.png' });
            localStorage.setItem('vocab_last_plan_notif', now);
          }
        }
      }).catch(e => console.error("Background sync DB fetch failed", e));
    }, 60000); // Check every minute while app is open

    return () => clearInterval(interval);
  }, [db, handleDBUpdate]); // Add `db` dependency to trigger when db loads

  const nav = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { id: 'upload', icon: '📤', label: 'Upload' },
    { id: 'learn', icon: '📚', label: 'Learn' },
    { id: 'vocabulary', icon: '📖', label: 'Vocabulary' },
    { id: 'planner', icon: '🗓', label: 'Planner' },
    { id: 'analytics', icon: '📊', label: 'Analytics' },
    { id: 'chat', icon: '🤖', label: 'AI Strategy' },
    { id: 'settings', icon: '⚙️', label: 'Settings' }
  ];

  if (!db) {
    return (
      <div className="loading-overlay" style={{ height: '100vh', justifyContent: 'center' }}>
        <div className="spinner" style={{ width: 40, height: 40, borderWidth: 4 }}></div>
        <div style={{ marginTop: 16 }}>Loading from IndexedDB Database...</div>
      </div>
    );
  }

  const dueCount = db.vocabulary.filter(v => v.status === 'active' && v.next_review <= Date.now()).length;

  const pages = {
    dashboard: DashboardPage,
    upload: UploadPage,
    learn: LearnPage,
    vocabulary: VocabPage,
    planner: PlannerPage,
    analytics: AnalyticsPage,
    chat: ChatPage,
    settings: SettingsPage
  };
  const PageComponent = pages[page] || DashboardPage;

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <nav className="sidebar">
          <div className="logo">
            <h1>AI Vocabulary<br/>Coach</h1>
            <p>Competitive Exam Prep</p>
          </div>
          {nav.map(n => (
            <button key={n.id} className={`nav-item ${page === n.id ? 'active' : ''}`} onClick={() => setPage(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
              {n.id === 'learn' && dueCount > 0 && (
                <span className="badge badge-red" style={{ marginLeft: 'auto', fontSize: 10, padding: '1px 6px' }}>{dueCount}</span>
              )}
            </button>
          ))}

          {/* ── THEME TOGGLE in sidebar ── */}
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

          <div className="sidebar-footer">
            <div>{db.vocabulary.length} words total</div>
            <div>Powered by Gemini 1.5</div>
          </div>
        </nav>
        <main className="main">
          <PageComponent
            db={db}
            onDBUpdate={handleDBUpdate}
            onToast={showToast}
            onNavigate={setPage}
          />
        </main>
      </div>
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}
    </>
  );
}

// ─── IN-BROWSER MOUNT ──────────────────────────────────────────────────────────
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
