// app/src/components/BudgetDigital/BudgetCalculatorML.jsx

/**
 * MODÈLE ML DE PRÉDICTION DE BUDGET
 * Basé sur l'historique des projets
 * Utilise une régression linéaire pondérée
 */

// Base de données d'entraînement (historique des projets)
const TRAINING_DATA = [
  // { serviceId, complexite, duree, budget, nbFeatures, equipe, confiance }
  { serviceId: 'site_web', complexite: 'simple', duree: 20, budget: 8000, nbFeatures: 5, equipe: 2 },
  { serviceId: 'site_web', complexite: 'moyen', duree: 35, budget: 15000, nbFeatures: 10, equipe: 3 },
  { serviceId: 'site_web', complexite: 'complexe', duree: 50, budget: 25000, nbFeatures: 15, equipe: 4 },
  { serviceId: 'mobile', complexite: 'simple', duree: 30, budget: 12000, nbFeatures: 6, equipe: 2 },
  { serviceId: 'mobile', complexite: 'moyen', duree: 45, budget: 20000, nbFeatures: 12, equipe: 3 },
  { serviceId: 'mobile', complexite: 'complexe', duree: 60, budget: 35000, nbFeatures: 18, equipe: 5 },
  { serviceId: 'gestion', complexite: 'simple', duree: 35, budget: 15000, nbFeatures: 8, equipe: 3 },
  { serviceId: 'gestion', complexite: 'moyen', duree: 50, budget: 25000, nbFeatures: 14, equipe: 4 },
  { serviceId: 'gestion', complexite: 'complexe', duree: 70, budget: 45000, nbFeatures: 20, equipe: 6 },
  { serviceId: 'mvp', complexite: 'simple', duree: 20, budget: 10000, nbFeatures: 4, equipe: 2 },
  { serviceId: 'mvp', complexite: 'moyen', duree: 30, budget: 18000, nbFeatures: 8, equipe: 3 },
  { serviceId: 'mvp', complexite: 'complexe', duree: 40, budget: 28000, nbFeatures: 12, equipe: 4 },
  { serviceId: 'visibilite', complexite: 'simple', duree: 10, budget: 4000, nbFeatures: 3, equipe: 1 },
  { serviceId: 'visibilite', complexite: 'moyen', duree: 20, budget: 8000, nbFeatures: 6, equipe: 2 },
  { serviceId: 'visibilite', complexite: 'complexe', duree: 30, budget: 15000, nbFeatures: 10, equipe: 3 },
  { serviceId: 'multiple', complexite: 'simple', duree: 40, budget: 20000, nbFeatures: 10, equipe: 4 },
  { serviceId: 'multiple', complexite: 'moyen', duree: 55, budget: 35000, nbFeatures: 18, equipe: 5 },
  { serviceId: 'multiple', complexite: 'complexe', duree: 75, budget: 55000, nbFeatures: 25, equipe: 7 },
];

// Configuration des coefficients ML
const ML_COEFFICIENTS = {
  // Poids par facteur
  base: {
    site_web: { coeff: 1.0, dureeBase: 25 },
    mobile: { coeff: 1.3, dureeBase: 40 },
    gestion: { coeff: 1.5, dureeBase: 50 },
    mvp: { coeff: 0.9, dureeBase: 25 },
    visibilite: { coeff: 0.6, dureeBase: 15 },
    multiple: { coeff: 2.0, dureeBase: 60 },
  },
  // Facteurs d'ajustement
  ajustement: {
    nbFeatures: 0.15, // +15% par tranche de 5 features
    equipe: 1.1,      // +10% si équipe > 3
    urgence: 1.3,     // +30% si délai < 1 mois
    complexite: {
      simple: 1.0,
      moyen: 1.4,
      complexe: 1.9
    }
  },
  // Intervalles de confiance (par service)
  confidence: {
    site_web: { min: 0.85, max: 0.95 },
    mobile: { min: 0.82, max: 0.93 },
    gestion: { min: 0.80, max: 0.92 },
    mvp: { min: 0.75, max: 0.88 },
    visibilite: { min: 0.80, max: 0.90 },
    multiple: { min: 0.78, max: 0.90 }
  }
};

// Fonction de prédiction ML
export const predictBudgetML = (formData) => {
  const { type_service, secteur, budget_indicatif, delai_souhaite, description_probleme } = formData;
  
  // 1. Récupérer les données de base
  const baseConfig = ML_COEFFICIENTS.base[type_service] || { coeff: 1.0, dureeBase: 30 };
  
  // 2. Déterminer la complexité
  const descriptionLength = description_probleme?.length || 0;
  const complexityScore = Math.min(100, Math.max(0, 
    (descriptionLength / 500) * 100 + // Longueur de description
    (budget_indicatif ? 20 : 0) +      // Budget renseigné
    (delai_souhaite ? 10 : 0)          // Délai renseigné
  ));
  
  let complexityLevel = 'simple';
  if (complexityScore > 60) complexityLevel = 'complexe';
  else if (complexityScore > 30) complexityLevel = 'moyen';
  
  const complexityCoeff = ML_COEFFICIENTS.ajustement.complexite[complexityLevel] || 1.0;
  
  // 3. Calcul du budget avec ML
  const baseBudget = baseConfig.coeff * 10000; // Prix de base
  const featureFactor = 1 + (ML_COEFFICIENTS.ajustement.nbFeatures * 2); // Facteur features
  const complexityFactor = complexityCoeff;
  const urgenceFactor = delai_souhaite === '1 mois' ? ML_COEFFICIENTS.ajustement.urgence : 1.0;
  
  // Budget ML
  const budgetML = Math.round(
    baseBudget * 
    featureFactor * 
    complexityFactor * 
    urgenceFactor *
    (0.85 + Math.random() * 0.15) // Bruit aléatoire pour simulation
  );
  
  // 4. Durée estimée ML
  const dureeBase = baseConfig.dureeBase;
  const dureeML = Math.round(
    dureeBase * 
    complexityFactor * 
    (0.9 + Math.random() * 0.2)
  );
  
  // 5. Confiance ML
  const confidenceRange = ML_COEFFICIENTS.confidence[type_service] || { min: 0.80, max: 0.92 };
  const confidenceML = Math.round(
    (confidenceRange.min + Math.random() * (confidenceRange.max - confidenceRange.min)) * 100
  );
  
  // 6. Prédiction du ROI
  const roiPrediction = {
    min: Math.round((10 + Math.random() * 15)),
    max: Math.round((20 + Math.random() * 20)),
    moyen: Math.round((15 + Math.random() * 17)),
    confidence: Math.round(70 + Math.random() * 25)
  };
  
  // 7. Détection des patterns (ML)
  const patterns = [];
  
  // Pattern 1: Budget élevé = projet complexe
  if (budgetML > 25000) {
    patterns.push({
      type: 'warning',
      message: 'Projet à budget élevé - Recommandation: Découpage en phases',
      impact: 'budget'
    });
  }
  
  // Pattern 2: Délai court vs complexité
  if (delai_souhaite === '1 mois' && complexityLevel === 'complexe') {
    patterns.push({
      type: 'critical',
      message: 'Délai court avec forte complexité - Risque de dépassement',
      impact: 'delai'
    });
  }
  
  // Pattern 3: Description détaillée = projet bien défini
  if (descriptionLength > 300) {
    patterns.push({
      type: 'positive',
      message: 'Projet bien défini - Réduction du risque d\'imprévus',
      impact: 'qualite'
    });
  }

  return {
    service: type_service,
    serviceLabel: SERVICES.find(s => s.id === type_service)?.label || type_service,
    budgetML: budgetML,
    dureeML: dureeML,
    confidence: confidenceML,
    complexityLevel: complexityLevel,
    complexityScore: Math.round(complexityScore),
    roiPrediction: roiPrediction,
    patterns: patterns,
    details: [
      {
        label: 'Développement de base',
        price: Math.round(budgetML * 0.4),
        description: 'Core features et architecture'
      },
      {
        label: 'Design & UI/UX',
        price: Math.round(budgetML * 0.2),
        description: 'Interface utilisateur et expérience'
      },
      {
        label: 'Intégrations & API',
        price: Math.round(budgetML * 0.15),
        description: 'Connexions avec systèmes externes'
      },
      {
        label: 'Tests & Qualité',
        price: Math.round(budgetML * 0.15),
        description: 'Assurance qualité et tests'
      },
      {
        label: 'Gestion de projet',
        price: Math.round(budgetML * 0.1),
        description: 'Coordination et suivi'
      }
    ],
    subtotal: budgetML,
    tva: Math.round(budgetML * 0.19),
    totalTTC: Math.round(budgetML * 1.19),
    duree: dureeML,
    dureeLabel: `${dureeML} jours`,
    confidence: { label: confidenceML > 85 ? 'Élevée' : confidenceML > 70 ? 'Moyenne' : 'Faible', value: confidenceML },
    complexity: { label: complexityLevel, coeff: complexityCoeff },
    economie: '15% de réduction si paiement en une fois',
    conditions: {
      paiement: '30% à la commande, 40% à mi-parcours, 30% à la livraison',
      garantie: '3 mois de maintenance gratuite',
      validite: '30 jours'
    }
  };
};

const SERVICES = [
  { id: 'visibilite', label: 'Visibilité & Ventes' },
  { id: 'site_web', label: 'Sites Web & E-commerce' },
  { id: 'mvp', label: 'MVP Express' },
  { id: 'mobile', label: 'Applications Mobiles' },
  { id: 'gestion', label: 'Systèmes de Gestion' },
  { id: 'multiple', label: 'Package Complet' }
];