// src/components/common/ReviewForm/ReviewForm.jsx
import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { submitReviewForTour } from '../../../services/tourService';
import { submitReviewForActivity } from '../../../services/activityService';

const ReviewForm = ({ itemId, itemType, onReviewSubmitted }) => {
    const { isAuthenticated, token } = useAuth();
    const [rating, setRating] = useState(0);
    const [reviewText, setReviewText] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setIsSubmitting(true);

        if (!isAuthenticated) {
            setError("You must be logged in to leave a review.");
            setIsSubmitting(false);
            return;
        }
        if (rating === 0 || reviewText.trim() === '') {
            setError("Rating and review text cannot be empty.");
            setIsSubmitting(false);
            return;
        }

        try {
            let response;
            if (itemType === 'tour') {
                response = await submitReviewForTour(itemId, rating, reviewText, token);
            } else if (itemType === 'activity') {
                response = await submitReviewForActivity(itemId, rating, reviewText, token);
            } else {
                setError("Invalid item type for review.");
                setIsSubmitting(false);
                return;
            }

            if (response.success) {
                setSuccess("Your review has been submitted successfully!");
                setRating(0);
                setReviewText('');
                onReviewSubmitted();
            } else {
                setError(response.message || "Failed to submit review. Please try again.");
            }
        } catch (err) {
            setError(err.message || "A network or server error occurred. Please try again.");
            console.error("Error submitting review:", err);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="p-4 sm:p-6 bg-blue-100 border border-blue-200 text-blue-800 rounded-md mb-6 sm:mb-8 text-center text-sm sm:text-base">
                <p>
                    <Link to="/login" className="text-primary hover:underline font-semibold">Login</Link> to leave your review!
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white p-4 sm:p-6 border border-gray-300 rounded-lg mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-accent mb-3 sm:mb-4">Leave Your Review</h3>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm sm:text-base">{error}</div>}
            {success && <div className="bg-green-100 text-green-700 p-3 rounded-md mb-4 text-sm sm:text-base">{success}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-1 sm:mb-2">Your Rating:</label>
                    <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar
                                key={star}
                                className={`cursor-pointer text-2xl sm:text-3xl ${rating >= star ? 'text-yellow-500' : 'text-gray-300'}`}
                                onClick={() => setRating(star)}
                            />
                        ))}
                    </div>
                </div>
                <div className="mb-4">
                    <label htmlFor="reviewText" className="block text-gray-700 text-sm font-bold mb-1 sm:mb-2">Review:</label>
                    <textarea
                        id="reviewText"
                        className="font-text shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline resize-y text-sm sm:text-base"
                        rows="4"
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        placeholder="Write your review here..."
                    ></textarea>
                </div>
                <button
                    type="submit"
                    className="bg-primary-color hover:bg-primary text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
            </form>
        </div>
    );
};

export default ReviewForm;