// app/src/components/Layout/Navigation.jsx
import { Grid, Rocket, Newspaper, Brain, Calculator, Briefcase, PieChart, FileText, Target, Shield } from 'lucide-react';
import { palette } from '../../config/theme';

const NAV_ITEMS = {
  investisseur: [
    { id: 'dashboard', label: 'Tableau de bord', icon: Grid },
    { id: 'evaluate', label: 'Évaluer un projet', icon: Rocket },
    { id: 'veille', label: 'Veille Économique', icon: Newspaper },
    { id: 'intelligence', label: 'IA Intelligence', icon: Brain },
    { id: 'budget', label: 'Budget Digital', icon: Calculator },

  ],
  entreprise: [
    { id: 'dashboard', label: 'Tableau de bord', icon: Grid },
    { id: 'opportunities', label: 'Opportunités', icon: Target },
    { id: 'reports', label: 'Rapports', icon: FileText },
    { id: 'analytics', label: 'Analytiques', icon: PieChart },
  ],
  client: [
    { id: 'dashboard', label: 'Tableau de bord', icon: Grid },
    { id: 'budget', label: 'Budget Digital', icon: Calculator },
    { id: 'projets', label: 'Mes Projets', icon: FileText },
    { id: 'support', label: 'Support', icon: Shield },
  ],
};

export default function Navigation({ 
  profileKey, 
  currentView, 
  onNavigate,
  isMobileMenuOpen,
  onMobileMenuToggle 
}) {
  const navItems = NAV_ITEMS[profileKey] || NAV_ITEMS.investisseur;

  return (
    <>
      {/* Navigation Desktop */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        padding: '0.6rem 1.5rem',
        background: 'rgba(255,255,255,0.015)',
        borderBottom: `1px solid ${palette.hairline}`,
        borderTop: `1px solid rgba(42, 42, 53, 0.2)`,
        flexWrap: 'wrap',
      }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '7px 18px',
                borderRadius: '8px',
                background: isActive ? `rgba(45, 212, 191, 0.12)` : 'transparent',
                border: isActive ? `1px solid ${palette.teal}` : '1px solid transparent',
                color: isActive ? palette.teal : palette.muted,
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: isActive ? 600 : 400,
                fontFamily: "'IBM Plex Sans', sans-serif",
                whiteSpace: 'nowrap',
                transition: 'all 0.25s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = palette.paper;
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = palette.muted;
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              <Icon size={15} />
              {item.label}
              {isActive && (
                <span style={{
                  position: 'absolute',
                  bottom: '-2px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '20px',
                  height: '3px',
                  borderRadius: '2px',
                  background: palette.teal,
                  boxShadow: '0 0 12px rgba(45, 212, 191, 0.4)',
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* Navigation Mobile (menu déroulant) */}
      {isMobileMenuOpen && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '0.5rem 1.5rem 1rem',
          background: palette.inkElevated,
          borderBottom: `1px solid ${palette.hairline}`,
          gap: '4px',
          animation: 'fadeInDown 0.3s ease',
        }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  background: isActive ? `rgba(45, 212, 191, 0.12)` : 'transparent',
                  border: isActive ? `1px solid ${palette.teal}` : '1px solid transparent',
                  color: isActive ? palette.teal : palette.muted,
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: isActive ? 600 : 400,
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  transition: 'all 0.25s ease',
                  width: '100%',
                  textAlign: 'left',
                }}
              >
                <Icon size={16} />
                {item.label}
                {isActive && (
                  <span style={{
                    marginLeft: 'auto',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: palette.teal,
                  }} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}