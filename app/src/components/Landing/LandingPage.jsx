// app/src/components/Landing/LandingPage.jsx
import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  Shield, 
  Target, 
  BarChart3, 
  Globe, 
  Zap, 
  Building2, 
  MapPin, 
  Brain,
  Menu,
  X,
  ChevronRight,
  Rocket,
  Calculator,
  Clock,
  CheckCircle
} from 'lucide-react';
import { palette } from '../../config/theme';
import { useTitle } from '../../hooks/useTitle';

export default function LandingPage({ onGetStarted }) {
  useTitle('SDE - Strategic Decision Engine');

  const features = [
    {
      icon: TrendingUp,
      title: "Veille Économique",
      description: "Suivez en temps réel les indicateurs économiques tunisiens (INS, BCT, FIPA).",
      color: "#F6C100"
    },
    {
      icon: Target,
      title: "Scoring des Projets",
      description: "Évaluez les opportunités d'investissement avec un scoring IA intelligent.",
      color: "#9C27B0"
    },
    {
      icon: Shield,
      title: "Analyse des Risques",
      description: "Identifiez et quantifiez les risques économiques et sectoriels.",
      color: "#22C55E"
    },
    {
      icon: BarChart3,
      title: "Tableaux de Bord",
      description: "Visualisez vos indicateurs clés dans des dashboards personnalisés.",
      color: "#F6C100"
    },
    {
      icon: Globe,
      title: "Carte Régionale",
      description: "Explorez les 24 gouvernorats avec leurs indicateurs économiques.",
      color: "#9C27B0"
    },
    {
      icon: Zap,
      title: "IA Prédictive",
      description: "Anticipez les tendances avec des modèles de Machine Learning.",
      color: "#22C55E"
    },
  ];

  const stats = [
    { value: "24", label: "Gouvernorats analysés", icon: MapPin },
    { value: "50+", label: "Sources de données", icon: Globe },
    { value: "92%", label: "Précision IA", icon: Brain },
    { value: "10+", label: "Secteurs économiques", icon: Building2 },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      fontFamily: "'IBM Plex Sans', sans-serif",
      overflowX: "hidden",
    }}>
      {/* Effets de fond */}
      <div style={{
        position: "fixed",
        top: "-40%",
        right: "-30%",
        width: "800px",
        height: "800px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(106, 27, 154, 0.06), transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />
      <div style={{
        position: "fixed",
        bottom: "-20%",
        left: "-20%",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(246, 193, 0, 0.04), transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      {/* HEADER */}
      <header style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 2rem",
        background: "rgba(10, 10, 15, 0.92)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(42, 42, 53, 0.3)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #6A1B9A, #F6C100)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            fontWeight: 700,
            color: "white",
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            S
          </div>
          <div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "18px",
            }}>
              <span style={{ color: "#9C27B0" }}>SDE</span>
              <span style={{ color: "#F6C100", fontWeight: 300, fontSize: "10px", marginLeft: "4px" }}>
                STRATEGIC DECISION ENGINE
              </span>
            </div>
          </div>
        </div>

        <nav style={{
          display: "flex",
          alignItems: "center",
          gap: "2rem",
        }}>
          <a href="#features" style={{ color: palette.muted, textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.paper}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Fonctionnalités
          </a>
          <a href="#stats" style={{ color: palette.muted, textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.paper}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Impact
          </a>
          <button
            onClick={onGetStarted}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "linear-gradient(135deg, #6A1B9A, #9C27B0)",
              color: "white",
              border: "none",
              padding: "10px 24px",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans', sans-serif",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(106, 27, 154, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Get Started <ArrowRight size={16} />
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "4rem",
        padding: "4rem 2rem",
        maxWidth: "1200px",
        margin: "0 auto",
        alignItems: "center",
        position: "relative",
        zIndex: 1,
      }}>
        <div>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(106, 27, 154, 0.15)",
            padding: "6px 16px",
            borderRadius: "20px",
            marginBottom: "1.5rem",
          }}>
            <Sparkles size={14} color="#F6C100" />
            <span style={{ color: "#9C27B0", fontSize: "12px", fontWeight: 500 }}>
              Propulsé par IA
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "52px",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: "1.5rem",
          }}>
            Prenez des décisions
            <br />
            <span style={{
              background: "linear-gradient(135deg, #6A1B9A, #F6C100)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              stratégiques éclairées
            </span>
          </h1>

          <p style={{
            color: palette.muted,
            fontSize: "18px",
            lineHeight: 1.7,
            maxWidth: "500px",
            marginBottom: "2rem",
          }}>
            Centralisez, analysez et visualisez les données économiques tunisiennes
            en temps réel pour des décisions basées sur des faits.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button
              onClick={onGetStarted}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "linear-gradient(135deg, #6A1B9A, #9C27B0)",
                color: "white",
                border: "none",
                padding: "14px 32px",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "16px",
                cursor: "pointer",
                fontFamily: "'IBM Plex Sans', sans-serif",
                transition: "all 0.3s ease",
                boxShadow: "0 8px 32px rgba(106, 27, 154, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(106, 27, 154, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(106, 27, 154, 0.3)";
              }}
            >
              Commencer <ArrowRight size={18} />
            </button>
            <a href="#features" style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: palette.muted,
              textDecoration: "none",
              fontSize: "16px",
              padding: "14px 24px",
              border: "1px solid rgba(42, 42, 53, 0.5)",
              borderRadius: "10px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = palette.teal;
              e.currentTarget.style.color = palette.paper;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(42, 42, 53, 0.5)";
              e.currentTarget.style.color = palette.muted;
            }}>
              En savoir plus
            </a>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
            marginTop: "2.5rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(42, 42, 53, 0.3)",
          }}>
            <div>
              <div style={{ fontSize: "24px", fontWeight: 700, color: "#F6C100" }}>+25%</div>
              <div style={{ color: palette.muted, fontSize: "12px" }}>Croissance des IDE</div>
            </div>
            <div>
              <div style={{ fontSize: "24px", fontWeight: 700, color: "#9C27B0" }}>50+</div>
              <div style={{ color: palette.muted, fontSize: "12px" }}>Sources de données</div>
            </div>
            <div>
              <div style={{ fontSize: "24px", fontWeight: 700, color: "#22C55E" }}>92%</div>
              <div style={{ color: palette.muted, fontSize: "12px" }}>Précision IA</div>
            </div>
          </div>
        </div>

        <div style={{
          position: "relative",
          borderRadius: "20px",
          overflow: "hidden",
          background: "linear-gradient(135deg, rgba(106, 27, 154, 0.1), rgba(246, 193, 0, 0.05))",
          border: "1px solid rgba(42, 42, 53, 0.3)",
          padding: "1rem",
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <div style={{
            textAlign: "center",
            padding: "2rem",
          }}>
            <img 
              src="/img/tunisia-economy.jfif" 
              alt="Économie tunisienne"
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "350px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                if (parent) {
                  parent.innerHTML = `
                    <div style="color: rgba(255,255,255,0.3); padding: 2rem;">
                      <svg width="64" height="64" style="margin: 0 auto 1rem; display: block; opacity: 0.3;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="2" y1="12" x2="22" y2="12"/>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                      </svg>
                      <p style="color: rgba(255,255,255,0.2);">Image de l'économie tunisienne</p>
                    </div>
                  `;
                }
              }}
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="stats" style={{
        padding: "4rem 2rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
          textAlign: "center",
        }}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} style={{
                padding: "2rem",
                background: "rgba(20, 20, 28, 0.6)",
                borderRadius: "16px",
                border: "1px solid rgba(42, 42, 53, 0.3)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = "#6A1B9A";
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(106, 27, 154, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(42, 42, 53, 0.3)";
                e.currentTarget.style.boxShadow = "none";
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(106, 27, 154, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1rem",
                }}>
                  <Icon size={24} color="#9C27B0" />
                </div>
                <div style={{
                  fontSize: "32px",
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: "linear-gradient(135deg, #6A1B9A, #F6C100)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                  {stat.value}
                </div>
                <div style={{ color: palette.muted, fontSize: "14px" }}>{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{
        padding: "4rem 2rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "36px",
            fontWeight: 700,
          }}>
            Une plateforme, 
            <span style={{
              background: "linear-gradient(135deg, #6A1B9A, #F6C100)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}> des solutions complètes</span>
          </h2>
          <p style={{ color: palette.muted, fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>
            Tous les outils nécessaires pour prendre des décisions stratégiques éclairées.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} style={{
                background: "rgba(20, 20, 28, 0.6)",
                border: "1px solid rgba(42, 42, 53, 0.3)",
                borderRadius: "16px",
                padding: "1.5rem",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = feature.color;
                e.currentTarget.style.boxShadow = `0 12px 40px ${feature.color}15`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(42, 42, 53, 0.3)";
                e.currentTarget.style.boxShadow = "none";
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: `rgba(106, 27, 154, 0.15)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1rem",
                }}>
                  <Icon size={24} color={feature.color} />
                </div>
                <h3 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "18px",
                  fontWeight: 600,
                  marginBottom: "0.5rem",
                }}>
                  {feature.title}
                </h3>
                <p style={{ color: palette.muted, fontSize: "14px", lineHeight: 1.6 }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          NOUVELLE SECTION CTA - LANCEZ VOS PREMIERS PAS AVEC VCLOW
          ============================================================ */}
      <section style={{
        padding: "4rem 2rem",
        maxWidth: "900px",
        margin: "0 auto",
      }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(106, 27, 154, 0.15), rgba(246, 193, 0, 0.08))",
          borderRadius: "24px",
          padding: "3.5rem 3rem",
          border: "1px solid rgba(106, 27, 154, 0.2)",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Effets de fond */}
          <div style={{
            position: "absolute",
            top: "-50%",
            right: "-20%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(106, 27, 154, 0.08), transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute",
            bottom: "-30%",
            left: "-10%",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(246, 193, 0, 0.05), transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            {/* Badge VCLow */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(246, 193, 0, 0.15)",
              padding: "6px 20px",
              borderRadius: "20px",
              marginBottom: "1.5rem",
              border: "1px solid rgba(246, 193, 0, 0.2)",
            }}>
              <Rocket size={16} color="#F6C100" />
              <span style={{ color: "#F6C100", fontSize: "12px", fontWeight: 600, letterSpacing: "0.05em" }}>
                VCLow
              </span>
            </div>

            {/* Titre */}
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "38px",
              fontWeight: 700,
              marginBottom: "1rem",
              lineHeight: 1.2,
            }}>
              🚀 Lancez vos premiers pas
              <br />
              <span style={{
                background: "linear-gradient(135deg, #6A1B9A, #F6C100)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                avec VCLow
              </span>
            </h2>

            {/* Description */}
            <p style={{
              color: palette.muted,
              fontSize: "18px",
              maxWidth: "550px",
              margin: "0 auto 2rem",
              lineHeight: 1.7,
            }}>
              Estimez votre budget digital en 2 minutes grâce à notre intelligence artificielle.
              <br />
              <span style={{ color: "#9C27B0", fontWeight: 500 }}>
                Gratuit, rapide et sans engagement.
              </span>
            </p>

            {/* 3 étapes */}
            <div style={{
              display: "flex",
              justifyContent: "center",
              gap: "1.5rem",
              marginBottom: "2.5rem",
              flexWrap: "wrap",
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 16px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: "12px",
                border: "1px solid rgba(42, 42, 53, 0.3)",
              }}>
                <div style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#6A1B9A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "white",
                }}>
                  1
                </div>
                <span style={{ fontSize: "13px", color: palette.paper }}>Décrivez votre projet</span>
              </div>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 16px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: "12px",
                border: "1px solid rgba(42, 42, 53, 0.3)",
              }}>
                <div style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#F6C100",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#000",
                }}>
                  2
                </div>
                <span style={{ fontSize: "13px", color: palette.paper }}>Obtenez votre devis IA</span>
              </div>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 16px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: "12px",
                border: "1px solid rgba(42, 42, 53, 0.3)",
              }}>
                <div style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#22C55E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "white",
                }}>
                  3
                </div>
                <span style={{ fontSize: "13px", color: palette.paper }}>Planifiez votre rendez-vous</span>
              </div>
            </div>

            {/* Boutons */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <button
                onClick={onGetStarted}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "linear-gradient(135deg, #6A1B9A, #9C27B0)",
                  color: "white",
                  border: "none",
                  padding: "16px 40px",
                  borderRadius: "12px",
                  fontWeight: 700,
                  fontSize: "18px",
                  cursor: "pointer",
                  fontFamily: "'Space Grotesk', sans-serif",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 40px rgba(106, 27, 154, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 12px 50px rgba(106, 27, 154, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 40px rgba(106, 27, 154, 0.3)";
                }}
              >
                Commencer maintenant <ArrowRight size={20} />
              </button>
            </div>

            {/* Petite mention */}
            <div style={{
              marginTop: "1.5rem",
              display: "flex",
              justifyContent: "center",
              gap: "1.5rem",
              flexWrap: "wrap",
              fontSize: "12px",
              color: palette.textFaint,
            }}>
              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <CheckCircle size={12} color="#22C55E" /> Estimation en 2 min
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <CheckCircle size={12} color="#22C55E" /> 92% de précision
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <CheckCircle size={12} color="#22C55E" /> Gratuit et sans engagement
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "2rem",
        borderTop: "1px solid rgba(42, 42, 53, 0.3)",
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1rem",
        fontSize: "12px",
        color: palette.muted,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
          }}>
            <span style={{ color: "#9C27B0" }}>SDE</span>
            <span style={{ color: "#F6C100" }}> Strategic Decision Engine</span>
          </span>
          <span style={{ marginLeft: "1rem" }}>© 2026</span>
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a href="#" style={{ color: palette.muted, textDecoration: "none", transition: "color 0.3s" }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.teal}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            À propos
          </a>
          <a href="#" style={{ color: palette.muted, textDecoration: "none", transition: "color 0.3s" }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.teal}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Contact
          </a>
          <a href="#" style={{ color: palette.muted, textDecoration: "none", transition: "color 0.3s" }}
            onMouseEnter={(e) => e.currentTarget.style.color = palette.teal}
            onMouseLeave={(e) => e.currentTarget.style.color = palette.muted}>
            Mentions légales
          </a>
        </div>
      </footer>
    </div>
  );
}