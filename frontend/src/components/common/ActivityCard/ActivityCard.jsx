import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaClock } from "react-icons/fa";

const ActivityCard = ({ activity }) => {
  const {
    title = "Judul Aktivitas",
    slug = "#",
    main_image = "/assets/images/default-activity.jpg",
    price,
    duration = null,
    duration_unit = "",
    average_rating = 0,
    reviews_count = 0,
    features = [],
  } = activity;

  const formattedPrice = price
    ? price.toLocaleString("en-US", { style: "currency", currency: "USD" })
    : "Harga Bervariasi";

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} />);
    }
    return stars;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-300 overflow-hidden transition-transform duration-300 transform hover:scale-105 h-full flex flex-col">
      <Link to={`/activities/${slug}`}>
        <div className="relative w-full pb-[66.66%] overflow-hidden rounded-t-lg">
          <img
            src={main_image}
            alt={title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/assets/images/default-activity.jpg";
            }}
          />
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/activities/${slug}`}>
          <h3 className="font-heading text-lg md:text-xl lg:text-2xl font-bold text-gray-800 hover:text-primary-orange transition duration-200 line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>

        {duration && duration_unit && (
          <div className="flex items-center text-gray-600 text-sm mb-1">
            <FaClock className="mr-2 text-accent-blue" />
            <span>
              {duration} {duration_unit}
            </span>
          </div>
        )}

        {features.length > 0 && (
          <p className="text-gray-500 text-sm mt-2 mb-3">
            {features.join(" • ")}
          </p>
        )}

        <div className="flex items-center text-yellow-500 mt-2 mb-3">
          <div className="flex gap-0.5">{renderStars(average_rating)}</div>
          <span className="font-semibold text-gray-800 text-sm ml-1">
            {average_rating.toFixed(1)}
          </span>
          <span className="text-gray-600 text-sm ml-2">
            ({reviews_count} reviews)
          </span>
        </div>

        <div className="mt-auto pt-2">
          <div className="border-t border-gray-200">
            <div className="flex items-baseline text-gray-900 font-heading pt-6 pb-3">
              <span className="text-lg md:text-xl lg:text-2xl font-extrabold">
                {formattedPrice}
              </span>
              <span className="text-gray-500 text-xs md:text-sm ml-1">
                / 2 pax
              </span>
            </div>
          </div>
          <Link
            to={`/activities/${slug}`}
            className="font-text block w-full text-center py-2 rounded-md transition duration-300 bg-primary-color text-white font-bold text-sm lg:text-lg"
          >
            Let's Explore
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ActivityCard;
