// API service for communicating with the backend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

// Helper function for API requests
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error(`API request failed: ${error.message}`);
    throw error;
  }
};

// Model API functions
export const modelApi = {
  // Add a new model
  addModel: (modelData) => 
    apiRequest('/api/models', {
      method: 'POST',
      body: JSON.stringify(modelData),
    }),

  // Get all models
  getModels: () => 
    apiRequest('/api/models'),
};

// Competition API functions
export const competitionApi = {
  // Start a new competition
  startCompetition: (competitionData) => 
    apiRequest('/api/competition/start', {
      method: 'POST',
      body: JSON.stringify(competitionData),
    }),

  // Run a competition
  runCompetition: (runData) => 
    apiRequest('/api/competition/run', {
      method: 'POST',
      body: JSON.stringify(runData),
    }),

  // Evaluate responses
  evaluateResponses: (evaluationData) => 
    apiRequest('/api/competition/evaluate', {
      method: 'POST',
      body: JSON.stringify(evaluationData),
    }),

  // Get leaderboard
  getLeaderboard: (roundId) => 
    apiRequest(`/api/competition/${roundId}/leaderboard`),
};