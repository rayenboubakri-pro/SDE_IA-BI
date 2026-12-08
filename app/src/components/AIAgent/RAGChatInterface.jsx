// app/src/components/AIAgent/RAGChatInterface.jsx
import { useState, useRef, useEffect } from 'react';
import { 
  Send, Loader, Brain, Sparkles, 
  Copy, Check, RefreshCw, FileText,
  TrendingUp, TrendingDown, Minus,
  Zap, Clock, Globe, BarChart3,
  ChevronDown, ChevronUp,
  AlertCircle, CheckCircle
} from 'lucide-react';
import { palette } from '../../config/theme';
import ragService from '../../services/ragService';

const SUGGESTED_QUESTIONS = [
  'Quel est l\'impact de la dernière récolte d\'olives sur le PIB de Sfax ?',
  'Quelles sont les perspectives de croissance pour le secteur textile en 2026 ?',
  'Quelles régions offrent les meilleures opportunités d\'investissement ?',
  'Comment évolue le marché des TIC en Tunisie ?',
  'Quels sont les risques dans le secteur de l\'énergie ?',
];

export default function RAGChatInterface({ onBack, sector = 'all', region = 'Tunisia' }) {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: '👋 Bonjour ! Je suis l\'Assistant RAG Conversationnel. Je peux répondre à vos questions sur l\'économie tunisienne en utilisant des données sourcées.\n\nPosez-moi une question comme :\n• "Quel est l\'impact de la récolte d\'olives sur le PIB de Sfax ?"\n• "Quelles sont les perspectives du secteur textile ?"',
      timestamp: new Date()
    }
  ]);
  const [sources, setSources] = useState([]);
  const [showSources, setShowSources] = useState(false);
  const [copied, setCopied] = useState(false);
  const [responseTime, setResponseTime] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAsk = async () => {
    if (!question.trim() || loading) return;

    const userMessage = {
      id: messages.length + 1,
      role: 'user',
      content: question,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setQuestion('');
    setLoading(true);
    setSources([]);
    setResponseTime(null);

    const startTime = Date.now();

    try {
      const result = await ragService.ask(question, {
        sector: sector !== 'all' ? sector : null,
        region: region !== 'Tunisia' ? region : null,
        limit: 5
      });

      setResponseTime(Date.now() - startTime);

      if (result.sources) {
        setSources(result.sources);
      }

      const assistantMessage = {
        id: messages.length + 2,
        role: 'assistant',
        content: result.answer,
        timestamp: new Date(),
        confidence: result.confidence || 0,
        sourceCount: result.sources?.length || 0
      };

      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error('❌ Erreur RAG:', error);
      setMessages(prev => [...prev, {
        id: messages.length + 2,
        role: 'assistant',
        content: '⚠️ Une erreur est survenue. Veuillez réessayer.',
        timestamp: new Date(),
        error: true
      }]);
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
    setTimeout(() => handleAsk(), 200);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (ms) => ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(2)}s`;

  const getConfidenceColor = (confidence) => {
    if (confidence > 0.7) return palette.positive;
    if (confidence > 0.4) return '#fbbf24';
    return palette.negative;
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      minHeight: '500px',
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: "12px",
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '1rem 1.5rem',
        borderBottom: `1px solid ${palette.hairline}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(10, 10, 15, 0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Brain size={18} color="white" />
          </div>
          <div>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "16px",
              color: palette.paper,
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              Assistant RAG Conversationnel
              <span style={{
                fontSize: '7px',
                padding: '2px 8px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6A1B9A, #F6C100)',
                color: 'white',
                fontWeight: 600,
                textTransform: 'uppercase',
              }}>
                RAG
              </span>
            </h3>
            <p style={{ fontSize: "9px", color: palette.muted, margin: 0 }}>
              <Zap size={10} color="#F6C100" /> 
              {ragService.isConfigured ? 'Sources: Données économiques + IA' : 'Mode démo'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              justifyContent: msg.role === 'assistant' ? 'flex-start' : 'flex-end',
              animation: 'fadeIn 0.3s ease',
            }}
          >
            <div style={{
              maxWidth: '85%',
              padding: '0.75rem 1rem',
              borderRadius: msg.role === 'assistant' ? '12px 12px 12px 4px' : '12px 12px 4px 12px',
              background: msg.role === 'assistant' 
                ? 'rgba(255,255,255,0.03)' 
                : 'linear-gradient(135deg, #6A1B9A, #9C27B0)',
              border: msg.role === 'assistant' ? `1px solid ${palette.hairline}` : 'none',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}>
              <div style={{ 
                color: msg.role === 'assistant' ? palette.paper : 'white',
                fontSize: '14px',
                lineHeight: 1.7,
              }}>
                {msg.content}
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '8px',
                fontSize: '10px',
                color: msg.role === 'assistant' ? palette.muted : 'rgba(255,255,255,0.5)',
                flexWrap: 'wrap',
                gap: '4px',
              }}>
                <span>
                  {msg.role === 'assistant' ? '🤖 RAG IA' : '👤 Vous'}
                  {msg.confidence && (
                    <span style={{ 
                      marginLeft: '8px',
                      color: getConfidenceColor(msg.confidence),
                    }}>
                      • Confiance: {Math.round(msg.confidence * 100)}%
                    </span>
                  )}
                  {msg.sourceCount > 0 && (
                    <span style={{ marginLeft: '8px', cursor: 'pointer' }}>
                      • 📚 {msg.sourceCount} source(s)
                    </span>
                  )}
                </span>
                <span>
                  {new Date(msg.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {msg.role === 'assistant' && msg.sourceCount > 0 && (
                <button
                  onClick={() => setShowSources(!showSources)}
                  style={{
                    marginTop: '6px',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    border: `1px solid ${palette.hairline}`,
                    background: 'transparent',
                    color: palette.muted,
                    cursor: 'pointer',
                    fontSize: '9px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  {showSources ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  {showSources ? 'Cacher les sources' : 'Voir les sources'}
                </button>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{
            display: 'flex',
            justifyContent: 'flex-start',
            animation: 'fadeIn 0.3s ease',
          }}>
            <div style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${palette.hairline}`,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}>
              <Loader size={16} className="spin" color={palette.teal} />
              <span style={{ color: palette.muted, fontSize: '13px' }}>
                Recherche dans les documents...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Sources (si affichées) */}
      {showSources && sources.length > 0 && (
        <div style={{
          padding: '0.75rem 1.5rem',
          borderTop: `1px solid ${palette.hairline}`,
          maxHeight: '150px',
          overflowY: 'auto',
          background: 'rgba(10, 10, 15, 0.3)',
        }}>
          <p style={{ fontSize: '10px', color: palette.muted, marginBottom: '6px' }}>
            📚 Sources utilisées:
          </p>
          {sources.map((source, index) => (
            <div key={index} style={{
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '10px',
              color: palette.muted,
              border: `1px solid ${palette.hairline}`,
              marginBottom: '4px',
              background: 'rgba(255,255,255,0.02)',
            }}>
              <span style={{ color: palette.teal }}>#{index + 1}</span>
              {source.sector && <span style={{ marginLeft: '8px' }}>📂 {source.sector}</span>}
              {source.region && <span style={{ marginLeft: '8px' }}>📍 {source.region}</span>}
              <span style={{ marginLeft: '8px', color: getConfidenceColor(source.similarity) }}>
                {Math.round(source.similarity * 100)}% confiance
              </span>
              <div style={{ marginTop: '2px', color: palette.muted, fontSize: '9px' }}>
                {source.content.substring(0, 100)}...
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Questions suggérées */}
      <div style={{
        padding: '0.5rem 1.5rem',
        display: 'flex',
        gap: '0.4rem',
        flexWrap: 'wrap',
        borderTop: `1px solid ${palette.hairline}`,
        background: 'rgba(10, 10, 15, 0.3)',
      }}>
        {SUGGESTED_QUESTIONS.map((q, i) => (
          <button
            key={i}
            onClick={() => handleSuggestion(q)}
            style={{
              padding: '3px 10px',
              borderRadius: '12px',
              border: `1px solid ${palette.hairline}`,
              background: 'rgba(255,255,255,0.02)',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '8px',
              fontFamily: "'IBM Plex Sans', sans-serif",
              transition: 'all 0.3s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = palette.teal;
              e.currentTarget.style.color = palette.paper;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = palette.hairline;
              e.currentTarget.style.color = palette.muted;
            }}
          >
            {q.length > 30 ? q.substring(0, 30) + '...' : q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{
        padding: '1rem 1.5rem',
        borderTop: `1px solid ${palette.hairline}`,
        display: 'flex',
        gap: '8px',
        background: 'rgba(10, 10, 15, 0.5)',
      }}>
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 14px',
          borderRadius: '8px',
          border: `1px solid ${palette.hairline}`,
          background: palette.ink,
        }}>
          <input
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
              fontSize: '13px',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
            disabled={loading}
          />
          {question && (
            <button
              onClick={() => setQuestion('')}
              style={{
                padding: '2px',
                borderRadius: '50%',
                border: 'none',
                background: 'transparent',
                color: palette.muted,
                cursor: 'pointer',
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
            padding: '8px 18px',
            borderRadius: '8px',
            border: 'none',
            background: loading || !question.trim() ? palette.hairline : 'linear-gradient(135deg, #6A1B9A, #F6C100)',
            color: loading || !question.trim() ? palette.muted : 'white',
            cursor: loading || !question.trim() ? 'default' : 'pointer',
            opacity: loading || !question.trim() ? 0.5 : 1,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontWeight: 500,
            fontSize: '13px',
            transition: 'all 0.3s',
          }}
        >
          {loading ? <Loader size={16} className="spin" /> : <Send size={16} />}
          {loading ? '...' : 'Envoyer'}
        </button>
      </div>

      {/* Footer */}
      <div style={{
        padding: '0.25rem 1.5rem',
        borderTop: `1px solid ${palette.hairline}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.25rem',
        fontSize: '7px',
        color: palette.muted,
        background: 'rgba(10, 10, 15, 0.3)',
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Zap size={10} color="#F6C100" />
          <strong style={{ color: '#F6C100' }}>RAG</strong> • Recherche + IA
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Globe size={10} color="#6A1B9A" />
          Données économiques Tunisie
        </span>
        {messages.length > 1 && (
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <BarChart3 size={10} color={palette.muted} />
            {messages.filter(m => m.role === 'user').length} questions
          </span>
        )}
        {responseTime && (
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={10} color={palette.muted} />
            {formatTime(responseTime)}
          </span>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        ::-webkit-scrollbar {
          width: 4px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: ${palette.hairline};
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
}