// app/src/components/BudgetDigital/BudgetForm.jsx
import { useState } from 'react';
import {
  User, Building2, Mail, Phone,
  TrendingUp, Globe, ShoppingCart, Smartphone,
  Database, Settings, ChevronRight, ChevronLeft,
  CheckCircle, FileText, Users, Clock,
  Layers, Code, Palette, Zap, Target, Rocket,
  Calendar, DollarSign, MessageSquare, List,
  Plus, Minus, Trash2, Edit2, Save
} from 'lucide-react';
import { palette } from '../../config/theme';

// Configuration détaillée des services avec champs spécifiques
const SERVICES_CONFIG = {
  visibilite: {
    label: 'Visibilité & Ventes',
    icon: TrendingUp,
    color: '#34d399',
    description: 'Stratégie digitale, référencement et publicité en ligne',
    fields: [
      { id: 'objectif', label: 'Objectif principal', type: 'select', required: true, options: [
        'Augmenter le trafic web',
        'Générer des leads',
        'Améliorer la notoriété',
        'Augmenter les ventes en ligne',
        'Développer la marque'
      ]},
      { id: 'canaux', label: 'Canaux souhaités', type: 'multiselect', required: true, options: [
        'SEO (Référencement naturel)',
        'SEA (Publicité payante)',
        'Réseaux sociaux (Facebook, Instagram)',
        'LinkedIn',
        'Email marketing',
        'Google Ads',
        'Influenceurs'
      ]},
      { id: 'budget_mensuel', label: 'Budget mensuel estimé', type: 'select', options: [
        'Moins de 1000 TND',
        '1000 - 3000 TND',
        '3000 - 5000 TND',
        'Plus de 5000 TND'
      ]},
      { id: 'concurrents', label: 'Principaux concurrents (nommez-en 2-3)', type: 'text', placeholder: 'ex: Concurrent A, Concurrent B' },
      { id: 'cibles', label: 'Cibles démographiques', type: 'text', placeholder: 'ex: 25-45 ans, Tunis, décideurs' }
    ]
  },
  site_web: {
    label: 'Sites Web & E-commerce',
    icon: ShoppingCart,
    color: '#fbbf24',
    description: 'Vitrines professionnelles et boutiques en ligne',
    fields: [
      { id: 'type_site', label: 'Type de site', type: 'select', required: true, options: [
        'Site vitrine (présentation)',
        'Blog professionnel',
        'Site e-commerce',
        'Portfolio',
        'Landing page',
        'Site institutionnel'
      ]},
      { id: 'nb_pages', label: 'Nombre de pages estimé', type: 'select', required: true, options: [
        'Moins de 5 pages',
        '5-10 pages',
        '10-20 pages',
        '20-50 pages',
        'Plus de 50 pages'
      ]},
      { id: 'fonctionnalites', label: 'Fonctionnalités souhaitées', type: 'multiselect', options: [
        'Formulaire de contact',
        'Espace client/membre',
        'Panier et paiement',
        'Blog / Actualités',
        'Galerie photo/vidéo',
        'Newsletter',
        'Chat en direct',
        'Réservation en ligne',
        'API externe'
      ]},
      { id: 'design', label: 'Style de design', type: 'select', options: [
        'Moderne et minimaliste',
        'Corporate et professionnel',
        'Créatif et original',
        'Ludique et coloré',
        'Luxe et élégant'
      ]},
      { id: 'exigences_specifiques', label: 'Exigences spécifiques', type: 'textarea', placeholder: 'Accessibilité, multilingue, performance, etc.' }
    ]
  },
  mvp: {
    label: 'MVP Express',
    icon: Rocket,
    color: '#f59e0b',
    description: 'Développement ultra-rapide pour startups',
    fields: [
      { id: 'type_mvp', label: 'Type de MVP', type: 'select', required: true, options: [
        'Application web',
        'Application mobile',
        'Plateforme SaaS',
        'Marketplace',
        'API / Backend'
      ]},
      { id: 'core_fonctionnalites', label: 'Fonctionnalités core (essentielles)', type: 'textarea', required: true, placeholder: 'Listez les 3-5 fonctionnalités principales' },
      { id: 'public_cible', label: 'Public cible', type: 'text', required: true, placeholder: 'ex: Startup B2B, Particuliers, etc.' },
      { id: 'delai_souhaite', label: 'Délai souhaité pour le lancement', type: 'select', required: true, options: [
        '1 mois',
        '2 mois',
        '3 mois',
        '4-6 mois'
      ]},
      { id: 'budget_initial', label: 'Budget initial disponible', type: 'select', options: [
        'Moins de 5000 TND',
        '5000 - 15000 TND',
        '15000 - 30000 TND',
        '30000 - 50000 TND',
        'Plus de 50000 TND'
      ]}
    ]
  },
  mobile: {
    label: 'Applications Mobiles',
    icon: Smartphone,
    color: '#60a5fa',
    description: 'iOS et Android performantes',
    fields: [
      { id: 'type_app', label: 'Type d\'application', type: 'select', required: true, options: [
        'iOS seulement',
        'Android seulement',
        'iOS et Android',
        'Progressive Web App (PWA)',
        'React Native'
      ]},
      { id: 'plateformes', label: 'Plateformes cibles', type: 'multiselect', required: true, options: [
        'iOS',
        'Android',
        'Web (PWA)',
        'Tablette',
        'Montre connectée'
      ]},
      { id: 'fonctionnalites_app', label: 'Fonctionnalités principales', type: 'multiselect', required: true, options: [
        'Authentification utilisateur',
        'Notifications push',
        'Géolocalisation',
        'Paiement in-app',
        'Scan QR code',
        'Appareil photo',
        'Reconnaissance faciale',
        'Chat en direct',
        'Offline mode',
        'Widgets'
      ]},
      { id: 'integration_backend', label: 'Intégration backend existant ?', type: 'select', options: [
        'Oui, API existante',
        'Non, à développer',
        'Oui, partiellement'
      ]},
      { id: 'design_mobile', label: 'Style UI/UX souhaité', type: 'select', options: [
        'iOS moderne',
        'Material Design (Android)',
        'Personnalisé',
        'Minimaliste'
      ]}
    ]
  },
  gestion: {
    label: 'Systèmes de Gestion',
    icon: Database,
    color: '#a78bfa',
    description: 'Solutions logicielles sur mesure',
    fields: [
      { id: 'type_gestion', label: 'Type de système', type: 'select', required: true, options: [
        'ERP (Gestion d\'entreprise)',
        'CRM (Gestion client)',
        'Gestion de stock',
        'Gestion RH',
        'Gestion de projet',
        'Gestion comptable',
        'Gestion scolaire',
        'Gestion médicale'
      ]},
      { id: 'modules', label: 'Modules nécessaires', type: 'multiselect', required: true, options: [
        'Gestion des utilisateurs',
        'Gestion des rôles',
        'Tableaux de bord',
        'Rapports personnalisés',
        'Export/Import données',
        'Workflow de validation',
        'Gestion documentaire',
        'Notifications',
        'Historique des modifications',
        'Récupération des données'
      ]},
      { id: 'utilisateurs', label: 'Nombre d\'utilisateurs estimé', type: 'select', required: true, options: [
        '1-5 utilisateurs',
        '6-20 utilisateurs',
        '21-50 utilisateurs',
        '51-100 utilisateurs',
        'Plus de 100 utilisateurs'
      ]},
      { id: 'integrations', label: 'Intégrations nécessaires', type: 'multiselect', options: [
        'SAP',
        'QuickBooks',
        'Salesforce',
        'Mailchimp',
        'Slack',
        'Google Workspace',
        'Microsoft 365',
        'Zapier',
        'API custom'
      ]},
      { id: 'securite', label: 'Exigences de sécurité particulières', type: 'textarea', placeholder: 'RGPD, authentification 2FA, etc.' }
    ]
  },
  multiple: {
    label: 'Package Complet',
    icon: Settings,
    color: '#f472b6',
    description: 'Solution intégrée pour votre entreprise',
    fields: [
      { id: 'services_inclus', label: 'Services inclus', type: 'multiselect', required: true, options: [
        'Site web / E-commerce',
        'Application mobile',
        'Système de gestion',
        'Visibilité & Marketing',
        'MVP Express',
        'Consulting stratégique'
      ]},
      { id: 'priorites', label: 'Priorités du projet', type: 'select', required: true, options: [
        'Rapide (3-4 mois)',
        'Complet (6-12 mois)',
        'Évolutif (phases)',
        'Innovant (R&D)'
      ]},
      { id: 'budget_global', label: 'Budget global estimé', type: 'select', required: true, options: [
        'Moins de 30000 TND',
        '30000 - 50000 TND',
        '50000 - 100000 TND',
        '100000 - 200000 TND',
        'Plus de 200000 TND'
      ]},
      { id: 'equipe', label: 'Taille de l\'équipe projet', type: 'select', options: [
        '1-3 personnes',
        '4-8 personnes',
        '9-15 personnes',
        'Plus de 15 personnes'
      ]},
      { id: 'objectifs_strategiques', label: 'Objectifs stratégiques', type: 'textarea', placeholder: 'Décrivez les objectifs à long terme de ce projet' }
    ]
  }
};

const SECTEURS = [
  'TIC / Digital', 'Industrie', 'Agroalimentaire', 'Tourisme',
  'Services', 'Commerce', 'Santé', 'Éducation', 'Finance', 'Autre'
];

const BUDGET_RANGES = [
  { value: 'moins_5000', label: 'Moins de 5 000 TND' },
  { value: '5000_15000', label: '5 000 - 15 000 TND' },
  { value: '15000_30000', label: '15 000 - 30 000 TND' },
  { value: '30000_50000', label: '30 000 - 50 000 TND' },
  { value: 'plus_50000', label: 'Plus de 50 000 TND' },
  { value: 'non_renseigne', label: 'Je préfère ne pas renseigner' }
];

const DELAIS = ['1 mois', '2 mois', '3 mois', '4-6 mois', 'Plus de 6 mois'];

export default function BudgetForm({ onSubmit, loading, initialData }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialData || {
    nom_complet: '',
    nom_entreprise: '',
    email: '',
    telephone: '',
    secteur: '',
    type_service: '',
    description_probleme: '',
    budget_indicatif: '',
    delai_souhaite: '',
    accept_conditions: false,
    // Champs dynamiques spécifiques au service
    service_details: {}
  });

  const [errors, setErrors] = useState({});
  const totalSteps = 4;

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleServiceDetailChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      service_details: {
        ...prev.service_details,
        [field]: value
      }
    }));
    if (errors[`service_details.${field}`]) {
      setErrors(prev => ({ ...prev, [`service_details.${field}`]: null }));
    }
  };

  const handleServiceSelect = (serviceId) => {
    setFormData(prev => ({
      ...prev,
      type_service: serviceId,
      service_details: {}
    }));
    if (errors.type_service) {
      setErrors(prev => ({ ...prev, type_service: null }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.nom_complet) newErrors.nom_complet = 'Nom requis';
      if (!formData.nom_entreprise) newErrors.nom_entreprise = 'Entreprise requise';
      if (!formData.email) newErrors.email = 'Email requis';
      if (!formData.telephone) newErrors.telephone = 'Téléphone requis';
      if (!formData.secteur) newErrors.secteur = 'Secteur requis';
    }
    
    if (step === 2) {
      if (!formData.type_service) newErrors.type_service = 'Service requis';
    }
    
    if (step === 3) {
      if (!formData.description_probleme) newErrors.description_probleme = 'Description requise';
      // Valider les champs spécifiques au service
      const serviceConfig = SERVICES_CONFIG[formData.type_service];
      if (serviceConfig) {
        serviceConfig.fields.forEach(field => {
          if (field.required) {
            const value = formData.service_details[field.id];
            if (!value || (Array.isArray(value) && value.length === 0)) {
              newErrors[`service_details.${field.id}`] = 'Ce champ est requis';
            }
          }
        });
      }
    }
    
    if (step === 4) {
      if (!formData.accept_conditions) newErrors.accept_conditions = 'Veuillez accepter les conditions';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        onSubmit(formData);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepIndicator = () => {
    const labels = ['Informations', 'Service', 'Détails', 'Validation'];
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '2rem',
        position: 'relative',
      }}>
        {labels.map((label, index) => {
          const isActive = index + 1 === currentStep;
          const isCompleted = index + 1 < currentStep;
          return (
            <div key={index} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              flex: 1,
              position: 'relative',
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: isCompleted ? '#f59e0b' : isActive ? '#f59e0b' : palette.hairline,
                color: isCompleted ? 'white' : isActive ? 'white' : palette.muted,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 600,
                zIndex: 2,
              }}>
                {isCompleted ? <CheckCircle size={16} /> : index + 1}
              </div>
              <div style={{
                fontSize: '10px',
                color: isActive ? '#f59e0b' : palette.muted,
                marginTop: '4px',
                fontWeight: isActive ? 600 : 400,
                textAlign: 'center',
              }}>
                {label}
              </div>
              {index < labels.length - 1 && (
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  left: 'calc(50% + 16px)',
                  right: 'calc(-50% + 16px)',
                  height: '2px',
                  background: isCompleted ? '#f59e0b' : palette.hairline,
                  zIndex: 1,
                }} />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderStep1 = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
      <div style={{ gridColumn: '1 / -1' }}>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: palette.paper, marginBottom: '0.5rem' }}>
          📋 Vos informations
        </h3>
        <p style={{ color: palette.muted, fontSize: '13px' }}>
          Renseignez les informations de votre entreprise pour une estimation personnalisée.
        </p>
      </div>

      <div>
        <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
          Nom et Prénom *
        </label>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 14px',
          borderRadius: '6px',
          border: `1px solid ${errors.nom_complet ? palette.negative : palette.hairline}`,
          background: palette.ink,
          transition: 'border-color 0.3s',
        }}
        onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
        onBlur={(e) => e.currentTarget.style.borderColor = errors.nom_complet ? palette.negative : palette.hairline}>
          <User size={16} color={palette.muted} />
          <input
            type="text"
            value={formData.nom_complet}
            onChange={(e) => handleChange('nom_complet', e.target.value)}
            placeholder="Ahmed Ben Ali"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: palette.paper,
              fontSize: '14px',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          />
        </div>
        {errors.nom_complet && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.nom_complet}</p>}
      </div>

      <div>
        <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
          Nom de l'entreprise *
        </label>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 14px',
          borderRadius: '6px',
          border: `1px solid ${errors.nom_entreprise ? palette.negative : palette.hairline}`,
          background: palette.ink,
          transition: 'border-color 0.3s',
        }}
        onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
        onBlur={(e) => e.currentTarget.style.borderColor = errors.nom_entreprise ? palette.negative : palette.hairline}>
          <Building2 size={16} color={palette.muted} />
          <input
            type="text"
            value={formData.nom_entreprise}
            onChange={(e) => handleChange('nom_entreprise', e.target.value)}
            placeholder="TechShop Tunisie"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: palette.paper,
              fontSize: '14px',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          />
        </div>
        {errors.nom_entreprise && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.nom_entreprise}</p>}
      </div>

      <div>
        <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
          Email professionnel *
        </label>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 14px',
          borderRadius: '6px',
          border: `1px solid ${errors.email ? palette.negative : palette.hairline}`,
          background: palette.ink,
          transition: 'border-color 0.3s',
        }}
        onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
        onBlur={(e) => e.currentTarget.style.borderColor = errors.email ? palette.negative : palette.hairline}>
          <Mail size={16} color={palette.muted} />
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="contact@techshop.tn"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: palette.paper,
              fontSize: '14px',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          />
        </div>
        {errors.email && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.email}</p>}
      </div>

      <div>
        <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
          Téléphone *
        </label>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 14px',
          borderRadius: '6px',
          border: `1px solid ${errors.telephone ? palette.negative : palette.hairline}`,
          background: palette.ink,
          transition: 'border-color 0.3s',
        }}
        onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
        onBlur={(e) => e.currentTarget.style.borderColor = errors.telephone ? palette.negative : palette.hairline}>
          <Phone size={16} color={palette.muted} />
          <input
            type="tel"
            value={formData.telephone}
            onChange={(e) => handleChange('telephone', e.target.value)}
            placeholder="99 123 456"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: palette.paper,
              fontSize: '14px',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          />
        </div>
        {errors.telephone && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.telephone}</p>}
      </div>

      <div>
        <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
          Secteur d'activité *
        </label>
        <select
          value={formData.secteur}
          onChange={(e) => handleChange('secteur', e.target.value)}
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '6px',
            border: `1px solid ${errors.secteur ? palette.negative : palette.hairline}`,
            background: palette.ink,
            color: palette.paper,
            fontSize: '14px',
            outline: 'none',
            fontFamily: "'IBM Plex Sans', sans-serif",
            transition: 'border-color 0.3s',
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
          onBlur={(e) => e.currentTarget.style.borderColor = errors.secteur ? palette.negative : palette.hairline}
        >
          <option value="">Sélectionnez votre secteur</option>
          {SECTEURS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.secteur && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.secteur}</p>}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: palette.paper, marginBottom: '0.5rem' }}>
        🎯 Choisissez votre service
      </h3>
      <p style={{ color: palette.muted, fontSize: '13px', marginBottom: '1.5rem' }}>
        Sélectionnez le type de service digital que vous souhaitez. Des champs spécifiques apparaîtront.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {Object.entries(SERVICES_CONFIG).map(([id, service]) => {
          const Icon = service.icon;
          const isSelected = formData.type_service === id;
          return (
            <button
              key={id}
              onClick={() => handleServiceSelect(id)}
              style={{
                padding: '1.25rem',
                borderRadius: '10px',
                border: `2px solid ${isSelected ? service.color : palette.hairline}`,
                background: isSelected ? `${service.color}10` : 'rgba(255,255,255,0.02)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.3s',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = service.color;
                  e.currentTarget.style.background = `${service.color}05`;
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = palette.hairline;
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                }
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: `${service.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '8px',
              }}>
                <Icon size={20} color={service.color} />
              </div>
              <div style={{ color: palette.paper, fontSize: '15px', fontWeight: 600 }}>{service.label}</div>
              <div style={{ color: palette.muted, fontSize: '12px', marginTop: '4px' }}>{service.description}</div>
              <div style={{
                marginTop: '8px',
                display: 'flex',
                gap: '4px',
                flexWrap: 'wrap',
              }}>
                <span style={{
                  fontSize: '9px',
                  color: palette.textFaint,
                  background: 'rgba(255,255,255,0.03)',
                  padding: '2px 8px',
                  borderRadius: '10px',
                }}>
                  {service.fields.length} champs
                </span>
              </div>
              {isSelected && (
                <div style={{
                  marginTop: '8px',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  background: `${service.color}20`,
                  color: service.color,
                  fontSize: '10px',
                  display: 'inline-block',
                }}>
                  ✅ Sélectionné
                </div>
              )}
            </button>
          );
        })}
      </div>
      {errors.type_service && <p style={{ color: palette.negative, fontSize: '12px', marginTop: '8px' }}>{errors.type_service}</p>}
    </div>
  );

  const renderStep3 = () => {
    const serviceConfig = SERVICES_CONFIG[formData.type_service];
    const isServiceSelected = !!formData.type_service;

    return (
      <div>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: palette.paper, marginBottom: '0.5rem' }}>
          📋 Détails du projet
        </h3>
        <p style={{ color: palette.muted, fontSize: '13px', marginBottom: '1.5rem' }}>
          {isServiceSelected 
            ? `Décrivez votre projet ${serviceConfig?.label || ''} en détail.` 
            : 'Sélectionnez d\'abord un service à l\'étape précédente.'}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
              Description du projet ou du besoin *
            </label>
            <textarea
              value={formData.description_probleme}
              onChange={(e) => handleChange('description_probleme', e.target.value)}
              placeholder="Décrivez votre projet, vos objectifs et vos contraintes..."
              rows={3}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '6px',
                border: `1px solid ${errors.description_probleme ? palette.negative : palette.hairline}`,
                background: palette.ink,
                color: palette.paper,
                fontSize: '14px',
                fontFamily: "'IBM Plex Sans', sans-serif",
                resize: 'vertical',
                outline: 'none',
                transition: 'border-color 0.3s',
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
              onBlur={(e) => e.currentTarget.style.borderColor = errors.description_probleme ? palette.negative : palette.hairline}
            />
            {errors.description_probleme && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.description_probleme}</p>}
          </div>

          {/* Champs spécifiques au service */}
          {isServiceSelected && serviceConfig && serviceConfig.fields.map((field) => {
            const fieldError = errors[`service_details.${field.id}`];
            const value = formData.service_details[field.id] || '';
            
            if (field.type === 'select') {
              return (
                <div key={field.id}>
                  <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
                    {field.label} {field.required && '*'}
                  </label>
                  <select
                    value={value}
                    onChange={(e) => handleServiceDetailChange(field.id, e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '6px',
                      border: `1px solid ${fieldError ? palette.negative : palette.hairline}`,
                      background: palette.ink,
                      color: palette.paper,
                      fontSize: '14px',
                      outline: 'none',
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      transition: 'border-color 0.3s',
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
                    onBlur={(e) => e.currentTarget.style.borderColor = fieldError ? palette.negative : palette.hairline}
                  >
                    <option value="">Sélectionnez...</option>
                    {field.options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {fieldError && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{fieldError}</p>}
                </div>
              );
            }
            
            if (field.type === 'multiselect') {
              const selectedValues = Array.isArray(value) ? value : [];
              return (
                <div key={field.id} style={{ gridColumn: '1 / -1' }}>
                  <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
                    {field.label} {field.required && '*'}
                  </label>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: `1px solid ${fieldError ? palette.negative : palette.hairline}`,
                    background: palette.ink,
                    minHeight: '44px',
                    transition: 'border-color 0.3s',
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
                  onBlur={(e) => e.currentTarget.style.borderColor = fieldError ? palette.negative : palette.hairline}>
                    {field.options.map(opt => {
                      const isSelected = selectedValues.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            const newValues = isSelected 
                              ? selectedValues.filter(v => v !== opt)
                              : [...selectedValues, opt];
                            handleServiceDetailChange(field.id, newValues);
                          }}
                          style={{
                            padding: '4px 12px',
                            borderRadius: '12px',
                            border: `1px solid ${isSelected ? '#f59e0b' : palette.hairline}`,
                            background: isSelected ? 'rgba(245, 158, 11, 0.15)' : 'transparent',
                            color: isSelected ? '#f59e0b' : palette.muted,
                            cursor: 'pointer',
                            fontSize: '11px',
                            transition: 'all 0.3s',
                          }}
                        >
                          {isSelected ? '✓ ' : ''}{opt}
                        </button>
                      );
                    })}
                  </div>
                  {fieldError && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{fieldError}</p>}
                </div>
              );
            }
            
            if (field.type === 'textarea') {
              return (
                <div key={field.id} style={{ gridColumn: '1 / -1' }}>
                  <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
                    {field.label} {field.required && '*'}
                  </label>
                  <textarea
                    value={value}
                    onChange={(e) => handleServiceDetailChange(field.id, e.target.value)}
                    placeholder={field.placeholder || ''}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '6px',
                      border: `1px solid ${fieldError ? palette.negative : palette.hairline}`,
                      background: palette.ink,
                      color: palette.paper,
                      fontSize: '14px',
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      resize: 'vertical',
                      outline: 'none',
                      transition: 'border-color 0.3s',
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
                    onBlur={(e) => e.currentTarget.style.borderColor = fieldError ? palette.negative : palette.hairline}
                  />
                  {fieldError && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{fieldError}</p>}
                </div>
              );
            }
            
            // type: 'text'
            return (
              <div key={field.id}>
                <label style={{ color: palette.muted, fontSize: '12px', display: 'block', marginBottom: '4px' }}>
                  {field.label} {field.required && '*'}
                </label>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  border: `1px solid ${fieldError ? palette.negative : palette.hairline}`,
                  background: palette.ink,
                  transition: 'border-color 0.3s',
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
                onBlur={(e) => e.currentTarget.style.borderColor = fieldError ? palette.negative : palette.hairline}>
                  <FileText size={16} color={palette.muted} />
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => handleServiceDetailChange(field.id, e.target.value)}
                    placeholder={field.placeholder || ''}
                    style={{
                      flex: 1,
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: palette.paper,
                      fontSize: '14px',
                      fontFamily: "'IBM Plex Sans', sans-serif",
                    }}
                  />
                </div>
                {fieldError && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{fieldError}</p>}
              </div>
            );
          })}

          {!isServiceSelected && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem', color: palette.muted }}>
              <div style={{ fontSize: '48px', marginBottom: '1rem' }}>👆</div>
              <p>Veuillez sélectionner un service à l'étape 2 pour voir les champs spécifiques.</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderStep4 = () => (
    <div>
      <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: palette.paper, marginBottom: '0.5rem' }}>
        ✅ Validation et confirmation
      </h3>
      <p style={{ color: palette.muted, fontSize: '13px', marginBottom: '1.5rem' }}>
        Vérifiez vos informations avant de soumettre votre demande.
      </p>

      <div style={{
        background: palette.inkElevated,
        borderRadius: '8px',
        border: `1px solid ${palette.hairline}`,
        padding: '1.25rem',
        marginBottom: '1.25rem',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div><div style={{ color: palette.muted, fontSize: '10px' }}>Nom</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData.nom_complet || '-'}</div></div>
          <div><div style={{ color: palette.muted, fontSize: '10px' }}>Entreprise</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData.nom_entreprise || '-'}</div></div>
          <div><div style={{ color: palette.muted, fontSize: '10px' }}>Email</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData.email || '-'}</div></div>
          <div><div style={{ color: palette.muted, fontSize: '10px' }}>Téléphone</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData.telephone || '-'}</div></div>
          <div><div style={{ color: palette.muted, fontSize: '10px' }}>Secteur</div><div style={{ color: palette.paper, fontSize: '14px' }}>{formData.secteur || '-'}</div></div>
          <div><div style={{ color: palette.muted, fontSize: '10px' }}>Service</div><div style={{ color: '#f59e0b', fontSize: '14px', fontWeight: 500 }}>
            {formData.type_service ? SERVICES_CONFIG[formData.type_service]?.label || formData.type_service : '-'}
          </div></div>
        </div>
        {formData.type_service && SERVICES_CONFIG[formData.type_service] && (
          <div style={{ marginTop: '1rem', borderTop: `1px solid ${palette.hairline}`, paddingTop: '1rem' }}>
            <div style={{ color: palette.muted, fontSize: '10px', marginBottom: '0.5rem' }}>Détails du projet</div>
            {SERVICES_CONFIG[formData.type_service].fields.map(field => {
              const value = formData.service_details[field.id];
              if (!value || (Array.isArray(value) && value.length === 0)) return null;
              return (
                <div key={field.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                  <span style={{ color: palette.muted, fontSize: '12px' }}>{field.label}</span>
                  <span style={{ color: palette.paper, fontSize: '12px', fontWeight: 500, textAlign: 'right', maxWidth: '60%' }}>
                    {Array.isArray(value) ? value.join(', ') : value}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'start', gap: '10px', marginBottom: '1rem' }}>
        <input
          type="checkbox"
          checked={formData.accept_conditions}
          onChange={(e) => handleChange('accept_conditions', e.target.checked)}
          style={{ marginTop: '2px', accentColor: '#f59e0b', width: '18px', height: '18px', cursor: 'pointer' }}
        />
        <div>
          <span style={{ color: palette.paper, fontSize: '13px' }}>
            J'accepte les conditions générales
          </span>
          {errors.accept_conditions && <p style={{ color: palette.negative, fontSize: '11px', marginTop: '4px' }}>{errors.accept_conditions}</p>}
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      default: return null;
    }
  };

  return (
    <div style={{
      background: palette.inkElevated,
      border: `1px solid ${palette.hairline}`,
      borderRadius: "12px",
      padding: "2rem",
    }}>
      {renderStepIndicator()}
      {renderStepContent()}

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '2rem',
        paddingTop: '1.5rem',
        borderTop: `1px solid ${palette.hairline}`,
      }}>
        <button
          onClick={handleBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 24px',
            borderRadius: '6px',
            border: `1px solid ${palette.hairline}`,
            background: 'transparent',
            color: palette.muted,
            cursor: currentStep > 1 ? 'pointer' : 'default',
            opacity: currentStep > 1 ? 1 : 0.3,
            fontSize: '14px',
            fontFamily: "'IBM Plex Sans', sans-serif",
          }}
        >
          <ChevronLeft size={16} /> Précédent
        </button>

        <button
          onClick={handleNext}
          disabled={loading}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 32px',
            borderRadius: '6px',
            border: 'none',
            background: loading ? palette.hairline : 'linear-gradient(135deg, #f59e0b, #d97706)',
            color: loading ? palette.muted : 'white',
            cursor: loading ? 'default' : 'pointer',
            opacity: loading ? 0.5 : 1,
            fontSize: '14px',
            fontWeight: 600,
            fontFamily: "'IBM Plex Sans', sans-serif",
            transition: 'transform 0.3s, box-shadow 0.3s',
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.3)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          {loading ? (
            'Calcul en cours...'
          ) : currentStep === totalSteps ? (
            <>Générer mon devis <ChevronRight size={16} /></>
          ) : (
            <>Continuer <ChevronRight size={16} /></>
          )}
        </button>
      </div>
    </div>
  );
}