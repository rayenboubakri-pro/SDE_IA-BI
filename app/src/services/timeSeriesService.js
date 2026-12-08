// app/src/services/timeSeriesService.js
/**
 * SERVICE DE PRÉVISION DE SÉRIES TEMPORELLES
 * 
 * Algorithmes :
 * - Régression linéaire (moindres carrés)
 * - Lissage exponentiel
 * - Détection de saisonnalité
 * - Intervalles de confiance
 */

class TimeSeriesService {
  /**
   * Régression linéaire simple
   */
  linearRegression(values) {
    const n = values.length;
    if (n < 2) return { slope: 0, intercept: values[0] || 0, r2: 0 };

    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    
    values.forEach((y, x) => {
      sumX += x;
      sumY += y;
      sumXY += x * y;
      sumX2 += x * x;
    });

    const denominator = n * sumX2 - sumX * sumX;
    if (denominator === 0) return { slope: 0, intercept: sumY / n, r2: 0 };

    const slope = (n * sumXY - sumX * sumY) / denominator;
    const intercept = (sumY - slope * sumX) / n;

    // R²
    const yMean = sumY / n;
    let ssTot = 0, ssRes = 0;
    values.forEach((y, x) => {
      ssTot += Math.pow(y - yMean, 2);
      ssRes += Math.pow(y - (slope * x + intercept), 2);
    });
    const r2 = ssTot > 0 ? 1 - (ssRes / ssTot) : 0;

    return { slope, intercept, r2: Math.max(0, r2) };
  }

  /**
   * Lissage exponentiel
   */
  exponentialSmoothing(values, alpha = 0.4) {
    if (values.length === 0) return [];
    const result = [values[0]];
    for (let i = 1; i < values.length; i++) {
      result.push(alpha * values[i] + (1 - alpha) * result[i - 1]);
    }
    return result;
  }

  /**
   * Moyenne mobile
   */
  movingAverage(values, window = 3) {
    const result = [];
    for (let i = 0; i < values.length; i++) {
      const start = Math.max(0, i - window + 1);
      const slice = values.slice(start, i + 1);
      result.push(slice.reduce((s, v) => s + v, 0) / slice.length);
    }
    return result;
  }

  /**
   * Détection de saisonnalité
   */
  detectSeasonality(values, period = 4) {
    if (values.length < period * 2) return null;
    
    const seasonality = new Array(period).fill(0);
    const counts = new Array(period).fill(0);

    values.forEach((v, i) => {
      seasonality[i % period] += v;
      counts[i % period]++;
    });

    const averages = seasonality.map((s, i) => counts[i] > 0 ? s / counts[i] : 1);
    const globalAvg = averages.reduce((s, a) => s + a, 0) / period;
    
    if (globalAvg === 0) return null;
    return averages.map(a => a / globalAvg);
  }

  /**
   * MAPE (Mean Absolute Percentage Error)
   */
  calculateMAPE(actual, predicted) {
    if (actual.length !== predicted.length || actual.length === 0) return null;
    
    let sum = 0, count = 0;
    actual.forEach((a, i) => {
      if (a !== 0) {
        sum += Math.abs((a - predicted[i]) / a);
        count++;
      }
    });
    
    return count > 0 ? (sum / count) * 100 : null;
  }

  /**
   * Prévision d'une série temporelle
   */
  forecast(values, options = {}) {
    const {
      periods = 12,
      periodType = 'month',
      seasonalityPeriod = 4,
      useSmoothing = true,
    } = options;

    if (!values || values.length === 0) {
      return {
        forecasts: [],
        historical: [],
        metrics: { r2: 0, mape: null, trend: 'unknown', slope: 0, volatility: 0 },
      };
    }

    // 1. Lisser
    const smoothed = useSmoothing 
      ? this.exponentialSmoothing(values, 0.4)
      : [...values];

    // 2. Régression
    const regression = this.linearRegression(smoothed);

    // 3. Saisonnalité
    const seasonality = this.detectSeasonality(values, seasonalityPeriod);

    // 4. Volatilité
    const residuals = smoothed.map((v, i) => v - (regression.slope * i + regression.intercept));
    const residualsMean = residuals.reduce((s, r) => s + r, 0) / residuals.length;
    const variance = residuals.reduce((s, r) => s + Math.pow(r - residualsMean, 2), 0) / residuals.length;
    const volatility = Math.sqrt(variance);

    // 5. Générer les prévisions
    const forecasts = [];
    const lastIndex = values.length - 1;
    const lastValue = values[lastIndex];

    for (let i = 1; i <= periods; i++) {
      const x = lastIndex + i;
      let value = regression.slope * x + regression.intercept;

      // Saisonnalité
      if (seasonality) {
        const seasonalIndex = (lastIndex + i) % seasonalityPeriod;
        value *= seasonality[seasonalIndex];
      }

      // Intervalle de confiance (±1.96 * σ)
      const confidenceRange = volatility * 1.96 * Math.sqrt(1 + i / values.length);
      const min = Math.max(0, Math.round(value - confidenceRange));
      const max = Math.round(value + confidenceRange);

      forecasts.push({
        index: i,
        value: Math.max(0, Math.round(value)),
        min,
        max,
        confidence: Math.max(30, Math.round(95 - i * (60 / periods))),
      });
    }

    // 6. Tendance
    const threshold = Math.abs(lastValue) * 0.01;
    const trend = regression.slope > threshold ? 'up' :
                  regression.slope < -threshold ? 'down' : 'stable';

    // 7. MAPE (validation)
    let mape = null;
    if (values.length > 4) {
      const trainSize = Math.floor(values.length * 0.8);
      const train = smoothed.slice(0, trainSize);
      const test = values.slice(trainSize);
      
      if (train.length >= 2 && test.length > 0) {
        const trainReg = this.linearRegression(train);
        const predictions = test.map((_, i) => {
          return trainReg.slope * (train.length + i) + trainReg.intercept;
        });
        mape = this.calculateMAPE(test, predictions);
      }
    }

    return {
      forecasts,
      historical: values.map((v, i) => ({ index: i, value: v })),
      metrics: {
        r2: Math.round(regression.r2 * 100) / 100,
        mape: mape ? Math.round(mape * 10) / 10 : null,
        trend,
        slope: Math.round(regression.slope * 100) / 100,
        volatility: Math.round(volatility * 100) / 100,
        seasonality: seasonality ? seasonality.map(s => Math.round(s * 100) / 100) : null,
      },
    };
  }

  /**
   * Prévisions multiples
   */
  forecastMultiple(series, options = {}) {
    const result = {};
    Object.entries(series).forEach(([key, values]) => {
      result[key] = this.forecast(values, options);
    });
    return result;
  }
}

const timeSeriesService = new TimeSeriesService();
export default timeSeriesService;