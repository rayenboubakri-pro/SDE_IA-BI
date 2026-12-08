// app/src/components/entreprise/services/BusinessHealth/HealthForm.jsx
import { useState } from 'react';
import { X, Plus, CheckCircle } from 'lucide-react';
import { palette } from '../../../../config/theme';

const INDICATOR_CATEGORIES = {
  financier: [
    { key: 'ca_annuel', label: 'Chiffre d\'affaires annuel (TND)', type: 'number' },
    { key: 'croissance_ca', label: 'Croissance du CA (%)', type: 'number' },
    { key: 'marge_nette', label: 'Marge bénéficiaire nette (%)', type: 'number' },
    { key: 'liquidite', label: 'Ratio de liquidité', type: 'number' },
    { key: 'endettement', label: 'Taux d\'endettement (%)', type: 'number' },
    { key: 'benefice_net', label: 'Bénéfice net (TND)', type: 'number' }
  ],
  competitivite: [
    { key: 'nb_concurrents', label: 'Nombre de concurrents', type: 'number' },
    { key: 'part_marche', label: 'Part de marché (%)', type: 'number' },
    { key: 'positionnement', label: 'Positionnement (0-100)', type: 'number' },
    { key: 'differentiation', label: 'Différenciation (0-100)', type: 'number' }
  ],
  innovation: [
    { key: 'produits_nouveaux', label: 'Nouveaux produits lancés', type: 'number' },
    { key: 'rd_budget', label: 'Budget R&D (TND)', type: 'number' },
    { key: 'brevets', label: 'Nombre de brevets', type: 'number' },
    { key: 'innovation_products', label: 'Innovation produits (0-100)', type: 'number' },
    { key: 'budget_formation', label: 'Budget formation (TND)', type: 'number' }
  ],
  notoriete: [
    { key: 'presence_digitale', label: 'Présence digitale (0-100)', type: 'number' },
    { key: 'reseaux_sociaux', label: 'Réseaux sociaux (followers)', type: 'number' },
    { key: 'notoriete_marque', label: 'Notoriété de marque (0-100)', type: 'number' },
    { key: 'couverture_mediatique', label: 'Couverture médiatique (0-100)', type: 'number' },
    { key: 'partenariats', label: 'Partenariats stratégiques', type: 'number' }
  ]
};

export default function HealthForm({ profileId, onSave, onCancel, existingIndicators }) {
  const [values, setValues] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('financier');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (key, value) => {
    setValues(prev => ({ ...prev, [key]: parseFloat(value) || 0 }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      const entries = Object.entries(values);
      for (const [key, value] of entries) {
        if (value && value > 0) {
          await onSave({ indicateur: key, valeur: value });
        }
      }
      setSuccess(true);
      setValues({});
      setTimeout(() => {
        setSuccess(false);
        onCancel();
      }, 1500);
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
    } finally {
      setSaving(false);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      financier: '#34d399',
      competitivite: '#60a5fa',
      innovation: '#a78bfa',
      notoriete: '#f472b6'
    };
    return colors[category] || palette.teal;
  };

  const currentIndicators = INDICATOR_CATEGORIES[selectedCategory] || [];
  const existingKeys = existingIndicators.map(i => i.indicateur);

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1rem'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Plus size={20} color={palette.teal} />
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '16px',
            fontWeight: 600,
            color: palette.paper
          }}>
            Ajouter des indicateurs
          </span>
        </div>
        <button
          onClick={onCancel}
          style={{
            padding: '4px 8px',
            borderRadius: '4px',
            border: 'none',
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Catégories */}
      <div style={{
        display: 'flex',
        gap: '6px',
        marginBottom: '1rem',
        flexWrap: 'wrap'
      }}>
        {Object.keys(INDICATOR_CATEGORIES).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: `1px solid ${selectedCategory === cat ? getCategoryColor(cat) : palette.hairline}`,
              background: selectedCategory === cat ? `${getCategoryColor(cat)}15` : 'transparent',
              color: selectedCategory === cat ? getCategoryColor(cat) : palette.muted,
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: selectedCategory === cat ? 600 : 400,
              transition: 'all 0.3s',
              textTransform: 'capitalize'
            }}
          >
            {cat === 'financier' && '💰 '}
            {cat === 'competitivite' && '🏆 '}
            {cat === 'innovation' && '💡 '}
            {cat === 'notoriete' && '📣 '}
            {cat}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.75rem'
        }}>
          {currentIndicators.map((ind) => {
            const isExisting = existingKeys.includes(ind.key);
            const value = values[ind.key] || '';
            return (
              <div key={ind.key} style={{ opacity: isExisting ? 0.5 : 1 }}>
                <label style={{
                  color: palette.muted,
                  fontSize: '11px',
                  display: 'block',
                  marginBottom: '2px'
                }}>
                  {ind.label}
                  {isExisting && (
                    <span style={{
                      color: palette.positive,
                      fontSize: '9px',
                      marginLeft: '4px'
                    }}>
                      ✅ Déjà renseigné
                    </span>
                  )}
                </label>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => handleChange(ind.key, e.target.value)}
                  disabled={isExisting}
                  placeholder={ind.label}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: `1px solid ${palette.hairline}`,
                    background: isExisting ? 'rgba(255,255,255,0.03)' : palette.ink,
                    color: palette.paper,
                    fontSize: '13px',
                    outline: 'none',
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    transition: 'all 0.3s'
                  }}
                />
              </div>
            );
          })}
        </div>

        <div style={{
          display: 'flex',
          gap: '0.75rem',
          marginTop: '1.25rem',
          paddingTop: '1rem',
          borderTop: `1px solid ${palette.hairline}`
        }}>
          <button
            type="submit"
            disabled={saving || Object.keys(values).length === 0}
            style={{
              padding: '8px 24px',
              borderRadius: '6px',
              border: 'none',
              background: saving || Object.keys(values).length === 0 ? palette.hairline : 'linear-gradient(135deg, #34d399, #059669)',
              color: saving || Object.keys(values).length === 0 ? palette.muted : 'white',
              cursor: saving || Object.keys(values).length === 0 ? 'default' : 'pointer',
              fontSize: '13px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.3s'
            }}
          >
            {saving ? (
              <>⏳ Sauvegarde...</>
            ) : success ? (
              <>✅ Enregistré !</>
            ) : (
              <>💾 Enregistrer</>
            )}
          </button>
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: `1px solid ${palette.hairline}`,
              background: 'transparent',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '13px',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = palette.negative;
              e.currentTarget.style.color = palette.negative;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.color = palette.muted;
            }}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}