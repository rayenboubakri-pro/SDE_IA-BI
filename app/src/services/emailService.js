// app/src/services/emailService.js
/**
 * Service d'envoi d'emails
 * Utilise Supabase Edge Functions ou une API externe
 */

// Configuration
const EMAIL_CONFIG = {
  // Email du responsable
  adminEmail: 'rayenboubakri415@gmail.com',
  // Sujet par défaut
  defaultSubject: '🚀 Nouvelle demande de devis - SDE Budget AI',
};

/**
 * Formate le message pour l'email
 */
function formatEmailContent(formData, budgetResult, rdvData) {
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

  const typeLabels = {
    appel: '📞 Appel téléphonique',
    visio: '🎥 Visioconférence',
    rencontre: '🤝 Rencontre en personne'
  };

  // Construire le message
  const lines = [
    '═══════════════════════════════════════════',
    '📋 NOUVELLE DEMANDE DE DEVIS',
    '═══════════════════════════════════════════',
    '',
    '👤 INFORMATIONS CLIENT',
    '───────────────────────────────────────────',
    `Nom: ${formData.nom_complet || 'N/A'}`,
    `Entreprise: ${formData.nom_entreprise || 'N/A'}`,
    `Email: ${formData.email || 'N/A'}`,
    `Téléphone: ${formData.telephone || 'N/A'}`,
    `Secteur: ${formData.secteur || 'N/A'}`,
    '',
    '🎯 SERVICE DEMANDÉ',
    '───────────────────────────────────────────',
    `Service: ${budgetResult.serviceLabel || 'N/A'}`,
    `Description: ${formData.description_probleme || 'N/A'}`,
    '',
    '💰 ESTIMATION',
    '───────────────────────────────────────────',
    `Budget estimé: ${formatPrice(budgetResult.totalTTC)} TTC`,
    `Durée estimée: ${budgetResult.duree} jours`,
    `Complexité: ${budgetResult.complexity.label}`,
    `Confiance IA: ${budgetResult.confidence.value}%`,
    '',
    '📅 RENDEZ-VOUS PLANIFIÉ',
    '───────────────────────────────────────────',
    `Type: ${typeLabels[rdvData.type] || rdvData.type}`,
    `Date: ${formatDate(rdvData.date)}`,
    `Heure: ${rdvData.heure || 'N/A'}`,
    '',
  ];

  // Ajouter les détails spécifiques au service
  if (formData.service_details && Object.keys(formData.service_details).length > 0) {
    lines.push('📝 DÉTAILS DU PROJET');
    lines.push('───────────────────────────────────────────');
    
    Object.entries(formData.service_details).forEach(([key, value]) => {
      const label = key
        .replace(/_/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase());
      
      if (Array.isArray(value)) {
        lines.push(`${label}: ${value.join(', ')}`);
      } else if (value) {
        lines.push(`${label}: ${value}`);
      }
    });
    lines.push('');
  }

  lines.push('═══════════════════════════════════════════');
  lines.push(`📅 Date de la demande: ${new Date().toLocaleString('fr-FR')}`);
  lines.push('═══════════════════════════════════════════');

  return lines.join('\n');
}

/**
 * Envoie un email via l'API Supabase Edge Function
 */
async function sendEmailViaSupabase(payload) {
  try {
    // Import dynamique de supabase
    const { supabase } = await import('../config/supabaseClient');
    
    // Appeler la fonction Edge
    const { data, error } = await supabase.functions.invoke('send-email', {
      body: payload
    });

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erreur envoi email Supabase:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Envoie un email via mailto (fallback)
 */
function sendEmailViaMailto(payload) {
  const subject = encodeURIComponent(payload.subject);
  const body = encodeURIComponent(payload.text);
  const mailtoUrl = `mailto:${payload.to}?subject=${subject}&body=${body}`;
  
  window.open(mailtoUrl, '_blank');
  return { success: true, method: 'mailto' };
}

/**
 * Envoie la demande de devis au responsable
 */
export async function sendBudgetRequestToAdmin(formData, budgetResult, rdvData) {
  const subject = `🚀 Nouvelle demande de devis - ${formData.nom_entreprise || formData.nom_complet}`;
  const text = formatEmailContent(formData, budgetResult, rdvData);

  const payload = {
    to: EMAIL_CONFIG.adminEmail,
    subject,
    text,
    // Version HTML pour un meilleur rendu
    html: generateHtmlEmail(formData, budgetResult, rdvData),
    // Métadonnées
    metadata: {
      type: 'budget_request',
      client_email: formData.email,
      client_name: formData.nom_complet,
      company: formData.nom_entreprise,
      service: budgetResult.serviceLabel,
      budget: budgetResult.totalTTC,
      rdv_date: rdvData.date,
      rdv_time: rdvData.heure,
      rdv_type: rdvData.type
    }
  };

  // Essayer d'abord via Supabase
  const supabaseResult = await sendEmailViaSupabase(payload);
  
  if (supabaseResult.success) {
    return supabaseResult;
  }

  // Fallback: mailto
  console.log('Fallback vers mailto...');
  return sendEmailViaMailto(payload);
}

/**
 * Génère le contenu HTML de l'email
 */
function generateHtmlEmail(formData, budgetResult, rdvData) {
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

  const typeLabels = {
    appel: '📞 Appel téléphonique',
    visio: '🎥 Visioconférence',
    rencontre: '🤝 Rencontre en personne'
  };

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'IBM Plex Sans', Arial, sans-serif; background: #0a0a0f; color: #ffffff; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #131318; border-radius: 12px; padding: 30px; border: 1px solid rgba(255,255,255,0.08); }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #F6C100; font-size: 24px; margin: 0; }
        .header p { color: rgba(255,255,255,0.56); font-size: 14px; }
        .section { margin-bottom: 25px; }
        .section-title { color: #9C27B0; font-size: 14px; font-weight: 600; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,0.08); }
        .info-row { display: flex; justify-content: space-between; padding: 6px 0; }
        .info-label { color: rgba(255,255,255,0.56); font-size: 13px; }
        .info-value { color: #ffffff; font-size: 13px; font-weight: 500; }
        .highlight { color: #F6C100; font-weight: 700; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 11px; background: rgba(106,27,154,0.2); color: #9C27B0; }
        .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.36); font-size: 11px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚀 Nouvelle demande de devis</h1>
          <p>SDE Budget AI - Notification automatique</p>
        </div>

        <div class="section">
          <div class="section-title">👤 Informations Client</div>
          <div class="info-row">
            <span class="info-label">Nom</span>
            <span class="info-value">${formData.nom_complet || 'N/A'}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Entreprise</span>
            <span class="info-value">${formData.nom_entreprise || 'N/A'}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email</span>
            <span class="info-value"><a href="mailto:${formData.email}" style="color: #F6C100;">${formData.email || 'N/A'}</a></span>
          </div>
          <div class="info-row">
            <span class="info-label">Téléphone</span>
            <span class="info-value"><a href="tel:${formData.telephone}" style="color: #F6C100;">${formData.telephone || 'N/A'}</a></span>
          </div>
          <div class="info-row">
            <span class="info-label">Secteur</span>
            <span class="info-value">${formData.secteur || 'N/A'}</span>
          </div>
        </div>

        <div class="section">
          <div class="section-title">🎯 Service Demandé</div>
          <div class="info-row">
            <span class="info-label">Service</span>
            <span class="info-value highlight">${budgetResult.serviceLabel || 'N/A'}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Description</span>
            <span class="info-value">${formData.description_probleme || 'N/A'}</span>
          </div>
        </div>

        <div class="section">
          <div class="section-title">💰 Estimation</div>
          <div class="info-row">
            <span class="info-label">Budget estimé</span>
            <span class="info-value highlight">${formatPrice(budgetResult.totalTTC)} TTC</span>
          </div>
          <div class="info-row">
            <span class="info-label">Durée estimée</span>
            <span class="info-value">${budgetResult.duree} jours</span>
          </div>
          <div class="info-row">
            <span class="info-label">Complexité</span>
            <span class="info-value">${budgetResult.complexity.label}</span>
          </div>
        </div>

        <div class="section">
          <div class="section-title">📅 Rendez-vous Planifié</div>
          <div class="info-row">
            <span class="info-label">Type</span>
            <span class="info-value">${typeLabels[rdvData.type] || rdvData.type}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Date</span>
            <span class="info-value highlight">${formatDate(rdvData.date)}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Heure</span>
            <span class="info-value highlight">${rdvData.heure || 'N/A'}</span>
          </div>
        </div>

        <div class="footer">
          <p>📧 Cet email a été généré automatiquement par SDE Budget AI</p>
          <p>Date: ${new Date().toLocaleString('fr-FR')}</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Envoie une confirmation au client
 */
export async function sendConfirmationToClient(formData, budgetResult, rdvData) {
  const subject = `✅ Confirmation de votre demande de devis - SDE Budget AI`;
  
  const text = `
Bonjour ${formData.nom_complet},

Nous avons bien reçu votre demande de devis pour le service "${budgetResult.serviceLabel}".

📋 RÉCAPITULATIF:
- Budget estimé: ${new Intl.NumberFormat('fr-TN', { style: 'currency', currency: 'TND', minimumFractionDigits: 0 }).format(budgetResult.totalTTC)} TTC
- Durée estimée: ${budgetResult.duree} jours

📅 RENDEZ-VOUS:
- Type: ${rdvData.type}
- Date: ${rdvData.date}
- Heure: ${rdvData.heure}

Notre équipe vous contactera très prochainement pour discuter de votre projet.

Cordialement,
L'équipe SDE Budget AI
  `;

  const payload = {
    to: formData.email,
    subject,
    text
  };

  return sendEmailViaSupabase(payload);
}

export default {
  sendBudgetRequestToAdmin,
  sendConfirmationToClient,
  EMAIL_CONFIG
};