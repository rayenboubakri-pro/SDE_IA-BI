// app/src/components/entreprise/services/GrowthPlan/index.jsx
import React from 'react';
import { ArrowLeft, Rocket, Target, TrendingUp, Calendar } from 'lucide-react';
import { palette } from '../../../../config/theme';

export default function GrowthPlan({ profileId, onBack }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      padding: "1.5rem",
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      {/* En-tête */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
      }}>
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
            transition: 'all 0.3s',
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
          background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Rocket size={20} color="white" />
        </div>
        <div>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '20px',
            color: palette.paper,
            margin: 0,
          }}>
            Plan de Croissance
          </h2>
          <p style={{
            color: palette.muted,
            fontSize: '12px',
            margin: '2px 0 0 0',
          }}>
            Objectifs, KPIs et timeline personnalisée
          </p>
        </div>
      </div>

      {/* Message d'information */}
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        color: palette.muted,
        border: `1px dashed ${palette.hairline}`,
        borderRadius: '12px',
      }}>
        <Rocket size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
        <h3 style={{ color: palette.paper, marginBottom: '0.5rem' }}>
          Plan de croissance en cours de développement
        </h3>
        <p style={{ maxWidth: '400px', margin: '0 auto' }}>
          Cette fonctionnalité génère un plan de croissance personnalisé avec des phases, des KPIs et un suivi.
        </p>
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'rgba(96, 165, 250, 0.05)',
          borderRadius: '8px',
          border: `1px solid rgba(96, 165, 250, 0.1)`,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: '#60a5fa',
          fontSize: '13px',
        }}>
          <Target size={16} />
          Objectifs financiers, innovation, expansion
          <Calendar size={14} />
        </div>
      </div>
    </div>
  );
}