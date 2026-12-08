// app/src/components/investisseur/ProjectEvaluation/index.jsx
import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  History,
  Loader,
  Sparkles,
  Brain,
  X
} from 'lucide-react';
import { palette } from '../../../config/theme';
import ProjectForm from './ProjectForm';
import ProjectScore from './ProjectScore';
import Recommendations from './Recommendations';
import EvaluationHistory from './EvaluationHistory';
import projectEvaluationService from '../../../services/projectEvaluationService';
import { getCurrentUser } from '../../../config/auth';

export default function ProjectEvaluation({ onBack }) {
  // ============================================================
  // ÉTATS
  // ============================================================
  const [step, setStep] = useState(1);
  const [projectData, setProjectData] = useState(null);
  const [scoreResult, setScoreResult] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(null);
  const [evaluationId, setEvaluationId] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [historyData, setHistoryData] = useState([]);
  const [error, setError] = useState(null);

  // ============================================================
  // CHARGEMENT DE L'UTILISATEUR
  // ============================================================
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { user } = await getCurrentUser();
        if (user) {
          setUserId(user.id);
          await loadHistory(user.id);
        }
      } catch (err) {
        console.warn('⚠️ Erreur chargement utilisateur:', err);
      }
    };
    fetchUser();
  }, []);

  // ============================================================
  // CHARGEMENT DE L'HISTORIQUE
  // ============================================================
  const loadHistory = async (id) => {
    try {
      const { data } = await projectEvaluationService.getEvaluations(id);
      if (data) setHistoryData(data);
    } catch (err) {
      console.warn('⚠️ Erreur chargement historique:', err);
    }
  };

  // ============================================================
  // SOUMISSION DU FORMULAIRE
  // ============================================================
  const handleFormSubmit = async (data) => {
    setLoading(true);
    setError(null);
    
    try {
      setProjectData(data);
      const result = calculateScore(data);
      setScoreResult(result);
      setStep(2);
    } catch (err) {
      console.error('❌ Erreur calcul score:', err);
      setError('Erreur lors du calcul du score. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // GÉNÉRATION DES RECOMMANDATIONS IA
  // ============================================================
  const handleGenerateRecommendations = async () => {
    if (!projectData || !scoreResult) {
      setError('Données du projet manquantes');
      return;
    }
    
    setLoading(true);
    setError(null);
    setStep(3);

    try {
      let recs = [];
      let evalId = null;

      // 1. Sauvegarder l'évaluation (si utilisateur connecté)
      if (userId) {
        const { data: evalData, error: saveError } = await projectEvaluationService.saveEvaluation(
          userId,
          projectData,
          scoreResult
        );
        
        if (saveError) {
          console.warn('⚠️ Erreur sauvegarde:', saveError);
        }
        
        if (evalData) {
          evalId = evalData.id;
          setEvaluationId(evalId);
        }
      }

      // 2. Générer les recommandations IA
      recs = await projectEvaluationService.generateRecommendations(
        projectData,
        scoreResult
      );
      
      setRecommendations(recs || []);
      
      // 3. Sauvegarder les recommandations (si on a un ID valide)
      if (evalId && !evalId.startsWith('local_')) {
        await projectEvaluationService.saveRecommendations(evalId, recs, 'groq');
      }
      
      // 4. Recharger l'historique
      if (userId) {
        await loadHistory(userId);
      }

    } catch (err) {
      console.error('❌ Erreur génération recommandations:', err);
      setError('Erreur lors de la génération des recommandations. Utilisation du mode démo.');
      
      // Fallback: recommandations de démonstration
      const demoRecs = generateDemoRecommendations(scoreResult);
      setRecommendations(demoRecs);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // NAVIGATION
  // ============================================================
  const handleBack = () => {
    if (step === 1) {
      onBack();
    } else if (step === 2) {
      setStep(1);
    } else {
      setStep(2);
    }
    setError(null);
  };

  // ============================================================
  // SÉLECTION D'UNE ÉVALUATION DANS L'HISTORIQUE
  // ============================================================
  const handleHistorySelect = (evaluation) => {
    try {
      setProjectData(evaluation.form_data);
      setScoreResult({
        total: evaluation.score_total || 0,
        level: evaluation.level || 'Moyen',
        color: getLevelColor(evaluation.level),
        icon: getLevelIcon(evaluation.level),
        details: {
          financial: { score: evaluation.score_financial || 0, maxWeight: 25 },
          market: { score: evaluation.score_market || 0, maxWeight: 20 },
          risk: { score: evaluation.score_risk || 0, maxWeight: 20 },
          impact: { score: evaluation.score_impact || 0, maxWeight: 20 },
          feasibility: { score: evaluation.score_feasibility || 0, maxWeight: 15 }
        }
      });
      
      const aiRecs = evaluation.ai_recommendations || [];
      setRecommendations(aiRecs.length > 0 ? aiRecs : (evaluation.recommendations || []));
      
      setStep(3);
      setShowHistory(false);
      setError(null);
    } catch (err) {
      console.error('❌ Erreur chargement historique:', err);
      setError('Erreur lors du chargement de l\'évaluation');
    }
  };

  // ============================================================
  // FONCTIONS UTILITAIRES
  // ============================================================
  const getLevelColor = (level) => {
    const colors = {
      'Excellent': '#34d399',
      'Bon': '#fbbf24',
      'Moyen': '#f59e0b',
      'Faible': '#f87171'
    };
    return colors[level] || '#f59e0b';
  };

  const getLevelIcon = (level) => {
    return (level === 'Excellent' || level === 'Bon') ? CheckCircle : AlertCircle;
  };

  // ============================================================
  // CALCUL DU SCORE
  // ============================================================
  function calculateScore(data) {
    const weights = {
      financial: 25,
      market: 20,
      risk: 20,
      impact: 20,
      feasibility: 15
    };

    let totalScore = 0;
    const details = {};

    Object.keys(weights).forEach(category => {
      let categoryScore = 0;
      let maxPossible = 0;
      const answers = data[category] || {};

      Object.keys(answers).forEach(questionId => {
        const value = answers[questionId];
        if (value !== undefined) {
          categoryScore += value;
          maxPossible += 25;
        }
      });

      const normalizedScore = maxPossible > 0 ? (categoryScore / maxPossible) * 100 : 0;
      const weightedScore = (normalizedScore * weights[category]) / 100;
      details[category] = {
        score: Math.round(normalizedScore),
        weightedScore: Math.round(weightedScore),
        maxWeight: weights[category]
      };
      totalScore += weightedScore;
    });

    const total = Math.round(totalScore);
    let level, color, icon;
    
    if (total >= 75) {
      level = 'Excellent';
      color = '#34d399';
      icon = CheckCircle;
    } else if (total >= 60) {
      level = 'Bon';
      color = '#fbbf24';
      icon = AlertCircle;
    } else if (total >= 45) {
      level = 'Moyen';
      color = '#f59e0b';
      icon = AlertCircle;
    } else {
      level = 'Faible';
      color = '#f87171';
      icon = AlertCircle;
    }

    return {
      total,
      level,
      color,
      icon,
      details
    };
  }

  // ============================================================
  // RECOMMANDATIONS DE DÉMONSTRATION (FALLBACK)
  // ============================================================
  function generateDemoRecommendations(scoreResult) {
    const recs = [];
    const { details } = scoreResult;

    const map = {
      financial: {
        category: 'Rentabilité financière',
        message: 'Améliorez la rentabilité de votre projet en optimisant votre business model.',
        action: 'Réaliser une étude de marché approfondie et revoir votre plan financier.'
      },
      market: {
        category: 'Potentiel de marché',
        message: 'Le potentiel de marché peut être renforcé pour maximiser l\'impact.',
        action: 'Identifier de nouveaux segments de clientèle ou explorer le marché export.'
      },
      risk: {
        category: 'Gestion des risques',
        message: 'Les risques identifiés nécessitent une attention particulière.',
        action: 'Développer un plan de gestion des risques et explorer des partenariats.'
      },
      impact: {
        category: 'Impact socio-économique',
        message: 'L\'impact local peut être amplifié pour améliorer l\'attractivité.',
        action: 'Intégrer des formations locales et privilégier les fournisseurs tunisiens.'
      },
      feasibility: {
        category: 'Faisabilité opérationnelle',
        message: 'La faisabilité opérationnelle peut être renforcée.',
        action: 'Renforcer l\'équipe projet et sécuriser les infrastructures nécessaires.'
      }
    };

    Object.entries(details).forEach(([category, value]) => {
      if (value.score < 50 && map[category]) {
        recs.push({
          ...map[category],
          priority: value.score < 30 ? 'Élevée' : 'Moyenne'
        });
      }
    });

    if (recs.length === 0) {
      recs.push({
        category: 'Point fort',
        priority: 'Bas',
        message: 'Votre projet présente des caractéristiques exceptionnelles.',
        action: 'Accélérez le lancement pour profiter des avantages concurrentiels.'
      });
    }

    return recs;
  }

  // ============================================================
  // RENDU
  // ============================================================
  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      padding: "2rem",
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      {/* Header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        maxWidth: "1200px",
        margin: "0 auto 2rem",
        paddingBottom: "1rem",
        borderBottom: `1px solid ${palette.hairline}`,
        flexWrap: "wrap",
        gap: "1rem",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button
            onClick={handleBack}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "transparent",
              border: "none",
              color: palette.muted,
              cursor: "pointer",
              fontSize: "14px",
              padding: "8px 16px",
              borderRadius: "6px",
              transition: "all 0.3s",
            }}
          >
            <ArrowLeft size={18} /> Retour
          </button>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "18px" }}>
            <span style={{ color: "#9C27B0" }}>SDE</span>
            <span style={{ color: "#F6C100", fontWeight: 400, fontSize: "12px", marginLeft: "8px" }}>
              ÉVALUATION
            </span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {userId && historyData.length > 0 && (
            <button
              onClick={() => setShowHistory(!showHistory)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 14px",
                borderRadius: "6px",
                border: `1px solid ${palette.hairline}`,
                background: showHistory ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
                color: showHistory ? palette.teal : palette.muted,
                cursor: "pointer",
                fontSize: "12px",
                fontFamily: "'IBM Plex Sans', sans-serif",
                transition: "all 0.3s",
              }}
            >
              <History size={16} />
              Historique ({historyData.length})
            </button>
          )}
          <span style={{
            background: `linear-gradient(135deg, #6A1B9A, #F6C100)`,
            color: "white",
            padding: "4px 14px",
            borderRadius: "12px",
            fontSize: "11px",
            fontWeight: 600,
          }}>
            {step}/3
          </span>
        </div>
      </div>

      {/* Message d'erreur */}
      {error && (
        <div style={{
          maxWidth: "900px",
          margin: "0 auto 1rem",
          padding: "0.75rem 1rem",
          borderRadius: "8px",
          background: 'rgba(248, 113, 113, 0.1)',
          border: `1px solid ${palette.negative}`,
          color: palette.negative,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <span>⚠️ {error}</span>
          <button
            onClick={() => setError(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: palette.negative,
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Contenu principal */}
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {showHistory ? (
          <EvaluationHistory 
            history={historyData}
            onSelect={handleHistorySelect}
            onClose={() => setShowHistory(false)}
          />
        ) : (
          <>
            {step === 1 && (
              <ProjectForm onSubmit={handleFormSubmit} loading={loading} />
            )}
            
            {step === 2 && (
              <ProjectScore 
                scoreResult={scoreResult}
                projectData={projectData}
                onContinue={handleGenerateRecommendations}
                onBack={() => setStep(1)}
                loading={loading}
              />
            )}
            
            {step === 3 && (
              <Recommendations 
                recommendations={recommendations}
                scoreResult={scoreResult}
                projectData={projectData}
                onBack={() => setStep(2)}
                loading={loading}
                evaluationId={evaluationId}
                onRegenerate={handleGenerateRecommendations}
              />
            )}
          </>
        )}
      </div>

      <style>{`
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}