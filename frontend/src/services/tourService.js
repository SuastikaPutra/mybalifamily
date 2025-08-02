// src/services/tourService.js
import api from './api';

export const getTourBySlug = async (slug) => {
    try {
        const response = await api.get(`/api/tours/${slug}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching tour with slug ${slug}:`, error);
        throw error;
    }
};

export const submitReviewForTour = async (tourId, rating, reviewText) => {
    try {
        const response = await api.post(`/api/tours/${tourId}/reviews`, {
            rating: rating,
            review: reviewText
        });
        return response.data; // Mengembalikan data dari API
    } catch (error) {
        console.error("Error submitting review for tour:", error);
        if (error.response && error.response.data && error.response.data.message) {
            throw new Error(error.response.data.message);
        } else {
            throw new Error("Terjadi kesalahan saat mengirim ulasan tur.");
        }
    }
};