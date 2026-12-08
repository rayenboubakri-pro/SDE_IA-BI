// app/src/components/Landing/LandingStats.jsx
import { MapPin, Globe, Brain, Building2 } from 'lucide-react';
import { palette } from '../../config/theme';

export default function LandingStats() {
  const stats = [
    { value: "24", label: "Gouvernorats analysés", icon: MapPin },
    { value: "50+", label: "Sources de données", icon: Globe },
    { value: "92%", label: "Précision IA", icon: Brain },
    { value: "10+", label: "Secteurs économiques", icon: Building2 },
  ];

  return (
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
  );
}