// app/src/components/investisseur/EconomicIntelligence/SmartMap.jsx
import { useState } from 'react';
import { MapPin, TrendingUp, TrendingDown, Brain } from 'lucide-react';
import { palette } from '../../../config/theme';

const REGIONS = [
  { id: 'tunis', name: 'Tunis', x: 45, y: 45, value: 92, growth: 6.5, gdp: 32.5, jobs: 12500 },
  { id: 'sfax', name: 'Sfax', x: 65, y: 70, value: 78, growth: 5.8, gdp: 22.3, jobs: 8500 },
  { id: 'sousse', name: 'Sousse', x: 52, y: 55, value: 85, growth: 7.2, gdp: 18.7, jobs: 9800 },
  { id: 'kairouan', name: 'Kairouan', x: 40, y: 58, value: 55, growth: 4.5, gdp: 8.9, jobs: 4200 },
  { id: 'bizerte', name: 'Bizerte', x: 30, y: 25, value: 62, growth: 5.2, gdp: 10.2, jobs: 5600 },
  { id: 'gabes', name: 'Gabès', x: 75, y: 85, value: 48, growth: 4.8, gdp: 9.8, jobs: 4800 },
  { id: 'monastir', name: 'Monastir', x: 55, y: 50, value: 72, growth: 6.8, gdp: 12.8, jobs: 6800 },
  { id: 'mahdia', name: 'Mahdia', x: 60, y: 52, value: 45, growth: 5.0, gdp: 7.5, jobs: 3800 },
  { id: 'jendouba', name: 'Jendouba', x: 25, y: 40, value: 35, growth: 4.2, gdp: 6.8, jobs: 3200 },
  { id: 'kef', name: 'Le Kef', x: 30, y: 50, value: 28, growth: 3.8, gdp: 5.2, jobs: 2500 },
  { id: 'ariene', name: 'Ariana', x: 48, y: 38, value: 68, growth: 6.2, gdp: 11.5, jobs: 6200 },
  { id: 'benarous', name: 'Ben Arous', x: 52, y: 42, value: 58, growth: 5.5, gdp: 9.2, jobs: 5200 },
];

export default function SmartMap({ selectedRegion, onRegionSelect, detailed = false, sector = 'TIC' }) {
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [heatmapMode, setHeatmapMode] = useState('growth');

  const getRegionSize = (value) => 20 + (value / 100) * 40;
  const getColorIntensity = (growth) => {
    if (growth >= 6) return palette.positive;
    if (growth >= 5) return '#fbbf24';
    return palette.negative;
  };

  const hotZones = REGIONS.filter(r => r.growth > 6).map(r => r.name);
  const coldZones = REGIONS.filter(r => r.growth < 4.5).map(r => r.name);

  return (
    <div style={{
      background: '#0d1117',
      border: '1px solid rgba(255,255,255,0.05)',
      borderRadius: "12px",
      padding: "1.5rem",
      width: '100%',
      minHeight: detailed ? 600 : 400,
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1rem',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "18px",
            color: '#fff',
            margin: 0,
          }}>
            🗺️ Carte économique - Tunisie
          </h3>
          <p style={{
            fontSize: "13px",
            color: '#888',
            margin: "4px 0 0 0",
          }}>
            {heatmapMode === 'growth' ? 'Croissance par région' : 'Opportunités d\'investissement'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setHeatmapMode('growth')}
            style={{
              padding: "6px 14px",
              borderRadius: "8px",
              border: `1px solid ${heatmapMode === 'growth' ? palette.teal : 'rgba(255,255,255,0.1)'}`,
              background: heatmapMode === 'growth' ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
              color: heatmapMode === 'growth' ? palette.teal : '#888',
              cursor: "pointer",
              fontSize: "11px",
              transition: 'all 0.3s',
            }}
          >
            📈 Croissance
          </button>
          <button
            onClick={() => setHeatmapMode('opportunity')}
            style={{
              padding: "6px 14px",
              borderRadius: "8px",
              border: `1px solid ${heatmapMode === 'opportunity' ? palette.teal : 'rgba(255,255,255,0.1)'}`,
              background: heatmapMode === 'opportunity' ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
              color: heatmapMode === 'opportunity' ? palette.teal : '#888',
              cursor: "pointer",
              fontSize: "11px",
              transition: 'all 0.3s',
            }}
          >
            💡 Opportunités
          </button>
        </div>
      </div>

      {/* Conteneur de la carte */}
      <div style={{ 
        position: 'relative', 
        height: detailed ? 450 : 300, 
        minHeight: 250,
        background: '#0d1117',
        borderRadius: '8px',
        overflow: 'hidden',
      }}>
        <svg
          viewBox="0 0 100 100"
          style={{
            width: '100%',
            height: '100%',
            background: 'transparent',
          }}
        >
          {REGIONS.map((region) => {
            const size = getRegionSize(region.value);
            const isSelected = selectedRegion?.id === region.id;
            const isHovered = hoveredRegion?.id === region.id;
            const isHot = hotZones.includes(region.name);
            const color = heatmapMode === 'growth' ? getColorIntensity(region.growth) : (isHot ? palette.teal : '#888');

            return (
              <g
                key={region.id}
                onClick={() => onRegionSelect(region)}
                onMouseEnter={() => setHoveredRegion(region)}
                onMouseLeave={() => setHoveredRegion(null)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={region.x}
                  cy={region.y}
                  r={isSelected ? size / 2 + 4 : size / 2}
                  fill={isSelected ? color : `${color}40`}
                  stroke={isSelected || isHovered ? '#fff' : 'transparent'}
                  strokeWidth="1.5"
                  opacity={isSelected ? 1 : 0.7}
                  style={{ transition: 'all 0.3s ease' }}
                />
                {isHot && (
                  <circle
                    cx={region.x}
                    cy={region.y}
                    r={size / 2 + 8}
                    fill="none"
                    stroke={palette.teal}
                    strokeWidth="0.5"
                    opacity="0.3"
                  >
                    <animate
                      attributeName="r"
                      from={size / 2 + 4}
                      to={size / 2 + 14}
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      from="0.3"
                      to="0"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
                <text
                  x={region.x}
                  y={region.y - size / 2 - 4}
                  textAnchor="middle"
                  fill="#888"
                  fontSize="2.5"
                  fontFamily="'IBM Plex Sans', sans-serif"
                >
                  {region.name}
                </text>
                <text
                  x={region.x}
                  y={region.y + size / 2 + 8}
                  textAnchor="middle"
                  fill={color}
                  fontSize="2.5"
                  fontWeight="bold"
                >
                  {region.growth}%
                </text>
                {isHot && (
                  <text
                    x={region.x}
                    y={region.y + size / 2 + 15}
                    textAnchor="middle"
                    fill={palette.teal}
                    fontSize="2"
                    fontWeight="bold"
                  >
                    🔥 IA
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Légende */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          padding: '8px 12px',
          background: 'rgba(0,0,0,0.7)',
          borderRadius: '6px',
          backdropFilter: 'blur(10px)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#888' }}>
            <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: palette.positive }} />
            Zone chaude (IA)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#888' }}>
            <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: palette.negative }} />
            Zone à surveiller
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: palette.teal }}>
            <Brain size={10} />
            Analyse IA en temps réel
          </div>
        </div>
      </div>

      {/* Insights IA */}
      <div style={{
        marginTop: '1rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0.75rem',
      }}>
        <div style={{
          padding: '0.75rem',
          background: 'rgba(52, 211, 153, 0.1)',
          borderRadius: '8px',
          border: '1px solid rgba(52, 211, 153, 0.3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: palette.positive }}>
            <TrendingUp size={14} />
            <span style={{ fontWeight: 600, fontSize: '13px' }}>Zones chaudes IA</span>
          </div>
          <div style={{ color: '#888', fontSize: '12px', marginTop: '4px' }}>
            {hotZones.length > 0 ? hotZones.join(', ') : 'Aucune zone chaude détectée'}
          </div>
        </div>
        <div style={{
          padding: '0.75rem',
          background: 'rgba(248, 113, 113, 0.1)',
          borderRadius: '8px',
          border: '1px solid rgba(248, 113, 113, 0.3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: palette.negative }}>
            <TrendingDown size={14} />
            <span style={{ fontWeight: 600, fontSize: '13px' }}>Zones à surveiller</span>
          </div>
          <div style={{ color: '#888', fontSize: '12px', marginTop: '4px' }}>
            {coldZones.length > 0 ? coldZones.join(', ') : 'Aucune zone critique'}
          </div>
        </div>
      </div>

      {/* Détails de la région sélectionnée - avec vérification de sécurité */}
      {detailed && selectedRegion && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'rgba(255,255,255,0.02)',
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.05)',
        }}>
          <h4 style={{ color: palette.teal, margin: '0 0 0.5rem 0', fontSize: '14px' }}>
            📍 Détails - {selectedRegion.name}
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.5rem' }}>
            <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '4px' }}>
              <span style={{ color: '#888', fontSize: '11px' }}>PIB</span>
              <br />
              <span style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>
                {selectedRegion.gdp ? `${selectedRegion.gdp} M TND` : 'N/A'}
              </span>
            </div>
            <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '4px' }}>
              <span style={{ color: '#888', fontSize: '11px' }}>Croissance</span>
              <br />
              <span style={{ color: selectedRegion.growth > 5 ? palette.positive : palette.negative, fontSize: '14px', fontWeight: 600 }}>
                {selectedRegion.growth ? `${selectedRegion.growth}%` : 'N/A'}
              </span>
            </div>
            <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '4px' }}>
              <span style={{ color: '#888', fontSize: '11px' }}>Emplois</span>
              <br />
              <span style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>
                {selectedRegion.jobs ? selectedRegion.jobs.toLocaleString() : 'N/A'}
              </span>
            </div>
            <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '4px' }}>
              <span style={{ color: '#888', fontSize: '11px' }}>Score IA</span>
              <br />
              <span style={{ color: palette.teal, fontSize: '14px', fontWeight: 600 }}>
                {selectedRegion.value ? `${selectedRegion.value}/100` : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}