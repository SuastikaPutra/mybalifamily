// src/services/tourPackageService.js
import api from './api';

export const getAllTourPackages = async () => {
    try {
        const response = await api.get('/api/tour-packages');
        return response.data;
    } catch (error) {
        console.error("Error fetching all tour packages:", error);
        throw error;
    }
};

export const getTourPackageBySlug = async (slug) => {
    try {
        const response = await api.get(`/api/tour-packages/${slug}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching tour package with slug ${slug}:`, error);
        throw error;
    }
};