// app/src/components/investisseur/EconomicIntelligence/SmartEconomicDashboard.jsx
import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Brain, TrendingUp, TrendingDown, Sparkles, Zap, BarChart3, Map,
  Clock, Loader, MessageSquare, Lightbulb, AlertCircle, CheckCircle,
  Download, Share2, RefreshCw, Maximize2, Minimize2, ArrowRight,
  Grid, PieChart, Target, Rocket, Shield, DollarSign, Users, Activity,
  Filter, X, ChevronDown, ChevronUp, Star, Flame, Award, Globe
} from 'lucide-react';
import { palette } from '../../../config/theme';
import DynamicChart from './DynamicChart';
import SmartMap from './SmartMap';
import NLPQuery from './NLPQuery';
import AnomalyDetector from './AnomalyDetector';
import ScenarioSimulator from './ScenarioSimulator';
import aiIntelligenceService from '../../../config/aiIntelligenceService';

// ============ COMPOSANTS DE CHARGEMENT ET ANIMATIONS ============

function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('Initialisation du système IA...');
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = Math.min(prev + Math.random() * 15, 100);
        if (next >= 100) {
          clearInterval(interval);
        }
        return next;
      });
    }, 100);
    
    const messages = [
      'Initialisation du système IA...',
      'Analyse des données économiques...',
      'Chargement des modèles prédictifs...',
      'Connexion aux sources de données...',
      'Calcul des indicateurs clés...',
      'Préparation des insights...'
    ];
    
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      setMessage(messages[msgIndex % messages.length]);
      msgIndex++;
    }, 600);
    
    return () => {
      clearInterval(interval);
      clearInterval(msgInterval);
    };
  }, []);
  
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: `radial-gradient(circle at 50% 50%, ${palette.inkElevated} 0%, ${palette.ink} 100%)`,
      color: palette.paper,
    }}>
      <div style={{
        position: 'relative',
        width: '120px',
        height: '120px',
        marginBottom: '2rem',
      }}>
        {/* Anneaux de chargement animés */}
        <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '3px solid transparent',
          borderTopColor: palette.teal,
          borderRightColor: '#7c3aed',
          animation: 'spin 1.5s linear infinite',
        }} />
        <div style={{
          position: 'absolute',
          inset: '15px',
          borderRadius: '50%',
          border: '3px solid transparent',
          borderTopColor: '#F6C100',
          borderLeftColor: '#6A1B9A',
          animation: 'spin 2s linear infinite reverse',
        }} />
        <div style={{
          position: 'absolute',
          inset: '30px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse 1s ease-in-out infinite',
        }}>
          <Brain size={32} color="white" />
        </div>
      </div>
      
      <p style={{ 
        marginTop: '1rem', 
        color: palette.muted,
        fontSize: '14px',
        fontFamily: "'IBM Plex Sans', sans-serif",
      }}>
        {message}
      </p>
      
      {/* Barre de progression */}
      <div style={{
        width: '300px',
        height: '4px',
        background: palette.hairline,
        borderRadius: '2px',
        marginTop: '1rem',
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #6A1B9A, #F6C100, #2dd4bf)',
          borderRadius: '2px',
          transition: 'width 0.3s ease',
        }} />
      </div>
      
      <div style={{
        marginTop: '1.5rem',
        display: 'flex',
        gap: '0.75rem',
        fontSize: '20px',
        animation: 'fadeInUp 0.5s ease',
      }}>
        {['📊', '🧠', '🌍', '💡', '🚀'].map((emoji, i) => (
          <span key={i} style={{
            animation: `bounce ${1.2 + i * 0.2}s ease-in-out ${i * 0.1}s infinite`,
            display: 'inline-block',
          }}>{emoji}</span>
        ))}
      </div>
      
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// ============ FILTRES DYNAMIQUES ============

function DynamicFilters({ 
  selectedSector, setSelectedSector, 
  selectedRegion, setSelectedRegion, 
  period, setPeriod,
  riskLevel, setRiskLevel,
  onApplyFilters, onReset
}) {
  const [showFilters, setShowFilters] = useState(false);
  const [tempFilters, setTempFilters] = useState({
    sector: selectedSector,
    region: selectedRegion,
    period: period,
    riskLevel: riskLevel
  });

  const sectors = [
    { id: 'TIC', label: '📱 TIC', icon: '💻' },
    { id: 'Énergie', label: '⚡ Énergie', icon: '🔋' },
    { id: 'Agroalimentaire', label: '🌾 Agro', icon: '🌿' },
    { id: 'Tourisme', label: '🌍 Tourisme', icon: '🏖️' },
    { id: 'Industrie', label: '🏭 Industrie', icon: '⚙️' },
    { id: 'Santé', label: '🏥 Santé', icon: '💊' },
    { id: 'Transport', label: '🚄 Transport', icon: '🚂' },
    { id: 'Finance', label: '🏦 Finance', icon: '💰' },
  ];

  const regions = [
    { id: 'Tunis', label: '📍 Tunis' },
    { id: 'Sfax', label: '📍 Sfax' },
    { id: 'Sousse', label: '📍 Sousse' },
    { id: 'Kairouan', label: '📍 Kairouan' },
    { id: 'Bizerte', label: '📍 Bizerte' },
    { id: 'Gabès', label: '📍 Gabès' },
    { id: 'Monastir', label: '📍 Monastir' },
    { id: 'Mahdia', label: '📍 Mahdia' },
    { id: 'Jendouba', label: '📍 Jendouba' },
    { id: 'Le Kef', label: '📍 Le Kef' },
    { id: 'Ariana', label: '📍 Ariana' },
    { id: 'Ben Arous', label: '📍 Ben Arous' },
  ];

  const periods = [
    { id: '3m', label: '3 mois' },
    { id: '6m', label: '6 mois' },
    { id: '1y', label: '1 an' },
    { id: '3y', label: '3 ans' },
    { id: '5y', label: '5 ans' },
  ];

  const applyFilters = () => {
    setSelectedSector(tempFilters.sector);
    setSelectedRegion(tempFilters.region);
    setPeriod(tempFilters.period);
    setRiskLevel(tempFilters.riskLevel);
    onApplyFilters?.(tempFilters);
    setShowFilters(false);
  };

  const resetFilters = () => {
    const defaults = { sector: 'TIC', region: null, period: '1y', riskLevel: 'all' };
    setTempFilters(defaults);
    setSelectedSector(defaults.sector);
    setSelectedRegion(defaults.region);
    setPeriod(defaults.period);
    setRiskLevel(defaults.riskLevel);
    onReset?.();
  };

  return (
    <div style={{
      background: palette.inkElevated,
      borderRadius: '12px',
      border: `1px solid ${palette.hairline}`,
      marginBottom: '1.5rem',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem 1rem',
        cursor: 'pointer',
        borderBottom: showFilters ? `1px solid ${palette.hairline}` : 'none',
      }}
      onClick={() => setShowFilters(!showFilters)}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Filter size={18} color={palette.teal} />
          <span style={{ fontWeight: 600, fontSize: '14px' }}>Filtres dynamiques</span>
          <span style={{
            background: 'rgba(45, 212, 191, 0.1)',
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '11px',
            color: palette.teal,
          }}>
            {selectedSector} · {selectedRegion || 'Toutes régions'} · {period}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </div>

      {showFilters && (
        <div style={{
          padding: '1rem',
          background: 'rgba(255,255,255,0.02)',
          animation: 'slideDown 0.3s ease',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            
            {/* Secteur */}
            <div>
              <label style={{ color: palette.muted, fontSize: '12px', marginBottom: '6px', display: 'block' }}>
                🏭 Secteur
              </label>
              <select
                value={tempFilters.sector}
                onChange={(e) => setTempFilters({ ...tempFilters, sector: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: `1px solid ${palette.hairline}`,
                  background: palette.ink,
                  color: palette.paper,
                  fontSize: '13px',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
                {sectors.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>

            {/* Région */}
            <div>
              <label style={{ color: palette.muted, fontSize: '12px', marginBottom: '6px', display: 'block' }}>
                📍 Région
              </label>
              <select
                value={tempFilters.region || ''}
                onChange={(e) => setTempFilters({ ...tempFilters, region: e.target.value || null })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: `1px solid ${palette.hairline}`,
                  background: palette.ink,
                  color: palette.paper,
                  fontSize: '13px',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
                <option value="">Toutes les régions</option>
                {regions.map(r => (
                  <option key={r.id} value={r.id}>{r.label}</option>
                ))}
              </select>
            </div>

            {/* Période */}
            <div>
              <label style={{ color: palette.muted, fontSize: '12px', marginBottom: '6px', display: 'block' }}>
                ⏰ Période
              </label>
              <select
                value={tempFilters.period}
                onChange={(e) => setTempFilters({ ...tempFilters, period: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: `1px solid ${palette.hairline}`,
                  background: palette.ink,
                  color: palette.paper,
                  fontSize: '13px',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
                {periods.map(p => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>

            {/* Niveau de risque */}
            <div>
              <label style={{ color: palette.muted, fontSize: '12px', marginBottom: '6px', display: 'block' }}>
                ⚠️ Niveau de risque
              </label>
              <select
                value={tempFilters.riskLevel}
                onChange={(e) => setTempFilters({ ...tempFilters, riskLevel: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: `1px solid ${palette.hairline}`,
                  background: palette.ink,
                  color: palette.paper,
                  fontSize: '13px',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
                <option value="all">Tous les niveaux</option>
                <option value="low">🟢 Risque faible</option>
                <option value="medium">🟡 Risque moyen</option>
                <option value="high">🔴 Risque élevé</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginTop: '1rem', justifyContent: 'flex-end' }}>
            <button
              onClick={resetFilters}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <X size={14} /> Réinitialiser
            </button>
            <button
              onClick={applyFilters}
              style={{
                padding: '8px 20px',
                borderRadius: '6px',
                border: 'none',
                background: `linear-gradient(135deg, ${palette.teal}, #7c3aed)`,
                color: 'white',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={14} /> Appliquer
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 500px; }
        }
      `}</style>
    </div>
  );
}

// ============ STATISTIQUES ANIMÉES ============

function AnimatedCounter({ value, duration = 1.5 }) {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    const start = Date.now();
    const end = start + duration * 1000;
    
    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - start) / (end - start), 1);
      setDisplayValue(value * progress);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  }, [value, duration]);
  
  return <span>{displayValue.toFixed(1)}</span>;
}

function AIStats({ predictions, anomalies, insights, period }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
      marginBottom: '1.5rem',
    }}>
      <div style={{
        padding: '1.25rem',
        background: `linear-gradient(135deg, ${palette.inkElevated} 0%, ${palette.inkElevated} 100%)`,
        borderRadius: '12px',
        border: `1px solid ${palette.hairline}`,
        position: 'relative',
        overflow: 'hidden',
        animation: 'fadeInUp 0.5s ease',
      }}>
        <div style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'rgba(45, 212, 191, 0.1)',
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <TrendingUp size={18} color={palette.teal} />
          <span style={{ color: palette.muted, fontSize: '12px' }}>Croissance prévue ({period})</span>
        </div>
        <div style={{ fontSize: '32px', fontWeight: 700, color: palette.teal }}>
          <AnimatedCounter value={parseFloat(predictions?.growth || '0')} />
          <span style={{ fontSize: '16px' }}>%</span>
        </div>
        <div style={{ color: palette.muted, fontSize: '11px', marginTop: '4px' }}>
          Confiance: {predictions?.confidence || 85}%
        </div>
        <div style={{
          marginTop: '8px',
          height: '4px',
          background: palette.hairline,
          borderRadius: '2px',
          overflow: 'hidden',
        }}>
          <div style={{
            width: `${predictions?.confidence || 85}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${palette.teal}, #7c3aed)`,
            borderRadius: '2px',
            transition: 'width 1s ease',
          }} />
        </div>
      </div>

      <div style={{
        padding: '1.25rem',
        background: palette.inkElevated,
        borderRadius: '12px',
        border: `1px solid ${palette.hairline}`,
        animation: 'fadeInUp 0.5s ease 0.1s both',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <AlertCircle size={18} color={anomalies?.length > 0 ? palette.negative : palette.positive} />
          <span style={{ color: palette.muted, fontSize: '12px' }}>Anomalies détectées</span>
        </div>
        <div style={{ fontSize: '32px', fontWeight: 700, color: anomalies?.length > 0 ? palette.negative : palette.positive }}>
          {anomalies?.length || 0}
        </div>
        <div style={{ color: palette.muted, fontSize: '11px', marginTop: '4px' }}>
          {anomalies?.length > 0 ? '⚠️ Attention requise' : '✅ Système stable'}
        </div>
        {anomalies?.length > 0 && (
          <div style={{
            marginTop: '8px',
            padding: '4px 8px',
            background: 'rgba(248, 113, 113, 0.1)',
            borderRadius: '4px',
            fontSize: '10px',
            color: palette.negative,
          }}>
            Action recommandée: Vérifier les alertes
          </div>
        )}
      </div>

      <div style={{
        padding: '1.25rem',
        background: palette.inkElevated,
        borderRadius: '12px',
        border: `1px solid ${palette.hairline}`,
        animation: 'fadeInUp 0.5s ease 0.2s both',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Lightbulb size={18} color="#F6C100" />
          <span style={{ color: palette.muted, fontSize: '12px' }}>Insights IA</span>
        </div>
        <div style={{ fontSize: '32px', fontWeight: 700, color: '#F6C100' }}>
          {insights?.length || 0}
        </div>
        <div style={{ color: palette.muted, fontSize: '11px', marginTop: '4px' }}>
          Analyse en continu
        </div>
        <div style={{
          marginTop: '8px',
          display: 'flex',
          gap: '4px',
          flexWrap: 'wrap',
        }}>
          {insights?.slice(0, 3).map((insight, i) => (
            <span key={i} style={{
              fontSize: '9px',
              padding: '2px 6px',
              background: 'rgba(246, 193, 0, 0.1)',
              borderRadius: '10px',
              color: '#F6C100',
              maxWidth: '100%',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {insight.type === 'opportunity' ? '💡' : '⚠️'} {insight.title}
            </span>
          ))}
        </div>
      </div>

      <div style={{
        padding: '1.25rem',
        background: `linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(246, 193, 0, 0.05) 100%)`,
        borderRadius: '12px',
        border: `1px solid ${palette.hairline}`,
        animation: 'fadeInUp 0.5s ease 0.3s both',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-30px',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'rgba(124, 58, 237, 0.1)',
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Star size={18} color="#F6C100" />
          <span style={{ color: palette.muted, fontSize: '12px' }}>Score d'opportunité</span>
        </div>
        <div style={{ fontSize: '32px', fontWeight: 700, color: palette.positive }}>
          <AnimatedCounter value={92} />
          <span style={{ fontSize: '16px' }}>/100</span>
        </div>
        <div style={{ color: palette.muted, fontSize: '11px', marginTop: '4px' }}>
          {92 > 80 ? '🌟 Excellent moment' : '📊 Analyser' }
        </div>
        <div style={{
          marginTop: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '10px',
          color: palette.positive,
        }}>
          <Flame size={12} />
          <span>Opportunité détectée</span>
        </div>
      </div>
    </div>
  );
}

// ============ COMPOSANT PRINCIPAL ============

export default function SmartEconomicDashboard({ onBack }) {
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState('overview');
  const [predictions, setPredictions] = useState(null);
  const [anomalies, setAnomalies] = useState([]);
  const [insights, setInsights] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [isLive, setIsLive] = useState(true);
  const [selectedSector, setSelectedSector] = useState('TIC');
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [period, setPeriod] = useState('1y');
  const [riskLevel, setRiskLevel] = useState('all');
  const [fullscreen, setFullscreen] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [showAIInsights, setShowAIInsights] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      // Simulation de chargement des données
      await new Promise(resolve => setTimeout(resolve, 800));

      // Données dynamiques basées sur les filtres
      const sectorMultiplier = {
        'TIC': 1.3,
        'Énergie': 1.1,
        'Agroalimentaire': 0.8,
        'Tourisme': 0.9,
        'Industrie': 0.7,
        'Santé': 1.0,
        'Transport': 0.85,
        'Finance': 1.15
      };

      const regionMultiplier = {
        'Tunis': 1.2,
        'Sfax': 1.0,
        'Sousse': 1.15,
        'Kairouan': 0.8,
        'Bizerte': 0.9,
        'Gabès': 0.75,
        'Monastir': 1.1,
        'Mahdia': 0.85,
        'Jendouba': 0.6,
        'Le Kef': 0.55,
        'Ariana': 1.05,
        'Ben Arous': 0.95
      };

      const baseGrowth = (4 + Math.random() * 5) * (sectorMultiplier[selectedSector] || 1) * (regionMultiplier[selectedRegion] || 1);
      
      const mockPredictions = {
        growth: baseGrowth.toFixed(1),
        confidence: Math.floor(70 + Math.random() * 25),
        sector: selectedSector,
        region: selectedRegion,
        period: period,
        forecast: Array.from({ length: 12 }, (_, i) => ({
          month: i + 1,
          value: 3 + Math.random() * 7 + (i * 0.15)
        })),
        sectorComparison: [
          { sector: 'TIC', growth: 8.4 },
          { sector: 'Énergie', growth: 6.2 },
          { sector: 'Agro', growth: 4.8 },
          { sector: 'Tourisme', growth: 5.6 },
          { sector: 'Industrie', growth: 3.9 },
          { sector: 'Santé', growth: 6.8 },
        ]
      };
      setPredictions(mockPredictions);

      // Anomalies dynamiques
      const mockAnomalies = [];
      const anomalyChance = riskLevel === 'all' ? 0.6 : riskLevel === 'high' ? 0.9 : 0.4;
      
      if (Math.random() < anomalyChance) {
        mockAnomalies.push({
          id: 1,
          title: `Anomalie sectorielle ${selectedSector}`,
          description: `Activité inhabituelle détectée dans le secteur ${selectedSector}`,
          severity: Math.random() > 0.5 ? 'critical' : 'warning',
          impact: 'Impact potentiel sur les prix et la concurrence',
          timestamp: new Date().toLocaleTimeString(),
          sector: selectedSector
        });
      }

      if (selectedRegion && Math.random() > 0.5) {
        mockAnomalies.push({
          id: 2,
          title: `Fluctuation régionale - ${selectedRegion}`,
          description: `Les données montrent une variation de ±15% dans la région ${selectedRegion}`,
          severity: 'warning',
          impact: 'Surveillance accrue recommandée',
          timestamp: new Date().toLocaleTimeString(),
          region: selectedRegion
        });
      }

      if (Math.random() > 0.7) {
        mockAnomalies.push({
          id: 3,
          title: 'Pic de transactions',
          description: 'Augmentation de 40% des transactions digitales',
          severity: 'critical',
          impact: 'Suspicion d\'activité frauduleuse',
          timestamp: new Date().toLocaleTimeString()
        });
      }

      setAnomalies(mockAnomalies);

      // Insights dynamiques
      const mockInsights = [
        {
          id: 1,
          title: `Croissance ${selectedSector} en ${selectedRegion || 'Tunisie'}`,
          description: `Le secteur ${selectedSector} montre un potentiel de ${mockPredictions.growth}% sur ${period}`,
          type: 'opportunity',
          score: Math.floor(70 + Math.random() * 25)
        },
        {
          id: 2,
          title: 'Nouveaux entrants détectés',
          description: '3 nouvelles entreprises dans le secteur, renforçant la concurrence',
          type: 'warning',
          score: Math.floor(40 + Math.random() * 30)
        },
        {
          id: 3,
          title: `Tendance ${period === '3m' ? 'courte' : period === '5y' ? 'longue' : 'moyenne'} terme`,
          description: `Les indicateurs prévisionnels pour le ${period} montrent une tendance ${parseFloat(mockPredictions.growth) > 5 ? 'positive' : 'modérée'}`,
          type: 'opportunity',
          score: Math.floor(60 + Math.random() * 30)
        }
      ];
      setInsights(mockInsights);

      // Recommandations dynamiques
      const mockRecommendations = [
        {
          id: 1,
          title: `Investir dans ${selectedSector} - ${selectedRegion || 'Tunisie'}`,
          description: `Les données montrent une croissance de ${mockPredictions.growth}% dans le secteur ${selectedSector}`,
          emoji: selectedSector === 'TIC' ? '💻' : selectedSector === 'Énergie' ? '⚡' : selectedSector === 'Tourisme' ? '🌍' : '💡',
          tags: [selectedSector, selectedRegion || 'National', 'Croissance'],
          score: mockPredictions.growth
        },
        {
          id: 2,
          title: `Opportunité ${selectedRegion || 'régionale'} dans les services`,
          description: `Potentiel de croissance de ${(parseFloat(mockPredictions.growth) * 0.8).toFixed(1)}% avec incitations fiscales`,
          emoji: '📈',
          tags: ['Services', selectedRegion || 'Tunisie', 'Opportunité'],
          score: parseFloat(mockPredictions.growth) * 0.8
        }
      ];
      setRecommendations(mockRecommendations);

      setLastUpdate(new Date());

    } catch (error) {
      console.error('Erreur chargement:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedSector, selectedRegion, period, riskLevel]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Rafraîchissement automatique
  useEffect(() => {
    if (!isLive) return;
    
    const interval = setInterval(() => {
      loadData();
    }, 30000);
    
    return () => clearInterval(interval);
  }, [isLive, loadData]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      padding: fullscreen ? "0" : "1.5rem",
      fontFamily: "'IBM Plex Sans', sans-serif",
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Fond animé */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 0,
      }}>
        <div style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'rgba(106, 27, 154, 0.05)',
          filter: 'blur(100px)',
          top: '-100px',
          right: '-100px',
          animation: 'float 8s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(246, 193, 0, 0.05)',
          filter: 'blur(100px)',
          bottom: '-50px',
          left: '-50px',
          animation: 'float 6s ease-in-out infinite reverse',
        }} />
        <div style={{
          position: 'absolute',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          background: 'rgba(45, 212, 191, 0.05)',
          filter: 'blur(80px)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          animation: 'float 10s ease-in-out infinite',
        }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 0',
          borderBottom: `1px solid ${palette.hairline}`,
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem',
          animation: 'fadeInDown 0.5s ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: `linear-gradient(135deg, ${palette.teal}, #7c3aed)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'pulse 2s ease-in-out infinite',
                boxShadow: '0 4px 20px rgba(45, 212, 191, 0.3)',
              }}>
                <Brain size={22} color="white" />
              </div>
              <div>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: '20px',
                  color: palette.paper,
                  display: 'block',
                  background: 'linear-gradient(135deg, #2dd4bf, #7c3aed, #f6c100)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  Economic AI
                </span>
                <div style={{
                  fontSize: '10px',
                  color: palette.muted,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <Sparkles size={10} color={palette.teal} />
                  Intelligence économique prédictive
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '20px',
              background: isLive ? 'rgba(52, 211, 153, 0.1)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${isLive ? palette.positive : palette.hairline}`,
              fontSize: '12px',
            }}>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: isLive ? palette.positive : palette.muted,
                animation: isLive ? 'pulse 1s ease-in-out infinite' : 'none',
              }} />
              {isLive ? 'Live' : 'Pause'}
            </div>
            
            <button
              onClick={() => setIsLive(!isLive)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '12px',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = palette.teal; e.currentTarget.style.color = palette.paper; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = palette.hairline; e.currentTarget.style.color = palette.muted; }}
            >
              <RefreshCw size={14} style={{ animation: isLive ? 'spin 3s linear infinite' : 'none' }} />
            </button>
            
            <button
              onClick={() => setFullscreen(!fullscreen)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '12px',
              }}
            >
              {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            
            <button
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = palette.teal; e.currentTarget.style.color = palette.ink; e.currentTarget.style.borderColor = palette.teal; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = palette.muted; e.currentTarget.style.borderColor = palette.hairline; }}
            >
              <Download size={14} /> Export
            </button>
            
            <button
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Share2 size={14} /> Partager
            </button>
          </div>
        </div>

        {/* Filtres Dynamiques */}
        <DynamicFilters
          selectedSector={selectedSector}
          setSelectedSector={setSelectedSector}
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          period={period}
          setPeriod={setPeriod}
          riskLevel={riskLevel}
          setRiskLevel={setRiskLevel}
          onApplyFilters={loadData}
          onReset={loadData}
        />

        {/* Stats */}
        <AIStats predictions={predictions} anomalies={anomalies} insights={insights} period={period} />

        {/* Navigation */}
        <DashboardNav activeView={activeView} setActiveView={setActiveView} />

        {/* Contenu principal */}
        <div style={{ marginTop: '1.5rem' }}>
          {activeView === 'overview' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <DynamicChart 
                  sector={selectedSector} 
                  predictions={predictions} 
                  period={period}
                  region={selectedRegion}
                />
              </div>
              <SmartMap 
                selectedRegion={selectedRegion} 
                onRegionSelect={setSelectedRegion} 
                sector={selectedSector}
              />
              <NLPQuery 
                sector={selectedSector} 
                region={selectedRegion} 
                period={period}
              />
            </div>
          )}

          {activeView === 'charts' && (
            <DynamicChart 
              sector={selectedSector} 
              predictions={predictions} 
              detailed 
              period={period}
              region={selectedRegion}
            />
          )}

          {activeView === 'map' && (
            <SmartMap 
              detailed 
              selectedRegion={selectedRegion} 
              onRegionSelect={setSelectedRegion}
              sector={selectedSector}
            />
          )}

          {activeView === 'anomalies' && (
            <AnomalyDetector anomalies={anomalies} sector={selectedSector} />
          )}

          {activeView === 'scenarios' && (
            <ScenarioSimulator 
              sector={selectedSector} 
              region={selectedRegion} 
              period={period}
            />
          )}
        </div>

        {/* Overlay Live */}
        {isLive && (
          <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            background: 'rgba(45, 212, 191, 0.1)',
            border: '1px solid rgba(45, 212, 191, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12px',
            color: palette.teal,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 4px 20px rgba(45, 212, 191, 0.1)',
            animation: 'fadeInUp 0.5s ease',
            zIndex: 100,
          }}>
            <Zap size={16} style={{ animation: 'pulse 1s ease-in-out infinite' }} />
            <div>
              <div style={{ fontWeight: 600 }}>Live Dashboard</div>
              <div style={{ fontSize: '10px', opacity: 0.8 }}>
                Dernière MAJ: {lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.8; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// ============ NAVIGATION ============

function DashboardNav({ activeView, setActiveView }) {
  const views = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: Grid, color: palette.teal },
    { id: 'charts', label: 'Graphiques', icon: PieChart, color: '#F6C100' },
    { id: 'map', label: 'Carte', icon: Map, color: '#7c3aed' },
    { id: 'anomalies', label: 'Anomalies', icon: AlertCircle, color: palette.negative },
    { id: 'scenarios', label: 'Scénarios', icon: Target, color: '#fbbf24' },
  ];

  return (
    <div style={{
      display: 'flex',
      gap: '6px',
      padding: '0.75rem',
      marginBottom: '1.5rem',
      background: palette.inkElevated,
      borderRadius: '12px',
      border: `1px solid ${palette.hairline}`,
      overflowX: 'auto',
      animation: 'fadeInUp 0.5s ease',
    }}>
      {views.map((view) => {
        const Icon = view.icon;
        const isActive = activeView === view.id;
        return (
          <button
            key={view.id}
            onClick={() => setActiveView(view.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: '8px',
              background: isActive ? `${view.color}20` : 'transparent',
              border: `1px solid ${isActive ? view.color : 'transparent'}`,
              color: isActive ? view.color : palette.muted,
              cursor: 'pointer',
              fontSize: '12px',
              fontFamily: "'IBM Plex Sans', sans-serif",
              whiteSpace: 'nowrap',
              transition: 'all 0.3s',
              flex: 1,
              justifyContent: 'center',
              position: 'relative',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.color = palette.paper;
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = palette.muted;
              }
            }}
          >
            <Icon size={16} />
            {view.label}
            {isActive && (
              <div style={{
                position: 'absolute',
                bottom: '-1px',
                left: '25%',
                right: '25%',
                height: '2px',
                background: view.color,
                borderRadius: '2px',
                animation: 'slideIn 0.3s ease',
              }} />
            )}
          </button>
        );
      })}
      <style>{`
        @keyframes slideIn {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}