// app/src/components/Settings/PlatformSettings.jsx
import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
   Bell,
   Target,
  Settings,
  UserCog,
  Palette,
  Users,
  Plus,
  Trash2,
  Edit,
  Eye,
  Copy,
  Download,
  Upload,
  Shield,
  Globe,
  Zap,
  Check,
  X,
  AlertTriangle,
  Sparkles,
  Building2,
  Briefcase,
  User,
  Lock,
  Key,
  Database,
  RefreshCw,
  Save,
  HardDrive,
  Cloud,
  Wifi,
  Clock,
  Calendar,
  Moon,
  Sun,
  Monitor,
  Languages,
  Globe2,
  Smartphone,
  MonitorSmartphone,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Info
} from 'lucide-react';
import { palette } from '../../config/theme';
import profileService from '../../services/profileService';
import CreateProfileWidget from '../Profile/CreateProfileWidget';

// ============================================================
// STOCKAGE LOCAL DES PARAMÈTRES
// ============================================================
const SETTINGS_STORAGE_KEY = 'sde_platform_settings';

// Paramètres par défaut
const DEFAULT_SETTINGS = {
  theme: 'dark',
  language: 'fr',
  timezone: 'Africa/Tunis',
  notifications: {
    email: true,
    push: true,
    sound: true,
    desktop: true
  },
  privacy: {
    shareAnalytics: true,
    showOnlineStatus: true,
    allowMarketing: false
  },
  display: {
    compactMode: false,
    animations: true,
    reducedMotion: false,
    sidebarCollapsed: false
  },
  security: {
    twoFactorAuth: false,
    sessionTimeout: 30,
    rememberDevice: true
  },
  system: {
    autoSave: true,
    autoSync: true,
    dataRefreshInterval: 5
  }
};

// Charger les paramètres depuis le localStorage
const loadSettings = () => {
  try {
    const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
  } catch (error) {
    console.error('Erreur chargement paramètres:', error);
  }
  return { ...DEFAULT_SETTINGS };
};

// Sauvegarder les paramètres
const saveSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Erreur sauvegarde paramètres:', error);
  }
};

// ============================================================
// COMPOSANTS DE PARAMÈTRES
// ============================================================

function ToggleSwitch({ value, onChange, label, description }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.75rem 0',
      borderBottom: `1px solid ${palette.hairline}`,
    }}>
      <div>
        <div style={{ fontSize: '13px', color: palette.paper, fontWeight: 500 }}>
          {label}
        </div>
        {description && (
          <div style={{ fontSize: '11px', color: palette.textMuted, marginTop: '2px' }}>
            {description}
          </div>
        )}
      </div>
      <button
        onClick={() => onChange(!value)}
        style={{
          position: 'relative',
          width: '44px',
          height: '24px',
          borderRadius: '12px',
          background: value ? palette.teal : palette.hairline,
          border: 'none',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
          flexShrink: 0,
        }}
      >
        <span style={{
          position: 'absolute',
          top: '2px',
          left: value ? '22px' : '2px',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: 'white',
          transition: 'left 0.3s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
        }} />
      </button>
    </div>
  );
}

function SelectSetting({ value, onChange, options, label, description }) {
  return (
    <div style={{
      padding: '0.75rem 0',
      borderBottom: `1px solid ${palette.hairline}`,
    }}>
      <div style={{ fontSize: '13px', color: palette.paper, fontWeight: 500, marginBottom: '4px' }}>
        {label}
      </div>
      {description && (
        <div style={{ fontSize: '11px', color: palette.textMuted, marginBottom: '8px' }}>
          {description}
        </div>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '8px 12px',
          borderRadius: '8px',
          border: `1px solid ${palette.hairline}`,
          background: palette.ink,
          color: palette.paper,
          fontSize: '13px',
          outline: 'none',
          fontFamily: "'IBM Plex Sans', sans-serif",
          cursor: 'pointer',
          transition: 'border-color 0.3s',
        }}
        onFocus={(e) => e.currentTarget.style.borderColor = palette.teal}
        onBlur={(e) => e.currentTarget.style.borderColor = palette.hairline}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function SliderSetting({ value, onChange, label, description, min, max, step, unit }) {
  return (
    <div style={{
      padding: '0.75rem 0',
      borderBottom: `1px solid ${palette.hairline}`,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '13px', color: palette.paper, fontWeight: 500 }}>
            {label}
          </div>
          {description && (
            <div style={{ fontSize: '11px', color: palette.textMuted, marginTop: '2px' }}>
              {description}
            </div>
          )}
        </div>
        <span style={{
          fontSize: '14px',
          color: palette.teal,
          fontWeight: 600,
          minWidth: '40px',
          textAlign: 'right',
        }}>
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: '100%',
          marginTop: '8px',
          height: '4px',
          borderRadius: '2px',
          background: palette.hairline,
          outline: 'none',
          WebkitAppearance: 'none',
        }}
      />
    </div>
  );
}

// ============================================================
// COMPOSANT PRINCIPAL
// ============================================================
export default function PlatformSettings({ onBack }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [activeTab, setActiveTab] = useState('profiles');
  const [showCreateProfile, setShowCreateProfile] = useState(false);
  const [editingProfile, setEditingProfile] = useState(null);
  const [profiles, setProfiles] = useState({});
  const [customProfiles, setCustomProfiles] = useState({});
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    notifications: true,
    privacy: false,
    display: false,
    security: false,
    system: false
  });

  // Charger les paramètres et les profils
  useEffect(() => {
    const saved = loadSettings();
    setSettings(saved);
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    setLoading(true);
    try {
      const allProfiles = await profileService.getProfilesForChoiceScreen();
      setProfiles(allProfiles);
      const custom = await profileService.getCustomProfiles();
      setCustomProfiles(custom);
    } catch (error) {
      console.error('Erreur chargement profils:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mettre à jour un paramètre
  const updateSetting = (path, value) => {
    setSettings(prev => {
      const newSettings = { ...prev };
      const keys = path.split('.');
      let current = newSettings;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newSettings;
    });
  };

  // Sauvegarder les paramètres
  const handleSave = () => {
    saveSettings(settings);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  // Réinitialiser les paramètres
  const handleReset = () => {
    if (window.confirm('Voulez-vous réinitialiser tous les paramètres ?')) {
      setSettings({ ...DEFAULT_SETTINGS });
      saveSettings(DEFAULT_SETTINGS);
      setSaveStatus('reset');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const tabs = [
    { id: 'profiles', label: 'Profils', icon: Users },
    { id: 'general', label: 'Général', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Sécurité', icon: Shield },
    { id: 'system', label: 'Système', icon: HardDrive },
  ];

  const languages = [
    { value: 'fr', label: 'Français' },
    { value: 'en', label: 'English' },
    { value: 'ar', label: 'العربية' },
  ];

  const timezones = [
    { value: 'Africa/Tunis', label: 'Tunis (UTC+1)' },
    { value: 'Europe/Paris', label: 'Paris (UTC+1)' },
    { value: 'UTC', label: 'UTC' },
  ];

  const themes = [
    { value: 'dark', label: 'Sombre', icon: Moon },
    { value: 'light', label: 'Clair', icon: Sun },
    { value: 'system', label: 'Système', icon: Monitor },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: palette.ink,
      color: palette.paper,
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      {/* Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(0,0,0,0.86)',
        backdropFilter: 'blur(14px) saturate(140%)',
        borderBottom: `1px solid ${palette.hairline}`,
        padding: '0.7rem 1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onClick={onBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              background: 'transparent',
              border: `1px solid ${palette.hairline}`,
              color: palette.textMuted,
              padding: '7px 13px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '12.5px',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = palette.teal;
              e.currentTarget.style.color = palette.paper;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.color = palette.textMuted;
            }}
          >
            <ArrowLeft size={15} /> Retour
          </button>

          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '9px',
            background: `linear-gradient(135deg, ${palette.teal}, ${palette.purple})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 0 1px ${palette.hairline}`,
          }}>
            <Settings size={17} color={palette.paper} />
          </div>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '17px',
            letterSpacing: '-0.01em',
          }}>
            Paramètres
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {saveStatus === 'success' && (
            <span style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: palette.positive,
              padding: '4px 12px',
              borderRadius: '20px',
              background: `${palette.positive}15`,
            }}>
              <CheckCircle2 size={14} /> Sauvegardé
            </span>
          )}
          {saveStatus === 'reset' && (
            <span style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: palette.gold,
              padding: '4px 12px',
              borderRadius: '20px',
              background: `${palette.gold}15`,
            }}>
              <RefreshCw size={14} /> Réinitialisé
            </span>
          )}
          <button
            onClick={handleSave}
            style={{
              padding: '8px 20px',
              borderRadius: '8px',
              border: 'none',
              background: `linear-gradient(135deg, ${palette.teal}, ${palette.teal}dd)`,
              color: palette.ink,
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 8px 25px ${palette.teal}30`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <Save size={14} /> Sauvegarder
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div style={{
        padding: '0 1.75rem',
        borderBottom: `1px solid ${palette.hairline}`,
        display: 'flex',
        gap: '2px',
        background: palette.inkElevated,
        overflowX: 'auto',
      }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '12px 20px',
                border: 'none',
                background: 'transparent',
                color: isActive ? palette.paper : palette.textMuted,
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: isActive ? 600 : 400,
                borderBottom: `2px solid ${isActive ? palette.teal : 'transparent'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = palette.paper;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = palette.textMuted;
                }
              }}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Contenu */}
      <div style={{ padding: '2rem 1.75rem', maxWidth: '1200px', margin: '0 auto' }}>
        {activeTab === 'profiles' && (
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              <div>
                <h2 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '20px',
                  fontWeight: 600,
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}>
                  <UserCog size={20} color={palette.teal} />
                  Gestion des profils
                </h2>
                <p style={{ color: palette.muted, fontSize: '13px', marginTop: '4px' }}>
                  {Object.keys(profiles).length} profils disponibles
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingProfile(null);
                  setShowCreateProfile(true);
                }}
                style={{
                  padding: '8px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  background: `linear-gradient(135deg, ${palette.teal}, ${palette.teal}dd)`,
                  color: palette.ink,
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 8px 25px ${palette.teal}30`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Plus size={14} /> Nouveau profil
              </button>
            </div>

            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem' }}>
                <div style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  border: `2.5px solid ${palette.hairline}`,
                  borderTopColor: palette.teal,
                  animation: 'spin 0.75s linear infinite',
                }} />
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {Object.entries(profiles).map(([key, profile]) => {
                  const isCustom = !!customProfiles[key] || profile.isCustom;
                  const Icon = profile.icon === 'Building2' ? Building2 : 
                              profile.icon === 'Target' ? Target : Users;
                  return (
                    <div
                      key={key}
                      style={{
                        padding: '1rem 1.25rem',
                        borderRadius: '10px',
                        background: palette.surface,
                        border: `1px solid ${palette.hairline}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = profile.color || palette.teal;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = palette.hairline;
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          background: `${profile.color || palette.teal}20`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          <Icon size={18} color={profile.color || palette.teal} />
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: palette.paper, fontSize: '14px', fontWeight: 600 }}>
                              {profile.full_name || profile.label}
                            </span>
                            {isCustom ? (
                              <span style={{
                                fontSize: '8px',
                                padding: '1px 8px',
                                borderRadius: '10px',
                                background: `${palette.teal}20`,
                                color: palette.teal,
                                fontWeight: 600,
                              }}>
                                Personnalisé
                              </span>
                            ) : (
                              <span style={{
                                fontSize: '8px',
                                padding: '1px 8px',
                                borderRadius: '10px',
                                background: `${palette.muted}20`,
                                color: palette.muted,
                                fontWeight: 600,
                              }}>
                                Système
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '11px', color: palette.muted }}>
                            {profile.email || profile.client_type || 'Profil utilisateur'}
                          </div>
                        </div>
                      </div>

                      {isCustom && (
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            onClick={() => {
                              setEditingProfile(profile);
                              setShowCreateProfile(true);
                            }}
                            style={{
                              padding: '4px 10px',
                              borderRadius: '6px',
                              border: `1px solid ${palette.hairline}`,
                              background: 'transparent',
                              color: palette.textMuted,
                              cursor: 'pointer',
                              fontSize: '11px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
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
                            <Edit size={12} /> Modifier
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Supprimer ce profil ?`)) {
                                profileService.deleteCustomProfile(key);
                                loadProfiles();
                              }
                            }}
                            style={{
                              padding: '4px 10px',
                              borderRadius: '6px',
                              border: `1px solid ${palette.hairline}`,
                              background: 'transparent',
                              color: palette.textMuted,
                              cursor: 'pointer',
                              fontSize: '11px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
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
                            <Trash2 size={12} /> Supprimer
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {showCreateProfile && (
              <CreateProfileWidget
                onProfileCreated={() => {
                  loadProfiles();
                  setShowCreateProfile(false);
                  setEditingProfile(null);
                }}
                onCancel={() => {
                  setShowCreateProfile(false);
                  setEditingProfile(null);
                }}
                initialData={editingProfile}
              />
            )}
          </div>
        )}

        {activeTab === 'general' && (
          <div>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 600,
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              <Palette size={18} color={palette.teal} />
              Apparence et préférences
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem',
            }}>
              {/* Thème */}
              <div style={{
                padding: '1.25rem',
                borderRadius: '10px',
                background: palette.surface,
                border: `1px solid ${palette.hairline}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `${palette.teal}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Palette size={14} color={palette.teal} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Thème</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {themes.map((theme) => {
                    const Icon = theme.icon;
                    const isSelected = settings.theme === theme.value;
                    return (
                      <button
                        key={theme.value}
                        onClick={() => updateSetting('theme', theme.value)}
                        style={{
                          flex: 1,
                          padding: '10px 8px',
                          borderRadius: '8px',
                          border: `2px solid ${isSelected ? palette.teal : palette.hairline}`,
                          background: isSelected ? `${palette.teal}15` : 'transparent',
                          color: isSelected ? palette.teal : palette.textMuted,
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '4px',
                          transition: 'all 0.3s',
                        }}
                      >
                        <Icon size={18} />
                        <span style={{ fontSize: '11px', fontWeight: isSelected ? 600 : 400 }}>
                          {theme.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Langue */}
              <div style={{
                padding: '1.25rem',
                borderRadius: '10px',
                background: palette.surface,
                border: `1px solid ${palette.hairline}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `${palette.purple}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Languages size={14} color={palette.purple} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Langue</span>
                </div>
                <select
                  value={settings.language}
                  onChange={(e) => updateSetting('language', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: `1px solid ${palette.hairline}`,
                    background: palette.ink,
                    color: palette.paper,
                    fontSize: '13px',
                    outline: 'none',
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    cursor: 'pointer',
                  }}
                >
                  {languages.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fuseau horaire */}
              <div style={{
                padding: '1.25rem',
                borderRadius: '10px',
                background: palette.surface,
                border: `1px solid ${palette.hairline}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `${palette.gold}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Globe2 size={14} color={palette.gold} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Fuseau horaire</span>
                </div>
                <select
                  value={settings.timezone}
                  onChange={(e) => updateSetting('timezone', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: `1px solid ${palette.hairline}`,
                    background: palette.ink,
                    color: palette.paper,
                    fontSize: '13px',
                    outline: 'none',
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    cursor: 'pointer',
                  }}
                >
                  {timezones.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Affichage */}
            <div style={{
              marginTop: '1.5rem',
              padding: '1.25rem',
              borderRadius: '10px',
              background: palette.surface,
              border: `1px solid ${palette.hairline}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: `${palette.teal}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <MonitorSmartphone size={14} color={palette.teal} />
                </div>
                <span style={{ fontWeight: 600, fontSize: '14px' }}>Affichage</span>
              </div>
              <ToggleSwitch
                value={settings.display.compactMode}
                onChange={(v) => updateSetting('display.compactMode', v)}
                label="Mode compact"
                description="Réduit les espacements pour afficher plus de contenu"
              />
              <ToggleSwitch
                value={settings.display.animations}
                onChange={(v) => updateSetting('display.animations', v)}
                label="Animations"
                description="Active les animations et transitions"
              />
              <ToggleSwitch
                value={settings.display.reducedMotion}
                onChange={(v) => updateSetting('display.reducedMotion', v)}
                label="Mouvement réduit"
                description="Réduit les animations pour les personnes sensibles"
              />
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
              <button
                onClick={handleSave}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: palette.teal,
                  color: palette.ink,
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 8px 25px ${palette.teal}30`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Save size={16} /> Enregistrer
              </button>
              <button
                onClick={handleReset}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  border: `1px solid ${palette.hairline}`,
                  background: 'transparent',
                  color: palette.textMuted,
                  cursor: 'pointer',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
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
                <RefreshCw size={16} /> Réinitialiser
              </button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 600,
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              <Bell size={18} color={palette.gold} />
              Notifications
            </h3>

            <div style={{
              padding: '1.25rem',
              borderRadius: '10px',
              background: palette.surface,
              border: `1px solid ${palette.hairline}`,
            }}>
              <ToggleSwitch
                value={settings.notifications.email}
                onChange={(v) => updateSetting('notifications.email', v)}
                label="Notifications par email"
                description="Recevez des notifications par email"
              />
              <ToggleSwitch
                value={settings.notifications.push}
                onChange={(v) => updateSetting('notifications.push', v)}
                label="Notifications push"
                description="Recevez des notifications push sur votre appareil"
              />
              <ToggleSwitch
                value={settings.notifications.sound}
                onChange={(v) => updateSetting('notifications.sound', v)}
                label="Sons"
                description="Jouer un son pour les notifications"
              />
              <ToggleSwitch
                value={settings.notifications.desktop}
                onChange={(v) => updateSetting('notifications.desktop', v)}
                label="Notifications bureau"
                description="Afficher les notifications sur le bureau"
              />
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <button
                onClick={handleSave}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: palette.teal,
                  color: palette.ink,
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 8px 25px ${palette.teal}30`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Save size={16} /> Enregistrer
              </button>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 600,
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              <Shield size={18} color={palette.teal} />
              Sécurité et confidentialité
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '1.5rem',
            }}>
              <div style={{
                padding: '1.25rem',
                borderRadius: '10px',
                background: palette.surface,
                border: `1px solid ${palette.hairline}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `${palette.negative}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Lock size={14} color={palette.negative} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Authentification</span>
                </div>
                <ToggleSwitch
                  value={settings.security.twoFactorAuth}
                  onChange={(v) => updateSetting('security.twoFactorAuth', v)}
                  label="Authentification à 2 facteurs"
                  description="Renforce la sécurité de votre compte"
                />
                <ToggleSwitch
                  value={settings.security.rememberDevice}
                  onChange={(v) => updateSetting('security.rememberDevice', v)}
                  label="Mémoriser cet appareil"
                  description="Restez connecté sur cet appareil"
                />
                <SliderSetting
                  value={settings.security.sessionTimeout}
                  onChange={(v) => updateSetting('security.sessionTimeout', v)}
                  label="Délai d'expiration de session"
                  description="Temps avant déconnexion automatique"
                  min={5}
                  max={120}
                  step={5}
                  unit=" min"
                />
              </div>

              <div style={{
                padding: '1.25rem',
                borderRadius: '10px',
                background: palette.surface,
                border: `1px solid ${palette.hairline}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `${palette.purple}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Eye size={14} color={palette.purple} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Confidentialité</span>
                </div>
                <ToggleSwitch
                  value={settings.privacy.shareAnalytics}
                  onChange={(v) => updateSetting('privacy.shareAnalytics', v)}
                  label="Partager les données d'analyse"
                  description="Aidez-nous à améliorer la plateforme"
                />
                <ToggleSwitch
                  value={settings.privacy.showOnlineStatus}
                  onChange={(v) => updateSetting('privacy.showOnlineStatus', v)}
                  label="Afficher le statut en ligne"
                  description="Visible par les autres utilisateurs"
                />
                <ToggleSwitch
                  value={settings.privacy.allowMarketing}
                  onChange={(v) => updateSetting('privacy.allowMarketing', v)}
                  label="Communications marketing"
                  description="Recevez des offres et actualités"
                />
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <button
                onClick={handleSave}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: palette.teal,
                  color: palette.ink,
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 8px 25px ${palette.teal}30`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Save size={16} /> Enregistrer
              </button>
            </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 600,
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              <HardDrive size={18} color={palette.purple} />
              Système et performance
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem',
            }}>
              <div style={{
                padding: '1.25rem',
                borderRadius: '10px',
                background: palette.surface,
                border: `1px solid ${palette.hairline}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `${palette.teal}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Database size={14} color={palette.teal} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Données</span>
                </div>
                <ToggleSwitch
                  value={settings.system.autoSave}
                  onChange={(v) => updateSetting('system.autoSave', v)}
                  label="Sauvegarde automatique"
                  description="Sauvegarde automatique des données"
                />
                <ToggleSwitch
                  value={settings.system.autoSync}
                  onChange={(v) => updateSetting('system.autoSync', v)}
                  label="Synchronisation automatique"
                  description="Syncronise les données en arrière-plan"
                />
                <SliderSetting
                  value={settings.system.dataRefreshInterval}
                  onChange={(v) => updateSetting('system.dataRefreshInterval', v)}
                  label="Intervalle de rafraîchissement"
                  description="Fréquence de mise à jour des données"
                  min={1}
                  max={30}
                  step={1}
                  unit=" min"
                />
              </div>

              <div style={{
                padding: '1.25rem',
                borderRadius: '10px',
                background: palette.surface,
                border: `1px solid ${palette.hairline}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `${palette.gold}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Cloud size={14} color={palette.gold} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Stockage</span>
                </div>
                <div style={{ fontSize: '13px', color: palette.textMuted, marginBottom: '0.5rem' }}>
                  Espace utilisé: 45% (450 MB / 1 GB)
                </div>
                <div style={{
                  width: '100%',
                  height: '6px',
                  borderRadius: '3px',
                  background: palette.hairline,
                  overflow: 'hidden',
                  marginBottom: '0.75rem',
                }}>
                  <div style={{
                    width: '45%',
                    height: '100%',
                    borderRadius: '3px',
                    background: palette.teal,
                    transition: 'width 0.5s ease',
                  }} />
                </div>
                <button
                  onClick={() => alert('Nettoyage du cache en cours...')}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: `1px solid ${palette.hairline}`,
                    background: 'transparent',
                    color: palette.textMuted,
                    cursor: 'pointer',
                    fontSize: '12px',
                    width: '100%',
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
                  Vider le cache
                </button>
              </div>

              <div style={{
                padding: '1.25rem',
                borderRadius: '10px',
                background: palette.surface,
                border: `1px solid ${palette.hairline}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `${palette.purple}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Info size={14} color={palette.purple} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Informations système</span>
                </div>
                <div style={{ fontSize: '12px', color: palette.textMuted, lineHeight: 1.8 }}>
                  <div>Version: SDE Platform v2.0.1</div>
                  <div>Dernière mise à jour: 15/09/2026</div>
                  <div>Base de données: Supabase</div>
                  <div>Modèle IA: Groq v3</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
              <button
                onClick={handleSave}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: palette.teal,
                  color: palette.ink,
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 8px 25px ${palette.teal}30`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Save size={16} /> Enregistrer
              </button>
              <button
                onClick={() => alert('Export des données en cours...')}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  border: `1px solid ${palette.hairline}`,
                  background: 'transparent',
                  color: palette.textMuted,
                  cursor: 'pointer',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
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
                <Download size={16} /> Exporter les données
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: ${palette.teal};
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }
        input[type="range"]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: ${palette.teal};
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}