// app/src/components/investisseur/VeilleEconomique/VeilleIndicateurs.jsx
import { 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Activity,
  DollarSign,
  Users,
  Building2,
  Briefcase,
  BarChart3,
  Landmark,
  Globe,
  Store,
  Banknote
} from 'lucide-react';
import { palette } from '../../../config/theme';

const getTendanceIcon = (tendance) => {
  if (tendance === 'up') return <TrendingUp size={14} color={palette.positive} />;
  if (tendance === 'down') return <TrendingDown size={14} color={palette.negative} />;
  return <Minus size={14} color={palette.muted} />;
};

const getTendanceColor = (tendance) => {
  if (tendance === 'up') return palette.positive;
  if (tendance === 'down') return palette.negative;
  return palette.muted;
};

export default function VeilleIndicateurs({ data }) {
  if (!data) return null;

  const indicateurs = [
    {
      id: 'inflation',
      label: 'Inflation (IPC)',
      valeur: `${data.inflation?.valeur}%`,
      variation: data.inflation?.variation,
      tendance: data.inflation?.tendance,
      source: data.inflation?.source || 'INS',
      icon: Activity,
      color: palette.teal,
      lien: 'https://www.ins.tn/statistiques'
    },
    {
      id: 'pib',
      label: 'PIB',
      valeur: `${data.pib?.valeur} ${data.pib?.unite || 'milliards TND'}`,
      variation: data.pib?.variation,
      tendance: data.pib?.tendance,
      source: data.pib?.source || 'INS',
      icon: BarChart3,
      color: '#34d399',
      lien: 'https://ins.tn/en/publication'
    },
    {
      id: 'croissance',
      label: 'Croissance économique',
      valeur: `${data.croissance?.valeur}%`,
      variation: data.croissance?.variation,
      tendance: data.croissance?.tendance,
      source: data.croissance?.source || 'INS',
      icon: TrendingUp,
      color: '#fbbf24',
      lien: 'https://www.ins.tn/en'
    },
    {
      id: 'chomage',
      label: 'Taux de chômage',
      valeur: `${data.chomage?.valeur}%`,
      variation: data.chomage?.variation,
      tendance: data.chomage?.tendance,
      source: data.chomage?.source || 'INS',
      icon: Users,
      color: '#f87171',
      lien: 'https://www.ins.tn/en'
    },
    {
      id: 'tauxDirecteur',
      label: 'Taux directeur',
      valeur: `${data.tauxDirecteur?.valeur}%`,
      variation: data.tauxDirecteur?.variation,
      tendance: data.tauxDirecteur?.tendance,
      source: data.tauxDirecteur?.source || 'BCT',
      icon: Landmark,
      color: '#60a5fa',
      lien: 'https://www.bct.gov.tn'
    },
    {
      id: 'reserves',
      label: 'Réserves en devises',
      valeur: `${data.reservesDevises?.valeur} ${data.reservesDevises?.unite || 'milliards TND'}`,
      variation: data.reservesDevises?.variation,
      tendance: data.reservesDevises?.tendance,
      source: data.reservesDevises?.source || 'BCT',
      icon: Banknote,
      color: '#a78bfa',
      lien: 'https://www.bct.gov.tn/bct/siteprod/statistiques.jsp'
    },
    {
      id: 'tauxChange',
      label: 'Taux de change',
      valeur: `${data.tauxChange?.valeur} ${data.tauxChange?.unite || 'TND/USD'}`,
      variation: data.tauxChange?.variation,
      tendance: data.tauxChange?.tendance,
      source: data.tauxChange?.source || 'BCT',
      icon: Globe,
      color: '#f472b6',
      lien: 'https://www.bct.gov.tn/bct/siteprod/changes.jsp'
    },
    {
      id: 'ide',
      label: 'IDE cumulés',
      valeur: `${data.ide?.valeur} ${data.ide?.unite || 'millions TND'}`,
      variation: data.ide?.variation,
      tendance: data.ide?.tendance,
      source: data.ide?.source || 'FIPA',
      icon: Building2,
      color: '#34d399',
      lien: 'https://www.investintunisia.tn'
    },
    {
      id: 'exportations',
      label: 'Exportations',
      valeur: `${data.exportations?.valeur} ${data.exportations?.unite || 'milliards TND'}`,
      variation: data.exportations?.variation,
      tendance: data.exportations?.tendance,
      source: data.exportations?.source || 'CEPEX',
      icon: Store,
      color: '#f59e0b',
      lien: 'https://www.cepex.nat.tn'
    },
    {
      id: 'bvmt',
      label: 'BVMT Index',
      valeur: `${data.bvmtIndex?.valeur}`,
      variation: data.bvmtIndex?.variation,
      tendance: data.bvmtIndex?.tendance,
      source: data.bvmtIndex?.source || 'BVMT',
      icon: Briefcase,
      color: '#60a5fa',
      lien: 'https://www.bvmt.com.tn'
    },
    {
      id: 'population',
      label: 'Population',
      valeur: `${(data.population?.valeur / 1000000).toFixed(2)}M`,
      variation: data.population?.variation,
      tendance: data.population?.tendance,
      source: data.population?.source || 'INS',
      icon: Users,
      color: '#a78bfa',
      lien: 'https://www.ins.tn/en/publication'
    },
    {
      id: 'balanceCommerciale',
      label: 'Balance commerciale',
      valeur: `${data.balanceCommerciale?.valeur} ${data.balanceCommerciale?.unite || 'milliards TND'}`,
      variation: data.balanceCommerciale?.variation,
      tendance: data.balanceCommerciale?.tendance,
      source: data.balanceCommerciale?.source || 'INS',
      icon: Activity,
      color: '#f87171',
      lien: 'https://ins.tn/statistiques'
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: '0.75rem',
      marginBottom: '1.5rem',
    }}>
      {indicateurs.map((item) => {
        const Icon = item.icon;
        const isPositive = item.tendance === 'up' || item.tendance === 'stable';
        const isNegative = item.tendance === 'down';
        
        return (
          <a
            key={item.id}
            href={item.lien}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              padding: '0.75rem 1rem',
              background: palette.inkElevated,
              borderRadius: '8px',
              border: `1px solid ${palette.hairline}`,
              textDecoration: 'none',
              transition: 'all 0.3s',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = item.color;
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '4px',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '4px',
                  background: `${item.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Icon size={12} color={item.color} />
                </div>
                <span style={{
                  fontSize: '10px',
                  color: palette.muted,
                  fontWeight: 500,
                }}>
                  {item.label}
                </span>
              </div>
              {item.source && (
                <span style={{
                  fontSize: '7px',
                  color: palette.muted,
                  background: 'rgba(255,255,255,0.05)',
                  padding: '1px 6px',
                  borderRadius: '8px',
                }}>
                  {item.source}
                </span>
              )}
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
            }}>
              <span style={{
                fontSize: '18px',
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                color: palette.paper,
              }}>
                {item.valeur}
              </span>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}>
                {getTendanceIcon(item.tendance)}
                <span style={{
                  fontSize: '11px',
                  color: getTendanceColor(item.tendance),
                  fontWeight: 500,
                }}>
                  {item.variation > 0 ? '+' : ''}{item.variation}%
                </span>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}