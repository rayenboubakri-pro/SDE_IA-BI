// app/src/components/BudgetDigital/BudgetResult.jsx
import { useState } from 'react';
import {
  Download,
  Share2,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle
} from 'lucide-react';
import { palette } from '../../config/theme';

export default function BudgetResult({ result, formData, onContinue, onBack }) {
  const [expanded, setExpanded] = useState(true);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  if (!result) return null;

  return (
    <div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
        padding: '1.25rem',
        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.05), rgba(245, 158, 11, 0.02))',
        borderRadius: '10px',
        border: `1px solid ${palette.hairline}`,
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color="#f59e0b" />
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              color: palette.paper,
              fontWeight: 700,
            }}>
              Votre devis personnalisé
            </span>
          </div>
          <div style={{ fontSize: '12px', color: palette.muted, marginTop: '4px' }}>
            {formData?.nom_entreprise} • {new Date().toLocaleDateString('fr-FR')}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <Download size={14} /> PDF
          </button>
          <button style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <Share2 size={14} /> Partager
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr 1fr',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}>
        <div style={{
          padding: '1rem',
          background: palette.inkElevated,
          borderRadius: '8px',
          border: `1px solid ${palette.hairline}`,
          textAlign: 'center',
        }}>
          <div style={{ color: palette.muted, fontSize: '11px' }}>Budget estimé</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#f59e0b', fontFamily: "'Space Grotesk', sans-serif" }}>
            {formatPrice(result.totalTTC)}
          </div>
          <div style={{ color: palette.muted, fontSize: '10px' }}>TTC</div>
        </div>

        <div style={{
          padding: '1rem',
          background: palette.inkElevated,
          borderRadius: '8px',
          border: `1px solid ${palette.hairline}`,
          textAlign: 'center',
        }}>
          <div style={{ color: palette.muted, fontSize: '11px' }}>Délai estimé</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#fbbf24', fontFamily: "'Space Grotesk', sans-serif" }}>
            {result.duree}
          </div>
          <div style={{ color: palette.muted, fontSize: '10px' }}>jours</div>
        </div>

        <div style={{
          padding: '1rem',
          background: palette.inkElevated,
          borderRadius: '8px',
          border: `1px solid ${palette.hairline}`,
          textAlign: 'center',
        }}>
          <div style={{ color: palette.muted, fontSize: '11px' }}>Complexité</div>
          <div style={{
            fontSize: '20px',
            fontWeight: 700,
            color: result.complexity.label === 'Complexe' ? '#f87171' :
                   result.complexity.label === 'Moyen' ? '#fbbf24' : '#34d399',
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            {result.complexity.label}
          </div>
        </div>

        <div style={{
          padding: '1rem',
          background: palette.inkElevated,
          borderRadius: '8px',
          border: `1px solid ${palette.hairline}`,
          textAlign: 'center',
        }}>
          <div style={{ color: palette.muted, fontSize: '11px' }}>Confiance IA</div>
          <div style={{
            fontSize: '20px',
            fontWeight: 700,
            color: result.confidence.color,
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            {result.confidence.value}%
          </div>
        </div>
      </div>

      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "8px",
        marginBottom: '1rem',
        overflow: 'hidden',
      }}>
        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '1rem 1.25rem',
            background: 'transparent',
            border: 'none',
            color: palette.paper,
            cursor: 'pointer',
            fontFamily: "'IBM Plex Sans', sans-serif",
          }}
        >
          <span style={{ fontWeight: 600, fontSize: '15px' }}>📋 Détail du devis</span>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expanded && (
          <div style={{ padding: '0 1.25rem 1.25rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${palette.hairline}` }}>
                  <th style={{ textAlign: 'left', padding: '8px 0', color: palette.muted, fontWeight: 500 }}>Poste</th>
                  <th style={{ textAlign: 'right', padding: '8px 0', color: palette.muted, fontWeight: 500 }}>Montant</th>
                </tr>
              </thead>
              <tbody>
                {result.details.map((item, index) => (
                  <tr key={index} style={{
                    borderBottom: index < result.details.length - 1 ? `1px solid ${palette.hairline}` : 'none'
                  }}>
                    <td style={{ padding: '8px 0', color: palette.paper }}>
                      {item.label}
                      <div style={{ fontSize: '10px', color: palette.muted }}>{item.description}</div>
                    </td>
                    <td style={{ padding: '8px 0', textAlign: 'right', color: palette.paper, fontWeight: 500 }}>
                      {formatPrice(item.price)}
                    </td>
                  </tr>
                ))}
                <tr style={{ borderTop: `2px solid ${palette.hairline}` }}>
                  <td style={{ padding: '12px 0', fontWeight: 600, color: palette.paper }}>Sous-total</td>
                  <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: 600, color: palette.paper }}>
                    {formatPrice(result.subtotal)}
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '8px 0', color: palette.muted }}>TVA (19%)</td>
                  <td style={{ padding: '8px 0', textAlign: 'right', color: palette.muted }}>{formatPrice(result.tva)}</td>
                </tr>
                <tr>
                  <td style={{ padding: '8px 0', fontWeight: 700, color: '#f59e0b', fontSize: '16px' }}>Total TTC</td>
                  <td style={{ padding: '8px 0', textAlign: 'right', fontWeight: 700, color: '#f59e0b', fontSize: '16px' }}>
                    {formatPrice(result.totalTTC)}
                  </td>
                </tr>
              </tbody>
            </table>
            
            {result.economie && (
              <div style={{
                marginTop: '12px',
                padding: '10px 14px',
                background: 'rgba(52, 211, 153, 0.1)',
                borderRadius: '6px',
                border: `1px solid ${palette.positive}30`,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <CheckCircle size={16} color={palette.positive} />
                <span style={{ color: palette.positive, fontSize: '13px' }}>💰 {result.economie}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button
          onClick={onBack}
          style={{
            padding: '12px 24px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
            fontSize: '14px',
            fontFamily: "'IBM Plex Sans', sans-serif",
          }}
        >
          ← Retour
        </button>

        <button
          onClick={onContinue}
          style={{
            flex: 1,
            padding: '12px 24px',
            borderRadius: '6px',
            border: 'none',
            background: `linear-gradient(135deg, #f59e0b, #d97706)`,
            color: 'white',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 600,
            fontFamily: "'IBM Plex Sans', sans-serif",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          Prendre rendez-vous <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}