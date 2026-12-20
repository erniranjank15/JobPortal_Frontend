import API from '../services/axios';

export const getJobRecommendations = async (jobId) => API.get(`/recommendations/${jobId}`);
