// app/src/components/investisseur/VeilleEconomique/VeilleSources.jsx
import { ExternalLink, Database, Shield, Globe } from 'lucide-react';
import { palette } from '../../../config/theme';

const SOURCES = [
  {
    id: 'ins',
    name: 'Institut National de la Statistique',
    description: 'Données officielles : Inflation, PIB, Chômage, Population',
    url: 'https://www.ins.tn',
    icon: Database,
    color: palette.teal,
    categories: ['Inflation', 'PIB', 'Chômage', 'Population', 'Balance commerciale']
  },
  {
    id: 'bct',
    name: 'Banque Centrale de Tunisie',
    description: 'Taux directeur, Réserves en devises, Taux de change',
    url: 'https://www.bct.gov.tn',
    icon: Shield,
    color: '#60a5fa',
    categories: ['Taux directeur', 'Réserves en devises', 'Taux de change']
  },
  {
    id: 'fipa',
    name: 'FIPA Tunisie',
    description: 'Investissements étrangers directs (IDE)',
    url: 'https://www.investintunisia.tn',
    icon: Globe,
    color: '#34d399',
    categories: ['IDE cumulés', 'Investissements étrangers']
  },
  {
    id: 'cepex',
    name: 'CEPEX',
    description: 'Exportations et commerce extérieur',
    url: 'https://www.cepex.nat.tn',
    icon: Database,
    color: '#f59e0b',
    categories: ['Exportations', 'Commerce extérieur']
  },
  {
    id: 'bvmt',
    name: 'Bourse de Tunis (BVMT)',
    description: 'Marché financier tunisien',
    url: 'https://www.bvmt.com.tn',
    icon: Database,
    color: '#fbbf24',
    categories: ['BVMT Index', 'Marché financier']
  },
  {
    id: 'worldbank',
    name: 'Banque Mondiale',
    description: 'Données économiques internationales',
    url: 'https://donnees.banquemondiale.org/pays/tunisie',
    icon: Globe,
    color: '#a78bfa',
    categories: ['PIB', 'Croissance', 'Indicateurs mondiaux']
  }
];

export default function VeilleSources() {
  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: "8px",
      padding: "1.5rem",
    }}>
      <h3 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: "16px",
        color: palette.paper,
        margin: "0 0 1rem 0",
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <Database size={18} color={palette.teal} />
        Sources officielles
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {SOURCES.map((source) => {
          const Icon = source.icon;
          return (
            <a
              key={source.id}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '0.75rem 1rem',
                borderRadius: '6px',
                border: `1px solid ${palette.hairline}`,
                textDecoration: 'none',
                background: 'rgba(255,255,255,0.02)',
                transition: 'all 0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = source.color;
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                background: `${source.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon size={14} color={source.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{
                    color: palette.paper,
                    fontSize: '13px',
                    fontWeight: 500,
                  }}>
                    {source.name}
                  </span>
                  <ExternalLink size={12} color={palette.muted} />
                </div>
                <div style={{
                  color: palette.muted,
                  fontSize: '11px',
                  marginTop: '2px',
                }}>
                  {source.description}
                </div>
                <div style={{
                  display: 'flex',
                  gap: '4px',
                  flexWrap: 'wrap',
                  marginTop: '4px',
                }}>
                  {source.categories.slice(0, 3).map((cat, i) => (
                    <span key={i} style={{
                      fontSize: '8px',
                      padding: '1px 6px',
                      borderRadius: '8px',
                      background: `${source.color}20`,
                      color: source.color,
                    }}>
                      {cat}
                    </span>
                  ))}
                  {source.categories.length > 3 && (
                    <span style={{
                      fontSize: '8px',
                      padding: '1px 6px',
                      borderRadius: '8px',
                      background: palette.hairline,
                      color: palette.muted,
                    }}>
                      +{source.categories.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}