// app/src/services/projectEvaluationService.js
import { supabase } from '../config/supabaseClient';
import groqService from '../services/groqService';

class ProjectEvaluationService {
  constructor() {
    this.currentUser = null;
  }

  // ============================================================
  // VÉRIFIER QUE LES TABLES EXISTENT
  // ============================================================
  async ensureTables() {
    try {
      // Vérifier project_evaluations
      const { error: evalError } = await supabase
        .from('project_evaluations')
        .select('id')
        .limit(1);

      if (evalError && evalError.code === '42P01') {
        console.warn('⚠️ Table project_evaluations inexistante');
        return false;
      }

      // Vérifier ai_recommendations
      const { error: recError } = await supabase
        .from('ai_recommendations')
        .select('id')
        .limit(1);

      if (recError && recError.code === '42P01') {
        console.warn('⚠️ Table ai_recommendations inexistante');
        return false;
      }

      return true;
    } catch (error) {
      console.error('❌ Erreur vérification tables:', error);
      return false;
    }
  }

  // ============================================================
  // SAUVEGARDER UNE ÉVALUATION
  // ============================================================
  async saveEvaluation(userId, formData, scoreResult) {
    try {
      // Vérifier que l'utilisateur est connecté
      if (!userId) {
        console.warn('⚠️ Aucun utilisateur connecté, sauvegarde en mode local');
        return { data: { id: 'local_' + Date.now() }, error: null };
      }

      // Vérifier que les tables existent
      const tablesExist = await this.ensureTables();
      if (!tablesExist) {
        console.warn('⚠️ Tables inexistantes, sauvegarde en mode local');
        return { data: { id: 'local_' + Date.now() }, error: null };
      }

      const evaluationData = {
        user_id: userId,
        project_name: formData.projectName || 'Projet sans nom',
        sector: formData.sector || 'Non spécifié',
        project_type: formData.projectType || 'Non spécifié',
        description: formData.description || '',
        region: formData.region || 'Non spécifiée',
        
        score_financial: scoreResult.details?.financial?.score || 0,
        score_market: scoreResult.details?.market?.score || 0,
        score_risk: scoreResult.details?.risk?.score || 0,
        score_impact: scoreResult.details?.impact?.score || 0,
        score_feasibility: scoreResult.details?.feasibility?.score || 0,
        score_total: scoreResult.total || 0,
        
        level: scoreResult.level || 'Moyen',
        form_data: formData,
        status: 'completed',
        evaluated_at: new Date().toISOString()
      };

      console.log('📝 Sauvegarde évaluation:', evaluationData);

      const { data, error } = await supabase
        .from('project_evaluations')
        .insert(evaluationData)
        .select()
        .single();

      if (error) {
        console.error('❌ Erreur Supabase:', error);
        return { data: { id: 'local_' + Date.now() }, error: error.message };
      }

      return { data, error: null };

    } catch (error) {
      console.error('❌ Erreur sauvegarde évaluation:', error);
      return { data: { id: 'local_' + Date.now() }, error: error.message };
    }
  }

  // ============================================================
  // GÉNÉRER DES RECOMMANDATIONS AVEC GROQ
  // ============================================================
  async generateRecommendations(formData, scoreResult) {
    try {
      const prompt = this.buildRecommendationPrompt(formData, scoreResult);
      
      const result = await groqService.ask(prompt, {
        sector: formData.sector,
        region: formData.region
      });

      if (result.error) {
        console.error('❌ Erreur Groq:', result.response);
        return this.generateFallbackRecommendations(formData, scoreResult);
      }

      const recommendations = this.parseGroqResponse(result.response, formData, scoreResult);
      return recommendations;

    } catch (error) {
      console.error('❌ Erreur génération recommandations:', error);
      return this.generateFallbackRecommendations(formData, scoreResult);
    }
  }

  // ============================================================
  // CONSTRUIRE LE PROMPT POUR GROQ
  // ============================================================
  buildRecommendationPrompt(formData, scoreResult) {
    const { projectName, sector, projectType, description, region } = formData;
    const { total, level, details } = scoreResult;

    const categoryScores = Object.entries(details).map(([key, value]) => {
      const labels = {
        financial: 'Rentabilité financière',
        market: 'Potentiel de marché',
        risk: 'Analyse des risques',
        impact: 'Impact socio-économique',
        feasibility: 'Faisabilité opérationnelle'
      };
      return `${labels[key]}: ${value.score}% (poids: ${value.maxWeight}%)`;
    }).join('\n');

    return `
Tu es un expert en conseil stratégique et en évaluation de projets d'investissement en Tunisie.

📋 **PROJET ÉVALUÉ**
- Nom: ${projectName}
- Secteur: ${sector}
- Type: ${projectType}
- Région: ${region}
- Description: ${description || 'Non renseignée'}

📊 **SCORES OBTENUS**
- Score total: ${total}/100
- Niveau: ${level}
${categoryScores}

🎯 **OBJECTIF**
Génère 3 à 5 recommandations personnalisées pour améliorer ce projet.
Chaque recommandation doit contenir:
- Une catégorie (ex: "Rentabilité", "Marché", "Risques", "Impact", "Faisabilité")
- Un niveau de priorité (Élevée, Moyenne, Faible)
- Un message clair expliquant le point d'amélioration
- Une action concrète à mettre en œuvre

📝 **FORMAT DE RÉPONSE**
Retourne UNIQUEMENT un tableau JSON structuré comme suit:
[
  {
    "category": "Rentabilité",
    "priority": "Élevée",
    "message": "Message d'alerte ou de recommandation",
    "action": "Action concrète à réaliser"
  }
]
`;
  }

  // ============================================================
  // ANALYSER LA RÉPONSE DE GROQ
  // ============================================================
  parseGroqResponse(groqResponse, formData, scoreResult) {
    try {
      const jsonMatch = groqResponse.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const recommendations = JSON.parse(jsonMatch[0]);
        if (Array.isArray(recommendations) && recommendations.length > 0) {
          return recommendations;
        }
      }
      return this.generateFallbackRecommendations(formData, scoreResult);
    } catch (error) {
      console.error('❌ Erreur parsing JSON:', error);
      return this.generateFallbackRecommendations(formData, scoreResult);
    }
  }

  // ============================================================
  // RECOMMANDATIONS FALLBACK
  // ============================================================
  generateFallbackRecommendations(formData, scoreResult) {
    const { details } = scoreResult;
    const recommendations = [];

    Object.entries(details).forEach(([category, value]) => {
      if (value.score < 50) {
        const map = {
          financial: {
            category: 'Rentabilité financière',
            message: 'Améliorez la rentabilité de votre projet en optimisant votre business model.',
            action: 'Réaliser une étude de marché approfondie et revoir votre plan financier.'
          },
          market: {
            category: 'Potentiel de marché',
            message: 'Le potentiel de marché est insuffisant.',
            action: 'Identifier de nouveaux segments de clientèle ou explorer le marché export.'
          },
          risk: {
            category: 'Gestion des risques',
            message: 'Les risques identifiés sont importants.',
            action: 'Développer un plan de gestion des risques.'
          },
          impact: {
            category: 'Impact socio-économique',
            message: 'L\'impact local peut être renforcé.',
            action: 'Intégrer des formations locales et privilégier les fournisseurs tunisiens.'
          },
          feasibility: {
            category: 'Faisabilité opérationnelle',
            message: 'La faisabilité opérationnelle nécessite des améliorations.',
            action: 'Renforcer l\'équipe projet et sécuriser les infrastructures.'
          }
        };

        const rec = map[category];
        if (rec) {
          recommendations.push({
            category: rec.category,
            priority: value.score < 30 ? 'Élevée' : 'Moyenne',
            message: rec.message,
            action: rec.action
          });
        }
      }
    });

    if (recommendations.length === 0) {
      recommendations.push({
        category: 'Point fort',
        priority: 'Bas',
        message: 'Votre projet présente des caractéristiques exceptionnelles.',
        action: 'Accélérez le lancement.'
      });
    }

    return recommendations;
  }

  // ============================================================
  // SAUVEGARDER LES RECOMMANDATIONS (CORRIGÉ)
  // ============================================================
  async saveRecommendations(evaluationId, recommendations, model = 'groq') {
    try {
      if (!evaluationId || evaluationId.startsWith('local_')) {
        console.log('ℹ️ Évaluation locale, pas de sauvegarde en base');
        return { data: recommendations, error: null };
      }

      if (!recommendations || recommendations.length === 0) {
        console.warn('⚠️ Aucune recommandation à sauvegarder');
        return { data: [], error: null };
      }

      // Vérifier que les tables existent
      const tablesExist = await this.ensureTables();
      if (!tablesExist) {
        console.warn('⚠️ Tables inexistantes, sauvegarde en mode local');
        return { data: recommendations, error: null };
      }

      const recommendationData = recommendations.map(rec => ({
        evaluation_id: evaluationId,
        category: rec.category || 'Général',
        priority: rec.priority || 'Moyenne',
        message: rec.message || 'Recommandation personnalisée',
        action: rec.action || 'Action recommandée',
        ai_model: model || 'groq',
        confidence: 85,
        generated_at: new Date().toISOString()
      }));

      console.log('📝 Sauvegarde recommandations:', recommendationData);

      const { data, error } = await supabase
        .from('ai_recommendations')
        .insert(recommendationData)
        .select();

      if (error) {
        console.error('❌ Erreur Supabase:', error);
        return { data: null, error: error.message };
      }

      // Mettre à jour l'évaluation
      const { error: updateError } = await supabase
        .from('project_evaluations')
        .update({ 
          recommendations_generated: true,
          recommendations: recommendations,
          updated_at: new Date().toISOString()
        })
        .eq('id', evaluationId);

      if (updateError) {
        console.warn('⚠️ Erreur mise à jour évaluation:', updateError);
      }

      return { data, error: null };

    } catch (error) {
      console.error('❌ Erreur sauvegarde recommandations:', error);
      return { data: null, error: error.message };
    }
  }

  // ============================================================
  // RÉCUPÉRER L'HISTORIQUE
  // ============================================================
  async getEvaluations(userId, limit = 10) {
    try {
      if (!userId) {
        return { data: [], error: null };
      }

      const { data, error } = await supabase
        .from('project_evaluations')
        .select('*, ai_recommendations(*)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return { data: data || [], error: null };

    } catch (error) {
      console.error('❌ Erreur récupération évaluations:', error);
      return { data: [], error: error.message };
    }
  }

  // ============================================================
  // RÉCUPÉRER UNE ÉVALUATION SPÉCIFIQUE
  // ============================================================
  async getEvaluation(evaluationId) {
    try {
      const { data, error } = await supabase
        .from('project_evaluations')
        .select('*, ai_recommendations(*)')
        .eq('id', evaluationId)
        .single();

      if (error) throw error;
      return { data, error: null };

    } catch (error) {
      console.error('❌ Erreur récupération évaluation:', error);
      return { data: null, error: error.message };
    }
  }

  // ============================================================
  // SUPPRIMER UNE ÉVALUATION
  // ============================================================
  async deleteEvaluation(evaluationId) {
    try {
      const { error } = await supabase
        .from('project_evaluations')
        .delete()
        .eq('id', evaluationId);

      if (error) throw error;
      return { error: null };

    } catch (error) {
      console.error('❌ Erreur suppression évaluation:', error);
      return { error: error.message };
    }
  }
}

export default new ProjectEvaluationService();