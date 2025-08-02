// src/services/homeService.js
import api from './api';

export const getHomeData = async () => {
    try {
        const response = await api.get('/api/home-data');
        return response.data;
    } catch (error) {
        console.error("Error fetching home data:", error);
        throw error;
    }
};