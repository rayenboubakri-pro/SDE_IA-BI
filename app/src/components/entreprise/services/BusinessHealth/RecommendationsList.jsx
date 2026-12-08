// app/src/components/entreprise/services/BusinessHealth/RecommendationsList.jsx
import { useState } from 'react';
import {
  Lightbulb,
  Sparkles,
  RefreshCw,
  CheckCircle,
  Clock,
  TrendingUp,
  Target,
  AlertCircle
} from 'lucide-react';
import { palette } from '../../../../config/theme';

export default function RecommendationsList({ 
  recommendations, 
  onGenerate, 
  generating,
  loading 
}) {
  const [expanded, setExpanded] = useState(null);

  const getPriorityColor = (priority) => {
    switch(priority?.toLowerCase()) {
      case 'haute': return palette.negative;
      case 'moyenne': return '#f59e0b';
      case 'basse': return palette.positive;
      default: return palette.muted;
    }
  };

  const getPriorityLabel = (priority) => {
    switch(priority?.toLowerCase()) {
      case 'haute': return '🔴 Haute';
      case 'moyenne': return '🟡 Moyenne';
      case 'basse': return '🟢 Basse';
      default: return '⚪ Non définie';
    }
  };

  const getPillarIcon = (pillar) => {
    switch(pillar?.toLowerCase()) {
      case 'financier': return '💰';
      case 'compétitivité': return '🏆';
      case 'innovation': return '💡';
      case 'notoriété': return '📣';
      default: return '📋';
    }
  };

  return (
    <div>
      {/* En-tête */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Lightbulb size={20} color="white" />
          </div>
          <div>
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '18px',
              color: palette.paper
            }}>
              Recommandations IA
            </span>
            <div style={{
              fontSize: '10px',
              color: palette.muted,
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <Sparkles size={12} color="#8b5cf6" />
              Générées par IA
            </div>
          </div>
        </div>

        <button
          onClick={onGenerate}
          disabled={generating || loading}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            borderRadius: '6px',
            border: 'none',
            background: generating || loading ? palette.hairline : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            color: generating || loading ? palette.muted : 'white',
            cursor: generating || loading ? 'default' : 'pointer',
            fontSize: '12px',
            fontWeight: 500,
            fontFamily: "'IBM Plex Sans', sans-serif",
            transition: 'all 0.3s',
            opacity: generating || loading ? 0.5 : 1
          }}
        >
          {generating ? (
            <>
              <RefreshCw size={14} className="spin" /> Génération en cours...
            </>
          ) : (
            <>
              <Sparkles size={14} /> Générer des recommandations
            </>
          )}
        </button>
      </div>

      {/* Liste */}
      {loading ? (
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          color: palette.muted
        }}>
          <RefreshCw size={24} className="spin" />
          <p style={{ marginTop: '0.5rem' }}>Chargement des recommandations...</p>
        </div>
      ) : recommendations.length === 0 ? (
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          color: palette.muted,
          border: `1px dashed ${palette.hairline}`,
          borderRadius: '8px'
        }}>
          <Lightbulb size={32} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
          <p>Aucune recommandation disponible.</p>
          <p style={{ fontSize: '12px' }}>Cliquez sur "Générer des recommandations" pour en créer.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              style={{
                padding: '1rem 1.25rem',
                borderRadius: '8px',
                background: palette.inkElevated,
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = getPriorityColor(rec.priorite);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
              }}
              onClick={() => setExpanded(expanded === rec.id ? null : rec.id)}
            >
              <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  background: `${getPriorityColor(rec.priorite)}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '16px'
                }}>
                  {getPillarIcon(rec.pilier)}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap'
                  }}>
                    <span style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: palette.paper
                    }}>
                      {rec.recommandation}
                    </span>
                    <span style={{
                      fontSize: '9px',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      background: `${getPriorityColor(rec.priorite)}15`,
                      color: getPriorityColor(rec.priorite)
                    }}>
                      {getPriorityLabel(rec.priorite)}
                    </span>
                  </div>
                  
                  {expanded === rec.id && (
                    <div style={{ marginTop: '0.5rem' }}>
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '0.5rem',
                        padding: '0.5rem 0',
                        borderTop: `1px solid ${palette.hairline}`,
                        marginTop: '0.5rem'
                      }}>
                        <div>
                          <span style={{ color: palette.muted, fontSize: '10px' }}>Pilier</span>
                          <div style={{ color: palette.paper, fontSize: '12px' }}>
                            {rec.pilier || 'Général'}
                          </div>
                        </div>
                        <div>
                          <span style={{ color: palette.muted, fontSize: '10px' }}>Impact</span>
                          <div style={{ color: palette.paper, fontSize: '12px' }}>
                            {rec.impact || 'Amélioration attendue'}
                          </div>
                        </div>
                        <div>
                          <span style={{ color: palette.muted, fontSize: '10px' }}>Délai</span>
                          <div style={{ color: palette.paper, fontSize: '12px' }}>
                            {rec.delai || '3 mois'}
                          </div>
                        </div>
                        <div>
                          <span style={{ color: palette.muted, fontSize: '10px' }}>Statut</span>
                          <div style={{ color: palette.paper, fontSize: '12px' }}>
                            {rec.read_at ? '✅ Lu' : '📌 Non lu'}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ fontSize: '11px', color: palette.muted, flexShrink: 0 }}>
                  <Clock size={14} />
                </div>
              </div>
            </div>
          ))}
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