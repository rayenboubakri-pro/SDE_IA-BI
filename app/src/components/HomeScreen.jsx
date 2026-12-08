// app/src/components/HomeScreen.jsx
import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  LogOut,
  BarChart3,
  FileText,
  TrendingUp,
  Briefcase,
  Brain,
  Sparkles,
  Grid,
  Target,
  Rocket,
  DollarSign,
  Users,
  Activity,
  Bell,
  Eye,
  Settings,
  Share2,
  ChevronRight,
  MapPin,
  Award,
  Shield,
  PieChart,
  Download,
  HelpCircle,
  Newspaper,
  Zap,
  Clock,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  BookOpen,
  Lightbulb,
  Star,
  Gauge,
  LineChart,
  Globe,
  Building2,
  Calendar,
  RefreshCw,
  Calculator,
  User,
  Menu,
  X,
  Send,
  Loader2
} from "lucide-react";
import { palette, profiles } from "../config/theme";
import { signOut } from "../config/auth";
import ProjectEvaluation from "./investisseur/ProjectEvaluation/index";
import SmartEconomicDashboard from "./investisseur/EconomicIntelligence/SmartEconomicDashboard";
import VeilleDashboard from "./investisseur/VeilleEconomique/VeilleDashboard";
import BudgetDashboard from "./BudgetDigital/BudgetDashboard";
import economicDataService from "../config/economicDataService";
import Navigation from "./Layout/Navigation";
import groqService from "../services/groqService";

// Bandeau national avec données dynamiques
const ticker = [
  { label: "Croissance PIB", value: "+2.4%", trend: "up", icon: TrendingUp },
  { label: "Inflation", value: "6.8%", trend: "down", icon: Activity },
  { label: "Chômage", value: "15.3%", trend: "down", icon: Users },
  { label: "IDE cumulés", value: "410M TND", trend: "up", icon: DollarSign },
  { label: "Taux directeur", value: "7.25%", trend: "stable", icon: Gauge },
  { label: "BVMT Index", value: "8,750", trend: "up", icon: LineChart },
];

// Stats de démonstration par profil
const demoStats = {
  entreprise: [
    { label: "Secteur le plus attractif", value: "TIC +9.4%", icon: TrendingUp, color: palette.positive, subtitle: "Croissance annuelle" },
    { label: "Alertes concurrentielles", value: "3", icon: Bell, color: palette.negative, subtitle: "7 derniers jours" },
    { label: "Score présence digitale", value: "72/100", icon: BarChart3, color: palette.teal, subtitle: "+5 pts ce mois" },
    { label: "Régions en croissance", value: "Sfax, Sousse", icon: MapPin, color: palette.positive, subtitle: "Top régions" },
  ],
  investisseur: [
    { label: "Meilleure opportunité", value: "Fintech · risque faible", icon: Target, color: palette.positive, subtitle: "Score IA: 92/100" },
    { label: "Ratio rendement / risque", value: "1.8x", icon: Shield, color: palette.teal, subtitle: "Portefeuille optimal" },
    { label: "Score ESG moyen", value: "68/100", icon: Award, color: palette.positive, subtitle: "+12% vs 2025" },
    { label: "IDE cumulés suivis", value: "410M TND", icon: DollarSign, color: palette.positive, subtitle: "+25% vs 2025" },
  ],
  client: [
    { label: "Projets en cours", value: "3", icon: FileText, color: palette.purple, subtitle: "2 en développement" },
    { label: "Budget total", value: "45 000 TND", icon: DollarSign, color: palette.teal, subtitle: "Budget alloué" },
    { label: "Projets livrés", value: "12", icon: CheckCircle, color: palette.positive, subtitle: "100% satisfaction" },
    { label: "Taux de satisfaction", value: "4.8/5", icon: Award, color: palette.positive, subtitle: "+0.3 vs 2025" },
  ],
};

// Quick actions par profil
const quickActions = {
  entreprise: [
    { label: 'Nouveau rapport', icon: FileText, color: palette.teal, desc: 'Générer un rapport' },
    { label: 'Analyse secteur', icon: TrendingUp, color: palette.positive, desc: 'Étude de marché' },
    { label: 'Veille concurrentielle', icon: Eye, color: palette.negative, desc: 'Surveiller concurrents' },
  ],
  investisseur: [
    { label: 'Nouvelle évaluation', icon: Rocket, color: palette.teal, desc: 'Scoring de projet' },
    { label: 'Veille économique', icon: Newspaper, color: '#7c3aed', desc: 'Actualités en temps réel' },
    { label: 'Scénarios IA', icon: Brain, color: '#4f46e5', desc: 'Simulation prédictive' },
    { label: 'Export rapport', icon: Download, color: palette.positive, desc: 'PDF / Excel' },
  ],
  client: [
    { label: 'Nouveau projet', icon: FileText, color: palette.purple, desc: 'Demander un devis' },
    { label: 'Suivi budget', icon: Calculator, color: '#7c3aed', desc: 'Voir mes budgets' },
    { label: 'Support', icon: HelpCircle, color: palette.teal, desc: 'Contacter le support' },
  ],
};

// Insights IA (simulés)
const aiInsights = {
  entreprise: [
    { id: 1, type: 'opportunity', icon: '🚀', title: 'Opportunité de marché détectée', description: 'Le secteur TIC affiche une croissance de 8.4% avec un ROI estimé à 18-22%.', color: palette.positive, time: '2 min' },
    { id: 2, type: 'alert', icon: '⚠️', title: 'Nouveau concurrent identifié', description: 'Une startup vient de lever 5M TND dans votre secteur.', color: palette.negative, time: '15 min' },
    { id: 3, type: 'info', icon: '💡', title: 'Tendance émergente', description: 'L\'IA générative attire 45% d\'investissements supplémentaires.', color: palette.teal, time: '1h' }
  ],
  investisseur: [
    { id: 1, type: 'opportunity', icon: '🚀', title: 'Opportunité d\'investissement détectée', description: 'Le secteur TIC affiche une croissance de 8.4% avec un ROI estimé à 18-22%.', color: palette.positive, time: '2 min' },
    { id: 2, type: 'alert', icon: '⚠️', title: 'Anomalie détectée sur le marché', description: 'Volatilité des prix des matières premières en Afrique du Nord.', color: palette.negative, time: '15 min' },
    { id: 3, type: 'info', icon: '💡', title: 'Nouvelle tendance émergente', description: 'L\'IA générative attire 45% d\'investissements supplémentaires.', color: palette.teal, time: '1h' }
  ],
  client: [
    { id: 1, type: 'info', icon: '📊', title: 'Votre budget projet', description: 'Vous avez utilisé 65% de votre budget total (29 250 TND sur 45 000 TND).', color: palette.teal, time: '5 min' },
    { id: 2, type: 'opportunity', icon: '🚀', title: 'Nouvelle offre disponible', description: 'Découvrez notre nouveau package de maintenance à -20% pour les clients fidèles.', color: palette.positive, time: '1h' },
    { id: 3, type: 'alert', icon: '🔔', title: 'Rappel : Projet en phase de test', description: 'Votre projet "Site E-commerce" est en phase de recette client.', color: palette.negative, time: '3h' }
  ]
};

export default function HomeScreen({ profileKey, userProfile, onLogout }) {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [greeting, setGreeting] = useState('');
  const [time, setTime] = useState(new Date());
  const [economicIndicators, setEconomicIndicators] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // États pour l'assistant IA
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiHistory, setAiHistory] = useState([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isGroqConfigured, setIsGroqConfigured] = useState(false);
  
  // État pour le comportement du header au scroll
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const headerRef = useRef(null);
  const chatContainerRef = useRef(null);

  const profile = profiles[profileKey];
  const Icon = profile.icon;
  const stats = demoStats[profileKey] || [];
  const quickActionsList = quickActions[profileKey] || [];
  const insightsList = aiInsights[profileKey] || aiInsights.investisseur;

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Bonjour');
    else if (hour < 18) setGreeting('Bon après-midi');
    else setGreeting('Bonsoir');
    
    // Vérifier si Groq est configuré
    setIsGroqConfigured(groqService.isConfigured());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    loadEconomicData();
  }, []);

  // Gestion du scroll pour masquer/afficher le header
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsHeaderVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Scroll automatique vers le bas du chat
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [aiHistory]);

  const loadEconomicData = async () => {
    try {
      const data = await economicDataService.fetchIndicateurs();
      setEconomicIndicators(data);
    } catch (error) {
      console.error('Erreur chargement indicateurs:', error);
    }
  };

  async function handleLogout() {
    setIsLoading(true);
    await signOut();
    onLogout();
    setIsLoading(false);
  }

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadEconomicData();
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleViewChange = (viewId) => {
    setCurrentView(viewId);
    setIsMobileMenuOpen(false);
  };

  // Fonction pour interroger Groq
  const handleAskAI = async () => {
    if (!aiQuestion.trim() || !isGroqConfigured) return;
    
    // Ajouter la question à l'historique
    const userMessage = { role: 'user', content: aiQuestion };
    setAiHistory(prev => [...prev, userMessage]);
    const currentQuestion = aiQuestion;
    setAiQuestion('');
    setIsAiLoading(true);

    try {
      // Contexte basé sur le profil utilisateur
      const context = {
        sector: profileKey === 'investisseur' ? 'investissement' : 
                profileKey === 'entreprise' ? 'entreprise' : 'client',
        region: 'Tunisie'
      };

      const result = await groqService.ask(currentQuestion, context);
      
      if (result.error) {
        setAiHistory(prev => [...prev, { 
          role: 'assistant', 
          content: `❌ ${result.response}`,
          error: true 
        }]);
      } else if (result.isRateLimited) {
        setAiHistory(prev => [...prev, { 
          role: 'assistant', 
          content: result.response,
          rateLimited: true 
        }]);
      } else {
        setAiHistory(prev => [...prev, { 
          role: 'assistant', 
          content: result.response,
          model: result.modelLabel,
          confidence: result.confidence
        }]);
      }
    } catch (error) {
      console.error('Erreur IA:', error);
      setAiHistory(prev => [...prev, { 
        role: 'assistant', 
        content: `⚠️ Une erreur est survenue: ${error.message || 'Problème de connexion'}`,
        error: true 
      }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Gérer la touche Entrée
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAskAI();
    }
  };

  // Effacer l'historique du chat
  const clearChatHistory = () => {
    setAiHistory([]);
    groqService.clearHistory();
  };

  // Rendu des vues
  if (currentView === 'evaluate') {
    return <ProjectEvaluation onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'intelligence') {
    return <SmartEconomicDashboard onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'veille') {
    return <VeilleDashboard onBack={() => setCurrentView('dashboard')} />;
  }

 if (currentView === 'budget') {
  return <BudgetDashboard 
    onBack={() => setCurrentView('dashboard')} 
    profileKey={profileKey}
    userProfile={userProfile}
    onLogout={onLogout}
  />;
}
  // Rendu du tableau de bord
  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      {/* ============================================================
          HEADER - Avec comportement au scroll
          ============================================================ */}
      <div 
        ref={headerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: palette.ink,
          borderBottom: `1px solid ${palette.hairline}`,
          boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease',
          transform: isHeaderVisible ? 'translateY(0)' : 'translateY(-100%)',
          opacity: isHeaderVisible ? 1 : 0,
        }}
      >
        {/* Ticker */}
        <div style={{
          padding: "4px 1.5rem",
          display: "flex",
          gap: "1.5rem",
          flexWrap: "wrap",
          background: 'rgba(255,255,255,0.015)',
          borderBottom: `1px solid ${palette.hairline}`,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}>
          {ticker.map((t, i) => {
            const TickerIcon = t.icon;
            const isUp = t.trend === 'up';
            const isDown = t.trend === 'down';
            return (
              <div key={i} style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "10px",
                paddingRight: '1rem',
              }}>
                <TickerIcon size={10} color={isUp ? palette.positive : isDown ? palette.negative : palette.muted} />
                <span style={{ color: palette.muted }}>{t.label}</span>
                <span style={{
                  color: isUp ? palette.positive : isDown ? palette.negative : palette.muted,
                  fontWeight: 600,
                }}>
                  {t.value}
                </span>
                <span style={{
                  fontSize: '7px',
                  color: isUp ? palette.positive : isDown ? palette.negative : palette.muted,
                }}>
                  {isUp ? '↑' : isDown ? '↓' : '−'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Header avec Logo + Bienvenue + Profil */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.6rem 1.5rem',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}>
          {/* Logo et Brand */}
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
              <div style={{ 
                fontSize: '9px', 
                color: palette.muted, 
                display: 'flex', 
                alignItems: 'center', 
                gap: '4px' 
              }}>
                <Clock size={9} />
                {greeting}, {userProfile?.full_name?.split(' ')[0] || 'Utilisateur'}
              </div>
            </div>
          </div>

          {/* Bienvenue centrée */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.02)',
            padding: '4px 18px',
            borderRadius: '20px',
            border: `1px solid rgba(45, 212, 191, 0.08)`,
          }}>
            <span style={{ fontSize: '13px', color: palette.muted }}>
              {greeting},
            </span>
            <span style={{
              fontSize: '14px',
              color: palette.paper,
              fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
              background: 'linear-gradient(135deg, #9C27B0, #F6C100)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              {userProfile?.full_name?.split(' ')[0] || 'Utilisateur'}
            </span>
            <span style={{ fontSize: '14px' }}>👋</span>
            <span style={{
              display: 'inline-block',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: palette.positive,
              animation: 'pulse 2s infinite',
            }} />
          </div>

          {/* Droite - Actions */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexShrink: 0,
          }}>
            <div style={{
              fontSize: '9px',
              color: palette.muted,
              fontFamily: "'IBM Plex Mono', monospace",
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: 'rgba(255,255,255,0.03)',
              padding: '3px 10px',
              borderRadius: '4px',
              border: `1px solid ${palette.hairline}`,
            }}>
              <Globe size={10} />
              USD/TND: 3.12
            </div>

            <div style={{
              fontSize: '9px',
              color: palette.muted,
              fontFamily: "'IBM Plex Mono', monospace",
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              {time.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </div>

            <button
              onClick={handleRefresh}
              style={{
                padding: '4px 6px',
                borderRadius: '4px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.teal;
                e.currentTarget.style.color = palette.teal;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.color = palette.muted;
              }}
            >
              <RefreshCw size={12} className={isRefreshing ? 'spin' : ''} />
            </button>

            <button style={{
              padding: '4px 8px',
              borderRadius: '4px',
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
              <Bell size={14} />
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '16px',
                height: '16px',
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

            <span style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              background: profile.color,
              color: profile.colorText,
              borderRadius: "4px",
              padding: "3px 10px",
              fontSize: "10px",
              fontWeight: 500,
            }}>
              <Icon size={12} /> {profile.label}
            </span>

            <button
              onClick={handleLogout}
              disabled={isLoading}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                background: 'transparent',
                border: `1px solid ${palette.hairline}`,
                color: palette.muted,
                borderRadius: "4px",
                padding: "4px 10px",
                fontSize: "10px",
                cursor: isLoading ? 'default' : 'pointer',
                opacity: isLoading ? 0.5 : 1,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.borderColor = palette.negative;
                  e.currentTarget.style.color = palette.negative;
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.color = palette.muted;
              }}
            >
              <LogOut size={12} /> Déconnexion
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                display: 'none',
                padding: '4px 8px',
                borderRadius: '4px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
              }}
            >
              {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <Navigation
          profileKey={profileKey}
          currentView={currentView}
          onNavigate={handleViewChange}
          isMobileMenuOpen={isMobileMenuOpen}
          onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
      </div>

      {/* Espaceur pour le header */}
      <div style={{ height: '160px' }} />

      {/* ============================================================
          CONTENU PRINCIPAL
          ============================================================ */}
      <div style={{
        padding: "0 1.5rem 2rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {/* En-tête avec bouton Assistant IA */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}>
          <div>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "24px",
              fontWeight: 700,
              color: palette.paper,
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}>
              Tableau de bord
              <span style={{
                fontSize: '11px',
                fontWeight: 400,
                color: palette.muted,
                background: 'rgba(255,255,255,0.05)',
                padding: '2px 12px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}>
                <Sparkles size={12} color={profile.color} />
                {profile.label}
              </span>
            </h1>
            <p style={{ color: palette.muted, fontSize: '13px', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={14} />
              {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {/* Indicateur de statut Groq */}
            <span style={{
              fontSize: '9px',
              padding: '4px 10px',
              borderRadius: '12px',
              background: isGroqConfigured ? `${palette.positive}20` : `${palette.negative}20`,
              color: isGroqConfigured ? palette.positive : palette.negative,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <span style={{
                display: 'inline-block',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: isGroqConfigured ? palette.positive : palette.negative,
                animation: isGroqConfigured ? 'pulse 2s infinite' : 'none',
              }} />
              {isGroqConfigured ? 'IA prête' : 'IA non configurée'}
            </span>

            <button
              onClick={() => setShowAIAssistant(!showAIAssistant)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: `1px solid ${profile.color}`,
                background: `${profile.color}15`,
                color: profile.color,
                cursor: 'pointer',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: "'IBM Plex Sans', sans-serif",
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${profile.color}25`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${profile.color}15`;
              }}
            >
              <MessageCircle size={14} />
              Assistant IA
              <Sparkles size={10} />
            </button>
          </div>
        </div>

        {/* Assistant IA - Version avec chat intégré */}
        {showAIAssistant && (
          <div style={{
            marginBottom: '2rem',
            padding: '1.25rem',
            background: `linear-gradient(135deg, ${profile.color}08, rgba(124, 58, 237, 0.08))`,
            borderRadius: '12px',
            border: `1px solid ${profile.color}30`,
            animation: 'fadeInDown 0.3s ease',
          }}>
            {/* En-tête du chat */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${profile.color}, #7c3aed)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Brain size={20} color="white" />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: palette.paper, fontSize: '15px', fontWeight: 600 }}>Assistant IA SDE</span>
                    <span style={{
                      fontSize: '9px',
                      padding: '1px 8px',
                      borderRadius: '10px',
                      background: `${palette.positive}20`,
                      color: palette.positive,
                    }}>
                      🟢 En ligne
                    </span>
                  </div>
                  <div style={{ fontSize: '11px', color: palette.muted }}>
                    {isGroqConfigured ? 'Modèle: GPT-OSS 120B' : '⚠️ Configurez la clé API Groq'}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {aiHistory.length > 0 && (
                  <button
                    onClick={clearChatHistory}
                    style={{
                      padding: '4px 12px',
                      borderRadius: '6px',
                      border: `1px solid ${palette.hairline}`,
                      background: 'transparent',
                      color: palette.muted,
                      cursor: 'pointer',
                      fontSize: '10px',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = palette.negative;
                      e.currentTarget.style.color = palette.negative;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = palette.hairline;
                      e.currentTarget.style.color = palette.muted;
                    }}
                  >
                    Effacer
                  </button>
                )}
                <button
                  onClick={() => setShowAIAssistant(false)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '6px',
                    border: `1px solid ${palette.hairline}`,
                    background: 'transparent',
                    color: palette.muted,
                    cursor: 'pointer',
                    fontSize: '10px',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = palette.negative;
                    e.currentTarget.style.color = palette.negative;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = palette.hairline;
                    e.currentTarget.style.color = palette.muted;
                  }}
                >
                  ✕ Fermer
                </button>
              </div>
            </div>

            {/* Zone de chat - Messages */}
            <div
              ref={chatContainerRef}
              style={{
                maxHeight: '300px',
                overflowY: 'auto',
                padding: '0.5rem 0.25rem',
                marginBottom: '0.75rem',
                borderRadius: '8px',
                background: 'rgba(0,0,0,0.2)',
                scrollBehavior: 'smooth',
              }}
              className="chat-scroll"
            >
              {aiHistory.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '2rem 1rem',
                  color: palette.muted,
                  fontSize: '13px',
                }}>
                  <Brain size={32} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
                  <p>Posez une question sur l'économie, l'investissement,</p>
                  <p>ou tout autre sujet. Je suis là pour vous aider !</p>
                  <div style={{
                    display: 'flex',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    marginTop: '0.75rem',
                  }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.05)',
                      fontSize: '11px',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                    onClick={() => {
                      setAiQuestion('Quelle est la situation économique actuelle en Tunisie ?');
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}>
                      💰 Économie Tunisie
                    </span>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.05)',
                      fontSize: '11px',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                    onClick={() => {
                      setAiQuestion('Quels sont les meilleurs secteurs pour investir en Tunisie ?');
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}>
                      📈 Investissement
                    </span>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.05)',
                      fontSize: '11px',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                    onClick={() => {
                      setAiQuestion('Explique-moi le taux d\'inflation en Tunisie en 2026');
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}>
                      📊 Inflation
                    </span>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.05)',
                      fontSize: '11px',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                    onClick={() => {
                      setAiQuestion('Comment créer une startup en Tunisie ?');
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}>
                      🚀 Startup
                    </span>
                  </div>
                </div>
              ) : (
                aiHistory.map((msg, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <div style={{
                      maxWidth: '85%',
                      padding: '0.6rem 1rem',
                      borderRadius: '10px',
                      background: msg.role === 'user' 
                        ? `${profile.color}25` 
                        : msg.error 
                          ? 'rgba(248, 113, 113, 0.15)'
                          : 'rgba(255,255,255,0.05)',
                      border: msg.role === 'user' 
                        ? `1px solid ${profile.color}30`
                        : msg.error
                          ? `1px solid ${palette.negative}30`
                          : `1px solid rgba(255,255,255,0.05)`,
                      color: msg.role === 'user' ? palette.paper : palette.muted,
                      fontSize: '13px',
                      lineHeight: 1.6,
                      wordBreak: 'break-word',
                    }}>
                      {msg.role === 'user' ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <User size={12} color={profile.color} />
                          <span style={{ color: palette.paper }}>{msg.content}</span>
                        </div>
                      ) : (
                        <>
                          <div style={{ 
                            whiteSpace: 'pre-wrap',
                            color: msg.error ? palette.negative : palette.paper,
                          }}>
                            {msg.content}
                          </div>
                          {msg.model && !msg.error && (
                            <div style={{
                              fontSize: '9px',
                              color: palette.muted,
                              marginTop: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              borderTop: `1px solid ${palette.hairline}`,
                              paddingTop: '4px',
                            }}>
                              <Sparkles size={10} color={profile.color} />
                              {msg.model}
                              {msg.confidence && (
                                <span style={{ 
                                  color: palette.positive,
                                  background: `${palette.positive}15`,
                                  padding: '1px 6px',
                                  borderRadius: '4px',
                                }}>
                                  {msg.confidence}% confiance
                                </span>
                              )}
                            </div>
                          )}
                          {msg.rateLimited && (
                            <div style={{
                              fontSize: '9px',
                              color: palette.negative,
                              marginTop: '4px',
                            }}>
                              ⏳ Limite de requêtes
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
              
              {isAiLoading && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  marginBottom: '0.5rem',
                }}>
                  <div style={{
                    padding: '0.6rem 1rem',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.05)',
                    border: `1px solid rgba(255,255,255,0.05)`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}>
                    <Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} color={profile.color} />
                    <span style={{ color: palette.muted, fontSize: '13px' }}>
                      L'IA réfléchit...
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Input de chat */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <input
                type="text"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={isGroqConfigured ? "Posez une question..." : "⚠️ Configurez la clé API Groq"}
                disabled={!isGroqConfigured || isAiLoading}
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: `1px solid ${palette.hairline}`,
                  background: palette.ink,
                  color: palette.paper,
                  fontSize: '13px',
                  outline: 'none',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  minWidth: '200px',
                  transition: 'all 0.3s',
                  opacity: !isGroqConfigured || isAiLoading ? 0.5 : 1,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = profile.color;
                  e.currentTarget.style.boxShadow = `0 0 0 3px ${profile.color}20`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = palette.hairline;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
              <button
                onClick={handleAskAI}
                disabled={!aiQuestion.trim() || !isGroqConfigured || isAiLoading}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: isGroqConfigured && aiQuestion.trim() && !isAiLoading
                    ? `linear-gradient(135deg, ${profile.color}, ${profile.color}dd)`
                    : palette.hairline,
                  color: isGroqConfigured && aiQuestion.trim() && !isAiLoading
                    ? profile.colorText
                    : palette.muted,
                  cursor: isGroqConfigured && aiQuestion.trim() && !isAiLoading
                    ? 'pointer'
                    : 'default',
                  fontSize: '13px',
                  fontWeight: 500,
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  transition: 'all 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  opacity: isGroqConfigured && aiQuestion.trim() && !isAiLoading ? 1 : 0.4,
                }}
                onMouseEnter={(e) => {
                  if (isGroqConfigured && aiQuestion.trim() && !isAiLoading) {
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.boxShadow = `0 4px 15px ${profile.color}40`;
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {isAiLoading ? (
                  <Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} />
                ) : (
                  <Send size={16} />
                )}
                Envoyer
              </button>
            </div>

            {/* Message si Groq non configuré */}
            {!isGroqConfigured && (
              <div style={{
                marginTop: '0.5rem',
                padding: '8px 12px',
                borderRadius: '6px',
                background: 'rgba(248, 113, 113, 0.1)',
                border: `1px solid ${palette.negative}30`,
                fontSize: '11px',
                color: palette.negative,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <AlertCircle size={14} />
                Pour utiliser l'assistant IA, ajoutez <strong>VITE_GROQ_API_KEY=votre_clé</strong> dans votre fichier .env
              </div>
            )}
          </div>
        )}

        {/* Quick Actions */}
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          marginBottom: '2rem',
          flexWrap: 'wrap',
        }}>
          {quickActionsList.map((action, index) => {
            const ActionIcon = action.icon;
            return (
              <button
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  border: `1px solid ${action.color}30`,
                  background: `${action.color}08`,
                  color: action.color,
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  flex: '1 1 auto',
                  minWidth: '150px',
                  transition: 'all 0.3s',
                }}
                onClick={() => {
                  if (action.label === 'Veille économique') {
                    setCurrentView('veille');
                  } else if (action.label === 'Scénarios IA') {
                    setCurrentView('intelligence');
                  } else if (action.label === 'Nouvelle évaluation') {
                    setCurrentView('evaluate');
                  } else if (action.label === 'Budget Digital' || action.label === 'Suivi budget' || action.label === 'Nouveau projet') {
                    setCurrentView('budget');
                  }
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 8px 25px ${action.color}20`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: `${action.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <ActionIcon size={14} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 500, fontSize: '12px' }}>{action.label}</div>
                  <div style={{ fontSize: '9px', opacity: 0.7 }}>{action.desc || ''}</div>
                </div>
                <ChevronRight size={14} style={{ marginLeft: 'auto' }} />
              </button>
            );
          })}
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}>
          {stats.map((s, i) => {
            const StatIcon = s.icon || BarChart3;
            return (
              <div
                key={i}
                style={{
                  background: palette.inkElevated,
                  border: `1px solid ${palette.hairline}`,
                  borderRadius: "10px",
                  padding: "1.25rem",
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = s.color;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = palette.hairline;
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '-30px',
                  right: '-30px',
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: `${s.color}05`,
                  pointerEvents: 'none',
                }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: `${s.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <StatIcon size={16} color={s.color} />
                  </div>
                  <span style={{
                    fontSize: '8px',
                    padding: '2px 8px',
                    borderRadius: '10px',
                    background: `${s.color}15`,
                    color: s.color,
                  }}>
                    {s.subtitle || 'Actuel'}
                  </span>
                </div>
                <div style={{ marginTop: '12px' }}>
                  <div style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: palette.paper,
                  }}>
                    {s.value}
                  </div>
                  <div style={{
                    fontSize: "12px",
                    color: palette.muted,
                    marginTop: "2px",
                  }}>
                    {s.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Veille Économique (Investisseur uniquement) */}
        {(profileKey === 'investisseur' || profileKey === 'entreprise') && (
          <div style={{
            marginBottom: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, rgba(45, 212, 191, 0.05), rgba(124, 58, 237, 0.05))',
            borderRadius: '12px',
            border: `1px solid ${palette.hairline}`,
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: `${palette.teal}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Newspaper size={18} color={palette.teal} />
                </div>
                <div>
                  <div style={{ color: palette.paper, fontSize: '15px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Veille Économique
                    <span style={{
                      fontSize: '9px',
                      padding: '1px 8px',
                      borderRadius: '10px',
                      background: `${palette.positive}20`,
                      color: palette.positive,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}>
                      <Zap size={10} /> En direct
                    </span>
                  </div>
                  <div style={{ color: palette.muted, fontSize: '11px' }}>
                    Dernières actualités et analyses IA
                  </div>
                </div>
              </div>
              <button
                onClick={() => setCurrentView('veille')}
                style={{
                  padding: '8px 20px',
                  borderRadius: '8px',
                  border: `1px solid ${palette.teal}`,
                  background: 'transparent',
                  color: palette.teal,
                  cursor: 'pointer',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${palette.teal}15`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                Voir tout <ArrowRight size={14} />
              </button>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.75rem',
            }}>
              <div style={{
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.positive;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>🌾</span>
                  <div>
                    <span style={{ color: palette.paper, fontSize: '13px', fontWeight: 500 }}>Exportations +15%</span>
                    <div style={{ color: palette.muted, fontSize: '10px', marginTop: '2px' }}>
                      Agroalimentaire • 2h
                    </div>
                  </div>
                </div>
                <div style={{
                  marginTop: '6px',
                  fontSize: '10px',
                  color: palette.positive,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <TrendingUp size={12} /> Impact positif
                </div>
              </div>

              <div style={{
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.teal;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>☀️</span>
                  <div>
                    <span style={{ color: palette.paper, fontSize: '13px', fontWeight: 500 }}>Parc solaire 50 MW</span>
                    <div style={{ color: palette.muted, fontSize: '10px', marginTop: '2px' }}>
                      Énergie • Sfax • 5h
                    </div>
                  </div>
                </div>
                <div style={{
                  marginTop: '6px',
                  fontSize: '10px',
                  color: palette.teal,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <Lightbulb size={12} /> Opportunité d'investissement
                </div>
              </div>

              <div style={{
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.positive;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>💻</span>
                  <div>
                    <span style={{ color: palette.paper, fontSize: '13px', fontWeight: 500 }}>Centre R&D Bosch</span>
                    <div style={{ color: palette.muted, fontSize: '10px', marginTop: '2px' }}>
                      TIC • Tunis • 12h
                    </div>
                  </div>
                </div>
                <div style={{
                  marginTop: '6px',
                  fontSize: '10px',
                  color: palette.positive,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <Star size={12} /> 200 emplois créés
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section Budget Digital (Client uniquement) */}
        {profileKey === 'client' && (
          <div style={{
            marginBottom: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.05), rgba(45, 212, 191, 0.05))',
            borderRadius: '12px',
            border: `1px solid ${palette.hairline}`,
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: `${palette.purple}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Calculator size={18} color={palette.purple} />
                </div>
                <div>
                  <div style={{ color: palette.paper, fontSize: '15px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Budget Digital
                    <span style={{
                      fontSize: '9px',
                      padding: '1px 8px',
                      borderRadius: '10px',
                      background: `${palette.purple}20`,
                      color: palette.purple,
                    }}>
                      Nouveau
                    </span>
                  </div>
                  <div style={{ color: palette.muted, fontSize: '11px' }}>
                    Estimez le coût de votre projet digital
                  </div>
                </div>
              </div>
              <button
                onClick={() => setCurrentView('budget')}
                style={{
                  padding: '8px 20px',
                  borderRadius: '8px',
                  border: `1px solid ${palette.purple}`,
                  background: 'transparent',
                  color: palette.purple,
                  cursor: 'pointer',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${palette.purple}15`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                Estimer mon projet <ArrowRight size={14} />
              </button>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '0.75rem',
            }}>
              <div style={{
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.purple;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>📱</span>
                  <div>
                    <span style={{ color: palette.paper, fontSize: '13px', fontWeight: 500 }}>Application Mobile</span>
                    <div style={{ color: palette.muted, fontSize: '10px', marginTop: '2px' }}>
                      Budget estimé: 15 000 - 25 000 TND
                    </div>
                  </div>
                </div>
              </div>

              <div style={{
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.teal;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>🌐</span>
                  <div>
                    <span style={{ color: palette.paper, fontSize: '13px', fontWeight: 500 }}>Site E-commerce</span>
                    <div style={{ color: palette.muted, fontSize: '10px', marginTop: '2px' }}>
                      Budget estimé: 8 000 - 15 000 TND
                    </div>
                  </div>
                </div>
              </div>

              <div style={{
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${palette.hairline}`,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.positive;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>🏢</span>
                  <div>
                    <span style={{ color: palette.paper, fontSize: '13px', fontWeight: 500 }}>Système de Gestion</span>
                    <div style={{ color: palette.muted, fontSize: '10px', marginTop: '2px' }}>
                      Budget estimé: 18 000 - 30 000 TND
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Boutons principaux */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {profileKey === 'investisseur' && (
            <>
              <button
                onClick={() => setCurrentView('evaluate')}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  background: `linear-gradient(135deg, ${profile.color}, ${profile.color}dd)`,
                  color: profile.colorText,
                  border: "none",
                  borderRadius: "12px",
                  padding: "18px 24px",
                  fontSize: "15px",
                  fontWeight: 600,
                  fontFamily: "'Space Grotesk', sans-serif",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 10px 40px ${profile.color}30`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Rocket size={20} />
                Évaluer un nouveau projet
                <ArrowRight size={16} />
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-10%',
                  width: '150px',
                  height: '150px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.05)',
                  pointerEvents: 'none',
                }} />
              </button>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '1rem',
              }}>
                <button
                  onClick={() => setCurrentView('veille')}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: `linear-gradient(135deg, #7c3aed, #6d28d9)`,
                    color: 'white',
                    border: "none",
                    borderRadius: "10px",
                    padding: "14px 16px",
                    fontSize: "12px",
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(124, 58, 237, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Newspaper size={16} />
                  Veille Éco.
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={() => setCurrentView('intelligence')}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: `linear-gradient(135deg, #4f46e5, #4338ca)`,
                    color: 'white',
                    border: "none",
                    borderRadius: "10px",
                    padding: "14px 16px",
                    fontSize: "12px",
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(79, 70, 229, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Brain size={16} />
                  IA Intel.
                  <Sparkles size={12} />
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={() => setCurrentView('budget')}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: `linear-gradient(135deg, #f59e0b, #d97706)`,
                    color: 'white',
                    border: "none",
                    borderRadius: "10px",
                    padding: "14px 16px",
                    fontSize: "12px",
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(245, 158, 11, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Calculator size={16} />
                  Budget IA
                  <Sparkles size={12} />
                  <ArrowRight size={14} />
                </button>
              </div>
            </>
          )}

          {profileKey === 'entreprise' && (
            <button
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                background: `linear-gradient(135deg, ${profile.color}, ${profile.color}dd)`,
                color: profile.colorText,
                border: "none",
                borderRadius: "12px",
                padding: "18px 24px",
                fontSize: "15px",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', sans-serif",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 10px 40px ${profile.color}30`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Building2 size={20} />
              Accéder au tableau de bord complet
              <ArrowRight size={16} />
            </button>
          )}

          {profileKey === 'client' && (
            <>
              <button
                onClick={() => setCurrentView('budget')}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  background: `linear-gradient(135deg, ${profile.color}, ${profile.color}dd)`,
                  color: profile.colorText,
                  border: "none",
                  borderRadius: "12px",
                  padding: "18px 24px",
                  fontSize: "15px",
                  fontWeight: 600,
                  fontFamily: "'Space Grotesk', sans-serif",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 10px 40px ${profile.color}30`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Calculator size={20} />
                Estimer mon projet digital
                <ArrowRight size={16} />
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-10%',
                  width: '150px',
                  height: '150px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.05)',
                  pointerEvents: 'none',
                }} />
              </button>

              <button
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  background: `linear-gradient(135deg, #7c3aed, #6d28d9)`,
                  color: 'white',
                  border: "none",
                  borderRadius: "10px",
                  padding: "14px 20px",
                  fontSize: "13px",
                  fontWeight: 600,
                  fontFamily: "'Space Grotesk', sans-serif",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(124, 58, 237, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <HelpCircle size={18} />
                Contacter le support
                <ArrowRight size={14} />
              </button>
            </>
          )}
        </div>

        {/* Insights IA */}
        <div style={{
          marginTop: '2rem',
          padding: '1.25rem',
          background: `rgba(45, 212, 191, 0.03)`,
          borderRadius: '10px',
          border: `1px solid ${palette.hairline}`,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '0.75rem',
          }}>
            <Brain size={16} color={palette.teal} />
            <span style={{ color: palette.paper, fontSize: '13px', fontWeight: 600 }}>
              Insights IA du jour
            </span>
            <span style={{
              marginLeft: 'auto',
              fontSize: '9px',
              color: palette.muted,
            }}>
              Mis à jour {insightsList[0]?.time || 'à l\'instant'}
            </span>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0.75rem',
          }}>
            {insightsList.map((insight) => (
              <div
                key={insight.id}
                style={{
                  display: 'flex',
                  alignItems: 'start',
                  gap: '10px',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${palette.hairline}`,
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = insight.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = palette.hairline;
                }}
              >
                <span style={{ fontSize: '20px' }}>{insight.icon}</span>
                <div>
                  <div style={{ color: palette.paper, fontSize: '12px', fontWeight: 500 }}>
                    {insight.title}
                  </div>
                  <div style={{ color: palette.muted, fontSize: '11px', marginTop: '2px' }}>
                    {insight.description}
                  </div>
                  <div style={{
                    marginTop: '4px',
                    fontSize: '9px',
                    color: insight.color,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}>
                    <Clock size={10} /> {insight.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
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
          {profileKey !== 'client' && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Newspaper size={12} /> Veille active
            </span>
          )}
          {profileKey === 'client' && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calculator size={12} /> Budget IA actif
            </span>
          )}
          <span>📊 Données: INS • BCT • FIPA • Banque Mondiale</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
            <HelpCircle size={12} /> Aide
          </span>
        </div>
      </div>

      {/* Bouton de retour en haut */}
      {!isHeaderVisible && (
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 50,
            padding: '10px 14px',
            borderRadius: '50%',
            background: palette.teal,
            color: palette.ink,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(45, 212, 191, 0.3)',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeInUp 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
            e.currentTarget.style.boxShadow = '0 12px 35px rgba(45, 212, 191, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(45, 212, 191, 0.3)';
          }}
        >
          <ArrowRight size={20} style={{ transform: 'rotate(-90deg)' }} />
        </button>
      )}

      {/* Styles CSS */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .spin { animation: spin 0.8s linear infinite; }

        /* Scrollbar personnalisée pour le chat */
        .chat-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .chat-scroll::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.02);
          border-radius: 4px;
        }
        .chat-scroll::-webkit-scrollbar-thumb {
          background: rgba(45, 212, 191, 0.3);
          border-radius: 4px;
        }
        .chat-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(45, 212, 191, 0.5);
        }

        @media (max-width: 768px) {
          .mobile-hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}