// app/src/components/Landing/LandingHero.jsx
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { palette } from '../../config/theme';

export default function LandingHero({ onGetStarted }) {
  return (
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
      {/* Texte */}
      <div style={{ animation: "fadeIn 0.8s ease" }}>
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
            En savoir plus <ChevronRight size={16} />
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
            <div style={{ fontSize: "24px", fontWeight: 700, color: palette.positive }}>92%</div>
            <div style={{ color: palette.muted, fontSize: "12px" }}>Précision IA</div>
          </div>
        </div>
      </div>

      {/* Image - Économie Tunisienne */}
      <div style={{
        position: "relative",
        animation: "fadeIn 1s ease",
      }}>
        <div style={{
          position: "relative",
          borderRadius: "20px",
          overflow: "hidden",
          background: "linear-gradient(135deg, rgba(106, 27, 154, 0.1), rgba(246, 193, 0, 0.05))",
          border: "1px solid rgba(42, 42, 53, 0.3)",
          padding: "1rem",
        }}>
          <img 
            src="/img/tunisia-economy.jfif" 
            alt="Économie tunisienne"
            style={{
              width: "100%",
              height: "400px",
              objectFit: "cover",
              borderRadius: "12px",
            }}
          />
          
          {/* Overlay avec indicateurs */}
          <div style={{
            position: "absolute",
            bottom: "2rem",
            left: "2rem",
            right: "2rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "1rem",
            background: "rgba(10, 10, 15, 0.85)",
            backdropFilter: "blur(12px)",
            borderRadius: "12px",
            padding: "1rem 1.5rem",
            border: "1px solid rgba(42, 42, 53, 0.3)",
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "#F6C100", fontSize: "18px", fontWeight: 700 }}>6.8%</div>
              <div style={{ color: palette.muted, fontSize: "10px" }}>Inflation</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "#9C27B0", fontSize: "18px", fontWeight: 700 }}>2.5%</div>
              <div style={{ color: palette.muted, fontSize: "10px" }}>Croissance PIB</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: palette.positive, fontSize: "18px", fontWeight: 700 }}>410M TND</div>
              <div style={{ color: palette.muted, fontSize: "10px" }}>IDE cumulés</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}