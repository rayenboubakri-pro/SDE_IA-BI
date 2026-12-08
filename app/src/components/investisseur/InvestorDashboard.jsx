// app/src/components/investisseur/InvestorDashboard.jsx
import React, { useState, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Briefcase,
  FileText,
  Brain,
  Bell,
  LogOut,
  Menu,
  X,
  Sparkles,
  Zap,
  Users,
  Globe,
  Target,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Search,
  User,
  ChevronDown,
  Map,
  Activity,
  Download,
  Share2,
  Calendar,
  MessageCircle,
  Settings,
  CheckCircle2,
  AlertTriangle,
  Info,
  UserCog,
} from 'lucide-react';
import { palette } from '../../config/theme';
import { useTitle } from '../../hooks/useTitle';

// ------------------------------------------------------------------
// Lazy loading des vues secondaires
// ------------------------------------------------------------------
const SmartEconomicDashboard = lazy(() => import('./EconomicIntelligence/SmartEconomicDashboard'));
const ProjectEvaluation = lazy(() => import('./ProjectEvaluation'));
const VeilleDashboard = lazy(() => import('./VeilleEconomique/VeilleDashboard'));
const SmartMap = lazy(() => import('./EconomicIntelligence/SmartMap'));
const ScenarioSimulator = lazy(() => import('./EconomicIntelligence/ScenarioSimulator'));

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
  violet: palette.primary,      // #6A1B9A
  violetSoft: 'rgba(106,27,154,0.16)',
  gold: palette.secondary,      // #F6C100
  goldSoft: 'rgba(246,193,0,0.14)',
  ok: '#22C55E',
  warn: '#F6C100',
  danger: '#F87171',
};

const alpha = (hex, a) => {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
};

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'economic', label: 'Intelligence Éco.', icon: Brain },
  { id: 'evaluation', label: 'Évaluation', icon: FileText },
  { id: 'veille', label: 'Veille Éco.', icon: Globe },
  { id: 'map', label: 'Carte', icon: Map },
  { id: 'scenarios', label: 'Scénarios', icon: Target },
];

const QUICK_ACTIONS = {
  investisseur: [
    { id: 'new_evaluation', label: 'Nouvelle évaluation', icon: FileText },
    { id: 'ai_chat', label: 'Assistant IA', icon: Brain },
    { id: 'export_report', label: 'Exporter le rapport', icon: Download },
    { id: 'share', label: 'Partager', icon: Share2 },
  ],
  entreprise: [
    { id: 'new_analysis', label: 'Analyse concurrentielle', icon: TrendingUp },
    { id: 'ai_chat', label: 'Assistant IA', icon: Brain },
    { id: 'export_report', label: 'Exporter le rapport', icon: Download },
    { id: 'share', label: 'Partager', icon: Share2 },
  ],
};

const LoadingSpinner = ({ text = 'Chargement…' }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem', gap: '1rem' }}>
    <div style={{
      width: 34, height: 34, borderRadius: '50%',
      border: `2.5px solid ${tone.border}`,
      borderTopColor: tone.gold,
      animation: 'sde-spin 0.75s linear infinite',
    }} />
    <p style={{ color: tone.textMuted, fontSize: 13, fontFamily: "'IBM Plex Sans', sans-serif" }}>{text}</p>
  </div>
);

export default function InvestorDashboard({ 
  profileKey = 'investisseur', 
  userProfile, 
  onLogout,
  onNavigateToSettings,
  onNavigateToHome 
}) {
  const [activeView, setActiveView] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(userProfile || null);
  const [time, setTime] = useState(new Date());

  const profileLabel = profileKey === 'investisseur' ? 'Investisseur' : 'Entreprise';
  const quickActions = QUICK_ACTIONS[profileKey] || QUICK_ACTIONS.investisseur;
  const currentNav = NAV_ITEMS.find((n) => n.id === activeView) || NAV_ITEMS[0];

  useTitle(`SDE - ${profileLabel} Dashboard | Strategic Decision Engine`);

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
      { id: 1, title: 'Nouvelle anomalie détectée', time: 'Il y a 5 min', read: false, type: 'alert' },
      { id: 2, title: 'Rapport mensuel disponible', time: 'Il y a 1 h', read: false, type: 'info' },
      { id: 3, title: 'Mise à jour IA v2.1', time: 'Il y a 3 h', read: true, type: 'success' },
    ]);
  }, [userProfile]);

  const handleLogout = () => {
    try {
      localStorage.removeItem('sde_user');
      localStorage.removeItem('sde_selected_profile');
      sessionStorage.clear();
    } catch (err) {
      console.error('Erreur lors de la déconnexion:', err);
    } finally {
      // Naviguer vers HomeScreen (ChoiceScreen avec onLogout)
      if (onLogout) onLogout();
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const renderContent = useCallback(() => {
    const subProps = { onBack: () => setActiveView('dashboard'), sector: 'TIC', region: 'Tunisia' };
    switch (activeView) {
      case 'economic': return <SmartEconomicDashboard {...subProps} />;
      case 'evaluation': return <ProjectEvaluation {...subProps} />;
      case 'veille': return <VeilleDashboard {...subProps} />;
      case 'map': return <SmartMap detailed onRegionSelect={() => {}} />;
      case 'scenarios': return <ScenarioSimulator sector="TIC" region="Tunisia" />;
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
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0.7rem 1.75rem', gap: '1rem', flexWrap: 'wrap',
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
              width: 34, height: 34, borderRadius: 9,
              background: tone.violet,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 0 1px ${tone.border}`,
            }}>
              <Brain size={17} color={tone.text} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: '-0.01em' }}>
                SDE<span style={{ color: tone.gold }}>AI</span>
              </span>
              <span style={{
                fontSize: 11, color: tone.textMuted, padding: '3px 10px',
                borderRadius: 20, border: `1px solid ${tone.border}`,
              }}>
                {profileLabel}
              </span>
            </div>
          </div>

          {/* Right cluster */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {!isMobile && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px',
                borderRadius: 8, border: `1px solid ${tone.border}`, background: tone.surface, width: 190,
              }}>
                <Search size={14} color={tone.textFaint} />
                <input
                  type="text"
                  placeholder="Rechercher…"
                  style={{ background: 'transparent', border: 'none', outline: 'none', color: tone.text, fontSize: 12.5, width: '100%', fontFamily: "'IBM Plex Sans', sans-serif" }}
                />
              </div>
            )}

            <div style={{
              fontSize: 11, color: tone.textMuted, fontFamily: "'IBM Plex Mono', monospace",
              padding: '6px 10px', border: `1px solid ${tone.border}`, borderRadius: 8,
            }}>
              {time.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </div>

            <span style={{
              fontSize: 11, padding: '6px 12px', borderRadius: 8, background: tone.goldSoft, color: tone.gold,
              display: 'flex', alignItems: 'center', gap: 5, fontWeight: 500,
            }}>
              <Sparkles size={12} /> IA active
            </span>

            {/* Notifications */}
            <div style={{ position: 'relative' }}>
              <button onClick={() => { setShowNotifications((v) => !v); setShowUserMenu(false); }} style={{ ...iconButtonStyle, position: 'relative' }} aria-label="Notifications">
                <Bell size={17} />
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute', top: -3, right: -3, width: 15, height: 15, borderRadius: '50%',
                    background: tone.gold, color: '#000', fontSize: 9, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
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
                      style={{ fontSize: 10.5, color: tone.textMuted, background: 'transparent', border: 'none', cursor: 'pointer' }}
                    >
                      Tout marquer lu
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {notifications.map((n) => (
                      <div key={n.id} style={{
                        padding: '8px 10px', borderRadius: 8,
                        background: n.read ? 'transparent' : tone.violetSoft,
                        borderLeft: `2px solid ${n.read ? 'transparent' : tone.gold}`,
                      }}>
                        <div style={{ fontSize: 12.5 }}>{n.title}</div>
                        <div style={{ color: tone.textFaint, fontSize: 10.5, marginTop: 2 }}>{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User menu */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => { setShowUserMenu((v) => !v); setShowNotifications(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '4px 12px 4px 4px',
                  borderRadius: 9, border: `1px solid ${tone.border}`, background: 'transparent', cursor: 'pointer',
                }}
              >
                <div style={{
                  width: 26, height: 26, borderRadius: '50%', background: tone.gold,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#000',
                }}>
                  {(user?.full_name || 'U').charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: 12.5 }}>{user?.full_name?.split(' ')[0] || 'Utilisateur'}</span>
                <ChevronDown size={13} color={tone.textMuted} />
              </button>
              {showUserMenu && (
                <div style={{ ...dropdownStyle, width: 220 }}>
                  <MenuRow 
                    icon={User} 
                    label="Mon profil" 
                    onClick={() => {
                      setShowUserMenu(false);
                      // Naviguer vers les paramètres
                      if (onNavigateToSettings) onNavigateToSettings();
                    }}
                  />
                  <MenuRow 
                    icon={UserCog} 
                    label="Paramètres" 
                    onClick={() => {
                      setShowUserMenu(false);
                      if (onNavigateToSettings) onNavigateToSettings();
                    }}
                  />
                  <MenuRow 
                    icon={Settings} 
                    label="Gestion des profils" 
                    onClick={() => {
                      setShowUserMenu(false);
                      if (onNavigateToSettings) onNavigateToSettings();
                    }}
                  />
                  <div style={{ height: 1, background: tone.border, margin: '6px 0' }} />
                  <MenuRow 
                    icon={LogOut} 
                    label="Déconnexion" 
                    onClick={() => {
                      setShowUserMenu(false);
                      handleLogout();
                    }} 
                    danger 
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Nav tabs */}
        {(!isMobile || mobileMenuOpen) && (
          <nav style={{
            display: 'flex', gap: 4, padding: '0 1.25rem 0.6rem',
            flexDirection: isMobile ? 'column' : 'row',
            overflowX: isMobile ? 'visible' : 'auto',
          }}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveView(item.id); setMobileMenuOpen(false); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7, padding: '7px 14px',
                    borderRadius: 8, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
                    fontSize: 12.5, fontWeight: active ? 600 : 500,
                    background: active ? tone.surfaceRaised : 'transparent',
                    color: active ? tone.text : tone.textMuted,
                    borderBottom: active && !isMobile ? `2px solid ${tone.gold}` : '2px solid transparent',
                    transition: 'color 0.15s ease, background 0.15s ease',
                  }}
                >
                  <Icon size={14} color={active ? tone.gold : tone.textMuted} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* ============ MAIN ============ */}
      <main style={{ padding: isMobile ? '1.25rem 1rem 3rem' : '2rem 1.75rem 3rem', maxWidth: 1360, margin: '0 auto' }}>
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
        .sde-stagger { opacity: 0; animation: sde-rise 0.5s cubic-bezier(0.16,1,0.3,1) forwards; }
        * { box-sizing: border-box; }
        input:focus, button:focus-visible { outline: 2px solid ${tone.gold}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .sde-stagger { animation: none; opacity: 1; }
        }
      `}</style>
    </div>
  );
}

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
        display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '8px 8px',
        borderRadius: 7, border: 'none', background: 'transparent', cursor: 'pointer',
        color: danger ? tone.danger : tone.text, fontSize: 12.5, textAlign: 'left',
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
// OVERVIEW
// ============================================================
function OverviewSection({ onNavigate, user, profileKey, quickActions, notifications }) {
  const stats = { projects: 12, evaluations: 8, alerts: 3, opportunities: 5 };

  const recentActivity = [
    { id: 1, title: 'Évaluation projet TIC', time: 'Il y a 2 h', status: 'completed' },
    { id: 2, title: 'Anomalie détectée — secteur énergie', time: 'Il y a 4 h', status: 'warning' },
    { id: 3, title: 'Nouvelle opportunité identifiée', time: 'Il y a 6 h', status: 'info' },
    { id: 4, title: 'Rapport mensuel disponible', time: 'Il y a 1 j', status: 'completed' },
  ];

  const quickStatItems = [
    { label: 'Projets analysés', value: stats.projects, icon: Briefcase, accent: 'violet' },
    { label: 'Évaluations', value: stats.evaluations, icon: FileText, accent: 'gold' },
    { label: 'Alertes IA', value: stats.alerts, icon: Bell, accent: 'gold' },
    { label: 'Opportunités', value: stats.opportunities, icon: Target, accent: 'violet' },
  ];

  const quickAccessItems = [
    { id: 'economic', label: 'Intelligence Économique', icon: Brain },
    { id: 'evaluation', label: 'Évaluation de Projet', icon: FileText },
    { id: 'veille', label: 'Veille Économique', icon: Globe },
    { id: 'scenarios', label: 'Simulation Scénarios', icon: Target },
  ];

  const statusIcon = { completed: CheckCircle2, warning: AlertTriangle, info: Info };
  const statusColor = { completed: tone.ok, warning: tone.danger, info: tone.gold };
  const statusText = { completed: 'Terminé', warning: 'Alerte', info: 'Info' };

  const firstName = user?.full_name?.split(' ')[0] || 'Utilisateur';

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}
        className="sde-stagger" >
        <div>
          <div style={{ width: 40, height: 3, background: `linear-gradient(90deg, ${tone.violet}, ${tone.gold})`, borderRadius: 2, marginBottom: 14 }} />
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 30, margin: 0, fontWeight: 600, letterSpacing: '-0.015em' }}>
            Bonjour, {firstName}
          </h1>
          <p style={{ color: tone.textMuted, fontSize: 13.5, marginTop: 8, display: 'flex', alignItems: 'center', gap: 7 }}>
            <Calendar size={14} />
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: tone.textFaint }} />
            <span style={{ color: tone.ok, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: tone.ok }} />
              {profileKey === 'investisseur' ? 'Investisseur' : 'Entreprise'}
            </span>
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {quickActions.map((action, i) => {
            const Icon = action.icon;
            const isPrimary = i === 0;
            return (
              <button
                key={action.id}
                onClick={() => {
                  if (action.id === 'new_evaluation' || action.id === 'new_analysis') onNavigate('evaluation');
                  else if (action.id === 'ai_chat') onNavigate('economic');
                }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 7, padding: '9px 16px', borderRadius: 9,
                  border: isPrimary ? 'none' : `1px solid ${tone.border}`,
                  background: isPrimary ? tone.gold : 'transparent',
                  color: isPrimary ? '#000' : tone.text,
                  cursor: 'pointer', fontSize: 12.5, fontWeight: isPrimary ? 600 : 500,
                  transition: 'transform 0.15s ease, border-color 0.15s ease, background 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  if (!isPrimary) e.currentTarget.style.borderColor = tone.borderStrong;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  if (!isPrimary) e.currentTarget.style.borderColor = tone.border;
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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
        {quickStatItems.map((stat, i) => {
          const Icon = stat.icon;
          const accentColor = stat.accent === 'gold' ? tone.gold : tone.violet;
          return (
            <div
              key={stat.label}
              className="sde-stagger"
              style={{
                animationDelay: `${0.05 * i}s`,
                position: 'relative', overflow: 'hidden',
                padding: '1.25rem 1.4rem', background: tone.surface, borderRadius: 14,
                border: `1px solid ${tone.border}`, transition: 'border-color 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = accentColor; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = tone.border; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: accentColor }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ color: tone.textMuted, fontSize: 12 }}>{stat.label}</div>
                  <div style={{ fontSize: 30, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif", marginTop: 4 }}>
                    {stat.value}
                  </div>
                </div>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: alpha(accentColor, 0.14),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={18} color={accentColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.25rem' }} className="sde-stagger" >
        {/* Activity */}
        <div style={{ background: tone.surface, borderRadius: 14, border: `1px solid ${tone.border}`, padding: '1.4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.1rem' }}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15.5, margin: 0, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <Activity size={16} color={tone.gold} />
              Activité récente
            </h3>
            <button
              onClick={() => onNavigate('evaluation')}
              style={{ fontSize: 12, color: tone.textMuted, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
              onMouseEnter={(e) => (e.currentTarget.style.color = tone.gold)}
              onMouseLeave={(e) => (e.currentTarget.style.color = tone.textMuted)}
            >
              Voir tout <ArrowRight size={12} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {recentActivity.map((item, i) => {
              const StatusIcon = statusIcon[item.status];
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '0.85rem 0.25rem',
                    borderTop: i === 0 ? 'none' : `1px solid ${tone.border}`,
                  }}
                >
                  <StatusIcon size={15} color={statusColor[item.status]} style={{ flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, color: tone.text }}>{item.title}</div>
                    <div style={{ color: tone.textFaint, fontSize: 11, marginTop: 2 }}>{item.time}</div>
                  </div>
                  <span style={{
                    fontSize: 10.5, padding: '3px 10px', borderRadius: 20,
                    background: alpha(statusColor[item.status], 0.12), color: statusColor[item.status],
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
          <div style={{ background: tone.surface, borderRadius: 14, border: `1px solid ${tone.border}`, padding: '1.4rem' }}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15.5, margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <Zap size={16} color={tone.gold} />
              Accès rapide
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {quickAccessItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 11, width: '100%', padding: '9px 12px',
                      borderRadius: 9, border: `1px solid ${tone.border}`, background: 'transparent',
                      color: tone.text, cursor: 'pointer', transition: 'border-color 0.15s ease, background 0.15s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = tone.gold; e.currentTarget.style.background = tone.goldSoft; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = tone.border; e.currentTarget.style.background = 'transparent'; }}
                  >
                    <div style={{ width: 28, height: 28, borderRadius: 7, background: tone.violetSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={14} color={tone.violet} />
                    </div>
                    <span style={{ fontSize: 12.5 }}>{item.label}</span>
                    <ArrowUpRight size={13} color={tone.textFaint} style={{ marginLeft: 'auto' }} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI widget */}
          <div style={{
            borderRadius: 14, border: `1px solid ${tone.border}`, padding: '1.3rem',
            background: `linear-gradient(160deg, ${alpha(tone.violet, 0.22)}, ${alpha(tone.gold, 0.08)})`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: tone.violet, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Brain size={16} color={tone.text} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13.5 }}>Assistant IA</div>
                <div style={{ color: tone.textMuted, fontSize: 10.5 }}>Questions en langage naturel</div>
              </div>
            </div>
            <p style={{ color: tone.textMuted, fontSize: 12, lineHeight: 1.6, margin: '0 0 0.9rem' }}>
              Posez vos questions sur l'économie tunisienne, les secteurs porteurs ou les opportunités d'investissement.
            </p>
            <button
              onClick={() => onNavigate('economic')}
              style={{
                width: '100%', padding: '9px', borderRadius: 8, border: 'none', background: tone.gold,
                color: '#000', cursor: 'pointer', fontSize: 12.5, fontWeight: 600,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                transition: 'transform 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <MessageCircle size={14} /> Poser une question
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}