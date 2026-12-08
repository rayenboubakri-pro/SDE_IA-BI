// app/src/components/entreprise/services/ESGBenchmark.jsx
import React, { useState, useEffect, useMemo } from 'react';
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
  Search,
  Filter,
  Building2,
  Trophy,
  Eye,
  ArrowUp,
  ArrowDown,
  Minus,
  MapPin,
  Calendar,
} from 'lucide-react';
import { palette } from '../../../config/theme';
import esgService from '../../../services/esgService';

// Couleurs des piliers ESG
const PILLAR_COLORS = {
  environmental: '#22C55E',
  social: '#3B82F6',
  governance: '#F6C100',
};

// ============================================================
// Composant Badge de grade
// ============================================================
function GradeBadge({ score, size = 'sm' }) {
  const info = esgService.getScoreLabel(score);
  const sizeMap = {
    xs: { fontSize: '9px', padding: '1px 6px' },
    sm: { fontSize: '10px', padding: '2px 8px' },
    md: { fontSize: '11px', padding: '3px 10px' },
    lg: { fontSize: '13px', padding: '4px 12px' },
  };
  
  return (
    <span style={{
      ...sizeMap[size],
      borderRadius: '12px',
      background: `${info.color}20`,
      color: info.color,
      fontWeight: 700,
      fontFamily: "'Space Grotesk', sans-serif",
      display: 'inline-flex',
      alignItems: 'center',
      gap: '3px',
    }}>
      {info.grade} • {score}
    </span>
  );
}

// ============================================================
// Composant Barre de progression
// ============================================================
function MiniBar({ value, color, max = 100 }) {
  const percentage = Math.min(100, (value / max) * 100);
  return (
    <div style={{
      width: '100%',
      height: '4px',
      borderRadius: '2px',
      background: 'rgba(255,255,255,0.06)',
      overflow: 'hidden',
    }}>
      <div style={{
        width: `${percentage}%`,
        height: '100%',
        background: color,
        borderRadius: '2px',
        transition: 'width 0.8s ease',
      }} />
    </div>
  );
}

// ============================================================
// Ligne d'entreprise (liste)
// ============================================================
function CompanyRow({ company, rank, isCurrentUser = false, onSelect }) {
  const total = Math.round((
    (Number(company.environmental_score) || 0) +
    (Number(company.social_score) || 0) +
    (Number(company.governance_score) || 0)
  ) / 3);
  
  const info = esgService.getScoreLabel(total);
  const isTop3 = rank <= 3;

  return (
    <div
      onClick={() => onSelect && onSelect(company)}
      style={{
        display: 'grid',
        gridTemplateColumns: '36px 2fr 1fr 1fr 1fr 80px 100px',
        gap: '12px',
        alignItems: 'center',
        padding: '12px 14px',
        borderRadius: '10px',
        background: isCurrentUser 
          ? `${info.color}10` 
          : 'rgba(255,255,255,0.02)',
        border: `1px solid ${isCurrentUser ? info.color + '40' : palette.hairline}`,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = isCurrentUser 
          ? `${info.color}15` 
          : 'rgba(255,255,255,0.04)';
        e.currentTarget.style.transform = 'translateX(2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = isCurrentUser 
          ? `${info.color}10` 
          : 'rgba(255,255,255,0.02)';
        e.currentTarget.style.transform = 'translateX(0)';
      }}
    >
      {/* Rang */}
      <div style={{
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        background: rank === 1 ? '#F6C100' : 
                    rank === 2 ? '#C0C0C0' : 
                    rank === 3 ? '#CD7F32' : 
                    'rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '11px',
        fontWeight: 700,
        color: rank <= 3 ? '#000' : palette.muted,
        fontFamily: "'Space Grotesk', sans-serif",
      }}>
        {rank}
      </div>

      {/* Entreprise */}
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontSize: '13px',
          fontWeight: isCurrentUser ? 600 : 500,
          color: palette.paper,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {company.company_name}
          {isCurrentUser && (
            <span style={{
              fontSize: '8px',
              padding: '1px 6px',
              borderRadius: '8px',
              background: `${info.color}20`,
              color: info.color,
              fontWeight: 600,
              flexShrink: 0,
            }}>
              VOUS
            </span>
          )}
        </div>
        <div style={{
          fontSize: '10px',
          color: palette.muted,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginTop: '2px',
        }}>
          <MapPin size={9} />
          {company.sector || 'N/A'}
          {company.year && (
            <>
              <span>•</span>
              <Calendar size={9} />
              {company.year}
            </>
          )}
        </div>
      </div>

      {/* Environnemental */}
      <div>
        <div style={{
          fontSize: '10px',
          color: PILLAR_COLORS.environmental,
          fontWeight: 600,
          marginBottom: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          <Leaf size={10} />
          {Number(company.environmental_score) || 0}
        </div>
        <MiniBar 
          value={Number(company.environmental_score) || 0} 
          color={PILLAR_COLORS.environmental} 
        />
      </div>

      {/* Social */}
      <div>
        <div style={{
          fontSize: '10px',
          color: PILLAR_COLORS.social,
          fontWeight: 600,
          marginBottom: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          <Users size={10} />
          {Number(company.social_score) || 0}
        </div>
        <MiniBar 
          value={Number(company.social_score) || 0} 
          color={PILLAR_COLORS.social} 
        />
      </div>

      {/* Gouvernance */}
      <div>
        <div style={{
          fontSize: '10px',
          color: PILLAR_COLORS.governance,
          fontWeight: 600,
          marginBottom: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          <Scale size={10} />
          {Number(company.governance_score) || 0}
        </div>
        <MiniBar 
          value={Number(company.governance_score) || 0} 
          color={PILLAR_COLORS.governance} 
        />
      </div>

      {/* Score total */}
      <div style={{
        textAlign: 'right',
        fontFamily: "'Space Grotesk', sans-serif",
      }}>
        <div style={{
          fontSize: '18px',
          fontWeight: 700,
          color: info.color,
        }}>
          {total}
        </div>
      </div>

      {/* Grade */}
      <div style={{ textAlign: 'right' }}>
        <GradeBadge score={total} size="sm" />
      </div>
    </div>
  );
}

// ============================================================
// Composant principal
// ============================================================
export default function ESGBenchmark({ companyName = null, companyKey = null }) {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [allCompanies, setAllCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [currentCompany, setCurrentCompany] = useState(null);
  const [selectedSector, setSelectedSector] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('total');
  const [sortOrder, setSortOrder] = useState('desc');
  const [sectors, setSectors] = useState([]);
  const [sectorStats, setSectorStats] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);

  // ============================================================
  // Chargement des données
  // ============================================================
  useEffect(() => {
    loadData();
  }, [companyName, companyKey]);

  const loadData = async () => {
    setLoading(true);
    try {
      // 1. Récupérer toutes les entreprises
      const all = await esgService.fetchAllESG();
      setAllCompanies(all || []);

      // 2. Trouver l'entreprise actuelle
      let current = null;
      if (companyKey) {
        const data = await esgService.getESGByCompanyKey(companyKey);
        current = data && data.length > 0 ? data[0] : null;
      } else if (companyName) {
        current = await esgService.getESGByCompanyName(companyName);
      }
      
      // Si pas trouvée, prendre la première
      if (!current && all && all.length > 0) {
        current = all[0];
      }
      setCurrentCompany(current);

      // 3. Extraire les secteurs uniques
      const uniqueSectors = [...new Set(
        (all || [])
          .map(c => c.sector)
          .filter(s => s && s.trim())
      )].sort();
      setSectors(uniqueSectors);

      // 4. Statistiques par secteur
      const sectorStatsData = await esgService.getSectorAverages();
      setSectorStats(sectorStatsData || []);

    } catch (error) {
      console.error('Erreur chargement benchmark ESG:', error);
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

  // ============================================================
  // Filtrage + Tri
  // ============================================================
  const computedCompanies = useMemo(() => {
    let result = [...allCompanies];

    // Filtrer par secteur
    if (selectedSector !== 'all') {
      result = result.filter(c => c.sector === selectedSector);
    }

    // Filtrer par recherche
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.company_name?.toLowerCase().includes(q) ||
        c.sector?.toLowerCase().includes(q)
      );
    }

    // Calculer le score total et trier
    result = result.map(c => ({
      ...c,
      _total: Math.round((
        (Number(c.environmental_score) || 0) +
        (Number(c.social_score) || 0) +
        (Number(c.governance_score) || 0)
      ) / 3),
    }));

    result.sort((a, b) => {
      let aVal, bVal;
      
      switch (sortBy) {
        case 'environmental':
          aVal = Number(a.environmental_score) || 0;
          bVal = Number(b.environmental_score) || 0;
          break;
        case 'social':
          aVal = Number(a.social_score) || 0;
          bVal = Number(b.social_score) || 0;
          break;
        case 'governance':
          aVal = Number(a.governance_score) || 0;
          bVal = Number(b.governance_score) || 0;
          break;
        case 'name':
          return sortOrder === 'asc'
            ? (a.company_name || '').localeCompare(b.company_name || '')
            : (b.company_name || '').localeCompare(a.company_name || '');
        case 'total':
        default:
          aVal = a._total;
          bVal = b._total;
      }
      
      return sortOrder === 'desc' ? bVal - aVal : aVal - bVal;
    });

    return result;
  }, [allCompanies, selectedSector, searchQuery, sortBy, sortOrder]);

  // ============================================================
  // Rang de l'entreprise actuelle
  // ============================================================
  const currentRank = useMemo(() => {
    if (!currentCompany || !allCompanies.length) return null;
    
    const sorted = [...allCompanies].map(c => ({
      ...c,
      _total: Math.round((
        (Number(c.environmental_score) || 0) +
        (Number(c.social_score) || 0) +
        (Number(c.governance_score) || 0)
      ) / 3),
    })).sort((a, b) => b._total - a._total);

    const index = sorted.findIndex(c => c.company_name === currentCompany.company_name);
    return {
      rank: index + 1,
      total: sorted.length,
      percentile: Math.round(((sorted.length - index) / sorted.length) * 100),
    };
  }, [currentCompany, allCompanies]);

  // ============================================================
  // Statistiques globales
  // ============================================================
  const globalStats = useMemo(() => {
    if (!allCompanies.length) return null;
    
    const totals = allCompanies.map(c => ({
      env: Number(c.environmental_score) || 0,
      soc: Number(c.social_score) || 0,
      gov: Number(c.governance_score) || 0,
    }));
    
    const count = totals.length;
    const sumEnv = totals.reduce((s, t) => s + t.env, 0);
    const sumSoc = totals.reduce((s, t) => s + t.soc, 0);
    const sumGov = totals.reduce((s, t) => s + t.gov, 0);
    
    return {
      count,
      avgEnv: Math.round(sumEnv / count),
      avgSoc: Math.round(sumSoc / count),
      avgGov: Math.round(sumGov / count),
      avgTotal: Math.round((sumEnv + sumSoc + sumGov) / (count * 3)),
      maxTotal: Math.max(...totals.map(t => Math.round((t.env + t.soc + t.gov) / 3))),
      minTotal: Math.min(...totals.map(t => Math.round((t.env + t.soc + t.gov) / 3))),
    };
  }, [allCompanies]);

  // ============================================================
  // Comparaison entreprise actuelle vs moyenne
  // ============================================================
  const comparison = useMemo(() => {
    if (!currentCompany || !globalStats) return null;
    
    const current = {
      env: Number(currentCompany.environmental_score) || 0,
      soc: Number(currentCompany.social_score) || 0,
      gov: Number(currentCompany.governance_score) || 0,
    };
    const total = Math.round((current.env + current.soc + current.gov) / 3);
    
    return {
      environmental: current.env - globalStats.avgEnv,
      social: current.soc - globalStats.avgSoc,
      governance: current.gov - globalStats.avgGov,
      total: total - globalStats.avgTotal,
    };
  }, [currentCompany, globalStats]);

  // ============================================================
  // LOADING
  // ============================================================
  if (loading) {
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '3rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}>
        <div style={{
          width: 34,
          height: 34,
          borderRadius: '50%',
          border: `2.5px solid ${palette.hairline}`,
          borderTopColor: '#22C55E',
          animation: 'spin 0.75s linear infinite',
        }} />
        <p style={{ color: palette.muted, fontSize: '13px' }}>
          Chargement du benchmark ESG…
        </p>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // ============================================================
  // VUE PRINCIPALE
  // ============================================================
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* ========================================================
          HEADER
          ======================================================== */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '1.5rem',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.25rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #22C55E, #3B82F6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
            }}>
              <Trophy size={22} color="white" />
            </div>
            <div>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '18px',
                fontWeight: 700,
                color: palette.paper,
                margin: 0,
              }}>
                Benchmark ESG
              </h2>
              <p style={{ fontSize: '12px', color: palette.muted, margin: '2px 0 0 0' }}>
                Comparez votre performance aux autres entreprises
              </p>
            </div>
          </div>
          
          <button
            onClick={handleRefresh}
            disabled={refreshing}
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
            <RefreshCw size={14} className={refreshing ? 'spin' : ''} />
            Actualiser
          </button>
        </div>

        {/* Stats globales */}
        {globalStats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '0.75rem',
          }}>
            <div style={{
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
            }}>
              <div style={{ fontSize: '10px', color: palette.muted, marginBottom: '4px' }}>
                Entreprises analysées
              </div>
              <div style={{
                fontSize: '20px',
                fontWeight: 700,
                color: palette.paper,
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {globalStats.count}
              </div>
            </div>

            <div style={{
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
            }}>
              <div style={{ fontSize: '10px', color: palette.muted, marginBottom: '4px' }}>
                Score moyen
              </div>
              <div style={{
                fontSize: '20px',
                fontWeight: 700,
                color: esgService.getScoreLabel(globalStats.avgTotal).color,
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {globalStats.avgTotal}
              </div>
            </div>

            <div style={{
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
            }}>
              <div style={{ fontSize: '10px', color: palette.muted, marginBottom: '4px' }}>
                Meilleur score
              </div>
              <div style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#F6C100',
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {globalStats.maxTotal}
              </div>
            </div>

            <div style={{
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
            }}>
              <div style={{ fontSize: '10px', color: palette.muted, marginBottom: '4px' }}>
                Secteurs couverts
              </div>
              <div style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#3B82F6',
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {sectors.length}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================
          MA POSITION
          ======================================================== */}
      {currentCompany && currentRank && comparison && (
        <div style={{
          background: palette.inkElevated,
          border: `1px solid ${palette.hairline}`,
          borderRadius: '14px',
          padding: '1.5rem',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '1.25rem',
          }}>
            <Target size={16} color="#F6C100" />
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '15px',
              fontWeight: 600,
              color: palette.paper,
              margin: 0,
            }}>
              Votre position
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
          }}>
            {/* Rang */}
            <div style={{
              padding: '1.25rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(246, 193, 0, 0.08), rgba(106, 27, 154, 0.05))',
              border: `1px solid rgba(246, 193, 0, 0.2)`,
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '11px', color: palette.muted, marginBottom: '8px' }}>
                Classement global
              </div>
              <div style={{
                fontSize: '42px',
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                color: '#F6C100',
                lineHeight: 1,
              }}>
                #{currentRank.rank}
              </div>
              <div style={{ fontSize: '11px', color: palette.muted, marginTop: '4px' }}>
                sur {currentRank.total} entreprises
              </div>
              <div style={{
                marginTop: '10px',
                padding: '3px 10px',
                borderRadius: '12px',
                background: 'rgba(246, 193, 0, 0.15)',
                color: '#F6C100',
                fontSize: '10px',
                fontWeight: 600,
                display: 'inline-block',
              }}>
                Top {100 - currentRank.percentile + 1}%
              </div>
            </div>

            {/* Comparaison avec la moyenne */}
            <div style={{
              padding: '1.25rem',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
            }}>
              <div style={{ fontSize: '11px', color: palette.muted, marginBottom: '10px' }}>
                Écart vs moyenne
              </div>
              
              {[
                { label: 'Environnemental', value: comparison.environmental, color: PILLAR_COLORS.environmental, icon: Leaf },
                { label: 'Social', value: comparison.social, color: PILLAR_COLORS.social, icon: Users },
                { label: 'Gouvernance', value: comparison.governance, color: PILLAR_COLORS.governance, icon: Scale },
              ].map((item) => {
                const Icon = item.icon;
                const isPositive = item.value > 0;
                const isNeutral = item.value === 0;
                
                return (
                  <div key={item.label} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '4px 0',
                    fontSize: '11px',
                  }}>
                    <Icon size={11} color={item.color} />
                    <span style={{ color: palette.muted, flex: 1 }}>{item.label}</span>
                    <span style={{
                      fontWeight: 700,
                      color: isNeutral ? palette.muted : 
                             isPositive ? '#22C55E' : '#F87171',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '3px',
                    }}>
                      {isNeutral ? <Minus size={10} /> :
                       isPositive ? <ArrowUp size={10} /> : 
                       <ArrowDown size={10} />}
                      {isPositive ? '+' : ''}{item.value}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Score total */}
            <div style={{
              padding: '1.25rem',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '11px', color: palette.muted, marginBottom: '8px' }}>
                Score global
              </div>
              <div style={{
                fontSize: '42px',
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                color: esgService.getScoreLabel(
                  Math.round((
                    (Number(currentCompany.environmental_score) || 0) +
                    (Number(currentCompany.social_score) || 0) +
                    (Number(currentCompany.governance_score) || 0)
                  ) / 3)
                ).color,
                lineHeight: 1,
              }}>
                {Math.round((
                  (Number(currentCompany.environmental_score) || 0) +
                  (Number(currentCompany.social_score) || 0) +
                  (Number(currentCompany.governance_score) || 0)
                ) / 3)}
              </div>
              <div style={{ marginTop: '10px' }}>
                <GradeBadge 
                  score={Math.round((
                    (Number(currentCompany.environmental_score) || 0) +
                    (Number(currentCompany.social_score) || 0) +
                    (Number(currentCompany.governance_score) || 0)
                  ) / 3)} 
                  size="md" 
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          FILTRES
          ======================================================== */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '1rem 1.25rem',
      }}>
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          {/* Recherche */}
          <div style={{
            flex: '1 1 200px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 14px',
            borderRadius: '8px',
            border: `1px solid ${palette.hairline}`,
            background: palette.ink,
            minWidth: '200px',
          }}>
            <Search size={14} color={palette.muted} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une entreprise…"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: palette.paper,
                fontSize: '12.5px',
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
            />
          </div>

          {/* Filtre secteur */}
          <select
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: `1px solid ${palette.hairline}`,
              background: palette.ink,
              color: palette.paper,
              fontSize: '12.5px',
              outline: 'none',
              fontFamily: "'IBM Plex Sans', sans-serif",
              cursor: 'pointer',
            }}
          >
            <option value="all">Tous les secteurs ({sectors.length})</option>
            {sectors.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* Tri */}
          <select
            value={`${sortBy}_${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('_');
              setSortBy(field);
              setSortOrder(order);
            }}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: `1px solid ${palette.hairline}`,
              background: palette.ink,
              color: palette.paper,
              fontSize: '12.5px',
              outline: 'none',
              fontFamily: "'IBM Plex Sans', sans-serif",
              cursor: 'pointer',
            }}
          >
            <option value="total_desc">Score global ↓</option>
            <option value="total_asc">Score global ↑</option>
            <option value="environmental_desc">Environnemental ↓</option>
            <option value="social_desc">Social ↓</option>
            <option value="governance_desc">Gouvernance ↓</option>
            <option value="name_asc">Nom (A-Z)</option>
            <option value="name_desc">Nom (Z-A)</option>
          </select>

          <span style={{
            fontSize: '11px',
            color: palette.muted,
            padding: '4px 10px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.03)',
          }}>
            {computedCompanies.length} résultats
          </span>
        </div>
      </div>

      {/* ========================================================
          LISTE DES ENTREPRISES
          ======================================================== */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        overflow: 'hidden',
      }}>
        {/* Header de la liste */}
        <div style={{
          padding: '1rem 1.25rem',
          borderBottom: `1px solid ${palette.hairline}`,
          display: 'grid',
          gridTemplateColumns: '36px 2fr 1fr 1fr 1fr 80px 100px',
          gap: '12px',
          alignItems: 'center',
          fontSize: '10px',
          color: palette.muted,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          fontWeight: 600,
        }}>
          <span>#</span>
          <span>Entreprise</span>
          <span style={{ color: PILLAR_COLORS.environmental }}>
            <Leaf size={10} style={{ display: 'inline', marginRight: '4px' }} />
            Env.
          </span>
          <span style={{ color: PILLAR_COLORS.social }}>
            <Users size={10} style={{ display: 'inline', marginRight: '4px' }} />
            Soc.
          </span>
          <span style={{ color: PILLAR_COLORS.governance }}>
            <Scale size={10} style={{ display: 'inline', marginRight: '4px' }} />
            Gov.
          </span>
          <span style={{ textAlign: 'right' }}>Total</span>
          <span style={{ textAlign: 'right' }}>Grade</span>
        </div>

        {/* Liste */}
        <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {computedCompanies.length === 0 ? (
            <div style={{
              padding: '3rem',
              textAlign: 'center',
              color: palette.muted,
            }}>
              <AlertTriangle size={32} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
              <p style={{ fontSize: '13px' }}>
                Aucune entreprise ne correspond à vos critères
              </p>
            </div>
          ) : (
            computedCompanies.map((company, index) => (
              <CompanyRow
                key={company.id || index}
                company={company}
                rank={index + 1}
                isCurrentUser={currentCompany?.company_name === company.company_name}
                onSelect={setSelectedCompany}
              />
            ))
          )}
        </div>
      </div>

      {/* ========================================================
          STATS PAR SECTEUR
          ======================================================== */}
      {sectorStats && sectorStats.length > 0 && (
        <div style={{
          background: palette.inkElevated,
          border: `1px solid ${palette.hairline}`,
          borderRadius: '14px',
          padding: '1.5rem',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '1.25rem',
          }}>
            <BarChart3 size={16} color="#3B82F6" />
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '15px',
              fontWeight: 600,
              color: palette.paper,
              margin: 0,
            }}>
              Performance par secteur
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sectorStats.map((sector, index) => {
              const info = esgService.getScoreLabel(sector.total);
              const isCurrentSector = currentCompany?.sector === sector.sector;
              
              return (
                <div key={sector.sector} style={{
                  display: 'grid',
                  gridTemplateColumns: '30px 2fr 1fr 80px',
                  gap: '12px',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  background: isCurrentSector ? `${info.color}08` : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${isCurrentSector ? info.color + '30' : palette.hairline}`,
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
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
                  }}>
                    {index + 1}
                  </div>

                  <div>
                    <div style={{
                      fontSize: '12.5px',
                      color: palette.paper,
                      fontWeight: isCurrentSector ? 600 : 400,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}>
                      {sector.sector}
                      {isCurrentSector && (
                        <span style={{
                          fontSize: '8px',
                          padding: '1px 6px',
                          borderRadius: '8px',
                          background: `${info.color}20`,
                          color: info.color,
                          fontWeight: 600,
                        }}>
                          VOTRE SECTEUR
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '10px', color: palette.muted, marginTop: '2px' }}>
                      {sector.count} entreprise{sector.count > 1 ? 's' : ''}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ flex: 1 }}>
                      <MiniBar value={sector.environmental} color={PILLAR_COLORS.environmental} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <MiniBar value={sector.social} color={PILLAR_COLORS.social} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <MiniBar value={sector.governance} color={PILLAR_COLORS.governance} />
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <GradeBadge score={sector.total} size="sm" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL DÉTAIL ENTREPRISE
          ======================================================== */}
      {selectedCompany && (
        <div
          onClick={() => setSelectedCompany(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1000,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '600px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: palette.inkElevated,
              border: `1px solid ${palette.hairline}`,
              borderRadius: '16px',
              padding: '1.75rem',
            }}
          >
            {(() => {
              const total = Math.round((
                (Number(selectedCompany.environmental_score) || 0) +
                (Number(selectedCompany.social_score) || 0) +
                (Number(selectedCompany.governance_score) || 0)
              ) / 3);
              const info = esgService.getScoreLabel(total);
              
              return (
                <>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.5rem',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: `linear-gradient(135deg, ${info.color}, ${info.color}dd)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Building2 size={24} color="white" />
                      </div>
                      <div>
                        <h3 style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: '17px',
                          fontWeight: 600,
                          color: palette.paper,
                          margin: 0,
                        }}>
                          {selectedCompany.company_name}
                        </h3>
                        <p style={{ fontSize: '12px', color: palette.muted, margin: '2px 0 0 0' }}>
                          {selectedCompany.sector || 'Secteur non spécifié'}
                          {selectedCompany.year && ` • ${selectedCompany.year}`}
                        </p>
                      </div>
                    </div>
                    <GradeBadge score={total} size="lg" />
                  </div>

                  {/* Score global */}
                  <div style={{
                    textAlign: 'center',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    background: `${info.color}08`,
                    border: `1px solid ${info.color}30`,
                    marginBottom: '1.5rem',
                  }}>
                    <div style={{ fontSize: '11px', color: palette.muted, marginBottom: '8px' }}>
                      Score ESG Global
                    </div>
                    <div style={{
                      fontSize: '56px',
                      fontWeight: 700,
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: info.color,
                      lineHeight: 1,
                    }}>
                      {total}
                    </div>
                    <div style={{ 
                      fontSize: '13px', 
                      color: info.color, 
                      marginTop: '8px',
                      fontWeight: 600,
                    }}>
                      {info.label}
                    </div>
                  </div>

                  {/* Détails par pilier */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { 
                        label: 'Performance Environnementale', 
                        value: Number(selectedCompany.environmental_score) || 0,
                        color: PILLAR_COLORS.environmental,
                        icon: Leaf,
                      },
                      { 
                        label: 'Performance Sociale', 
                        value: Number(selectedCompany.social_score) || 0,
                        color: PILLAR_COLORS.social,
                        icon: Users,
                      },
                      { 
                        label: 'Gouvernance', 
                        value: Number(selectedCompany.governance_score) || 0,
                        color: PILLAR_COLORS.governance,
                        icon: Scale,
                      },
                    ].map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div key={pillar.label} style={{
                          padding: '1rem',
                          borderRadius: '10px',
                          background: 'rgba(255,255,255,0.02)',
                          border: `1px solid ${palette.hairline}`,
                        }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '8px',
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <Icon size={14} color={pillar.color} />
                              <span style={{ fontSize: '12.5px', color: palette.paper }}>
                                {pillar.label}
                              </span>
                            </div>
                            <span style={{
                              fontSize: '18px',
                              fontWeight: 700,
                              color: pillar.color,
                              fontFamily: "'Space Grotesk', sans-serif",
                            }}>
                              {pillar.value}
                            </span>
                          </div>
                          <MiniBar value={pillar.value} color={pillar.color} />
                        </div>
                      );
                    })}
                  </div>

                  {/* Bouton fermer */}
                  <button
                    onClick={() => setSelectedCompany(null)}
                    style={{
                      marginTop: '1.5rem',
                      width: '100%',
                      padding: '10px',
                      borderRadius: '8px',
                      border: `1px solid ${palette.hairline}`,
                      background: 'transparent',
                      color: palette.muted,
                      cursor: 'pointer',
                      fontSize: '12.5px',
                      fontWeight: 500,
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
                    Fermer
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      )}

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