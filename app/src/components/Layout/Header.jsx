// app/src/components/Layout/Header.jsx
import { useState } from 'react';
import {
  Bell,
  User,
  ChevronDown,
  Settings,
  HelpCircle,
  LogOut,
  Grid,
  Rocket,
  Newspaper,
  Brain,
  Calculator,
  Briefcase,
  PieChart,
  FileText,
  Target,
  Shield,
  TrendingUp,
  Activity,
  Users,
  DollarSign,
  Gauge,
  LineChart,
  Globe,
  Clock
} from 'lucide-react';
import { palette } from '../../config/theme';

// Bandeau national avec données dynamiques
const ticker = [
  { label: "Croissance PIB", value: "+2.4%", trend: "up", icon: TrendingUp },
  { label: "Inflation", value: "6.8%", trend: "down", icon: Activity },
  { label: "Chômage", value: "15.3%", trend: "down", icon: Users },
  { label: "IDE cumulés", value: "410M TND", trend: "up", icon: DollarSign },
  { label: "Taux directeur", value: "7.25%", trend: "stable", icon: Gauge },
  { label: "BVMT Index", value: "8,750", trend: "up", icon: LineChart },
];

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

export default function Header({ 
  profileKey, 
  userProfile, 
  onLogout, 
  onNavigate, 
  currentView,
  time 
}) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navItems = NAV_ITEMS[profileKey] || NAV_ITEMS.investisseur;

  const getProfileColor = () => {
    switch(profileKey) {
      case 'investisseur': return '#fbbf24';
      case 'entreprise': return '#2dd4bf';
      case 'client': return '#a78bfa';
      default: return palette.teal;
    }
  };

  const getProfileLabel = () => {
    switch(profileKey) {
      case 'investisseur': return 'Investisseur';
      case 'entreprise': return 'Entreprise';
      case 'client': return 'Client';
      default: return 'Utilisateur';
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  const firstName = userProfile?.full_name?.split(' ')[0] || 'Utilisateur';

  const doubledTicker = [...ticker, ...ticker];

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: palette.ink,
      borderBottom: `1px solid ${palette.hairline}`,
      boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
    }}>
      {/* ============================================================
          TICKER BANDEAU - DÉFILEMENT INFINI
          ============================================================ */}
      <div style={{
        padding: "4px 0",
        background: 'rgba(255,255,255,0.02)',
        borderBottom: `1px solid ${palette.hairline}`,
        overflow: 'hidden',
        position: 'relative',
      }}>
        <div style={{
          display: 'flex',
          gap: "3rem",
          animation: 'tickerScroll 30s linear infinite',
          whiteSpace: 'nowrap',
          width: 'max-content',
        }}>
          {doubledTicker.map((t, i) => {
            const TickerIcon = t.icon;
            const isUp = t.trend === 'up';
            const isDown = t.trend === 'down';
            const isStable = t.trend === 'stable';
            return (
              <div key={i} style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "11px",
                fontWeight: 500,
                padding: "0 0.5rem",
              }}>
                <TickerIcon size={12} color={isUp ? palette.positive : isDown ? palette.negative : palette.muted} />
                <span style={{ color: palette.muted }}>{t.label}</span>
                <span style={{
                  color: isUp ? palette.positive : isDown ? palette.negative : palette.muted,
                  fontWeight: 700,
                }}>
                  {t.value}
                </span>
                <span style={{
                  fontSize: '9px',
                  color: isUp ? palette.positive : isDown ? palette.negative : palette.muted,
                }}>
                  {isUp ? '↗' : isDown ? '↘' : '−'}
                </span>
                {i < doubledTicker.length - 1 && (
                  <span style={{ color: palette.hairline, fontSize: '10px' }}>|</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ============================================================
          LIGNE 1: Logo + Bienvenue + Profil
          ============================================================ */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.6rem 1.5rem',
        borderBottom: `1px solid rgba(42, 42, 53, 0.3)`,
        flexWrap: 'wrap',
        gap: '0.5rem',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '17px',
            fontWeight: 700,
            color: 'white',
            fontFamily: "'Space Grotesk', sans-serif",
            boxShadow: '0 4px 15px rgba(106, 27, 154, 0.3)',
          }}>
            S
          </div>
          <div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "15px",
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <span style={{ color: "#9C27B0" }}>SDE</span>
              <span style={{ 
                color: "#F6C100", 
                fontWeight: 400, 
                fontSize: "9px",
                background: 'rgba(246, 193, 0, 0.1)',
                padding: '1px 8px',
                borderRadius: '10px',
              }}>
                VC LOW
              </span>
            </div>
          </div>
        </div>

        {/* Message de bienvenue - CENTRÉ */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flex: '1',
          justifyContent: 'center',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(255,255,255,0.02)',
            padding: '4px 18px',
            borderRadius: '20px',
            border: `1px solid rgba(45, 212, 191, 0.1)`,
          }}>
            <span style={{
              fontSize: '14px',
              color: palette.muted,
              fontWeight: 400,
            }}>
              {getGreeting()},
            </span>
            <span style={{
              fontSize: '15px',
              color: palette.paper,
              fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
              background: 'linear-gradient(135deg, #9C27B0, #F6C100)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              {firstName}
            </span>
            <span style={{
              fontSize: '12px',
              color: palette.muted,
            }}>
              👋
            </span>
            <span style={{
              display: 'inline-block',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: palette.positive,
              animation: 'pulse 2s infinite',
            }} />
          </div>
        </div>

        {/* Profil & Actions */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexShrink: 0,
        }}>
          {/* Taux de change */}
          <div style={{
            fontSize: '10px',
            color: palette.muted,
            fontFamily: "'IBM Plex Mono', monospace",
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            background: 'rgba(255,255,255,0.03)',
            padding: '4px 12px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
          }}>
            <Globe size={12} />
            <span>USD/TND: <strong style={{ color: palette.paper }}>3.12</strong></span>
          </div>

          {/* Horloge */}
          <div style={{
            fontSize: '10px',
            color: palette.muted,
            fontFamily: "'IBM Plex Mono', monospace",
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 8px',
          }}>
            <Clock size={12} />
            {time}
          </div>

          {/* Notifications */}
          <button style={{
            padding: '6px 8px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: 'pointer',
            position: 'relative',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = palette.teal;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = palette.hairline;
          }}>
            <Bell size={16} />
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: palette.negative,
              fontSize: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 700,
              boxShadow: '0 2px 8px rgba(248, 113, 113, 0.4)',
            }}>3</span>
          </button>

          {/* Profil */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 12px 4px 4px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = getProfileColor();
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
              }}
            >
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '8px',
                background: getProfileColor(),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0a0a0f',
              }}>
                <User size={15} />
              </div>
              <div style={{ 
                textAlign: 'left',
                maxWidth: '80px',
                overflow: 'hidden',
              }}>
                <div style={{
                  fontSize: '12px',
                  color: palette.paper,
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {firstName}
                </div>
                <div style={{
                  fontSize: '9px',
                  color: palette.muted,
                  textTransform: 'capitalize',
                }}>
                  {getProfileLabel()}
                </div>
              </div>
              <ChevronDown size={14} color={palette.muted} />
            </button>

            {/* Menu déroulant profil */}
            {showProfileMenu && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 10px)',
                right: 0,
                width: '240px',
                background: palette.inkElevated,
                border: `1px solid ${palette.hairline}`,
                borderRadius: '12px',
                padding: '0.5rem',
                boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                backdropFilter: 'blur(20px)',
                animation: 'fadeInDown 0.25s ease',
              }}>
                <div style={{
                  padding: '0.75rem 1rem',
                  borderBottom: `1px solid ${palette.hairline}`,
                  marginBottom: '0.25rem',
                }}>
                  <div style={{ color: palette.paper, fontSize: '14px', fontWeight: 600 }}>
                    {userProfile?.full_name || 'Utilisateur'}
                  </div>
                  <div style={{ 
                    color: getProfileColor(), 
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}>
                    <span style={{
                      display: 'inline-block',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: palette.positive,
                    }} />
                    {getProfileLabel()} • En ligne
                  </div>
                </div>
                <button style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: 'transparent',
                  color: palette.muted,
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.color = palette.paper;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = palette.muted;
                }}>
                  <Settings size={14} /> Paramètres
                </button>
                <button style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: 'transparent',
                  color: palette.muted,
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.color = palette.paper;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = palette.muted;
                }}>
                  <HelpCircle size={14} /> Aide
                </button>
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    onLogout();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    background: 'transparent',
                    color: palette.negative,
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    borderTop: `1px solid ${palette.hairline}`,
                    marginTop: '0.25rem',
                    paddingTop: '0.75rem',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(248, 113, 113, 0.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <LogOut size={14} /> Déconnexion
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ============================================================
          LIGNE 2: NAVIGATION PRINCIPALE
          ============================================================ */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.4rem 1.5rem',
        gap: '4px',
        flexWrap: 'wrap',
        background: 'rgba(255,255,255,0.01)',
        borderTop: `1px solid rgba(42, 42, 53, 0.2)`,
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
                gap: '6px',
                padding: '6px 16px',
                borderRadius: '8px',
                background: isActive ? 'rgba(45, 212, 191, 0.12)' : 'transparent',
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
                  width: '24px',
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

      {/* Styles pour animations */}
      <style>{`
        @keyframes tickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}