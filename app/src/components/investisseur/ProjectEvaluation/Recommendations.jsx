// app/src/components/investisseur/ProjectEvaluation/Recommendations.jsx
import { 
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Download,
  Share2,
  Mail,
  FileText,
  Brain,
  Sparkles,
  RefreshCw,
  Award,
  TrendingUp,
  Clock,
  Target,
  Shield,
  Users,
  Loader
} from 'lucide-react';
import { useState } from 'react';
import { palette } from '../../../config/theme';

const CATEGORY_ICONS = {
  'Rentabilité': TrendingUp,
  'Marché': Target,
  'Gestion des risques': Shield,
  'Impact socio-économique': Users,
  'Faisabilité opérationnelle': Clock,
  'Point fort': Award,
  'Rentabilité financière': TrendingUp,
  'Potentiel de marché': Target,
  'Gestion des risques': Shield,
  'Impact socio-économique': Users,
  'Faisabilité opérationnelle': Clock,
  'Rentabilité': TrendingUp
};

const PRIORITY_COLORS = {
  'Élevée': palette.negative || '#f87171',
  'Moyenne': '#fbbf24',
  'Faible': palette.positive || '#34d399',
  'Bas': palette.positive || '#34d399'
};

export default function Recommendations({ 
  recommendations = [], 
  scoreResult = null, 
  projectData = null, 
  onBack,
  loading = false,
  evaluationId = null,
  onRegenerate
}) {
  const [expandedAll, setExpandedAll] = useState(true);
  const [exporting, setExporting] = useState(false);

  // ✅ Vérifier que les données existent
  const hasScore = scoreResult && typeof scoreResult === 'object';
  const total = hasScore ? scoreResult.total || 0 : 0;
  const level = hasScore ? scoreResult.level || 'Non évalué' : 'Non évalué';
  const color = hasScore ? scoreResult.color || palette.teal : palette.teal;

  const getCategoryIcon = (category) => {
    const Icon = CATEGORY_ICONS[category] || Lightbulb;
    return Icon;
  };

  const getPriorityColor = (priority) => {
    return PRIORITY_COLORS[priority] || palette.muted;
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      'Élevée': `${palette.negative || '#f87171'}20`,
      'Moyenne': `${palette.positive || '#34d399'}20`,
      'Faible': `${palette.teal || '#2dd4bf'}20`,
      'Bas': `${palette.teal || '#2dd4bf'}20`
    };
    return colors[priority] || 'rgba(255,255,255,0.05)';
  };

  const getPriorityTextColor = (priority) => {
    const colors = {
      'Élevée': palette.negative || '#f87171',
      'Moyenne': '#fbbf24',
      'Faible': palette.teal || '#2dd4bf',
      'Bas': palette.teal || '#2dd4bf'
    };
    return colors[priority] || palette.muted;
  };

  const handleExportPDF = () => {
    setExporting(true);
    setTimeout(() => setExporting(false), 2000);
    console.log('Export PDF');
  };

  const handleShare = () => {
    console.log('Partager');
  };

  const handleSendEmail = () => {
    console.log('Envoyer par email');
  };

  // ✅ Si en chargement
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem',
        gap: '1.5rem',
        background: palette.inkElevated,
        borderRadius: '12px',
        border: `1px solid ${palette.hairline}`,
      }}>
        <Loader size={40} className="spin" color={palette.teal} />
        <p style={{ color: palette.paper, fontSize: '18px', fontWeight: 500 }}>
          Génération des recommandations...
        </p>
        <p style={{ color: palette.muted, fontSize: '14px' }}>
          L'IA analyse votre projet et les données économiques
        </p>
        <div style={{
          display: 'flex',
          gap: '8px',
          fontSize: '24px',
        }}>
          {['📊', '🧠', '💡', '🚀'].map((emoji, i) => (
            <span key={i} style={{
              animation: `bounce ${1 + i * 0.3}s infinite`,
            }}>{emoji}</span>
          ))}
        </div>
      </div>
    );
  }

  // ✅ Si pas de recommandations
  if (!recommendations || recommendations.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '3rem',
        background: palette.inkElevated,
        borderRadius: '12px',
        border: `1px solid ${palette.hairline}`,
      }}>
        <CheckCircle size={48} color={palette.teal} style={{ marginBottom: '1rem' }} />
        <p style={{ fontSize: "18px", color: palette.paper, fontWeight: 500 }}>
          Aucune recommandation majeure nécessaire
        </p>
        <p style={{ fontSize: "14px", color: palette.muted, marginTop: "4px" }}>
          Votre projet présente déjà des caractéristiques solides dans tous les domaines évalués.
        </p>
        <button
          onClick={onBack}
          style={{
            marginTop: '1.5rem',
            padding: '10px 24px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
          }}
        >
          ← Retour
        </button>
      </div>
    );
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      {/* En-tête */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '2rem',
        padding: "1.5rem",
        background: `linear-gradient(135deg, rgba(106, 27, 154, 0.05), rgba(246, 193, 0, 0.05))`,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "12px",
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '4px',
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: `linear-gradient(135deg, #6A1B9A, #F6C100)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Brain size={20} color="white" />
            </div>
            <div>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "22px",
                color: palette.paper,
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                Recommandations IA
                <span style={{
                  fontSize: '9px',
                  padding: '2px 10px',
                  borderRadius: '12px',
                  background: 'rgba(106, 27, 154, 0.2)',
                  color: '#9C27B0',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <Sparkles size={10} /> Groq
                </span>
              </h2>
              <p style={{ color: palette.muted, fontSize: "13px", margin: 0 }}>
                Basées sur l'évaluation de votre projet et les données économiques
              </p>
            </div>
          </div>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
        }}>
          <div style={{
            padding: "6px 16px",
            borderRadius: "20px",
            background: `${color}20`,
            border: `1px solid ${color}40`,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <span style={{ fontSize: '18px', fontWeight: 700, color }}>{total}</span>
            <span style={{ color: palette.muted, fontSize: '12px' }}>/ 100</span>
            <span style={{ 
              color, 
              fontSize: '12px', 
              fontWeight: 500,
              marginLeft: '4px'
            }}>
              • {level}
            </span>
          </div>
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              disabled={loading}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: loading ? 'default' : 'pointer',
                fontSize: '11px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                opacity: loading ? 0.5 : 1,
              }}
            >
              <RefreshCw size={14} className={loading ? 'spin' : ''} />
              {loading ? 'Génération...' : 'Régénérer'}
            </button>
          )}
        </div>
      </div>

      {/* Résumé du projet */}
      {projectData && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '0.75rem',
          marginBottom: '1.5rem',
          padding: "1.25rem",
          background: palette.inkElevated,
          border: `1px solid ${palette.hairline}`,
          borderRadius: "8px",
        }}>
          {[
            { key: 'Projet', value: projectData.projectName || 'Non renseigné' },
            { key: 'Secteur', value: projectData.sector || 'Non spécifié' },
            { key: 'Type', value: projectData.projectType || 'Non spécifié' },
            { key: 'Région', value: projectData.region || 'Non spécifiée' },
          ].map((item) => (
            <div key={item.key}>
              <div style={{ color: palette.muted, fontSize: "10px", textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {item.key}
              </div>
              <div style={{ color: palette.paper, fontSize: "13px", fontWeight: 500, marginTop: "2px" }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Liste des recommandations */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "12px",
        padding: "1.5rem",
        marginBottom: "1.5rem",
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem',
        }}>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "16px",
            color: palette.paper,
            margin: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <Lightbulb size={18} color="#F6C100" />
            {recommendations.length} recommandation(s) personnalisée(s)
          </h3>
          {recommendations.length > 2 && (
            <button
              onClick={() => setExpandedAll(!expandedAll)}
              style={{
                padding: '4px 12px',
                borderRadius: '4px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '10px',
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
            >
              {expandedAll ? 'Réduire tout' : 'Développer tout'}
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {recommendations.map((rec, index) => {
            const Icon = getCategoryIcon(rec.category);
            const priorityColor = getPriorityColor(rec.priority);
            const badgeBg = getPriorityBadge(rec.priority);
            const textColor = getPriorityTextColor(rec.priority);
            
            return (
              <div
                key={index}
                style={{
                  padding: "1.25rem",
                  borderRadius: "8px",
                  border: `1px solid ${palette.hairline}`,
                  background: 'rgba(255,255,255,0.02)',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: "8px",
                  flexWrap: 'wrap',
                  gap: '8px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: `${palette.teal}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Icon size={16} color={palette.teal} />
                    </div>
                    <span style={{
                      fontWeight: 600,
                      color: palette.paper,
                      fontSize: "14px",
                    }}>
                      {rec.category || 'Général'}
                    </span>
                  </div>
                  <span style={{
                    fontSize: "10px",
                    padding: "2px 12px",
                    borderRadius: "12px",
                    background: badgeBg,
                    color: textColor,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.03em',
                  }}>
                    {rec.priority || 'Moyenne'}
                  </span>
                </div>
                <p style={{
                  color: palette.muted,
                  fontSize: "14px",
                  margin: "0 0 8px 0",
                  lineHeight: 1.6,
                  paddingLeft: '42px',
                }}>
                  {rec.message}
                </p>
                <div style={{
                  padding: "10px 14px",
                  background: 'rgba(45, 212, 191, 0.05)',
                  borderRadius: "6px",
                  borderLeft: `3px solid ${palette.teal}`,
                  marginLeft: '42px',
                }}>
                  <p style={{
                    color: palette.paper,
                    fontSize: "13px",
                    margin: 0,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                  }}>
                    <span style={{ color: palette.teal }}>💡</span>
                    <span>{rec.action}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        alignItems: 'center',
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
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: 'pointer',
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "13px",
            transition: 'all 0.3s',
          }}
        >
          <ArrowLeft size={16} /> Retour
        </button>

        <button
          onClick={handleExportPDF}
          disabled={exporting}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: `1px solid ${palette.hairline}`,
            color: palette.paper,
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: 'pointer',
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "13px",
            transition: 'all 0.3s',
            opacity: exporting ? 0.5 : 1,
          }}
        >
          <FileText size={16} /> 
          {exporting ? 'Génération...' : 'Exporter PDF'}
        </button>

        <button
          onClick={handleShare}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: `1px solid ${palette.hairline}`,
            color: palette.paper,
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: 'pointer',
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "13px",
          }}
        >
          <Share2 size={16} /> Partager
        </button>

        <button
          onClick={handleSendEmail}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: `linear-gradient(135deg, #6A1B9A, #9C27B0)`,
            border: 'none',
            color: 'white',
            padding: "10px 24px",
            borderRadius: "6px",
            cursor: 'pointer',
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "13px",
            fontWeight: 500,
            marginLeft: 'auto',
            transition: 'all 0.3s',
          }}
        >
          <Mail size={16} /> Envoyer par email
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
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