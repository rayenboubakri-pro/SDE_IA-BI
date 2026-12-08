// app/src/config/veilleService.js
import { supabase } from './supabaseClient';

class VeilleService {
  constructor() {
    this.sources = [
      { id: 'ins', name: 'INS Tunisie', icon: '📊', url: 'https://www.ins.tn' },
      { id: 'bct', name: 'Banque Centrale', icon: '🏦', url: 'https://www.bct.gov.tn' },
      { id: 'fipa', name: 'FIPA Tunisie', icon: '💼', url: 'https://www.investintunisia.tn' },
      { id: 'cepex', name: 'CEPEX', icon: '📦', url: 'https://www.cepex.nat.tn' },
      { id: 'bvmt', name: 'BVMT', icon: '📈', url: 'https://www.bvmt.com.tn' },
      { id: 'worldbank', name: 'Banque Mondiale', icon: '🌍', url: 'https://donnees.banquemondiale.org/pays/tunisie' },
      { id: 'tap', name: 'TAP Tunisie', icon: '📰', url: 'https://www.tap.info.tn' },
      { id: 'reuters', name: 'Reuters', icon: '📡', url: 'https://www.reuters.com' },
    ];
    this.cache = new Map();
    this.updateInterval = null;
    this.listeners = [];
  }

  // ==================== MÉTHODES PRINCIPALES ====================

  /**
   * Récupère les actualités économiques avec filtres
   * @param {Object} filters - Filtres (secteur, region, importance, limit)
   * @returns {Promise<Array>} Liste des actualités
   */
  async fetchActualites(filters = {}) {
    try {
      const { secteur, region, importance, limit = 20 } = filters;
      
      // Construction de la requête Supabase
      let query = supabase
        .from('veille_economique')
        .select('*')
        .order('date_publication', { ascending: false })
        .limit(limit);

      if (secteur && secteur !== 'tous') {
        query = query.contains('secteurs', [secteur]);
      }
      if (region && region !== 'toutes') {
        query = query.eq('region', region);
      }
      if (importance && importance !== 'toutes') {
        query = query.eq('niveau_importance', importance);
      }

      const { data, error } = await query;
      
      if (error) throw error;
      
      // Enrichir avec l'analyse IA
      return await this.enrichirAvecIA(data || []);
    } catch (error) {
      console.error('Erreur récupération actualités:', error);
      return this.getMockData(filters);
    }
  }

  /**
   * Enrichit les actualités avec analyse IA
   * @param {Array} actualites - Liste des actualités
   * @returns {Promise<Array>} Actualités enrichies
   */
  async enrichirAvecIA(actualites) {
    try {
      // Appel à la fonction Edge Supabase pour analyse IA
      const { data, error } = await supabase.functions.invoke('analyser-veille', {
        body: { actualites }
      });
      
      if (error) throw error;
      
      return actualites.map((item, index) => ({
        ...item,
        analyseIA: data?.analyse?.[index] || this.generateMockAnalysis(item)
      }));
    } catch (error) {
      console.error('Erreur analyse IA:', error);
      return actualites.map(item => ({
        ...item,
        analyseIA: this.generateMockAnalysis(item)
      }));
    }
  }

  /**
   * Analyse un article spécifique
   * @param {Object} article - Article à analyser
   * @returns {Promise<Object>} Article avec analyse
   */
  async analyserArticle(article) {
    try {
      const { data, error } = await supabase.functions.invoke('analyser-article', {
        body: { article }
      });
      
      if (error) throw error;
      
      return {
        ...article,
        analyseIA: data.analyse
      };
    } catch (error) {
      console.error('Erreur analyse article:', error);
      return {
        ...article,
        analyseIA: this.generateMockAnalysis(article)
      };
    }
  }

  /**
   * Détecte les tendances économiques
   * @param {string} periode - 'semaine', 'mois', 'trimestre'
   * @returns {Promise<Array>} Tendances détectées
   */
  async detecterTendances(periode = 'semaine') {
    try {
      // Essayer d'abord Supabase
      const { data, error } = await supabase.functions.invoke('detecter-tendances', {
        body: { periode }
      });
      
      if (error) throw error;
      return data.tendances || [];
    } catch (error) {
      console.error('Erreur détection tendances:', error);
      return this.getMockTendances();
    }
  }

  /**
   * Démarrer les mises à jour en temps réel
   * @param {Function} callback - Fonction appelée à chaque mise à jour
   * @param {number} interval - Intervalle en millisecondes (défaut: 60000)
   */
  demarrerLive(callback, interval = 60000) {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
    
    this.updateInterval = setInterval(async () => {
      const actualites = await this.fetchActualites();
      if (callback) callback(actualites);
    }, interval);
  }

  /**
   * Arrêter les mises à jour en temps réel
   */
  arreterLive() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  // ==================== MÉTHODES D'ANALYSE IA ====================

  /**
   * Génère une analyse mock pour les articles
   * @param {Object} item - Article
   * @returns {Object} Analyse IA simulée
   */
  generateMockAnalysis(item) {
    const sentiments = ['positif', 'négatif', 'neutre'];
    const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
    const confiance = Math.floor(70 + Math.random() * 25);
    
    const recommendations = {
      'positif': 'Opportunité d\'investissement favorable. Considérez une augmentation de votre exposition.',
      'négatif': 'Risque identifié. Réévaluez votre position et attendez des signaux de stabilisation.',
      'neutre': 'Marché stable. Maintenez votre position et surveillez les évolutions.'
    };

    return {
      sentiment,
      confiance,
      themes_cles: ['Économie', 'Investissement', 'Développement'],
      secteurs_impactes: item.secteurs || ['Général'],
      recommandation: recommendations[sentiment] || 'Analyse en cours',
      resume: item.resume || item.titre,
      opportunite_investissement: {
        secteur: item.secteurs?.[0] || 'Général',
        roi_estime: `${(10 + Math.random() * 20).toFixed(0)}%`,
        delai: `${(12 + Math.floor(Math.random() * 24))} mois`,
        risque: ['Faible', 'Modéré', 'Élevé'][Math.floor(Math.random() * 3)]
      }
    };
  }

  /**
   * Génère des tendances mock
   * @returns {Array} Tendances simulées
   */
  getMockTendances() {
    return [
      { theme: 'Énergies renouvelables', croissance: '+18%', score: 85, couleur: '#2dd4bf' },
      { theme: 'Exportations agricoles', croissance: '+12%', score: 78, couleur: '#34d399' },
      { theme: 'Technologies financières', croissance: '+25%', score: 72, couleur: '#fbbf24' },
      { theme: 'Tourisme durable', croissance: '+8%', score: 65, couleur: '#f59e0b' },
      { theme: 'Industrie 4.0', croissance: '+15%', score: 70, couleur: '#60a5fa' },
      { theme: 'Santé et biotech', croissance: '+10%', score: 62, couleur: '#f472b6' },
    ];
  }

  // ==================== DONNÉES MOCK ====================

  /**
   * Génère des données mock pour développement
   * @param {Object} filters - Filtres
   * @returns {Array} Données mock filtrées
   */
  getMockData(filters = {}) {
    const allSecteurs = ['TIC', 'Énergie', 'Agroalimentaire', 'Tourisme', 'Industrie', 'Santé', 'Finance'];
    const regions = ['Tunis', 'Sfax', 'Sousse', 'Kairouan', 'Gabès', 'Bizerte', 'Monastir', 'Nabeul', 'Tozeur'];
    const sources = ['INS Tunisie', 'BCT', 'FIPA Tunisie', 'CEPEX', 'Reuters', 'TAP Tunisie', 'Banque Mondiale', 'BVMT'];
    const importance = ['Faible', 'Moyenne', 'Élevée', 'Critique'];
    const sentiments = ['positif', 'négatif', 'neutre'];
    const icons = ['📊', '🏦', '💼', '📦', '📈', '🌍', '📰', '📡', '🌾', '☀️', '💻', '🏭'];

    const mockData = [
      {
        id: 1,
        titre: "L'inflation ralentit à 6,8% en juin 2026",
        resume: "L'IPC enregistre une baisse de 0,4 point par rapport au mois précédent, signalant une stabilisation des prix.",
        contenu: "Selon l'INS, l'indice des prix à la consommation a diminué de 0,4% en juin 2026, porté par la baisse des prix alimentaires. L'inflation annuelle s'établit désormais à 6,8% contre 7,2% en mai.",
        source: sources[0],
        date_publication: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Économie', 'Finance'],
        region: regions[0],
        sentiment: 'positif',
        score_impact: 82,
        niveau_importance: 'Élevée',
        url: 'https://www.ins.tn/statistiques',
        icone: icons[0],
        tags: ['inflation', 'prix', 'économie'],
      },
      {
        id: 2,
        titre: 'La BCT maintient son taux directeur à 7,25%',
        resume: 'Décision prise lors du dernier conseil d\'administration pour stabiliser l\'économie.',
        contenu: 'Le Conseil d\'Administration de la BCT a décidé de maintenir le taux directeur à 7,25%. Cette décision fait suite à une légère baisse de l\'inflation et vise à soutenir la croissance économique.',
        source: sources[1],
        date_publication: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Finance', 'Économie'],
        region: regions[0],
        sentiment: 'neutre',
        score_impact: 65,
        niveau_importance: 'Moyenne',
        url: 'https://www.bct.gov.tn',
        icone: icons[1],
        tags: ['taux directeur', 'BCT', 'politique monétaire'],
      },
      {
        id: 3,
        titre: 'Nouveau parc solaire de 50 MW à Sfax',
        resume: 'Investissement de 80M TND pour la transition énergétique tunisienne.',
        contenu: 'Le projet de parc solaire photovoltaïque de Sfax a été officiellement lancé. Financé par la Banque Européenne d\'Investissement, il produira 50 MW et créera 200 emplois. La construction durera 18 mois.',
        source: sources[2],
        date_publication: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Énergie', 'Environnement'],
        region: regions[1],
        sentiment: 'positif',
        score_impact: 75,
        niveau_importance: 'Élevée',
        url: 'https://www.investintunisia.tn',
        icone: icons[9],
        tags: ['énergies renouvelables', 'investissement', 'emploi'],
      },
      {
        id: 4,
        titre: 'Les exportations agroalimentaires augmentent de 15%',
        resume: 'La demande européenne soutient les exportations tunisiennes de produits agricoles.',
        contenu: 'Selon le CEPEX, les exportations agroalimentaires ont atteint 450 millions de dinars au premier semestre 2026, en hausse de 15%. L\'huile d\'olive, les dattes et les fruits de mer sont les principaux produits exportés.',
        source: sources[3],
        date_publication: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Agroalimentaire', 'Export'],
        region: regions[0],
        sentiment: 'positif',
        score_impact: 88,
        niveau_importance: 'Critique',
        url: 'https://www.cepex.nat.tn',
        icone: icons[8],
        tags: ['exportation', 'agriculture', 'croissance'],
      },
      {
        id: 5,
        titre: 'BVMT Index atteint 8 750 points',
        resume: 'Le marché boursier tunisien en progression de 3,2% sur le mois.',
        contenu: 'L\'indice de la Bourse de Tunis (BVMT) a franchi le seuil des 8 750 points, soutenu par la performance du secteur bancaire et des télécoms. Le volume des transactions a augmenté de 15%.',
        source: sources[4],
        date_publication: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Finance', 'Marché financier'],
        region: regions[0],
        sentiment: 'positif',
        score_impact: 70,
        niveau_importance: 'Moyenne',
        url: 'https://www.bvmt.com.tn',
        icone: icons[4],
        tags: ['bourse', 'BVMT', 'actions'],
      },
      {
        id: 6,
        titre: 'Le PIB tunisien atteint 57,5 milliards USD en 2025',
        resume: 'Croissance de 2,5% selon les données de la Banque Mondiale.',
        contenu: 'La Banque Mondiale a publié les données économiques de la Tunisie pour 2025. Le PIB s\'élève à 57,5 milliards USD, avec une croissance de 2,5%. Les prévisions pour 2026 sont optimistes.',
        source: sources[6],
        date_publication: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Économie', 'Macroéconomie'],
        region: regions[0],
        sentiment: 'positif',
        score_impact: 80,
        niveau_importance: 'Élevée',
        url: 'https://donnees.banquemondiale.org/pays/tunisie',
        icone: icons[5],
        tags: ['PIB', 'croissance', 'Banque Mondiale'],
      },
      {
        id: 7,
        titre: 'Mouvements sociaux à Kasserine - Impact sur les investissements',
        resume: 'Les manifestations perturbent l\'activité économique dans la région.',
        contenu: 'Des mouvements sociaux ont éclaté à Kasserine, affectant plusieurs entreprises locales. Les investisseurs sont invités à surveiller la situation avant de nouvelles initiatives dans la région.',
        source: sources[5],
        date_publication: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Industrie', 'Social'],
        region: 'Kasserine',
        sentiment: 'négatif',
        score_impact: 45,
        niveau_importance: 'Moyenne',
        url: 'https://www.tap.info.tn',
        icone: '⚠️',
        tags: ['social', 'risque', 'instabilité'],
      },
      {
        id: 8,
        titre: 'Les réserves en devises atteignent 23,4 milliards TND',
        resume: 'La BCT renforce les réserves pour soutenir le dinar.',
        contenu: 'Les réserves en devises de la Tunisie ont atteint 23,4 milliards de dinars, couvrant environ 120 jours d\'importation. Cette augmentation est due aux recettes touristiques et aux IDE.',
        source: sources[1],
        date_publication: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Finance', 'Économie'],
        region: regions[0],
        sentiment: 'positif',
        score_impact: 72,
        niveau_importance: 'Élevée',
        url: 'https://www.bct.gov.tn/bct/siteprod/statistiques.jsp',
        icone: icons[1],
        tags: ['réserves', 'devises', 'BCT'],
      },
      {
        id: 9,
        titre: 'IDE en hausse de 25% en 2025',
        resume: 'Les investissements étrangers directs atteignent 410 millions TND.',
        contenu: 'Selon FIPA Tunisie, les IDE ont augmenté de 25% en 2025 pour atteindre 410 millions de dinars. Les secteurs les plus attractifs sont l\'énergie, les TIC et l\'agroalimentaire.',
        source: sources[2],
        date_publication: new Date(Date.now() - 34 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Économie', 'Investissement'],
        region: regions[0],
        sentiment: 'positif',
        score_impact: 78,
        niveau_importance: 'Élevée',
        url: 'https://www.investintunisia.tn',
        icone: icons[2],
        tags: ['IDE', 'investissement étranger', 'FIPA'],
      },
      {
        id: 10,
        titre: 'Nouvelle plateforme fintech tunisienne lève 5M TND',
        resume: 'La startup PayTech révolutionne les paiements mobiles en Tunisie.',
        contenu: 'PayTech, une startup fintech tunisienne, a levé 5 millions de dinars auprès d\'investisseurs internationaux. La plateforme permet des paiements mobiles sécurisés pour les commerçants.',
        source: sources[7],
        date_publication: new Date(Date.now() - 40 * 60 * 60 * 1000).toISOString(),
        secteurs: ['Fintech', 'TIC'],
        region: regions[0],
        sentiment: 'positif',
        score_impact: 85,
        niveau_importance: 'Critique',
        url: 'https://www.reuters.com',
        icone: icons[10],
        tags: ['fintech', 'startup', 'innovation'],
      }
    ];

    // Application des filtres
    let filtered = mockData;

    if (filters.secteur && filters.secteur !== 'tous') {
      filtered = filtered.filter(item => 
        item.secteurs.some(s => s === filters.secteur)
      );
    }

    if (filters.region && filters.region !== 'toutes') {
      filtered = filtered.filter(item => item.region === filters.region);
    }

    if (filters.importance && filters.importance !== 'toutes') {
      filtered = filtered.filter(item => item.niveau_importance === filters.importance);
    }

    if (filters.limit) {
      filtered = filtered.slice(0, filters.limit);
    }

    // Enrichir avec analyse IA
    return filtered.map(item => ({
      ...item,
      analyseIA: this.generateMockAnalysis(item)
    }));
  }

  /**
   * Récupère les sources disponibles
   * @returns {Array} Liste des sources
   */
  getSources() {
    return this.sources;
  }

  /**
   * Vide le cache
   */
  clearCache() {
    this.cache.clear();
  }

  /**
   * Ajoute un écouteur d'événements
   * @param {string} event - Nom de l'événement
   * @param {Function} callback - Fonction à appeler
   */
  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  /**
   * Émet un événement
   * @param {string} event - Nom de l'événement
   * @param {*} data - Données à transmettre
   */
  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
}

// Export en singleton
export default new VeilleService();