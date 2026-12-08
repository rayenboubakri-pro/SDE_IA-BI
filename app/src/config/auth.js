// app/src/config/auth.js
import { supabase } from './supabaseClient';

// ============================================================
// AUTHENTIFICATION - VERSION CORRIGÉE
// ============================================================

// Inscription
export async function signUp(email, password, fullName, clientType) {
  try {
    // Vérifier les valeurs autorisées pour client_type
    const allowedTypes = ['entreprise', 'investisseur', 'client'];
    const validClientType = allowedTypes.includes(clientType) ? clientType : 'client';

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          client_type: validClientType,
          role: 'Client'
        }
      }
    });

    if (authError) {
      if (authError.message.includes('User already registered')) {
        return { user: null, error: 'Cet email est déjà utilisé. Veuillez vous connecter.' };
      }
      return { user: null, error: authError.message };
    }

    if (!authData.user) {
      return { user: null, error: 'Erreur lors de la création du compte.' };
    }

    // Attendre que le trigger SQL crée le profil
    let retries = 5;
    let profile = null;
    
    while (retries > 0 && !profile) {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const { data, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (!profileError && data) {
        profile = data;
        break;
      }
      retries--;
    }

    return { user: authData.user, profile: profile, error: null };
  } catch (error) {
    console.error('Erreur d\'inscription:', error);
    return { user: null, error: error.message };
  }
}

// Connexion
export async function signIn(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      if (error.message.includes('Invalid login credentials')) {
        return { user: null, error: 'Email ou mot de passe incorrect.' };
      }
      return { user: null, error: error.message };
    }

    return { user: data.user, error: null };
  } catch (error) {
    console.error('Erreur de connexion:', error);
    return { user: null, error: error.message };
  }
}

// Déconnexion
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Erreur de déconnexion:', error);
    return { error: error.message };
  }
}

// Récupérer le profil utilisateur - CORRIGÉ
export async function getProfile(userId) {
  try {
    if (!userId) {
      return { profile: null, error: 'ID utilisateur manquant' };
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      // Si le profil n'existe pas, on le crée
      if (error.code === 'PGRST116') {
        // Récupérer les infos de l'utilisateur
        const { data: userData } = await supabase.auth.getUser();
        const email = userData?.user?.email || '';
        const fullName = userData?.user?.user_metadata?.full_name || 'Utilisateur';
        const clientType = userData?.user?.user_metadata?.client_type || 'client';
        
        // Créer le profil avec les bonnes valeurs
        const { data: newProfile, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: userId,
            email: email,
            full_name: fullName,
            client_type: clientType,
            role: 'Client'
          })
          .select()
          .single();

        if (insertError) {
          console.error('Erreur création profil:', insertError);
          return { profile: null, error: insertError.message };
        }

        return { profile: newProfile, error: null };
      }
      
      console.error('Erreur récupération profil:', error);
      return { profile: null, error: error.message };
    }

    return { profile: data, error: null };
  } catch (error) {
    console.error('Erreur de récupération du profil:', error);
    return { profile: null, error: error.message };
  }
}

// Récupérer l'utilisateur actuel
export async function getCurrentUser() {
  try {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) {
      return { user: null, error: sessionError.message };
    }

    if (!sessionData?.session) {
      return { user: null, error: null };
    }

    const { data: userData, error: userError } = await supabase.auth.getUser();
    
    if (userError) {
      return { user: null, error: userError.message };
    }

    return { user: userData.user, error: null };
  } catch (error) {
    console.warn('Erreur récupération utilisateur:', error.message);
    return { user: null, error: error.message };
  }
}

// Mettre à jour le profil
export async function updateProfile(userId, updates) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return { profile: data, error: null };
  } catch (error) {
    console.error('Erreur de mise à jour du profil:', error);
    return { profile: null, error: error.message };
  }
}

// Vérifier si l'utilisateur est connecté
export async function isAuthenticated() {
  const { user, error } = await getCurrentUser();
  return !!user && !error;
}