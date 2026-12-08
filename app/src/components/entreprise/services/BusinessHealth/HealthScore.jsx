// app/src/components/entreprise/services/BusinessHealth/HealthScore.jsx
import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw,
  Target,
  Wallet,
  Users,
  Lightbulb,
  Megaphone,
  AlertCircle
} from 'lucide-react';
import { palette } from '../../../../config/theme';

export default function HealthScore({ scores, onRecalculate, loading }) {
  const [expanded, setExpanded] = useState(false);

  const getScoreColor = (score) => {
    if (score >= 75) return '#34d399';
    if (score >= 50) return '#f59e0b';
    if (score > 0) return '#f87171';
    return '#6a6a7a'; // Gris pour score 0
  };

  const getScoreLabel = (score) => {
    if (score >= 75) return 'Excellent';
    if (score >= 60) return 'Bon';
    if (score >= 40) return 'Moyen';
    if (score > 0) return 'À améliorer';
    return 'Non calculé';
  };

  // Utiliser les scores réels ou des valeurs par défaut
  const totalScore = scores?.total ?? 0;
  const financeScore = scores?.finance ?? 0;
  const competitiviteScore = scores?.competitivite ?? 0;
  const innovationScore = scores?.innovation ?? 0;
  const notorieteScore = scores?.notoriete ?? 0;

  const pillars = [
    { 
      key: 'finance', 
      label: 'Financier', 
      icon: Wallet, 
      score: financeScore,
      description: 'CA, Croissance, Marge, Liquidité'
    },
    { 
      key: 'competitivite', 
      label: 'Compétitivité', 
      icon: Users, 
      score: competitiviteScore,
      description: 'Concurrents, Part de marché'
    },
    { 
      key: 'innovation', 
      label: 'Innovation', 
      icon: Lightbulb, 
      score: innovationScore,
      description: 'R&D, Produits, Brevets'
    },
    { 
      key: 'notoriete', 
      label: 'Notoriété', 
      icon: Megaphone, 
      score: notorieteScore,
      description: 'Digital, Réseaux, Partenariats'
    }
  ];

  // Vérifier si des scores ont été calculés
  const hasScores = totalScore > 0 || financeScore > 0 || competitiviteScore > 0 || innovationScore > 0 || notorieteScore > 0;

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1.5rem'
    }}>
      {/* Score global */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: totalScore > 0 
              ? `conic-gradient(${getScoreColor(totalScore)} ${totalScore}%, ${palette.hairline} ${totalScore}%)`
              : palette.hairline,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: palette.inkElevated,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 700,
              color: totalScore > 0 ? getScoreColor(totalScore) : '#6a6a7a'
            }}>
              {totalScore}
            </div>
          </div>
          <div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 700,
              color: palette.paper
            }}>
              Score Global
            </div>
            <div style={{
              color: totalScore > 0 ? getScoreColor(totalScore) : '#6a6a7a',
              fontSize: '13px',
              fontWeight: 500
            }}>
              {getScoreLabel(totalScore)}
            </div>
          </div>
        </div>

        <button
          onClick={onRecalculate}
          disabled={loading}
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: loading ? 'default' : 'pointer',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.borderColor = '#6A1B9A';
              e.currentTarget.style.color = '#6A1B9A';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = palette.hairline;
            e.currentTarget.style.color = palette.muted;
          }}
        >
          <RefreshCw size={14} className={loading ? 'spin' : ''} />
          {loading ? 'Calcul en cours...' : 'Recalculer'}
        </button>
      </div>

      {/* Message si pas de scores */}
      {!hasScores && (
        <div style={{
          padding: '1rem',
          marginBottom: '1rem',
          borderRadius: '8px',
          background: 'rgba(248, 113, 113, 0.05)',
          border: `1px solid rgba(248, 113, 113, 0.2)`,
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <AlertCircle size={18} color="#f87171" />
          <div>
            <div style={{ color: palette.paper, fontSize: '13px', fontWeight: 500 }}>
              Aucun score calculé
            </div>
            <div style={{ color: palette.muted, fontSize: '12px' }}>
              Ajoutez des indicateurs de santé puis cliquez sur "Recalculer"
            </div>
          </div>
        </div>
      )}

      {/* Piliers */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '0.75rem',
        marginTop: hasScores ? '1rem' : '0.5rem'
      }}>
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          const score = pillar.score;
          const color = score > 0 ? getScoreColor(score) : '#6a6a7a';
          const hasScore = score > 0;
          
          return (
            <div
              key={pillar.key}
              style={{
                padding: '1rem',
                borderRadius: '8px',
                background: hasScore ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.01)',
                border: `1px solid ${hasScore ? palette.hairline : 'rgba(255,255,255,0.03)'}`,
                textAlign: 'center',
                transition: 'all 0.3s',
                opacity: hasScore ? 1 : 0.5
              }}
              onMouseEnter={(e) => {
                if (hasScore) {
                  e.currentTarget.style.borderColor = color;
                  e.currentTarget.style.background = `${color}08`;
                }
              }}
              onMouseLeave={(e) => {
                if (hasScore) {
                  e.currentTarget.style.borderColor = palette.hairline;
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                }
              }}
            >
              <Icon size={20} color={color} style={{ marginBottom: '4px' }} />
              <div style={{
                fontSize: '20px',
                fontWeight: 700,
                color: color
              }}>
                {score}
              </div>
              <div style={{
                fontSize: '11px',
                color: palette.muted,
                marginTop: '2px'
              }}>
                {pillar.label}
              </div>
              {!hasScore && (
                <div style={{
                  fontSize: '8px',
                  color: palette.muted,
                  marginTop: '2px',
                  opacity: 0.5
                }}>
                  Non renseigné
                </div>
              )}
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