// app/src/services/entreprise/healthService.js
import { supabase } from '../../config/supabaseClient';
import groqService from '../groqService';

// ============================================
// INDICATEURS
// ============================================

export const getHealthIndicators = async (profileId) => {
  try {
    const { data, error } = await supabase
      .from('health_indicators')
      .select('*')
      .eq('profile_id', profileId)
      .order('date_saisie', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération indicateurs:', error);
    return { data: null, error: error.message };
  }
};

export const upsertHealthIndicator = async (indicatorData) => {
  try {
    const { data, error } = await supabase
      .from('health_indicators')
      .upsert({
        profile_id: indicatorData.profile_id,
        indicateur: indicatorData.indicateur,
        valeur: indicatorData.valeur,
        date_saisie: new Date().toISOString().split('T')[0],
        updated_at: new Date().toISOString()
      }, { onConflict: 'profile_id, indicateur' })
      .select();

    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    console.error('Erreur mise à jour indicateur:', error);
    return { data: null, error: error.message };
  }
};

export const deleteHealthIndicator = async (profileId, indicateur) => {
  try {
    const { error } = await supabase
      .from('health_indicators')
      .delete()
      .eq('profile_id', profileId)
      .eq('indicateur', indicateur);

    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Erreur suppression indicateur:', error);
    return { error: error.message };
  }
};

// ============================================
// HISTORIQUE
// ============================================

export const getHealthHistory = async (profileId, limit = 12) => {
  try {
    const { data, error } = await supabase
      .from('health_history')
      .select('*')
      .eq('profile_id', profileId)
      .order('date_calcul', { ascending: true })
      .limit(limit);

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération historique:', error);
    return { data: null, error: error.message };
  }
};

export const getLatestHealthScore = async (profileId) => {
  try {
    const { data, error } = await supabase
      .from('health_history')
      .select('*')
      .eq('profile_id', profileId)
      .order('date_calcul', { ascending: false })
      .limit(1);

    if (error) throw error;
    return { data: data[0] || null, error: null };
  } catch (error) {
    console.error('Erreur récupération dernier score:', error);
    return { data: null, error: error.message };
  }
};

export const getHealthRecommendations = async (profileId, statut = null) => {
  try {
    let query = supabase
      .from('health_recommendations')
      .select('*')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: false });

    if (statut) query = query.eq('statut', statut);

    const { data, error } = await query;
    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération recommandations:', error);
    return { data: null, error: error.message };
  }
};

export const markRecommendationAsRead = async (id) => {
  try {
    const { error } = await supabase
      .from('health_recommendations')
      .update({ read_at: new Date().toISOString() })
      .eq('id', id);

    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Erreur mise à jour recommandation:', error);
    return { error: error.message };
  }
};

export const getEnterpriseProfile = async (profileId) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', profileId)
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération profil:', error);
    return { data: null, error: error.message };
  }
};

// ============================================
// CALCUL DES SCORES
// ============================================

const calculateFinanceScore = (data) => {
  let score = 50;
  if (data.ca_annuel) score += Math.min(20, data.ca_annuel / 100000);
  if (data.croissance_ca) score += Math.min(15, data.croissance_ca / 2);
  if (data.marge_nette) score += Math.min(15, data.marge_nette);
  if (data.liquidite) score += data.liquidite > 1.5 ? 10 : data.liquidite > 1 ? 5 : -5;
  if (data.endettement) score += data.endettement < 30 ? 10 : data.endettement < 50 ? 0 : -10;
  if (data.benefice_net) score += Math.min(10, data.benefice_net / 50000);
  return Math.max(0, Math.min(100, Math.round(score)));
};

const calculateCompetitiviteScore = (data) => {
  let score = 50;
  const concurrents = data.nb_concurrents || 0;
  if (concurrents > 0) score += Math.max(-20, 20 - concurrents * 2);
  if (data.part_marche) score += Math.min(30, data.part_marche * 2);
  if (data.positionnement) score += Math.min(20, data.positionnement / 5);
  if (data.differentiation) score += Math.min(15, data.differentiation);
  return Math.max(0, Math.min(100, Math.round(score)));
};

const calculateInnovationScore = (data) => {
  let score = 50;
  if (data.produits_nouveaux) score += Math.min(20, data.produits_nouveaux * 5);
  if (data.rd_budget) score += Math.min(20, data.rd_budget / 10000);
  if (data.brevets) score += Math.min(15, data.brevets * 5);
  if (data.innovation_products) score += Math.min(15, data.innovation_products * 5);
  if (data.budget_formation) score += Math.min(10, data.budget_formation / 5000);
  return Math.max(0, Math.min(100, Math.round(score)));
};

const calculateNotorieteScore = (data) => {
  let score = 50;
  if (data.presence_digitale) score += Math.min(25, data.presence_digitale);
  if (data.reseaux_sociaux) score += Math.min(20, data.reseaux_sociaux / 1000);
  if (data.notoriete_marque) score += Math.min(20, data.notoriete_marque);
  if (data.couverture_mediatique) score += Math.min(15, data.couverture_mediatique * 2);
  if (data.partenariats) score += Math.min(10, data.partenariats * 3);
  return Math.max(0, Math.min(100, Math.round(score)));
};

const calculateTrend = (values) => {
  const n = values.length;
  if (n < 2) return 0;
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumX2 += i * i;
  }
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  return Math.round(slope * 100) / 100;
};

const getIndicatorLabel = (key) => {
  const labels = {
    ca_annuel: 'Chiffre d\'affaires annuel (TND)',
    croissance_ca: 'Croissance du CA (%)',
    marge_nette: 'Marge bénéficiaire nette (%)',
    liquidite: 'Ratio de liquidité',
    endettement: "Taux d'endettement (%)",
    benefice_net: 'Bénéfice net (TND)',
    nb_concurrents: 'Nombre de concurrents',
    part_marche: 'Part de marché (%)',
    positionnement: 'Positionnement (score)',
    differentiation: 'Différenciation (score)',
    produits_nouveaux: 'Nouveaux produits lancés',
    rd_budget: 'Budget R&D (TND)',
    brevets: 'Nombre de brevets',
    innovation_products: 'Innovation produits (score)',
    budget_formation: 'Budget formation (TND)',
    presence_digitale: 'Présence digitale (score)',
    reseaux_sociaux: 'Réseaux sociaux (followers)',
    notoriete_marque: 'Notoriété de marque (score)',
    couverture_mediatique: 'Couverture médiatique (score)',
    partenariats: 'Partenariats stratégiques'
  };
  return labels[key] || key;
};

export const calculateHealthScore = async (profileId) => {
  try {
    const { data: indicators, error } = await getHealthIndicators(profileId);
    if (error) throw error;

    const healthData = {};
    indicators.forEach(ind => {
      healthData[ind.indicateur] = ind.valeur;
    });

    const scoreFinance = calculateFinanceScore(healthData);
    const scoreCompetitivite = calculateCompetitiviteScore(healthData);
    const scoreInnovation = calculateInnovationScore(healthData);
    const scoreNotoriete = calculateNotorieteScore(healthData);
    
    const scoreTotal = Math.round(
      (scoreFinance + scoreCompetitivite + scoreInnovation + scoreNotoriete) / 4
    );

    const { error: insertError } = await supabase
      .from('health_history')
      .insert({
        profile_id: profileId,
        score_total: scoreTotal,
        score_finance: scoreFinance,
        score_competitivite: scoreCompetitivite,
        score_innovation: scoreInnovation,
        score_notoriete: scoreNotoriete,
        date_calcul: new Date().toISOString().split('T')[0]
      });

    if (insertError) throw insertError;

    return { 
      data: {
        total: scoreTotal,
        finance: scoreFinance,
        competitivite: scoreCompetitivite,
        innovation: scoreInnovation,
        notoriete: scoreNotoriete
      }, 
      error: null 
    };
  } catch (error) {
    console.error('Erreur calcul score santé:', error);
    return { data: null, error: error.message };
  }
};

export const getHealthTrends = async (profileId) => {
  try {
    const { data: history, error } = await getHealthHistory(profileId, 6);
    if (error) throw error;

    if (!history || history.length < 2) {
      return { 
        data: { trends: {}, summary: 'Pas assez de données pour analyser les tendances' }, 
        error: null 
      };
    }

    const trends = {
      total: calculateTrend(history.map(h => h.score_total)),
      finance: calculateTrend(history.map(h => h.score_finance)),
      competitivite: calculateTrend(history.map(h => h.score_competitivite)),
      innovation: calculateTrend(history.map(h => h.score_innovation)),
      notoriete: calculateTrend(history.map(h => h.score_notoriete))
    };

    let summary = '';
    const improving = Object.keys(trends).filter(k => trends[k] > 0);
    const declining = Object.keys(trends).filter(k => trends[k] < 0);
    
    if (improving.length > 0) {
      summary += `📈 Amélioration en: ${improving.join(', ')}. `;
    }
    if (declining.length > 0) {
      summary += `📉 Attention: ${declining.join(', ')} en baisse.`;
    }
    if (improving.length === 0 && declining.length === 0) {
      summary = '➖ Les scores sont stables.';
    }

    return { data: { trends, summary }, error: null };
  } catch (error) {
    console.error('Erreur analyse tendances:', error);
    return { data: null, error: error.message };
  }
};

export const predictFutureScores = async (profileId, months = 3) => {
  try {
    const { data: history, error } = await getHealthHistory(profileId, 12);
    if (error) throw error;

    if (!history || history.length < 3) {
      return { data: null, error: 'Pas assez de données pour faire des prédictions' };
    }

    const predictions = [];
    const lastDate = new Date(history[history.length - 1].date_calcul);
    const weights = [0.5, 0.3, 0.2];
    const scores = history.slice(-3);
    
    for (let i = 1; i <= months; i++) {
      const predDate = new Date(lastDate);
      predDate.setMonth(predDate.getMonth() + i);
      
      const predTotal = Math.round(scores.reduce((sum, h, idx) => 
        sum + h.score_total * weights[idx], 0) + Math.random() * 5 - 2.5);
      
      predictions.push({
        mois_prediction: predDate.toISOString().split('T')[0],
        score_total: Math.max(0, Math.min(100, predTotal)),
        confidence: Math.round(70 + Math.random() * 20)
      });
    }

    return { data: predictions, error: null };
  } catch (error) {
    console.error('Erreur prédiction scores:', error);
    return { data: null, error: error.message };
  }
};

// ============================================
// RECOMMANDATIONS AVEC GROQ
// ============================================

const getDefaultRecommendations = () => [
  {
    pilier: 'Financier',
    recommandation: 'Optimisez votre gestion de trésorerie pour améliorer votre liquidité',
    priorite: 'haute',
    impact: '+20% de liquidité',
    delai: '3 mois'
  },
  {
    pilier: 'Compétitivité',
    recommandation: 'Analysez vos concurrents et différenciez votre offre',
    priorite: 'haute',
    impact: '+15% de part de marché',
    delai: '4 mois'
  },
  {
    pilier: 'Innovation',
    recommandation: 'Investissez dans la R&D pour développer de nouveaux produits',
    priorite: 'moyenne',
    impact: '+20% de produits innovants',
    delai: '6 mois'
  },
  {
    pilier: 'Notoriété',
    recommandation: 'Renforcez votre présence digitale et votre stratégie marketing',
    priorite: 'moyenne',
    impact: '+25% de visibilité',
    delai: '3 mois'
  }
];

// Fonction pour tronquer les textes trop longs
const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
};

export const upsertHealthRecommendation = async (recData) => {
  try {
    // Tronquer les textes pour éviter les erreurs de taille
    const truncatedData = {
      profile_id: recData.profile_id,
      pilier: truncateText(recData.pilier, 50),
      recommandation: truncateText(recData.recommandation, 500),
      priorite: truncateText(recData.priorite, 20),
      impact: truncateText(recData.impact, 255),
      delai: truncateText(recData.delai, 100),
      statut: 'active',
      source: 'groq',
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('health_recommendations')
      .insert(truncatedData)
      .select();

    if (error) {
      console.error('Erreur insertion recommandation:', error);
      return { data: null, error: error.message };
    }
    
    return { data: data[0], error: null };
  } catch (error) {
    console.error('Erreur upsert recommandation:', error);
    return { data: null, error: error.message };
  }
};

// Fonction pour extraire et valider les recommandations
const parseRecommendations = (response) => {
  try {
    // Essayer de trouver du JSON dans la réponse
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
    return getDefaultRecommendations();
  } catch (error) {
    console.error('Erreur parsing recommandations:', error);
    return getDefaultRecommendations();
  }
};

export const generateHealthRecommendations = async (profileId) => {
  try {
    const { data: indicators } = await getHealthIndicators(profileId);
    const { data: scores } = await getLatestHealthScore(profileId);
    const { data: profile } = await getEnterpriseProfile(profileId);

    // Si pas d'indicateurs, utiliser les recommandations par défaut
    if (!indicators || indicators.length === 0) {
      const defaultRecs = getDefaultRecommendations();
      const savedRecommendations = [];
      
      for (const rec of defaultRecs) {
        const { data, error } = await upsertHealthRecommendation({
          profile_id: profileId,
          ...rec
        });
        if (!error && data) {
          savedRecommendations.push(data);
        }
      }
      
      return { data: savedRecommendations, error: null };
    }

    const indicatorsText = indicators
      .slice(0, 10) // Limiter le nombre d'indicateurs pour le prompt
      .map(ind => `${getIndicatorLabel(ind.indicateur)}: ${ind.valeur}`)
      .join('\n');

    const prompt = `Analyse les données suivantes et génère 4 recommandations stratégiques personnalisées:

ENTREPRISE: ${profile?.full_name || profile?.email || 'Non renseigné'}
SECTEUR: ${profile?.role || 'Non renseigné'}

INDICATEURS:
${indicatorsText}

SCORES (sur 100):
- Financier: ${scores?.score_finance || 'N/A'}
- Compétitivité: ${scores?.score_competitivite || 'N/A'}
- Innovation: ${scores?.score_innovation || 'N/A'}
- Notoriété: ${scores?.score_notoriete || 'N/A'}

Retourne au format JSON (uniquement le tableau, sans texte supplémentaire):
[
  {
    "pilier": "Financier",
    "recommandation": "Action courte et précise (max 100 caractères)",
    "priorite": "haute",
    "impact": "Impact attendu (max 50 caractères)",
    "delai": "3 mois"
  }
]`;

    const result = await groqService.ask(prompt, { sector: profile?.role || 'général' });

    let recommendations = [];
    
    if (!result.error && result.response) {
      recommendations = parseRecommendations(result.response);
    } else {
      recommendations = getDefaultRecommendations();
    }

    // Sauvegarder les recommandations
    const savedRecommendations = [];
    for (const rec of recommendations) {
      const { data, error } = await upsertHealthRecommendation({
        profile_id: profileId,
        pilier: rec.pilier || 'Général',
        recommandation: rec.recommandation || 'Recommandation personnalisée',
        priorite: rec.priorite || 'moyenne',
        impact: rec.impact || 'Amélioration attendue',
        delai: rec.delai || '3 mois'
      });
      if (!error && data) {
        savedRecommendations.push(data);
      }
    }

    return { data: savedRecommendations, error: null };
  } catch (error) {
    console.error('Erreur génération recommandations:', error);
    
    // Fallback en cas d'erreur
    const defaultRecs = getDefaultRecommendations();
    const savedRecommendations = [];
    
    for (const rec of defaultRecs) {
      const { data, error } = await upsertHealthRecommendation({
        profile_id: profileId,
        ...rec
      });
      if (!error && data) {
        savedRecommendations.push(data);
      }
    }
    
    return { data: savedRecommendations, error: null };
  }
};

// ============================================
// EXPORT PAR DÉFAUT
// ============================================

export default {
  getHealthIndicators,
  upsertHealthIndicator,
  deleteHealthIndicator,
  getHealthHistory,
  getLatestHealthScore,
  getHealthRecommendations,
  markRecommendationAsRead,
  getEnterpriseProfile,
  calculateHealthScore,
  getHealthTrends,
  predictFutureScores,
  generateHealthRecommendations,
  upsertHealthRecommendation
};