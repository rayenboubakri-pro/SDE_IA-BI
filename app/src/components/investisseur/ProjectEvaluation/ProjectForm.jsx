// app/src/components/investisseur/ProjectEvaluation/ProjectForm.jsx
import { useState } from 'react';
import { 
  Building2, TrendingUp, Shield, Users, Clock, 
  BarChart3, FileText, HelpCircle, Info,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { palette } from '../../../config/theme';

const SECTORS = [
  'Technologies de l\'information (TIC)',
  'Énergie renouvelable',
  'Agroalimentaire',
  'Industrie manufacturière',
  'Tourisme et hôtellerie',
  'Services financiers',
  'Immobilier',
  'Logistique et transport',
  'Santé',
  'Éducation',
  'Autre'
];

const PROJECT_TYPES = [
  'Création d\'entreprise',
  'Extension',
  'Innovation technologique',
  'Transfert de technologie',
  'Export',
  'Partnership/Joint-venture'
];

export default function ProjectForm({ onSubmit }) {
  const [step, setStep] = useState(1);
  const [expandedSections, setExpandedSections] = useState({
    general: true,
    financial: true,
    market: true,
    risk: true,
    impact: true,
    feasibility: true
  });
  const [formData, setFormData] = useState({
    // Informations générales
    projectName: '',
    sector: '',
    projectType: '',
    description: '',
    region: '',
    // Critères financiers
    financial: {
      roi: null,
      payback: null,
      margin: null
    },
    // Critères marché
    market: {
      marketSize: null,
      marketGrowth: null,
      competition: null
    },
    // Critères risques
    risk: {
      regulatory: null,
      technology: null,
      supply: null
    },
    // Critères impact
    impact: {
      jobs: null,
      localValue: null,
      exports: null
    },
    // Critères faisabilité
    feasibility: {
      team: null,
      infrastructure: null,
      timeline: null
    }
  });

  const [errors, setErrors] = useState({});

  const handleGeneralChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleCriteriaChange = (category, field, value) => {
    setFormData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const validateGeneral = () => {
    const newErrors = {};
    if (!formData.projectName) newErrors.projectName = 'Le nom du projet est requis';
    if (!formData.sector) newErrors.sector = 'Le secteur est requis';
    if (!formData.projectType) newErrors.projectType = 'Le type de projet est requis';
    if (!formData.region) newErrors.region = 'La région est requise';
    return newErrors;
  };

  const validateStep1 = () => {
    const errors = validateGeneral();
    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
    } else if (step === 2) {
      // Valider que tous les critères sont remplis
      const categories = ['financial', 'market', 'risk', 'impact', 'feasibility'];
      let hasMissing = false;
      categories.forEach(cat => {
        const values = Object.values(formData[cat]);
        if (values.some(v => v === null || v === undefined)) {
          hasMissing = true;
        }
      });
      if (hasMissing) {
        alert('Veuillez répondre à toutes les questions.');
        return;
      }
      onSubmit(formData);
    }
  };

  const renderGeneralStep = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ 
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "24px",
          color: palette.paper,
          marginBottom: "0.5rem"
        }}>
          Informations générales du projet
        </h2>
        <p style={{ color: palette.muted, fontSize: "14px" }}>
          Renseignez les informations de base de votre projet.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Nom du projet */}
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ 
            display: 'block', 
            fontSize: "13px", 
            color: palette.muted,
            marginBottom: "6px"
          }}>
            Nom du projet *
          </label>
          <input
            type="text"
            value={formData.projectName}
            onChange={(e) => handleGeneralChange('projectName', e.target.value)}
            placeholder="Ex: Plateforme Fintech Tunisie"
            style={{
              width: '100%',
              background: palette.inkElevated,
              border: `1px solid ${errors.projectName ? palette.negative : palette.hairline}`,
              borderRadius: "4px",
              padding: "12px",
              color: palette.paper,
              fontSize: "14px",
              outline: 'none',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          />
          {errors.projectName && (
            <p style={{ color: palette.negative, fontSize: "12px", marginTop: "4px" }}>
              {errors.projectName}
            </p>
          )}
        </div>

        {/* Secteur */}
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: "13px", 
            color: palette.muted,
            marginBottom: "6px"
          }}>
            Secteur d'activité *
          </label>
          <select
            value={formData.sector}
            onChange={(e) => handleGeneralChange('sector', e.target.value)}
            style={{
              width: '100%',
              background: palette.inkElevated,
              border: `1px solid ${errors.sector ? palette.negative : palette.hairline}`,
              borderRadius: "4px",
              padding: "12px",
              color: palette.paper,
              fontSize: "14px",
              outline: 'none',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          >
            <option value="">Sélectionnez un secteur</option>
            {SECTORS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.sector && (
            <p style={{ color: palette.negative, fontSize: "12px", marginTop: "4px" }}>
              {errors.sector}
            </p>
          )}
        </div>

        {/* Type de projet */}
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: "13px", 
            color: palette.muted,
            marginBottom: "6px"
          }}>
            Type de projet *
          </label>
          <select
            value={formData.projectType}
            onChange={(e) => handleGeneralChange('projectType', e.target.value)}
            style={{
              width: '100%',
              background: palette.inkElevated,
              border: `1px solid ${errors.projectType ? palette.negative : palette.hairline}`,
              borderRadius: "4px",
              padding: "12px",
              color: palette.paper,
              fontSize: "14px",
              outline: 'none',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          >
            <option value="">Sélectionnez un type</option>
            {PROJECT_TYPES.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.projectType && (
            <p style={{ color: palette.negative, fontSize: "12px", marginTop: "4px" }}>
              {errors.projectType}
            </p>
          )}
        </div>

        {/* Région */}
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: "13px", 
            color: palette.muted,
            marginBottom: "6px"
          }}>
            Région *
          </label>
          <select
            value={formData.region}
            onChange={(e) => handleGeneralChange('region', e.target.value)}
            style={{
              width: '100%',
              background: palette.inkElevated,
              border: `1px solid ${errors.region ? palette.negative : palette.hairline}`,
              borderRadius: "4px",
              padding: "12px",
              color: palette.paper,
              fontSize: "14px",
              outline: 'none',
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          >
            <option value="">Sélectionnez une région</option>
            <option value="Tunis">Tunis</option>
            <option value="Sfax">Sfax</option>
            <option value="Sousse">Sousse</option>
            <option value="Kairouan">Kairouan</option>
            <option value="Bizerte">Bizerte</option>
            <option value="Gabès">Gabès</option>
            <option value="Ariana">Ariana</option>
            <option value="Ben Arous">Ben Arous</option>
            <option value="Manouba">Manouba</option>
            <option value="Nabeul">Nabeul</option>
            <option value="Zaghouan">Zaghouan</option>
            <option value="Béja">Béja</option>
            <option value="Jendouba">Jendouba</option>
            <option value="Le Kef">Le Kef</option>
            <option value="Siliana">Siliana</option>
            <option value="Mahdia">Mahdia</option>
            <option value="Monastir">Monastir</option>
            <option value="Kasserine">Kasserine</option>
            <option value="Sidi Bouzid">Sidi Bouzid</option>
            <option value="Gafsa">Gafsa</option>
            <option value="Tozeur">Tozeur</option>
            <option value="Kébili">Kébili</option>
            <option value="Medenine">Medenine</option>
            <option value="Tataouine">Tataouine</option>
          </select>
          {errors.region && (
            <p style={{ color: palette.negative, fontSize: "12px", marginTop: "4px" }}>
              {errors.region}
            </p>
          )}
        </div>

        {/* Description */}
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ 
            display: 'block', 
            fontSize: "13px", 
            color: palette.muted,
            marginBottom: "6px"
          }}>
            Description du projet
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleGeneralChange('description', e.target.value)}
            placeholder="Décrivez brièvement votre projet..."
            rows={3}
            style={{
              width: '100%',
              background: palette.inkElevated,
              border: `1px solid ${palette.hairline}`,
              borderRadius: "4px",
              padding: "12px",
              color: palette.paper,
              fontSize: "14px",
              outline: 'none',
              fontFamily: "'IBM Plex Sans', sans-serif",
              resize: 'vertical',
            }}
          />
        </div>
      </div>
    </div>
  );

  const renderCriteriaSection = (category, config) => {
    const Icon = config.icon;
    const isExpanded = expandedSections[category];
    const values = formData[category];
    
    return (
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "8px",
        marginBottom: "1rem",
        overflow: 'hidden',
      }}>
        <button
          onClick={() => toggleSection(category)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: "1rem 1.5rem",
            background: 'transparent',
            border: 'none',
            color: palette.paper,
            cursor: 'pointer',
            fontFamily: "'IBM Plex Sans', sans-serif",
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Icon size={20} color={palette.teal} />
            <span style={{ fontWeight: 500, fontSize: "16px" }}>{config.label}</span>
            <span style={{
              fontSize: "12px",
              color: palette.muted,
              background: 'rgba(255,255,255,0.05)',
              padding: "2px 8px",
              borderRadius: "10px",
            }}>
              Poids: {config.weight}%
            </span>
          </div>
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {isExpanded && (
          <div style={{ padding: "0 1.5rem 1.5rem 1.5rem" }}>
            {config.questions.map((q) => (
              <div key={q.id} style={{ marginBottom: "1.25rem" }}>
                <label style={{
                  display: 'block',
                  fontSize: "14px",
                  color: palette.paper,
                  marginBottom: "8px",
                }}>
                  {q.label}
                  <span style={{ color: palette.muted, fontSize: "12px", marginLeft: "8px" }}>
                    (Sélectionnez une option)
                  </span>
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {q.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleCriteriaChange(category, q.id, opt.value)}
                      style={{
                        padding: "8px 12px",
                        borderRadius: "4px",
                        border: `1px solid ${values[q.id] === opt.value ? palette.teal : palette.hairline}`,
                        background: values[q.id] === opt.value ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
                        color: values[q.id] === opt.value ? palette.teal : palette.muted,
                        cursor: 'pointer',
                        fontSize: "13px",
                        textAlign: 'left',
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        transition: 'all 0.2s',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderCriteriaStep = () => (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h2 style={{ 
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "24px",
          color: palette.paper,
          marginBottom: "0.5rem"
        }}>
          Évaluation du projet
        </h2>
        <p style={{ color: palette.muted, fontSize: "14px" }}>
          Répondez aux questions pour obtenir une évaluation complète de votre projet.
        </p>
      </div>

      {renderCriteriaSection('financial', {
        label: 'Rentabilité financière',
        icon: TrendingUp,
        weight: 25,
        questions: [
          {
            id: 'roi',
            label: 'Quel est le ROI (Return On Investment) projeté ?',
            options: [
              { value: 25, label: '> 30%' },
              { value: 18, label: '20% - 30%' },
              { value: 10, label: '10% - 20%' },
              { value: 5, label: '< 10%' }
            ]
          },
          {
            id: 'payback',
            label: 'Délai de récupération de l\'investissement',
            options: [
              { value: 20, label: '< 2 ans' },
              { value: 14, label: '2 - 4 ans' },
              { value: 8, label: '4 - 6 ans' },
              { value: 3, label: '> 6 ans' }
            ]
          },
          {
            id: 'margin',
            label: 'Marge bénéficiaire nette projetée',
            options: [
              { value: 25, label: '> 25%' },
              { value: 18, label: '15% - 25%' },
              { value: 10, label: '5% - 15%' },
              { value: 3, label: '< 5%' }
            ]
          }
        ]
      })}

      {renderCriteriaSection('market', {
        label: 'Potentiel de marché',
        icon: BarChart3,
        weight: 20,
        questions: [
          {
            id: 'marketSize',
            label: 'Taille du marché cible en Tunisie',
            options: [
              { value: 25, label: '> 100M TND' },
              { value: 18, label: '50M - 100M TND' },
              { value: 10, label: '10M - 50M TND' },
              { value: 5, label: '< 10M TND' }
            ]
          },
          {
            id: 'marketGrowth',
            label: 'Taux de croissance annuel du secteur',
            options: [
              { value: 25, label: '> 10%' },
              { value: 18, label: '5% - 10%' },
              { value: 10, label: '2% - 5%' },
              { value: 5, label: '< 2%' }
            ]
          },
          {
            id: 'competition',
            label: 'Niveau de concurrence sur le marché',
            options: [
              { value: 20, label: 'Faible - marché émergent' },
              { value: 12, label: 'Modéré - quelques acteurs' },
              { value: 6, label: 'Élevé - marché saturé' },
              { value: 2, label: 'Très élevé - guerre de prix' }
            ]
          }
        ]
      })}

      {renderCriteriaSection('risk', {
        label: 'Analyse des risques',
        icon: Shield,
        weight: 20,
        questions: [
          {
            id: 'regulatory',
            label: 'Risque réglementaire et administratif',
            options: [
              { value: 25, label: 'Faible - procédures simplifiées' },
              { value: 18, label: 'Modéré - conformité standard' },
              { value: 10, label: 'Élevé - nombreuses autorisations' },
              { value: 5, label: 'Très élevé - secteur régulé' }
            ]
          },
          {
            id: 'technology',
            label: 'Risque technologique et d\'innovation',
            options: [
              { value: 25, label: 'Faible - technologies matures' },
              { value: 18, label: 'Modéré - technologies éprouvées' },
              { value: 10, label: 'Élevé - technologies émergentes' },
              { value: 5, label: 'Très élevé - R&D intensive' }
            ]
          },
          {
            id: 'supply',
            label: 'Risque d\'approvisionnement et logistique',
            options: [
              { value: 25, label: 'Faible - fournisseurs locaux' },
              { value: 18, label: 'Modéré - sources diversifiées' },
              { value: 10, label: 'Élevé - dépendance importation' },
              { value: 5, label: 'Très élevé - chaîne complexe' }
            ]
          }
        ]
      })}

      {renderCriteriaSection('impact', {
        label: 'Impact socio-économique',
        icon: Users,
        weight: 20,
        questions: [
          {
            id: 'jobs',
            label: 'Nombre d\'emplois directs créés',
            options: [
              { value: 25, label: '> 50 emplois' },
              { value: 18, label: '20 - 50 emplois' },
              { value: 10, label: '5 - 20 emplois' },
              { value: 5, label: '< 5 emplois' }
            ]
          },
          {
            id: 'localValue',
            label: 'Valeur ajoutée locale (% du CA)',
            options: [
              { value: 25, label: '> 70%' },
              { value: 18, label: '50% - 70%' },
              { value: 10, label: '30% - 50%' },
              { value: 5, label: '< 30%' }
            ]
          },
          {
            id: 'exports',
            label: 'Potentiel d\'exportation',
            options: [
              { value: 25, label: '> 50% du CA' },
              { value: 18, label: '25% - 50% du CA' },
              { value: 10, label: '10% - 25% du CA' },
              { value: 5, label: '< 10% du CA' }
            ]
          }
        ]
      })}

      {renderCriteriaSection('feasibility', {
        label: 'Faisabilité opérationnelle',
        icon: Clock,
        weight: 15,
        questions: [
          {
            id: 'team',
            label: 'Qualification de l\'équipe projet',
            options: [
              { value: 25, label: 'Expérimentée - plus de 10 ans' },
              { value: 18, label: 'Confirmée - 5 à 10 ans' },
              { value: 10, label: 'Débutante - 2 à 5 ans' },
              { value: 5, label: 'Junior - moins de 2 ans' }
            ]
          },
          {
            id: 'infrastructure',
            label: 'Infrastructures disponibles',
            options: [
              { value: 25, label: 'Excellent - clé en main' },
              { value: 18, label: 'Bon - à adapter' },
              { value: 10, label: 'Moyen - à construire' },
              { value: 5, label: 'Faible - tout à créer' }
            ]
          },
          {
            id: 'timeline',
            label: 'Délai de mise en œuvre',
            options: [
              { value: 25, label: '< 6 mois' },
              { value: 18, label: '6 - 12 mois' },
              { value: 10, label: '12 - 24 mois' },
              { value: 5, label: '> 24 mois' }
            ]
          }
        ]
      })}
    </div>
  );

  return (
    <div>
      <div style={{
        background: palette.inkElevated,
        border: `1px solid ${palette.hairline}`,
        borderRadius: "8px",
        padding: "2rem",
      }}>
        {step === 1 && renderGeneralStep()}
        {step === 2 && renderCriteriaStep()}

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: "2rem",
          paddingTop: "1.5rem",
          borderTop: `1px solid ${palette.hairline}`,
        }}>
          {step === 2 ? (
            <button
              onClick={() => setStep(1)}
              style={{
                background: 'transparent',
                border: `1px solid ${palette.hairline}`,
                color: palette.muted,
                padding: "10px 24px",
                borderRadius: "4px",
                cursor: 'pointer',
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "14px",
              }}
            >
              Précédent
            </button>
          ) : (
            <div />
          )}
          <button
            onClick={handleNext}
            style={{
              background: palette.teal,
              color: palette.ink,
              border: 'none',
              padding: "10px 32px",
              borderRadius: "4px",
              cursor: 'pointer',
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontWeight: 500,
              fontSize: "14px",
            }}
          >
            {step === 1 ? 'Continuer →' : 'Évaluer le projet'}
          </button>
        </div>
      </div>
    </div>
  );
}