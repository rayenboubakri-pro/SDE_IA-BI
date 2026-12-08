// app/src/services/profileService.js
import { supabase } from '../config/supabaseClient';

class ProfileService {
  constructor() {
    this.supabase = supabase;
    this.cachedProfiles = null;
    this.cacheTimestamp = null;
    this.CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  }

  /**
   * Récupère tous les profils depuis Supabase
   */
  async fetchProfilesFromDB() {
    try {
      const { data, error } = await this.supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      this.cachedProfiles = data;
      this.cacheTimestamp = Date.now();
      
      return data;
    } catch (error) {
      console.error('Erreur récupération profils:', error);
      return [];
    }
  }

  /**
   * Récupère un profil spécifique par ID
   */
  async getProfileById(userId) {
    try {
      const { data, error } = await this.supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erreur récupération profil:', error);
      return null;
    }
  }

  /**
   * Récupère les profils par type (client_type)
   */
  async getProfilesByType(clientType) {
    try {
      const { data, error } = await this.supabase
        .from('profiles')
        .select('*')
        .eq('client_type', clientType);

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erreur récupération profils par type:', error);
      return [];
    }
  }

  /**
   * Récupère tous les profils (avec cache)
   */
  async getAllProfiles(forceRefresh = false) {
    if (!forceRefresh && this.cachedProfiles && 
        (Date.now() - this.cacheTimestamp < this.CACHE_DURATION)) {
      return this.cachedProfiles;
    }

    return await this.fetchProfilesFromDB();
  }

  /**
   * Convertit les profils Supabase en format compatible avec l'UI
   */
  async getProfilesForChoiceScreen() {
    try {
      const dbProfiles = await this.getAllProfiles();
      
      const profiles = {};
      
      dbProfiles.forEach(profile => {
        const key = profile.id;
        const clientType = profile.client_type || 'client';
        
        let color = '#9C27B0';
        let icon = 'Users';
        if (clientType === 'entreprise') {
          color = '#22C55E';
          icon = 'Building2';
        } else if (clientType === 'investisseur') {
          color = '#F6C100';
          icon = 'Target';
        }
        
        profiles[key] = {
          key: key,
          label: profile.full_name || profile.email,
          icon: icon,
          color: color,
          colorText: '#FFFFFF',
          pitch: `${profile.full_name || profile.email} - ${clientType}`,
          subtitle: clientType || 'Profil utilisateur',
          description: `Profil ${clientType || 'utilisateur'}`,
          cta: 'Accéder au dashboard',
          isFromDB: true,
          userId: profile.id,
          email: profile.email,
          client_type: clientType,
          full_name: profile.full_name,
          role: profile.role,
          created_at: profile.created_at
        };
      });

      return profiles;
    } catch (error) {
      console.error('Erreur récupération profils pour choix:', error);
      return {};
    }
  }

  /**
   * Récupère les profils personnalisés (pour PlatformSettings)
   * Retourne les profils de la base de données
   */
  async getCustomProfiles() {
    try {
      const profiles = await this.getAllProfiles();
      // Filtrer ou formater les profils pour l'affichage
      return profiles.reduce((acc, profile) => {
        const key = profile.id;
        acc[key] = {
          key: key,
          label: profile.full_name || profile.email,
          email: profile.email,
          client_type: profile.client_type || 'client',
          full_name: profile.full_name,
          role: profile.role,
          created_at: profile.created_at,
          isCustom: true
        };
        return acc;
      }, {});
    } catch (error) {
      console.error('Erreur récupération profils personnalisés:', error);
      return {};
    }
  }

  /**
   * Récupère les profils de base
   */
  getBaseProfiles() {
    return {
      entreprise: {
        key: 'entreprise',
        label: 'Entreprise',
        icon: 'Building2',
        color: '#22C55E',
        colorText: '#0a0a0f',
        isBase: true
      },
      investisseur: {
        key: 'investisseur',
        label: 'Investisseur',
        icon: 'Target',
        color: '#F6C100',
        colorText: '#0a0a0f',
        isBase: true
      },
      client: {
        key: 'client',
        label: 'Client',
        icon: 'Users',
        color: '#9C27B0',
        colorText: '#FFFFFF',
        isBase: true
      }
    };
  }

  /**
   * Récupère les types de profils disponibles
   */
  getProfileTypes() {
    return [
      { value: 'entreprise', label: 'Entreprise', icon: 'Building2' },
      { value: 'investisseur', label: 'Investisseur', icon: 'Target' },
      { value: 'client', label: 'Client', icon: 'Users' }
    ];
  }

  /**
   * Nettoie le cache
   */
  clearCache() {
    this.cachedProfiles = null;
    this.cacheTimestamp = null;
  }

  /**
   * Exporte les profils
   */
  exportProfiles() {
    return {
      base: this.getBaseProfiles(),
      custom: this.customProfiles || {},
      exportedAt: new Date().toISOString()
    };
  }

  /**
   * Importe des profils
   */
  importProfiles(data) {
    if (data.custom) {
      this.customProfiles = { ...data.custom };
      // Sauvegarder localement si besoin
      try {
        localStorage.setItem('sde_custom_profiles', JSON.stringify(this.customProfiles));
      } catch (error) {
        console.error('Erreur import profils:', error);
      }
    }
    return this.getAllProfiles();
  }

  /**
   * Vérifie si un profil est personnalisé
   */
  isCustomProfile(key) {
    return !!this.customProfiles?.[key];
  }

  /**
   * Crée un profil personnalisé
   */
  createCustomProfile(profileData) {
    const key = profileData.key || `custom_${Date.now()}`;
    this.customProfiles = this.customProfiles || {};
    this.customProfiles[key] = {
      ...profileData,
      key,
      isCustom: true,
      createdAt: new Date().toISOString()
    };
    try {
      localStorage.setItem('sde_custom_profiles', JSON.stringify(this.customProfiles));
    } catch (error) {
      console.error('Erreur création profil:', error);
    }
    return this.customProfiles[key];
  }

  /**
   * Met à jour un profil personnalisé
   */
  updateCustomProfile(key, updates) {
    if (!this.customProfiles?.[key]) {
      throw new Error('Profil personnalisé non trouvé.');
    }
    this.customProfiles[key] = {
      ...this.customProfiles[key],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem('sde_custom_profiles', JSON.stringify(this.customProfiles));
    } catch (error) {
      console.error('Erreur mise à jour profil:', error);
    }
    return this.customProfiles[key];
  }

  /**
   * Supprime un profil personnalisé
   */
  deleteCustomProfile(key) {
    if (!this.customProfiles?.[key]) {
      throw new Error('Profil personnalisé non trouvé.');
    }
    delete this.customProfiles[key];
    try {
      localStorage.setItem('sde_custom_profiles', JSON.stringify(this.customProfiles));
    } catch (error) {
      console.error('Erreur suppression profil:', error);
    }
    return true;
  }
}

// Instance unique du service
const profileService = new ProfileService();
export default profileService;