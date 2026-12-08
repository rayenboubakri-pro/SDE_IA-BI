// app/src/components/investisseur/EconomicIntelligence/AnomalyDetector.jsx
import { useState } from 'react';
import { AlertTriangle, AlertCircle, CheckCircle, Bell, Eye, EyeOff } from 'lucide-react';
import { palette } from '../../../config/theme';

export default function AnomalyDetector({ anomalies }) {
  const [showAll, setShowAll] = useState(false);

  if (!anomalies || anomalies.length === 0) {
    return (
      <div style={{
        padding: '1.5rem',
        background: 'rgba(52, 211, 153, 0.05)',
        borderRadius: '8px',
        border: `1px solid ${palette.positive}30`,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <CheckCircle size={24} color={palette.positive} />
        <div>
          <div style={{ color: palette.paper, fontSize: '16px', fontWeight: 500 }}>Aucune anomalie détectée</div>
          <div style={{ color: palette.muted, fontSize: '13px' }}>
            Le système IA surveille en permanence les données économiques
          </div>
        </div>
        <Bell size={18} color={palette.muted} style={{ marginLeft: 'auto' }} />
      </div>
    );
  }

  const displayAnomalies = showAll ? anomalies : anomalies.slice(0, 3);

  return (
    <div style={{
      padding: '1.5rem',
      background: 'rgba(248, 113, 113, 0.03)',
      borderRadius: '8px',
      border: `1px solid ${palette.negative}30`,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={20} color={palette.negative} />
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '18px',
            color: palette.paper,
            margin: 0,
          }}>
            Détections IA - {anomalies.length} anomalie(s)
          </h3>
        </div>
        <button
          onClick={() => setShowAll(!showAll)}
          style={{
            padding: '4px 12px',
            borderRadius: '4px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          {showAll ? <EyeOff size={14} /> : <Eye size={14} />}
          {showAll ? 'Voir moins' : 'Voir tout'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {displayAnomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '6px',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${palette.hairline}`,
              display: 'flex',
              alignItems: 'start',
              gap: '12px',
            }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: `${anomaly.severity === 'critical' ? palette.negative : palette.negative}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              {anomaly.severity === 'critical' ? (
                <AlertCircle size={16} color={palette.negative} />
              ) : (
                <AlertTriangle size={16} color={palette.negative} />
              )}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
              }}>
                <span style={{ color: palette.paper, fontSize: '14px', fontWeight: 500 }}>
                  {anomaly.title}
                </span>
                <span style={{
                  fontSize: '10px',
                  padding: '1px 10px',
                  borderRadius: '10px',
                  background: anomaly.severity === 'critical' 
                    ? `${palette.negative}30` 
                    : `${palette.negative}15`,
                  color: palette.negative,
                }}>
                  {anomaly.severity}
                </span>
                <span style={{
                  fontSize: '10px',
                  color: palette.muted,
                }}>
                  {anomaly.timestamp || 'À l\'instant'}
                </span>
              </div>
              <div style={{ color: palette.muted, fontSize: '13px', marginTop: '4px' }}>
                {anomaly.description}
              </div>
              {anomaly.impact && (
                <div style={{
                  marginTop: '6px',
                  fontSize: '12px',
                  color: palette.muted,
                  padding: '4px 10px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '4px',
                }}>
                  ⚠️ Impact: {anomaly.impact}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {anomalies.length > 3 && !showAll && (
        <div style={{
          textAlign: 'center',
          marginTop: '0.75rem',
          color: palette.muted,
          fontSize: '12px',
        }}>
          + {anomalies.length - 3} autre(s) anomalie(s)
        </div>
      )}
    </div>
  );
}