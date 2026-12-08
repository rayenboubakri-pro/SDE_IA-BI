// app/src/config/theme.js
import { Building2, Briefcase, User, TrendingUp, Shield, Target, Rocket } from 'lucide-react';

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------
/** Convert a hex color to an rgba() string with the given opacity (0-1). */
export const alpha = (hex, a = 1) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const r = parseInt(full.substring(0, 2), 16);
  const g = parseInt(full.substring(2, 4), 16);
  const b = parseInt(full.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

/** Lighten/darken a hex color by a percentage (-100 to 100). */
export const shade = (hex, percent) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const num = parseInt(full, 16);
  const amt = Math.round(2.55 * percent);
  const r = Math.min(255, Math.max(0, (num >> 16) + amt));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
  return `#${(0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1)}`;
};

// ------------------------------------------------------------------
// Palette — identité stricte : violet, or, noir, blanc
// ------------------------------------------------------------------
export const palette = {
  // Couleurs de marque
  primary: '#6A1B9A',      // Violet — couleur principale
  primaryLight: '#9C27B0',
  primaryDark: '#4A148C',
  secondary: '#F6C100',    // Jaune / or — couleur secondaire
  secondaryLight: '#FFD54F',
  secondaryDark: '#F9A825',

  // Base noir & blanc
  black: '#000000',
  white: '#FFFFFF',

  // Neutres (dérivés du noir/blanc, pas de gris "hors marque")
  ink: '#000000',
  inkElevated: '#0C0C10',
  inkRaised: '#131318',
  paper: '#FFFFFF',
  muted: 'rgba(255,255,255,0.56)',
  faint: 'rgba(255,255,255,0.36)',
  hairline: 'rgba(255,255,255,0.08)',
  hairlineStrong: 'rgba(255,255,255,0.16)',

  // Teintes de marque (usage : fonds légers, badges, hovers)
  primarySoft: 'rgba(106,27,154,0.16)',
  secondarySoft: 'rgba(246,193,0,0.14)',

  // États (usage strictement fonctionnel — jamais décoratif)
  positive: '#22C55E',
  negative: '#F87171',
  warning: '#F6C100',
  info: '#6A1B9A',

  // Couleurs de texte pour boutons (NOUVEAU)
  textOnPrimary: '#FFFFFF',      // Texte sur fond violet
  textOnSecondary: '#000000',    // Texte sur fond or
  textOnDark: '#FFFFFF',          // Texte sur fond sombre
  textOnLight: '#000000',         // Texte sur fond clair
  textOnSuccess: '#FFFFFF',       // Texte sur fond vert
  textOnDanger: '#FFFFFF',        // Texte sur fond rouge
  textOnWarning: '#000000',       // Texte sur fond jaune

  // Gradients
  gradientPrimary: 'linear-gradient(135deg, #6A1B9A, #9C27B0)',
  gradientSecondary: 'linear-gradient(135deg, #F6C100, #FFD54F)',
  gradientDark: 'linear-gradient(160deg, #000000, #0C0C10)',
  gradientHero: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
  gradientGlow: 'linear-gradient(160deg, rgba(106,27,154,0.22), rgba(246,193,0,0.08))',

  // Couleurs spécifiques aux profils
  entreprise: '#6A1B9A',
  investisseur: '#F6C100',
  client: '#9C27B0',
};

// ------------------------------------------------------------------
// Surfaces sémantiques — pour ne plus jamais coder une couleur en dur
// ------------------------------------------------------------------
export const surfaces = {
  page: palette.ink,
  card: palette.inkElevated,
  cardRaised: palette.inkRaised,
  overlay: 'rgba(0,0,0,0.86)',
  border: palette.hairline,
  borderStrong: palette.hairlineStrong,
  textPrimary: palette.paper,
  textMuted: palette.muted,
  textFaint: palette.faint,
};

// ------------------------------------------------------------------
// Typographie — échelle modulaire (ratio ~1.2)
// ------------------------------------------------------------------
export const fonts = {
  primary: "'Space Grotesk', sans-serif",   // titres / display
  secondary: "'IBM Plex Sans', sans-serif", // texte courant
  mono: "'IBM Plex Mono', monospace",       // données, horodatage, code
};

export const type = {
  display: { fontFamily: fonts.primary, fontSize: '32px', fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.15 },
  h1: { fontFamily: fonts.primary, fontSize: '26px', fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.2 },
  h2: { fontFamily: fonts.primary, fontSize: '20px', fontWeight: 600, letterSpacing: '-0.005em', lineHeight: 1.25 },
  h3: { fontFamily: fonts.primary, fontSize: '15.5px', fontWeight: 600, lineHeight: 1.3 },
  body: { fontFamily: fonts.secondary, fontSize: '14px', fontWeight: 400, lineHeight: 1.6 },
  bodySmall: { fontFamily: fonts.secondary, fontSize: '12.5px', fontWeight: 400, lineHeight: 1.55 },
  caption: { fontFamily: fonts.secondary, fontSize: '11px', fontWeight: 500, lineHeight: 1.4 },
  mono: { fontFamily: fonts.mono, fontSize: '11px', fontWeight: 400, letterSpacing: '0.01em' },
};

// ------------------------------------------------------------------
// Espacement, rayons, ombres, mouvement — cohérence à l'échelle du produit
// ------------------------------------------------------------------
export const spacing = {
  xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px', xxl: '32px', xxxl: '48px',
};

export const radius = {
  sm: '8px',    // boutons, champs
  md: '10px',   // pastilles d'icônes
  lg: '14px',   // cartes
  xl: '18px',   // panneaux, modales
  pill: '999px',
};

export const shadow = {
  sm: '0 4px 12px rgba(0,0,0,0.35)',
  md: '0 12px 30px rgba(0,0,0,0.45)',
  lg: '0 20px 50px rgba(0,0,0,0.55)',
  glowPrimary: `0 0 0 1px ${alpha(palette.primary, 0.4)}, 0 8px 24px ${alpha(palette.primary, 0.25)}`,
  glowSecondary: `0 0 0 1px ${alpha(palette.secondary, 0.4)}, 0 8px 24px ${alpha(palette.secondary, 0.25)}`,
};

export const motion = {
  fast: '0.15s ease',
  base: '0.2s cubic-bezier(0.16,1,0.3,1)',
  slow: '0.5s cubic-bezier(0.16,1,0.3,1)',
  spring: '0.35s cubic-bezier(0.34,1.56,0.64,1)',
};

export const breakpoints = {
  mobile: '480px',
  tablet: '860px',
  desktop: '1200px',
  wide: '1360px',
};

export const zIndex = {
  header: 100,
  dropdown: 200,
  modal: 300,
  toast: 400,
};

// ------------------------------------------------------------------
// Profils utilisateur
// ------------------------------------------------------------------
export const profiles = {
  entreprise: {
    key: 'entreprise',
    label: 'Entreprise',
    pitch: 'Pilotez votre stratégie, analysez vos concurrents et développez votre entreprise',
    subtitle: 'Dashboard complet : concurrents, santé, IA, régions, croissance',
    color: palette.primary,
    colorText: palette.textOnPrimary,   // ✅ Blanc sur violet
    icon: Building2,
    cta: 'Accéder au dashboard Entreprise',
    description: 'Pour les entreprises qui veulent piloter leur stratégie et surveiller leurs concurrents.',
    gradient: palette.gradientPrimary,
  },
  investisseur: {
    key: 'investisseur',
    label: 'Investisseur',
    pitch: "Identification d'opportunités, scoring risque / rendement & due diligence",
    subtitle: "Analyse d'opportunités",
    color: palette.secondary,
    colorText: palette.textOnSecondary,  // ✅ Noir sur or
    icon: Briefcase,
    cta: 'Accéder à ma vue Investisseur',
    description: "Pour les investisseurs qui cherchent les meilleures opportunités en Tunisie.",
    gradient: palette.gradientSecondary,
  },
  client: {
    key: 'client',
    label: 'Client',
    pitch: 'Accédez à vos projets digitaux, suivez vos budgets et gérez vos demandes',
    subtitle: 'Gestion de projets digitaux',
    color: '#9C27B0',
    colorText: palette.textOnPrimary,    // ✅ Blanc sur violet
    icon: User,
    cta: 'Accéder à mon espace client',
    description: 'Pour les clients qui souhaitent suivre leurs projets digitaux et budgets.',
    gradient: 'linear-gradient(135deg, #7B1FA2, #9C27B0)',
  },
};

// ------------------------------------------------------------------
// Marque
// ------------------------------------------------------------------
export const brand = {
  name: 'SDE',
  fullName: 'Strategic Decision Engine',
  tagline: "L'intelligence stratégique pour la Tunisie",
  logo: '/img/logo.png',
  favicon: '/img/favicon.ico',
};

// ------------------------------------------------------------------
// Icônes de statut réutilisables (à combiner avec lucide-react côté composant)
// ------------------------------------------------------------------
export const statusTokens = {
  completed: { color: palette.positive, label: 'Terminé' },
  warning: { color: palette.negative, label: 'Alerte' },
  info: { color: palette.secondary, label: 'Info' },
  pending: { color: palette.muted, label: 'En attente' },
};

// ------------------------------------------------------------------
// Styles d'usage courant, prêts à consommer par les composants
// ------------------------------------------------------------------
export const commonStyles = {
  card: {
    background: surfaces.card,
    borderRadius: radius.lg,
    border: `1px solid ${surfaces.border}`,
    color: surfaces.textPrimary,   // ✅ Texte blanc par défaut
  },
  iconButton: {
    padding: '7px 9px',
    borderRadius: radius.sm,
    border: `1px solid ${surfaces.border}`,
    background: 'transparent',
    color: surfaces.textMuted,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  primaryButton: {
    border: 'none',
    borderRadius: radius.sm,
    background: palette.secondary,
    color: palette.textOnSecondary,   // ✅ Noir sur or — reste visible
    fontWeight: 600,
    cursor: 'pointer',
    transition: `transform ${motion.fast}`,
  },
  // NOUVEAU : Bouton violet
  violetButton: {
    border: 'none',
    borderRadius: radius.sm,
    background: palette.primary,
    color: palette.textOnPrimary,   // ✅ Blanc sur violet
    fontWeight: 600,
    cursor: 'pointer',
    transition: `transform ${motion.fast}`,
  },
  // NOUVEAU : Bouton secondaire (ghost sur fond sombre)
  ghostButton: {
    border: `1px solid ${surfaces.border}`,
    borderRadius: radius.sm,
    background: 'transparent',
    color: surfaces.textPrimary,   // ✅ Blanc
    fontWeight: 500,
    cursor: 'pointer',
    transition: `border-color ${motion.fast}, background ${motion.fast}`,
  },
  // NOUVEAU : Bouton danger
  dangerButton: {
    border: 'none',
    borderRadius: radius.sm,
    background: palette.negative,
    color: palette.textOnDanger,   // ✅ Blanc sur rouge
    fontWeight: 600,
    cursor: 'pointer',
  },
  // NOUVEAU : Bouton succès
  successButton: {
    border: 'none',
    borderRadius: radius.sm,
    background: palette.positive,
    color: palette.textOnSuccess,   // ✅ Blanc sur vert
    fontWeight: 600,
    cursor: 'pointer',
  },
  // NOUVEAU : Texte sur fond sombre
  textOnDark: {
    color: surfaces.textPrimary,
  },
  // NOUVEAU : Texte muted
  textMuted: {
    color: surfaces.textMuted,
  },
  focusRing: {
    outline: `2px solid ${palette.secondary}`,
    outlineOffset: '2px',
  },
};

export default {
  palette,
  surfaces,
  fonts,
  type,
  spacing,
  radius,
  shadow,
  motion,
  breakpoints,
  zIndex,
  profiles,
  brand,
  statusTokens,
  commonStyles,
  alpha,
  shade,
};