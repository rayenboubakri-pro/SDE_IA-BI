// app/src/App.jsx
import React, { useState, useEffect } from 'react';
import LandingPage from './components/Landing/LandingPage';
import ChoiceScreen from './components/ChoiceScreen';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignUpScreen';
import InvestorDashboard from './components/investisseur/InvestorDashboard';
import EntrepriseDashboard from './components/entreprise/EntrepriseDashboard';
import PlatformSettings from './components/Settings/PlatformSettings';
import BudgetHome from './components/BudgetDigital/BudgetHome';
import BudgetDashboard from './components/BudgetDigital/BudgetDashboard';
import { supabase } from './config/supabaseClient';
import { getProfile, getCurrentUser } from './config/auth';

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ============================================================
  // FONCTION DE REDIRECTION CENTRALISÉE
  // ============================================================
  const getRedirectScreen = (profile) => {
    if (!profile) return 'budget_home';
    
    const clientType = (profile.client_type || profile.role || 'client').toLowerCase();
    
    console.log('🔍 Redirection - client_type:', clientType);
    
    switch (clientType) {
      case 'investisseur':
      case 'investor':
        return 'investor_dashboard';
      case 'entreprise':
      case 'company':
        return 'entreprise_dashboard';
      case 'client':
      case 'customer':
      default:
        return 'budget_home';
    }
  };

  // ============================================================
  // VÉRIFICATION DE SESSION
  // ============================================================
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { user: currentUser, error } = await getCurrentUser();
        
        if (error) {
          console.warn('Erreur session:', error);
          setCurrentScreen('landing');
          setLoading(false);
          return;
        }

        if (currentUser) {
          const { profile, error: profileError } = await getProfile(currentUser.id);
          
          if (profileError || !profile) {
            // Profil non trouvé, on crée un profil par défaut
            const defaultProfile = {
              id: currentUser.id,
              email: currentUser.email,
              full_name: currentUser.user_metadata?.full_name || 'Utilisateur',
              client_type: 'client',
              role: 'Client'
            };
            setUser(defaultProfile);
            setCurrentScreen('budget_home');
            localStorage.setItem('sde_selected_profile', 'client');
          } else {
            setUser(profile);
            
            // ✅ Utiliser la fonction centralisée de redirection
            const redirectScreen = getRedirectScreen(profile);
            setCurrentScreen(redirectScreen);
            
            // Sauvegarder le type de profil
            const clientType = (profile.client_type || 'client').toLowerCase();
            localStorage.setItem('sde_selected_profile', clientType);
          }
        } else {
          setCurrentScreen('landing');
        }
      } catch (error) {
        console.error('Erreur vérification session:', error);
        setCurrentScreen('landing');
      } finally {
        setLoading(false);
      }
    };

    checkSession();

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        setUser(null);
        setSelectedProfile(null);
        setCurrentScreen('landing');
        localStorage.removeItem('sde_selected_profile');
        localStorage.removeItem('sde_user');
      } else if (event === 'SIGNED_IN' && session?.user) {
        getProfile(session.user.id).then(({ profile }) => {
          if (profile) {
            setUser(profile);
            // ✅ Utiliser la fonction centralisée de redirection
            const redirectScreen = getRedirectScreen(profile);
            setCurrentScreen(redirectScreen);
          }
        });
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // ============================================================
  // GESTIONNAIRES
  // ============================================================
  const handleGetStarted = () => {
    setCurrentScreen('choice');
  };

  const handleBackToLanding = () => {
    setCurrentScreen('landing');
  };

  const handleSelectProfile = (profileKey) => {
    if (profileKey === 'settings') {
      setCurrentScreen('settings');
      return;
    }
    setSelectedProfile(profileKey);
    setCurrentScreen('login');
  };

  const handleLoginSuccess = (userData) => {
    console.log('✅ Login success - userData:', userData);
    
    setUser(userData);
    localStorage.setItem('sde_user', JSON.stringify(userData));
    
    // ✅ Utiliser la fonction centralisée de redirection
    const redirectScreen = getRedirectScreen(userData);
    
    console.log('🔍 Redirection vers:', redirectScreen);
    
    setCurrentScreen(redirectScreen);
    
    // Sauvegarder le type de profil
    const clientType = (userData.client_type || 'client').toLowerCase();
    localStorage.setItem('sde_selected_profile', clientType);
  };

  const handleLogout = () => {
    supabase.auth.signOut();
    setUser(null);
    setSelectedProfile(null);
    setCurrentScreen('landing');
    localStorage.removeItem('sde_selected_profile');
    localStorage.removeItem('sde_user');
  };

  const handleNavigateToSettings = () => {
    setCurrentScreen('settings');
  };

  const handleNavigateToHome = () => {
    // Retourner à l'écran d'accueil selon le type d'utilisateur
    if (user) {
      const redirectScreen = getRedirectScreen(user);
      setCurrentScreen(redirectScreen);
    } else {
      setCurrentScreen('choice');
    }
  };

  const handleBudgetStart = () => {
    setCurrentScreen('budget_dashboard');
  };

  const handleBudgetBack = () => {
    setCurrentScreen('budget_home');
  };

  const handleSettingsBack = () => {
    if (user) {
      // Retourner à l'écran correspondant au type d'utilisateur
      const redirectScreen = getRedirectScreen(user);
      setCurrentScreen(redirectScreen);
    } else {
      setCurrentScreen('choice');
    }
  };

  // ============================================================
  // LOADING
  // ============================================================
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#000',
        color: '#fff',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.1)',
            borderTopColor: '#F6C100',
            animation: 'spin 0.8s linear infinite',
            margin: '0 auto 1rem',
          }} />
          <p style={{ color: 'rgba(255,255,255,0.56)' }}>Chargement...</p>
        </div>
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // ============================================================
  // ROUTING
  // ============================================================
  switch (currentScreen) {
    case 'landing':
      return <LandingPage onGetStarted={handleGetStarted} />;
    
    case 'choice':
      return (
        <ChoiceScreen 
          onSelect={handleSelectProfile} 
          onBackToLanding={handleBackToLanding}
        />
      );
    
    case 'login':
      return (
        <LoginScreen
          profileKey={selectedProfile}
          onBack={() => setCurrentScreen('choice')}
          onLoginSuccess={handleLoginSuccess}
          onSignUp={() => setCurrentScreen('signup')}
        />
      );
    
    case 'signup':
      return (
        <SignUpScreen
          onBack={() => setCurrentScreen('choice')}
          onSignUpSuccess={() => setCurrentScreen('login')}
        />
      );
    
    case 'settings':
      return (
        <PlatformSettings 
          onBack={handleSettingsBack}
        />
      );
    
    // ============================================================
    // DASHBOARD INVESTISSEUR
    // ============================================================
    case 'investor_dashboard':
      return (
        <InvestorDashboard
          profileKey="investisseur"
          userProfile={user}
          onLogout={handleLogout}
          onNavigateToSettings={handleNavigateToSettings}
          onNavigateToHome={handleNavigateToHome}
        />
      );
    
    // ============================================================
    // DASHBOARD ENTREPRISE
    // ============================================================
    case 'entreprise_dashboard':
      return (
        <EntrepriseDashboard
          profileKey="entreprise"
          userProfile={user}
          onLogout={handleLogout}
          onBack={() => setCurrentScreen('choice')}
        />
      );
    
    // ============================================================
    // BUDGET (CLIENT)
    // ============================================================
    case 'budget_home':
      return (
        <BudgetHome 
          onStart={handleBudgetStart}
          user={user}
          onLogout={handleLogout}
          onNavigateToSettings={handleNavigateToSettings}
          onNavigateToHome={() => setCurrentScreen('budget_home')}
        />
      );

    case 'budget_dashboard':
      return (
        <BudgetDashboard 
          onBack={handleBudgetBack}
          user={user}
          onLogout={handleLogout}
          onNavigateToSettings={handleNavigateToSettings}
        />
      );
    
    // ============================================================
    // REDIRECTION PAR DÉFAUT
    // ============================================================
    default:
      return <LandingPage onGetStarted={handleGetStarted} />;
  }
}

export default App;