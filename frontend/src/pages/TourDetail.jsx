import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTourBySlug } from "../services/tourService";
import InfoSection from "../components/shared/InfoSection";
import DescriptionSection from "../components/shared/DescriptionSection";
import DetailsTabs from "../components/shared/DetailsTabs";
import AccordionSection from "../components/shared/AccordionSection";
import BookingButton from "../components/shared/BookingButton";
import ReviewsSection from "../components/shared/ReviewsSection";
import TitleSection from "../components/shared/TitleSection";
import LocationInfo from "../components/shared/LocationInfo";
import ImageGallerySwiper from "../components/shared/ImageGallerySwiper";
import CustomItineraryPrompt from "../components/shared/CustomItineraryPrompt";

const TourDetail = () => {
  const { slug } = useParams();
  const [tour, setTour] = useState(null);
  const [error, setError] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const handleReviewSubmitted = () => {
    fetchTour();
  };

  const fetchTour = async () => {
    try {
      const data = await getTourBySlug(slug);
      setTour(data);
    } catch (err) {
      setError("Tour tidak ditemukan atau terjadi kesalahan.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTour();
  }, [slug]);

  if (error) {
    return (
      <div className="text-center text-red-500 py-10 text-xl">{error}</div>
    );
  }

  if (!tour) {
    return (
      <div className="text-center text-gray-500 py-10">
        Data tour tidak tersedia.
      </div>
    );
  }

  const allImages = [];
  if (tour.main_image) {
    allImages.push({
      url: tour.main_image,
      caption: tour.title || "Main Image",
    });
  }

  if (tour.gallery && tour.gallery.length > 0) {
    const galleryFormatted = tour.gallery.map((img, index) => {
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

      <div className="bg-white rounded-xl shadow-lg px-4 lg:px-6 py-7 border border-gray-200 mt-3">
        <TitleSection title={tour.title} />
        <DescriptionSection description={tour.description} />

        <LocationInfo
          locationName={tour.location_name}
          locationUrl={tour.location_url}
          notes={tour.notes}
        />

        <div className="mt-8 mb-6">
          {" "}
          <CustomItineraryPrompt />
        </div>

        <InfoSection
          title={tour.title}
          averageRating={tour.average_rating}
          reviewsCount={tour.reviews_count}
          locationUrl={tour.location_url}
          price={tour.price}
          duration={tour.duration}
          meetingPoint={tour.meeting_point}
        />

        <DetailsTabs
          includes={tour.includes}
          excludes={tour.excludes}
          notes={tour.notes}
        />

        <AccordionSection
          importantInformation={tour.important_information}
          whatToBring={tour.what_to_bring}
          notSuitableFor={tour.not_suitable_for}
          notAllowed={tour.not_allowed}
        />
        {tour.itinerary && tour.itinerary.length > 0 && (
          <div className="mb-6 mt-8 border-t pt-6 border-gray-200 px-4 sm:px-0">
            {" "}
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-4 flex items-center font-heading sm:text-3xl">
              {" "}
              Itinerary
            </h2>
            <ul className="space-y-4">
              {tour.itinerary.map((item, index) => (
                <li key={index} className="border-l-4 border-primary pl-4 py-1">
                  <p className="text-md lg:text-lg font-semibold text-gray-800 mb-1">
                    {" "}
                    {item.time}
                  </p>
                  <p className="text-gray-700 text-base sm:text-lg">
                    {item.activity}
                  </p>{" "}
                </li>
              ))}
            </ul>
          </div>
        )}
        <BookingButton itemTitle={tour.title} itemType="tour" />

        <ReviewsSection
          reviewableId={tour.id}
          reviews={tour.reviews}
          reviewType="tour"
          onReviewSubmitted={handleReviewSubmitted}
          averageRating={tour.average_rating}
          reviewsCount={tour.reviews_count}
        />
      </div>
    </div>
  );
};

export default TourDetail;
