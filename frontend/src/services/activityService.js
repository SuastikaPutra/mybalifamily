// src/services/activityService.js
import api from './api';

export const getAllActivities = async (page = 1, perPage = 9) => {
    try {
        const response = await api.get(`/api/activities?page=${page}&per_page=${perPage}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching all activities:", error);
        throw error;
    }
};

export const getActivityBySlug = async (slug) => {
    try {
        const response = await api.get(`/api/activities/${slug}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching activity with slug ${slug}:`, error);
        throw error;
    }
};

export const submitReviewForActivity = async (activityId, rating, reviewText) => {
    try {
        const response = await api.post(`/api/activities/${activityId}/reviews`, {
            rating: rating,
            review: reviewText
        });
        return response.data;
    } catch (error) {
        console.error("Error submitting review for activity:", error);
        // Penting: Tangani error dengan benar, mungkin ekstrak pesan error dari response.data.message
        if (error.response && error.response.data && error.response.data.message) {
            throw new Error(error.response.data.message);
        } else {
            throw new Error("Terjadi kesalahan saat mengirim ulasan aktivitas.");
        }
    }
};