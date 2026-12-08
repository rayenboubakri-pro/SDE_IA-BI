// app/src/components/entreprise/services/ESGCalculator.jsx
import React, { useState, useMemo, useEffect } from 'react';
import {
  Leaf,
  Users,
  Scale,
  Calculator,
  Save,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Minus,
  Award,
  Target,
  CheckCircle,
  AlertCircle,
  Sparkles,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Info,
  ArrowUp,
  ArrowDown,
  Building2,
  Trophy,
} from 'lucide-react';
import { palette } from '../../../config/theme';
import esgCalculatorService, {
  ESG_METRICS,
  calculateMetricScore,
} from '../../../services/esgCalculatorService';

// ============================================================
// Composant jauge circulaire
// ============================================================
function ScoreCircle({ score, size = 100, strokeWidth = 8, color = '#22C55E', label = '' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
      </svg>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          fontSize: size > 80 ? '24px' : '16px',
          fontWeight: 700,
          fontFamily: "'Space Grotesk', sans-serif",
          color: palette.paper,
        }}>
          {score}
        </div>
        {label && (
          <div style={{ fontSize: '9px', color: palette.muted, fontWeight: 500 }}>
            {label}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// Composant principal
// ============================================================
export default function ESGCalculator({ companyName = '', companySector = '' }) {
  const [activeTab, setActiveTab] = useState('environmental');
  const [values, setValues] = useState({});
  const [company, setCompany] = useState({
    name: companyName || '',
    sector: companySector || '',
  });
  const [position, setPosition] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);
  const [showMetrics, setShowMetrics] = useState(true);

  // Calculer les scores en temps réel
  const scores = useMemo(() => {
    return esgCalculatorService.calculateScore(values);
  }, [values]);

  // Calculer la position quand le score change
  useEffect(() => {
    if (scores.global > 0) {
      esgCalculatorService.calculatePosition(scores.global).then(setPosition);
    }
  }, [scores.global]);

  // Mise à jour d'une valeur
  const handleValueChange = (key, value) => {
    setValues(prev => ({
      ...prev,
      [key]: value === '' ? '' : Number(value),
    }));
  };

  // Sauvegarder le score
  const handleSave = async () => {
    if (!company.name.trim()) {
      setSaveMessage({ type: 'error', text: 'Veuillez saisir le nom de l\'entreprise' });
      return;
    }

    setSaving(true);
    setSaveMessage(null);

    try {
      const result = await esgCalculatorService.saveCompanyScore(
        company.name,
        company.sector,
        values,
        scores
      );

      if (result.success) {
        setSaveMessage({ type: 'success', text: 'Score ESG enregistré avec succès !' });
        // Recalculer la position
        const newPosition = await esgCalculatorService.calculatePosition(scores.global);
        setPosition(newPosition);
      } else {
        setSaveMessage({ type: 'error', text: result.error || 'Erreur lors de la sauvegarde' });
      }
    } catch (error) {
      setSaveMessage({ type: 'error', text: error.message });
    } finally {
      setSaving(false);
      setTimeout(() => setSaveMessage(null), 5000);
    }
  };

  // Réinitialiser
  const handleReset = () => {
    if (window.confirm('Voulez-vous vraiment réinitialiser toutes les valeurs ?')) {
      setValues({});
      setPosition(null);
    }
  };

  // Remplir avec des valeurs d'exemple
  const handleFillExample = () => {
    const examples = {
      emissions_co2: 800,
      consommation_energie: 2500,
      energie_renouvelable: 25,
      dechets_recycles: 55,
      consommation_eau: 3500,
      certifications_env: 2,
      nb_employes: 45,
      egalite_hf: 42,
      formation_employes: 18,
      accidents_travail: 3,
      turnover: 18,
      salaires_equitables: 70,
      actions_sociales: 4,
      conseil_admin: 6,
      independance_conseil: 33,
      diversite_conseil: 25,
      transparence_financiere: 75,
      politique_anticorruption: 1,
      code_ethique: 1,
      reclamations: 0,
    };
    setValues(examples);
  };

  const currentPillar = ESG_METRICS[activeTab];
  const currentPillarScore = scores[activeTab];
  const currentColor = currentPillar.color;

  const getScoreInfo = (score) => {
    if (score >= 80) return { label: 'Excellent', color: '#22C55E', grade: 'A' };
    if (score >= 65) return { label: 'Bon', color: '#84CC16', grade: 'B' };
    if (score >= 50) return { label: 'Moyen', color: '#F6C100', grade: 'C' };
    if (score >= 35) return { label: 'Faible', color: '#F97316', grade: 'D' };
    return { label: 'Critique', color: '#F87171', grade: 'E' };
  };

  const globalInfo = getScoreInfo(scores.global);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* ========================================================
          HEADER : Informations entreprise
          ======================================================== */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Calculator size={22} color="white" />
          </div>
          <div>
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 700,
              color: palette.paper,
              margin: 0,
            }}>
              Calculateur ESG
            </h2>
            <p style={{ fontSize: '12px', color: palette.muted, margin: '2px 0 0 0' }}>
              Saisissez vos métriques pour calculer votre score et vous positionner
            </p>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}>
          <div>
            <label style={{ fontSize: '11px', color: palette.muted, display: 'block', marginBottom: '4px' }}>
              Nom de l'entreprise *
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              borderRadius: '8px',
              border: `1px solid ${palette.hairline}`,
              background: palette.ink,
            }}>
              <Building2 size={14} color={palette.muted} />
              <input
                type="text"
                value={company.name}
                onChange={(e) => setCompany({ ...company, name: e.target.value })}
                placeholder="Mon Entreprise"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: palette.paper,
                  fontSize: '13px',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', color: palette.muted, display: 'block', marginBottom: '4px' }}>
              Secteur
            </label>
            <input
              type="text"
              value={company.sector}
              onChange={(e) => setCompany({ ...company, sector: e.target.value })}
              placeholder="TIC, Industrie, etc."
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: palette.ink,
                color: palette.paper,
                fontSize: '13px',
                outline: 'none',
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
            />
          </div>
        </div>

        {/* Boutons d'action */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={handleSave}
            disabled={saving || scores.global === 0}
            style={{
              padding: '8px 20px',
              borderRadius: '8px',
              border: 'none',
              background: saving || scores.global === 0 
                ? palette.hairline 
                : 'linear-gradient(135deg, #22C55E, #059669)',
              color: saving || scores.global === 0 ? palette.muted : 'white',
              cursor: saving || scores.global === 0 ? 'default' : 'pointer',
              fontSize: '12.5px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            {saving ? <RefreshCw size={14} className="spin" /> : <Save size={14} />}
            {saving ? 'Enregistrement...' : 'Enregistrer mon score'}
          </button>

          <button
            onClick={handleFillExample}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: `1px solid ${palette.hairline}`,
              background: 'transparent',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Sparkles size={14} /> Exemple
          </button>

          <button
            onClick={handleReset}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: `1px solid ${palette.hairline}`,
              background: 'transparent',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <RefreshCw size={14} /> Réinitialiser
          </button>
        </div>

        {/* Message de sauvegarde */}
        {saveMessage && (
          <div style={{
            marginTop: '1rem',
            padding: '10px 14px',
            borderRadius: '8px',
            background: saveMessage.type === 'success' 
              ? 'rgba(34, 197, 94, 0.1)' 
              : 'rgba(248, 113, 113, 0.1)',
            border: `1px solid ${saveMessage.type === 'success' ? '#22C55E' : '#F87171'}40`,
            color: saveMessage.type === 'success' ? '#22C55E' : '#F87171',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            {saveMessage.type === 'success' ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
            {saveMessage.text}
          </div>
        )}
      </div>

      {/* ========================================================
          SCORES EN TEMPS RÉEL
          ======================================================== */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '1.5rem',
      }}>
        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '15px',
          fontWeight: 600,
          color: palette.paper,
          margin: '0 0 1.25rem 0',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <Target size={16} color={globalInfo.color} />
          Score ESG en temps réel
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: '2rem',
          alignItems: 'center',
        }}>
          {/* Score global */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
            <ScoreCircle
              score={scores.global}
              size={140}
              strokeWidth={10}
              color={globalInfo.color}
              label="Global"
            />
            <div style={{
              padding: '4px 14px',
              borderRadius: '20px',
              background: `${globalInfo.color}15`,
              color: globalInfo.color,
              fontSize: '11px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <Award size={12} />
              Grade {globalInfo.grade} • {globalInfo.label}
            </div>
          </div>

          {/* 3 piliers */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {['environmental', 'social', 'governance'].map(key => {
              const pillar = ESG_METRICS[key];
              const pillarScore = scores[key];
              const info = getScoreInfo(pillarScore.score);
              const Icon = key === 'environmental' ? Leaf : key === 'social' ? Users : Scale;
              
              return (
                <div key={key} style={{
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${palette.hairline}`,
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '6px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Icon size={14} color={pillar.color} />
                      <span style={{ fontSize: '12.5px', color: palette.paper, fontWeight: 500 }}>
                        {pillar.label}
                      </span>
                      <span style={{ fontSize: '10px', color: palette.muted }}>
                        ({pillarScore.filledCount}/{pillarScore.totalCount} métriques)
                      </span>
                    </div>
                    <span style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: info.color,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}>
                      {pillarScore.score}
                    </span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '5px',
                    borderRadius: '3px',
                    background: 'rgba(255,255,255,0.06)',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${pillarScore.score}%`,
                      height: '100%',
                      background: pillar.color,
                      borderRadius: '3px',
                      transition: 'width 0.6s ease',
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================
          POSITION VS AUTRES ENTREPRISES
          ======================================================== */}
      {position && scores.global > 0 && (
        <div style={{
          background: palette.inkElevated,
          border: `1px solid ${palette.hairline}`,
          borderRadius: '14px',
          padding: '1.5rem',
        }}>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '15px',
            fontWeight: 600,
            color: palette.paper,
            margin: '0 0 1.25rem 0',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <Trophy size={16} color="#F6C100" />
            Votre position
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
          }}>
            {/* Rang */}
            <div style={{
              padding: '1.25rem',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, rgba(246, 193, 0, 0.08), rgba(106, 27, 154, 0.05))',
              border: `1px solid rgba(246, 193, 0, 0.2)`,
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '11px', color: palette.muted, marginBottom: '8px' }}>
                Rang global
              </div>
              <div style={{
                fontSize: '38px',
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                color: '#F6C100',
                lineHeight: 1,
              }}>
                #{position.rank}
              </div>
              <div style={{ fontSize: '11px', color: palette.muted, marginTop: '4px' }}>
                sur {position.total} entreprises
              </div>
            </div>

            {/* Percentile */}
            <div style={{
              padding: '1.25rem',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '11px', color: palette.muted, marginBottom: '8px' }}>
                Percentile
              </div>
              <div style={{
                fontSize: '38px',
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                color: '#22C55E',
                lineHeight: 1,
              }}>
                {position.percentile}%
              </div>
              <div style={{ fontSize: '11px', color: palette.muted, marginTop: '4px' }}>
                Top {100 - position.percentile + 1}%
              </div>
            </div>

            {/* Écart vs moyenne */}
            <div style={{
              padding: '1.25rem',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
            }}>
              <div style={{ fontSize: '11px', color: palette.muted, marginBottom: '10px' }}>
                Écart vs moyenne du secteur
              </div>
              
              {position.averages && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {[
                    { label: 'Env.', value: scores.environmental.score - position.averages.env },
                    { label: 'Soc.', value: scores.social.score - position.averages.soc },
                    { label: 'Gov.', value: scores.governance.score - position.averages.gov },
                  ].map(item => {
                    const isPositive = item.value > 0;
                    const isNeutral = item.value === 0;
                    return (
                      <div key={item.label} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '11px',
                      }}>
                        <span style={{ color: palette.muted }}>{item.label}</span>
                        <span style={{
                          fontWeight: 700,
                          color: isNeutral ? palette.muted : isPositive ? '#22C55E' : '#F87171',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px',
                        }}>
                          {isNeutral ? <Minus size={10} /> :
                           isPositive ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                          {isPositive ? '+' : ''}{item.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          FORMULAIRE MÉTRIQUES
          ======================================================== */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        overflow: 'hidden',
      }}>
        {/* Header accordion */}
        <div
          onClick={() => setShowMetrics(!showMetrics)}
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: `1px solid ${palette.hairline}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, rgba(106, 27, 154, 0.05), rgba(246, 193, 0, 0.02))',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BarChart3 size={16} color={palette.primary} />
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '15px',
              fontWeight: 600,
              color: palette.paper,
            }}>
              Saisir mes métriques ESG
            </span>
          </div>
          {showMetrics ? <ChevronUp size={18} color={palette.muted} /> : <ChevronDown size={18} color={palette.muted} />}
        </div>

        {showMetrics && (
          <>
            {/* Onglets piliers */}
            <div style={{
              display: 'flex',
              gap: '4px',
              padding: '0.75rem 1.25rem',
              borderBottom: `1px solid ${palette.hairline}`,
              overflowX: 'auto',
            }}>
              {['environmental', 'social', 'governance'].map(key => {
                const pillar = ESG_METRICS[key];
                const Icon = key === 'environmental' ? Leaf : key === 'social' ? Users : Scale;
                const isActive = activeTab === key;
                
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      border: 'none',
                      background: isActive ? `${pillar.color}15` : 'transparent',
                      color: isActive ? pillar.color : palette.muted,
                      cursor: 'pointer',
                      fontSize: '12.5px',
                      fontWeight: isActive ? 600 : 400,
                      whiteSpace: 'nowrap',
                      transition: 'all 0.3s',
                      borderBottom: isActive ? `2px solid ${pillar.color}` : '2px solid transparent',
                    }}
                  >
                    <Icon size={14} />
                    {pillar.label}
                    <span style={{
                      fontSize: '9px',
                      padding: '1px 6px',
                      borderRadius: '8px',
                      background: isActive ? `${pillar.color}20` : 'rgba(255,255,255,0.05)',
                    }}>
                      {scores[key].filledCount}/{scores[key].totalCount}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Formulaire */}
            <div style={{ padding: '1.5rem' }}>
              {/* Info pilier */}
              <div style={{
                padding: '10px 14px',
                borderRadius: '8px',
                background: `${currentColor}08`,
                border: `1px solid ${currentColor}20`,
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                <Info size={14} color={currentColor} />
                <span style={{ fontSize: '12px', color: palette.muted }}>
                  {currentPillar.description}
                </span>
              </div>

              {/* Grille de métriques */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1rem',
              }}>
                {currentPillar.metrics.map(metric => {
                  const value = values[metric.key] ?? '';
                  const score = calculateMetricScore(metric, value);
                  const hasValue = value !== '' && value !== null;
                  
                  const scoreColor = score === null ? palette.muted :
                                    score >= 80 ? '#22C55E' :
                                    score >= 60 ? '#84CC16' :
                                    score >= 40 ? '#F6C100' :
                                    score >= 20 ? '#F97316' : '#F87171';
                  
                  return (
                    <div key={metric.key} style={{
                      padding: '1rem',
                      borderRadius: '10px',
                      background: 'rgba(255,255,255,0.02)',
                      border: `1px solid ${hasValue ? `${currentColor}30` : palette.hairline}`,
                      transition: 'all 0.3s',
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '8px',
                      }}>
                        <label style={{
                          fontSize: '12px',
                          color: palette.paper,
                          fontWeight: 500,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}>
                          {metric.label}
                          {hasValue && score !== null && (
                            <span style={{
                              fontSize: '9px',
                              padding: '1px 6px',
                              borderRadius: '8px',
                              background: `${scoreColor}20`,
                              color: scoreColor,
                              fontWeight: 600,
                            }}>
                              {score}/100
                            </span>
                          )}
                        </label>
                      </div>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        border: `1px solid ${hasValue ? scoreColor : palette.hairline}`,
                        background: palette.ink,
                      }}>
                        <input
                          type="number"
                          value={value}
                          onChange={(e) => handleValueChange(metric.key, e.target.value)}
                          placeholder={metric.placeholder}
                          style={{
                            flex: 1,
                            background: 'transparent',
                            border: 'none',
                            outline: 'none',
                            color: palette.paper,
                            fontSize: '13px',
                            fontFamily: "'IBM Plex Sans', sans-serif",
                          }}
                        />
                        <span style={{
                          fontSize: '10px',
                          color: palette.muted,
                          padding: '2px 6px',
                          borderRadius: '4px',
                          background: 'rgba(255,255,255,0.03)',
                          whiteSpace: 'nowrap',
                        }}>
                          {metric.unit}
                        </span>
                      </div>

                      <div style={{
                        marginTop: '6px',
                        fontSize: '10px',
                        color: palette.muted,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}>
                        <Info size={9} />
                        {metric.help}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin { animation: spin 0.8s linear infinite; }
        
        input[type="number"]::-webkit-outer-spin-button,
        input[type="number"]::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] {
          -moz-appearance: textfield;
        }
      `}</style>
    </div>
  );
}