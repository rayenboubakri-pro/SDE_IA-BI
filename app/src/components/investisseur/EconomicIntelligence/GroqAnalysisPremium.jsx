// app/src/components/investisseur/EconomicIntelligence/GroqAnalysisPremium.jsx
import React, { useState } from 'react';
import {
  Brain, Sparkles, ThumbsUp, AlertTriangle, Lightbulb,
  Target, Rocket, ChevronDown, ChevronUp, Copy, Check,
  Zap, Award, Info, Shield, BarChart3, Clock, Sparkle
} from 'lucide-react';
import { palette } from '../../../config/theme';

export default function GroqAnalysisPremium({ analysis, loading, model }) {
  const [expandedSections, setExpandedSections] = useState({
    points_forts: true,
    risques: true,
    recommandations: true,
    strategie: true,
    prochaines_etapes: true,
  });
  const [copied, setCopied] = useState(false);

  const toggleSection = (key) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const copyAnalysis = () => {
    navigator.clipboard.writeText(analysis);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const parseAnalysis = (text) => {
    if (!text) return { synthese: '', points_forts: [], risques: [], recommandations: [], strategie: [], prochaines_etapes: [] };

    const result = {
      synthese: '',
      points_forts: [],
      risques: [],
      recommandations: [],
      strategie: [],
      prochaines_etapes: [],
    };

    const lines = text.split('\n').filter(l => l.trim());
    let currentSection = null;

    lines.forEach((line) => {
      const lower = line.toLowerCase();

      if (lower.includes('point') && lower.includes('fort') || line.includes('✅')) {
        currentSection = 'points_forts';
      } else if (lower.includes('risque') || line.includes('⚠️')) {
        currentSection = 'risques';
      } else if (lower.includes('recommandation') || line.includes('💡')) {
        currentSection = 'recommandations';
      } else if (lower.includes('stratégie') || lower.includes('strategie') || line.includes('📊')) {
        currentSection = 'strategie';
      } else if (lower.includes('prochaine') || lower.includes('etape') || line.includes('🎯')) {
        currentSection = 'prochaines_etapes';
      } else if (currentSection && line.trim()) {
        const cleaned = line
          .replace(/^[\d\.\)\-\*•✅⚠️💡📊🎯🚀]+\s*/, '')
          .replace(/^\*\*|\*\*$/g, '')
          .trim();
        if (cleaned) {
          if (Array.isArray(result[currentSection])) {
            result[currentSection].push(cleaned);
          } else {
            result[currentSection] = cleaned;
          }
        }
      } else if (!currentSection && line.trim()) {
        result.synthese += (result.synthese ? ' ' : '') + line.trim();
      }
    });

    return result;
  };

  const sections = parseAnalysis(analysis);

  const SECTION_CONFIG = {
    points_forts: {
      title: 'Points Forts',
      subtitle: 'Atouts identifiés',
      icon: ThumbsUp,
      color: '#22C55E',
      bg: 'rgba(34, 197, 94, 0.06)',
      border: 'rgba(34, 197, 94, 0.25)',
      items: sections.points_forts,
    },
    risques: {
      title: 'Risques Identifiés',
      subtitle: 'Points de vigilance',
      icon: AlertTriangle,
      color: '#F87171',
      bg: 'rgba(248, 113, 113, 0.06)',
      border: 'rgba(248, 113, 113, 0.25)',
      items: sections.risques,
    },
    recommandations: {
      title: 'Recommandations',
      subtitle: 'Actions prioritaires',
      icon: Lightbulb,
      color: '#F6C100',
      bg: 'rgba(246, 193, 0, 0.06)',
      border: 'rgba(246, 193, 0, 0.25)',
      items: sections.recommandations,
    },
    strategie: {
      title: 'Stratégie Recommandée',
      subtitle: 'Plan d\'action global',
      icon: Target,
      color: '#A78BFA',
      bg: 'rgba(167, 139, 250, 0.06)',
      border: 'rgba(167, 139, 250, 0.25)',
      items: sections.strategie,
    },
    prochaines_etapes: {
      title: 'Prochaines Étapes',
      subtitle: 'Roadmap de mise en œuvre',
      icon: Rocket,
      color: '#3B82F6',
      bg: 'rgba(59, 130, 246, 0.06)',
      border: 'rgba(59, 130, 246, 0.25)',
      items: sections.prochaines_etapes,
    },
  };

  if (loading) {
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '16px',
        padding: '3rem 1.5rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-20%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15), transparent 70%)',
          animation: 'pulse-slow 3s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-50%',
          right: '-20%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(45, 212, 191, 0.12), transparent 70%)',
          animation: 'pulse-slow 3s ease-in-out infinite 1.5s',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            width: '80px',
            height: '80px',
            margin: '0 auto 1.5rem',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #8B5CF6, #2DD4BF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(139, 92, 246, 0.4)',
            animation: 'float 2s ease-in-out infinite',
          }}>
            <Brain size={40} color="white" />
          </div>

          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '18px',
            fontWeight: 700,
            color: palette.paper,
            margin: '0 0 0.5rem',
          }}>
            Analyse IA en cours
          </h3>
          <p style={{
            fontSize: '13px',
            color: palette.muted,
            margin: '0 0 1.5rem',
          }}>
            Génération de recommandations personnalisées
          </p>

          <div style={{ maxWidth: '300px', margin: '0 auto' }}>
            <div style={{
              height: '4px',
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '2px',
              overflow: 'hidden',
            }}>
              <div style={{
                height: '100%',
                width: '40%',
                background: 'linear-gradient(90deg, #8B5CF6, #2DD4BF, #F6C100)',
                borderRadius: '2px',
                animation: 'loading-bar 2s ease-in-out infinite',
              }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '16px',
      overflow: 'hidden',
    }}>
      {/* HEADER PREMIUM */}
      <div style={{
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(45, 212, 191, 0.06))',
        borderBottom: `1px solid ${palette.hairline}`,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15), transparent 70%)',
        }} />

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          position: 'relative',
          zIndex: 1,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)',
            }}>
              <Sparkles size={24} color="white" />
            </div>
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '4px',
              }}>
                <h3 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '17px',
                  fontWeight: 700,
                  color: palette.paper,
                  margin: 0,
                }}>
                  Analyse Stratégique IA
                </h3>
                <span style={{
                  fontSize: '9px',
                  padding: '3px 10px',
                  borderRadius: '12px',
                  background: 'rgba(139, 92, 246, 0.15)',
                  color: '#A78BFA',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                }}>
                  PREMIUM
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '11px',
                color: palette.muted,
              }}>
                <Zap size={11} color="#F6C100" />
                <span>{model || 'Groq AI'}</span>
                <span style={{ color: palette.textFaint }}>•</span>
                <Award size={11} color="#22C55E" />
                <span>Confiance élevée</span>
              </div>
            </div>
          </div>

          <button
            onClick={copyAnalysis}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: `1px solid ${palette.hairline}`,
              background: 'rgba(255,255,255,0.03)',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = palette.paper;
              e.currentTarget.style.color = palette.paper;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.color = palette.muted;
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copié !' : 'Copier'}
          </button>
        </div>

        {sections.synthese && (
          <div style={{
            marginTop: '1.25rem',
            padding: '1rem 1.25rem',
            borderRadius: '10px',
            background: 'rgba(0, 0, 0, 0.25)',
            border: '1px solid rgba(139, 92, 246, 0.15)',
            position: 'relative',
            zIndex: 1,
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '10px',
              color: '#A78BFA',
              fontWeight: 700,
              marginBottom: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              <Info size={11} />
              Synthèse exécutive
            </div>
            <p style={{
              fontSize: '13px',
              color: palette.paper,
              lineHeight: 1.7,
              margin: 0,
              fontStyle: 'italic',
            }}>
              {sections.synthese}
            </p>
          </div>
        )}
      </div>

      {/* SECTIONS */}
      <div style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {Object.entries(SECTION_CONFIG).map(([key, config]) => {
            const Icon = config.icon;
            const items = config.items;
            if (!items || items.length === 0) return null;

            const isExpanded = expandedSections[key];

            return (
              <div
                key={key}
                style={{
                  borderRadius: '12px',
                  background: config.bg,
                  border: `1px solid ${config.border}`,
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                }}
              >
                <button
                  onClick={() => toggleSection(key)}
                  style={{
                    width: '100%',
                    padding: '1rem 1.25rem',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: `${config.color}20`,
                      border: `1px solid ${config.color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={18} color={config.color} />
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: '14px',
                        fontWeight: 700,
                        color: palette.paper,
                        marginBottom: '2px',
                      }}>
                        {config.title}
                      </div>
                      <div style={{
                        fontSize: '11px',
                        color: palette.muted,
                      }}>
                        {config.subtitle} • {items.length} élément{items.length > 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    background: 'rgba(0,0,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: config.color,
                    transition: 'transform 0.3s ease',
                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </button>

                {isExpanded && (
                  <div style={{
                    padding: '0 1.25rem 1.25rem',
                    borderTop: `1px solid ${config.border}`,
                  }}>
                    <div style={{
                      paddingTop: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}>
                      {items.map((item, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: 'rgba(0, 0, 0, 0.15)',
                            borderLeft: `3px solid ${config.color}`,
                            transition: 'all 0.2s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.25)';
                            e.currentTarget.style.transform = 'translateX(3px)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.15)';
                            e.currentTarget.style.transform = 'translateX(0)';
                          }}
                        >
                          <div style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: `${config.color}20`,
                            color: config.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px',
                            fontWeight: 700,
                            flexShrink: 0,
                            marginTop: '1px',
                          }}>
                            {idx + 1}
                          </div>
                          <span style={{
                            fontSize: '12.5px',
                            color: palette.paper,
                            lineHeight: 1.6,
                            flex: 1,
                          }}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* FOOTER */}
      <div style={{
        padding: '1rem 1.5rem',
        borderTop: `1px solid ${palette.hairline}`,
        background: 'rgba(0, 0, 0, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem',
          fontSize: '11px',
          color: palette.muted,
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Shield size={11} color="#22C55E" />
            Analyse fiable
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Clock size={11} color="#F6C100" />
            Généré maintenant
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <BarChart3 size={11} color="#A78BFA" />
            {Object.values(sections).reduce((sum, s) => sum + (Array.isArray(s) ? s.length : 0), 0)} points d'analyse
          </span>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '10px',
          color: palette.textFaint,
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          <Sparkles size={10} />
          Powered by Groq AI
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes loading-bar {
          0% { width: 5%; margin-left: 0; }
          50% { width: 80%; margin-left: 10%; }
          100% { width: 5%; margin-left: 95%; }
        }
      `}</style>
    </div>
  );
}