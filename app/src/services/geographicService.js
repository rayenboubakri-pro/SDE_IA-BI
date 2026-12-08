// app/src/services/geographicService.js
import L from 'leaflet';

// Configuration des icônes Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Couleurs par secteur
export const SECTEUR_COLORS = {
  tic: '#34d399',
  industrie: '#60a5fa',
  agroalimentaire: '#34d399',
  tourisme: '#f472b6',
  services: '#fbbf24',
  finance: '#8b5cf6',
  commerce: '#f97316',
  sante: '#ec4899',
  education: '#06b6d4',
  construction: '#f59e0b',
  transport: '#3b82f6',
  energie: '#f97316',
  textile: '#a78bfa',
  peche: '#38bdf8',
  minier: '#f87171'
};

// Coordonnées des gouvernorats (centres)
export const GOVERNORAT_COORDS = {
  tunis: { lat: 36.8065, lng: 10.1815, nom: 'Tunis' },
  ariana: { lat: 36.8601, lng: 10.1930, nom: 'Ariana' },
  ben_arous: { lat: 36.7500, lng: 10.2167, nom: 'Ben Arous' },
  manouba: { lat: 36.8086, lng: 10.0972, nom: 'Manouba' },
  nabeul: { lat: 36.4561, lng: 10.7376, nom: 'Nabeul' },
  zaghouan: { lat: 36.4029, lng: 10.1429, nom: 'Zaghouan' },
  bizerte: { lat: 37.2744, lng: 9.8739, nom: 'Bizerte' },
  beja: { lat: 36.7256, lng: 9.1819, nom: 'Béja' },
  jendouba: { lat: 36.5011, lng: 8.7800, nom: 'Jendouba' },
  kef: { lat: 36.1820, lng: 8.7140, nom: 'Kef' },
  siliana: { lat: 36.0833, lng: 9.3667, nom: 'Siliana' },
  kairouan: { lat: 35.6711, lng: 10.1006, nom: 'Kairouan' },
  kasserine: { lat: 35.1675, lng: 8.8364, nom: 'Kasserine' },
  sidi_bouzid: { lat: 35.0383, lng: 9.4858, nom: 'Sidi Bouzid' },
  sfax: { lat: 34.7406, lng: 10.7603, nom: 'Sfax' },
  gafsa: { lat: 34.4250, lng: 8.7842, nom: 'Gafsa' },
  tozeur: { lat: 33.9197, lng: 8.1336, nom: 'Tozeur' },
  kebili: { lat: 33.7042, lng: 8.9689, nom: 'Kebili' },
  gabes: { lat: 33.8814, lng: 10.0981, nom: 'Gabès' },
  medenine: { lat: 33.3547, lng: 10.5053, nom: 'Medenine' },
  tataouine: { lat: 32.9292, lng: 10.4517, nom: 'Tataouine' },
  mahdia: { lat: 35.5047, lng: 11.0622, nom: 'Mahdia' },
  sousse: { lat: 35.8250, lng: 10.6360, nom: 'Sousse' },
  el_kef: { lat: 36.1820, lng: 8.7140, nom: 'El Kef' }
};

// ✅ GeoJSON local simplifié de la Tunisie (frontières approximatives)
export const TUNISIA_GEOJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Tunisie' },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [9.5, 37.2],
          [10.2, 37.3],
          [11.0, 37.2],
          [11.5, 37.0],
          [11.8, 36.8],
          [11.5, 36.5],
          [11.2, 36.2],
          [11.0, 36.0],
          [10.8, 35.8],
          [10.5, 35.5],
          [10.2, 35.2],
          [10.0, 35.0],
          [9.8, 34.8],
          [9.5, 34.5],
          [9.2, 34.2],
          [9.0, 34.0],
          [8.8, 33.8],
          [8.5, 33.5],
          [8.2, 33.2],
          [8.0, 33.0],
          [7.8, 32.8],
          [7.5, 32.5],
          [7.2, 32.2],
          [7.0, 32.0],
          [6.8, 32.2],
          [6.5, 32.5],
          [6.5, 33.0],
          [6.5, 33.5],
          [6.8, 34.0],
          [7.0, 34.5],
          [7.2, 35.0],
          [7.5, 35.5],
          [7.8, 36.0],
          [8.0, 36.5],
          [8.5, 37.0],
          [9.0, 37.2],
          [9.5, 37.2]
        ]]
      }
    }
  ]
};

// Fonction pour obtenir les données GeoJSON
export const fetchTunisiaGeoJSON = async () => {
  try {
    // ✅ Retourner directement les données locales
    return TUNISIA_GEOJSON;
  } catch (error) {
    console.error('Erreur fetch GeoJSON:', error);
    // ✅ Retourner les données locales en cas d'erreur
    return TUNISIA_GEOJSON;
  }
};

// Fonction pour générer une position aléatoire dans un rayon
export const getRandomPosition = (centerLat, centerLng, radius = 0.05) => {
  const lat = centerLat + (Math.random() - 0.5) * radius;
  const lng = centerLng + (Math.random() - 0.5) * radius;
  return { lat, lng };
};

// Créer un marqueur personnalisé
export const createCustomMarker = (color, size = 12) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border: 2px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      transition: all 0.3s;
      cursor: pointer;
    "></div>`,
    iconSize: [size, size],
    iconAnchor: [size/2, size/2],
    popupAnchor: [0, -size/2]
  });
};

// Créer un marqueur de cluster personnalisé
export const createClusterMarker = (count, color) => {
  return L.divIcon({
    className: 'cluster-marker',
    html: `<div style="
      width: 36px;
      height: 36px;
      background: ${color};
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 700;
      border: 2px solid white;
      box-shadow: 0 2px 12px rgba(0,0,0,0.3);
      cursor: pointer;
    ">${count}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });
};