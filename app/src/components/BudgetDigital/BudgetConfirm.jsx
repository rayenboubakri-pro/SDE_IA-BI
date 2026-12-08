// app/src/components/BudgetDigital/BudgetConfirm.jsx
import { useState, useEffect } from 'react';
import { CheckCircle, Calendar, Clock, Mail, Phone, Download, Printer, Send, Loader2, AlertCircle } from 'lucide-react';
import { palette } from '../../config/theme';
import emailService from '../../services/emailService';

export default function BudgetConfirm({ formData, budgetResult, rdvData, onBack }) {
  const [emailStatus, setEmailStatus] = useState('idle'); // 'idle', 'sending', 'sent', 'error'
  const [emailError, setEmailError] = useState('');

  // Envoyer l'email automatiquement au chargement
  useEffect(() => {
    const sendEmail = async () => {
      if (!formData || !budgetResult || !rdvData) return;
      
      setEmailStatus('sending');
      
      try {
        // Envoyer au responsable
        const adminResult = await emailService.sendBudgetRequestToAdmin(
          formData, 
          budgetResult, 
          rdvData
        );
        
        if (!adminResult.success) {
          throw new Error(adminResult.error || 'Erreur envoi email');
        }

        // Envoyer une confirmation au client (optionnel)
        try {
          await emailService.sendConfirmationToClient(formData, budgetResult, rdvData);
        } catch (clientError) {
          console.warn('Erreur envoi confirmation client:', clientError);
          // Ne pas bloquer si la confirmation client échoue
        }

        setEmailStatus('sent');
      } catch (error) {
        console.error('Erreur envoi email:', error);
        setEmailError(error.message || 'Erreur lors de l\'envoi');
        setEmailStatus('error');
      }
    };

    sendEmail();
  }, []);

  const typeLabels = {
    appel: '📞 Appel',
    visio: '🎥 Visio',
    rencontre: '🤝 Rencontre'
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Non spécifiée';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      padding: '2rem 1rem',
    }}>
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #f59e0b, #f97316)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem',
      }}>
        <CheckCircle size={40} color="white" />
      </div>

      <h1 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: '28px',
        color: palette.paper,
        margin: 0,
      }}>
        ✅ Demande confirmée !
      </h1>
      <p style={{ color: palette.muted, fontSize: '16px', marginTop: '8px', maxWidth: '500px' }}>
        Votre demande de devis a été enregistrée avec succès.
      </p>

      {/* Statut d'envoi d'email */}
      <div style={{
        marginTop: '1.5rem',
        padding: '12px 20px',
        borderRadius: '10px',
        background: emailStatus === 'sent' ? 'rgba(34, 197, 94, 0.1)' : 
                   emailStatus === 'error' ? 'rgba(248, 113, 113, 0.1)' : 
                   'rgba(245, 158, 11, 0.1)',
        border: `1px solid ${emailStatus === 'sent' ? 'rgba(34, 197, 94, 0.3)' : 
                              emailStatus === 'error' ? 'rgba(248, 113, 113, 0.3)' : 
                              'rgba(245, 158, 11, 0.3)'}`,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '13px',
        color: emailStatus === 'sent' ? '#22C55E' : 
               emailStatus === 'error' ? '#F87171' : 
               '#F6C100',
      }}>
        {emailStatus === 'sending' && (
          <>
            <Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} />
            Envoi des informations au responsable...
          </>
        )}
        {emailStatus === 'sent' && (
          <>
            <CheckCircle size={18} />
            Informations envoyées au responsable avec succès
          </>
        )}
        {emailStatus === 'error' && (
          <>
            <AlertCircle size={18} />
            {emailError || 'Erreur lors de l\'envoi des informations'}
          </>
        )}
        {emailStatus === 'idle' && (
          <>
            <Send size={18} />
            Préparation de l'envoi...
          </>
        )}
      </div>

      <div style={{
        width: '100%',
        maxWidth: '600px',
        marginTop: '2rem',
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "12px",
        padding: "1.5rem",
      }}>
        <div style={{ textAlign: 'left' }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '16px', color: palette.paper, marginBottom: '1rem' }}>
            📋 Récapitulatif
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div><div style={{ color: palette.muted, fontSize: '10px' }}>Nom</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData?.nom_complet}</div></div>
            <div><div style={{ color: palette.muted, fontSize: '10px' }}>Entreprise</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData?.nom_entreprise}</div></div>
            <div><div style={{ color: palette.muted, fontSize: '10px' }}>Email</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData?.email}</div></div>
            <div><div style={{ color: palette.muted, fontSize: '10px' }}>Téléphone</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData?.telephone}</div></div>
            <div><div style={{ color: palette.muted, fontSize: '10px' }}>Service</div><div style={{ color: '#f59e0b', fontSize: '14px', fontWeight: 500 }}>{budgetResult?.serviceLabel}</div></div>
            <div><div style={{ color: palette.muted, fontSize: '10px' }}>Budget estimé</div><div style={{ color: '#f59e0b', fontSize: '14px', fontWeight: 700 }}>{formatPrice(budgetResult?.totalTTC)}</div></div>
          </div>
        </div>
      </div>

      {/* Rendez-vous */}
      <div style={{
        width: '100%',
        maxWidth: '600px',
        marginTop: '1rem',
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "12px",
        padding: "1.5rem",
      }}>
        <div style={{ textAlign: 'left' }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '16px', color: palette.paper, marginBottom: '1rem' }}>
            📅 Rendez-vous planifié
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <div style={{ color: palette.muted, fontSize: '10px' }}>Type</div>
              <div style={{ color: palette.paper, fontSize: '14px' }}>{typeLabels[rdvData?.type] || rdvData?.type}</div>
            </div>
            <div>
              <div style={{ color: palette.muted, fontSize: '10px' }}>Date</div>
              <div style={{ color: palette.paper, fontSize: '14px' }}>{formatDate(rdvData?.date)}</div>
            </div>
            <div>
              <div style={{ color: palette.muted, fontSize: '10px' }}>Heure</div>
              <div style={{ color: palette.paper, fontSize: '14px' }}>{rdvData?.heure || '-'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Message d'information */}
      <div style={{
        marginTop: '1.5rem',
        padding: '12px 20px',
        borderRadius: '10px',
        background: 'rgba(106, 27, 154, 0.1)',
        border: '1px solid rgba(106, 27, 154, 0.2)',
        maxWidth: '600px',
        fontSize: '13px',
        color: palette.muted,
        textAlign: 'center',
      }}>
        📧 Notre équipe a bien reçu votre demande et vous contactera dans les plus brefs délais pour confirmer votre rendez-vous.
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '2rem' }}>
        <button onClick={onBack} style={{
          padding: '10px 24px',
          borderRadius: '6px',
          border: `1px solid ${palette.hairline}`,
          background: 'transparent',
          color: palette.muted,
          cursor: 'pointer',
          fontSize: '14px',
        }}>← Retour</button>
        <button onClick={() => window.print()} style={{
          padding: '10px 24px',
          borderRadius: '6px',
          border: `1px solid ${palette.hairline}`,
          background: 'transparent',
          color: palette.paper,
          cursor: 'pointer',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}><Printer size={16} /> Imprimer</button>
        <button style={{
          padding: '10px 24px',
          borderRadius: '6px',
          border: 'none',
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          color: 'white',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}><Download size={16} /> Télécharger</button>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}