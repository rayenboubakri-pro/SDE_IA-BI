// app/src/components/investisseur/EconomicIntelligence/styles.js
import { palette } from '../../../config/theme';

export const cardStyle = {
  background: palette.inkElevated,
  border: `1px solid ${palette.hairline}`,
  borderRadius: "8px",
  padding: "1.5rem",
};

export const glowEffect = {
  boxShadow: `0 0 30px rgba(45, 212, 191, 0.05)`,
  transition: 'all 0.3s ease',
};

export const gradientBg = {
  background: `linear-gradient(135deg, rgba(45, 212, 191, 0.05), rgba(124, 58, 237, 0.05))`,
};