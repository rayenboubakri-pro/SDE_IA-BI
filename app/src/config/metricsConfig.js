// app/src/config/metricsConfig.js
/**
 * CONFIGURATION DES 15 TYPES DE PRÉVISIONS
 * Chaque entreprise saisit ses données historiques pour chaque métrique
 */

export const METRIC_CATEGORIES = {
  financial: {
    key: 'financial',
    label: 'Finance',
    icon: 'DollarSign',
    color: '#22C55E',
    description: 'Indicateurs financiers',
  },
  commercial: {
    key: 'commercial',
    label: 'Commercial',
    icon: 'ShoppingCart',
    color: '#3B82F6',
    description: 'Ventes et clients',
  },
  operations: {
    key: 'operations',
    label: 'Opérations',
    icon: 'Package',
    color: '#8B5CF6',
    description: 'Production et stocks',
  },
  hr: {
    key: 'hr',
    label: 'RH',
    icon: 'Users',
    color: '#EC4899',
    description: 'Ressources humaines',
  },
  esg: {
    key: 'esg',
    label: 'ESG',
    icon: 'Leaf',
    color: '#10B981',
    description: 'Environnement, Social, Gouvernance',
  },
};

export const METRICS = [
  // ========================================================
  // 1. CHIFFRE D'AFFAIRES
  // ========================================================
  {
    key: 'revenue',
    label: 'Chiffre d\'affaires',
    category: 'financial',
    unit: 'TND',
    periodType: 'month',
    icon: 'DollarSign',
    color: '#22C55E',
    description: 'CA futur sur 12 mois',
    source: 'Table financials (ou saisie manuelle)',
    higherIsBetter: true,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
    exampleValues: [
      { month: '2024-01', value: 120000 },
      { month: '2024-02', value: 135000 },
      { month: '2024-03', value: 142000 },
    ],
  },

  // ========================================================
  // 2. TRÉSORERIE
  // ========================================================
  {
    key: 'cashflow',
    label: 'Trésorerie / Cash flow',
    category: 'financial',
    unit: 'TND',
    periodType: 'month',
    icon: 'Wallet',
    color: '#3B82F6',
    description: 'Solde de trésorerie mensuel',
    source: 'Mouvements bancaires',
    higherIsBetter: true,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 3. VENTES PAR PRODUIT
  // ========================================================
  {
    key: 'product_sales',
    label: 'Ventes par produit',
    category: 'commercial',
    unit: 'unités',
    periodType: 'month',
    icon: 'Package',
    color: '#06B6D4',
    description: 'Volume de ventes par SKU',
    source: 'Historique des ventes',
    higherIsBetter: true,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 4. DEMANDE CLIENT
  // ========================================================
  {
    key: 'orders',
    label: 'Demande client',
    category: 'commercial',
    unit: 'commandes',
    periodType: 'month',
    icon: 'ShoppingCart',
    color: '#3B82F6',
    description: 'Nombre de commandes',
    source: 'Commandes passées',
    higherIsBetter: true,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 5. NOMBRE D'EMPLOYÉS
  // ========================================================
  {
    key: 'headcount',
    label: 'Nombre d\'employés',
    category: 'hr',
    unit: 'employés',
    periodType: 'month',
    icon: 'Users',
    color: '#EC4899',
    description: 'Évolution des effectifs',
    source: 'RH',
    higherIsBetter: true,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 6. COÛTS OPÉRATIONNELS
  // ========================================================
  {
    key: 'operating_costs',
    label: 'Coûts opérationnels',
    category: 'financial',
    unit: 'TND',
    periodType: 'month',
    icon: 'TrendingDown',
    color: '#F87171',
    description: 'Charges mensuelles',
    source: 'Comptabilité',
    higherIsBetter: false,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 7. TRAFIC WEB / LEADS
  // ========================================================
  {
    key: 'web_traffic',
    label: 'Trafic web / Leads',
    category: 'commercial',
    unit: 'visiteurs',
    periodType: 'month',
    icon: 'Globe',
    color: '#8B5CF6',
    description: 'Visiteurs, conversions',
    source: 'Analytics',
    higherIsBetter: true,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 8. STOCK / INVENTAIRE
  // ========================================================
  {
    key: 'inventory',
    label: 'Stock / Inventaire',
    category: 'operations',
    unit: 'unités',
    periodType: 'month',
    icon: 'Package',
    color: '#A78BFA',
    description: 'Niveau de stock futur',
    source: 'ERP',
    higherIsBetter: true,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 9. SATISFACTION CLIENT (NPS)
  // ========================================================
  {
    key: 'nps',
    label: 'Satisfaction client (NPS)',
    category: 'commercial',
    unit: 'score',
    periodType: 'quarter',
    icon: 'Star',
    color: '#F6C100',
    description: 'Score NPS futur',
    source: 'Enquêtes',
    higherIsBetter: true,
    minMonthsForForecast: 4,
    forecastPeriods: 8,
  },

  // ========================================================
  // 10. SCORE ESG
  // ========================================================
  {
    key: 'esg_score',
    label: 'Score ESG',
    category: 'esg',
    unit: '/100',
    periodType: 'year',
    icon: 'Leaf',
    color: '#10B981',
    description: 'Score ESG futur',
    source: 'Table esg_raw',
    higherIsBetter: true,
    minMonthsForForecast: 2,
    forecastPeriods: 5,
  },

  // ========================================================
  // 11. MARGE BÉNÉFICIAIRE
  // ========================================================
  {
    key: 'profit_margin',
    label: 'Marge bénéficiaire',
    category: 'financial',
    unit: '%',
    periodType: 'quarter',
    icon: 'TrendingUp',
    color: '#F6C100',
    description: 'Marge nette',
    source: 'Comptabilité',
    higherIsBetter: true,
    minMonthsForForecast: 4,
    forecastPeriods: 8,
  },

  // ========================================================
  // 12. TAUX DE CHURN
  // ========================================================
  {
    key: 'churn_rate',
    label: 'Taux de churn',
    category: 'commercial',
    unit: '%',
    periodType: 'month',
    icon: 'UserMinus',
    color: '#F87171',
    description: 'Clients perdus',
    source: 'CRM',
    higherIsBetter: false,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 13. PRODUCTIVITÉ
  // ========================================================
  {
    key: 'productivity',
    label: 'Productivité',
    category: 'operations',
    unit: 'TND/employé',
    periodType: 'quarter',
    icon: 'Activity',
    color: '#22C55E',
    description: 'CA / employé',
    source: 'RH + Finance',
    higherIsBetter: true,
    minMonthsForForecast: 4,
    forecastPeriods: 8,
  },

  // ========================================================
  // 14. DÉLAIS DE PAIEMENT (DSO)
  // ========================================================
  {
    key: 'dso',
    label: 'Délais de paiement (DSO)',
    category: 'financial',
    unit: 'jours',
    periodType: 'month',
    icon: 'Clock',
    color: '#F97316',
    description: 'DSO (jours)',
    source: 'Comptabilité',
    higherIsBetter: false,
    minMonthsForForecast: 6,
    forecastPeriods: 12,
  },

  // ========================================================
  // 15. ENDETTEMENT
  // ========================================================
  {
    key: 'debt_ratio',
    label: 'Endettement',
    category: 'financial',
    unit: '%',
    periodType: 'quarter',
    icon: 'CreditCard',
    color: '#EF4444',
    description: 'Ratio dette/fonds propres',
    source: 'Bilan',
    higherIsBetter: false,
    minMonthsForForecast: 4,
    forecastPeriods: 8,
  },
];

export const getMetricsByCategory = (categoryKey) => {
  return METRICS.filter(m => m.category === categoryKey);
};

export const getMetric = (key) => {
  return METRICS.find(m => m.key === key);
};