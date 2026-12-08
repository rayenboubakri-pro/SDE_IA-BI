// app/src/services/companyMetricsService.js
import { supabase } from '../config/supabaseClient';

class CompanyMetricsService {
  constructor() {
    this.supabase = supabase;
  }

  /**
   * Récupère toutes les métriques d'une entreprise
   */
  async getCompanyMetrics(companyKey, metricType = null) {
    try {
      let query = this.supabase
        .from('company_metrics')
        .select('*')
        .eq('company_key', companyKey)
        .order('period_date', { ascending: true });

      if (metricType) {
        query = query.eq('metric_type', metricType);
      }

      const { data, error } = await query;
      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error) {
      console.error('Erreur récupération métriques:', error);
      return { success: false, error: error.message, data: [] };
    }
  }

  /**
   * Récupère les métriques d'un type spécifique
   */
  async getMetricHistory(companyKey, metricType) {
    try {
      const { data, error } = await this.supabase
        .from('company_metrics')
        .select('value, period_date, period_type')
        .eq('company_key', companyKey)
        .eq('metric_type', metricType)
        .order('period_date', { ascending: true });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Erreur historique métrique:', error);
      return [];
    }
  }

  /**
   * Ajoute ou met à jour une valeur
   */
  async upsertMetric({
    companyKey,
    companyName,
    metricType,
    category,
    value,
    periodDate,
    periodType = 'month',
    unit,
    notes,
  }) {
    try {
      const { data, error } = await this.supabase
        .from('company_metrics')
        .upsert([{
          company_key: companyKey,
          company_name: companyName,
          metric_type: metricType,
          category,
          value,
          period_date: periodDate,
          period_type: periodType,
          unit,
          notes,
        }], {
          onConflict: 'company_key,metric_type,period_date',
        })
        .select();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Erreur upsert métrique:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Ajoute plusieurs valeurs en batch
   */
  async bulkUpsertMetrics(companyKey, companyName, metricsArray) {
    try {
      const rows = metricsArray.map(m => ({
        company_key: companyKey,
        company_name: companyName,
        metric_type: m.metricType,
        category: m.category,
        value: m.value,
        period_date: m.periodDate,
        period_type: m.periodType || 'month',
        unit: m.unit,
        notes: m.notes,
      }));

      const { data, error } = await this.supabase
        .from('company_metrics')
        .upsert(rows, {
          onConflict: 'company_key,metric_type,period_date',
        })
        .select();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Erreur bulk upsert:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Supprime une valeur
   */
  async deleteMetric(companyKey, metricType, periodDate) {
    try {
      const { error } = await this.supabase
        .from('company_metrics')
        .delete()
        .eq('company_key', companyKey)
        .eq('metric_type', metricType)
        .eq('period_date', periodDate);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Erreur suppression:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Récupère le résumé (nombre de points par métrique)
   */
  async getSummary(companyKey) {
    try {
      const { data, error } = await this.supabase
        .from('company_metrics')
        .select('metric_type, category')
        .eq('company_key', companyKey);

      if (error) throw error;

      const summary = {};
      (data || []).forEach(row => {
        if (!summary[row.metric_type]) {
          summary[row.metric_type] = { count: 0, category: row.category };
        }
        summary[row.metric_type].count++;
      });

      return { success: true, data: summary };
    } catch (error) {
      console.error('Erreur résumé:', error);
      return { success: false, data: {} };
    }
  }
}

const companyMetricsService = new CompanyMetricsService();
export default companyMetricsService;