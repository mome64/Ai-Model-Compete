import { useState } from 'react';
import { modelApi, competitionApi } from '@/lib/api';

export const useCompetition = () => {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchModels = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await modelApi.getModels();
      setModels(response.data);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const addModel = async (modelData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await modelApi.addModel(modelData);
      // Refresh models list
      await fetchModels();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const startCompetition = async (competitionData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await competitionApi.startCompetition(competitionData);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const runCompetition = async (runData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await competitionApi.runCompetition(runData);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const evaluateResponses = async (evaluationData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await competitionApi.evaluateResponses(evaluationData);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getLeaderboard = async (roundId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await competitionApi.getLeaderboard(roundId);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    models,
    loading,
    error,
    fetchModels,
    addModel,
    startCompetition,
    runCompetition,
    evaluateResponses,
    getLeaderboard
  };
};