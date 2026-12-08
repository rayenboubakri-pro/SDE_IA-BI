// app/src/services/ragService.js
import { supabase } from '../config/supabaseClient';

class RAGService {
  constructor() {
    this.history = [];
    this.conversation = [];
    
    // Vérifier Groq
    this.groqKey = import.meta.env.VITE_GROQ_API_KEY || import.meta.env.REACT_APP_GROQ_API_KEY;
    this.hasGroq = this.groqKey && this.groqKey !== 'undefined' && this.groqKey !== '';
    
    console.log('🔑 Groq:', this.hasGroq ? '✅ Configuré' : '❌ Non configuré');
  }

  // ============================================================
  // 1. GÉNÉRER UN EMBEDDING (Version simplifiée)
  // ============================================================
  async generateEmbedding(text) {
    try {
      // ✅ Utiliser Groq pour générer une représentation vectorielle
      if (this.hasGroq) {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.groqKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            messages: [
              {
                role: 'system',
                content: 'Tu es un assistant qui extrait les concepts clés d\'un texte économique. Réponds UNIQUEMENT par une liste de mots-clés séparés par des virgules (max 20 mots).'
              },
              {
                role: 'user',
                content: `Extrais les concepts clés de ce texte: "${text.substring(0, 500)}"`
              }
            ],
            temperature: 0.3,
            max_tokens: 100
          })
        });

        if (response.ok) {
          const data = await response.json();
          const keywords = data.choices?.[0]?.message?.content || text.substring(0, 200);
          return this.keywordsToEmbedding(keywords);
        }
      }

      // ✅ Fallback: embedding basé sur le texte
      return this.textToEmbedding(text);

    } catch (error) {
      console.error('❌ Erreur embedding:', error);
      return this.textToEmbedding(text);
    }
  }

  // ============================================================
  // 2. CONVERTIR DES MOTS-CLÉS EN EMBEDDING
  // ============================================================
  keywordsToEmbedding(keywords) {
    const embedding = new Float32Array(384);
    const words = keywords.split(',').map(w => w.trim().toLowerCase());
    
    for (let i = 0; i < words.length && i < 384; i++) {
      let hash = 0;
      for (let j = 0; j < words[i].length; j++) {
        hash = ((hash << 5) - hash) + words[i].charCodeAt(j);
        hash = hash & hash;
      }
      embedding[i] = (hash % 200) / 100 - 1;
    }
    
    for (let i = words.length; i < 384; i++) {
      embedding[i] = (Math.random() - 0.5) * 0.1;
    }
    
    const norm = Math.sqrt(embedding.reduce((sum, v) => sum + v * v, 0));
    for (let i = 0; i < embedding.length; i++) {
      embedding[i] = embedding[i] / (norm || 1);
    }
    
    return Array.from(embedding);
  }

  // ============================================================
  // 3. CONVERTIR UN TEXTE EN EMBEDDING (Fallback)
  // ============================================================
  textToEmbedding(text) {
    const embedding = new Float32Array(384);
    const cleanText = text.toLowerCase().replace(/[^a-z0-9 ]/g, '');
    const words = cleanText.split(' ');
    
    for (let i = 0; i < Math.min(words.length, 384); i++) {
      let hash = 0;
      for (let j = 0; j < words[i].length; j++) {
        hash = ((hash << 5) - hash) + words[i].charCodeAt(j);
        hash = hash & hash;
      }
      embedding[i] = (hash % 200) / 100 - 1;
    }
    
    for (let i = words.length; i < 384; i++) {
      embedding[i] = (Math.sin(i * 0.1 + text.length) * 0.3);
    }
    
    const norm = Math.sqrt(embedding.reduce((sum, v) => sum + v * v, 0));
    for (let i = 0; i < embedding.length; i++) {
      embedding[i] = embedding[i] / (norm || 1);
    }
    
    return Array.from(embedding);
  }

  // ============================================================
  // 4. RECHERCHE RAG (CORRIGÉE)
  // ============================================================
  async search(query, filters = {}) {
    try {
      // ✅ Vérifier si la table existe avec try/catch
      let tableExists = false;
      try {
        const { data, error } = await supabase
          .from('documents')
          .select('id')
          .limit(1);
        
        if (!error && data) {
          tableExists = true;
        }
      } catch (e) {
        console.log('ℹ️ Table documents non trouvée, utilisation mock');
      }

      // Si la table n'existe pas ou est vide → mock
      if (!tableExists) {
        console.log('📚 Table documents indisponible, utilisation mock');
        return this.getMockResults(query, filters);
      }

      // Générer l'embedding
      const embedding = await this.generateEmbedding(query);
      
      if (!embedding) {
        return this.getMockResults(query, filters);
      }

      // Recherche vectorielle
      try {
        const { data, error } = await supabase
          .rpc('match_documents', {
            query_embedding: embedding,
            match_threshold: filters.threshold || 0.6,
            match_count: filters.limit || 10,
            sector_filter: filters.sector || null,
            region_filter: filters.region || null
          });

        if (error) {
          console.warn('⚠️ Erreur RPC:', error);
          return this.getMockResults(query, filters);
        }

        if (data && data.length > 0) {
          return data;
        }
      } catch (e) {
        console.warn('⚠️ Erreur recherche vectorielle:', e);
      }

      // Fallback: recherche simple
      return this.fallbackSearch(query, filters);

    } catch (error) {
      console.warn('⚠️ Erreur recherche:', error);
      return this.getMockResults(query, filters);
    }
  }

  // ============================================================
  // 5. RECHERCHE FALLBACK (sans vecteurs)
  // ============================================================
  async fallbackSearch(query, filters = {}) {
    try {
      let queryBuilder = supabase
        .from('documents')
        .select('*')
        .limit(filters.limit || 10);

      if (filters.sector) {
        queryBuilder = queryBuilder.eq('sector', filters.sector);
      }
      if (filters.region) {
        queryBuilder = queryBuilder.eq('region', filters.region);
      }

      const { data, error } = await queryBuilder;

      if (error) throw error;
      return data || [];

    } catch (error) {
      console.warn('⚠️ Erreur fallback search:', error);
      return this.getMockResults(query, filters);
    }
  }

  // ============================================================
  // 6. RÉSULTATS MOCK (pour développement)
  // ============================================================
  getMockResults(query, filters = {}) {
    const mockResults = [
      {
        id: '1',
        content: "📊 Le PIB de la Tunisie est de 57.5 milliards USD en 2025, avec une croissance de 2.5%. Les secteurs TIC (+8.4%) et Énergie (+6.2%) sont les plus dynamiques.",
        sector: 'Macroéconomie',
        region: 'Tunisie',
        source: 'INS Tunisie',
        similarity: 0.92
      },
      {
        id: '2',
        content: "📍 La région de Sfax a un PIB de 22.3 milliards TND avec une croissance de 5.8%. L'industrie et l'agroalimentaire sont les secteurs principaux.",
        sector: 'Industrie',
        region: 'Sfax',
        source: 'INS Tunisie',
        similarity: 0.85
      },
      {
        id: '3',
        content: "🌾 La récolte d'olives 2025 en Tunisie a atteint 200 000 tonnes, générant un chiffre d'affaires de 800 millions TND. La région de Sfax représente 40% de la production.",
        sector: 'Agroalimentaire',
        region: 'Sfax',
        source: 'Ministère Agriculture',
        similarity: 0.78
      },
      {
        id: '4',
        content: "👕 Le secteur textile tunisien a enregistré une croissance de 4.2% en 2025, avec des exportations de 6.5 milliards TND. Les perspectives pour 2026 sont de 5.8%.",
        sector: 'Textile',
        region: 'Tunisie',
        source: 'CEPEX',
        similarity: 0.74
      },
      {
        id: '5',
        content: "💰 Les investissements directs étrangers (IDE) en Tunisie ont atteint 410 millions TND en 2025, en hausse de 25%. Le secteur TIC attire 45% des investissements.",
        sector: 'Investissement',
        region: 'Tunisie',
        source: 'FIPA Tunisie',
        similarity: 0.71
      },
      {
        id: '6',
        content: "🏦 La Banque Centrale de Tunisie maintient son taux directeur à 7.25%. L'inflation est de 6.8% en juin 2026.",
        sector: 'Finance',
        region: 'Tunisie',
        source: 'BCT',
        similarity: 0.68
      },
      {
        id: '7',
        content: "☀️ Le secteur énergétique tunisien montre un fort potentiel avec le lancement de projets solaires. Le parc solaire de Sfax (50 MW) est un projet phare de 80M TND.",
        sector: 'Énergie',
        region: 'Sfax',
        source: 'Ministère Énergie',
        similarity: 0.65
      }
    ];

    // Filtrer
    let filtered = mockResults;
    if (filters.sector) {
      filtered = filtered.filter(r => r.sector === filters.sector);
    }
    if (filters.region) {
      filtered = filtered.filter(r => r.region === filters.region);
    }

    // Filtrer par mots-clés
    const queryLower = query.toLowerCase();
    const keywords = queryLower.split(' ').filter(w => w.length > 3);
    
    if (keywords.length > 0) {
      filtered = filtered.filter(r => {
        const contentLower = r.content.toLowerCase();
        return keywords.some(k => contentLower.includes(k) || r.sector?.toLowerCase().includes(k));
      });
    }

    return filtered.slice(0, filters.limit || 5);
  }

  // ============================================================
  // 7. QUESTION/RÉPONSE AVEC CONTEXTE
  // ============================================================
  async ask(question, filters = {}) {
    try {
      const documents = await this.search(question, filters);
      
      if (!documents || documents.length === 0) {
        return {
          answer: 'Je n\'ai pas trouvé d\'informations pertinentes pour répondre à votre question.',
          sources: [],
          confidence: 0
        };
      }

      const sources = documents.map(d => ({
        content: d.content,
        source: d.source || 'Source inconnue',
        sector: d.sector || 'Général',
        region: d.region || 'Tunisie',
        similarity: d.similarity || 0.7
      }));

      const answer = await this.generateAnswer(question, sources);

      return {
        answer,
        sources,
        confidence: documents[0]?.similarity || 0.7
      };

    } catch (error) {
      console.error('❌ Erreur ask RAG:', error);
      return {
        answer: 'Une erreur est survenue. Veuillez réessayer.',
        sources: [],
        confidence: 0
      };
    }
  }

  // ============================================================
  // 8. GÉNÉRER LA RÉPONSE
  // ============================================================
  async generateAnswer(question, sources) {
    try {
      const context = sources.map((s, i) => 
        `Source ${i + 1}: ${s.content}`
      ).join('\n\n');

      if (this.hasGroq) {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.groqKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            messages: [
              {
                role: 'system',
                content: `Tu es un assistant expert en économie tunisienne.
Utilise UNIQUEMENT les informations du contexte pour répondre.
Si les informations sont insuffisantes, dis-le clairement.
Structure ta réponse avec des titres et des émojis.

Contexte:
${context}`
              },
              {
                role: 'user',
                content: question
              }
            ],
            temperature: 0.5,
            max_tokens: 800
          })
        });

        if (response.ok) {
          const data = await response.json();
          return data.choices?.[0]?.message?.content || this.fallbackAnswer(question, sources);
        }
      }

      return this.fallbackAnswer(question, sources);

    } catch (error) {
      console.error('❌ Erreur génération:', error);
      return this.fallbackAnswer(question, sources);
    }
  }

  // ============================================================
  // 9. RÉPONSE FALLBACK (sans LLM)
  // ============================================================
  fallbackAnswer(question, sources) {
    if (!sources || sources.length === 0) {
      return 'Je n\'ai pas trouvé d\'informations pertinentes.';
    }

    let answer = `📊 **Réponse basée sur les données disponibles:**\n\n`;

    sources.forEach((s, i) => {
      answer += `${i + 1}. ${s.content}\n`;
      if (s.source) answer += `   📌 Source: ${s.source}\n`;
      if (s.region) answer += `   📍 Région: ${s.region}\n`;
      answer += `   📈 Confiance: ${Math.round((s.similarity || 0.7) * 100)}%\n\n`;
    });

    answer += `💡 **Recommandation:** Pour plus d'informations, consultez les sources mentionnées.`;

    return answer;
  }

  // ============================================================
  // 10. INDEXER DES DONNÉES
  // ============================================================
  async indexDocument(content, metadata = {}) {
    try {
      const embedding = await this.generateEmbedding(content);
      
      const { data, error } = await supabase
        .from('documents')
        .insert({
          content,
          metadata,
          embedding,
          source: metadata.source || 'unknown',
          document_type: metadata.type || 'general',
          sector: metadata.sector || null,
          region: metadata.region || null,
          date: metadata.date || new Date().toISOString()
        });

      if (error) throw error;
      return data;

    } catch (error) {
      console.error('❌ Erreur indexation:', error);
      return null;
    }
  }

  // ============================================================
  // 11. INDEXER TOUTES LES DONNÉES
  // ============================================================
  async indexAllEconomicData() {
    try {
      // Récupérer les données économiques
      const { data: economicData } = await supabase
        .from('economic_raw')
        .select('*')
        .limit(100);

      let count = 0;
      if (economicData) {
        for (const item of economicData) {
          const result = await this.indexDocument(
            `${item.indicator_name}: ${item.value} ${item.unit || ''} (${item.year})`,
            {
              source: item.source || 'INS',
              type: 'economic',
              sector: item.indicator_name,
              date: `${item.year}-01-01`
            }
          );
          if (result) count++;
        }
      }

      // Récupérer les données régionales
      const { data: regionalData } = await supabase
        .from('regional_raw')
        .select('*')
        .limit(100);

      if (regionalData) {
        for (const item of regionalData) {
          const result = await this.indexDocument(
            `${item.governorate}: ${item.indicator_name} = ${item.value} (${item.year})`,
            {
              source: item.source || 'INS',
              type: 'regional',
              region: item.governorate,
              date: `${item.year}-01-01`
            }
          );
          if (result) count++;
        }
      }

      console.log(`✅ Indexation terminée: ${count} documents indexés`);
      return { success: true, count };

    } catch (error) {
      console.error('❌ Erreur indexation:', error);
      return { success: false, error: error.message };
    }
  }
}

export default new RAGService();