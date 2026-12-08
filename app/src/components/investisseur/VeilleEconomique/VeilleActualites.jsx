// app/src/components/investisseur/VeilleEconomique/VeilleActualites.jsx
import { useState, useEffect } from 'react';
import { Newspaper, Clock, ExternalLink, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { palette } from '../../../config/theme';
import veilleService from '../../../config/veilleService';

export default function VeilleActualites() {
  const [actualites, setActualites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActualites();
  }, []);

  const loadActualites = async () => {
    setLoading(true);
    try {
      const data = await veilleService.fetchActualites({ limit: 5 });
      setActualites(data);
    } catch (error) {
      console.error('Erreur actualités:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `${minutes} min`;
    if (hours < 24) return `${hours} h`;
    return `${days} j`;
  };

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: "8px",
      padding: "1.5rem",
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem',
      }}>
        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "16px",
          color: palette.paper,
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <Newspaper size={18} color={palette.teal} />
          Dernières actualités
        </h3>
        <span style={{
          fontSize: '9px',
          color: palette.muted,
        }}>
          {actualites.length} articles
        </span>
      </div>

      {loading ? (
        <div style={{
          textAlign: 'center',
          color: palette.muted,
          padding: '2rem',
          fontSize: '13px',
        }}>
          Chargement...
        </div>
      ) : actualites.length === 0 ? (
        <div style={{
          textAlign: 'center',
          color: palette.muted,
          padding: '2rem',
          fontSize: '13px',
        }}>
          Aucune actualité récente
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {actualites.slice(0, 5).map((item) => (
            <a
              key={item.id}
              href={item.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                padding: '0.75rem 1rem',
                borderRadius: '6px',
                border: `1px solid ${palette.hairline}`,
                textDecoration: 'none',
                background: 'rgba(255,255,255,0.02)',
                transition: 'all 0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = palette.teal;
                e.currentTarget.style.transform = 'translateX(2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'start',
                justifyContent: 'space-between',
                gap: '8px',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexWrap: 'wrap',
                  }}>
                    <span style={{ fontSize: '14px' }}>{item.icone || '📰'}</span>
                    <span style={{
                      fontSize: '12px',
                      color: palette.paper,
                      fontWeight: 500,
                      lineHeight: 1.4,
                    }}>
                      {item.titre}
                    </span>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginTop: '4px',
                    fontSize: '10px',
                    color: palette.muted,
                    flexWrap: 'wrap',
                  }}>
                    <span>{item.source}</span>
                    <span>•</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Clock size={10} />
                      {formatDate(item.date_publication)}
                    </span>
                    {item.sentiment && (
                      <>
                        <span>•</span>
                        <span style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px',
                          color: item.sentiment === 'positif' ? palette.positive : 
                                 item.sentiment === 'négatif' ? palette.negative : palette.muted,
                        }}>
                          {item.sentiment === 'positif' ? <TrendingUp size={10} /> : 
                           item.sentiment === 'négatif' ? <TrendingDown size={10} /> : 
                           <AlertCircle size={10} />}
                          {item.sentiment}
                        </span>
                      </>
                    )}
                    {item.secteurs && (
                      <>
                        <span>•</span>
                        <span style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px',
                          color: palette.muted,
                        }}>
                          {item.secteurs.slice(0, 2).join(', ')}
                          {item.secteurs.length > 2 && ` +${item.secteurs.length - 2}`}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                {item.url && item.url !== '#' && (
                  <ExternalLink size={12} color={palette.muted} style={{ flexShrink: 0, marginTop: '2px' }} />
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}