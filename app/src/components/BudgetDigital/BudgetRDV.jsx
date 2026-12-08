// app/src/components/BudgetDigital/BudgetRDV.jsx
import { useState } from 'react';
import {
  Calendar,
  Clock,
  Phone,
  Video,
  MapPin,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { palette } from '../../config/theme';

export default function BudgetRDV({ onSubmit, onBack }) {
  const [rdvData, setRdvData] = useState({
    type: 'visio',
    date: '',
    heure: '',
    agree_terms: false
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setRdvData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!rdvData.date) newErrors.date = 'Date requise';
    if (!rdvData.heure) newErrors.heure = 'Heure requise';
    if (!rdvData.agree_terms) newErrors.agree_terms = 'Veuillez accepter';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(rdvData);
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '1.5rem',
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: `linear-gradient(135deg, #7c3aed, #4f46e5)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Calendar size={20} color="white" />
        </div>
        <div>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '22px',
            color: palette.paper,
            margin: 0,
          }}>
            Planifiez votre rendez-vous
          </h2>
          <p style={{ color: palette.muted, fontSize: '13px', margin: '2px 0 0 0' }}>
            Choisissez le créneau qui vous convient
          </p>
        </div>
      </div>

      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "12px",
        padding: "2rem",
      }}>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ color: palette.muted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>
              Type de rendez-vous
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
              {[
                { value: 'appel', icon: Phone, label: 'Appel' },
                { value: 'visio', icon: Video, label: 'Visio' },
                { value: 'rencontre', icon: MapPin, label: 'Rencontre' }
              ].map((option) => {
                const Icon = option.icon;
                const isSelected = rdvData.type === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleChange('type', option.value)}
                    style={{
                      padding: '1rem',
                      borderRadius: '8px',
                      border: `2px solid ${isSelected ? '#f59e0b' : palette.hairline}`,
                      background: isSelected ? 'rgba(245, 158, 11, 0.1)' : 'rgba(255,255,255,0.02)',
                      cursor: 'pointer',
                      textAlign: 'center',
                    }}
                  >
                    <Icon size={24} color={isSelected ? '#f59e0b' : palette.muted} />
                    <div style={{ color: isSelected ? '#f59e0b' : palette.paper, fontSize: '14px', fontWeight: 500, marginTop: '4px' }}>
                      {option.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ color: palette.muted, fontSize: '13px', display: 'block', marginBottom: '4px' }}>
                Date *
              </label>
              <input
                type="date"
                value={rdvData.date}
                min={getTomorrowDate()}
                onChange={(e) => handleChange('date', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  border: `1px solid ${errors.date ? palette.negative : palette.hairline}`,
                  background: palette.ink,
                  color: palette.paper,
                  fontSize: '14px',
                  outline: 'none',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                }}
              />
              {errors.date && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.date}</p>}
            </div>

            <div>
              <label style={{ color: palette.muted, fontSize: '13px', display: 'block', marginBottom: '4px' }}>
                Heure *
              </label>
              <input
                type="time"
                value={rdvData.heure}
                min="08:00"
                max="18:00"
                onChange={(e) => handleChange('heure', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  border: `1px solid ${errors.heure ? palette.negative : palette.hairline}`,
                  background: palette.ink,
                  color: palette.paper,
                  fontSize: '14px',
                  outline: 'none',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                }}
              />
              {errors.heure && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.heure}</p>}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'start', gap: '10px', marginBottom: '1.5rem' }}>
            <input
              type="checkbox"
              checked={rdvData.agree_terms}
              onChange={(e) => handleChange('agree_terms', e.target.checked)}
              style={{ marginTop: '2px', accentColor: '#f59e0b', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <div>
              <span style={{ color: palette.paper, fontSize: '13px' }}>
                Je confirme être disponible à la date et heure choisies
              </span>
              {errors.agree_terms && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.agree_terms}</p>}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button
              type="button"
              onClick={onBack}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 24px',
                borderRadius: '6px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '14px',
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
            >
              <ArrowLeft size={16} /> Retour
            </button>

            <button
              type="submit"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 32px',
                borderRadius: '6px',
                border: 'none',
                background: `linear-gradient(135deg, #f59e0b, #d97706)`,
                color: 'white',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 600,
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
            >
              Confirmer <ArrowRight size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}