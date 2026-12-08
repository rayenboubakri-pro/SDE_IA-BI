// app/src/components/Landing/LandingHeader.jsx
import { ArrowRight, Menu, X } from 'lucide-react';
import { palette } from '../../config/theme';

export default function LandingHeader({ isMenuOpen, setIsMenuOpen, onGetStarted }) {
  return (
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
      {/* Logo */}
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

      {/* Navigation Desktop */}
      <nav style={{
        display: "flex",
        alignItems: "center",
        gap: "2rem",
      }}>
        <a href="#features" style={{ color: palette.muted, textDecoration: "none", fontSize: "14px" }}>Fonctionnalités</a>
        <a href="#stats" style={{ color: palette.muted, textDecoration: "none", fontSize: "14px" }}>Impact</a>
        <a href="#testimonials" style={{ color: palette.muted, textDecoration: "none", fontSize: "14px" }}>Témoignages</a>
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
  );
}