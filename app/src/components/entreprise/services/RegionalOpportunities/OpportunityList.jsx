// app/src/components/entreprise/services/RegionalOpportunities/OpportunityList.jsx
import { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  DollarSign, 
  Users, 
  Activity,
  ChevronRight,
  Star,
  Clock
} from 'lucide-react';
import { palette } from '../../../../config/theme';

export default function OpportunityList({ 
  regions, 
  selectedRegion, 
  onSelectRegion,
  loading 
}) {
  const [sortBy, setSortBy] = useState('score');

  if (loading) {
    return (
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        color: palette.muted
      }}>
        <Activity size={32} className="spin" />
        <p style={{ marginTop: '0.5rem' }}>Chargement des opportunités...</p>
      </div>
    );
  }

  if (!regions || regions.length === 0) {
    return (
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        color: palette.muted,
        border: `1px dashed ${palette.hairline}`,
        borderRadius: '8px'
      }}>
        <MapPin size={32} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
        <p>Aucune opportunité régionale disponible</p>
        <p style={{ fontSize: '12px' }}>Les données régionales seront bientôt disponibles</p>
      </div>
    );
  }

  const sortedRegions = [...regions].sort((a, b) => {
    if (sortBy === 'score') return (b.score_opportunite || 0) - (a.score_opportunite || 0);
    if (sortBy === 'pib') return (b.pib || 0) - (a.pib || 0);
    if (sortBy === 'croissance') return (b.croissance || 0) - (a.croissance || 0);
    return 0;
  });

  const getScoreColor = (score) => {
    if (score >= 75) return '#34d399';
    if (score >= 50) return '#f59e0b';
    if (score >= 25) return '#f97316';
    return '#f87171';
  };

  const getScoreLabel = (score) => {
    if (score >= 75) return 'Élevé';
    if (score >= 50) return 'Moyen';
    if (score >= 25) return 'Faible';
    return 'Très faible';
  };

  const formatNumber = (num) => {
    if (!num) return 'N/A';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'k';
    return num.toString();
  };

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '12px',
      padding: '1.5rem'
    }}>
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
          <Star size={20} color="#f472b6" />
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '16px',
            fontWeight: 600,
            color: palette.paper
          }}>
            Classement des régions
          </span>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={() => setSortBy('score')}
            style={{
              padding: '4px 12px',
              borderRadius: '4px',
              border: `1px solid ${sortBy === 'score' ? '#f472b6' : palette.hairline}`,
              background: sortBy === 'score' ? 'rgba(244, 114, 182, 0.1)' : 'transparent',
              color: sortBy === 'score' ? '#f472b6' : palette.muted,
              cursor: 'pointer',
              fontSize: '10px',
              transition: 'all 0.3s'
            }}
          >
            Score
          </button>
          <button
            onClick={() => setSortBy('pib')}
            style={{
              padding: '4px 12px',
              borderRadius: '4px',
              border: `1px solid ${sortBy === 'pib' ? '#f472b6' : palette.hairline}`,
              background: sortBy === 'pib' ? 'rgba(244, 114, 182, 0.1)' : 'transparent',
              color: sortBy === 'pib' ? '#f472b6' : palette.muted,
              cursor: 'pointer',
              fontSize: '10px',
              transition: 'all 0.3s'
            }}
          >
            PIB
          </button>
          <button
            onClick={() => setSortBy('croissance')}
            style={{
              padding: '4px 12px',
              borderRadius: '4px',
              border: `1px solid ${sortBy === 'croissance' ? '#f472b6' : palette.hairline}`,
              background: sortBy === 'croissance' ? 'rgba(244, 114, 182, 0.1)' : 'transparent',
              color: sortBy === 'croissance' ? '#f472b6' : palette.muted,
              cursor: 'pointer',
              fontSize: '10px',
              transition: 'all 0.3s'
            }}
          >
            Croissance
          </button>
        </div>
      </div>

      {/* Liste */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        maxHeight: '400px',
        overflowY: 'auto',
        paddingRight: '4px'
      }}>
        {sortedRegions.map((region, index) => {
          const score = region.score_opportunite || 0;
          const color = getScoreColor(score);
          const isSelected = selectedRegion === region.gouvernorat?.toLowerCase();

          return (
            <div
              key={region.id || index}
              onClick={() => onSelectRegion(region.gouvernorat?.toLowerCase())}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: isSelected ? 'rgba(244, 114, 182, 0.05)' : 'transparent',
                border: `1px solid ${isSelected ? '#f472b6' : 'transparent'}`,
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                  e.currentTarget.style.borderColor = palette.hairline;
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'transparent';
                }
              }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: color,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
                flexShrink: 0
              }}>
                {index + 1}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap'
                }}>
                  <span style={{
                    color: palette.paper,
                    fontSize: '14px',
                    fontWeight: 500
                  }}>
                    {region.gouvernorat || 'N/A'}
                  </span>
                  <span style={{
                    fontSize: '10px',
                    padding: '1px 8px',
                    borderRadius: '10px',
                    background: `${color}15`,
                    color: color
                  }}>
                    {getScoreLabel(score)}
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginTop: '2px',
                  fontSize: '11px',
                  color: palette.muted,
                  flexWrap: 'wrap'
                }}>
                  <span>PIB: {formatNumber(region.pib)} TND</span>
                  <span>•</span>
                  <span>Croissance: {region.croissance || 'N/A'}%</span>
                  <span>•</span>
                  <span>Chômage: {region.chomage || 'N/A'}%</span>
                </div>
              </div>

              <div style={{
                fontSize: '16px',
                fontWeight: 700,
                color: color,
                fontFamily: "'Space Grotesk', sans-serif"
              }}>
                {score}%
              </div>

              <ChevronRight size={16} color={palette.muted} />
            </div>
          );
        })}
      </div>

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