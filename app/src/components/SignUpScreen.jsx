// app/src/components/SignUpScreen.jsx
import { useState } from "react";
import { ArrowLeft, Mail, Lock, User, Building2, Briefcase, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { palette } from "../config/theme";
import { signUp } from "../config/auth";

export default function SignUpScreen({ onBack, onSignUpSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [clientType, setClientType] = useState("client");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (fullName.length < 2) {
      setError("Le nom complet doit contenir au moins 2 caractères.");
      setLoading(false);
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError("Veuillez entrer un email valide.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      setLoading(false);
      return;
    }

    const result = await signUp(email, password, fullName, clientType);
    
    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
    
    setTimeout(() => {
      if (onSignUpSuccess) onSignUpSuccess();
    }, 2000);
  }

  const getTypeColor = (type) => {
    if (type === 'entreprise') return '#22C55E';
    if (type === 'investisseur') return '#F6C100';
    return '#9C27B0';
  };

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
        <ArrowLeft size={13} /> Retour
      </button>

      <div style={{ marginBottom: "1.75rem", textAlign: "center" }}>
        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "24px" }}>
          <span style={{ color: "#9C27B0" }}>SDE</span>
          <span style={{ color: "#F6C100", fontWeight: 300, fontSize: "12px", marginLeft: "8px" }}>
            STRATEGIC DECISION ENGINE
          </span>
        </div>
        <p style={{ color: palette.muted, fontSize: "14px", marginTop: "8px" }}>
          Créez votre compte pour accéder à la plateforme
        </p>
      </div>

      {success ? (
        <div style={{
          width: "100%",
          maxWidth: "360px",
          background: palette.inkElevated,
          border: `1px solid ${palette.positive}30`,
          borderRadius: "12px",
          padding: "2rem",
          textAlign: "center",
        }}>
          <div style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            background: `${palette.positive}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1rem",
          }}>
            <CheckCircle size={32} color={palette.positive} />
          </div>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", marginBottom: "0.5rem" }}>
            Compte créé avec succès !
          </h3>
          <p style={{ color: palette.muted, fontSize: "13px" }}>
            Vous allez être redirigé vers la page de connexion.
          </p>
        </div>
      ) : (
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
            Nom complet *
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
            onFocus={(e) => e.currentTarget.style.borderColor = palette.teal}
            onBlur={(e) => e.currentTarget.style.borderColor = palette.hairline}
          >
            <User size={15} color={palette.muted} />
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Jean Dupont"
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
            Email *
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
            onFocus={(e) => e.currentTarget.style.borderColor = palette.teal}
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
            Mot de passe (min. 6 caractères) *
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
            onFocus={(e) => e.currentTarget.style.borderColor = palette.teal}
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

          <label style={{ fontSize: "12px", color: palette.muted, display: "block", marginBottom: "6px" }}>
            Type de profil *
          </label>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "8px",
              marginBottom: "1.1rem",
            }}
          >
            {[
              { value: 'client', label: 'Client', icon: User },
              { value: 'entreprise', label: 'Entreprise', icon: Building2 },
              { value: 'investisseur', label: 'Investisseur', icon: Briefcase },
            ].map((type) => {
              const Icon = type.icon;
              const isSelected = clientType === type.value;
              const color = getTypeColor(type.value);
              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setClientType(type.value)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "4px",
                    padding: "10px 8px",
                    borderRadius: "8px",
                    border: `2px solid ${isSelected ? color : palette.hairline}`,
                    background: isSelected ? `${color}15` : "transparent",
                    color: isSelected ? color : palette.muted,
                    cursor: "pointer",
                    fontSize: "10px",
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    transition: "all 0.3s",
                  }}
                >
                  <Icon size={18} />
                  {type.label}
                </button>
              );
            })}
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
              background: "linear-gradient(135deg, #6A1B9A, #9C27B0)",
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
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(106, 27, 154, 0.3)";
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
                Création en cours...
              </>
            ) : (
              "Créer mon compte"
            )}
          </button>

          <p style={{ 
            textAlign: "center", 
            marginTop: "1.5rem", 
            fontSize: "13px", 
            color: palette.muted 
          }}>
            Déjà un compte ?{" "}
            <button
              type="button"
              onClick={onBack}
              style={{
                background: "transparent",
                border: "none",
                color: palette.teal,
                cursor: "pointer",
                fontSize: "13px",
                textDecoration: "underline",
                transition: "opacity 0.3s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
            >
              Se connecter
            </button>
          </p>
        </form>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}