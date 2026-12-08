// Dans HomeScreen.jsx - Modifiez le bouton principal
<button
  onClick={() => {
    // Ouvrir l'évaluation de projet
    window.location.href = '#evaluation';
    // Ou utiliser un state pour afficher le composant
  }}
  style={{
    marginTop: "1.5rem",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    background: profile.color,
    color: profile.colorText,
    border: "none",
    borderRadius: "3px",
    padding: "12px",
    fontSize: "13px",
    fontWeight: 500,
    fontFamily: "'Space Grotesk', sans-serif",
    cursor: "pointer",
  }}
>
  Évaluer un projet <ArrowRight size={14} />
</button>