// app/src/components/investisseur/EconomicIntelligence/NLPQuery.jsx
import { useState, useRef, useEffect } from 'react';
import {
  MessageSquare, Send, Loader, Brain,
  Zap, Clock, CheckCircle, AlertCircle,
  RefreshCw, ChevronDown, ChevronUp,
  Globe, BarChart3, Database, Copy,
  Sparkles, TrendingUp, Lightbulb, Target,
  User, Bot, Wand2, BookOpen
} from 'lucide-react';
import { palette } from '../../../config/theme';
import aiIntelligenceService from '../../../config/aiIntelligenceService';
import aiQuestionsService from '../../../services/aiQuestionsService';
import ResponseRenderer from './ResponseRenderer';

// Questions suggérées avec catégories
const SUGGESTED_QUESTIONS = [
  { text: 'Quels secteurs ont le plus fort potentiel en Tunisie ?', icon: TrendingUp, color: '#22C55E' },
  { text: 'Meilleures régions pour investir ?', icon: Target, color: '#F6C100' },
  { text: 'Évolution du marché TIC en Tunisie ?', icon: BarChart3, color: '#3B82F6' },
  { text: 'Risques dans le secteur énergie ?', icon: AlertCircle, color: '#F87171' },
  { text: 'Tendances économiques 2026-2027 ?', icon: Lightbulb, color: '#A78BFA' },
];

export default function NLPQuery({ onQuery, sector = 'all', region = 'Tunisia' }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [copied, setCopied] = useState(false);
  const [responseTime, setResponseTime] = useState(null);
  const [savedToDb, setSavedToDb] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  const handleAsk = async () => {
    if (!question.trim() || loading) return;

    setLoading(true);
    setAnswer(null);
    setResponseTime(null);
    setSavedToDb(false);
    setSaveError(null);

    const currentQuestion = question.trim();
    const startTime = Date.now();

    try {
      const response = await aiIntelligenceService.askNaturalLanguage(currentQuestion, {
        sector: sector || 'all',
        region: region || 'Tunisia'
      });

      setResponseTime(Date.now() - startTime);

      const formattedAnswer = {
        response: response.answer || 'Aucune réponse.',
        confidence: response.confidence || 80,
        model: response.source || 'IA',
        isRateLimited: response.isRateLimited || false,
        error: response.error || false,
        isSimulation: response.isSimulation || false
      };

      setAnswer(formattedAnswer);
      setHistory(prev => [...prev, {
        question: currentQuestion,
        answer: formattedAnswer,
        timestamp: new Date()
      }]);

      try {
        const saveResult = await aiQuestionsService.saveQuestionAnswer(
          currentQuestion,
          formattedAnswer.response
        );

        if (saveResult.success) {
          setSavedToDb(true);
          setTimeout(() => setSavedToDb(false), 3000);
        } else {
          setSaveError(saveResult.error);
        }
      } catch (saveError) {
        setSaveError(saveError.message);
      }

      if (onQuery) onQuery(formattedAnswer);

    } catch (error) {
      console.error('Erreur NLP:', error);
      const errorAnswer = {
        response: '⚠️ Erreur. Veuillez réessayer.',
        error: true,
        confidence: 0
      };
      setAnswer(errorAnswer);

      try {
        await aiQuestionsService.saveQuestionAnswer(
          currentQuestion,
          'Erreur: ' + (error.message || 'Erreur inconnue')
        );
      } catch (saveError) {
        console.error('Erreur sauvegarde:', saveError);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  const handleSuggestion = (text) => {
    setQuestion(text);
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 100);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearChat = () => {
    setHistory([]);
    setAnswer(null);
    setQuestion('');
    setSavedToDb(false);
    setSaveError(null);
  };

  const formatTime = (ms) => ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(2)}s`;

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: '16px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      minHeight: '500px',
    }}>
      {/* ========== HEADER PREMIUM ========== */}
      <div style={{
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(106, 27, 154, 0.12), rgba(246, 193, 0, 0.06))',
        borderBottom: `1px solid ${palette.hairline}`,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Effet décoratif */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(106, 27, 154, 0.15), transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          position: 'relative',
          zIndex: 1,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(106, 27, 154, 0.35)',
              position: 'relative',
            }}>
              <Brain size={24} color="white" />
              <div style={{
                position: 'absolute',
                bottom: '-2px',
                right: '-2px',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: '#22C55E',
                border: '2px solid ' + palette.inkElevated,
              }} />
            </div>
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '2px',
              }}>
                <h3 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '17px',
                  fontWeight: 700,
                  color: palette.paper,
                  margin: 0,
                }}>
                  Assistant IA Économique
                </h3>
                <span style={{
                  fontSize: '9px',
                  padding: '3px 10px',
                  borderRadius: '12px',
                  background: 'rgba(34, 197, 94, 0.15)',
                  color: '#22C55E',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <span style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: '#22C55E',
                    animation: 'pulse 2s infinite',
                  }} />
                  EN LIGNE
                </span>
              </div>
              <div style={{
                fontSize: '11px',
                color: palette.muted,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <Zap size={11} color="#F6C100" />
                <span>Powered by Groq</span>
                <span style={{ color: palette.textFaint }}>•</span>
                <span>Réponses en temps réel</span>
              </div>
            </div>
          </div>

          {history.length > 0 && (
            <button
              onClick={clearChat}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'rgba(255,255,255,0.03)',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '11px',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#F87171';
                e.currentTarget.style.color = '#F87171';
                e.currentTarget.style.background = 'rgba(248, 113, 113, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = palette.hairline;
                e.currentTarget.style.color = palette.muted;
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
              }}
            >
              <RefreshCw size={12} />
              Effacer
            </button>
          )}
        </div>
      </div>

      {/* ========== CORPS ========== */}
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Questions suggérées */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{
            fontSize: '10px',
            color: palette.textFaint,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            fontWeight: 700,
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <Wand2 size={11} />
            Questions suggérées
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {SUGGESTED_QUESTIONS.map((q, i) => {
              const Icon = q.icon;
              return (
                <button
                  key={i}
                  onClick={() => handleSuggestion(q.text)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '20px',
                    border: `1px solid ${palette.hairline}`,
                    background: 'rgba(255,255,255,0.02)',
                    color: palette.muted,
                    cursor: 'pointer',
                    fontSize: '11px',
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    transition: 'all 0.25s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = q.color;
                    e.currentTarget.style.color = q.color;
                    e.currentTarget.style.background = `${q.color}10`;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = palette.hairline;
                    e.currentTarget.style.color = palette.muted;
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Icon size={12} color={q.color} />
                  {q.text}
                </button>
              );
            })}
          </div>
        </div>

        {/* Input */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem' }}>
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 16px',
            borderRadius: '12px',
            border: `2px solid ${palette.hairline}`,
            background: palette.ink,
            transition: 'border-color 0.3s, box-shadow 0.3s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = '#6A1B9A';
            e.currentTarget.style.boxShadow = '0 0 0 4px rgba(106, 27, 154, 0.15)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = palette.hairline;
            e.currentTarget.style.boxShadow = 'none';
          }}>
            <MessageSquare size={18} color={palette.muted} />
            <input
              ref={inputRef}
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Posez votre question sur l'économie tunisienne..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: palette.paper,
                fontSize: '13.5px',
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
              disabled={loading}
            />
            {question && (
              <button
                onClick={() => setQuestion('')}
                style={{
                  padding: '2px 6px',
                  borderRadius: '4px',
                  border: 'none',
                  background: 'transparent',
                  color: palette.muted,
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                ✕
              </button>
            )}
          </div>
          <button
            onClick={handleAsk}
            disabled={loading || !question.trim()}
            style={{
              padding: '12px 24px',
              borderRadius: '12px',
              border: 'none',
              background: loading || !question.trim()
                ? palette.hairline
                : 'linear-gradient(135deg, #6A1B9A, #F6C100)',
              color: loading || !question.trim() ? palette.muted : 'white',
              cursor: loading || !question.trim() ? 'default' : 'pointer',
              opacity: loading || !question.trim() ? 0.6 : 1,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '13px',
              transition: 'all 0.3s',
              boxShadow: loading || !question.trim()
                ? 'none'
                : '0 4px 20px rgba(106, 27, 154, 0.3)',
            }}
            onMouseEnter={(e) => {
              if (!loading && question.trim()) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(106, 27, 154, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = loading || !question.trim()
                ? 'none'
                : '0 4px 20px rgba(106, 27, 154, 0.3)';
            }}
          >
            {loading ? <Loader size={18} className="spin" /> : <Send size={18} />}
            {loading ? 'Analyse...' : 'Envoyer'}
          </button>
        </div>

        {/* Loading state */}
        {loading && !answer && (
          <div style={{
            padding: '2.5rem 1.5rem',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, rgba(106, 27, 154, 0.06), rgba(246, 193, 0, 0.03))',
            border: `1px solid rgba(106, 27, 154, 0.15)`,
            textAlign: 'center',
            marginBottom: '1rem',
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              margin: '0 auto 1rem',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'float 2s ease-in-out infinite',
            }}>
              <Brain size={28} color="white" />
            </div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '15px',
              fontWeight: 700,
              color: palette.paper,
              marginBottom: '6px',
            }}>
              Analyse en cours
            </div>
            <div style={{ fontSize: '12px', color: palette.muted }}>
              L'IA prépare votre réponse...
            </div>
            <div style={{
              maxWidth: '200px',
              margin: '1rem auto 0',
              height: '3px',
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '2px',
              overflow: 'hidden',
            }}>
              <div style={{
                height: '100%',
                width: '40%',
                background: 'linear-gradient(90deg, #6A1B9A, #F6C100)',
                borderRadius: '2px',
                animation: 'loading-bar 2s ease-in-out infinite',
              }} />
            </div>
          </div>
        )}

        {/* Réponse */}
        {answer && (
          <div style={{
            padding: '1.25rem',
            borderRadius: '14px',
            background: answer.error
              ? 'rgba(248, 113, 113, 0.05)'
              : answer.isRateLimited
                ? 'rgba(251, 191, 36, 0.05)'
                : 'linear-gradient(135deg, rgba(106, 27, 154, 0.08), rgba(246, 193, 0, 0.03))',
            border: `1px solid ${
              answer.error ? 'rgba(248, 113, 113, 0.3)'
              : answer.isRateLimited ? 'rgba(251, 191, 36, 0.3)'
              : 'rgba(106, 27, 154, 0.2)'
            }`,
            marginBottom: '1rem',
            animation: 'fadeIn 0.4s ease',
            flex: 1,
            overflow: 'auto',
            maxHeight: '400px',
            position: 'relative',
          }}>
            {/* Header de réponse */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: `1px solid ${palette.hairline}`,
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  background: answer.error
                    ? 'rgba(248, 113, 113, 0.15)'
                    : answer.isRateLimited
                      ? 'rgba(251, 191, 36, 0.15)'
                      : 'linear-gradient(135deg, #6A1B9A, #F6C100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {answer.error ? (
                    <AlertCircle size={16} color="#F87171" />
                  ) : answer.isRateLimited ? (
                    <Clock size={16} color="#FBBF24" />
                  ) : (
                    <Sparkles size={16} color="white" />
                  )}
                </div>
                <div>
                  <div style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '13px',
                    fontWeight: 700,
                    color: palette.paper,
                  }}>
                    {answer.error ? 'Erreur' : answer.isRateLimited ? 'Limite atteinte' : 'Réponse IA'}
                  </div>
                  <div style={{
                    fontSize: '10px',
                    color: palette.muted,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexWrap: 'wrap',
                  }}>
                    {!answer.error && !answer.isRateLimited && (
                      <>
                        <span style={{
                          color: '#22C55E',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px',
                          fontWeight: 600,
                        }}>
                          <CheckCircle size={10} />
                          {answer.confidence || 80}% confiance
                        </span>
                        {responseTime && (
                          <>
                            <span style={{ color: palette.textFaint }}>•</span>
                            <span style={{
                              color: '#F6C100',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '3px',
                            }}>
                              <Zap size={10} />
                              {formatTime(responseTime)}
                            </span>
                          </>
                        )}
                        {answer.model && (
                          <>
                            <span style={{ color: palette.textFaint }}>•</span>
                            <span>{answer.model}</span>
                          </>
                        )}
                        {savedToDb && (
                          <>
                            <span style={{ color: palette.textFaint }}>•</span>
                            <span style={{
                              color: '#22C55E',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '3px',
                            }}>
                              <Database size={10} />
                              Sauvegardé
                            </span>
                          </>
                        )}
                        {saveError && (
                          <>
                            <span style={{ color: palette.textFaint }}>•</span>
                            <span style={{
                              color: '#F87171',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '3px',
                            }}>
                              <AlertCircle size={10} />
                              Non sauvegardé
                            </span>
                          </>
                        )}
                      </>
                    )}
                    {answer.isRateLimited && (
                      <span style={{ color: '#FBBF24' }}>⏳ Limite de requêtes</span>
                    )}
                    {answer.error && (
                      <span style={{ color: '#F87171' }}>⚠️ Échec de la requête</span>
                    )}
                    {answer.isSimulation && (
                      <span style={{ color: '#FBBF24' }}>🔧 Simulation</span>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(answer.response)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: `1px solid ${palette.hairline}`,
                  background: 'rgba(255,255,255,0.03)',
                  color: palette.muted,
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = palette.paper;
                  e.currentTarget.style.color = palette.paper;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = palette.hairline;
                  e.currentTarget.style.color = palette.muted;
                }}
              >
                {copied ? <CheckCircle size={12} /> : <Copy size={12} />}
                {copied ? 'Copié !' : 'Copier'}
              </button>
            </div>

           
{/* Contenu de la réponse — rendu structuré si possible */}
{answer.error || answer.isRateLimited ? (
  <div style={{
    color: answer.error ? '#F87171' : '#FBBF24',
    fontSize: '13.5px',
    lineHeight: 1.75,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  }}>
    {answer.response || 'Aucune réponse'}
  </div>
) : (
  <ResponseRenderer text={answer.response || 'Aucune réponse'} />
)}  </div>
        )}

        {/* Historique */}
        {history.length > 1 && (
          <div style={{
            marginTop: 'auto',
            paddingTop: '1rem',
            borderTop: `1px solid ${palette.hairline}`,
          }}>
            <button
              onClick={() => setShowHistory(!showHistory)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '8px',
                border: `1px solid ${palette.hairline}`,
                background: 'rgba(255,255,255,0.02)',
                color: palette.muted,
                cursor: 'pointer',
                fontSize: '11px',
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontWeight: 500,
                transition: 'all 0.3s',
                width: '100%',
                justifyContent: 'center',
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
              <BookOpen size={12} />
              {showHistory ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              {history.length} échange{history.length > 1 ? 's' : ''} précédent{history.length > 1 ? 's' : ''}
            </button>

            {showHistory && (
              <div style={{
                marginTop: '0.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                maxHeight: '200px',
                overflowY: 'auto',
              }}>
                {history.slice(0, -1).reverse().slice(0, 5).map((item, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setQuestion(item.question);
                      setAnswer(item.answer);
                    }}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(255,255,255,0.02)',
                      border: `1px solid ${palette.hairline}`,
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = palette.primary;
                      e.currentTarget.style.background = 'rgba(106, 27, 154, 0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = palette.hairline;
                      e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                    }}
                  >
                    <User size={12} color={palette.primary} style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: '11.5px',
                        color: palette.paper,
                        fontWeight: 500,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}>
                        {item.question}
                      </div>
                      <div style={{
                        fontSize: '10px',
                        color: palette.textFaint,
                        marginTop: '2px',
                      }}>
                        {new Date(item.timestamp).toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ========== FOOTER ========== */}
      <div style={{
        padding: '0.75rem 1.5rem',
        borderTop: `1px solid ${palette.hairline}`,
        background: 'rgba(0,0,0,0.2)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.5rem',
        fontSize: '10px',
        color: palette.muted,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Zap size={10} color="#F6C100" />
            <strong style={{ color: '#F6C100' }}>Groq AI</strong>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Globe size={10} color="#6A1B9A" />
            Économie Tunisie
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {history.length > 0 && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <BarChart3 size={10} />
              {history.length} échange{history.length > 1 ? 's' : ''}
            </span>
          )}
          {savedToDb && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#22C55E' }}>
              <Database size={10} />
              Synchronisé
            </span>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes loading-bar {
          0% { width: 5%; margin-left: 0; }
          50% { width: 80%; margin-left: 10%; }
          100% { width: 5%; margin-left: 95%; }
        }
        .spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
}