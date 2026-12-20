import { createAsyncThunk } from '@reduxjs/toolkit';
import { getJobRecommendations } from "../../API/recommendationAPI.js";

export const getJobRecommendationsThunk = createAsyncThunk(
    'application/getJobRecommendations',
    async (jobId, { rejectWithValue }) => {
        try { return (await getJobRecommendations(jobId)).data.data; }
        catch (error) { return rejectWithValue(error || 'Failed to get recommendations'); }
    }
);
