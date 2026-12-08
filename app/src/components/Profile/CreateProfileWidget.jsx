// app/src/components/Profile/CreateProfileWidget.jsx
import React, { useState } from 'react';
import {
  X,
  User,
  Building2,
  Sparkles,
  Check,
  AlertCircle,
  ArrowRight,
  Loader2,
  Mail,
  Lock,
  Target,
  Users,
  Eye,
  EyeOff,
  UserPlus
} from 'lucide-react';
import { palette } from '../../config/theme';
import { signUp } from '../../config/auth';

const PROFILE_TYPES = [
  { value: 'client', label: 'Client', icon: Users, color: '#9C27B0', description: 'Accédez à vos projets digitaux' },
  { value: 'entreprise', label: 'Entreprise', icon: Building2, color: '#22C55E', description: 'Pilotez votre stratégie' },
  { value: 'investisseur', label: 'Investisseur', icon: Target, color: '#F6C100', description: 'Identifiez des opportunités' },
];

export default function CreateProfileWidget({ onProfileCreated, onCancel }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    full_name: '',
    password: '',
    client_type: 'client',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (formData.full_name.trim().length < 2) {
      setError('Le nom complet doit contenir au moins 2 caractères.');
      setLoading(false);
      return;
    }
    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setError('Veuillez entrer un email valide.');
      setLoading(false);
      return;
    }
    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      setLoading(false);
      return;
    }

    try {
      const result = await signUp(
        formData.email.trim(),
        formData.password,
        formData.full_name.trim(),
        formData.client_type
      );
      
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return;
      }

      setSuccess(true);
      setLoading(false);
      
      setTimeout(() => {
        if (onProfileCreated) onProfileCreated();
      }, 1500);
    } catch (err) {
      setError(err.message || 'Erreur lors de la création du compte.');
      setLoading(false);
    }
  };

  const getTypeColor = (type) => {
    const found = PROFILE_TYPES.find(t => t.value === type);
    return found?.color || '#9C27B0';
  };

  const getTypeIcon = (type) => {
    const found = PROFILE_TYPES.find(t => t.value === type);
    return found?.icon || Users;
  };

  const getTypeDescription = (type) => {
    const found = PROFILE_TYPES.find(t => t.value === type);
    return found?.description || '';
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1000,
      background: 'rgba(0,0,0,0.92)',
      backdropFilter: 'blur(16px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      animation: 'fadeIn 0.3s ease',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '520px',
        maxHeight: '90vh',
        overflowY: 'auto',
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: '16px',
        padding: '2rem',
        position: 'relative',
        animation: 'slideUp 0.3s ease',
      }}>
        {/* Bouton fermer */}
        <button
          onClick={onCancel}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            padding: '6px 8px',
            borderRadius: '8px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.textMuted,
            cursor: 'pointer',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = palette.negative;
            e.currentTarget.style.color = palette.negative;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = palette.hairline;
            e.currentTarget.style.color = palette.textMuted;
          }}
        >
          <X size={18} />
        </button>

        {/* En-tête */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${getTypeColor(formData.client_type)}, ${getTypeColor(formData.client_type)}dd)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 4px 20px ${getTypeColor(formData.client_type)}40`,
            }}>
              {React.createElement(getTypeIcon(formData.client_type), { size: 24, color: 'white' })}
            </div>
            <div>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '20px',
                fontWeight: 600,
                color: palette.paper,
                margin: 0,
              }}>
                Créer un compte
              </h2>
              <p style={{
                fontSize: '13px',
                color: palette.muted,
                margin: '4px 0 0 0',
              }}>
                Inscrivez-vous pour accéder à la plateforme
              </p>
            </div>
          </div>

          {/* Progression */}
          <div style={{
            display: 'flex',
            gap: '6px',
            marginTop: '1rem',
          }}>
            {[1, 2].map((s) => (
              <div
                key={s}
                style={{
                  flex: 1,
                  height: '3px',
                  borderRadius: '2px',
                  background: s <= step ? getTypeColor(formData.client_type) : palette.hairline,
                  transition: 'background 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>

        {success ? (
          <div style={{
            textAlign: 'center',
            padding: '2rem 0',
          }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: `${palette.positive}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              border: `2px solid ${palette.positive}`,
            }}>
              <Check size={36} color={palette.positive} />
            </div>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '20px',
              color: palette.paper,
              margin: 0,
            }}>
              Compte créé avec succès !
            </h3>
            <p style={{
              color: palette.muted,
              fontSize: '14px',
              marginTop: '0.5rem',
            }}>
              {formData.full_name} peut maintenant se connecter.
            </p>
            <button
              onClick={onCancel}
              style={{
                marginTop: '1rem',
                padding: '8px 24px',
                borderRadius: '8px',
                border: 'none',
                background: getTypeColor(formData.client_type),
                color: 'white',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Continuer
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div>
                {/* Type de profil */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{
                    fontSize: '12px',
                    color: palette.muted,
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: 500,
                  }}>
                    Type de compte *
                  </label>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '8px',
                  }}>
                    {PROFILE_TYPES.map((type) => {
                      const Icon = type.icon;
                      const isSelected = formData.client_type === type.value;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => handleChange('client_type', type.value)}
                          style={{
                            padding: '12px 8px',
                            borderRadius: '10px',
                            border: `2px solid ${isSelected ? type.color : palette.hairline}`,
                            background: isSelected ? `${type.color}15` : 'transparent',
                            color: isSelected ? type.color : palette.textMuted,
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '4px',
                            transition: 'all 0.3s',
                          }}
                        >
                          <Icon size={20} />
                          <span style={{ 
                            fontSize: '11px', 
                            fontWeight: isSelected ? 600 : 400,
                            color: isSelected ? type.color : palette.textMuted,
                          }}>
                            {type.label}
                          </span>
                          <span style={{
                            fontSize: '8px',
                            color: palette.textFaint,
                            textAlign: 'center',
                          }}>
                            {type.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Nom complet */}
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    fontSize: '12px',
                    color: palette.muted,
                    display: 'block',
                    marginBottom: '6px',
                    fontWeight: 500,
                  }}>
                    Nom complet *
                  </label>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${palette.hairline}`,
                    background: palette.ink,
                    transition: 'all 0.3s',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = getTypeColor(formData.client_type);
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${getTypeColor(formData.client_type)}20`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = palette.hairline;
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                    <User size={16} color={palette.textMuted} />
                    <input
                      type="text"
                      value={formData.full_name}
                      onChange={(e) => handleChange('full_name', e.target.value)}
                      placeholder="Jean Dupont"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: palette.paper,
                        fontSize: '14px',
                        width: '100%',
                        fontFamily: "'IBM Plex Sans', sans-serif",
                      }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: getTypeColor(formData.client_type),
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    transition: 'transform 0.3s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  Suivant <ArrowRight size={16} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div>
                {/* Email */}
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    fontSize: '12px',
                    color: palette.muted,
                    display: 'block',
                    marginBottom: '6px',
                    fontWeight: 500,
                  }}>
                    Email *
                  </label>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${palette.hairline}`,
                    background: palette.ink,
                    transition: 'all 0.3s',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = getTypeColor(formData.client_type);
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${getTypeColor(formData.client_type)}20`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = palette.hairline;
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                    <Mail size={16} color={palette.textMuted} />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="nom@email.com"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: palette.paper,
                        fontSize: '14px',
                        width: '100%',
                        fontFamily: "'IBM Plex Sans', sans-serif",
                      }}
                    />
                  </div>
                </div>

                {/* Mot de passe */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{
                    fontSize: '12px',
                    color: palette.muted,
                    display: 'block',
                    marginBottom: '6px',
                    fontWeight: 500,
                  }}>
                    Mot de passe (min. 6 caractères) *
                  </label>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${palette.hairline}`,
                    background: palette.ink,
                    transition: 'all 0.3s',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = getTypeColor(formData.client_type);
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${getTypeColor(formData.client_type)}20`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = palette.hairline;
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                    <Lock size={16} color={palette.textMuted} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      placeholder="••••••••"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: palette.paper,
                        fontSize: '14px',
                        width: '100%',
                        fontFamily: "'IBM Plex Sans', sans-serif",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: palette.textMuted,
                        cursor: 'pointer',
                        padding: '2px',
                      }}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Résumé */}
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: `${getTypeColor(formData.client_type)}10`,
                  border: `1px solid ${getTypeColor(formData.client_type)}20`,
                  marginBottom: '1rem',
                  fontSize: '12px',
                  color: palette.textMuted,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span>Type:</span>
                    <span style={{ color: palette.paper, fontWeight: 500 }}>
                      {PROFILE_TYPES.find(t => t.value === formData.client_type)?.label}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span>Nom:</span>
                    <span style={{ color: palette.paper, fontWeight: 500 }}>
                      {formData.full_name || 'Non défini'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Email:</span>
                    <span style={{ color: palette.paper, fontWeight: 500 }}>
                      {formData.email || 'Non défini'}
                    </span>
                  </div>
                </div>

                {error && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: `${palette.negative}15`,
                    border: `1px solid ${palette.negative}30`,
                    color: palette.negative,
                    fontSize: '12px',
                    marginBottom: '1rem',
                  }}>
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}

                <div style={{
                  display: 'flex',
                  gap: '10px',
                }}>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{
                      flex: 1,
                      padding: '12px',
                      borderRadius: '8px',
                      border: `1px solid ${palette.hairline}`,
                      background: 'transparent',
                      color: palette.textMuted,
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = palette.textMuted;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = palette.hairline;
                    }}
                  >
                    Retour
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      flex: 2,
                      padding: '12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: getTypeColor(formData.client_type),
                      color: 'white',
                      cursor: loading ? 'default' : 'pointer',
                      fontSize: '14px',
                      fontWeight: 600,
                      fontFamily: "'Space Grotesk', sans-serif",
                      opacity: loading ? 0.7 : 1,
                      transition: 'transform 0.3s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} />
                        Création...
                      </>
                    ) : (
                      <>
                        <UserPlus size={16} />
                        Créer le compte
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}