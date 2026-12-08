// app/src/components/investisseur/ProjectEvaluation/ProjectScore.jsx
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Shield, 
  Users, 
  Clock,
  Award,
  Star,
  ArrowRight,
  Brain,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Loader
} from 'lucide-react';
import { palette } from '../../../config/theme';

const CATEGORY_ICONS = {
  financial: TrendingUp,
  market: BarChart3,
  risk: Shield,
  impact: Users,
  feasibility: Clock
};

const CATEGORY_LABELS = {
  financial: 'Rentabilité financière',
  market: 'Potentiel de marché',
  risk: 'Analyse des risques',
  impact: 'Impact socio-économique',
  feasibility: 'Faisabilité opérationnelle'
};

const CATEGORY_DESCRIPTIONS = {
  financial: 'ROI, délai de récupération, marge bénéficiaire',
  market: 'Taille du marché, croissance, concurrence',
  risk: 'Réglementaire, technologique, approvisionnement',
  impact: 'Emplois, valeur ajoutée locale, exportations',
  feasibility: 'Équipe, infrastructures, délai de mise en œuvre'
};

export default function ProjectScore({ scoreResult, projectData, onContinue, onBack, loading }) {
  if (!scoreResult) return null;

  const { total, level, color, icon: LevelIcon, details } = scoreResult;

  const benchmarks = {
    excellent: { min: 75, label: 'Excellent', color: '#34d399', emoji: '🏆' },
    good: { min: 60, label: 'Bon', color: '#fbbf24', emoji: '⭐' },
    average: { min: 45, label: 'Moyen', color: '#f59e0b', emoji: '📊' },
    poor: { min: 0, label: 'Faible', color: '#f87171', emoji: '⚠️' }
  };

  const getBenchmark = (score) => {
    if (score >= 75) return benchmarks.excellent;
    if (score >= 60) return benchmarks.good;
    if (score >= 45) return benchmarks.average;
    return benchmarks.poor;
  };

  const benchmark = getBenchmark(total);

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      {/* En-tête */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        marginBottom: '2rem',
      }}>
        {/* Cercle du score */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: palette.inkElevated,
          border: `1px solid ${palette.hairline}`,
          borderRadius: "12px",
          padding: "2rem",
        }}>
          <div style={{
            position: 'relative',
            width: '180px',
            height: '180px',
          }}>
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle
                cx="90"
                cy="90"
                r="80"
                fill="none"
                stroke={palette.hairline}
                strokeWidth="12"
              />
              <circle
                cx="90"
                cy="90"
                r="80"
                fill="none"
                stroke={color}
                strokeWidth="12"
                strokeDasharray={`${(total / 100) * 502.65} 502.65`}
                strokeDashoffset="0"
                strokeLinecap="round"
                transform="rotate(-90 90 90)"
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: "48px",
                fontWeight: 700,
                color: color,
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {total}
              </div>
              <div style={{
                fontSize: "12px",
                color: palette.muted,
              }}>
                / 100
              </div>
            </div>
          </div>
          <div style={{
            marginTop: "1rem",
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: "6px 16px",
            borderRadius: "20px",
            background: `${color}20`,
            border: `1px solid ${color}40`,
          }}>
            <LevelIcon size={16} color={color} />
            <span style={{ color, fontWeight: 500 }}>{level}</span>
          </div>
          {benchmark && (
            <div style={{
              marginTop: "8px",
              fontSize: "11px",
              color: palette.muted,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <span>{benchmark.emoji}</span>
              <span>Benchmark: {benchmark.label}</span>
            </div>
          )}
        </div>

        {/* Résumé */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '1rem',
          background: palette.inkElevated,
          border: `1px solid ${palette.hairline}`,
          borderRadius: "12px",
          padding: "2rem",
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '4px',
          }}>
            <Award size={20} color={color} />
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "18px",
              color: palette.paper,
              margin: 0,
            }}>
              Synthèse du projet
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: palette.muted, fontSize: "13px" }}>Projet</span>
              <span style={{ color: palette.paper, fontWeight: 500, fontSize: "13px" }}>
                {projectData.projectName || 'Non renseigné'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: palette.muted, fontSize: "13px" }}>Secteur</span>
              <span style={{ color: palette.paper, fontWeight: 500, fontSize: "13px" }}>
                {projectData.sector || 'Non renseigné'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: palette.muted, fontSize: "13px" }}>Type</span>
              <span style={{ color: palette.paper, fontWeight: 500, fontSize: "13px" }}>
                {projectData.projectType || 'Non renseigné'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: palette.muted, fontSize: "13px" }}>Région</span>
              <span style={{ color: palette.paper, fontWeight: 500, fontSize: "13px" }}>
                {projectData.region || 'Non renseigné'}
              </span>
            </div>
          </div>
          <div style={{
            marginTop: "0.5rem",
            padding: "10px 14px",
            borderRadius: "6px",
            background: `${benchmark.color}10`,
            border: `1px solid ${benchmark.color}30`,
          }}>
            <p style={{ 
              color: benchmark.color,
              fontSize: "12px",
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <Star size={16} />
              <span>
                <strong>Benchmark:</strong> Projet {benchmark.label}
                {total >= 75 && " ✨ Excellent !"}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Détail par catégorie */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "12px",
        padding: "1.5rem",
        marginBottom: "2rem",
      }}>
        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "16px",
          color: palette.paper,
          margin: "0 0 1.25rem 0",
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <BarChart3 size={18} color={palette.teal} />
          Détail par critère
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {Object.entries(details).map(([key, value]) => {
            const Icon = CATEGORY_ICONS[key];
            const label = CATEGORY_LABELS[key];
            const description = CATEGORY_DESCRIPTIONS[key];
            const barColor = value.score >= 70 ? '#34d399' : value.score >= 50 ? '#fbbf24' : '#f87171';
            
            return (
              <div key={key}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '4px',
                  flexWrap: 'wrap',
                  gap: '4px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon size={16} color={barColor} />
                    <span style={{ color: palette.paper, fontSize: "14px", fontWeight: 500 }}>{label}</span>
                    <span style={{ color: palette.muted, fontSize: "11px" }}>• {description}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ 
                      color: barColor,
                      fontWeight: 600,
                      fontSize: "16px",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}>
                      {value.score}%
                    </span>
                    <span style={{ 
                      color: palette.muted, 
                      fontSize: "10px",
                    }}>
                      (poids: {value.maxWeight}%)
                    </span>
                  </div>
                </div>
                <div style={{
                  width: '100%',
                  height: '6px',
                  background: palette.hairline,
                  borderRadius: "3px",
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${value.score}%`,
                    height: '100%',
                    background: barColor,
                    borderRadius: "3px",
                    transition: 'width 0.8s ease',
                  }} />
                </div>
                {value.score < 50 && (
                  <div style={{
                    marginTop: '4px',
                    fontSize: '10px',
                    color: palette.negative,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}>
                    <AlertCircle size={12} />
                    <span>Point d'amélioration identifié</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Boutons */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: '1rem',
        flexWrap: 'wrap',
      }}>
        <button
          onClick={onBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: `1px solid ${palette.hairline}`,
            color: palette.muted,
            padding: "12px 24px",
            borderRadius: "6px",
            cursor: 'pointer',
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "14px",
            transition: 'all 0.3s',
          }}
        >
          ← Retour
        </button>

        <button
          onClick={onContinue}
          disabled={loading}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: `linear-gradient(135deg, #6A1B9A, #F6C100)`,
            color: 'white',
            border: 'none',
            padding: "12px 32px",
            borderRadius: "6px",
            cursor: loading ? 'default' : 'pointer',
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontWeight: 600,
            fontSize: "14px",
            opacity: loading ? 0.5 : 1,
            transition: 'all 0.3s',
          }}
        >
          {loading ? (
            <>
              <Loader size={18} className="spin" />
              Génération des recommandations...
            </>
          ) : (
            <>
              <Brain size={18} />
              Générer les recommandations IA
              <Sparkles size={14} />
            </>
          )}
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}