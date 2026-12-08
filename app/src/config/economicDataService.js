// app/src/config/economicDataService.js
import { supabase } from './supabaseClient';

class EconomicDataService {
  constructor() {
    this.cache = new Map();
    this.updateInterval = null;
    this.listeners = [];
  }

  /**
   * Récupère les indicateurs économiques
   * @returns {Promise<Object>} Indicateurs économiques
   */
  async fetchIndicateurs() {
    try {
      // Essayer de récupérer depuis Supabase
      const { data, error } = await supabase
        .from('indicateurs_economiques')
        .select('*')
        .order('date', { ascending: false })
        .limit(1);

      if (error) throw error;

      if (data && data.length > 0) {
        return this.formatIndicateurs(data[0]);
      }

      // Fallback: données mock
      return this.getMockIndicateurs();
    } catch (error) {
      console.error('Erreur fetch indicateurs:', error);
      return this.getMockIndicateurs();
    }
  }

  /**
   * Formatte les indicateurs pour l'affichage
   */
  formatIndicateurs(data) {
    return {
      inflation: {
        valeur: data.inflation || 6.8,
        variation: data.inflation_variation || -0.4,
        date: data.date || 'Juin 2026',
        source: data.source || 'INS Tunisie',
        tendance: data.inflation_tendance || 'down'
      },
      pib: {
        valeur: data.pib || 57.5,
        unite: 'milliards USD',
        variation: data.pib_variation || 2.5,
        date: data.date || '2025',
        source: data.source || 'Banque Mondiale',
        tendance: data.pib_tendance || 'up'
      },
      croissance: {
        valeur: data.croissance || 2.5,
        variation: data.croissance_variation || 0.3,
        date: data.date || '2025',
        source: data.source || 'Banque Mondiale',
        tendance: data.croissance_tendance || 'up'
      },
      chomage: {
        valeur: data.chomage || 15.3,
        variation: data.chomage_variation || -0.7,
        date: data.date || '2025',
        source: data.source || 'INS Tunisie',
        tendance: data.chomage_tendance || 'down'
      },
      population: {
        valeur: data.population || 12348573,
        variation: data.population_variation || 0.8,
        date: data.date || '2025',
        source: data.source || 'INS Tunisie',
        tendance: data.population_tendance || 'up'
      },
      tauxDirecteur: {
        valeur: data.taux_directeur || 7.25,
        variation: data.taux_directeur_variation || 0,
        date: data.date || 'Juin 2026',
        source: data.source || 'BCT',
        tendance: data.taux_directeur_tendance || 'stable'
      },
      reservesDevises: {
        valeur: data.reserves_devises || 23.4,
        unite: 'milliards TND',
        variation: data.reserves_devises_variation || 1.2,
        date: data.date || 'Juin 2026',
        source: data.source || 'BCT',
        tendance: data.reserves_devises_tendance || 'up'
      },
      tauxChange: {
        valeur: data.taux_change || 3.12,
        unite: 'TND/USD',
        variation: data.taux_change_variation || -0.02,
        date: data.date || 'Juin 2026',
        source: data.source || 'BCT',
        tendance: data.taux_change_tendance || 'down'
      },
      ide: {
        valeur: data.ide || 410,
        unite: 'millions TND',
        variation: data.ide_variation || 25,
        date: data.date || '2025',
        source: data.source || 'FIPA Tunisie',
        tendance: data.ide_tendance || 'up'
      },
      exportations: {
        valeur: data.exportations || 18.5,
        unite: 'milliards TND',
        variation: data.exportations_variation || 12,
        date: data.date || '2025',
        source: data.source || 'CEPEX',
        tendance: data.exportations_tendance || 'up'
      },
      bvmtIndex: {
        valeur: data.bvmt_index || 8750,
        variation: data.bvmt_index_variation || 3.2,
        date: data.date || 'Juin 2026',
        source: data.source || 'BVMT',
        tendance: data.bvmt_index_tendance || 'up'
      },
      balanceCommerciale: {
        valeur: data.balance_commerciale || -14.5,
        unite: 'milliards TND',
        variation: data.balance_commerciale_variation || -2.1,
        date: data.date || '2025',
        source: data.source || 'INS Tunisie',
        tendance: data.balance_commerciale_tendance || 'down'
      },
      lastUpdate: new Date().toISOString()
    };
  }

  /**
   * Récupère les données historiques pour un indicateur
   * @param {string} indicateur - Nom de l'indicateur
   * @param {string} periode - '12m', '6m', '3m'
   * @returns {Promise<Array>} Données historiques
   */
  async fetchHistoricalData(indicateur, periode = '12m') {
    try {
      // Simuler un délai réseau
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Générer des données mock avec des variations réalistes
      return this.generateMockHistoricalData(indicateur, periode);
    } catch (error) {
      console.error('Erreur historique:', error);
      return this.generateMockHistoricalData(indicateur, periode);
    }
  }

  /**
   * Génère des données historiques mock réalistes
   */
  generateMockHistoricalData(indicateur, periode = '12m') {
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    const count = this.getPeriodeLimit(periode);
    const startIndex = 12 - count;
    
    // Valeurs de base par indicateur
    const baseValues = {
      inflation: 6.8,
      croissance: 2.5,
      chomage: 15.3,
      tauxDirecteur: 7.25,
      ide: 410,
      bvmtIndex: 8750,
      exportations: 18.5,
      reservesDevises: 23.4,
      balanceCommerciale: -14.5,
      pib: 57.5,
      population: 12348573,
      tauxChange: 3.12
    };
    
    const baseValue = baseValues[indicateur] || 50;
    const amplitude = Math.abs(baseValue * 0.08); // 8% de variation
    
    // Générer les données
    const data = [];
    for (let i = 0; i < count; i++) {
      const monthIndex = startIndex + i;
      const month = months[monthIndex] || `M${i+1}`;
      
      // Variation sinusoïdale + bruit aléatoire
      const trend = Math.sin((i / count) * Math.PI * 2) * amplitude * 0.6;
      const noise = (Math.random() - 0.5) * amplitude * 0.4;
      const value = baseValue + trend + noise;
      
      // Prédiction IA (légèrement décalée)
      const predictedTrend = Math.sin(((i + 0.3) / count) * Math.PI * 2) * amplitude * 0.5;
      const predicted = baseValue + predictedTrend;
      
      // Bornes de confiance
      const confidenceMargin = amplitude * 0.25;
      
      data.push({
        month,
        value: Math.round(value * 100) / 100,
        predicted: Math.round(predicted * 100) / 100,
        upper: Math.round((predicted + confidenceMargin) * 100) / 100,
        lower: Math.round((predicted - confidenceMargin) * 100) / 100
      });
    }
    
    return data;
  }

  getPeriodeLimit(periode) {
    const limits = {
      '3m': 3,
      '6m': 6,
      '12m': 12,
      '24m': 24
    };
    return limits[periode] || 12;
  }

  getBaseValue(indicateur) {
    const bases = {
      inflation: 6.8,
      croissance: 2.5,
      chomage: 15.3,
      tauxDirecteur: 7.25,
      reservesDevises: 23.4,
      ide: 410,
      exportations: 18.5,
      bvmtIndex: 8750,
      balanceCommerciale: -14.5,
      pib: 57.5,
      population: 12348573,
      tauxChange: 3.12
    };
    return bases[indicateur] || 50;
  }

  /**
   * Démarrer les mises à jour en temps réel
   */
  startLiveUpdates(callback, interval = 300000) {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
    
    this.updateInterval = setInterval(async () => {
      const data = await this.fetchIndicateurs();
      if (callback) callback(data);
    }, interval);
  }

  /**
   * Arrêter les mises à jour en temps réel
   */
  stopLiveUpdates() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  /**
   * Données mock des indicateurs
   */
  getMockIndicateurs() {
    return {
      inflation: {
        valeur: 6.8,
        variation: -0.4,
        date: 'Juin 2026',
        source: 'INS Tunisie',
        tendance: 'down'
      },
      pib: {
        valeur: 57.5,
        unite: 'milliards USD',
        variation: 2.5,
        date: '2025',
        source: 'Banque Mondiale',
        tendance: 'up'
      },
      croissance: {
        valeur: 2.5,
        variation: 0.3,
        date: '2025',
        source: 'Banque Mondiale',
        tendance: 'up'
      },
      chomage: {
        valeur: 15.3,
        variation: -0.7,
        date: '2025',
        source: 'INS Tunisie',
        tendance: 'down'
      },
      population: {
        valeur: 12348573,
        variation: 0.8,
        date: '2025',
        source: 'INS Tunisie',
        tendance: 'up'
      },
      tauxDirecteur: {
        valeur: 7.25,
        variation: 0,
        date: 'Juin 2026',
        source: 'BCT',
        tendance: 'stable'
      },
      reservesDevises: {
        valeur: 23.4,
        unite: 'milliards TND',
        variation: 1.2,
        date: 'Juin 2026',
        source: 'BCT',
        tendance: 'up'
      },
      tauxChange: {
        valeur: 3.12,
        unite: 'TND/USD',
        variation: -0.02,
        date: 'Juin 2026',
        source: 'BCT',
        tendance: 'down'
      },
      ide: {
        valeur: 410,
        unite: 'millions TND',
        variation: 25,
        date: '2025',
        source: 'FIPA Tunisie',
        tendance: 'up'
      },
      exportations: {
        valeur: 18.5,
        unite: 'milliards TND',
        variation: 12,
        date: '2025',
        source: 'CEPEX',
        tendance: 'up'
      },
      bvmtIndex: {
        valeur: 8750,
        variation: 3.2,
        date: 'Juin 2026',
        source: 'BVMT',
        tendance: 'up'
      },
      balanceCommerciale: {
        valeur: -14.5,
        unite: 'milliards TND',
        variation: -2.1,
        date: '2025',
        source: 'INS Tunisie',
        tendance: 'down'
      },
      lastUpdate: new Date().toISOString()
    };
  }

  /**
   * Ajoute un écouteur d'événements
   */
  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  /**
   * Émet un événement
   */
  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }

  /**
   * Vide le cache
   */
  clearCache() {
    this.cache.clear();
  }
}

// Export en singleton
export default new EconomicDataService();