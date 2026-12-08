// app/src/components/investisseur/EconomicIntelligence/DynamicChart.jsx
import { useState, useEffect, useMemo } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Scatter
} from 'recharts';
import { palette } from '../../../config/theme';

export default function DynamicChart({ sector, predictions, detailed = false, period = '1y', region = null }) {
  const [chartType, setChartType] = useState('area');
  const [showConfidence, setShowConfidence] = useState(true);
  const [showComparison, setShowComparison] = useState(false);

  // Générer des données dynamiques basées sur les filtres
  const generateData = () => {
    const periods = {
      '3m': ['Jan', 'Fév', 'Mar'],
      '6m': ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
      '1y': ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
      '3y': ['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2', '2026-Q3', '2026-Q4'],
      '5y': ['2022', '2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030', '2031', '2032', '2033'],
    };
    
    const months = periods[period] || periods['1y'];
    const baseValue = 4 + Math.random() * 3;
    const sectorFactor = {
      'TIC': 1.3, 'Énergie': 1.1, 'Agroalimentaire': 0.8, 'Tourisme': 0.9,
      'Industrie': 0.7, 'Santé': 1.0, 'Transport': 0.85, 'Finance': 1.15
    };
    
    return months.map((month, i) => {
      const multiplier = sectorFactor[sector] || 1;
      const trend = i * (0.15 * multiplier);
      const confidenceInterval = showConfidence ? 1.2 : 0;
      
      return {
        month,
        actual: baseValue + Math.sin(i / 2) * 1.5 + Math.random() * 0.5,
        predicted: baseValue + Math.sin(i / 2) * 1.5 + trend,
        upperBound: baseValue + Math.sin(i / 2) * 1.5 + trend + confidenceInterval,
        lowerBound: baseValue + Math.sin(i / 2) * 1.5 + trend - confidenceInterval,
        confidence: 70 + Math.random() * 25,
      };
    });
  };

  const data = useMemo(() => generateData(), [sector, period, region, showConfidence]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload) return null;
    
    return (
      <div style={{
        background: '#1a1a2e',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '12px',
        padding: '16px 20px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.2s ease',
        zIndex: 1000,
      }}>
        <div style={{ color: '#888', fontSize: '12px', marginBottom: '8px', fontWeight: 600 }}>
          {label}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {payload.map((p, i) => (
            <div key={i} style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '20px',
              alignItems: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  width: '3px',
                  height: '14px',
                  borderRadius: '2px',
                  background: p.color || '#fff',
                }} />
                <span style={{ color: '#888', fontSize: '12px' }}>{p.name}</span>
              </div>
              <span style={{ color: p.color || '#fff', fontWeight: 700, fontSize: '14px' }}>
                {p.value.toFixed(1)}%
              </span>
            </div>
          ))}
          {payload[0]?.payload?.confidence && (
            <div style={{
              marginTop: '8px',
              paddingTop: '8px',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <span style={{ color: '#888', fontSize: '11px' }}>Confiance IA:</span>
              <div style={{ flex: 1, height: '3px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{
                  width: `${payload[0].payload.confidence}%`,
                  height: '100%',
                  background: `linear-gradient(90deg, ${palette.teal}, #7c3aed)`,
                  borderRadius: '2px',
                }} />
              </div>
              <span style={{ color: palette.teal, fontSize: '12px', fontWeight: 600 }}>
                {payload[0].payload.confidence}%
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderChart = () => {
    const commonProps = {
      data: data,
      margin: { top: 20, right: 30, left: 20, bottom: 5 },
    };

    switch (chartType) {
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={palette.teal} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={palette.teal} stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="month" 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="actual"
              name={`Données réelles - ${sector}`}
              stroke={palette.teal}
              strokeWidth={2}
              fill="url(#colorActual)"
              fillOpacity={0.3}
              animationDuration={1500}
            />
            <Area
              type="monotone"
              dataKey="predicted"
              name="Prédiction IA"
              stroke="#7c3aed"
              strokeWidth={2}
              fill="url(#colorPredicted)"
              fillOpacity={0.2}
              strokeDasharray="5 5"
              animationDuration={1500}
            />
          </AreaChart>
        );
      
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="month" 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line
              type="monotone"
              dataKey="actual"
              name={`Données réelles - ${sector}`}
              stroke={palette.teal}
              strokeWidth={3}
              dot={{ fill: palette.teal, strokeWidth: 2, r: 4 }}
              animationDuration={1500}
            />
            <Line
              type="monotone"
              dataKey="predicted"
              name="Prédiction IA"
              stroke="#7c3aed"
              strokeWidth={2}
              strokeDasharray="8 4"
              dot={{ fill: '#7c3aed', r: 4 }}
              animationDuration={1500}
            />
            {showConfidence && (
              <>
                <Line
                  type="monotone"
                  dataKey="upperBound"
                  name="Borne supérieure"
                  stroke={palette.muted}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  dot={false}
                  animationDuration={1500}
                />
                <Line
                  type="monotone"
                  dataKey="lowerBound"
                  name="Borne inférieure"
                  stroke={palette.muted}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  dot={false}
                  animationDuration={1500}
                />
              </>
            )}
          </LineChart>
        );
      
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="month" 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar 
              dataKey="actual" 
              name={`Croissance ${sector}`} 
              fill={palette.teal} 
              radius={[6, 6, 0, 0]}
              animationDuration={1500}
            />
            <Bar 
              dataKey="predicted" 
              name="Prédiction IA" 
              fill="#7c3aed" 
              radius={[6, 6, 0, 0]} 
              opacity={0.7}
              animationDuration={1500}
            />
          </BarChart>
        );
      
      case 'composed':
        return (
          <ComposedChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="month" 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar 
              dataKey="actual" 
              name={`Croissance ${sector}`} 
              fill={palette.teal} 
              barSize={20}
              animationDuration={1500}
            />
            <Line 
              type="monotone" 
              dataKey="predicted" 
              name="Prédiction IA" 
              stroke="#7c3aed" 
              strokeWidth={3}
              animationDuration={1500}
            />
          </ComposedChart>
        );
      
      case 'scatter':
        return (
          <ComposedChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="month" 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke={palette.muted} 
              fontSize={12}
              tick={{ fill: palette.muted }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Scatter 
              dataKey="actual" 
              name={`Points - ${sector}`} 
              fill={palette.teal}
              animationDuration={1500}
            />
            <Scatter 
              dataKey="predicted" 
              name="Prédictions IA" 
              fill="#7c3aed"
              animationDuration={1500}
            />
          </ComposedChart>
        );
      
      default:
        return null;
    }
  };

  return (
    <div style={{
      background: '#0d1117',
      border: '1px solid rgba(255,255,255,0.05)',
      borderRadius: "12px",
      padding: "1.5rem",
      position: 'relative',
      overflow: 'hidden',
      width: '100%',
      minHeight: detailed ? 600 : 450,
    }}>
      {/* Effet de fond */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(45, 212, 191, 0.5), transparent)',
      }} />

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "20px",
            color: '#fff',
            margin: 0,
          }}>
            📊 {sector} - Analyse {period}
          </h3>
          <p style={{
            fontSize: "13px",
            color: '#888',
            margin: "4px 0 0 0",
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <span style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: palette.teal,
              animation: 'pulse 2s infinite',
            }} />
            {region ? `Région: ${region}` : 'Toutes les régions'} · Prédictions avec intervalles de confiance
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['area', 'line', 'bar', 'composed', 'scatter'].map((type) => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: `1px solid ${chartType === type ? palette.teal : 'rgba(255,255,255,0.1)'}`,
                background: chartType === type ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
                color: chartType === type ? palette.teal : '#888',
                cursor: "pointer",
                fontSize: "11px",
                fontFamily: "'IBM Plex Sans', sans-serif",
                textTransform: 'capitalize',
                transition: 'all 0.3s',
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Options avancées */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '1rem',
        flexWrap: 'wrap',
      }}>
        <button
          onClick={() => setShowConfidence(!showConfidence)}
          style={{
            padding: "4px 12px",
            borderRadius: "20px",
            border: `1px solid ${showConfidence ? palette.teal : 'rgba(255,255,255,0.1)'}`,
            background: showConfidence ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
            color: showConfidence ? palette.teal : '#888',
            cursor: "pointer",
            fontSize: "11px",
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: showConfidence ? palette.teal : '#888',
          }} />
          {showConfidence ? 'Intervalles visibles' : 'Intervalles masqués'}
        </button>
        
        {predictions?.sectorComparison && detailed && (
          <button
            onClick={() => setShowComparison(!showComparison)}
            style={{
              padding: "4px 12px",
              borderRadius: "20px",
              border: `1px solid ${showComparison ? '#7c3aed' : 'rgba(255,255,255,0.1)'}`,
              background: showComparison ? 'rgba(124, 58, 237, 0.1)' : 'transparent',
              color: showComparison ? '#7c3aed' : '#888',
              cursor: "pointer",
              fontSize: "11px",
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            📊 Comparaison sectorielle
          </button>
        )}
      </div>

      {/* Conteneur du graphique - HAUTEUR FIXE OBLIGATOIRE */}
      <div style={{ 
        width: '100%', 
        height: detailed ? 450 : 350, 
        minHeight: 300,
      }}>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {detailed && predictions && (
        <div style={{
          marginTop: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          padding: '1rem',
          background: 'rgba(255,255,255,0.02)',
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.05)',
        }}>
          <div>
            <div style={{ color: '#888', fontSize: '11px' }}>Croissance projetée</div>
            <div style={{ color: palette.teal, fontSize: '24px', fontWeight: 700 }}>
              {predictions.growth}%
            </div>
          </div>
          <div>
            <div style={{ color: '#888', fontSize: '11px' }}>Confiance IA</div>
            <div style={{ color: '#fff', fontSize: '24px', fontWeight: 700 }}>
              {predictions.confidence}%
            </div>
          </div>
          <div>
            <div style={{ color: '#888', fontSize: '11px' }}>Tendance</div>
            <div style={{ color: parseFloat(predictions.growth) > 5 ? palette.positive : palette.negative, fontSize: '24px', fontWeight: 700 }}>
              {parseFloat(predictions.growth) > 5 ? '📈 Haute' : '📉 Modérée'}
            </div>
          </div>
          <div>
            <div style={{ color: '#888', fontSize: '11px' }}>Recommandation IA</div>
            <div style={{ color: '#7c3aed', fontSize: '16px', fontWeight: 600 }}>
              {parseFloat(predictions.growth) > 5 ? '🚀 Investir' : '🔍 Analyser'}
            </div>
          </div>
          <div>
            <div style={{ color: '#888', fontSize: '11px' }}>Période</div>
            <div style={{ color: '#F6C100', fontSize: '16px', fontWeight: 600 }}>
              ⏰ {period}
            </div>
          </div>
        </div>
      )}

      {showComparison && predictions?.sectorComparison && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'rgba(124, 58, 237, 0.05)',
          borderRadius: '8px',
          border: '1px solid rgba(124, 58, 237, 0.2)',
        }}>
          <div style={{ color: '#7c3aed', fontSize: '14px', fontWeight: 600, marginBottom: '1rem' }}>
            🏭 Comparaison sectorielle
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
            {predictions.sectorComparison.map((s, i) => (
              <div key={i} style={{
                padding: '0.75rem',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '6px',
                border: s.sector === sector ? '1px solid #7c3aed' : '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
              }}>
                {s.sector === sector && (
                  <span style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    fontSize: '10px',
                    padding: '2px 6px',
                    background: '#7c3aed',
                    color: 'white',
                    borderRadius: '10px',
                  }}>
                    ACTUEL
                  </span>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#fff', fontSize: '13px' }}>{s.sector}</span>
                  <span style={{ color: s.growth > 5 ? palette.positive : '#888', fontSize: '18px', fontWeight: 700 }}>
                    {s.growth}%
                  </span>
                </div>
                <div style={{
                  marginTop: '6px',
                  height: '4px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${(s.growth / 10) * 100}%`,
                    height: '100%',
                    background: s.growth > 5 ? `linear-gradient(90deg, ${palette.teal}, #7c3aed)` : '#888',
                    borderRadius: '2px',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}