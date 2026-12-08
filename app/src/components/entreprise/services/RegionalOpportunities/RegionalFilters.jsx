// app/src/components/entreprise/services/RegionalOpportunities/RegionalFilters.jsx
import { useState } from 'react';
import { Filter, X, ChevronDown, Search, MapPin, Building2 } from 'lucide-react';
import { palette } from '../../../../config/theme';
import { SECTEUR_COLORS } from '../../../../services/geographicService';

export default function RegionalFilters({ 
  selectedSecteur, 
  setSelectedSecteur, 
  selectedGovernorat, 
  setSelectedGovernorat,
  searchTerm,
  setSearchTerm,
  onReset,
  secteurs = [],
  gouvernorats = []
}) {
  const [showSecteurDropdown, setShowSecteurDropdown] = useState(false);
  const [showGovernoratDropdown, setShowGovernoratDropdown] = useState(false);

  const getSecteurColor = (secteurId) => {
    return SECTEUR_COLORS[secteurId] || '#6A1B9A';
  };

  const getSecteurLabel = (secteurId) => {
    if (!secteurId || secteurId === 'all') return 'Tous les secteurs';
    const secteur = secteurs.find(s => s.code === secteurId);
    return secteur?.label || secteurId;
  };

  const getGovernoratLabel = (govId) => {
    if (!govId) return 'Tous les gouvernorats';
    const gov = gouvernorats.find(g => g.id === govId || g.code === govId);
    return gov?.nom || govId;
  };

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '12px',
      padding: '1rem 1.25rem',
      marginBottom: '1.5rem'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flexWrap: 'wrap'
        }}>
          <Filter size={16} color="#f472b6" />
          <span style={{
            fontSize: '13px',
            fontWeight: 600,
            color: palette.paper
          }}>
            Filtres
          </span>

          {/* Recherche */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 10px',
            borderRadius: '6px',
            background: palette.ink,
            border: `1px solid ${palette.hairline}`,
            minWidth: '160px'
          }}>
            <Search size={13} color={palette.muted} />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: palette.paper,
                fontSize: '12px',
                width: '100%',
                fontFamily: "'IBM Plex Sans', sans-serif"
              }}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: palette.muted,
                  cursor: 'pointer',
                  padding: '2px'
                }}
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Filtre Secteur */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowSecteurDropdown(!showSecteurDropdown)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 12px',
                borderRadius: '6px',
                background: selectedSecteur && selectedSecteur !== 'all' 
                  ? `${getSecteurColor(selectedSecteur)}15` 
                  : palette.ink,
                border: `1px solid ${selectedSecteur && selectedSecteur !== 'all' ? getSecteurColor(selectedSecteur) : palette.hairline}`,
                color: selectedSecteur && selectedSecteur !== 'all' ? getSecteurColor(selectedSecteur) : palette.muted,
                cursor: 'pointer',
                fontSize: '11px',
                transition: 'all 0.3s'
              }}
            >
              <Building2 size={13} />
              {getSecteurLabel(selectedSecteur)}
              <ChevronDown size={11} />
            </button>

            {showSecteurDropdown && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 4px)',
                left: 0,
                minWidth: '170px',
                maxHeight: '200px',
                overflowY: 'auto',
                background: palette.inkElevated,
                border: `1px solid ${palette.hairline}`,
                borderRadius: '8px',
                padding: '4px',
                boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
                zIndex: 10
              }}>
                <button
                  onClick={() => {
                    setSelectedSecteur('all');
                    setShowSecteurDropdown(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    background: !selectedSecteur || selectedSecteur === 'all' 
                      ? 'rgba(244, 114, 182, 0.1)' 
                      : 'transparent',
                    border: 'none',
                    color: !selectedSecteur || selectedSecteur === 'all' ? '#f472b6' : palette.paper,
                    cursor: 'pointer',
                    fontSize: '11px'
                  }}
                >
                  Tous les secteurs
                </button>
                {secteurs.map((secteur) => (
                  <button
                    key={secteur.id || secteur.code}
                    onClick={() => {
                      setSelectedSecteur(secteur.code || secteur.id);
                      setShowSecteurDropdown(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      width: '100%',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      background: selectedSecteur === (secteur.code || secteur.id) 
                        ? `${getSecteurColor(secteur.code || secteur.id)}15` 
                        : 'transparent',
                      border: 'none',
                      color: selectedSecteur === (secteur.code || secteur.id) 
                        ? getSecteurColor(secteur.code || secteur.id) 
                        : palette.paper,
                      cursor: 'pointer',
                      fontSize: '11px'
                    }}
                  >
                    <span style={{
                      display: 'inline-block',
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: getSecteurColor(secteur.code || secteur.id)
                    }} />
                    {secteur.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Filtre Gouvernorat */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowGovernoratDropdown(!showGovernoratDropdown)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 12px',
                borderRadius: '6px',
                background: selectedGovernorat ? 'rgba(244, 114, 182, 0.1)' : palette.ink,
                border: `1px solid ${selectedGovernorat ? '#f472b6' : palette.hairline}`,
                color: selectedGovernorat ? '#f472b6' : palette.muted,
                cursor: 'pointer',
                fontSize: '11px',
                transition: 'all 0.3s'
              }}
            >
              <MapPin size={13} />
              {getGovernoratLabel(selectedGovernorat)}
              <ChevronDown size={11} />
            </button>

            {showGovernoratDropdown && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 4px)',
                left: 0,
                minWidth: '170px',
                maxHeight: '200px',
                overflowY: 'auto',
                background: palette.inkElevated,
                border: `1px solid ${palette.hairline}`,
                borderRadius: '8px',
                padding: '4px',
                boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
                zIndex: 10
              }}>
                <button
                  onClick={() => {
                    setSelectedGovernorat(null);
                    setShowGovernoratDropdown(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    background: !selectedGovernorat ? 'rgba(244, 114, 182, 0.1)' : 'transparent',
                    border: 'none',
                    color: !selectedGovernorat ? '#f472b6' : palette.paper,
                    cursor: 'pointer',
                    fontSize: '11px'
                  }}
                >
                  Tous les gouvernorats
                </button>
                {gouvernorats.map((gov) => (
                  <button
                    key={gov.id || gov.code}
                    onClick={() => {
                      setSelectedGovernorat(gov.id || gov.code);
                      setShowGovernoratDropdown(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      width: '100%',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      background: selectedGovernorat === (gov.id || gov.code) 
                        ? 'rgba(244, 114, 182, 0.1)' 
                        : 'transparent',
                      border: 'none',
                      color: selectedGovernorat === (gov.id || gov.code) ? '#f472b6' : palette.paper,
                      cursor: 'pointer',
                      fontSize: '11px'
                    }}
                  >
                    {gov.nom}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Reset */}
        {(selectedSecteur && selectedSecteur !== 'all' || selectedGovernorat || searchTerm) && (
          <button
            onClick={onReset}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '5px 12px',
              borderRadius: '6px',
              border: `1px solid ${palette.hairline}`,
              background: 'transparent',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '11px',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#f87171';
              e.currentTarget.style.color = '#f87171';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.color = palette.muted;
            }}
          >
            <X size={12} /> Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
}