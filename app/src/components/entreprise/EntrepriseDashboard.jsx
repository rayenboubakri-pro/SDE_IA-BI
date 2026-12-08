// app/src/components/entreprise/EntrepriseDashboard.jsx
import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import {
  Building2,
  Activity,
  Brain,
  Sparkles,
  Bell,
  Clock,
  Calendar,
  Shield,
  Users,
  Target,
  Zap,
  Compass,
  BarChart3,
  Menu,
  X,
  Search,
  ChevronDown,
  LogOut,
  User,
  Settings,
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  LayoutDashboard,
  AlertTriangle,
  CheckCircle2,
  Info,
  MessageCircle,
  Download,
  Share2,
  Leaf,
  Trophy,
  Calculator,
  Database,
  RefreshCw,
  Award,
  Briefcase,
  LineChart,
} from 'lucide-react';
import { palette } from '../../config/theme';

// ------------------------------------------------------------------
// Lazy loading des vues secondaires
// ------------------------------------------------------------------
const BusinessAdvisor = lazy(() => import('./services/BusinessAdvisor'));
const MetricsDashboard = lazy(() => import('./services/MetricsDashboard'));
const ESGBenchmark = lazy(() => import('./services/ESGBenchmark'));
const ESGCalculator = lazy(() => import('./services/ESGCalculator'));

// ------------------------------------------------------------------
// Tokens dérivés — identité stricte violet / or / noir / blanc
// ------------------------------------------------------------------
const tone = {
  bg: '#000000',
  surface: '#0C0C10',
  surfaceRaised: '#131318',
  border: 'rgba(255,255,255,0.08)',
  borderStrong: 'rgba(255,255,255,0.16)',
  text: '#FFFFFF',
  textMuted: 'rgba(255,255,255,0.56)',
  textFaint: 'rgba(255,255,255,0.36)',
  violet: '#6A1B9A',
  violetSoft: 'rgba(106,27,154,0.16)',
  gold: '#F6C100',
  goldSoft: 'rgba(246,193,0,0.14)',
  ok: '#22C55E',
  danger: '#F87171',
  esg: '#22C55E',
  esgSoft: 'rgba(34,197,94,0.14)',
  blue: '#3B82F6',
  blueSoft: 'rgba(59,130,246,0.14)',
};

const alphaOf = (hex, a) => {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
};

// ------------------------------------------------------------------
// NAVIGATION ITEMS — Réorganisés
// ------------------------------------------------------------------
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'metrics', label: 'Prévisions', icon: Sparkles, accent: 'violet' },
  { id: 'esg', label: 'Benchmark ESG', icon: Trophy, accent: 'esg' },
  { id: 'esg-calc', label: 'Calculateur ESG', icon: Calculator, accent: 'esg' },
  { id: 'advisor', label: 'Business Advisor', icon: Briefcase, accent: 'gold' },
];

// ------------------------------------------------------------------
// SERVICES
// ------------------------------------------------------------------
const SERVICES = [
  {
    id: 'metrics',
    label: 'Prévisions',
    icon: Sparkles,
    accent: 'violet',
    description: 'Anticipez votre avenir avec l\'IA',
    description_long: '15 métriques • Régression • Analyse IA',
    stats: '15 métriques',
    badge: 'Nouveau',
  },
  {
    id: 'esg',
    label: 'Benchmark ESG',
    icon: Trophy,
    accent: 'esg',
    description: 'Comparez-vous aux autres entreprises',
    description_long: 'Classement sectoriel • Scores E/S/G',
    stats: 'Temps réel',
    badge: 'Compétitif',
  },
  {
    id: 'esg-calc',
    label: 'Calculateur ESG',
    icon: Calculator,
    accent: 'esg',
    description: 'Calculez votre propre score ESG',
    description_long: '20 métriques • Positionnement instantané',
    stats: '20 métriques',
    badge: 'Personnalisé',
  },
  {
    id: 'advisor',
    label: 'Business Advisor',
    icon: Briefcase,
    accent: 'gold',
    description: 'Conseils stratégiques par IA',
    description_long: 'Analyse SWOT • Recommandations personnalisées',
    stats: 'IA générative',
    badge: 'Groq',
  },
];

const QUICK_ACTIONS = {
  entreprise: [
    { id: 'new_forecast', label: 'Nouvelle prévision', icon: Sparkles },
    { id: 'esg_report', label: 'Rapport ESG', icon: Leaf },
    { id: 'ai_chat', label: 'Business Advisor', icon: Briefcase },
    { id: 'export_report', label: 'Exporter', icon: Download },
  ],
};

const LoadingSpinner = ({ text = 'Chargement…' }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem',
    gap: '1rem',
  }}>
    <div style={{
      width: 34,
      height: 34,
      borderRadius: '50%',
      border: `2.5px solid ${tone.border}`,
      borderTopColor: tone.gold,
      animation: 'sde-spin 0.75s linear infinite',
    }} />
    <p style={{ color: tone.textMuted, fontSize: 13, fontFamily: "'IBM Plex Sans', sans-serif" }}>{text}</p>
  </div>
);

export default function EntrepriseDashboard({ 
  profileKey = 'entreprise', 
  userProfile, 
  onLogout, 
  onBack, 
  onNavigateToSettings 
}) {
  const [activeView, setActiveView] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(userProfile || null);
  const [time, setTime] = useState(new Date());

  const profileLabel = 'Entreprise';
  const quickActions = QUICK_ACTIONS.entreprise;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 860);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    const interval = setInterval(() => setTime(new Date()), 30000);
    return () => {
      window.removeEventListener('resize', checkMobile);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (userProfile) {
      setUser(userProfile);
    } else {
      try {
        const stored = localStorage.getItem('sde_user');
        if (stored) setUser(JSON.parse(stored));
      } catch (err) {
        console.error('Erreur chargement utilisateur:', err);
      }
    }
    setNotifications([
      { id: 1, title: 'Nouvelle prévision disponible', time: 'Il y a 5 min', read: false, type: 'forecast' },
      { id: 2, title: 'Rapport ESG mis à jour', time: 'Il y a 1 h', read: false, type: 'esg' },
      { id: 3, title: 'Business Advisor disponible', time: 'Il y a 3 h', read: true, type: 'info' },
    ]);
  }, [userProfile]);

  const handleLogout = () => {
    try {
      localStorage.removeItem('sde_user');
    } finally {
      onLogout?.();
    }
  };

  const handleSettings = () => {
    if (onNavigateToSettings) {
      onNavigateToSettings();
    } else {
      console.log('Navigation vers paramètres');
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const renderContent = useCallback(() => {
    switch (activeView) {
      // ✅ Prévisions (remplace Santé Économique)
      case 'metrics':
        return (
          <Suspense fallback={<LoadingSpinner text="Chargement des prévisions…" />}>
            <MetricsDashboard user={user} />
          </Suspense>
        );
      
      // ✅ Benchmark ESG
      case 'esg':
        return (
          <Suspense fallback={<LoadingSpinner text="Chargement du benchmark ESG…" />}>
            <ESGBenchmark 
              companyName={user?.company_name}
              companyKey={user?.company_key || user?.id}
            />
          </Suspense>
        );
      
      // ✅ Calculateur ESG
      case 'esg-calc':
        return (
          <Suspense fallback={<LoadingSpinner text="Chargement du calculateur ESG…" />}>
            <ESGCalculator 
              companyName={user?.company_name}
              companySector={user?.sector}
            />
          </Suspense>
        );
      
      // ✅ Business Advisor (remplace Assistant IA)
      case 'advisor':
        return (
          <Suspense fallback={<LoadingSpinner text="Chargement du Business Advisor…" />}>
            <BusinessAdvisor profileId={user?.id} onBack={() => setActiveView('dashboard')} />
          </Suspense>
        );
      
      default:
        return (
          <OverviewSection
            onNavigate={setActiveView}
            user={user}
            profileKey={profileKey}
            quickActions={quickActions}
            notifications={notifications}
          />
        );
    }
  }, [activeView, user, profileKey, quickActions, notifications]);

  return (
    <div style={{
      minHeight: '100vh',
      background: tone.bg,
      fontFamily: "'IBM Plex Sans', sans-serif",
      color: tone.text,
    }}>
      {/* ============ HEADER ============ */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(0,0,0,0.86)',
        backdropFilter: 'blur(14px) saturate(140%)',
        borderBottom: `1px solid ${tone.border}`,
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.7rem 1.75rem',
          gap: '1rem',
          flexWrap: 'wrap',
        }}>
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {isMobile && (
              <button
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Menu"
                style={iconButtonStyle}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
            <div style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              background: tone.violet,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 0 1px ${tone.border}`,
            }}>
              <Building2 size={17} color={tone.text} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: '-0.01em' }}>
                SDE<span style={{ color: tone.gold }}>AI</span>
              </span>
              <span style={{
                fontSize: 11,
                color: tone.textMuted,
                padding: '3px 10px',
                borderRadius: 20,
                border: `1px solid ${tone.border}`,
              }}>
                {profileLabel}
              </span>
            </div>
          </div>

          {/* Right cluster */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {!isMobile && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 12px',
                borderRadius: 8,
                border: `1px solid ${tone.border}`,
                background: tone.surface,
                width: 190,
              }}>
                <Search size={14} color={tone.textFaint} />
                <input
                  type="text"
                  placeholder="Rechercher…"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: tone.text,
                    fontSize: 12.5,
                    width: '100%',
                    fontFamily: "'IBM Plex Sans', sans-serif",
                  }}
                />
              </div>
            )}

            <div style={{
              fontSize: 11,
              color: tone.textMuted,
              fontFamily: "'IBM Plex Mono', monospace",
              padding: '6px 10px',
              border: `1px solid ${tone.border}`,
              borderRadius: 8,
            }}>
              {time.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </div>

            <span style={{
              fontSize: 11,
              padding: '6px 12px',
              borderRadius: 8,
              background: tone.goldSoft,
              color: tone.gold,
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontWeight: 500,
            }}>
              <Sparkles size={12} /> IA active
            </span>

            {/* Notifications */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => { setShowNotifications((v) => !v); setShowUserMenu(false); }}
                style={{ ...iconButtonStyle, position: 'relative' }}
                aria-label="Notifications"
              >
                <Bell size={17} />
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: -3,
                    right: -3,
                    width: 15,
                    height: 15,
                    borderRadius: '50%',
                    background: tone.gold,
                    color: '#000',
                    fontSize: 9,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {unreadCount}
                  </span>
                )}
              </button>
              {showNotifications && (
                <div style={dropdownStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>Notifications</span>
                    <button
                      onClick={() => setNotifications((ns) => ns.map((n) => ({ ...n, read: true })))}
                      style={{
                        fontSize: 10.5,
                        color: tone.textMuted,
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Tout marquer lu
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {notifications.map((n) => {
                      const notifColor = n.type === 'esg' ? tone.esg : 
                                        n.type === 'forecast' ? tone.violet :
                                        n.type === 'alert' ? tone.danger : 
                                        n.type === 'success' ? tone.ok : tone.gold;
                      return (
                        <div key={n.id} style={{
                          padding: '8px 10px',
                          borderRadius: 8,
                          background: n.read ? 'transparent' : alphaOf(notifColor, 0.08),
                          borderLeft: `2px solid ${n.read ? 'transparent' : notifColor}`,
                        }}>
                          <div style={{ fontSize: 12.5 }}>{n.title}</div>
                          <div style={{ color: tone.textFaint, fontSize: 10.5, marginTop: 2 }}>{n.time}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* User menu */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => { setShowUserMenu((v) => !v); setShowNotifications(false); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '4px 12px 4px 4px',
                  borderRadius: 9,
                  border: `1px solid ${tone.border}`,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              >
                <div style={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  background: tone.gold,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#000',
                }}>
                  {(user?.full_name || 'U').charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: 12.5, color: tone.text }}>
                  {user?.full_name?.split(' ')[0] || 'Utilisateur'}
                </span>
                <ChevronDown size={13} color={tone.textMuted} />
              </button>
              {showUserMenu && (
                <div style={{ ...dropdownStyle, width: 220 }}>
                  <MenuRow 
                    icon={User} 
                    label="Mon profil" 
                    onClick={() => { setShowUserMenu(false); handleSettings(); }}
                  />
                  <MenuRow 
                    icon={Settings} 
                    label="Paramètres" 
                    onClick={() => { setShowUserMenu(false); handleSettings(); }}
                  />
                  <MenuRow 
                    icon={Database} 
                    label="Mes données" 
                    onClick={() => { setShowUserMenu(false); handleSettings(); }}
                  />
                  <div style={{ height: 1, background: tone.border, margin: '6px 0' }} />
                  <MenuRow icon={LogOut} label="Déconnexion" onClick={handleLogout} danger />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Nav tabs */}
        {(!isMobile || mobileMenuOpen) && (
          <nav style={{
            display: 'flex',
            gap: 4,
            padding: '0 1.25rem 0.6rem',
            flexDirection: isMobile ? 'column' : 'row',
            overflowX: isMobile ? 'visible' : 'auto',
          }}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              const accentColor = item.accent === 'esg' ? tone.esg :
                                  item.accent === 'gold' ? tone.gold :
                                  tone.violet;
              
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveView(item.id); setMobileMenuOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    padding: '7px 14px',
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    fontSize: 12.5,
                    fontWeight: active ? 600 : 500,
                    background: active ? alphaOf(accentColor, 0.12) : 'transparent',
                    color: active ? tone.text : tone.textMuted,
                    borderBottom: active && !isMobile ? `2px solid ${accentColor}` : '2px solid transparent',
                    transition: 'color 0.15s ease, background 0.15s ease',
                  }}
                >
                  <Icon size={14} color={active ? accentColor : tone.textMuted} />
                  {item.label}
                  {item.id === 'metrics' && !active && (
                    <span style={{
                      fontSize: '8px',
                      padding: '1px 6px',
                      borderRadius: '8px',
                      background: alphaOf(tone.violet, 0.15),
                      color: tone.violet,
                      fontWeight: 600,
                    }}>
                      NEW
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* ============ MAIN ============ */}
      <main style={{ 
        padding: isMobile ? '1.25rem 1rem 3rem' : '2rem 1.75rem 3rem', 
        maxWidth: 1360, 
        margin: '0 auto' 
      }}>
        <Suspense fallback={<LoadingSpinner text="Chargement du module…" />}>
          {renderContent()}
        </Suspense>
      </main>

      <style>{`
        @keyframes sde-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes sde-rise {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        .sde-stagger { opacity: 0; animation: sde-rise 0.5s cubic-bezier(0.16,1,0.3,1) forwards; }
        .spin { animation: sde-spin 0.8s linear infinite; }
        * { box-sizing: border-box; }
        input:focus, button:focus-visible { outline: 2px solid ${tone.gold}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .sde-stagger { animation: none; opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// ------------------------------------------------------------------
// STYLED COMPONENTS
// ------------------------------------------------------------------
const iconButtonStyle = {
  padding: '7px 9px',
  borderRadius: 8,
  border: `1px solid ${tone.border}`,
  background: 'transparent',
  color: tone.textMuted,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
};

const dropdownStyle = {
  position: 'absolute',
  top: 'calc(100% + 10px)',
  right: 0,
  width: 300,
  maxHeight: 360,
  overflowY: 'auto',
  background: tone.surfaceRaised,
  border: `1px solid ${tone.borderStrong}`,
  borderRadius: 12,
  padding: 12,
  boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
  zIndex: 200,
  animation: 'sde-rise 0.18s ease',
};

function MenuRow({ icon: Icon, label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        padding: '8px 8px',
        borderRadius: 7,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color: danger ? tone.danger : tone.text,
        fontSize: 12.5,
        textAlign: 'left',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      <Icon size={14} />
      {label}
    </button>
  );
}

// ============================================================
// OVERVIEW SECTION
// ============================================================
function OverviewSection({ onNavigate, user, profileKey, quickActions, notifications }) {
  const stats = {
    revenue: '1.2M',
    healthScore: '72%',
    esgScore: '76',
    forecastAccuracy: '92%',
  };

  const recentActivity = [
    { id: 1, title: 'Prévision CA mise à jour', time: 'Il y a 2 h', status: 'completed' },
    { id: 2, title: 'Analyse ESG terminée', time: 'Il y a 4 h', status: 'info' },
    { id: 3, title: 'Nouvelle opportunité détectée', time: 'Il y a 6 h', status: 'warning' },
    { id: 4, title: 'Rapport Business Advisor disponible', time: 'Il y a 1 j', status: 'completed' },
  ];

  const quickStatItems = [
    { label: 'CA actuel', value: stats.revenue + ' TND', icon: BarChart3, accent: 'gold' },
    { label: 'Prévisions', value: '15 métriques', icon: Sparkles, accent: 'violet' },
    { label: 'Score ESG', value: stats.esgScore + '/100', icon: Leaf, accent: 'esg' },
    { label: 'Précision IA', value: stats.forecastAccuracy, icon: Target, accent: 'gold' },
  ];

  const quickAccessItems = [
    { id: 'metrics', label: 'Prévisions', icon: Sparkles, accent: 'violet', isNew: true },
    { id: 'esg', label: 'Benchmark ESG', icon: Trophy, accent: 'esg' },
    { id: 'esg-calc', label: 'Calculateur ESG', icon: Calculator, accent: 'esg' },
    { id: 'advisor', label: 'Business Advisor', icon: Briefcase, accent: 'gold' },
  ];

  const statusIcon = { completed: CheckCircle2, warning: AlertTriangle, info: Info };
  const statusColor = { completed: tone.ok, warning: tone.danger, info: tone.gold };
  const statusText = { completed: 'Terminé', warning: 'Alerte', info: 'Info' };

  const firstName = user?.full_name?.split(' ')[0] || 'Entrepreneur';
  const companyName = user?.company_name || 'Mon Entreprise';

  const getAccentColor = (accent) => {
    if (accent === 'gold') return tone.gold;
    if (accent === 'esg') return tone.esg;
    if (accent === 'violet') return tone.violet;
    return tone.violet;
  };

  return (
    <div>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem',
      }} className="sde-stagger">
        <div>
          <div style={{
            width: 40,
            height: 3,
            background: `linear-gradient(90deg, ${tone.violet}, ${tone.gold}, ${tone.esg})`,
            borderRadius: 2,
            marginBottom: 14,
          }} />
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 30,
            margin: 0,
            fontWeight: 600,
            letterSpacing: '-0.015em',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}>
            Bonjour, {firstName}
            <span style={{
              fontSize: 13,
              fontWeight: 400,
              color: tone.textMuted,
              background: tone.violetSoft,
              padding: '4px 14px',
              borderRadius: 20,
            }}>
              {companyName}
            </span>
          </h1>
          <p style={{
            color: tone.textMuted,
            fontSize: 13.5,
            marginTop: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            flexWrap: 'wrap',
          }}>
            <Calendar size={14} />
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: tone.textFaint }} />
            <span style={{ color: tone.ok, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: tone.ok }} />
              Entreprise
            </span>
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {quickActions.map((action, i) => {
            const Icon = action.icon;
            const isPrimary = i === 0;
            const isESGAction = action.id === 'esg_report';
            const isForecastAction = action.id === 'new_forecast';
            
            return (
              <button
                key={action.id}
                onClick={() => {
                  if (action.id === 'new_forecast') onNavigate('metrics');
                  else if (action.id === 'ai_chat') onNavigate('advisor');
                  else if (action.id === 'esg_report') onNavigate('esg');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '9px 16px',
                  borderRadius: 9,
                  border: isPrimary ? 'none' : `1px solid ${isESGAction ? alphaOf(tone.esg, 0.3) : tone.border}`,
                  background: isPrimary ? tone.gold : 
                              isESGAction ? alphaOf(tone.esg, 0.08) : 'transparent',
                  color: isPrimary ? '#000' : 
                         isESGAction ? tone.esg : tone.text,
                  cursor: 'pointer',
                  fontSize: 12.5,
                  fontWeight: isPrimary ? 600 : 500,
                  transition: 'transform 0.15s ease, border-color 0.15s ease, background 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  if (!isPrimary && !isESGAction) e.currentTarget.style.borderColor = tone.borderStrong;
                  if (isESGAction) e.currentTarget.style.background = alphaOf(tone.esg, 0.15);
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  if (!isPrimary && !isESGAction) e.currentTarget.style.borderColor = tone.border;
                  if (isESGAction) e.currentTarget.style.background = alphaOf(tone.esg, 0.08);
                }}
              >
                <Icon size={14} />
                {action.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
        gap: '1rem',
        marginBottom: '1.75rem',
      }}>
        {quickStatItems.map((stat, i) => {
          const Icon = stat.icon;
          const accentColor = getAccentColor(stat.accent);
          
          return (
            <div
              key={stat.label}
              className="sde-stagger"
              style={{
                animationDelay: `${0.05 * i}s`,
                position: 'relative',
                overflow: 'hidden',
                padding: '1.25rem 1.4rem',
                background: tone.surface,
                borderRadius: 14,
                border: `1px solid ${tone.border}`,
                transition: 'border-color 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = accentColor;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = tone.border;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: accentColor,
              }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ color: tone.textMuted, fontSize: 12 }}>{stat.label}</div>
                  <div style={{
                    fontSize: 26,
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    marginTop: 4,
                  }}>
                    {stat.value}
                  </div>
                </div>
                <div style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: alphaOf(accentColor, 0.14),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Icon size={18} color={accentColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.25rem' }} className="sde-stagger">
        {/* Activity */}
        <div style={{
          background: tone.surface,
          borderRadius: 14,
          border: `1px solid ${tone.border}`,
          padding: '1.4rem',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.1rem',
          }}>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 15.5,
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontWeight: 600,
            }}>
              <Activity size={16} color={tone.gold} />
              Activité récente
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {recentActivity.map((item, i) => {
              const StatusIcon = statusIcon[item.status];
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '0.85rem 0.25rem',
                    borderTop: i === 0 ? 'none' : `1px solid ${tone.border}`,
                  }}
                >
                  <StatusIcon size={15} color={statusColor[item.status]} style={{ flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, color: tone.text }}>{item.title}</div>
                    <div style={{ color: tone.textFaint, fontSize: 11, marginTop: 2 }}>{item.time}</div>
                  </div>
                  <span style={{
                    fontSize: 10.5,
                    padding: '3px 10px',
                    borderRadius: 20,
                    background: alphaOf(statusColor[item.status], 0.12),
                    color: statusColor[item.status],
                    flexShrink: 0,
                  }}>
                    {statusText[item.status]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{
            background: tone.surface,
            borderRadius: 14,
            border: `1px solid ${tone.border}`,
            padding: '1.4rem',
          }}>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 15.5,
              margin: '0 0 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontWeight: 600,
            }}>
              <Zap size={16} color={tone.gold} />
              Accès rapide
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {quickAccessItems.map((item) => {
                const Icon = item.icon;
                const accentColor = getAccentColor(item.accent);
                const isESG = item.accent === 'esg';
                const isViolet = item.accent === 'violet';
                
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 11,
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: 9,
                      border: `1px solid ${isESG || isViolet ? alphaOf(accentColor, 0.2) : tone.border}`,
                      background: isESG || isViolet ? alphaOf(accentColor, 0.05) : 'transparent',
                      color: tone.text,
                      cursor: 'pointer',
                      transition: 'border-color 0.15s ease, background 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = accentColor;
                      e.currentTarget.style.background = alphaOf(accentColor, 0.08);
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = isESG || isViolet ? alphaOf(accentColor, 0.2) : tone.border;
                      e.currentTarget.style.background = isESG || isViolet ? alphaOf(accentColor, 0.05) : 'transparent';
                    }}
                  >
                    <div style={{
                      width: 28,
                      height: 28,
                      borderRadius: 7,
                      background: alphaOf(accentColor, 0.15),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={14} color={accentColor} />
                    </div>
                    <span style={{ 
                      fontSize: 12.5,
                      fontWeight: isESG || isViolet ? 500 : 400,
                      color: isESG ? tone.esg : isViolet ? tone.violet : tone.text,
                    }}>
                      {item.label}
                    </span>
                    {item.isNew && (
                      <span style={{
                        fontSize: '8px',
                        padding: '1px 6px',
                        borderRadius: '8px',
                        background: alphaOf(tone.violet, 0.15),
                        color: tone.violet,
                        fontWeight: 600,
                      }}>
                        NEW
                      </span>
                    )}
                    <ArrowUpRight size={13} color={tone.textFaint} style={{ marginLeft: 'auto' }} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Business Advisor Widget */}
          <div style={{
            borderRadius: 14,
            border: `1px solid ${alphaOf(tone.gold, 0.2)}`,
            padding: '1.3rem',
            background: `linear-gradient(160deg, ${alphaOf(tone.gold, 0.08)}, ${alphaOf(tone.violet, 0.05)})`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 10 }}>
              <div style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: tone.gold,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Briefcase size={16} color="#000" />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13.5, color: tone.text }}>
                  Business Advisor
                </div>
                <div style={{ color: tone.textMuted, fontSize: 10.5 }}>
                  Conseils stratégiques IA
                </div>
              </div>
            </div>
            <p style={{
              color: tone.textMuted,
              fontSize: 12,
              lineHeight: 1.6,
              margin: '0 0 0.9rem',
            }}>
              Obtenez des recommandations personnalisées pour développer votre entreprise.
            </p>
            <button
              onClick={() => onNavigate('advisor')}
              style={{
                width: '100%',
                padding: '9px',
                borderRadius: 8,
                border: 'none',
                background: tone.gold,
                color: '#000',
                cursor: 'pointer',
                fontSize: 12.5,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                transition: 'transform 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <MessageCircle size={14} /> Consulter le Business Advisor
            </button>
          </div>
        </div>
      </div>

      {/* Services disponibles */}
      <div style={{ marginTop: '2rem' }} className="sde-stagger">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
        }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 17,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            margin: 0,
          }}>
            <LayoutDashboard size={18} color={tone.gold} />
            Services disponibles
          </h2>
          <span style={{ fontSize: 12.5, color: tone.textMuted }}>
            {SERVICES.length} services
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1rem',
        }}>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            const accentColor = getAccentColor(service.accent);
            const isESG = service.accent === 'esg';
            const isViolet = service.accent === 'violet';
            
            return (
              <div
                key={service.id}
                onClick={() => onNavigate(service.id)}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: 14,
                  background: tone.surface,
                  border: `1px solid ${isESG || isViolet ? alphaOf(accentColor, 0.2) : tone.border}`,
                  padding: '1.25rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = accentColor;
                  e.currentTarget.style.boxShadow = `0 16px 48px ${alphaOf(accentColor, 0.15)}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = isESG || isViolet ? alphaOf(accentColor, 0.2) : tone.border;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: accentColor,
                }} />

                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  marginBottom: 12,
                }}>
                  <div style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: alphaOf(accentColor, 0.14),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon size={20} color={accentColor} />
                  </div>
                  <span style={{
                    padding: '3px 10px',
                    borderRadius: 20,
                    background: alphaOf(accentColor, 0.14),
                    color: accentColor,
                    fontSize: 9,
                    fontWeight: 600,
                  }}>
                    {service.badge}
                  </span>
                </div>

                <h3 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  margin: '0 0 6px',
                  color: isESG ? tone.esg : isViolet ? tone.violet : tone.text,
                }}>
                  {service.label}
                </h3>
                <p style={{
                  fontSize: 12.5,
                  color: tone.textMuted,
                  margin: '0 0 12px',
                  lineHeight: 1.5,
                }}>
                  {service.description}
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: 10,
                  borderTop: `1px solid ${tone.border}`,
                }}>
                  <span style={{ fontSize: 10.5, color: tone.textFaint }}>
                    {service.stats}
                  </span>
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    color: accentColor,
                    fontSize: 12,
                    fontWeight: 500,
                  }}>
                    Accéder <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        marginTop: '2.5rem',
        padding: '1.4rem 0',
        borderTop: `1px solid ${tone.border}`,
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: 11.5,
        color: tone.textFaint,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: tone.ok }} />
            Système opérationnel
          </span>
          <span>·</span>
          <span>v2.0</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span>INS · BCT · FIPA</span>
          <span>·</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Shield size={12} /> Sécurisé
          </span>
        </div>
      </footer>
    </div>
  );
}