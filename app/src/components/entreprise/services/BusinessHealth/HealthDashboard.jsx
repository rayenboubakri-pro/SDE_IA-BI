// app/src/components/entreprise/services/BusinessHealth/HealthDashboard.jsx
import { useState, useEffect } from 'react';
import {
  Activity,
  RefreshCw,
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Target,
  Lightbulb,
  BarChart3,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { palette } from '../../../../config/theme';
import HealthForm from './HealthForm';
import HealthScore from './HealthScore';
import RecommendationsList from './RecommendationsList';
import healthService from '../../../../services/entreprise/healthService';

export default function HealthDashboard({ profileId, onBack }) {
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [indicators, setIndicators] = useState([]);
  const [scores, setScores] = useState(null);
  const [history, setHistory] = useState([]);
  const [trends, setTrends] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [error, setError] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Charger toutes les données
  const loadAllData = async () => {
    if (!profileId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('🔄 Chargement des données pour profileId:', profileId);

      // 1. Charger les indicateurs
      const indicatorsRes = await healthService.getHealthIndicators(profileId);
      if (indicatorsRes.error) {
        console.error('Erreur indicateurs:', indicatorsRes.error);
        setError('Erreur chargement indicateurs: ' + indicatorsRes.error);
      } else {
        setIndicators(indicatorsRes.data || []);
        console.log('📊 Indicateurs chargés:', indicatorsRes.data?.length || 0);
      }

      // 2. Charger les scores
      const scoresRes = await healthService.getLatestHealthScore(profileId);
      if (scoresRes.error) {
        console.error('Erreur scores:', scoresRes.error);
      } else {
        setScores(scoresRes.data);
        console.log('📈 Scores chargés:', scoresRes.data);
      }

      // 3. Charger l'historique
      const historyRes = await healthService.getHealthHistory(profileId);
      if (!historyRes.error) {
        setHistory(historyRes.data || []);
      }

      // 4. Charger les tendances
      const trendsRes = await healthService.getHealthTrends(profileId);
      if (!trendsRes.error) {
        setTrends(trendsRes.data);
      }

      // 5. Charger les recommandations
      const recsRes = await healthService.getHealthRecommendations(profileId);
      if (!recsRes.error) {
        setRecommendations(recsRes.data || []);
      }

      setHasLoaded(true);
    } catch (err) {
      console.error('❌ Erreur chargement:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Chargement initial
  useEffect(() => {
    loadAllData();
  }, [profileId]);

  // Sauvegarder un indicateur
  const saveIndicator = async (indicatorData) => {
    const result = await healthService.upsertHealthIndicator({
      profile_id: profileId,
      ...indicatorData
    });
    if (!result.error) {
      await loadAllData();
      await recalculateScores();
    }
    return result;
  };

  // Recalculer les scores
  const recalculateScores = async () => {
    setLoading(true);
    try {
      console.log('🔄 Recalcul des scores...');
      const result = await healthService.calculateHealthScore(profileId);
      if (result.error) {
        console.error('Erreur recalcul:', result.error);
        setError('Erreur recalcul: ' + result.error);
      } else {
        console.log('✅ Scores recalculés:', result.data);
        setScores(result.data);
        // Recharger les tendances après recalcul
        const trendsRes = await healthService.getHealthTrends(profileId);
        if (!trendsRes.error) {
          setTrends(trendsRes.data);
        }
      }
    } catch (err) {
      console.error('❌ Erreur recalcul:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Générer des recommandations
  const generateRecommendations = async () => {
    setGenerating(true);
    try {
      const result = await healthService.generateHealthRecommendations(profileId);
      if (!result.error) {
        const recsRes = await healthService.getHealthRecommendations(profileId);
        if (!recsRes.error) {
          setRecommendations(recsRes.data || []);
        }
      }
    } catch (err) {
      console.error('Erreur génération recommandations:', err);
    } finally {
      setGenerating(false);
    }
  };

  // Vérifier si des indicateurs existent
  const hasIndicators = indicators && indicators.length > 0;

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* En-tête */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={onBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '13px',
              padding: '8px 12px',
              borderRadius: '6px',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = palette.paper;
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = palette.muted;
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <ArrowLeft size={18} /> Retour
          </button>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #34d399, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Activity size={20} color="white" />
          </div>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: palette.paper, margin: 0 }}>
              Santé de l'Entreprise
            </h2>
            <p style={{ color: palette.muted, fontSize: '12px', margin: '2px 0 0 0' }}>
              {hasIndicators ? `${indicators.length} indicateurs suivis` : 'Aucun indicateur enregistré'}
              {scores && scores.score_total > 0 && ` • Score: ${scores.score_total}/100`}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={loadAllData}
            style={{
              padding: '8px 12px',
              borderRadius: '6px',
              border: `1px solid ${palette.hairline}`,
              background: 'transparent',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#6A1B9A';
              e.currentTarget.style.color = '#6A1B9A';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.color = palette.muted;
            }}
          >
            <RefreshCw size={14} className={loading ? 'spin' : ''} /> 
            {loading ? 'Chargement...' : 'Rafraîchir'}
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: 'none',
              background: showForm ? palette.hairline : 'linear-gradient(135deg, #34d399, #059669)',
              color: showForm ? palette.muted : 'white',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.3s'
            }}
          >
            {showForm ? '✕ Fermer' : '+ Ajouter un indicateur'}
          </button>
        </div>
      </div>

      {/* Message d'erreur */}
      {error && (
        <div style={{
          padding: '1rem',
          marginBottom: '1rem',
          borderRadius: '8px',
          background: 'rgba(248, 113, 113, 0.05)',
          border: `1px solid rgba(248, 113, 113, 0.2)`,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          color: '#f87171'
        }}>
          <AlertCircle size={18} />
          <div>
            <div style={{ fontWeight: 500 }}>Erreur</div>
            <div style={{ fontSize: '12px' }}>{error}</div>
          </div>
        </div>
      )}

      {/* Formulaire */}
      {showForm && (
        <div style={{ marginBottom: '1.5rem' }}>
          <HealthForm
            profileId={profileId}
            onSave={saveIndicator}
            onCancel={() => setShowForm(false)}
            existingIndicators={indicators}
          />
        </div>
      )}

      {/* Message si pas d'indicateurs */}
      {!loading && !hasIndicators && (
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          color: palette.muted,
          border: `1px dashed ${palette.hairline}`,
          borderRadius: '8px',
          marginBottom: '1.5rem'
        }}>
          <Activity size={32} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
          <p>Aucun indicateur de santé enregistré.</p>
          <p style={{ fontSize: '12px' }}>Ajoutez des indicateurs pour calculer vos scores de santé.</p>
        </div>
      )}

      {/* Scores */}
      {!loading && hasIndicators && (
        <HealthScore
          scores={scores}
          onRecalculate={recalculateScores}
          loading={loading}
        />
      )}

      {/* Tendances */}
      {trends && !loading && (
        <div style={{
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          borderRadius: '8px',
          background: palette.inkElevated,
          border: `1px solid ${palette.hairline}`
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={16} color={palette.teal} />
            <span style={{ color: palette.paper, fontSize: '13px', fontWeight: 500 }}>
              Analyse des tendances
            </span>
          </div>
          <p style={{ color: palette.muted, fontSize: '13px', marginTop: '4px' }}>
            {trends.summary || 'Pas assez de données pour analyser les tendances'}
          </p>
        </div>
      )}

      {/* Recommandations */}
      {hasIndicators && (
        <RecommendationsList
          recommendations={recommendations}
          onGenerate={generateRecommendations}
          generating={generating}
          loading={loading}
        />
      )}

      {/* Debug info (à retirer en production) */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{
          marginTop: '1rem',
          padding: '0.75rem',
          borderRadius: '4px',
          background: 'rgba(255,255,255,0.02)',
          border: `1px solid ${palette.hairline}`,
          fontSize: '10px',
          color: palette.muted,
          fontFamily: "'IBM Plex Mono', monospace"
        }}>
          <div>Profile ID: {profileId}</div>
          <div>Indicateurs: {indicators.length}</div>
          <div>Scores: {scores ? JSON.stringify(scores) : 'null'}</div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin { animation: spin 0.8s linear infinite; }
      `}</style>
    </div>
  );
}