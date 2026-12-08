// app/src/components/Layout/index.jsx
import { useState, useEffect } from 'react';
import { palette } from '../../config/theme';
import Header from './Header';

export default function Layout({ 
  children, 
  profileKey, 
  userProfile, 
  onLogout, 
  onNavigate, 
  currentView 
}) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: palette.ink,
      color: palette.paper,
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      {/* Header fixe avec ticker et navigation */}
      <Header 
        profileKey={profileKey}
        userProfile={userProfile}
        onLogout={onLogout}
        onNavigate={onNavigate}
        currentView={currentView}
        time={time}
      />

      {/* Contenu principal */}
      <main style={{
        padding: '1.5rem',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        {children}
      </main>
    </div>
  );
}