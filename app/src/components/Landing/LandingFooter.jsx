// app/src/components/Landing/LandingFooter.jsx
import { palette } from '../../config/theme';

export default function LandingFooter() {
  return (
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
  );
}