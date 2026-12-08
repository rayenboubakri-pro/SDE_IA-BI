// app/src/services/groqService.js

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// ✅ Modèles actuellement actifs sur Groq (vérifié 08/2026 - console.groq.com/docs/models)
// ⚠️ llama-3.1-8b-instant, llama-3.3-70b-versatile, mixtral-8x7b-32768 et gemma2-9b-it
//    sont TOUS décommissionnés. Utiliser ces IDs à la place.
const MODELS = {
  'openai/gpt-oss-120b': '🧠 GPT-OSS 120B (Performance)',
  'openai/gpt-oss-20b': '⚡ GPT-OSS 20B (Rapide)',
  'qwen/qwen3.6-27b': '📚 Qwen 3.6 27B'
};

class GroqService {
  constructor() {
    this.selectedModel = 'openai/gpt-oss-120b';
    this.history = [];
    this.isRateLimited = false;

    const hasKey = GROQ_API_KEY && GROQ_API_KEY !== 'undefined' && GROQ_API_KEY !== '';
    console.log('🔑 Clé API Groq:', hasKey ? '✅ Configurée' : '❌ Manquante (ajoutez VITE_GROQ_API_KEY dans .env)');
  }

  setModel(model) {
    if (MODELS[model]) {
      this.selectedModel = model;
    }
  }

  getModels() {
    return MODELS;
  }

  // ✅ Agent généraliste : répond à toute question, pas seulement l'économie tunisienne.
  // Le contexte (secteur/région) est donné comme info utile, pas comme restriction.
  buildSystemPrompt(context = '') {
    let contextLine = '';
    if (context && typeof context === 'object') {
      contextLine = `Contexte de la session: secteur="${context.sector || 'tous'}", région="${context.region || 'Tunisie'}". Utilise ce contexte seulement si la question s'y prête.`;
    } else if (context) {
      contextLine = `Contexte: ${context}`;
    }

    return `Tu es un assistant IA généraliste et compétent, qui répond en français de façon claire, précise et directe.
Tu peux répondre à N'IMPORTE QUELLE question : économie, finance, actualité, technologie, culture générale, calculs, conseils, etc.
Tu as une expertise particulière en économie tunisienne et en analyse d'investissement, que tu mobilises quand c'est pertinent, mais cela ne limite jamais les sujets sur lesquels tu peux répondre.
Si tu ne connais pas une information précise (chiffre récent, actualité), dis-le honnêtement plutôt que d'inventer.
${contextLine}`;
  }

  async ask(question, context = '') {
    const systemPrompt = this.buildSystemPrompt(context);
    const messages = [{ role: 'user', content: question }];
    return await this.chat(messages, systemPrompt);
  }

  async chat(messages, systemPrompt = null) {
    if (!this.isConfigured()) {
      return {
        response: "⚠️ Clé API Groq manquante. Ajoutez VITE_GROQ_API_KEY dans votre fichier .env à la racine du projet, puis redémarrez le serveur de dev.",
        error: true,
        isSimulation: false
      };
    }

    if (this.isRateLimited) {
      return {
        response: '⏳ Limite de requêtes. Attendez 30 secondes.',
        isRateLimited: true
      };
    }

    try {
      console.log('🚀 Appel Groq API...', this.selectedModel);

      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: this.selectedModel,
          messages: [
            {
              role: 'system',
              content: systemPrompt || 'Tu es un assistant IA généraliste. Réponds en français, de manière claire et précise.'
            },
            ...messages
          ],
          temperature: 0.7,
          max_tokens: 1200,
          top_p: 0.95
        })
      });

      console.log('📡 Statut HTTP:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ Erreur API:', errorData);

        if (response.status === 401 || response.status === 403) {
          return {
            response: '❌ Clé API invalide ou expirée. Générez-en une nouvelle sur console.groq.com/keys',
            error: true
          };
        }

        if (response.status === 404 || errorData?.error?.code === 'model_decommissioned') {
          return {
            response: `❌ Le modèle "${this.selectedModel}" n'est plus disponible. Essayez un autre modèle dans la liste.`,
            error: true
          };
        }

        if (response.status === 429) {
          this.isRateLimited = true;
          setTimeout(() => { this.isRateLimited = false; }, 30000);
          return {
            response: '⏳ Limite de requêtes atteinte. Réessayez dans 30 secondes.',
            isRateLimited: true
          };
        }

        return {
          response: `⚠️ Erreur API (${response.status}): ${errorData?.error?.message || 'Erreur inconnue'}`,
          error: true
        };
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (!content) {
        return {
          response: '⚠️ Réponse vide reçue de l\'API. Réessayez.',
          error: true
        };
      }

      console.log('✅ Réponse Groq reçue');

      return {
        response: content,
        model: this.selectedModel,
        modelLabel: MODELS[this.selectedModel] || this.selectedModel,
        confidence: 92,
        usage: data.usage || null,
        isRateLimited: false,
        error: false
      };

    } catch (error) {
      console.error('❌ Erreur chat Groq:', error);
      return {
        response: `⚠️ Erreur réseau: ${error.message || 'Problème de connexion'}`,
        error: true
      };
    }
  }

  clearHistory() {
    this.history = [];
  }

  getHistory() {
    return this.history;
  }

  isConfigured() {
    return GROQ_API_KEY && GROQ_API_KEY !== 'undefined' && GROQ_API_KEY !== '';
  }
}

export default new GroqService();