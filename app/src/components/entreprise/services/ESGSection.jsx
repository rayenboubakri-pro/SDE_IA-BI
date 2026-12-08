// app/src/components/entreprise/services/ESGSection.jsx
import React, { useState, useEffect } from 'react';
import {
  Leaf,
  Users,
  Scale,
  TrendingUp,
  TrendingDown,
  Award,
  Target,
  BarChart3,
  Info,
  ChevronRight,
  Sparkles,
  RefreshCw,
  ArrowUpRight,
  AlertTriangle,
} from 'lucide-react';
import { palette } from '../../../config/theme';
import esgService from '../../../services/esgService';

// Couleurs des piliers ESG
const PILLAR_COLORS = {
  environmental: '#22C55E',
  social: '#3B82F6',
  governance: '#F6C100',
};

// Composant jauge circulaire (SVG)
function CircularGauge({ value, size = 120, strokeWidth = 8, color = '#22C55E', label = '', sublabel = '' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Cercle de fond */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Cercle de progression */}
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
          style={{ transition: 'stroke-dashoffset 1s ease' }}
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
          fontSize: size > 100 ? '28px' : '22px',
          fontWeight: 700,
          fontFamily: "'Space Grotesk', sans-serif",
          color: palette.paper,
        }}>
          {value}
        </div>
        {label && (
          <div style={{ fontSize: '10px', color: palette.muted, fontWeight: 500 }}>
            {label}
          </div>
        )}
        {sublabel && (
          <div style={{ fontSize: '9px', color: color, fontWeight: 600, marginTop: '2px' }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
}

// Composant barre de progression horizontale
function PillarBar({ label, value, color, icon: Icon, max = 100 }) {
  const percentage = Math.min(100, (value / max) * 100);

  return (
    <div style={{ marginBottom: '1rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '6px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '6px',
            background: `${color}20`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Icon size={13} color={color} />
          </div>
          <span style={{ fontSize: '12.5px', color: palette.paper, fontWeight: 500 }}>
            {label}
          </span>
        </div>
        <span style={{
          fontSize: '13px',
          fontWeight: 700,
          color: color,
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          {value}
        </span>
      </div>
      <div style={{
        width: '100%',
        height: '6px',
        borderRadius: '3px',
        background: 'rgba(255,255,255,0.06)',
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${color}, ${color}dd)`,
          borderRadius: '3px',
          transition: 'width 1s ease',
        }} />
      </div>
    </div>
  );
}

export default function ESGSection({ companyName = null, companyKey = null, compact = false }) {
  const [loading, setLoading] = useState(true);
  const [esgData, setEsgData] = useState(null);
  const [evolution, setEvolution] = useState([]);
  const [globalStats, setGlobalStats] = useState(null);
  const [sectorRanking, setSectorRanking] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Charger les données
  useEffect(() => {
    loadData();
  }, [companyName, companyKey]);

  const loadData = async () => {
    setLoading(true);

    try {
      // 1. Récupérer les données ESG de l'entreprise
      let companyESG = null;

      if (companyKey) {
        const data = await esgService.getESGByCompanyKey(companyKey);
        companyESG = data && data.length > 0 ? data[0] : null;
      } else if (companyName) {
        companyESG = await esgService.getESGByCompanyName(companyName);
      }

      // Si pas de données pour cette entreprise, prendre la première disponible
      if (!companyESG) {
        const all = await esgService.fetchAllESG();
        companyESG = all && all.length > 0 ? all[0] : null;
      }

      setEsgData(companyESG);

      // 2. Récupérer l'évolution
      if (companyESG?.company_name) {
        const evo = await esgService.getESGEvolution(companyESG.company_name);
        setEvolution(evo);
      }

      // 3. Statistiques globales
      const stats = await esgService.getGlobalStats();
      setGlobalStats(stats);

      // 4. Classement sectoriel
      const ranking = await esgService.getSectorAverages();
      setSectorRanking(ranking.slice(0, 5));

    } catch (error) {
      console.error('Erreur chargement ESG:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    esgService.clearCache();
    await loadData();
    setRefreshing(false);
  };

  // Calcul du score global
  const computeTotal = (data) => {
    if (!data) return 0;
    const env = Number(data.environmental_score) || 0;
    const soc = Number(data.social_score) || 0;
    const gov = Number(data.governance_score) || 0;
    return Math.round((env + soc + gov) / 3);
  };

  const totalScore = computeTotal(esgData);
  const scoreInfo = esgService.getScoreLabel(totalScore);

  // ============================================================
  // ÉTAT DE CHARGEMENT
  // ============================================================
  if (loading) {
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '200px',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            border: `2px solid ${palette.hairline}`,
            borderTopColor: '#22C55E',
            animation: 'spin 0.8s linear infinite',
            margin: '0 auto 0.75rem',
          }} />
          <p style={{ color: palette.muted, fontSize: '12px' }}>
            Chargement des données ESG…
          </p>
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // ============================================================
  // PAS DE DONNÉES
  // ============================================================
  if (!esgData) {
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '2rem',
        textAlign: 'center',
      }}>
        <AlertTriangle size={32} color={palette.muted} style={{ marginBottom: '0.75rem', opacity: 0.5 }} />
        <p style={{ color: palette.muted, fontSize: '13px' }}>
          Aucune donnée ESG disponible pour cette entreprise
        </p>
      </div>
    );
  }

  // ============================================================
  // VUE COMPACTE (pour intégrer dans un dashboard)
  // ============================================================
  if (compact) {
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '1.25rem',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              background: `${scoreInfo.color}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Leaf size={14} color={scoreInfo.color} />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: palette.paper }}>
                Score ESG
              </div>
              <div style={{ fontSize: '10px', color: palette.muted }}>
                {esgData.year || new Date().getFullYear()}
              </div>
            </div>
          </div>
          <div style={{
            padding: '4px 10px',
            borderRadius: '20px',
            background: `${scoreInfo.color}15`,
            color: scoreInfo.color,
            fontSize: '11px',
            fontWeight: 600,
          }}>
            {scoreInfo.grade} • {scoreInfo.label}
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}>
          <CircularGauge
            value={totalScore}
            size={90}
            strokeWidth={6}
            color={scoreInfo.color}
            label="Global"
          />
          <div style={{ flex: 1 }}>
            <PillarBar
              label="Environnement"
              value={Number(esgData.environmental_score) || 0}
              color={PILLAR_COLORS.environmental}
              icon={Leaf}
            />
            <PillarBar
              label="Social"
              value={Number(esgData.social_score) || 0}
              color={PILLAR_COLORS.social}
              icon={Users}
            />
            <PillarBar
              label="Gouvernance"
              value={Number(esgData.governance_score) || 0}
              color={PILLAR_COLORS.governance}
              icon={Scale}
            />
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // VUE COMPLÈTE
  // ============================================================
  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '14px',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '1.25rem 1.5rem',
        borderBottom: `1px solid ${palette.hairline}`,
        background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.06), rgba(59, 130, 246, 0.04))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #22C55E, #3B82F6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
          }}>
            <Leaf size={20} color="white" />
          </div>
          <div>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '16px',
              fontWeight: 600,
              color: palette.paper,
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              Performance ESG
              <span style={{
                fontSize: '9px',
                padding: '2px 8px',
                borderRadius: '10px',
                background: `${scoreInfo.color}20`,
                color: scoreInfo.color,
                fontWeight: 600,
              }}>
                Grade {scoreInfo.grade}
              </span>
            </h3>
            <p style={{ fontSize: '11px', color: palette.muted, margin: '2px 0 0 0' }}>
              {esgData.company_name} • {esgData.sector || 'Secteur non spécifié'} • {esgData.year || new Date().getFullYear()}
            </p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          style={{
            padding: '6px 12px',
            borderRadius: '8px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#22C55E';
            e.currentTarget.style.color = '#22C55E';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = palette.hairline;
            e.currentTarget.style.color = palette.muted;
          }}
        >
          <RefreshCw size={12} className={refreshing ? 'spin' : ''} />
          Actualiser
        </button>
      </div>

      {/* Corps principal */}
      <div style={{ padding: '1.5rem' }}>
        {/* Score global + 3 piliers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: '2rem',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}>
          {/* Jauge circulaire */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
            <CircularGauge
              value={totalScore}
              size={140}
              strokeWidth={10}
              color={scoreInfo.color}
              label="Score global"
              sublabel={scoreInfo.label}
            />
            <div style={{
              padding: '4px 12px',
              borderRadius: '20px',
              background: `${scoreInfo.color}15`,
              color: scoreInfo.color,
              fontSize: '10px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <Award size={11} />
              Grade {scoreInfo.grade}
            </div>
          </div>

          {/* Barres des 3 piliers */}
          <div>
            <PillarBar
              label="Performance Environnementale"
              value={Number(esgData.environmental_score) || 0}
              color={PILLAR_COLORS.environmental}
              icon={Leaf}
            />
            <PillarBar
              label="Performance Sociale"
              value={Number(esgData.social_score) || 0}
              color={PILLAR_COLORS.social}
              icon={Users}
            />
            <PillarBar
              label="Gouvernance"
              value={Number(esgData.governance_score) || 0}
              color={PILLAR_COLORS.governance}
              icon={Scale}
            />

            {/* Comparaison avec la moyenne globale */}
            {globalStats && globalStats.total > 0 && (
              <div style={{
                marginTop: '1rem',
                padding: '10px 12px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${palette.hairline}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '11px',
              }}>
                <span style={{ color: palette.muted }}>
                  Moyenne globale ({globalStats.total} entreprises)
                </span>
                <span style={{ color: palette.paper, fontWeight: 600 }}>
                  {globalStats.avgTotal}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Évolution sur plusieurs années */}
        {evolution && evolution.length > 1 && (
          <div style={{
            padding: '1rem',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.02)',
            border: `1px solid ${palette.hairline}`,
            marginBottom: '1.25rem',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '1rem',
            }}>
              <TrendingUp size={14} color="#22C55E" />
              <span style={{ fontSize: '12.5px', fontWeight: 600, color: palette.paper }}>
                Évolution sur {evolution.length} années
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: '80px' }}>
              {evolution.map((item, index) => {
                const maxScore = 100;
                const height = (item.total / maxScore) * 100;
                const info = esgService.getScoreLabel(item.total);
                return (
                  <div key={index} style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                  }}>
                    <span style={{
                      fontSize: '10px',
                      color: info.color,
                      fontWeight: 600,
                    }}>
                      {item.total}
                    </span>
                    <div style={{
                      width: '100%',
                      height: `${Math.max(20, height)}%`,
                      background: `linear-gradient(180deg, ${info.color}, ${info.color}80)`,
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.5s ease',
                      minHeight: '20px',
                    }} />
                    <span style={{
                      fontSize: '10px',
                      color: palette.muted,
                      fontFamily: "'IBM Plex Mono', monospace",
                    }}>
                      {item.year}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Classement sectoriel */}
        {sectorRanking && sectorRanking.length > 0 && (
          <div style={{
            padding: '1rem',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.02)',
            border: `1px solid ${palette.hairline}`,
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '0.75rem',
            }}>
              <BarChart3 size={14} color="#F6C100" />
              <span style={{ fontSize: '12.5px', fontWeight: 600, color: palette.paper }}>
                Top secteurs par score ESG
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {sectorRanking.map((item, index) => {
                const info = esgService.getScoreLabel(item.total);
                const isCurrentSector = item.sector === esgData.sector;
                return (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    background: isCurrentSector ? `${info.color}10` : 'transparent',
                    border: isCurrentSector ? `1px solid ${info.color}30` : '1px solid transparent',
                  }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: index === 0 ? '#F6C100' : 
                                  index === 1 ? '#C0C0C0' : 
                                  index === 2 ? '#CD7F32' : 'rgba(255,255,255,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: 700,
                      color: index < 3 ? '#000' : palette.muted,
                      flexShrink: 0,
                    }}>
                      {index + 1}
                    </div>
                    <span style={{
                      flex: 1,
                      fontSize: '12px',
                      color: palette.paper,
                      fontWeight: isCurrentSector ? 600 : 400,
                    }}>
                      {item.sector}
                      {isCurrentSector && (
                        <span style={{
                          marginLeft: '6px',
                          fontSize: '9px',
                          padding: '1px 6px',
                          borderRadius: '8px',
                          background: `${info.color}20`,
                          color: info.color,
                          fontWeight: 600,
                        }}>
                          Votre secteur
                        </span>
                      )}
                    </span>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: info.color,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}>
                      {item.total}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer avec recommandations */}
        <div style={{
          marginTop: '1.25rem',
          padding: '10px 14px',
          borderRadius: '8px',
          background: `${scoreInfo.color}08`,
          border: `1px solid ${scoreInfo.color}20`,
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
        }}>
          <Sparkles size={14} color={scoreInfo.color} style={{ marginTop: '2px', flexShrink: 0 }} />
          <div>
            <div style={{
              fontSize: '11.5px',
              color: scoreInfo.color,
              fontWeight: 600,
              marginBottom: '2px',
            }}>
              Recommandation IA
            </div>
            <div style={{ fontSize: '11.5px', color: palette.muted, lineHeight: 1.5 }}>
              {totalScore >= 80 && 'Votre performance ESG est excellente. Maintenez vos efforts et partagez vos bonnes pratiques.'}
              {totalScore >= 65 && totalScore < 80 && 'Bonne performance ESG. Concentrez-vous sur les piliers les plus faibles pour progresser.'}
              {totalScore >= 50 && totalScore < 65 && 'Performance moyenne. Un plan d\'amélioration ESG pourrait renforcer votre position.'}
              {totalScore >= 35 && totalScore < 50 && 'Performance faible. Priorisez les actions sur les piliers Environmental et Social.'}
              {totalScore < 35 && 'Performance critique. Un audit ESG complet est recommandé.'}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 0.8s linear infinite;
        }
      `}</style>
    </div>
  );
}