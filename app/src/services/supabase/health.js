// app/src/services/supabase/health.js
import { supabase } from '../../config/supabaseClient';

// Récupérer les indicateurs de santé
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

// Ajouter ou mettre à jour un indicateur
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

// Supprimer un indicateur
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

// Récupérer l'historique des scores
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

// Récupérer le dernier score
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

// Récupérer les recommandations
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

// Marquer une recommandation comme lue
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

// Récupérer le profil de l'entreprise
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

// Récupérer les données régionales
export const getRegionalData = async () => {
  try {
    const { data, error } = await supabase
      .from('regional_data')
      .select('*')
      .order('gouvernorat', { ascending: true });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération données régionales:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer les opportunités régionales
export const getRegionalOpportunities = async (profileId) => {
  try {
    const { data, error } = await supabase
      .from('regional_opportunities')
      .select('*')
      .eq('profile_id', profileId)
      .order('score_opportunite', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération opportunités:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer les objectifs de croissance
export const getGrowthGoals = async (profileId) => {
  try {
    const { data, error } = await supabase
      .from('growth_goals')
      .select('*')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération objectifs:', error);
    return { data: null, error: error.message };
  }
};

// Ajouter un objectif de croissance
export const addGrowthGoal = async (goalData) => {
  try {
    const { data, error } = await supabase
      .from('growth_goals')
      .insert({
        profile_id: goalData.profile_id,
        categorie: goalData.categorie,
        objectif: goalData.objectif,
        cible: goalData.cible,
        unite: goalData.unite,
        echeance: goalData.echeance,
        created_at: new Date().toISOString()
      })
      .select();

    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    console.error('Erreur ajout objectif:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer les questions IA
export const getAIQuestions = async (profileId, limit = 20) => {
  try {
    const { data, error } = await supabase
      .from('ai_questions')
      .select('*')
      .eq('profile_id', profileId)
      .order('date_question', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération questions:', error);
    return { data: null, error: error.message };
  }
};

// Sauvegarder une question IA
export const saveAIQuestion = async (profileId, question) => {
  try {
    const { data, error } = await supabase
      .from('ai_questions')
      .insert({
        profile_id: profileId,
        question: question,
        date_question: new Date().toISOString()
      })
      .select();

    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    console.error('Erreur sauvegarde question:', error);
    return { data: null, error: error.message };
  }
};

// Sauvegarder une réponse IA
export const saveAIAnswer = async (questionId, reponse, confidence) => {
  try {
    const { data, error } = await supabase
      .from('ai_answers')
      .insert({
        question_id: questionId,
        reponse: reponse,
        confidence_score: confidence || 85,
        date_reponse: new Date().toISOString()
      })
      .select();

    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    console.error('Erreur sauvegarde réponse:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer le SWOT le plus récent
export const getLatestSWOT = async (profileId) => {
  try {
    const { data, error } = await supabase
      .from('swot_analysis')
      .select('*')
      .eq('profile_id', profileId)
      .order('generated_date', { ascending: false })
      .limit(1);

    if (error) throw error;
    return { data: data[0] || null, error: null };
  } catch (error) {
    console.error('Erreur récupération SWOT:', error);
    return { data: null, error: error.message };
  }
};

// Sauvegarder une analyse SWOT
export const saveSWOT = async (profileId, swotData) => {
  try {
    const { data, error } = await supabase
      .from('swot_analysis')
      .insert({
        profile_id: profileId,
        forces: swotData.forces || [],
        faiblesses: swotData.faiblesses || [],
        opportunities: swotData.opportunities || [],
        menaces: swotData.menaces || [],
        secteur: swotData.secteur || '',
        generated_date: new Date().toISOString().split('T')[0]
      })
      .select();

    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    console.error('Erreur sauvegarde SWOT:', error);
    return { data: null, error: error.message };
  }
};