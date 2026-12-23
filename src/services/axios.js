import axios from 'axios';

// Both Vite dev server (vite.config.js) and Netlify (_redirects) proxy /api/v1
// to the backend on the same origin so httpOnly cookies work without CORS issues.
const API = axios.create({
    baseURL: '/api/v1',
    withCredentials: true,
    timeout: 25000,
});

API.interceptors.response.use(
    (res) => res,
    (error) => {
        if (error?.code === 'ECONNABORTED') {
            return Promise.reject('Request timed out. The server is taking too long to respond.');
        }

        if (!error?.response) {
            return Promise.reject('Network error. Please check your connection and try again.');
        }

        const data = error.response.data;
        const message =
            (typeof data === 'object' && (data?.message || data?.error)) ||
            (typeof data === 'string' && data.length < 200 ? data : null) ||
            error?.message ||
            'Something went wrong';

        return Promise.reject(message);
    }
);

export default API;
