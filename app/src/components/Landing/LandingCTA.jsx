// app/src/components/Landing/LandingCTA.jsx
import { ArrowRight } from 'lucide-react';
import { palette } from '../../config/theme';

export default function LandingCTA({ onGetStarted }) {
  return (
    <section style={{
      padding: "4rem 2rem",
      maxWidth: "800px",
      margin: "0 auto",
      textAlign: "center",
    }}>
      <div style={{
        background: "linear-gradient(135deg, rgba(106, 27, 154, 0.1), rgba(246, 193, 0, 0.05))",
        borderRadius: "24px",
        padding: "4rem 3rem",
        border: "1px solid rgba(42, 42, 53, 0.3)",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute",
          top: "-50%",
          right: "-20%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(106, 27, 154, 0.1), transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "36px",
            fontWeight: 700,
            marginBottom: "1rem",
          }}>
            Prêt à prendre des décisions
            <br />
            <span style={{ color: "#F6C100" }}>stratégiques éclairées ?</span>
          </h2>
          <p style={{
            color: palette.muted,
            fontSize: "18px",
            maxWidth: "500px",
            margin: "0 auto 2rem",
          }}>
            Rejoignez les décideurs tunisiens qui utilisent SDE pour piloter leur stratégie.
          </p>
          <button
            onClick={onGetStarted}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "linear-gradient(135deg, #6A1B9A, #F6C100)",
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
            Get Started <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}