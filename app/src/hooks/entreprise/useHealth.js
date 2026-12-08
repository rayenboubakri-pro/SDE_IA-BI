// app/src/hooks/entreprise/useHealth.js
import { useState, useEffect, useCallback } from 'react';
import {
  getHealthIndicators,
  upsertHealthIndicator,
  calculateHealthScore,
  getHealthHistory,
  getLatestHealthScore,
  getHealthTrends,
  predictFutureScores,
  generateHealthRecommendations,
  getHealthRecommendations,
  markRecommendationAsRead
} from '../../services/supabase/health';

export const useHealth = (profileId) => {
  const [indicators, setIndicators] = useState([]);
  const [scores, setScores] = useState(null);
  const [history, setHistory] = useState([]);
  const [trends, setTrends] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);

  const loadAllData = useCallback(async () => {
    if (!profileId) { setLoading(false); return; }
    setLoading(true);
    setError(null);

    try {
      const [indicatorsRes, scoresRes, historyRes, trendsRes, recsRes] = await Promise.all([
        getHealthIndicators(profileId),
        getLatestHealthScore(profileId),
        getHealthHistory(profileId),
        getHealthTrends(profileId),
        getHealthRecommendations(profileId)
      ]);

      setIndicators(indicatorsRes.data || []);
      setScores(scoresRes.data);
      setHistory(historyRes.data || []);
      setTrends(trendsRes.data);
      setRecommendations(recsRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [profileId]);

  useEffect(() => { loadAllData(); }, [loadAllData]);

  const saveIndicator = useCallback(async (indicatorData) => {
    setLoading(true);
    try {
      const { data, error } = await upsertHealthIndicator({
        profile_id: profileId,
        ...indicatorData
      });
      if (error) throw new Error(error);
      await loadAllData();
      await calculateHealthScore(profileId);
      return { data, error: null };
    } catch (err) {
      setError(err.message);
      return { data: null, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [profileId, loadAllData]);

  const recalculateScores = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await calculateHealthScore(profileId);
      if (error) throw new Error(error);
      setScores(data);
      await loadAllData();
      return { data, error: null };
    } catch (err) {
      setError(err.message);
      return { data: null, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [profileId, loadAllData]);

  const generateRecommendations = useCallback(async () => {
    setGenerating(true);
    try {
      const { data, error } = await generateHealthRecommendations(profileId);
      if (error) throw new Error(error);
      const { data: recsData } = await getHealthRecommendations(profileId);
      setRecommendations(recsData || []);
      return { data, error: null };
    } catch (err) {
      setError(err.message);
      return { data: null, error: err.message };
    } finally {
      setGenerating(false);
    }
  }, [profileId]);

  return {
    indicators,
    scores,
    history,
    trends,
    predictions,
    recommendations,
    loading,
    generating,
    error,
    loadAllData,
    saveIndicator,
    recalculateScores,
    generateRecommendations,
    markRecommendationAsRead
  };
};