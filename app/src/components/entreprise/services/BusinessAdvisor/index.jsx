// app/src/components/entreprise/services/BusinessAdvisor/index.jsx
import React from 'react';
import { ArrowLeft, Brain, MessageCircle, Sparkles } from 'lucide-react';
import { palette } from '../../../../config/theme';

export default function BusinessAdvisor({ profileId, onBack }) {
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
          background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Brain size={20} color="white" />
        </div>
        <div>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '20px',
            color: palette.paper,
            margin: 0,
          }}>
            Assistant IA Business Advisor
          </h2>
          <p style={{
            color: palette.muted,
            fontSize: '12px',
            margin: '2px 0 0 0',
          }}>
            Conseils stratégiques personnalisés et analyse SWOT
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
        <Brain size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
        <h3 style={{ color: palette.paper, marginBottom: '0.5rem' }}>
          Assistant IA en cours de développement
        </h3>
        <p style={{ maxWidth: '400px', margin: '0 auto' }}>
          Cette fonctionnalité permet de poser des questions à l'IA avec le contexte de votre entreprise.
        </p>
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'rgba(139, 92, 246, 0.05)',
          borderRadius: '8px',
          border: `1px solid rgba(139, 92, 246, 0.1)`,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: '#8b5cf6',
          fontSize: '13px',
        }}>
          <MessageCircle size={16} />
          Chat interactif avec contexte personnalisé
          <Sparkles size={14} />
        </div>
      </div>
    </div>
  );
}