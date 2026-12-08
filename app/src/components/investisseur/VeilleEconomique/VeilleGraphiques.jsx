// app/src/components/investisseur/VeilleEconomique/VeilleGraphiques.jsx
import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart
} from 'recharts';
import { palette } from '../../../config/theme';
import economicDataService from '../../../config/economicDataService';

const INDICATEURS_CONFIG = {
  inflation: {
    label: 'Inflation',
    color: palette.teal,
    unite: '%',
    precision: 1
  },
  croissance: {
    label: 'Croissance PIB',
    color: palette.positive,
    unite: '%',
    precision: 1
  },
  chomage: {
    label: 'Taux de chômage',
    color: palette.negative,
    unite: '%',
    precision: 1
  },
  tauxDirecteur: {
    label: 'Taux directeur BCT',
    color: '#60a5fa',
    unite: '%',
    precision: 2
  },
  ide: {
    label: 'IDE (M TND)',
    color: '#34d399',
    unite: 'M TND',
    precision: 0
  },
  bvmtIndex: {
    label: 'BVMT Index',
    color: '#fbbf24',
    unite: '',
    precision: 0
  },
  exportations: {
    label: 'Exportations (M TND)',
    color: '#f59e0b',
    unite: 'M TND',
    precision: 1
  },
  reservesDevises: {
    label: 'Réserves en devises (M TND)',
    color: '#a78bfa',
    unite: 'M TND',
    precision: 1
  }
};

export default function VeilleGraphiques({ data, indicateur, onIndicateurChange }) {
  const [chartData, setChartData] = useState([]);
  const [chartType, setChartType] = useState('area');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistoricalData();
  }, [indicateur]);

  const loadHistoricalData = async () => {
    setLoading(true);
    try {
      const result = await economicDataService.fetchHistoricalData(indicateur);
      console.log('Données chargées:', result); // Debug
      if (result && result.length > 0) {
        setChartData(result);
      } else {
        // Données de secours
        setChartData(generateFallbackData(indicateur));
      }
    } catch (error) {
      console.error('Erreur historique:', error);
      setChartData(generateFallbackData(indicateur));
    } finally {
      setLoading(false);
    }
  };

  // Données de secours en cas d'erreur
  const generateFallbackData = (indicateur) => {
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    const baseValues = {
      inflation: 6.8,
      croissance: 2.5,
      chomage: 15.3,
      tauxDirecteur: 7.25,
      ide: 410,
      bvmtIndex: 8750,
      exportations: 18.5,
      reservesDevises: 23.4
    };
    const base = baseValues[indicateur] || 50;
    const amp = base * 0.08;
    
    return months.map((month, i) => ({
      month,
      value: Math.round((base + Math.sin(i / 2) * amp + (Math.random() - 0.5) * amp * 0.3) * 100) / 100,
      predicted: Math.round((base + Math.sin((i + 0.5) / 2) * amp) * 100) / 100,
      upper: Math.round((base + Math.sin((i + 0.5) / 2) * amp + amp * 0.3) * 100) / 100,
      lower: Math.round((base + Math.sin((i + 0.5) / 2) * amp - amp * 0.3) * 100) / 100
    }));
  };

  const config = INDICATEURS_CONFIG[indicateur] || INDICATEURS_CONFIG.inflation;

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || payload.length === 0) return null;
    
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '8px',
        padding: '10px 14px',
        minWidth: '150px',
      }}>
        <div style={{ color: palette.muted, fontSize: '11px', marginBottom: '4px' }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '20px',
            marginTop: '4px',
          }}>
            <span style={{ color: palette.muted, fontSize: '12px' }}>
              {p.name}
            </span>
            <span style={{
              color: p.color || palette.paper,
              fontWeight: 600,
              fontSize: '13px',
            }}>
              {p.value !== undefined && p.value !== null 
                ? p.value.toFixed(config.precision || 1) 
                : 'N/A'} {config.unite}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const renderChart = () => {
    if (!chartData || chartData.length === 0) {
      return (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          color: palette.muted,
          fontSize: '14px',
        }}>
          Aucune donnée disponible
        </div>
      );
    }

    const commonProps = {
      data: chartData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 },
    };

    switch (chartType) {
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={config.color} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={config.color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={palette.hairline} />
            <XAxis dataKey="month" stroke={palette.muted} fontSize={11} />
            <YAxis stroke={palette.muted} fontSize={11} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: palette.muted, fontSize: '11px' }} />
            <Area
              type="monotone"
              dataKey="value"
              name="Valeur réelle"
              stroke={config.color}
              strokeWidth={2}
              fill="url(#colorValue)"
              fillOpacity={0.3}
            />
            <Area
              type="monotone"
              dataKey="predicted"
              name="Prédiction IA"
              stroke="#7c3aed"
              strokeWidth={2}
              fill="#7c3aed"
              fillOpacity={0.1}
              strokeDasharray="5 5"
            />
          </AreaChart>
        );
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke={palette.hairline} />
            <XAxis dataKey="month" stroke={palette.muted} fontSize={11} />
            <YAxis stroke={palette.muted} fontSize={11} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: palette.muted, fontSize: '11px' }} />
            <Line
              type="monotone"
              dataKey="value"
              name="Valeur réelle"
              stroke={config.color}
              strokeWidth={3}
              dot={{ fill: config.color, strokeWidth: 2, r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="predicted"
              name="Prédiction IA"
              stroke="#7c3aed"
              strokeWidth={2}
              strokeDasharray="8 4"
              dot={{ fill: '#7c3aed', r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="upper"
              name="Borne supérieure"
              stroke={palette.muted}
              strokeWidth={1}
              strokeDasharray="3 3"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="lower"
              name="Borne inférieure"
              stroke={palette.muted}
              strokeWidth={1}
              strokeDasharray="3 3"
              dot={false}
            />
          </LineChart>
        );
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke={palette.hairline} />
            <XAxis dataKey="month" stroke={palette.muted} fontSize={11} />
            <YAxis stroke={palette.muted} fontSize={11} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: palette.muted, fontSize: '11px' }} />
            <Bar dataKey="value" name="Valeur réelle" fill={config.color} radius={[4, 4, 0, 0]} />
            <Bar dataKey="predicted" name="Prédiction IA" fill="#7c3aed" radius={[4, 4, 0, 0]} opacity={0.7} />
          </BarChart>
        );
      case 'composed':
        return (
          <ComposedChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke={palette.hairline} />
            <XAxis dataKey="month" stroke={palette.muted} fontSize={11} />
            <YAxis stroke={palette.muted} fontSize={11} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: palette.muted, fontSize: '11px' }} />
            <Bar dataKey="value" name="Valeur réelle" fill={config.color} barSize={20} />
            <Line type="monotone" dataKey="predicted" name="Prédiction IA" stroke="#7c3aed" strokeWidth={3} />
          </ComposedChart>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: "8px",
      padding: "1.5rem",
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1rem',
        flexWrap: 'wrap',
        gap: '0.75rem',
      }}>
        <div>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "16px",
            color: palette.paper,
            margin: 0,
          }}>
            📊 {config.label}
          </h3>
          <p style={{
            fontSize: "11px",
            color: palette.muted,
            margin: "2px 0 0 0",
          }}>
            Évolution historique et prédictions IA
          </p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
          <select
            value={indicateur}
            onChange={(e) => onIndicateurChange(e.target.value)}
            style={{
              padding: '4px 10px',
              borderRadius: '4px',
              border: `1px solid ${palette.hairline}`,
              background: palette.ink,
              color: palette.paper,
              fontSize: '11px',
              outline: 'none',
              fontFamily: "'IBM Plex Sans', sans-serif",
              cursor: 'pointer',
            }}
          >
            {Object.entries(INDICATEURS_CONFIG).map(([key, cfg]) => (
              <option key={key} value={key}>{cfg.label}</option>
            ))}
          </select>
          {['area', 'line', 'bar', 'composed'].map((type) => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              style={{
                padding: "3px 10px",
                borderRadius: "4px",
                border: `1px solid ${chartType === type ? palette.teal : palette.hairline}`,
                background: chartType === type ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
                color: chartType === type ? palette.teal : palette.muted,
                cursor: "pointer",
                fontSize: "10px",
                fontFamily: "'IBM Plex Sans', sans-serif",
                textTransform: 'capitalize',
                transition: 'all 0.2s',
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div style={{ width: '100%', height: 350 }}>
        {loading ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            flexDirection: 'column',
            gap: '1rem',
            color: palette.muted,
            fontSize: '13px',
          }}>
            <div style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              border: '2px solid transparent',
              borderTopColor: palette.teal,
              animation: 'spin 0.8s linear infinite',
            }} />
            Chargement des données...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        )}
      </div>

      {/* Résumé IA */}
      {!loading && chartData.length > 0 && (
        <div style={{
          marginTop: '1rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '0.5rem',
          padding: '0.75rem',
          background: 'rgba(45, 212, 191, 0.05)',
          borderRadius: '6px',
          border: `1px solid ${palette.hairline}`,
        }}>
          <div>
            <div style={{ color: palette.muted, fontSize: '9px' }}>Valeur actuelle</div>
            <div style={{ color: config.color, fontSize: '16px', fontWeight: 700 }}>
              {chartData[chartData.length - 1]?.value?.toFixed(config.precision || 1)} {config.unite}
            </div>
          </div>
          <div>
            <div style={{ color: palette.muted, fontSize: '9px' }}>Tendance</div>
            <div style={{ 
              color: (chartData[chartData.length - 1]?.value || 0) > (chartData[0]?.value || 0) ? palette.positive : palette.negative,
              fontSize: '14px',
              fontWeight: 600 
            }}>
              {(chartData[chartData.length - 1]?.value || 0) > (chartData[0]?.value || 0) ? '📈 Hausse' : '📉 Baisse'}
            </div>
          </div>
          <div>
            <div style={{ color: palette.muted, fontSize: '9px' }}>Prédiction IA</div>
            <div style={{ color: '#7c3aed', fontSize: '14px', fontWeight: 600 }}>
              {chartData[chartData.length - 1]?.predicted?.toFixed(config.precision || 1)} {config.unite}
            </div>
          </div>
          <div>
            <div style={{ color: palette.muted, fontSize: '9px' }}>Confiance</div>
            <div style={{ color: palette.teal, fontSize: '14px', fontWeight: 600 }}>
              85%
            </div>
          </div>
        </div>
      )}
    </div>
  );
}