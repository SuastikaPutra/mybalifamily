import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import PopularDestinationCard from "../PopularDestinationCard/PopularDestinationCard";

const PopularDestinationCarousel = ({ destinations }) => {
  const [enableNavigation, setEnableNavigation] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setEnableNavigation(window.innerWidth >= 640);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!destinations || destinations.length === 0) {
    return (
      <p className="text-center text-gray-500">
        Belum ada destinasi populer yang tersedia.
      </p>
    );
  }

  return (
    <section className="relative w-full">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={enableNavigation}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={destinations.length > 1}
        spaceBetween={20}
        slidesPerView={1}
        className="w-full"
        style={{ "--swiper-theme-color": "#1a2f4b" }}
      >
        {destinations.map((destination) => (
          <SwiperSlide key={destination.id}>
            <div className="flex justify-center px-4">
              <div className="w-full max-w-5xl">
                <PopularDestinationCard destination={destination} />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default PopularDestinationCarousel;
