// app/src/config/aiIntelligenceService.js
import groqService from '../services/groqService';

class AIIntelligenceService {
  constructor() {
    this.websocket = null;
    this.interval = null;
    this.listeners = new Map();
  }

  // ✅ Méthode pour les questions en langage naturel avec Groq
  async askNaturalLanguage(question, context = {}) {
    try {
      if (!question || !question.trim()) {
        return {
          answer: 'Veuillez poser une question valide.',
          confidence: 0,
          source: 'Erreur',
          error: true
        };
      }

      // Appel à Groq — on passe l'objet contexte directement (sector/region)
      const result = await groqService.ask(question, context);
      
      if (!result) {
        return {
          answer: 'Désolé, je n\'ai pas pu traiter votre question.',
          confidence: 0,
          source: 'Erreur',
          error: true
        };
      }

      if (result.error) {
        return {
          answer: result.response || 'Une erreur est survenue.',
          confidence: 0,
          source: 'Erreur Groq',
          error: true
        };
      }

      if (result.isRateLimited) {
        return {
          answer: result.response || 'Limite de requêtes atteinte. Réessayez dans 30 secondes.',
          confidence: 50,
          source: 'Groq (Rate Limit)',
          isRateLimited: true
        };
      }

      return {
        answer: result.response || 'Aucune réponse disponible.',
        confidence: result.confidence || 85,
        source: result.isSimulation ? 'Simulation (hors-ligne)' : `Groq (${result.modelLabel || 'IA'})`,
        model: result.model,
        isRateLimited: false,
        error: false,
        isSimulation: result.isSimulation || false
      };

    } catch (error) {
      console.error('❌ Erreur NLP avec Groq:', error);
      return {
        answer: 'Désolé, une erreur est survenue. Veuillez réessayer.',
        confidence: 0,
        source: 'Erreur',
        error: true
      };
    }
  }

  // ✅ WebSocket (simulation)
  connectWebSocket(onMessage) {
    console.log('🔌 WebSocket connecté (simulation)');
    this.interval = setInterval(() => {
      if (onMessage) {
        onMessage({
          type: 'insight',
          insight: {
            title: 'Nouvelle tendance détectée',
            description: `L'IA a détecté une opportunité dans le secteur ${Math.random() > 0.5 ? 'TIC' : 'Énergie'}`,
            type: 'opportunity',
            score: Math.floor(60 + Math.random() * 35)
          }
        });
      }
    }, 30000);
  }

  // ✅ Déconnexion
  disconnect() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}

export default new AIIntelligenceService();