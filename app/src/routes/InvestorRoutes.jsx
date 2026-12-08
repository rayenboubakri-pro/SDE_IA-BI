// app/src/routes/InvestorRoutes.jsx
import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { palette } from '../config/theme';

// Lazy loading
const InvestorDashboard = lazy(() => import('../components/investisseur/InvestorDashboard'));
const SmartEconomicDashboard = lazy(() => import('../components/investisseur/EconomicIntelligence/SmartEconomicDashboard'));
const ProjectEvaluation = lazy(() => import('../components/investisseur/ProjectEvaluation'));
const VeilleDashboard = lazy(() => import('../components/investisseur/VeilleEconomique/VeilleDashboard'));

// Composant de chargement
const LoadingScreen = () => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    background: palette.ink,
  }}>
    <div style={{
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      border: `3px solid ${palette.hairline}`,
      borderTopColor: palette.teal,
      animation: 'spin 0.8s linear infinite',
    }} />
    <p style={{ marginTop: '1rem', color: palette.muted }}>Chargement...</p>
  </div>
);

export default function InvestorRoutes() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/" element={<InvestorDashboard />} />
        <Route path="/economic" element={<SmartEconomicDashboard onBack={() => window.history.back()} />} />
        <Route path="/evaluation" element={<ProjectEvaluation onBack={() => window.history.back()} />} />
        <Route path="/veille" element={<VeilleDashboard onBack={() => window.history.back()} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Suspense>
  );
}