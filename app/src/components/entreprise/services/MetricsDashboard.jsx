// app/src/components/entreprise/services/MetricsDashboard.jsx
import React, { useState, useEffect, useMemo } from 'react';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  Leaf,
  TrendingUp,
  TrendingDown,
  Minus,
  Plus,
  Save,
  RefreshCw,
  BarChart3,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Trash2,
  Edit2,
  CheckCircle,
  AlertCircle,
  Calendar,
  Brain,
  Target,
  Activity,
  Wallet,
  Globe,
  Star,
  UserMinus,
  Clock,
  CreditCard,
  Wand2,
  Play,
} from 'lucide-react';
import { palette } from '../../../config/theme';
import { METRIC_CATEGORIES, METRICS, getMetricsByCategory, getMetric } from '../../../config/metricsConfig';
import companyMetricsService from '../../../services/companyMetricsService';
import timeSeriesService from '../../../services/timeSeriesService';
import groqService from '../../../services/groqService';

// Map des icônes
const ICON_MAP = {
  DollarSign, ShoppingCart, Package, Users, Leaf,
  TrendingUp, TrendingDown, Activity, Wallet,
  Globe, Star, UserMinus, Clock, CreditCard,
};

// ============================================================
// Composant graphique
// ============================================================
function ForecastChart({ historical, forecasts, color = '#22C55E', height = 180 }) {
  const allPoints = [
    ...historical.map(h => ({ value: h.value, type: 'historical' })),
    ...forecasts.map(f => ({ value: f.value, type: 'forecast' })),
  ];

  if (allPoints.length === 0) return (
    <div style={{ textAlign: 'center', color: palette.muted, padding: '2rem', fontSize: '12px' }}>
      Aucune donnée
    </div>
  );

  const width = 600;
  const padding = { top: 20, right: 20, bottom: 30, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const values = allPoints.map(p => p.value);
  const minValue = Math.min(...values) * 0.9;
  const maxValue = Math.max(...values) * 1.1;
  const range = maxValue - minValue || 1;

  const getX = (i) => padding.left + (i / Math.max(1, allPoints.length - 1)) * chartWidth;
  const getY = (v) => padding.top + chartHeight - ((v - minValue) / range) * chartHeight;

  const historicalPoints = historical.map((h, i) => `${getX(i)},${getY(h.value)}`).join(' ');
  const forecastPoints = historical.length > 0
    ? [
        `${getX(historical.length - 1)},${getY(historical[historical.length - 1].value)}`,
        ...forecasts.map((f, i) => `${getX(historical.length + i)},${getY(f.value)}`),
      ].join(' ')
    : '';

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
      {[0, 0.5, 1].map((r, i) => (
        <line
          key={i}
          x1={padding.left}
          y1={padding.top + chartHeight * r}
          x2={width - padding.right}
          y2={padding.top + chartHeight * r}
          stroke="rgba(255,255,255,0.05)"
        />
      ))}

      {historical.length > 0 && (
        <polyline points={historicalPoints} fill="none" stroke={color} strokeWidth="2.5" />
      )}

      {forecasts.length > 0 && forecastPoints && (
        <polyline
          points={forecastPoints}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeDasharray="5,3"
          opacity="0.8"
        />
      )}

      {historical.map((h, i) => (
        <circle key={`h-${i}`} cx={getX(i)} cy={getY(h.value)} r="3" fill={color} />
      ))}
      {forecasts.map((f, i) => (
        <circle key={`f-${i}`} cx={getX(historical.length + i)} cy={getY(f.value)} r="3" fill={color} opacity="0.7" />
      ))}

      {forecasts.length > 0 && historical.length > 0 && (
        <line
          x1={getX(historical.length - 0.5)}
          y1={padding.top}
          x2={getX(historical.length - 0.5)}
          y2={height - padding.bottom}
          stroke="rgba(255,255,255,0.2)"
          strokeDasharray="3,3"
        />
      )}

      <line
        x1={padding.left}
        y1={height - padding.bottom}
        x2={width - padding.right}
        y2={height - padding.bottom}
        stroke="rgba(255,255,255,0.1)"
      />

      {[0, 0.5, 1].map((r, i) => {
        const val = Math.round(minValue + (maxValue - minValue) * (1 - r));
        return (
          <text
            key={`ly-${i}`}
            x={padding.left - 8}
            y={padding.top + chartHeight * r + 3}
            textAnchor="end"
            fill={palette.muted}
            fontSize="9"
            fontFamily="'IBM Plex Mono', monospace"
          >
            {val}
          </text>
        );
      })}
    </svg>
  );
}

// ============================================================
// Formulaire de saisie de données
// ============================================================
function MetricDataForm({ metric, companyKey, companyName, onSave, onCancel, existingData = [] }) {
  const [values, setValues] = useState([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  // Initialiser avec les valeurs existantes ou 6 mois vides
  useEffect(() => {
    if (existingData.length > 0) {
      setValues(existingData.map(d => ({
        periodDate: d.period_date,
        value: d.value,
      })));
    } else {
      // Générer les 6 derniers mois
      const months = [];
      const now = new Date();
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        months.push({
          periodDate: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`,
          value: '',
        });
      }
      setValues(months);
    }
  }, [existingData]);

  const addRow = () => {
    setValues([...values, { periodDate: '', value: '' }]);
  };

  const removeRow = (index) => {
    setValues(values.filter((_, i) => i !== index));
  };

  const updateRow = (index, field, value) => {
    setValues(values.map((v, i) => i === index ? { ...v, [field]: value } : v));
  };

  const handleSave = async () => {
    const validValues = values.filter(v => v.value !== '' && v.value !== null && v.periodDate);

    if (validValues.length === 0) {
      setMessage({ type: 'error', text: 'Veuillez saisir au moins une valeur' });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      const rows = validValues.map(v => ({
        metricType: metric.key,
        category: metric.category,
        value: parseFloat(v.value),
        periodDate: v.periodDate,
        periodType: metric.periodType,
        unit: metric.unit,
      }));

      const result = await companyMetricsService.bulkUpsertMetrics(
        companyKey,
        companyName,
        rows
      );

      if (result.success) {
        setMessage({ type: 'success', text: `${validValues.length} valeurs enregistrées` });
        setTimeout(() => onSave(), 1000);
      } else {
        setMessage({ type: 'error', text: result.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{
      padding: '1.25rem',
      borderRadius: '10px',
      background: palette.ink,
      border: `1px solid ${metric.color}30`,
      marginTop: '1rem',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={14} color={metric.color} />
          <span style={{ fontSize: '12.5px', color: palette.paper, fontWeight: 500 }}>
            Saisir les données historiques ({metric.periodType === 'month' ? 'mensuel' : metric.periodType === 'quarter' ? 'trimestriel' : 'annuel'})
          </span>
        </div>
        <button
          onClick={onCancel}
          style={{
            padding: '4px 10px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
            fontSize: '10px',
          }}
        >
          Fermer
        </button>
      </div>

      {/* En-têtes */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '40px 1fr 1fr 40px',
        gap: '8px',
        marginBottom: '6px',
        fontSize: '10px',
        color: palette.muted,
        textTransform: 'uppercase',
      }}>
        <span>#</span>
        <span>Période</span>
        <span>Valeur ({metric.unit})</span>
        <span></span>
      </div>

      {/* Lignes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '300px', overflowY: 'auto' }}>
        {values.map((row, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '40px 1fr 1fr 40px',
            gap: '8px',
            alignItems: 'center',
          }}>
            <span style={{ fontSize: '11px', color: palette.muted }}>{i + 1}</span>
            <input
              type="date"
              value={row.periodDate}
              onChange={(e) => updateRow(i, 'periodDate', e.target.value)}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                border: `1px solid ${palette.hairline}`,
                background: palette.inkElevated,
                color: palette.paper,
                fontSize: '11px',
                outline: 'none',
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            />
            <input
              type="number"
              value={row.value}
              onChange={(e) => updateRow(i, 'value', e.target.value)}
              placeholder={`Valeur en ${metric.unit}`}
              step="0.01"
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                border: `1px solid ${palette.hairline}`,
                background: palette.inkElevated,
                color: palette.paper,
                fontSize: '12px',
                outline: 'none',
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            />
            <button
              onClick={() => removeRow(i)}
              style={{
                padding: '6px',
                borderRadius: '6px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#F87171';
                e.currentTarget.style.color = '#F87171';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.color = palette.muted;
              }}
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '1rem', flexWrap: 'wrap' }}>
        <button
          onClick={addRow}
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Plus size={12} /> Ajouter une ligne
        </button>

        <button
          onClick={handleSave}
          disabled={saving}
          style={{
            flex: 1,
            padding: '8px 20px',
            borderRadius: '6px',
            border: 'none',
            background: saving ? palette.hairline : `linear-gradient(135deg, ${metric.color}, ${metric.color}cc)`,
            color: saving ? palette.muted : 'white',
            cursor: saving ? 'default' : 'pointer',
            fontSize: '12px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
          }}
        >
          {saving ? <RefreshCw size={12} className="spin" /> : <Save size={12} />}
          {saving ? 'Enregistrement...' : 'Enregistrer les données'}
        </button>
      </div>

      {message && (
        <div style={{
          marginTop: '1rem',
          padding: '10px 14px',
          borderRadius: '6px',
          background: message.type === 'success' ? 'rgba(34,197,94,0.1)' : 'rgba(248,113,113,0.1)',
          border: `1px solid ${message.type === 'success' ? '#22C55E' : '#F87171'}40`,
          color: message.type === 'success' ? '#22C55E' : '#F87171',
          fontSize: '11.5px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          {message.type === 'success' ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
          {message.text}
        </div>
      )}
    </div>
  );
}

// ============================================================
// Carte de métrique
// ============================================================
function MetricCard({ metric, companyKey, companyName, historicalData, onRefresh }) {
  const [expanded, setExpanded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [forecast, setForecast] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const Icon = ICON_MAP[metric.icon] || BarChart3;
  const dataCount = historicalData.length;
  const canForecast = dataCount >= metric.minMonthsForForecast;

  // Calculer la prévision
  useEffect(() => {
    if (canForecast && historicalData.length > 0) {
      const values = historicalData
        .sort((a, b) => new Date(a.period_date) - new Date(b.period_date))
        .map(d => Number(d.value));

      const historical = historicalData.map(d => ({
        value: Number(d.value),
        label: d.period_date,
      }));

      const result = timeSeriesService.forecast(values, {
        periods: metric.forecastPeriods,
        periodType: metric.periodType,
      });

      // Associer les labels aux prévisions
      const lastDate = new Date(historicalData[historicalData.length - 1].period_date);
      const forecasts = result.forecasts.map((f, i) => {
        const nextDate = new Date(lastDate);
        if (metric.periodType === 'month') nextDate.setMonth(nextDate.getMonth() + i + 1);
        else if (metric.periodType === 'quarter') nextDate.setMonth(nextDate.getMonth() + (i + 1) * 3);
        else nextDate.setFullYear(nextDate.getFullYear() + i + 1);

        return {
          ...f,
          label: metric.periodType === 'year' 
            ? String(nextDate.getFullYear())
            : `${String(nextDate.getMonth() + 1).padStart(2, '0')}/${nextDate.getFullYear()}`,
        };
      });

      setForecast({
        ...result,
        historical,
        forecasts,
      });
    } else {
      setForecast(null);
    }
  }, [historicalData, metric, canForecast]);

  // Analyse IA
  const handleAnalyze = async () => {
    if (!forecast || !groqService.isConfigured()) {
      alert('Groq non configuré. Ajoutez VITE_GROQ_API_KEY dans .env');
      return;
    }

    setIsAnalyzing(true);
    try {
      const prompt = `
Tu es un analyste financier expert. Analyse ces prévisions pour l'entreprise "${companyName}".

Métrique : ${metric.label} (${metric.unit})
Type de période : ${metric.periodType}

Données historiques :
${historicalData.map(d => `- ${d.period_date}: ${d.value} ${metric.unit}`).join('\n')}

Prévisions calculées :
${forecast.forecasts.slice(0, 6).map(f => `- ${f.label}: ${f.value} ${metric.unit} (intervalle: ${f.min}-${f.max})`).join('\n')}

Métriques de qualité :
- R² (précision) : ${forecast.metrics.r2}
- MAPE (erreur) : ${forecast.metrics.mape || 'N/A'}%
- Tendance : ${forecast.metrics.trend}

Fournis une analyse en français avec :
1. **Synthèse** (2-3 phrases)
2. **Tendance principale** (hausse/baisse/stable)
3. **Points d'attention** (3 bullet points)
4. **Recommandations** (3 actions concrètes)
5. **Fiabilité de la prévision** (haute/moyenne/faible avec justification)

Sois concis et professionnel. Maximum 250 mots.
      `;

      const result = await groqService.ask(prompt, {
        sector: 'finance',
        region: 'Tunisie',
      });

      setAiAnalysis(result.response || result);
    } catch (error) {
      console.error('Erreur analyse IA:', error);
      setAiAnalysis('Erreur lors de l\'analyse IA : ' + error.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Tendance
  const lastValue = historicalData[historicalData.length - 1]?.value || 0;
  const firstForecast = forecast?.forecasts[0]?.value || 0;
  const change = firstForecast - lastValue;
  const changePercent = lastValue > 0 ? (change / lastValue) * 100 : 0;
  const isPositive = metric.higherIsBetter ? change > 0 : change < 0;
  const isNeutral = Math.abs(change) < 0.01;

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '12px',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          padding: '1rem 1.25rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: expanded ? `1px solid ${palette.hairline}` : 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: `${metric.color}15`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Icon size={18} color={metric.color} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: palette.paper }}>
              {metric.label}
            </div>
            <div style={{ fontSize: '10px', color: palette.muted }}>
              {dataCount} point{dataCount > 1 ? 's' : ''} • {metric.source}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {dataCount >= metric.minMonthsForForecast && !isNeutral && (
            <div style={{
              padding: '4px 8px',
              borderRadius: '12px',
              background: isPositive ? 'rgba(34,197,94,0.1)' : 'rgba(248,113,113,0.1)',
              color: isPositive ? '#22C55E' : '#F87171',
              fontSize: '11px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
            }}>
              {change > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {Math.abs(changePercent).toFixed(1)}%
            </div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowForm(!showForm);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: `1px solid ${palette.hairline}`,
              background: 'transparent',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Edit2 size={11} />
            {dataCount > 0 ? 'Modifier' : 'Saisir'}
          </button>

          {expanded ? <ChevronUp size={16} color={palette.muted} /> : <ChevronDown size={16} color={palette.muted} />}
        </div>
      </div>

      {/* Formulaire de saisie */}
      {showForm && (
        <MetricDataForm
          metric={metric}
          companyKey={companyKey}
          companyName={companyName}
          existingData={historicalData}
          onSave={() => {
            setShowForm(false);
            onRefresh();
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Contenu détaillé */}
      {expanded && !showForm && (
        <div style={{ padding: '1.25rem' }}>
          {dataCount === 0 ? (
            <div style={{
              padding: '2rem',
              textAlign: 'center',
              color: palette.muted,
              border: `1px dashed ${palette.hairline}`,
              borderRadius: '8px',
            }}>
              <BarChart3 size={32} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '12px' }}>
                Aucune donnée saisie.
              </p>
              <p style={{ fontSize: '10px' }}>
                Cliquez sur "Saisir" pour commencer.
              </p>
            </div>
          ) : !canForecast ? (
            <div style={{
              padding: '1rem',
              borderRadius: '8px',
              background: 'rgba(246,193,0,0.05)',
              border: `1px solid rgba(246,193,0,0.2)`,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#F6C100',
              fontSize: '12px',
            }}>
              <AlertCircle size={16} />
              Il faut au minimum {metric.minMonthsForForecast} points de données pour calculer une prévision.
              (Vous en avez {dataCount})
            </div>
          ) : forecast ? (
            <>
              {/* Graphique */}
              <div style={{
                padding: '1rem',
                borderRadius: '8px',
                background: 'rgba(0,0,0,0.2)',
                marginBottom: '1rem',
              }}>
                <ForecastChart
                  historical={forecast.historical}
                  forecasts={forecast.forecasts}
                  color={metric.color}
                />
              </div>

              {/* Métriques de qualité */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                gap: '0.5rem',
                marginBottom: '1rem',
              }}>
                <div style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${palette.hairline}`,
                }}>
                  <div style={{ fontSize: '9px', color: palette.muted }}>Précision (R²)</div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    color: forecast.metrics.r2 > 0.7 ? '#22C55E' : forecast.metrics.r2 > 0.4 ? '#F6C100' : '#F87171',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}>
                    {(forecast.metrics.r2 * 100).toFixed(0)}%
                  </div>
                </div>

                <div style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${palette.hairline}`,
                }}>
                  <div style={{ fontSize: '9px', color: palette.muted }}>Tendance</div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: forecast.metrics.trend === 'up' ? '#22C55E' : forecast.metrics.trend === 'down' ? '#F87171' : palette.muted,
                    textTransform: 'uppercase',
                  }}>
                    {forecast.metrics.trend === 'up' ? '↗ Hausse' : forecast.metrics.trend === 'down' ? '↘ Baisse' : '→ Stable'}
                  </div>
                </div>

                <div style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${palette.hairline}`,
                }}>
                  <div style={{ fontSize: '9px', color: palette.muted }}>Prochaine valeur</div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    color: metric.color,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}>
                    {firstForecast}
                  </div>
                </div>

                <div style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${palette.hairline}`,
                }}>
                  <div style={{ fontSize: '9px', color: palette.muted }}>Horizon</div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    color: palette.paper,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}>
                    {metric.forecastPeriods} {metric.periodType === 'year' ? 'ans' : 'mois'}
                  </div>
                </div>
              </div>

              {/* Tableau prévisions */}
              <div style={{
                padding: '10px 12px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${palette.hairline}`,
                marginBottom: '1rem',
              }}>
                <div style={{
                  fontSize: '10px',
                  color: palette.muted,
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Détail des prévisions
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '200px', overflowY: 'auto' }}>
                  {forecast.forecasts.map((f, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      background: i === 0 ? `${metric.color}08` : 'transparent',
                    }}>
                      <span style={{ color: palette.muted, fontFamily: "'IBM Plex Mono', monospace", minWidth: '60px' }}>
                        {f.label}
                      </span>
                      <span style={{ color: palette.muted, fontSize: '10px' }}>
                        [{f.min} - {f.max}]
                      </span>
                      <span style={{
                        color: metric.color,
                        fontWeight: 700,
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}>
                        {f.value} {metric.unit}
                      </span>
                      <span style={{
                        color: palette.muted,
                        fontSize: '9px',
                        minWidth: '35px',
                        textAlign: 'right',
                      }}>
                        {f.confidence}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Analyse IA */}
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: 'none',
                  background: isAnalyzing 
                    ? palette.hairline 
                    : 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
                  color: isAnalyzing ? palette.muted : 'white',
                  cursor: isAnalyzing ? 'default' : 'pointer',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  marginBottom: '1rem',
                }}
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw size={14} className="spin" />
                    Analyse en cours...
                  </>
                ) : (
                  <>
                    <Brain size={14} />
                    Analyser avec l'IA
                  </>
                )}
              </button>

              {aiAnalysis && (
                <div style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(106,27,154,0.05))',
                  border: `1px solid rgba(139,92,246,0.2)`,
                  fontSize: '12px',
                  lineHeight: 1.7,
                  color: palette.paper,
                  whiteSpace: 'pre-wrap',
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '8px',
                    color: '#8B5CF6',
                    fontWeight: 600,
                    fontSize: '11px',
                  }}>
                    <Brain size={12} />
                    Analyse IA
                  </div>
                  {aiAnalysis}
                </div>
              )}
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}

// ============================================================
// Composant principal
// ============================================================
export default function MetricsDashboard({ user }) {
  const [activeCategory, setActiveCategory] = useState('financial');
  const [metricsData, setMetricsData] = useState({});
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({});

  const companyKey = user?.id;
  const companyName = user?.company_name || user?.full_name || 'Mon Entreprise';

  // Charger les données
  useEffect(() => {
    loadAllData();
  }, [companyKey]);

  const loadAllData = async () => {
    if (!companyKey) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const result = await companyMetricsService.getCompanyMetrics(companyKey);

      if (result.success) {
        // Grouper par metric_type
        const grouped = {};
        result.data.forEach(row => {
          if (!grouped[row.metric_type]) grouped[row.metric_type] = [];
          grouped[row.metric_type].push(row);
        });
        setMetricsData(grouped);
      }

      const summaryRes = await companyMetricsService.getSummary(companyKey);
      if (summaryRes.success) setSummary(summaryRes.data);
    } catch (error) {
      console.error('Erreur chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  const categoryMetrics = useMemo(() => {
    return getMetricsByCategory(activeCategory);
  }, [activeCategory]);

  const category = METRIC_CATEGORIES[activeCategory];
  const CategoryIcon = ICON_MAP[category.icon] || BarChart3;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '14px',
        padding: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Sparkles size={22} color="white" />
          </div>
          <div>
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 700,
              color: palette.paper,
              margin: 0,
            }}>
              Prévisions futures
            </h2>
            <p style={{ fontSize: '12px', color: palette.muted, margin: '2px 0 0 0' }}>
              Saisissez vos données historiques pour générer des prévisions IA
            </p>
          </div>
        </div>

        {/* Onglets catégories */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {Object.values(METRIC_CATEGORIES).map(cat => {
            const Icon = ICON_MAP[cat.icon] || BarChart3;
            const isActive = activeCategory === cat.key;
            const count = getMetricsByCategory(cat.key).filter(m => summary[m.key]?.count > 0).length;
            const total = getMetricsByCategory(cat.key).length;

            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  border: `1px solid ${isActive ? cat.color : palette.hairline}`,
                  background: isActive ? `${cat.color}15` : 'transparent',
                  color: isActive ? cat.color : palette.muted,
                  cursor: 'pointer',
                  fontSize: '12.5px',
                  fontWeight: isActive ? 600 : 500,
                  transition: 'all 0.3s',
                }}
              >
                <Icon size={14} />
                {cat.label}
                <span style={{
                  fontSize: '9px',
                  padding: '1px 6px',
                  borderRadius: '8px',
                  background: isActive ? `${cat.color}25` : 'rgba(255,255,255,0.05)',
                }}>
                  {count}/{total}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Info catégorie */}
      <div style={{
        padding: '10px 14px',
        borderRadius: '8px',
        background: `${category.color}08`,
        border: `1px solid ${category.color}20`,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <CategoryIcon size={14} color={category.color} />
        <span style={{ fontSize: '12px', color: palette.muted }}>
          {category.description} • {categoryMetrics.length} métriques disponibles
        </span>
      </div>

      {/* Liste des métriques */}
      {loading ? (
        <div style={{ padding: '3rem', textAlign: 'center', color: palette.muted }}>
          <RefreshCw size={24} className="spin" />
          <p style={{ fontSize: '12px', marginTop: '0.5rem' }}>Chargement des métriques...</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {categoryMetrics.map(metric => (
            <MetricCard
              key={metric.key}
              metric={metric}
              companyKey={companyKey}
              companyName={companyName}
              historicalData={metricsData[metric.key] || []}
              onRefresh={loadAllData}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin { animation: spin 0.8s linear infinite; }
      `}</style>
    </div>
  );
}