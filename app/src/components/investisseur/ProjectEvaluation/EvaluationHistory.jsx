// app/src/components/investisseur/ProjectEvaluation/EvaluationHistory.jsx
import { useState } from 'react';
import { 
  History, 
  Eye, 
  Trash2, 
  Calendar, 
  TrendingUp, 
  TrendingDown,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react';
import { palette } from '../../../config/theme';

export default function EvaluationHistory({ history, onSelect, onClose }) {
  const [deleting, setDeleting] = useState(null);

  const getLevelIcon = (level) => {
    if (level === 'Excellent' || level === 'Bon') return CheckCircle;
    return AlertCircle;
  };

  const getLevelColor = (level) => {
    if (level === 'Excellent') return '#34d399';
    if (level === 'Bon') return '#fbbf24';
    if (level === 'Moyen') return '#f59e0b';
    return '#f87171';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (history.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '3rem',
        background: palette.inkElevated,
        borderRadius: '12px',
        border: `1px solid ${palette.hairline}`,
      }}>
        <History size={48} color={palette.muted} />
        <h3 style={{ color: palette.paper, marginTop: '1rem' }}>
          Aucune évaluation enregistrée
        </h3>
        <p style={{ color: palette.muted, fontSize: '14px' }}>
          Commencez une nouvelle évaluation pour voir l'historique ici.
        </p>
        <button
          onClick={onClose}
          style={{
            marginTop: '1rem',
            padding: '8px 24px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
          }}
        >
          Retour
        </button>
      </div>
    );
  }

  return (
    <div style={{
      background: palette.inkElevated,
      borderRadius: '12px',
      border: `1px solid ${palette.hairline}`,
      padding: '1.5rem',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <History size={20} color={palette.teal} />
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '18px',
            color: palette.paper,
            margin: 0,
          }}>
            Historique des évaluations
          </h3>
          <span style={{
            fontSize: '11px',
            padding: '2px 10px',
            borderRadius: '12px',
            background: 'rgba(45, 212, 191, 0.1)',
            color: palette.teal,
          }}>
            {history.length}
          </span>
        </div>
        <button
          onClick={onClose}
          style={{
            padding: '4px 8px',
            borderRadius: '4px',
            border: 'none',
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {history.map((item) => {
          const Icon = getLevelIcon(item.level);
          const color = getLevelColor(item.level);
          
          return (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'rgba(255,255,255,0.02)',
                transition: 'all 0.3s',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: `${color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Icon size={16} color={color} />
                </div>
                <div>
                  <div style={{ color: palette.paper, fontSize: '14px', fontWeight: 500 }}>
                    {item.project_name}
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '11px',
                    color: palette.muted,
                    flexWrap: 'wrap',
                  }}>
                    <span>{item.sector}</span>
                    <span>•</span>
                    <span>{item.region}</span>
                    <span>•</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={12} />
                      {formatDate(item.created_at)}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <div style={{
                  padding: '4px 12px',
                  borderRadius: '12px',
                  background: `${color}20`,
                  border: `1px solid ${color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <span style={{ color, fontSize: '14px', fontWeight: 700 }}>
                    {item.score_total}
                  </span>
                  <span style={{ color: palette.muted, fontSize: '10px' }}>/ 100</span>
                </div>
                <button
                  onClick={() => onSelect(item)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: `1px solid ${palette.teal}`,
                    background: 'transparent',
                    color: palette.teal,
                    cursor: 'pointer',
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Eye size={14} /> Voir
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}