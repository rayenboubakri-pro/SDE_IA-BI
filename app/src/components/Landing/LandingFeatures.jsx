// app/src/components/Landing/LandingFeatures.jsx
import { TrendingUp, Target, Shield, BarChart3, Globe, Zap } from 'lucide-react';
import { palette } from '../../config/theme';

export default function LandingFeatures() {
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
      color: palette.positive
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
      color: palette.positive
    },
  ];

  return (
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
  );
}