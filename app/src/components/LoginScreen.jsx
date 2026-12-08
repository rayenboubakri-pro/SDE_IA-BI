// app/src/components/LoginScreen.jsx
import { useState } from "react";
import { ArrowLeft, Lock, Mail, AlertCircle, Loader2 } from "lucide-react";
import { palette } from "../config/theme";
import { signIn, getProfile } from "../config/auth";

export default function LoginScreen({ profileKey, onBack, onLoginSuccess, onSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getLoginColor = () => {
    if (profileKey === 'client') return '#9C27B0';
    if (profileKey === 'investisseur') return '#F6C100';
    if (profileKey === 'entreprise') return '#22C55E';
    return '#6A1B9A';
  };

  const getLoginLabel = () => {
    if (profileKey === 'client') return 'Client';
    if (profileKey === 'investisseur') return 'Investisseur';
    if (profileKey === 'entreprise') return 'Entreprise';
    return 'SDE';
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (!email.trim()) {
      setError("Veuillez entrer votre email.");
      setLoading(false);
      return;
    }
    if (!password.trim()) {
      setError("Veuillez entrer votre mot de passe.");
      setLoading(false);
      return;
    }

    // 1. Connexion
    const { user, error: signInError } = await signIn(email, password);
    if (signInError || !user) {
      setError(signInError || "Email ou mot de passe incorrect.");
      setLoading(false);
      return;
    }

    // 2. Récupérer le profil
    const { profile: userProfile, error: profileError } = await getProfile(user.id);
    
    if (profileError || !userProfile) {
      console.error('Erreur profil:', profileError);
      // Profil par défaut
      const defaultProfile = {
        id: user.id,
        email: user.email,
        full_name: user.user_metadata?.full_name || 'Utilisateur',
        client_type: 'client',
        role: 'Client'
      };
      
      setLoading(false);
      onLoginSuccess({
        ...defaultProfile,
        client_type: 'client',
        target_profile: 'budget_home',
      });
      return;
    }

    // 3. Déterminer le type d'utilisateur
    const userType = userProfile?.client_type || userProfile?.role?.toLowerCase() || 'client';
    
    console.log('🔍 Login - userType détecté:', userType);
    console.log('🔍 Login - userProfile:', userProfile);
    
    // ✅ Définir target_profile selon le type
    let targetProfile;
    
    if (userType === 'investisseur') {
      targetProfile = 'investor_dashboard';
    } else if (userType === 'entreprise') {
      targetProfile = 'entreprise_dashboard';
    } else {
      targetProfile = 'budget_home';  // Pour les clients
    }
    
    console.log('🔍 Login - targetProfile défini:', targetProfile);
    
    setLoading(false);
    onLoginSuccess({
      ...userProfile,
      client_type: userType,
      target_profile: targetProfile,
    });
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: palette.ink,
        color: palette.paper,
        fontFamily: "'IBM Plex Sans', sans-serif",
        padding: "2rem",
        position: "relative",
      }}
    >
      <button
        onClick={onBack}
        style={{
          position: "absolute",
          top: "1.25rem",
          left: "1.25rem",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          background: "transparent",
          border: "none",
          color: palette.muted,
          fontSize: "12px",
          cursor: "pointer",
          transition: "color 0.3s",
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = palette.paper}
        onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}
      >
        <ArrowLeft size={13} /> Changer de profil
      </button>

      <div style={{ marginBottom: "1.75rem", textAlign: "center" }}>
        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "24px" }}>
          <span style={{ color: "#9C27B0" }}>SDE</span>
          <span style={{ color: "#F6C100", fontWeight: 300, fontSize: "12px", marginLeft: "8px" }}>
            STRATEGIC DECISION ENGINE
          </span>
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "10px",
            background: getLoginColor(),
            color: "white",
            borderRadius: "8px",
            padding: "4px 16px",
            fontSize: "12px",
            fontWeight: 500,
          }}
        >
          Connexion — {getLoginLabel()}
        </div>
        <p style={{ color: palette.muted, fontSize: "13px", marginTop: "8px" }}>
          Connectez-vous pour accéder à votre espace
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: "360px",
          background: palette.inkElevated,
          border: `1px solid ${palette.hairline}`,
          borderRadius: "12px",
          padding: "2rem",
        }}
      >
        <label style={{ fontSize: "12px", color: palette.muted, display: "block", marginBottom: "6px" }}>
          Email
        </label>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: palette.ink,
            border: `1px solid ${palette.hairline}`,
            borderRadius: "8px",
            padding: "10px 12px",
            marginBottom: "1.1rem",
            transition: "all 0.3s",
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = getLoginColor()}
          onBlur={(e) => e.currentTarget.style.borderColor = palette.hairline}
        >
          <Mail size={15} color={palette.muted} />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nom@email.com"
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: palette.paper,
              fontSize: "14px",
              width: "100%",
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          />
        </div>

        <label style={{ fontSize: "12px", color: palette.muted, display: "block", marginBottom: "6px" }}>
          Mot de passe
        </label>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: palette.ink,
            border: `1px solid ${palette.hairline}`,
            borderRadius: "8px",
            padding: "10px 12px",
            marginBottom: "0.75rem",
            transition: "all 0.3s",
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = getLoginColor()}
          onBlur={(e) => e.currentTarget.style.borderColor = palette.hairline}
        >
          <Lock size={15} color={palette.muted} />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: palette.paper,
              fontSize: "14px",
              width: "100%",
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          />
        </div>

        {error && (
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 12px",
            borderRadius: "8px",
            background: `${palette.negative}15`,
            border: `1px solid ${palette.negative}30`,
            color: palette.negative,
            fontSize: "12px",
            marginBottom: "0.75rem",
          }}>
            <AlertCircle size={14} />
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            background: getLoginColor(),
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px",
            fontSize: "14px",
            fontWeight: 600,
            fontFamily: "'Space Grotesk', sans-serif",
            cursor: loading ? "default" : "pointer",
            opacity: loading ? 0.7 : 1,
            transition: "all 0.3s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = `0 8px 25px ${getLoginColor()}30`;
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          {loading ? (
            <>
              <Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} />
              Connexion...
            </>
          ) : (
            "Se connecter"
          )}
        </button>

        <p style={{ 
          textAlign: "center", 
          marginTop: "1.5rem", 
          fontSize: "13px", 
          color: palette.muted 
        }}>
          Pas encore de compte ?{" "}
          <button
            type="button"
            onClick={onSignUp}
            style={{
              background: "transparent",
              border: "none",
              color: getLoginColor(),
              cursor: "pointer",
              fontSize: "13px",
              textDecoration: "underline",
              transition: "opacity 0.3s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = "0.8"}
            onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
          >
            S'inscrire
          </button>
        </p>
      </form>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}