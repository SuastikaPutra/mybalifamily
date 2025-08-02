// src/components/shared/ReviewsSection.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import ReviewForm from "../common/ReviewForm/ReviewForm";
import { useAuth } from "../../contexts/AuthContext";
import RatingSection from "./RatingSection";

const ReviewsSection = ({
  reviewableId,
  reviews,
  reviewType,
  onReviewSubmitted,
  averageRating,
  reviewsCount,
}) => {
  const { isAuthenticated } = useAuth();
  return (
    <div className="mt-8 sm:mt-12 border-t border-gray-200 pt-6 sm:pt-8">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-4 sm:mb-6 font-heading">
        Customer Reviews
      </h2>
      <RatingSection
        averageRating={averageRating}
        reviewsCount={reviewsCount}
      />
      {isAuthenticated ? (
        <ReviewForm
          itemId={reviewableId}
          itemType={reviewType}
          onReviewSubmitted={onReviewSubmitted}
        />
      ) : (
        <p className="text-center text-gray-600 mb-6 text-sm sm:text-base">
          Please{" "}
          <Link
            to="/login"
            className="text-primary hover:underline font-semibold"
          >
            Login
          </Link>{" "}
          first to provide a review.
        </p>
      )}

      {reviews && reviews.length > 0 ? (
        <div className="space-y-4 sm:space-y-6 mt-6">
          {reviews.map((review) => {
            const isLong = review.review.length > 300;
            const [expanded, setExpanded] = React.useState(false);
            const displayedText =
              expanded || !isLong
                ? review.review
                : review.review.slice(0, 300) + "...";

            return (
              <div
                key={review.id}
                className="bg-gray-50 p-3 sm:p-4 rounded-lg shadow-sm" // Adjusted padding and added bg-gray-50
              >
                <div className="flex flex-col sm:flex-row sm:items-center mb-2 lg:mb-4">
                  <span className="font-semibold font-text text-accent text-base sm:text-lg">
                    {review.user_name}
                  </span>
                  <span className="ml-0 sm:ml-4 text-yellow-500 flex items-center mt-1 sm:mt-0">
                    {Array(Math.floor(review.rating))
                      .fill()
                      .map((_, i) => (
                        <FaStar key={i} className="w-4 h-4 sm:w-5 sm:h-5" />
                      ))}
                  </span>
                  <span className="ml-auto text-gray-500 text-xs sm:text-sm mt-1 sm:mt-0">
                    {review.created_at}
                  </span>
                </div>

                <p className="text-gray-700 text-sm sm:text-base break-words whitespace-pre-line">
                  {displayedText}
                </p>

                {isLong && (
                  <button
                    onClick={() => setExpanded((prev) => !prev)}
                    className="mt-2 text-primary hover:underline text-sm font-semibold"
                  >
                    {expanded ? "Read less" : "Read more"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        // Message when no reviews are found
        <p className="text-gray-500 text-center mt-6 text-sm sm:text-base">
          There are no reviews for this {reviewType} yet. Be the first to share your experience!
        </p>
      )}
    </div>
  );
};

export default ReviewsSection;