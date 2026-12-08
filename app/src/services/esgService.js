// app/src/services/esgService.js
import { supabase } from '../config/supabaseClient';

class ESGService {
  constructor() {
    this.supabase = supabase;
    // Cache désactivé par défaut pour forcer la récupération fraîche
    this.cache = null;
    this.cacheTimestamp = null;
    this.CACHE_DURATION = 0; // 0 = cache désactivé
  }

  /**
   * Récupère tous les scores ESG
   */
  async fetchAllESG() {
    try {
      console.log('🔄 [ESG] Début fetchAllESG');
      console.log('🔄 [ESG] URL Supabase:', this.supabase.supabaseUrl || 'non défini');

      const { data, error, status, statusText } = await this.supabase
        .from('esg_raw')
        .select('*')
        .order('id', { ascending: true });

      console.log('📊 [ESG] Réponse Supabase:');
      console.log('   - Status:', status, statusText);
      console.log('   - Error:', error);
      console.log('   - Data count:', data?.length);
      console.log('   - Data:', data);

      if (error) {
        console.error('❌ [ESG] Erreur Supabase:', {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        });
        throw error;
      }

      // Mettre en cache
      this.cache = data || [];
      this.cacheTimestamp = Date.now();

      console.log(`✅ [ESG] ${data?.length || 0} entreprises récupérées`);
      
      return data || [];
    } catch (error) {
      console.error('❌ [ESG] Erreur récupération:', error);
      return [];
    }
  }

  /**
   * Récupère une entreprise par son nom
   */
  async getESGByCompanyName(companyName) {
    try {
      console.log('🔄 [ESG] getESGByCompanyName:', companyName);

      const { data, error } = await this.supabase
        .from('esg_raw')
        .select('*')
        .ilike('company_name', `%${companyName}%`)
        .order('year', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error('❌ [ESG] Erreur:', error);
        throw error;
      }

      console.log('✅ [ESG] Entreprise trouvée:', data?.company_name);
      return data;
    } catch (error) {
      console.error('❌ [ESG] Erreur getESGByCompanyName:', error);
      return null;
    }
  }

  /**
   * Récupère les données ESG d'une entreprise par company_key
   */
  async getESGByCompanyKey(companyKey) {
    try {
      console.log('🔄 [ESG] getESGByCompanyKey:', companyKey);

      if (!companyKey) {
        console.warn('⚠️ [ESG] companyKey vide');
        return [];
      }

      const { data, error } = await this.supabase
        .from('esg_raw')
        .select('*')
        .eq('company_key', companyKey)
        .order('year', { ascending: false });

      if (error) {
        console.error('❌ [ESG] Erreur:', error);
        throw error;
      }

      console.log('✅ [ESG] Données pour company_key:', data?.length);
      return data || [];
    } catch (error) {
      console.error('❌ [ESG] Erreur getESGByCompanyKey:', error);
      return [];
    }
  }

  /**
   * Récupère les données ESG par secteur
   */
  async getESGBySector(sector) {
    try {
      console.log('🔄 [ESG] getESGBySector:', sector);

      const { data, error } = await this.supabase
        .from('esg_raw')
        .select('*')
        .eq('sector', sector)
        .order('year', { ascending: false });

      if (error) throw error;

      console.log('✅ [ESG] Données secteur:', data?.length);
      return data || [];
    } catch (error) {
      console.error('❌ [ESG] Erreur:', error);
      return [];
    }
  }

  /**
   * Récupère les moyennes ESG par secteur
   */
  async getSectorAverages() {
    try {
      console.log('🔄 [ESG] getSectorAverages');

      const { data, error } = await this.supabase
        .from('esg_raw')
        .select('sector, environmental_score, social_score, governance_score');

      if (error) throw error;

      console.log('📊 [ESG] Données brutes:', data?.length);

      // Calculer les moyennes par secteur
      const sectorData = {};

      (data || []).forEach(item => {
        if (!item.sector || !item.sector.trim()) return;

        if (!sectorData[item.sector]) {
          sectorData[item.sector] = {
            sector: item.sector,
            count: 0,
            env: 0,
            soc: 0,
            gov: 0,
          };
        }

        sectorData[item.sector].count++;
        sectorData[item.sector].env += Number(item.environmental_score) || 0;
        sectorData[item.sector].soc += Number(item.social_score) || 0;
        sectorData[item.sector].gov += Number(item.governance_score) || 0;
      });

      const result = Object.values(sectorData).map(s => ({
        sector: s.sector,
        count: s.count,
        environmental: Math.round(s.env / s.count),
        social: Math.round(s.soc / s.count),
        governance: Math.round(s.gov / s.count),
        total: Math.round((s.env + s.soc + s.gov) / (s.count * 3)),
      })).sort((a, b) => b.total - a.total);

      console.log('✅ [ESG] Secteurs calculés:', result.length);
      return result;
    } catch (error) {
      console.error('❌ [ESG] Erreur getSectorAverages:', error);
      return [];
    }
  }

  /**
   * Récupère l'évolution ESG d'une entreprise
   */
  async getESGEvolution(companyName) {
    try {
      console.log('🔄 [ESG] getESGEvolution:', companyName);

      const { data, error } = await this.supabase
        .from('esg_raw')
        .select('year, environmental_score, social_score, governance_score')
        .ilike('company_name', `%${companyName}%`)
        .order('year', { ascending: true });

      if (error) throw error;

      const result = (data || []).map(item => ({
        year: item.year,
        environmental: Number(item.environmental_score) || 0,
        social: Number(item.social_score) || 0,
        governance: Number(item.governance_score) || 0,
        total: Math.round((
          (Number(item.environmental_score) || 0) +
          (Number(item.social_score) || 0) +
          (Number(item.governance_score) || 0)
        ) / 3),
      }));

      console.log('✅ [ESG] Évolution:', result.length);
      return result;
    } catch (error) {
      console.error('❌ [ESG] Erreur getESGEvolution:', error);
      return [];
    }
  }

  /**
   * Récupère les statistiques globales
   */
  async getGlobalStats() {
    try {
      console.log('🔄 [ESG] getGlobalStats');

      const { data, error } = await this.supabase
        .from('esg_raw')
        .select('environmental_score, social_score, governance_score');

      if (error) throw error;

      if (!data || data.length === 0) {
        console.warn('⚠️ [ESG] Aucune donnée pour les stats');
        return {
          total: 0,
          avgEnvironmental: 0,
          avgSocial: 0,
          avgGovernance: 0,
          avgTotal: 0,
          maxTotal: 0,
          minTotal: 0,
        };
      }

      const total = data.length;
      const sumEnv = data.reduce((acc, d) => acc + (Number(d.environmental_score) || 0), 0);
      const sumSoc = data.reduce((acc, d) => acc + (Number(d.social_score) || 0), 0);
      const sumGov = data.reduce((acc, d) => acc + (Number(d.governance_score) || 0), 0);

      const totals = data.map(d => Math.round((
        (Number(d.environmental_score) || 0) +
        (Number(d.social_score) || 0) +
        (Number(d.governance_score) || 0)
      ) / 3));

      const result = {
        total,
        avgEnvironmental: Math.round(sumEnv / total),
        avgSocial: Math.round(sumSoc / total),
        avgGovernance: Math.round(sumGov / total),
        avgTotal: Math.round((sumEnv + sumSoc + sumGov) / (total * 3)),
        maxTotal: Math.max(...totals),
        minTotal: Math.min(...totals),
      };

      console.log('✅ [ESG] Stats globales:', result);
      return result;
    } catch (error) {
      console.error('❌ [ESG] Erreur getGlobalStats:', error);
      return {
        total: 0,
        avgEnvironmental: 0,
        avgSocial: 0,
        avgGovernance: 0,
        avgTotal: 0,
        maxTotal: 0,
        minTotal: 0,
      };
    }
  }

  /**
   * Retourne le label et la couleur selon le score ESG
   */
  getScoreLabel(score) {
    const s = Number(score) || 0;
    if (s >= 80) return { label: 'Excellent', color: '#22C55E', grade: 'A' };
    if (s >= 65) return { label: 'Bon', color: '#84CC16', grade: 'B' };
    if (s >= 50) return { label: 'Moyen', color: '#F6C100', grade: 'C' };
    if (s >= 35) return { label: 'Faible', color: '#F97316', grade: 'D' };
    return { label: 'Critique', color: '#F87171', grade: 'E' };
  }

  /**
   * Vide le cache
   */
  clearCache() {
    console.log('🧹 [ESG] Cache vidé');
    this.cache = null;
    this.cacheTimestamp = null;
  }

  /**
   * Test de connexion à Supabase
   * Utilisez cette méthode pour diagnostiquer
   */
  async testConnection() {
    console.log('🧪 [ESG] === TEST DE CONNEXION ===');
    
    try {
      // Test 1 : Vérifier l'URL
      console.log('🧪 [ESG] Test 1 - URL:', this.supabase.supabaseUrl);
      
      // Test 2 : Compter les lignes
      console.log('🧪 [ESG] Test 2 - Count des lignes...');
      const { count, error: countError } = await this.supabase
        .from('esg_raw')
        .select('*', { count: 'exact', head: true });
      
      console.log('   - Count:', count);
      console.log('   - Error:', countError);
      
      // Test 3 : Récupérer 1 ligne
      console.log('🧪 [ESG] Test 3 - Récupération 1 ligne...');
      const { data: sample, error: sampleError } = await this.supabase
        .from('esg_raw')
        .select('*')
        .limit(1);
      
      console.log('   - Sample:', sample);
      console.log('   - Error:', sampleError);
      
      // Test 4 : Récupérer toutes les colonnes d'une ligne
      console.log('🧪 [ESG] Test 4 - Colonnes...');
      if (sample && sample[0]) {
        console.log('   - Colonnes:', Object.keys(sample[0]));
      }
      
      return {
        url: this.supabase.supabaseUrl,
        count,
        countError,
        sample,
        sampleError,
      };
    } catch (error) {
      console.error('❌ [ESG] Erreur test:', error);
      return { error };
    }
  }
}

const esgService = new ESGService();
export default esgService;