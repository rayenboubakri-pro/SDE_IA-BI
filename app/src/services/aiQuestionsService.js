// app/src/services/aiQuestionsService.js
import { supabase } from '../config/supabaseClient';

class AIQuestionsService {
  constructor() {
    this.supabase = supabase;
    this.userType = null;
    this.initializeUserType();
  }

  /**
   * Initialise le type d'utilisateur depuis le localStorage
   */
  initializeUserType() {
    try {
      const user = localStorage.getItem('sde_user');
      if (user) {
        const parsedUser = JSON.parse(user);
        this.userType = parsedUser.client_type || 'investisseur';
      }
    } catch (error) {
      console.error('Erreur initialisation userType:', error);
    }
  }

  /**
   * Met à jour le type d'utilisateur
   */
  setUserType(userType) {
    this.userType = userType;
  }

  /**
   * Récupère le type d'utilisateur actuel
   */
  getUserType() {
    if (!this.userType) {
      this.initializeUserType();
    }
    return this.userType || 'investisseur';
  }

  /**
   * Sauvegarde une question et sa réponse dans la table ai_questions_raw
   */
  async saveQuestionAnswer(question, answer, userType = null) {
    try {
      // Si userType n'est pas fourni, utiliser celui par défaut
      const finalUserType = userType || this.getUserType();

      // Préparer les données
      const questionData = {
        user_type: finalUserType,
        question: question.trim(),
        answer: answer || null,
        date: new Date().toISOString().split('T')[0], // Format YYYY-MM-DD
      };

      // Insérer dans Supabase
      const { data, error } = await this.supabase
        .from('ai_questions_raw')
        .insert([questionData])
        .select();

      if (error) throw error;

      console.log('✅ Question/réponse sauvegardée:', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Erreur sauvegarde question/réponse:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Sauvegarde uniquement la question (sans réponse)
   */
  async saveQuestion(question, userType = null) {
    return this.saveQuestionAnswer(question, null, userType);
  }

  /**
   * Met à jour la réponse d'une question existante
   */
  async updateAnswer(questionId, answer) {
    try {
      const { data, error } = await this.supabase
        .from('ai_questions_raw')
        .update({ 
          answer: answer,
          updated_at: new Date().toISOString()
        })
        .eq('id', questionId)
        .select();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error('Erreur mise à jour réponse:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Récupère toutes les questions (avec pagination)
   */
  async getAllQuestions(options = {}) {
    const { limit = 50, offset = 0, userType = null, date = null } = options;

    try {
      let query = this.supabase
        .from('ai_questions_raw')
        .select('*')
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (userType) {
        query = query.eq('user_type', userType);
      }

      if (date) {
        query = query.eq('date', date);
      }

      const { data, error } = await query;

      if (error) throw error;

      return { success: true, data, count: data.length };
    } catch (error) {
      console.error('Erreur récupération questions:', error);
      return { success: false, error: error.message, data: [] };
    }
  }

  /**
   * Récupère les questions d'un utilisateur spécifique
   */
  async getQuestionsByUserType(userType) {
    return this.getAllQuestions({ userType });
  }

  /**
   * Récupère les statistiques
   */
  async getStatistics() {
    try {
      const { data, error } = await this.supabase
        .from('ai_questions_raw')
        .select('user_type, date');

      if (error) throw error;

      // Calculer les statistiques
      const total = data.length;
      const byUserType = {};
      const byDate = {};

      data.forEach(item => {
        byUserType[item.user_type] = (byUserType[item.user_type] || 0) + 1;
        byDate[item.date] = (byDate[item.date] || 0) + 1;
      });

      return {
        success: true,
        statistics: {
          total,
          byUserType,
          byDate,
        }
      };
    } catch (error) {
      console.error('Erreur statistiques:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Supprime une question par son ID
   */
  async deleteQuestion(id) {
    try {
      const { error } = await this.supabase
        .from('ai_questions_raw')
        .delete()
        .eq('id', id);

      if (error) throw error;

      return { success: true };
    } catch (error) {
      console.error('Erreur suppression:', error);
      return { success: false, error: error.message };
    }
  }
}

// Instance unique
const aiQuestionsService = new AIQuestionsService();
export default aiQuestionsService;