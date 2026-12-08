// app/src/services/groqAnalysisService.js
import groqService from './groqService';

class GroqAnalysisService {
  // Analyse de tendances
  async analyzeTrends(sector, region, historicalData) {
    const prompt = `
      Analyse les tendances économiques pour le secteur ${sector} en ${region}.
      
      Données récentes:
      ${historicalData.map(d => `- ${d.date}: ${d.value}%`).join('\n')}
      
      Questions à répondre:
      1. Quelle est la tendance dominante?
      2. Y a-t-il des signaux de retournement?
      3. Quels facteurs macroéconomiques influencent ce secteur?
      4. Quelles sont les perspectives à 6 et 12 mois?
    `;

    return await groqService.ask(prompt, { sector, region });
  }

  // Analyse de risques
  async analyzeRisks(sector, region, scenario) {
    const prompt = `
      Identifie les risques majeurs pour un investissement de ${scenario.investment}M TND 
      dans le secteur ${sector} en ${region}.
      
      Facteurs de risque:
      - Croissance prévue: ${scenario.growth}%
      - Inflation: ${scenario.inflation}%
      - Concurrence: ${scenario.competition}/5
      
      Donne une analyse structurée avec:
      1. Risques financiers
      2. Risques opérationnels
      3. Risques réglementaires
      4. Mitigation recommandée
    `;

    return await groqService.ask(prompt, { sector, region });
  }

  // Génération de recommandations
  async generateRecommendations(sector, region, predictions) {
    const prompt = `
      Basé sur les prédictions suivantes pour ${sector} en ${region}:
      
      Prédictions à 6 mois: ${predictions.slice(0, 6).map(p => `- ${p.horizon} mois: ${p.predictedValue}%`).join('\n')}
      
      Prédictions à 12 mois: ${predictions.slice(6, 12).map(p => `- ${p.horizon} mois: ${p.predictedValue}%`).join('\n')}
      
      Génère des recommandations d'investissement personnalisées avec:
      1. Montant recommandé
      2. Horizon d'investissement
      3. Stratégie d'entrée
      4. Points de sortie
      5. Ratio risque/récompense
    `;

    return await groqService.ask(prompt, { sector, region });
  }

  // Analyse sectorielle comparative
  async comparativeAnalysis(sectors, region) {
    const prompt = `
      Compare les secteurs suivants pour investissement en ${region}:
      ${sectors.join(', ')}
      
      Pour chaque secteur, analyse:
      1. Potentiel de croissance
      2. Niveau de risque
      3. Barrières à l'entrée
      4. Tendances actuelles
      
      Classe les secteurs par ordre de préférence pour un investisseur.
    `;

    return await groqService.ask(prompt, { sector: sectors.join('+'), region });
  }

  // Rapport personnalisé
  async generateCustomReport(data) {
    const prompt = `
      Génère un rapport d'investissement personnalisé basé sur:
      
      Secteur: ${data.sector}
      Région: ${data.region}
      Montant: ${data.amount}M TND
      Horizon: ${data.horizon} mois
      Profil de risque: ${data.riskProfile}
      
      Objectifs: ${data.objectives.join(', ')}
      
      Le rapport doit inclure:
      1. Résumé exécutif
      2. Analyse du marché
      3. Recommandations stratégiques
      4. Plan d'action
      5. Prévisions financières
    `;

    return await groqService.ask(prompt, data);
  }
}

export default new GroqAnalysisService();