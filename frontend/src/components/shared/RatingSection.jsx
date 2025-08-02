// src/components/shared/RatingSection.jsx
import React from 'react';
import { FaStar } from 'react-icons/fa';

const RatingSection = ({ averageRating, reviewsCount }) => {
  return (
    <div className="flex items-center text-yellow-500 mb-4 sm:mb-6">
      <div className="flex gap-0.5">
        {Array(Math.floor(averageRating)).fill().map((_, i) => (
          <FaStar key={i} className="text-xl sm:text-2xl" />
        ))}
      </div>
      <span className="font-semibold font-text ml-1 text-base sm:text-lg">
        {averageRating ? averageRating.toFixed(1) : '0.0'}
      </span>
      <span className="text-gray-600 ml-2 text-sm sm:text-base">
        ({reviewsCount} reviews)
      </span>
    </div>
  );
};

export default RatingSection;