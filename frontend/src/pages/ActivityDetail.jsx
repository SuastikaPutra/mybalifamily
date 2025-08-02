// src/pages/ActivityDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getActivityBySlug } from "../services/activityService";

import InfoSection from "../components/shared/InfoSection";
import DescriptionSection from "../components/shared/DescriptionSection";
import DetailsTabs from "../components/shared/DetailsTabs";
import AccordionSection from "../components/shared/AccordionSection";
import BookingButton from "../components/shared/BookingButton";
import ReviewsSection from "../components/shared/ReviewsSection";
import TitleSection from "../components/shared/TitleSection";
import LocationInfo from "../components/shared/LocationInfo";
import ImageGallerySwiper from "../components/shared/ImageGallerySwiper";

const ActivityDetail = () => {
  const { slug } = useParams();
  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const handleReviewSubmitted = () => {
    fetchActivity();
  };

  const fetchActivity = async () => {
    try {
      const data = await getActivityBySlug(slug);
      setActivity(data);
    } catch (err) {
      setError("Aktivitas tidak ditemukan atau terjadi kesalahan.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchActivity();
  }, [slug]);

  if (error) {
    return (
      <div className="text-center text-red-500 py-10 text-xl">{error}</div>
    );
  }

  if (!activity) {
    return (
      <div className="text-center text-gray-500 py-10">
        Data aktivitas tidak tersedia.
      </div>
    );
  }

  const allImages = [];
  if (activity.main_image) {
    allImages.push({
      url: activity.main_image,
      caption: activity.title || "Main Image",
    });
  }

  if (activity.gallery && activity.gallery.length > 0) {
    const galleryFormatted = activity.gallery.map((img, index) => {
      if (typeof img === "string") {
        return {
          url: img,
          caption: `Gallery Image ${index + 1}`,
        };
      }
      return img;
    });
    allImages.push(...galleryFormatted);
  }

  return (
    <div className="container mx-auto px-2 lg:px-4 py-8 pt-22 lg:pt-27 pb-15 bg-gray-50 border-b border-b-gray-300">
      <div className="bg-white rounded-xl shadow-lg p-2 md:p-4 border border-gray-200">
        <ImageGallerySwiper
          allImages={allImages}
          thumbsSwiper={thumbsSwiper}
          setThumbsSwiper={setThumbsSwiper}
        />
      </div>

      <div className="bg-white rounded-xl shadow-lg px-4 lg:px-6 py-6 border border-gray-200 mt-3">
        <TitleSection title={activity.title} />
        <DescriptionSection description={activity.description} />

        <LocationInfo
          locationName={activity.location_name}
          locationUrl={activity.location_url}
          notes={activity.notes}
        />

        <InfoSection
          title={activity.title}
          averageRating={activity.average_rating}
          reviewsCount={activity.reviews_count}
          locationName={activity.location_name}
          locationUrl={activity.location_url}
          price={activity.price}
          duration={activity.duration}
          meetingPoint={activity.meeting_point}
        />

        <DetailsTabs
          includes={activity.includes}
          excludes={activity.excludes}
          notes={activity.notes}
        />

        <AccordionSection
          importantInformation={activity.important_information}
          whatToBring={activity.what_to_bring}
          notSuitableFor={activity.not_suitable_for}
          notAllowed={activity.not_allowed}
        />

        <BookingButton itemTitle={activity.title} itemType="activity" />

        <ReviewsSection
          reviewableId={activity.id}
          reviews={activity.reviews}
          reviewType="activity"
          onReviewSubmitted={handleReviewSubmitted}
          averageRating={activity.average_rating}
          reviewsCount={activity.reviews_count}
        />
      </div>
    </div>
  );
};

export default ActivityDetail;
