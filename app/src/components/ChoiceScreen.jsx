// app/src/components/ChoiceScreen.jsx
import { useState, useEffect } from "react";
import { 
  ArrowRight, 
  Zap, 
  Sparkles, 
  Building2, 
  Users, 
  Target, 
  Settings, 
  Plus, 
  ArrowLeft,
  Database,
  RefreshCw,
  AlertCircle,
  UserPlus,
  LogIn
} from "lucide-react";
import { palette } from "../config/theme";
import profileService from "../services/profileService";
import CreateProfileWidget from "./Profile/CreateProfileWidget";

export default function ChoiceScreen({ onSelect, onBackToLanding }) {
  const [allProfiles, setAllProfiles] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateProfile, setShowCreateProfile] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    setLoading(true);
    setError(null);
    try {
      const profiles = await profileService.getProfilesForChoiceScreen();
      setAllProfiles(profiles);
      
      if (Object.keys(profiles).length === 0) {
        setError('Aucun utilisateur trouvé. Créez votre premier compte.');
      }
    } catch (error) {
      console.error('Erreur chargement profils:', error);
      setError('Erreur lors du chargement des profils.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    profileService.clearCache();
    await loadProfiles();
    setRefreshing(false);
  };

  const getIcon = (iconName) => {
    const icons = { Building2, Users, Target, Sparkles };
    return icons[iconName] || Users;
  };

  const handleProfileCreated = () => {
    loadProfiles();
    setShowCreateProfile(false);
  };

  const getTypeColor = (clientType) => {
    if (clientType === 'entreprise') return '#22C55E';
    if (clientType === 'investisseur') return '#F6C100';
    return '#9C27B0';
  };

  const getTypeLabel = (clientType) => {
    if (clientType === 'entreprise') return '🏢 Entreprise';
    if (clientType === 'investisseur') return '💰 Investisseur';
    return '👤 Client';
  };

  const getTypeIcon = (clientType) => {
    if (clientType === 'entreprise') return Building2;
    if (clientType === 'investisseur') return Target;
    return Users;
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      fontFamily: "'IBM Plex Sans', sans-serif",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Effets de fond */}
      <div style={{
        position: "absolute",
        top: "-30%",
        right: "-20%",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(106, 27, 154, 0.08), transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />
      <div style={{
        position: "absolute",
        bottom: "-20%",
        left: "-10%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(246, 193, 0, 0.05), transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      {/* Contenu principal */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        position: "relative",
        zIndex: 1,
      }}>
        {/* En-tête avec boutons */}
        <div style={{
          position: 'absolute',
          top: '1.5rem',
          left: '1.5rem',
          right: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}>
          <button
            onClick={onBackToLanding}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '8px',
              border: `1px solid ${palette.hairline}`,
              background: 'transparent',
              color: palette.textMuted,
              cursor: 'pointer',
              fontSize: '12px',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = palette.teal;
              e.currentTarget.style.color = palette.teal;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.color = palette.textMuted;
            }}
          >
            <ArrowLeft size={14} />
            Accueil
          </button>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.textMuted,
                cursor: 'pointer',
                fontSize: '12px',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.teal;
                e.currentTarget.style.color = palette.teal;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.color = palette.textMuted;
              }}
            >
              <RefreshCw size={14} className={refreshing ? 'spin' : ''} />
            </button>

            <button
              onClick={() => onSelect('settings')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'transparent',
                color: palette.textMuted,
                cursor: 'pointer',
                fontSize: '12px',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.purple;
                e.currentTarget.style.color = palette.purple;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.color = palette.textMuted;
              }}
            >
              <Settings size={14} />
              Paramètres
            </button>
          </div>
        </div>

        {/* Logo SDE */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "0.5rem",
          marginTop: "2rem",
        }}>
          <div style={{
            width: "56px",
            height: "56px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #6A1B9A, #F6C100)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            fontWeight: 700,
            color: "white",
            fontFamily: "'Space Grotesk', sans-serif",
            boxShadow: "0 8px 32px rgba(106, 27, 154, 0.3)",
          }}>
            S
          </div>
          <div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "28px",
              letterSpacing: "-0.5px",
            }}>
              <span style={{ color: "#9C27B0" }}>SDE</span>
              <span style={{ 
                color: "#F6C100", 
                fontWeight: 300, 
                fontSize: "14px",
                marginLeft: "8px",
                letterSpacing: "0.08em",
              }}>
                STRATEGIC DECISION ENGINE
              </span>
            </div>
            <p style={{
              fontSize: "13px",
              color: palette.muted,
              marginTop: "2px",
              letterSpacing: "0.02em",
            }}>
              L'intelligence stratégique pour la Tunisie
            </p>
          </div>
        </div>

        {/* Actions principales */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '1.5rem',
          marginTop: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <button
            onClick={() => {
              setShowCreateProfile(true);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 24px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg, #6A1B9A, #9C27B0)',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
              transition: 'all 0.3s',
              boxShadow: '0 4px 20px rgba(106, 27, 154, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(106, 27, 154, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(106, 27, 154, 0.3)';
            }}
          >
            <UserPlus size={18} />
            Créer un compte
          </button>

          <button
            onClick={() => onSelect('login')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 24px',
              borderRadius: '10px',
              border: `1px solid ${palette.hairline}`,
              background: 'transparent',
              color: palette.textMuted,
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 500,
              fontFamily: "'Space Grotesk', sans-serif",
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = palette.teal;
              e.currentTarget.style.color = palette.teal;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.color = palette.textMuted;
            }}
          >
            <LogIn size={18} />
            Se connecter
          </button>
        </div>

        <p style={{
          fontSize: "14px",
          color: palette.muted,
          marginBottom: "1.5rem",
          textAlign: "center",
        }}>
          {Object.keys(allProfiles).length > 0 
            ? `Choisissez un profil existant ou créez un nouveau compte`
            : 'Commencez par créer votre premier compte'
          }
        </p>

        {/* Info DB */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '4px 14px',
          borderRadius: '20px',
          background: `${palette.teal}10`,
          border: `1px solid ${palette.teal}20`,
          marginBottom: '1.5rem',
          fontSize: '11px',
          color: palette.textMuted,
        }}>
          <Database size={14} color={palette.teal} />
          {loading ? (
            'Chargement...'
          ) : (
            `${Object.keys(allProfiles).length} utilisateur${Object.keys(allProfiles).length > 1 ? 's' : ''}`
          )}
        </div>

        {/* Erreur */}
        {error && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            borderRadius: '10px',
            background: `${palette.negative}15`,
            border: `1px solid ${palette.negative}30`,
            color: palette.negative,
            marginBottom: '1.5rem',
            fontSize: '13px',
          }}>
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Grille des profils */}
        {loading ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '3rem',
          }}>
            <div style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: `2.5px solid ${palette.hairline}`,
              borderTopColor: palette.teal,
              animation: 'spin 0.75s linear infinite',
            }} />
          </div>
        ) : Object.keys(allProfiles).length > 0 ? (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1rem",
            width: "100%",
            maxWidth: "860px",
          }}>
            {Object.entries(allProfiles).map(([key, profile]) => {
              const Icon = getIcon(profile.icon);
              const accentColor = getTypeColor(profile.client_type);
              const TypeIcon = getTypeIcon(profile.client_type);
              
              return (
                <button
                  key={key}
                  onClick={() => onSelect(profile.client_type || 'client')}
                  style={{
                    background: "rgba(20, 20, 28, 0.8)",
                    border: `1px solid ${accentColor}40`,
                    borderRadius: "14px",
                    padding: "1.25rem 1.25rem",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                    position: "relative",
                    overflow: "hidden",
                    width: '100%',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.borderColor = accentColor;
                    e.currentTarget.style.boxShadow = `0 16px 48px ${accentColor}15`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = `${accentColor}40`;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{
                    position: "absolute",
                    top: "-50%",
                    right: "-30%",
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${accentColor}08, transparent 70%)`,
                    pointerEvents: "none",
                  }} />

                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    width: "100%",
                    position: "relative",
                    zIndex: 1,
                  }}>
                    <div style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "10px",
                      background: `${accentColor}20`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <TypeIcon size={20} color={accentColor} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "16px",
                        fontWeight: 600,
                        color: palette.paper,
                        margin: 0,
                      }}>
                        {profile.full_name || profile.label}
                      </p>
                      <p style={{
                        fontSize: "11px",
                        color: accentColor,
                        margin: "2px 0 0 0",
                        fontWeight: 500,
                      }}>
                        {getTypeLabel(profile.client_type)}
                      </p>
                    </div>
                    <span style={{
                      fontSize: '9px',
                      padding: '2px 10px',
                      borderRadius: '12px',
                      background: `${palette.teal}15`,
                      color: palette.teal,
                      fontWeight: 500,
                    }}>
                      DB
                    </span>
                  </div>

                  {profile.email && (
                    <p style={{
                      fontSize: "11px",
                      color: palette.textFaint,
                      margin: "0",
                      position: "relative",
                      zIndex: 1,
                    }}>
                      {profile.email}
                    </p>
                  )}

                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "12px",
                    color: accentColor,
                    marginTop: "2px",
                    fontWeight: 500,
                    position: "relative",
                    zIndex: 1,
                  }}>
                    Continuer <ArrowRight size={13} />
                  </div>
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Footer */}
        <div style={{
          marginTop: "2.5rem",
          fontSize: "11px",
          color: palette.muted,
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          gap: "1.5rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Zap size={11} color="#F6C100" /> 
            <span style={{ color: "#9C27B0" }}>SDE</span> v2.0
          </span>
          <span>•</span>
          <span style={{ color: palette.muted }}>Propulsé par IA</span>
          <span>•</span>
          <span style={{ 
            color: palette.muted, 
            cursor: "pointer",
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
          onClick={() => {
            alert(`${Object.keys(allProfiles).length} utilisateur${Object.keys(allProfiles).length > 1 ? 's' : ''} dans la base de données`);
          }}>
            <Database size={11} />
            {Object.keys(allProfiles).length} utilisateur{Object.keys(allProfiles).length > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {showCreateProfile && (
        <CreateProfileWidget
          onProfileCreated={handleProfileCreated}
          onCancel={() => setShowCreateProfile(false)}
        />
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 0.8s linear infinite;
        }
      `}</style>
    </div>
  );
}