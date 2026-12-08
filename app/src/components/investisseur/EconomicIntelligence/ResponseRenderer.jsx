// app/src/components/investisseur/EconomicIntelligence/ResponseRenderer.jsx
import React, { useState } from 'react';
import {
  ThumbsUp, AlertTriangle, Lightbulb, Target, Rocket,
  ChevronDown, ChevronUp, Quote, BookOpen, Info,
  TrendingUp, BarChart3, Sparkles, CheckCircle2,
  DollarSign, Building2, Users, MapPin, Zap
} from 'lucide-react';
import { palette } from '../../../config/theme';

/**
 * RENDU INTELLIGENT DES RÉPONSES IA
 * Détecte automatiquement la structure et affiche les sections élégamment
 */

// Configuration des sections
const SECTION_CONFIGS = [
  {
    key: 'synthese',
    title: 'Synthèse',
    subtitle: 'Résumé exécutif',
    icon: Quote,
    color: '#A78BFA',
    bg: 'rgba(167, 139, 250, 0.06)',
    border: 'rgba(167, 139, 250, 0.25)',
    keywords: ['synthèse', 'synthese', 'résumé', 'resume', 'introduction', 'contexte', 'overview'],
  },
  {
    key: 'points_forts',
    title: 'Points Forts',
    subtitle: 'Atouts identifiés',
    icon: ThumbsUp,
    color: '#22C55E',
    bg: 'rgba(34, 197, 94, 0.06)',
    border: 'rgba(34, 197, 94, 0.25)',
    keywords: ['points forts', 'point fort', 'atouts', 'avantages', 'forces', 'opportunités', 'opportunites', 'forces', 'pros'],
  },
  {
    key: 'risques',
    title: 'Risques Identifiés',
    subtitle: 'Points de vigilance',
    icon: AlertTriangle,
    color: '#F87171',
    bg: 'rgba(248, 113, 113, 0.06)',
    border: 'rgba(248, 113, 113, 0.25)',
    keywords: ['risques', 'risque', 'menaces', 'danger', 'faiblesses', 'limites', 'contraintes', 'défis', 'defis', 'cons', 'inconvénients', 'inconvenients'],
  },
  {
    key: 'recommandations',
    title: 'Recommandations',
    subtitle: 'Actions prioritaires',
    icon: Lightbulb,
    color: '#F6C100',
    bg: 'rgba(246, 193, 0, 0.06)',
    border: 'rgba(246, 193, 0, 0.25)',
    keywords: ['recommandations', 'recommandation', 'conseils', 'suggestions', 'actions', 'préconisations', 'preconisations', 'conseil'],
  },
  {
    key: 'strategie',
    title: 'Stratégie',
    subtitle: 'Plan d\'action',
    icon: Target,
    color: '#A78BFA',
    bg: 'rgba(167, 139, 250, 0.06)',
    border: 'rgba(167, 139, 250, 0.25)',
    keywords: ['stratégie', 'strategie', 'plan', 'approche', 'méthode', 'methode'],
  },
  {
    key: 'prochaines_etapes',
    title: 'Prochaines Étapes',
    subtitle: 'Roadmap',
    icon: Rocket,
    color: '#3B82F6',
    bg: 'rgba(59, 130, 246, 0.06)',
    border: 'rgba(59, 130, 246, 0.25)',
    keywords: ['prochaines étapes', 'prochaines etapes', 'prochaine étape', 'prochaine etape', 'roadmap', 'next steps', 'étapes suivantes'],
  },
  {
    key: 'tendances',
    title: 'Tendances',
    subtitle: 'Évolutions observées',
    icon: TrendingUp,
    color: '#22D3EE',
    bg: 'rgba(34, 211, 238, 0.06)',
    border: 'rgba(34, 211, 238, 0.25)',
    keywords: ['tendances', 'tendance', 'évolution', 'evolution', 'dynamique', 'perspectives'],
  },
  {
    key: 'donnees',
    title: 'Données Clés',
    subtitle: 'Chiffres importants',
    icon: BarChart3,
    color: '#EC4899',
    bg: 'rgba(236, 72, 153, 0.06)',
    border: 'rgba(236, 72, 153, 0.25)',
    keywords: ['données', 'donnees', 'chiffres', 'statistiques', 'key figures', 'chiffres clés', 'metrics'],
  },
];

/**
 * Parser robuste — détecte les sections dans n'importe quel format
 */
function parseResponse(text) {
  if (!text || typeof text !== 'string') {
    return { sections: [], raw: '' };
  }

  // Normaliser : forcer un "##" devant les titres détectables
  let normalized = text;

  // Détecter les titres précédés de ##, ###, etc.
  normalized = normalized.replace(/^(#{1,6})\s+(.+)$/gm, (match, hashes, title) => `## ${title}`);

  // Détecter les titres gras sur ligne seule : **Titre**
  normalized = normalized.replace(/^\*\*([^*\n]+)\*\*\s*:?\s*$/gm, '## $1');

  // Détecter les émojis + texte en début de ligne
  normalized = normalized.replace(
    /^(✅|⚠️|💡|📊|🎯|📈|📉|🚀|💰|🔍|📌|⭐|🏆|🎓|⚡|🌍|🛡️|🎨|🔧|💼|📋|🔑|💎|🎁)\s*(.+)$/gm,
    (match, emoji, rest) => {
      // Si le reste ressemble à un titre court (< 60 caractères, pas de ponctuation finale)
      if (rest.length < 60 && !/[.!?]$/.test(rest.trim())) {
        return `## ${emoji} ${rest}`;
      }
      return match;
    }
  );

  const lines = normalized.split('\n').map(l => l.trim());
  const sections = [];
  let currentSection = null;

  lines.forEach((line) => {
    if (!line) return;

    // Détecter un titre de section
    if (line.startsWith('## ')) {
      const rawTitle = line.replace(/^##\s+/, '').trim();
      const cleanTitle = rawTitle
        .replace(/[✅⚠️💡📊🎯📈📉🚀💰🔍📌⭐🏆🎓⚡🌍🛡️🎨🔧💼📋🔑💎🎁]/g, '')
        .replace(/[:•\-–—]\s*$/, '')
        .trim()
        .toLowerCase();

      // Chercher la config correspondante
      const config = SECTION_CONFIGS.find(cfg =>
        cfg.keywords.some(kw => cleanTitle.includes(kw) || kw.includes(cleanTitle))
      );

      if (config) {
        const existing = sections.find(s => s.key === config.key);
        if (existing) {
          currentSection = existing;
        } else {
          currentSection = { ...config, items: [], text: '' };
          sections.push(currentSection);
        }
      } else {
        // Section personnalisée
        currentSection = {
          key: `custom_${sections.length}`,
          title: rawTitle,
          subtitle: 'Section',
          icon: Info,
          color: '#6A1B9A',
          bg: 'rgba(106, 27, 154, 0.06)',
          border: 'rgba(106, 27, 154, 0.25)',
          items: [],
          text: '',
        };
        sections.push(currentSection);
      }
      return;
    }

    // Pas de section courante → créer une section "Général" implicite
    if (!currentSection) {
      currentSection = {
        key: `gen_${sections.length}`,
        title: 'Analyse',
        subtitle: 'Contenu',
        icon: Sparkles,
        color: '#6A1B9A',
        bg: 'rgba(106, 27, 154, 0.06)',
        border: 'rgba(106, 27, 154, 0.25)',
        items: [],
        text: '',
      };
      sections.push(currentSection);
    }

    // Nettoyer la ligne
    const isListItem = /^[-*•→]\s+/.test(line) || /^\d+[\.\)]\s+/.test(line);
    const cleaned = line
      .replace(/^[-*•→]\s+/, '')
      .replace(/^\d+[\.\)]\s+/, '')
      .replace(/^\*\*(.+)\*\*$/, '$1')
      .replace(/^\*(.+)\*$/, '$1')
      .replace(/^__(.+)__$/, '$1')
      .trim();

    if (!cleaned) return;

    if (isListItem) {
      currentSection.items.push(cleaned);
    } else if (currentSection.key === 'synthese' || (!currentSection.items.length && !currentSection.text)) {
      currentSection.text += (currentSection.text ? ' ' : '') + cleaned;
    } else if (cleaned.length < 250) {
      // Phrase courte → item
      currentSection.items.push(cleaned);
    } else {
      // Phrase longue → texte
      currentSection.text += (currentSection.text ? ' ' : '') + cleaned;
    }
  });

  return {
    sections: sections.filter(s => s.items.length > 0 || s.text),
    raw: text,
  };
}

/**
 * Composant principal
 */
export default function ResponseRenderer({ text }) {
  const parsed = parseResponse(text);
  const [expandedSections, setExpandedSections] = useState(() => {
    const initial = {};
    parsed.sections.forEach(s => { initial[s.key] = true; });
    return initial;
  });
  const [showRaw, setShowRaw] = useState(false);

  const toggleSection = (key) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Aucune section détectée → afficher en texte brut
  if (parsed.sections.length === 0) {
    return (
      <div style={{
        fontSize: '13.5px',
        lineHeight: 1.75,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        color: palette.paper,
      }}>
        {text}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {parsed.sections.map((section) => {
        const Icon = section.icon;
        const isExpanded = expandedSections[section.key];
        const itemCount = section.items.length;

        return (
          <div
            key={section.key}
            style={{
              borderRadius: '12px',
              background: section.bg,
              border: `1px solid ${section.border}`,
              overflow: 'hidden',
              transition: 'all 0.3s ease',
            }}
          >
            <button
              onClick={() => toggleSection(section.key)}
              style={{
                width: '100%',
                padding: '0.85rem 1.1rem',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  background: `${section.color}20`,
                  border: `1px solid ${section.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={17} color={section.color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '13.5px',
                    fontWeight: 700,
                    color: palette.paper,
                    marginBottom: '2px',
                  }}>
                    {section.title}
                  </div>
                  <div style={{ fontSize: '10.5px', color: palette.muted }}>
                    {section.subtitle}
                    {itemCount > 0 && ` • ${itemCount} élément${itemCount > 1 ? 's' : ''}`}
                  </div>
                </div>
              </div>
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                background: 'rgba(0,0,0,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: section.color,
                transition: 'transform 0.3s ease',
                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                flexShrink: 0,
              }}>
                {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </div>
            </button>

            {isExpanded && (
              <div style={{
                padding: '0 1.1rem 1.1rem',
                borderTop: `1px solid ${section.border}`,
              }}>
                <div style={{
                  paddingTop: '0.85rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}>
                  {section.text && (
                    <div style={{
                      fontSize: '12.5px',
                      color: palette.paper,
                      lineHeight: 1.7,
                      paddingLeft: '4px',
                      fontStyle: section.key === 'synthese' ? 'italic' : 'normal',
                    }}>
                      {section.text}
                    </div>
                  )}

                  {section.items.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(0, 0, 0, 0.15)',
                        borderLeft: `3px solid ${section.color}`,
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.25)';
                        e.currentTarget.style.transform = 'translateX(3px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.15)';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: `${section.color}20`,
                        color: section.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        fontWeight: 700,
                        flexShrink: 0,
                        marginTop: '1px',
                      }}>
                        {idx + 1}
                      </div>
                      <span style={{
                        fontSize: '12.5px',
                        color: palette.paper,
                        lineHeight: 1.65,
                        flex: 1,
                        wordBreak: 'break-word',
                      }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Bouton pour voir la réponse brute */}
      <button
        onClick={() => setShowRaw(!showRaw)}
        style={{
          padding: '8px 12px',
          borderRadius: '8px',
          border: `1px solid ${palette.hairline}`,
          background: 'rgba(255,255,255,0.02)',
          color: palette.muted,
          cursor: 'pointer',
          fontSize: '10.5px',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          transition: 'all 0.3s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = palette.primary;
          e.currentTarget.style.color = palette.paper;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = palette.hairline;
          e.currentTarget.style.color = palette.muted;
        }}
      >
        <BookOpen size={11} />
        {showRaw ? 'Masquer' : 'Afficher'} le texte complet
      </button>

      {showRaw && (
        <div style={{
          marginTop: '0.5rem',
          padding: '0.85rem',
          borderRadius: '8px',
          background: 'rgba(0, 0, 0, 0.2)',
          border: `1px solid ${palette.hairline}`,
          fontSize: '12px',
          color: palette.muted,
          lineHeight: 1.7,
          whiteSpace: 'pre-wrap',
          maxHeight: '400px',
          overflowY: 'auto',
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          {text}
        </div>
      )}
    </div>
  );
}