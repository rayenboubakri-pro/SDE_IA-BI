// app/src/config/groqConfig.js

// ✅ Modèles actifs sur Groq (08/2026). Les anciens IDs (llama-3.1-8b-instant,
// llama-3.3-70b-versatile, mixtral-8x7b-32768, gemma2-9b-it) sont décommissionnés.
export const GROQ_CONFIG = {
  models: {
    chat: 'openai/gpt-oss-120b',   // Performance
    fast: 'openai/gpt-oss-20b',    // Rapide
    large: 'qwen/qwen3.6-27b'      // Alternative grand contexte
  },
  // ⚠️ Ce fichier tourne côté Vite : utiliser import.meta.env, pas process.env
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  apiUrl: 'https://api.groq.com/openai/v1/chat/completions'
};