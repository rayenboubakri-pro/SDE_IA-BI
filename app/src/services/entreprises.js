// app/src/services/entreprises.js
import { supabase } from '../config/supabaseClient';

// ============================================
// ENTREPRISES
// ============================================

// Récupérer toutes les entreprises avec les noms des secteurs et gouvernorats
export const getEntreprises = async (filters = {}) => {
  try {
    let query = supabase
      .from('entreprises')
      .select(`
        *,
        secteurs!secteur_id (
          id, 
          code, 
          nom, 
          description, 
          categorie
        ),
        gouvernorats!gouvernorat_id (
          id, 
          code, 
          nom, 
          region, 
          superficie, 
          population
        )
      `);

    // Filtre par secteur
    if (filters.secteur && filters.secteur !== 'all') {
      if (!isNaN(filters.secteur)) {
        query = query.eq('secteur_id', parseInt(filters.secteur));
      } else {
        const { data: secteur } = await supabase
          .from('secteurs')
          .select('id')
          .eq('code', filters.secteur)
          .single();
        if (secteur) {
          query = query.eq('secteur_id', secteur.id);
        }
      }
    }

    // Filtre par gouvernorat
    if (filters.gouvernorat) {
      if (!isNaN(filters.gouvernorat)) {
        query = query.eq('gouvernorat_id', parseInt(filters.gouvernorat));
      } else {
        const { data: gouvernorat } = await supabase
          .from('gouvernorats')
          .select('id')
          .eq('code', filters.gouvernorat)
          .single();
        if (gouvernorat) {
          query = query.eq('gouvernorat_id', gouvernorat.id);
        }
      }
    }

    // Recherche par nom
    if (filters.search) {
      query = query.ilike('nom', `%${filters.search}%`);
    }

    // Limite
    if (filters.limit) {
      query = query.limit(filters.limit);
    }

    // Tri
    if (filters.sortBy) {
      query = query.order(filters.sortBy, { ascending: filters.sortAsc !== false });
    } else {
      query = query.order('nom', { ascending: true });
    }

    const { data, error } = await query;
    if (error) throw error;
    
    // Transformer les données pour ajouter les noms directement dans l'objet
    const transformedData = data?.map(item => ({
      ...item,
      secteur_nom: item.secteurs?.nom || null,
      secteur_code: item.secteurs?.code || null,
      secteur_description: item.secteurs?.description || null,
      secteur_categorie: item.secteurs?.categorie || null,
      gouvernorat_nom: item.gouvernorats?.nom || null,
      gouvernorat_code: item.gouvernorats?.code || null,
      gouvernorat_region: item.gouvernorats?.region || null,
      gouvernorat_superficie: item.gouvernorats?.superficie || null,
      gouvernorat_population: item.gouvernorats?.population || null
    })) || [];

    return { data: transformedData, error: null };
  } catch (error) {
    console.error('Erreur récupération entreprises:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer une entreprise par ID
export const getEntrepriseById = async (id) => {
  try {
    const { data, error } = await supabase
      .from('entreprises')
      .select(`
        *,
        secteurs!secteur_id (
          id, 
          code, 
          nom, 
          description, 
          categorie
        ),
        gouvernorats!gouvernorat_id (
          id, 
          code, 
          nom, 
          region, 
          superficie, 
          population
        )
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    
    const transformedData = data ? {
      ...data,
      secteur_nom: data.secteurs?.nom || null,
      secteur_code: data.secteurs?.code || null,
      secteur_description: data.secteurs?.description || null,
      secteur_categorie: data.secteurs?.categorie || null,
      gouvernorat_nom: data.gouvernorats?.nom || null,
      gouvernorat_code: data.gouvernorats?.code || null,
      gouvernorat_region: data.gouvernorats?.region || null,
      gouvernorat_superficie: data.gouvernorats?.superficie || null,
      gouvernorat_population: data.gouvernorats?.population || null
    } : null;

    return { data: transformedData, error: null };
  } catch (error) {
    console.error('Erreur récupération entreprise:', error);
    return { data: null, error: error.message };
  }
};

// Ajouter une entreprise
export const addEntreprise = async (entrepriseData) => {
  try {
    const { data, error } = await supabase
      .from('entreprises')
      .insert([{
        nom: entrepriseData.nom,
        secteur_id: entrepriseData.secteur_id,
        gouvernorat_id: entrepriseData.gouvernorat_id,
        employes: entrepriseData.employes || null,
        ca: entrepriseData.ca || null,
        annee_creation: entrepriseData.annee_creation || null,
        description: entrepriseData.description || null,
        adresse: entrepriseData.adresse || null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select();

    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    console.error('Erreur ajout entreprise:', error);
    return { data: null, error: error.message };
  }
};

// Mettre à jour une entreprise
export const updateEntreprise = async (id, updates) => {
  try {
    const { data, error } = await supabase
      .from('entreprises')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select();

    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    console.error('Erreur mise à jour entreprise:', error);
    return { data: null, error: error.message };
  }
};

// Supprimer une entreprise
export const deleteEntreprise = async (id) => {
  try {
    const { error } = await supabase
      .from('entreprises')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Erreur suppression entreprise:', error);
    return { error: error.message };
  }
};

// Compter les entreprises
export const countEntreprises = async (filters = {}) => {
  try {
    let query = supabase
      .from('entreprises')
      .select('*', { count: 'exact', head: true });

    if (filters.secteur && filters.secteur !== 'all') {
      query = query.eq('secteur_id', filters.secteur);
    }

    if (filters.gouvernorat) {
      query = query.eq('gouvernorat_id', filters.gouvernorat);
    }

    const { count, error } = await query;
    if (error) throw error;
    return { count, error: null };
  } catch (error) {
    console.error('Erreur comptage entreprises:', error);
    return { count: 0, error: error.message };
  }
};

// ============================================
// SECTEURS
// ============================================

// Récupérer tous les secteurs
export const getSecteurs = async () => {
  try {
    const { data, error } = await supabase
      .from('secteurs')
      .select('*')
      .order('nom');

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération secteurs:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer un secteur par ID
export const getSecteurById = async (id) => {
  try {
    const { data, error } = await supabase
      .from('secteurs')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération secteur:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer un secteur par code
export const getSecteurByCode = async (code) => {
  try {
    const { data, error } = await supabase
      .from('secteurs')
      .select('*')
      .eq('code', code)
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération secteur par code:', error);
    return { data: null, error: error.message };
  }
};

// ============================================
// GOUVERNORATS
// ============================================

// Récupérer tous les gouvernorats
export const getGouvernorats = async () => {
  try {
    const { data, error } = await supabase
      .from('gouvernorats')
      .select('*')
      .order('nom');

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération gouvernorats:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer un gouvernorat par ID
export const getGouvernoratById = async (id) => {
  try {
    const { data, error } = await supabase
      .from('gouvernorats')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération gouvernorat:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer un gouvernorat par code
export const getGouvernoratByCode = async (code) => {
  try {
    const { data, error } = await supabase
      .from('gouvernorats')
      .select('*')
      .eq('code', code)
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Erreur récupération gouvernorat par code:', error);
    return { data: null, error: error.message };
  }
};

// ============================================
// STATISTIQUES
// ============================================

// Récupérer les statistiques par gouvernorat
export const getGovernoratStats = async () => {
  try {
    const { data, error } = await supabase
      .from('entreprises')
      .select(`
        gouvernorat_id,
        secteur_id,
        employes,
        ca,
        gouvernorats!gouvernorat_id (
          id, 
          code, 
          nom, 
          region
        )
      `);

    if (error) throw error;

    const stats = {};
    (data || []).forEach(ent => {
      const gov = ent.gouvernorats?.nom || 'unknown';
      if (!stats[gov]) {
        stats[gov] = { 
          total: 0, 
          secteurs: {}, 
          employes: 0, 
          ca: 0,
          gouvernorat_id: ent.gouvernorat_id,
          code: ent.gouvernorats?.code,
          region: ent.gouvernorats?.region
        };
      }
      stats[gov].total++;
      stats[gov].employes += ent.employes || 0;
      stats[gov].ca += ent.ca || 0;
      
      const secteur = ent.secteur_id || 'unknown';
      if (!stats[gov].secteurs[secteur]) {
        stats[gov].secteurs[secteur] = 0;
      }
      stats[gov].secteurs[secteur]++;
    });

    return { data: stats, error: null };
  } catch (error) {
    console.error('Erreur récupération statistiques:', error);
    return { data: null, error: error.message };
  }
};

// Récupérer les statistiques par secteur
export const getSecteurStats = async () => {
  try {
    const { data, error } = await supabase
      .from('entreprises')
      .select(`
        secteur_id,
        employes,
        ca,
        secteurs!secteur_id (
          id, 
          code, 
          nom, 
          categorie
        )
      `);

    if (error) throw error;

    const stats = {};
    (data || []).forEach(ent => {
      const secteur = ent.secteurs?.nom || 'unknown';
      if (!stats[secteur]) {
        stats[secteur] = { 
          total: 0, 
          employes: 0, 
          ca: 0,
          secteur_id: ent.secteur_id,
          code: ent.secteurs?.code,
          categorie: ent.secteurs?.categorie
        };
      }
      stats[secteur].total++;
      stats[secteur].employes += ent.employes || 0;
      stats[secteur].ca += ent.ca || 0;
    });

    return { data: stats, error: null };
  } catch (error) {
    console.error('Erreur récupération statistiques par secteur:', error);
    return { data: null, error: error.message };
  }
};

// ============================================
// EXPORT PAR DÉFAUT
// ============================================

export default {
  getEntreprises,
  getEntrepriseById,
  addEntreprise,
  updateEntreprise,
  deleteEntreprise,
  countEntreprises,
  getSecteurs,
  getSecteurById,
  getSecteurByCode,
  getGouvernorats,
  getGouvernoratById,
  getGouvernoratByCode,
  getGovernoratStats,
  getSecteurStats
};