// app/src/services/esgCalculatorService.js
import { supabase } from '../config/supabaseClient';

/**
 * SERVICE DE CALCUL ESG
 * Permet à une entreprise de saisir ses métriques pour calculer son score
 * et se positionner par rapport aux autres entreprises
 */

// ============================================================
// MÉTRIQUES ESG DISPONIBLES
// ============================================================
export const ESG_METRICS = {
  environmental: {
    key: 'environmental',
    label: 'Environnemental',
    icon: 'Leaf',
    color: '#22C55E',
    description: 'Impact environnemental de vos activités',
    metrics: [
      {
        key: 'emissions_co2',
        label: 'Émissions CO₂',
        unit: 'tCO₂/an',
        placeholder: '500',
        weight: 0.20,
        lowerIsBetter: true,
        ideal: 100,
        worst: 5000,
        help: 'Émissions annuelles de gaz à effet de serre',
      },
      {
        key: 'consommation_energie',
        label: 'Consommation énergétique',
        unit: 'MWh/an',
        placeholder: '1000',
        weight: 0.15,
        lowerIsBetter: true,
        ideal: 100,
        worst: 10000,
        help: 'Consommation totale d\'électricité + carburant',
      },
      {
        key: 'energie_renouvelable',
        label: 'Part d\'énergie renouvelable',
        unit: '%',
        placeholder: '30',
        weight: 0.15,
        lowerIsBetter: false,
        ideal: 100,
        worst: 0,
        help: 'Pourcentage d\'énergie verte utilisée',
      },
      {
        key: 'dechets_recycles',
        label: 'Taux de recyclage des déchets',
        unit: '%',
        placeholder: '60',
        weight: 0.15,
        lowerIsBetter: false,
        ideal: 100,
        worst: 0,
        help: 'Pourcentage de déchets recyclés',
      },
      {
        key: 'consommation_eau',
        label: 'Consommation d\'eau',
        unit: 'm³/an',
        placeholder: '2000',
        weight: 0.10,
        lowerIsBetter: true,
        ideal: 100,
        worst: 20000,
        help: 'Volume d\'eau consommé annuellement',
      },
      {
        key: 'certifications_env',
        label: 'Certifications environnementales',
        unit: 'nombre',
        placeholder: '2',
        weight: 0.25,
        lowerIsBetter: false,
        ideal: 5,
        worst: 0,
        help: 'ISO 14001, EMAS, etc.',
      },
    ],
  },
  social: {
    key: 'social',
    label: 'Social',
    icon: 'Users',
    color: '#3B82F6',
    description: 'Conditions de travail et impact social',
    metrics: [
      {
        key: 'nb_employes',
        label: 'Nombre d\'employés',
        unit: 'employés',
        placeholder: '50',
        weight: 0.05,
        lowerIsBetter: false,
        ideal: 500,
        worst: 0,
        help: 'Effectif total',
      },
      {
        key: 'egalite_hf',
        label: 'Égalité hommes/femmes',
        unit: '% femmes',
        placeholder: '45',
        weight: 0.15,
        lowerIsBetter: false,
        ideal: 50,
        worst: 0,
        help: 'Pourcentage de femmes dans l\'effectif',
      },
      {
        key: 'formation_employes',
        label: 'Heures de formation',
        unit: 'h/employé/an',
        placeholder: '20',
        weight: 0.15,
        lowerIsBetter: false,
        ideal: 40,
        worst: 0,
        help: 'Formation moyenne par employé',
      },
      {
        key: 'accidents_travail',
        label: 'Accidents du travail',
        unit: 'par an',
        placeholder: '2',
        weight: 0.15,
        lowerIsBetter: true,
        ideal: 0,
        worst: 20,
        help: 'Nombre d\'accidents déclarés',
      },
      {
        key: 'turnover',
        label: 'Turnover',
        unit: '%',
        placeholder: '15',
        weight: 0.10,
        lowerIsBetter: true,
        ideal: 5,
        worst: 50,
        help: 'Taux de rotation du personnel',
      },
      {
        key: 'salaires_equitables',
        label: 'Équité salariale',
        unit: 'score 0-100',
        placeholder: '75',
        weight: 0.20,
        lowerIsBetter: false,
        ideal: 100,
        worst: 0,
        help: 'Ratio salaire min/max',
      },
      {
        key: 'actions_sociales',
        label: 'Actions sociales',
        unit: 'nombre',
        placeholder: '5',
        weight: 0.20,
        lowerIsBetter: false,
        ideal: 10,
        worst: 0,
        help: 'Initiatives communautaires',
      },
    ],
  },
  governance: {
    key: 'governance',
    label: 'Gouvernance',
    icon: 'Scale',
    color: '#F6C100',
    description: 'Transparence, éthique et structure de gouvernance',
    metrics: [
      {
        key: 'conseil_admin',
        label: 'Conseil d\'administration',
        unit: 'membres',
        placeholder: '7',
        weight: 0.10,
        lowerIsBetter: false,
        ideal: 12,
        worst: 0,
        help: 'Nombre d\'administrateurs',
      },
      {
        key: 'independance_conseil',
        label: 'Indépendance du conseil',
        unit: '% indépendants',
        placeholder: '40',
        weight: 0.15,
        lowerIsBetter: false,
        ideal: 50,
        worst: 0,
        help: 'Administrateurs indépendants',
      },
      {
        key: 'diversite_conseil',
        label: 'Diversité du conseil',
        unit: '% femmes',
        placeholder: '30',
        weight: 0.10,
        lowerIsBetter: false,
        ideal: 50,
        worst: 0,
        help: 'Femmes au conseil d\'administration',
      },
      {
        key: 'transparence_financiere',
        label: 'Transparence financière',
        unit: 'score 0-100',
        placeholder: '80',
        weight: 0.20,
        lowerIsBetter: false,
        ideal: 100,
        worst: 0,
        help: 'Publication et audit des comptes',
      },
      {
        key: 'politique_anticorruption',
        label: 'Politique anti-corruption',
        unit: '0 ou 1',
        placeholder: '1',
        weight: 0.15,
        lowerIsBetter: false,
        ideal: 1,
        worst: 0,
        help: 'Politique formalisée (oui=1, non=0)',
      },
      {
        key: 'code_ethique',
        label: 'Code éthique',
        unit: '0 ou 1',
        placeholder: '1',
        weight: 0.15,
        lowerIsBetter: false,
        ideal: 1,
        worst: 0,
        help: 'Code de conduite formel',
      },
      {
        key: 'reclamations',
        label: 'Mécanisme de réclamations',
        unit: '0 ou 1',
        placeholder: '1',
        weight: 0.15,
        lowerIsBetter: false,
        ideal: 1,
        worst: 0,
        help: 'Canal de signalement',
      },
    ],
  },
};

// ============================================================
// CALCUL DU SCORE D'UNE MÉTRIQUE
// ============================================================
export function calculateMetricScore(metric, value) {
  if (value === undefined || value === null || value === '') return null;
  
  const numValue = Number(value);
  if (isNaN(numValue)) return null;

  const { ideal, worst, lowerIsBetter } = metric;

  // Cas spécial : valeurs binaires (0/1)
  if (ideal === 1 && worst === 0) {
    return numValue >= 1 ? 100 : 0;
  }

  // Cas spécial : pourcentage d'égalité (idéal 50%)
  if (metric.key === 'egalite_hf' || metric.key === 'diversite_conseil') {
    const distance = Math.abs(numValue - ideal);
    const maxDistance = Math.max(ideal, 100 - ideal);
    return Math.max(0, Math.round((1 - distance / maxDistance) * 100));
  }

  // Cas général
  let score;
  if (lowerIsBetter) {
    // Plus c'est bas, mieux c'est
    if (numValue <= ideal) score = 100;
    else if (numValue >= worst) score = 0;
    else score = ((worst - numValue) / (worst - ideal)) * 100;
  } else {
    // Plus c'est haut, mieux c'est
    if (numValue >= ideal) score = 100;
    else if (numValue <= worst) score = 0;
    else score = ((numValue - worst) / (ideal - worst)) * 100;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

// ============================================================
// CALCUL DU SCORE D'UN PILIER
// ============================================================
export function calculatePillarScore(pillarKey, values) {
  const pillar = ESG_METRICS[pillarKey];
  if (!pillar) return 0;

  let totalWeight = 0;
  let weightedSum = 0;
  const details = [];

  pillar.metrics.forEach(metric => {
    const value = values[metric.key];
    const score = calculateMetricScore(metric, value);
    
    if (score !== null) {
      weightedSum += score * metric.weight;
      totalWeight += metric.weight;
      details.push({
        key: metric.key,
        label: metric.label,
        value,
        unit: metric.unit,
        score,
        weight: metric.weight,
      });
    }
  });

  const score = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
  
  return { score, details, filledCount: details.length, totalCount: pillar.metrics.length };
}

// ============================================================
// CALCUL DU SCORE GLOBAL ESG
// ============================================================
export function calculateGlobalScore(values) {
  const env = calculatePillarScore('environmental', values);
  const soc = calculatePillarScore('social', values);
  const gov = calculatePillarScore('governance', values);

  const globalScore = Math.round((env.score + soc.score + gov.score) / 3);

  return {
    global: globalScore,
    environmental: env,
    social: soc,
    governance: gov,
  };
}

// ============================================================
// SERVICE
// ============================================================
class ESGCalculatorService {
  constructor() {
    this.supabase = supabase;
  }

  /**
   * Calcule le score ESG d'une entreprise avec ses métriques
   */
  calculateScore(values) {
    return calculateGlobalScore(values);
  }

  /**
   * Calcule la position par rapport aux autres entreprises
   */
  async calculatePosition(companyScore) {
    try {
      const { data, error } = await this.supabase
        .from('esg_raw')
        .select('company_name, sector, environmental_score, social_score, governance_score');

      if (error) throw error;
      if (!data || data.length === 0) {
        return {
          rank: 1,
          total: 1,
          percentile: 100,
          sectorRank: 1,
          sectorTotal: 1,
        };
      }

      // Calculer les scores totaux des autres entreprises
      const others = data.map(c => ({
        name: c.company_name,
        sector: c.sector,
        total: Math.round((
          (Number(c.environmental_score) || 0) +
          (Number(c.social_score) || 0) +
          (Number(c.governance_score) || 0)
        ) / 3),
        environmental: Number(c.environmental_score) || 0,
        social: Number(c.social_score) || 0,
        governance: Number(c.governance_score) || 0,
      }));

      // Rang global
      const sortedAll = [...others, { name: 'Vous', total: companyScore, isCurrent: true }]
        .sort((a, b) => b.total - a.total);
      const rank = sortedAll.findIndex(c => c.isCurrent) + 1;

      // Moyennes par pilier
      const avgEnv = Math.round(others.reduce((s, c) => s + c.environmental, 0) / others.length);
      const avgSoc = Math.round(others.reduce((s, c) => s + c.social, 0) / others.length);
      const avgGov = Math.round(others.reduce((s, c) => s + c.governance, 0) / others.length);
      const avgTotal = Math.round(others.reduce((s, c) => s + c.total, 0) / others.length);

      // Classement sectoriel
      const sectors = [...new Set(others.map(c => c.sector).filter(Boolean))];
      const sectorStats = sectors.map(sector => {
        const sectorCompanies = others.filter(c => c.sector === sector);
        const avgSectorTotal = Math.round(
          sectorCompanies.reduce((s, c) => s + c.total, 0) / sectorCompanies.length
        );
        return {
          sector,
          total: avgSectorTotal,
          count: sectorCompanies.length,
        };
      }).sort((a, b) => b.total - a.total);

      return {
        rank,
        total: sortedAll.length,
        percentile: Math.round(((sortedAll.length - rank + 1) / sortedAll.length) * 100),
        averages: { env: avgEnv, soc: avgSoc, gov: avgGov, total: avgTotal },
        sectorStats,
        others: sortedAll.slice(0, 10),
      };
    } catch (error) {
      console.error('Erreur calcul position:', error);
      return null;
    }
  }

  /**
   * Sauvegarde le score dans Supabase
   */
  async saveCompanyScore(companyName, sector, values, scores) {
    try {
      const { data, error } = await this.supabase
        .from('esg_raw')
        .insert([{
          company_name: companyName,
          sector: sector,
          environmental_score: scores.environmental.score,
          social_score: scores.social.score,
          governance_score: scores.governance.score,
          year: new Date().getFullYear(),
        }])
        .select();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Erreur sauvegarde score:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Récupère les moyennes sectorielles
   */
  async getSectorAverages() {
    try {
      const { data, error } = await this.supabase
        .from('esg_raw')
        .select('sector, environmental_score, social_score, governance_score');

      if (error) throw error;

      const sectorData = {};
      (data || []).forEach(item => {
        if (!item.sector) return;
        if (!sectorData[item.sector]) {
          sectorData[item.sector] = { sector: item.sector, count: 0, env: 0, soc: 0, gov: 0 };
        }
        sectorData[item.sector].count++;
        sectorData[item.sector].env += Number(item.environmental_score) || 0;
        sectorData[item.sector].soc += Number(item.social_score) || 0;
        sectorData[item.sector].gov += Number(item.governance_score) || 0;
      });

      return Object.values(sectorData).map(s => ({
        sector: s.sector,
        count: s.count,
        environmental: Math.round(s.env / s.count),
        social: Math.round(s.soc / s.count),
        governance: Math.round(s.gov / s.count),
        total: Math.round((s.env + s.soc + s.gov) / (s.count * 3)),
      })).sort((a, b) => b.total - a.total);
    } catch (error) {
      console.error('Erreur moyennes secteur:', error);
      return [];
    }
  }
}

const esgCalculatorService = new ESGCalculatorService();
export default esgCalculatorService;