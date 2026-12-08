// app/src/components/entreprise/services/RegionalOpportunities/RegionalMap.jsx
import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, GeoJSON } from 'react-leaflet';
import { MapPin, Building2, Users, DollarSign, Calendar } from 'lucide-react';
import { palette } from '../../../../config/theme';
import { 
  SECTEUR_COLORS, 
  GOVERNORAT_COORDS, 
  getRandomPosition,
  createCustomMarker,
  createClusterMarker,
  fetchTunisiaGeoJSON
} from '../../../../services/geographicService';
import L from 'leaflet';

export default function RegionalMap({ 
  entreprises = [], 
  selectedSecteur = 'all',
  selectedGovernorat = null,
  onSelectGovernorat = () => {},
  onSelectEntreprise = () => {},
  loading = false 
}) {
  const [geoData, setGeoData] = useState(null);
  const mapRef = useRef(null);

  // Charger le GeoJSON de la Tunisie
  useEffect(() => {
    const loadGeoJSON = async () => {
      try {
        const data = await fetchTunisiaGeoJSON();
        if (data) {
          console.log('✅ GeoJSON chargé avec succès');
          setGeoData(data);
        }
      } catch (error) {
        console.error('❌ Erreur chargement GeoJSON:', error);
      }
    };
    loadGeoJSON();
  }, []);

  // ✅ Vérifier que entreprises est un tableau
  const safeEntreprises = Array.isArray(entreprises) ? entreprises : [];
  
  console.log('📊 Entreprises reçues:', safeEntreprises.length);

  // Filtrer les entreprises
  const filteredEntreprises = safeEntreprises.filter(ent => {
    const secteurMatch = !selectedSecteur || selectedSecteur === 'all' || ent.secteur === selectedSecteur;
    const governoratMatch = !selectedGovernorat || ent.gouvernorat === selectedGovernorat;
    return secteurMatch && governoratMatch;
  });

  console.log('🎯 Entreprises filtrées:', filteredEntreprises.length);

  // Grouper les entreprises par gouvernorat
  const getEntreprisesByGovernorat = () => {
    const groups = {};
    filteredEntreprises.forEach(ent => {
      const govKey = ent.gouvernorat?.toLowerCase() || 'unknown';
      if (!groups[govKey]) {
        groups[govKey] = [];
      }
      groups[govKey].push(ent);
    });
    return groups;
  };

  const governoratGroups = getEntreprisesByGovernorat();

  // Obtenir la couleur d'un secteur
  const getSecteurColor = (secteur) => {
    return SECTEUR_COLORS[secteur?.toLowerCase()] || '#6A1B9A';
  };

  // Obtenir le label d'un secteur
  const getSecteurLabel = (secteur) => {
    const labels = {
      tic: 'TIC & Digital',
      industrie: 'Industrie',
      agroalimentaire: 'Agroalimentaire',
      tourisme: 'Tourisme',
      services: 'Services',
      finance: 'Finance',
      commerce: 'Commerce',
      sante: 'Santé',
      education: 'Éducation',
      construction: 'Construction',
      transport: 'Transport',
      energie: 'Énergie',
      textile: 'Textile',
      peche: 'Pêche',
      minier: 'Mines'
    };
    return labels[secteur?.toLowerCase()] || secteur || 'Secteur';
  };

  // Créer un popup pour une entreprise
  const createPopupContent = (entreprise) => {
    const secteurColor = getSecteurColor(entreprise.secteur);
    const secteurLabel = getSecteurLabel(entreprise.secteur);
    const govNom = GOVERNORAT_COORDS[entreprise.gouvernorat?.toLowerCase()]?.nom || entreprise.gouvernorat || 'Localisation';
    
    return `
      <div style="font-family: 'IBM Plex Sans', sans-serif; min-width: 200px; max-width: 280px; padding: 4px;">
        <div style="font-weight: 700; font-size: 16px; color: #1a1a2e; margin-bottom: 4px;">
          ${entreprise.nom || 'Entreprise'}
        </div>
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 8px;">
          <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: ${secteurColor};"></span>
          <span style="font-size: 13px; color: #666;">${secteurLabel}</span>
        </div>
        <div style="font-size: 12px; color: #666; line-height: 1.6;">
          <div>📍 ${govNom}</div>
          <div>👥 ${entreprise.employes || 'N/A'} employés</div>
          ${entreprise.ca ? `<div>💰 ${new Intl.NumberFormat('fr-FR').format(entreprise.ca)} TND</div>` : ''}
          ${entreprise.description ? `<div style="margin-top: 4px; font-size: 11px; color: #999;">${entreprise.description}</div>` : ''}
        </div>
        <button 
          onclick="window.selectEntreprise('${entreprise.id}')"
          style="
            margin-top: 8px;
            padding: 4px 12px;
            background: ${secteurColor};
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            width: 100%;
          "
        >
          Voir les détails
        </button>
      </div>
    `;
  };

  // Créer les marqueurs pour les entreprises
  const createMarkers = () => {
    const markers = [];
    const groups = getEntreprisesByGovernorat();

    Object.entries(groups).forEach(([govId, entreprisesList]) => {
      // Trouver les coordonnées du gouvernorat
      let coords = GOVERNORAT_COORDS[govId];
      
      // Si le gouvernorat n'est pas trouvé, essayer de trouver par nom
      if (!coords) {
        const found = Object.entries(GOVERNORAT_COORDS).find(
          ([key, val]) => val.nom?.toLowerCase() === govId?.toLowerCase()
        );
        if (found) coords = found[1];
      }
      
      if (!coords) {
        console.warn(`⚠️ Coordonnées non trouvées pour: ${govId}`);
        return;
      }

      const radius = 0.03 * Math.min(3, entreprisesList.length);

      entreprisesList.forEach((ent) => {
        const pos = getRandomPosition(coords.lat, coords.lng, radius);
        const color = getSecteurColor(ent.secteur);
        markers.push({
          id: ent.id,
          lat: pos.lat,
          lng: pos.lng,
          content: createPopupContent(ent),
          color: color,
          entreprise: ent
        });
      });
    });

    return markers;
  };

  const markers = createMarkers();

  // Script pour la sélection d'entreprise
  useEffect(() => {
    window.selectEntreprise = (id) => {
      const ent = safeEntreprises.find(e => e.id === id);
      if (ent) onSelectEntreprise(ent);
    };
    return () => { delete window.selectEntreprise; };
  }, [safeEntreprises, onSelectEntreprise]);

  // ✅ Message si pas d'entreprises
  if (!loading && safeEntreprises.length === 0) {
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '12px',
        padding: '2rem',
        textAlign: 'center',
        color: palette.muted,
        minHeight: '500px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <MapPin size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
        <p style={{ fontSize: '16px', color: palette.paper }}>Aucune entreprise trouvée</p>
        <p style={{ fontSize: '13px', marginTop: '0.5rem' }}>
          Ajustez vos filtres ou ajoutez des entreprises
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '12px',
        padding: '2rem',
        textAlign: 'center',
        color: palette.muted,
        minHeight: '500px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '3px solid transparent',
          borderTopColor: '#f472b6',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ marginTop: '1rem' }}>Chargement de la carte...</p>
      </div>
    );
  }

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '12px',
      padding: '1rem',
      minHeight: '500px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* En-tête */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '0.75rem',
        padding: '0 0.5rem',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <MapPin size={18} color="#f472b6" />
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '14px',
            fontWeight: 600,
            color: palette.paper
          }}>
            Carte des entreprises
          </span>
          <span style={{
            fontSize: '11px',
            color: palette.muted,
            background: 'rgba(255,255,255,0.04)',
            padding: '2px 10px',
            borderRadius: '12px'
          }}>
            {filteredEntreprises.length} entreprises
          </span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '10px',
          color: palette.muted,
          flexWrap: 'wrap'
        }}>
          {Object.entries(SECTEUR_COLORS).slice(0, 5).map(([key, color]) => (
            <span key={key} style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: color }} />
              {getSecteurLabel(key)}
            </span>
          ))}
          {Object.keys(SECTEUR_COLORS).length > 5 && (
            <span style={{ opacity: 0.6 }}>+{Object.keys(SECTEUR_COLORS).length - 5}</span>
          )}
        </div>
      </div>

      {/* Carte Leaflet */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '420px',
        borderRadius: '8px',
        overflow: 'hidden'
      }}>
        <MapContainer
          ref={mapRef}
          center={[34.5, 9.5]}
          zoom={7}
          style={{ height: '100%', width: '100%', background: palette.ink }}
          zoomControl={false}
        >
          <ZoomControl position="bottomright" />
          
          {/* Fond de carte */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; CartoDB'
            minZoom={6}
            maxZoom={10}
          />

          {/* GeoJSON de la Tunisie */}
          {geoData && (
            <GeoJSON
              data={geoData}
              style={{
                color: '#6A1B9A',
                weight: 2,
                fillColor: 'rgba(106, 27, 154, 0.05)',
                fillOpacity: 0.3
              }}
            />
          )}

          {/* Marqueurs des entreprises */}
          {markers.map((marker) => (
            <Marker
              key={marker.id}
              position={[marker.lat, marker.lng]}
              icon={createCustomMarker(marker.color)}
              eventHandlers={{
                click: () => {
                  const ent = safeEntreprises.find(e => e.id === marker.id);
                  if (ent) onSelectEntreprise(ent);
                }
              }}
            >
              <Popup
                className="custom-popup"
                closeButton={false}
                maxWidth={300}
                minWidth={200}
              >
                <div dangerouslySetInnerHTML={{ __html: marker.content }} />
              </Popup>
            </Marker>
          ))}

          {/* Clusters par gouvernorat */}
          {Object.entries(governoratGroups).map(([govId, entreprisesList]) => {
            if (entreprisesList.length < 2) return null;
            
            let coords = GOVERNORAT_COORDS[govId];
            if (!coords) {
              const found = Object.entries(GOVERNORAT_COORDS).find(
                ([key, val]) => val.nom?.toLowerCase() === govId?.toLowerCase()
              );
              if (found) coords = found[1];
            }
            
            if (!coords) return null;

            return (
              <Marker
                key={`cluster-${govId}`}
                position={[coords.lat, coords.lng]}
                icon={createClusterMarker(entreprisesList.length, '#6A1B9A')}
                eventHandlers={{
                  click: () => onSelectGovernorat(govId)
                }}
              >
                <Popup>
                  <div style={{ textAlign: 'center', padding: '4px' }}>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>
                      {coords.nom || govId}
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {entreprisesList.length} entreprises
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      <style>{`
        .leaflet-container {
          background: ${palette.ink};
        }
        .leaflet-popup-content-wrapper {
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        .leaflet-popup-tip {
          background: white;
        }
        .leaflet-control-zoom {
          border: none !important;
        }
        .leaflet-control-zoom a {
          background: ${palette.inkElevated} !important;
          color: ${palette.paper} !important;
          border-color: ${palette.hairline} !important;
        }
        .leaflet-control-zoom a:hover {
          background: ${palette.hairline} !important;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}