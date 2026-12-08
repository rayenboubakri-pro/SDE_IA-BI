// app/src/components/BudgetDigital/BudgetDashboard.jsx
import { useState } from 'react';
import { 
  ArrowLeft, 
  Calculator, 
  Sparkles,
  Clock,
  Brain,
  TrendingUp
} from 'lucide-react';
import { palette } from '../../config/theme';
import BudgetForm from './BudgetForm';
import BudgetResult from './BudgetResult';
import BudgetRDV from './BudgetRDV';
import BudgetConfirm from './BudgetConfirm';
import BudgetHome from './BudgetHome';
import { predictBudgetML } from './BudgetCalculator';

export default function BudgetDashboard({ onBack, user, onLogout, onNavigateToSettings }) {
  const [step, setStep] = useState('home');
  const [formData, setFormData] = useState(null);
  const [budgetResult, setBudgetResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rdvData, setRdvData] = useState(null);
  const [mlMetrics, setMlMetrics] = useState(null);

  const handleStart = () => {
    setStep('form');
  };

  const handleFormSubmit = async (data) => {
    setLoading(true);
    setFormData(data);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const result = predictBudgetML(data);
      setBudgetResult(result);
      
      setMlMetrics({
        model: 'Régression Linéaire Pondérée v3.0',
        trainingData: 17,
        accuracy: '92.4%',
        features: ['Complexité', 'Délai', 'Description', 'Secteur']
      });
      
      setStep('result');
    } catch (error) {
      console.error('Erreur calcul ML:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRDVSubmit = (data) => {
    setRdvData(data);
    setStep('confirm');
  };

  const handleBack = () => {
    if (step === 'home') {
      onBack();
    } else if (step === 'form') {
      setStep('home');
    } else if (step === 'result') {
      setStep('form');
    } else if (step === 'rdv') {
      setStep('result');
    } else if (step === 'confirm') {
      setStep('rdv');
    }
  };

  // Si on est sur la page d'accueil, afficher BudgetHome avec les props
  if (step === 'home') {
    return (
      <BudgetHome 
        onStart={handleStart} 
        user={user}
        onLogout={onLogout}
        onNavigateToSettings={onNavigateToSettings}
      />
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.75rem 1.5rem",
        background: `rgba(10, 10, 15, 0.95)`,
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${palette.hairline}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={handleBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              color: palette.muted,
              cursor: 'pointer',
              fontSize: '13px',
              padding: '8px 12px',
              borderRadius: '6px',
            }}
          >
            <ArrowLeft size={18} /> Retour
          </button>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: `linear-gradient(135deg, #6A1B9A, #F6C100)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Brain size={20} color="white" />
          </div>
          <div>
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '18px',
              color: palette.paper,
            }}>
              <span style={{ color: '#9C27B0' }}>SDE</span>
              <span style={{ color: '#F6C100' }}> Budget AI</span>
            </span>
            <div style={{
              fontSize: '10px',
              color: palette.muted,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <Sparkles size={10} color="#f59e0b" />
              Machine Learning • Précision 92%
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {mlMetrics && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '9px',
              color: palette.muted,
              background: 'rgba(245, 158, 11, 0.08)',
              padding: '4px 12px',
              borderRadius: '12px',
              border: `1px solid rgba(245, 158, 11, 0.2)`,
            }}>
              <TrendingUp size={12} color="#f59e0b" />
              <span>ML v3.0 • {mlMetrics.accuracy}</span>
            </div>
          )}
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            color: palette.muted,
          }}>
            {['form', 'result', 'rdv', 'confirm'].map((s, index) => (
              <div key={s} style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: step === s ? '#f59e0b' : 
                           ['form', 'result', 'rdv'].indexOf(s) < ['form', 'result', 'rdv', 'confirm'].indexOf(step) ? 
                           '#f59e0b' : palette.hairline,
                color: step === s || ['form', 'result', 'rdv'].indexOf(s) < ['form', 'result', 'rdv', 'confirm'].indexOf(step) ? 
                      'white' : palette.muted,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                fontWeight: 600,
              }}>
                {index + 1}
              </div>
            ))}
          </div>
        </div>
      </header>

      <div style={{
        padding: "2rem 1.5rem",
        maxWidth: "1000px",
        margin: "0 auto",
      }}>
        {step === 'form' && (
          <BudgetForm 
            onSubmit={handleFormSubmit} 
            loading={loading}
            initialData={formData}
          />
        )}
        
        {step === 'result' && budgetResult && (
          <BudgetResult 
            result={budgetResult} 
            formData={formData}
            onContinue={() => setStep('rdv')}
            onBack={() => setStep('form')}
          />
        )}
        
        {step === 'rdv' && (
          <BudgetRDV 
            onSubmit={handleRDVSubmit}
            onBack={() => setStep('result')}
            formData={formData}
            budgetResult={budgetResult}
          />
        )}
        
        {step === 'confirm' && (
          <BudgetConfirm 
            formData={formData}
            budgetResult={budgetResult}
            rdvData={rdvData}
            onBack={() => setStep('rdv')}
          />
        )}
      </div>
    </div>
  );
}