// app/src/components/BudgetDigital/BudgetHome.jsx
import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Sparkles,
  Brain,
  TrendingUp,
  Clock,
  CheckCircle,
  Shield,
  Zap,
  Users,
  BarChart3,
  Smartphone,
  ShoppingCart,
  Globe,
  Database,
  Settings,
  Award,
  Star,
  Play,
  ChevronRight,
  MessageCircle,
  Mail,
  Phone,
  Building2,
  Target,
  Rocket,
  Heart,
  Eye,
  ThumbsUp,
  FileText,
  Download,
  Share2,
  Calendar,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  LogOut,
  User,
  Bell
} from 'lucide-react';
import { palette } from '../../config/theme';

export default function BudgetHome({ onStart, user, onLogout, onNavigateToSettings, onNavigateToHome }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const firstName = user?.full_name?.split(' ')[0] || 'Client';
  const notifications = [
    { id: 1, title: 'Votre devis est prêt', time: 'Il y a 5 min', read: false },
    { id: 2, title: 'Nouvelle offre disponible', time: 'Il y a 1 h', read: false },
    { id: 3, title: 'Mise à jour de la plateforme', time: 'Il y a 3 h', read: true }
  ];
  const unreadCount = notifications.filter(n => !n.read).length;

  const features = [
    {
      icon: Brain,
      title: 'IA Prédictive',
      description: 'Notre modèle de Machine Learning analyse votre projet et prédit le budget avec 92% de précision.',
      color: '#6A1B9A'
    },
    {
      icon: Clock,
      title: 'Estimation Rapide',
      description: 'Obtenez un devis personnalisé en moins de 3 minutes, sans engagement.',
      color: '#F6C100'
    },
    {
      icon: Shield,
      title: 'Devis Sécurisé',
      description: 'Vos données sont confidentielles et sécurisées selon les normes RGPD.',
      color: '#22C55E'
    },
    {
      icon: TrendingUp,
      title: 'ROI Optimisé',
      description: 'Optimisez votre retour sur investissement avec des recommandations intelligentes.',
      color: '#3B82F6'
    }
  ];

  const services = [
    {
      id: 'visibilite',
      label: 'Visibilité & Ventes',
      icon: TrendingUp,
      description: 'Stratégie digitale, référencement et publicité en ligne',
      color: '#34d399',
      features: ['SEO/SEA', 'Réseaux sociaux', 'Publicité ciblée']
    },
    {
      id: 'site_web',
      label: 'Sites Web & E-commerce',
      icon: ShoppingCart,
      description: 'Vitrines professionnelles et boutiques en ligne',
      color: '#fbbf24',
      features: ['Design responsive', 'Optimisation SEO', 'Paiement sécurisé']
    },
    {
      id: 'mvp',
      label: 'MVP Express',
      icon: Rocket,
      description: 'Développement ultra-rapide pour startups',
      color: '#f59e0b',
      features: ['Core features', 'Agile', 'Lancement rapide']
    },
    {
      id: 'mobile',
      label: 'Applications Mobiles',
      icon: Smartphone,
      description: 'iOS et Android performantes',
      color: '#60a5fa',
      features: ['UX/UI moderne', 'Notifications push', 'Géolocalisation']
    },
    {
      id: 'gestion',
      label: 'Systèmes de Gestion',
      icon: Database,
      description: 'Solutions logicielles sur mesure',
      color: '#a78bfa',
      features: ['Automatisation', 'Tableaux de bord', 'Gestion stocks']
    },
    {
      id: 'multiple',
      label: 'Package Complet',
      icon: Settings,
      description: 'Solution intégrée pour votre entreprise',
      color: '#f472b6',
      features: ['Multi-services', 'Intégration', 'Support prioritaire']
    }
  ];

  const stats = [
    { value: '50+', label: 'Projets estimés', icon: Calculator },
    { value: '92%', label: 'Précision IA', icon: Brain },
    { value: '24/7', label: 'Support disponible', icon: Clock },
    { value: '100%', label: 'Satisfaction client', icon: Star }
  ];

  const testimonials = [
    {
      name: 'Karim Ben Ali',
      role: 'CEO, Tunisie Digital',
      content: 'L\'estimation budgétaire IA nous a permis de planifier notre projet digital avec une précision remarquable.',
      avatar: 'K'
    },
    {
      name: 'Sonia Mansour',
      role: 'Fondatrice, StartUp Lab',
      content: 'En 2 minutes, j\'ai eu un devis clair et détaillé pour mon MVP. Un gain de temps considérable.',
      avatar: 'S'
    },
    {
      name: 'Ahmed Trabelsi',
      role: 'DG, Sfax Industries',
      content: 'La plateforme a révolutionné notre façon d\'estimer les coûts de nos projets digitaux.',
      avatar: 'A'
    }
  ];

  const faqs = [
    {
      question: 'Comment fonctionne l\'estimation IA ?',
      answer: 'Notre modèle de Machine Learning analyse votre description de projet, le type de service, la complexité et d\'autres facteurs pour générer une estimation précise en temps réel.'
    },
    {
      question: 'Est-ce que le devis est gratuit ?',
      answer: 'Oui, l\'estimation est entièrement gratuite et sans engagement. Vous recevez un devis détaillé en quelques minutes.'
    },
    {
      question: 'Mes données sont-elles sécurisées ?',
      answer: 'Absolument. Toutes vos données sont chiffrées et protégées conformément au RGPD. Nous ne partageons jamais vos informations.'
    },
    {
      question: 'Puis-je modifier mon projet après l\'estimation ?',
      answer: 'Oui, vous pouvez ajuster les paramètres de votre projet à tout moment et obtenir une nouvelle estimation en direct.'
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: palette.ink,
      color: palette.paper,
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      {/* ============================================================
          HEADER UNIFIÉ
          ============================================================ */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(10, 10, 15, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${palette.hairline}`,
        padding: '0.7rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        flexWrap: 'wrap',
      }}>
        {/* Brand - Logo SDE */}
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
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '17px',
              letterSpacing: '-0.01em',
            }}>
              <span style={{ color: '#9C27B0' }}>SDE</span>
              <span style={{ color: '#F6C100' }}>AI</span>
            </span>
            <div style={{
              fontSize: '9px',
              color: palette.muted,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <Clock size={9} />
              Budget Digital
            </div>
          </div>
        </div>

        {/* Navigation Centrale */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <a href="#features" style={{ color: palette.muted, textDecoration: 'none', fontSize: '13px', transition: 'color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.paper}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Fonctionnalités
          </a>
          <a href="#services" style={{ color: palette.muted, textDecoration: 'none', fontSize: '13px', transition: 'color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.paper}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Services
          </a>
          <a href="#testimonials" style={{ color: palette.muted, textDecoration: 'none', fontSize: '13px', transition: 'color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.paper}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Témoignages
          </a>
        </div>

        {/* Right Cluster - Actions + Profil */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            fontSize: '10px',
            padding: '4px 12px',
            borderRadius: '20px',
            background: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid rgba(34, 197, 94, 0.2)',
            color: '#22C55E',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}>
            <span style={{
              display: 'inline-block',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#22C55E',
              animation: 'pulse 2s infinite',
            }} />
            Opérationnel
          </span>

          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
              style={{
                padding: '7px 9px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.textMuted,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = palette.teal}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = palette.hairline}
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
                  background: '#F6C100',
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
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 10px)',
                right: 0,
                width: 300,
                maxHeight: 360,
                overflowY: 'auto',
                background: palette.surfaceRaised,
                border: `1px solid ${palette.borderStrong}`,
                borderRadius: 12,
                padding: 12,
                boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
                zIndex: 200,
                animation: 'fadeIn 0.18s ease',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>Notifications</span>
                  <button
                    onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))}
                    style={{ fontSize: 10.5, color: palette.textMuted, background: 'transparent', border: 'none', cursor: 'pointer' }}
                  >
                    Tout marquer lu
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {notifications.map((n) => (
                    <div key={n.id} style={{
                      padding: '8px 10px',
                      borderRadius: 8,
                      background: n.read ? 'transparent' : 'rgba(106,27,154,0.16)',
                      borderLeft: `2px solid ${n.read ? 'transparent' : '#F6C100'}`,
                    }}>
                      <div style={{ fontSize: 12.5 }}>{n.title}</div>
                      <div style={{ color: palette.textFaint, fontSize: 10.5, marginTop: 2 }}>{n.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 12px 4px 4px',
                borderRadius: '9px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = palette.teal}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = palette.hairline}
            >
              <div style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                fontWeight: 700,
                color: 'white',
              }}>
                {(user?.full_name || 'C').charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: 12.5, color: palette.paper }}>{firstName}</span>
              <ChevronDown size={13} color={palette.textMuted} />
            </button>

            {showUserMenu && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 10px)',
                right: 0,
                width: 200,
                background: palette.surfaceRaised,
                border: `1px solid ${palette.borderStrong}`,
                borderRadius: 12,
                padding: 8,
                boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
                zIndex: 200,
                animation: 'fadeIn 0.18s ease',
              }}>
                <button
                  onClick={() => { setShowUserMenu(false); if (onNavigateToSettings) onNavigateToSettings(); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    width: '100%',
                    padding: '8px 8px',
                    borderRadius: 7,
                    border: 'none',
                    background: 'transparent',
                    color: palette.text,
                    fontSize: 12.5,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <User size={14} /> Mon profil
                </button>
                <button
                  onClick={() => { setShowUserMenu(false); if (onNavigateToSettings) onNavigateToSettings(); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    width: '100%',
                    padding: '8px 8px',
                    borderRadius: 7,
                    border: 'none',
                    background: 'transparent',
                    color: palette.text,
                    fontSize: 12.5,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <Settings size={14} /> Paramètres
                </button>
                <div style={{ height: 1, background: palette.hairline, margin: '6px 0' }} />
                <button
                  onClick={() => { setShowUserMenu(false); if (onLogout) onLogout(); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    width: '100%',
                    padding: '8px 8px',
                    borderRadius: 7,
                    border: 'none',
                    background: 'transparent',
                    color: '#F87171',
                    fontSize: 12.5,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(248,113,113,0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <LogOut size={14} /> Déconnexion
                </button>
              </div>
            )}
          </div>

          {/* Bouton Estimer */}
          <button
            onClick={onStart}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 20px',
              borderRadius: '8px',
              border: 'none',
              background: 'linear-gradient(135deg, #6A1B9A, #9C27B0)',
              color: 'white',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 600,
              fontFamily: "'IBM Plex Sans', sans-serif",
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(106, 27, 154, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Estimer <ArrowRight size={14} />
          </button>
        </div>
      </header>

      {/* ============================================================
          HERO
          ============================================================ */}
      <section style={{
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
        alignItems: 'center',
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(106, 27, 154, 0.15)',
            padding: '6px 16px',
            borderRadius: '20px',
            marginBottom: '1.5rem',
          }}>
            <Sparkles size={14} color="#F6C100" />
            <span style={{ color: '#9C27B0', fontSize: '12px', fontWeight: 500 }}>
              Propulsé par Intelligence Artificielle
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '44px',
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: '1.5rem',
          }}>
            Estimez votre budget
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              digital en 2 minutes
            </span>
          </h1>

          <p style={{
            color: palette.muted,
            fontSize: '18px',
            lineHeight: 1.7,
            maxWidth: '500px',
            marginBottom: '2rem',
          }}>
            Notre IA analyse votre projet et vous fournit un devis personnalisé avec une précision de 92%.
            Gratuit, rapide et sans engagement.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={onStart}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 32px',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(135deg, #6A1B9A, #9C27B0)',
                color: 'white',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 600,
                fontFamily: "'IBM Plex Sans', sans-serif",
                transition: 'all 0.3s',
                boxShadow: '0 8px 32px rgba(106, 27, 154, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(106, 27, 154, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(106, 27, 154, 0.3)';
              }}
            >
              Commencer <ArrowRight size={18} />
            </button>
            <a href="#features" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: palette.muted,
              textDecoration: 'none',
              fontSize: '16px',
              padding: '14px 24px',
              border: '1px solid rgba(42, 42, 53, 0.5)',
              borderRadius: '10px',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = palette.teal;
              e.currentTarget.style.color = palette.paper;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(42, 42, 53, 0.5)';
              e.currentTarget.style.color = palette.muted;
            }}>
              En savoir plus
            </a>
          </div>

          <div style={{
            display: 'flex',
            gap: '2rem',
            marginTop: '2rem',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(42, 42, 53, 0.3)',
          }}>
            {stats.slice(0, 3).map((stat, index) => (
              <div key={index}>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#F6C100' }}>
                  {stat.value}
                </div>
                <div style={{ color: palette.muted, fontSize: '12px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          position: 'relative',
          borderRadius: '20px',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(106, 27, 154, 0.1), rgba(246, 193, 0, 0.05))',
          border: '1px solid rgba(42, 42, 53, 0.3)',
          padding: '2rem',
          minHeight: '400px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{
            textAlign: 'center',
            padding: '2rem',
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
            }}>
              <Calculator size={40} color="white" />
            </div>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', marginBottom: '0.5rem' }}>
              Estimation IA en temps réel
            </h3>
            <p style={{ color: palette.muted, fontSize: '14px', maxWidth: '300px', margin: '0 auto' }}>
              Modèle de Machine Learning entraîné sur +50 projets digitaux tunisiens
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '1.5rem',
            }}>
              <div style={{
                padding: '8px 16px',
                borderRadius: '8px',
                background: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.2)',
                fontSize: '12px',
                color: '#22C55E',
              }}>
                ⚡ 92% précis
              </div>
              <div style={{
                padding: '8px 16px',
                borderRadius: '8px',
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                fontSize: '12px',
                color: '#F6C100',
              }}>
                🚀 2 min chrono
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          RESTE DU CONTENU (Features, Services, Stats, Testimonials, FAQ, CTA, Footer)
          ============================================================ */}
      {/* Features */}
      <section id="features" style={{
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '32px',
            fontWeight: 700,
          }}>
            Pourquoi utiliser{' '}
            <span style={{
              background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              SDE Budget AI ?
            </span>
          </h2>
          <p style={{ color: palette.muted, fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            Une estimation précise et rapide pour vos projets digitaux
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
        }}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} style={{
                padding: '1.5rem',
                background: 'rgba(20, 20, 28, 0.6)',
                borderRadius: '14px',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = feature.color;
                e.currentTarget.style.boxShadow = `0 12px 40px ${feature.color}15`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '10px',
                  background: `${feature.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                }}>
                  <Icon size={24} color={feature.color} />
                </div>
                <h3 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '18px',
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                }}>
                  {feature.title}
                </h3>
                <p style={{ color: palette.muted, fontSize: '14px', lineHeight: 1.6 }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '32px',
            fontWeight: 700,
          }}>
            Services couverts
          </h2>
          <p style={{ color: palette.muted, fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            Tous vos besoins digitaux en une seule plateforme
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.id} style={{
                padding: '1.5rem',
                background: 'rgba(20, 20, 28, 0.6)',
                borderRadius: '14px',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = service.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = palette.hairline;
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '10px',
                  background: `${service.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                }}>
                  <Icon size={24} color={service.color} />
                </div>
                <h3 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '18px',
                  fontWeight: 600,
                  marginBottom: '0.25rem',
                }}>
                  {service.label}
                </h3>
                <p style={{ color: palette.muted, fontSize: '13px', marginBottom: '0.75rem' }}>
                  {service.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {service.features.map((feature, i) => (
                    <span key={i} style={{
                      padding: '2px 10px',
                      borderRadius: '12px',
                      background: `${service.color}15`,
                      color: service.color,
                      fontSize: '10px',
                    }}>
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats */}
      <section style={{
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          textAlign: 'center',
        }}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} style={{
                padding: '2rem',
                background: 'rgba(20, 20, 28, 0.6)',
                borderRadius: '14px',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = '#6A1B9A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = palette.hairline;
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '10px',
                  background: 'rgba(106, 27, 154, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                }}>
                  <Icon size={24} color="#9C27B0" />
                </div>
                <div style={{
                  fontSize: '28px',
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: '#F6C100',
                }}>
                  {stat.value}
                </div>
                <div style={{ color: palette.muted, fontSize: '14px' }}>{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" style={{
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '32px',
            fontWeight: 700,
          }}>
            Ce que nos clients disent
          </h2>
          <p style={{ color: palette.muted, fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            Des retours d'expérience concrets
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {testimonials.map((testimonial, index) => (
            <div key={index} style={{
              padding: '1.5rem',
              background: 'rgba(20, 20, 28, 0.6)',
              borderRadius: '14px',
              border: `1px solid ${palette.hairline}`,
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = '#F6C100';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = palette.hairline;
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '1rem',
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, #6A1B9A, #F6C100)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: 'white',
                }}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '15px' }}>{testimonial.name}</div>
                  <div style={{ color: palette.muted, fontSize: '12px' }}>{testimonial.role}</div>
                </div>
              </div>
              <p style={{ color: palette.paper, fontSize: '14px', lineHeight: 1.6, fontStyle: 'italic' }}>
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{
        padding: '4rem 2rem',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '32px',
            fontWeight: 700,
          }}>
            Questions fréquentes
          </h2>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}>
          {faqs.map((faq, index) => {
            const [isOpen, setIsOpen] = useState(false);
            return (
              <div key={index} style={{
                background: 'rgba(20, 20, 28, 0.6)',
                borderRadius: '10px',
                border: `1px solid ${palette.hairline}`,
                overflow: 'hidden',
                transition: 'all 0.3s',
              }}>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '1rem 1.5rem',
                    background: 'transparent',
                    border: 'none',
                    color: palette.paper,
                    cursor: 'pointer',
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: '15px',
                    fontWeight: 500,
                    textAlign: 'left',
                  }}
                >
                  {faq.question}
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {isOpen && (
                  <div style={{
                    padding: '0 1.5rem 1rem 1.5rem',
                    color: palette.muted,
                    fontSize: '14px',
                    lineHeight: 1.6,
                    borderTop: `1px solid ${palette.hairline}`,
                    paddingTop: '1rem',
                  }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{
        padding: '4rem 2rem',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(106, 27, 154, 0.1), rgba(246, 193, 0, 0.05))',
          borderRadius: '20px',
          padding: '3rem',
          border: '1px solid rgba(42, 42, 53, 0.3)',
          textAlign: 'center',
        }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '28px',
            fontWeight: 700,
            marginBottom: '1rem',
          }}>
            Prêt à estimer votre projet ?
          </h2>
          <p style={{ color: palette.muted, fontSize: '16px', maxWidth: '500px', margin: '0 auto 2rem' }}>
            Obtenez un devis personnalisé en 2 minutes, gratuitement.
          </p>
          <button
            onClick={onStart}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 40px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
              color: 'white',
              cursor: 'pointer',
              fontSize: '18px',
              fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
              transition: 'all 0.3s',
              boxShadow: '0 8px 40px rgba(106, 27, 154, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 12px 50px rgba(106, 27, 154, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 40px rgba(106, 27, 154, 0.3)';
            }}
          >
            Commencer maintenant <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '2rem',
        borderTop: `1px solid ${palette.hairline}`,
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: '12px',
        color: palette.muted,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
          }}>
            <span style={{ color: '#9C27B0' }}>SDE</span>
            <span style={{ color: '#F6C100' }}> Budget AI</span>
          </span>
          <span>© 2026</span>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" style={{ color: palette.muted, textDecoration: 'none', transition: 'color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.teal}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Confidentialité
          </a>
          <a href="#" style={{ color: palette.muted, textDecoration: 'none', transition: 'color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.teal}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Conditions
          </a>
          <a href="#" style={{ color: palette.muted, textDecoration: 'none', transition: 'color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.teal}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Contact
          </a>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
}