// app/src/components/investisseur/VeilleEconomique/VeilleDashboard.jsx
import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  RefreshCw,
  Activity,
  Brain,
  Sparkles,
  Newspaper,
  Zap,
  Calendar,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react';
import { palette } from '../../../config/theme';
import VeilleIndicateurs from './VeilleIndicateurs';
import VeilleGraphiques from './VeilleGraphiques';
import VeilleSources from './VeilleSources';
import VeilleActualites from './VeilleActualites';
import economicDataService from '../../../config/economicDataService';

export default function VeilleDashboard({ onBack }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [indicateurs, setIndicateurs] = useState(null);
  const [selectedIndicateur, setSelectedIndicateur] = useState('inflation');
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    loadData();
    
    if (isLive) {
      economicDataService.startLiveUpdates((newData) => {
        setData(newData);
        setIndicateurs(newData);
        setLastUpdate(new Date());
      }, 300000); // 5 minutes
    }

    return () => {
      economicDataService.stopLiveUpdates();
    };
  }, [isLive]);

  const loadData = async () => {
    setLoading(true);
    try {
      const result = await economicDataService.fetchIndicateurs();
      setData(result);
      setIndicateurs(result);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Erreur chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadData();
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      padding: "1.5rem",
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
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
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={onBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '14px',
              padding: '8px 16px',
              borderRadius: '4px',
            }}
          >
            <ArrowLeft size={18} /> Retour
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: `linear-gradient(135deg, ${palette.teal}, #7c3aed)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Activity size={20} color="white" />
            </div>
            <div>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '18px',
                color: palette.paper,
              }}>
                Veille Économique
              </span>
              <div style={{
                fontSize: '10px',
                color: palette.muted,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}>
                <Sparkles size={10} color={palette.teal} />
                Données en temps réel • Sources officielles
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {lastUpdate && (
            <span style={{
              fontSize: '10px',
              color: palette.muted,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <Calendar size={12} />
              {lastUpdate.toLocaleTimeString('fr-FR')}
            </span>
          )}
          <button
            onClick={() => setIsLive(!isLive)}
            style={{
              padding: '6px 12px',
              borderRadius: '4px',
              border: `1px solid ${isLive ? palette.positive : palette.hairline}`,
              background: isLive ? 'rgba(52, 211, 153, 0.1)' : 'transparent',
              color: isLive ? palette.positive : palette.muted,
              cursor: 'pointer',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Zap size={12} />
            {isLive ? 'Live' : 'Pause'}
          </button>
          <button
            onClick={handleRefresh}
            style={{
              padding: '6px 12px',
              borderRadius: '4px',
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
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Indicateurs clés */}
      <VeilleIndicateurs data={indicateurs} />

      {/* Graphiques */}
      <VeilleGraphiques 
        data={data}
        indicateur={selectedIndicateur}
        onIndicateurChange={setSelectedIndicateur}
      />

      {/* Sources et Actualités */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '1.5rem',
        marginTop: '1.5rem',
      }}>
        <VeilleSources />
        <VeilleActualites />
      </div>

      {/* Footer */}
      <div style={{
        marginTop: '2rem',
        padding: '1rem 1.5rem',
        borderTop: `1px solid ${palette.hairline}`,
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: '10px',
        color: palette.muted,
      }}>
        <span>🟢 Système opérationnel</span>
        <span>📊 Données: INS • BCT • FIPA • CEPEX • BVMT • Banque Mondiale</span>
        <span>🤖 IA v2.0 • Mise à jour: {lastUpdate?.toLocaleString('fr-FR')}</span>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: palette.ink,
      color: palette.paper,
    }}>
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        border: '3px solid transparent',
        borderTopColor: palette.teal,
        borderRightColor: '#7c3aed',
        animation: 'spin 1s linear infinite',
      }} />
      <p style={{ marginTop: '2rem', color: palette.muted }}>
        Chargement des indicateurs économiques...
      </p>
    </div>
  );
}