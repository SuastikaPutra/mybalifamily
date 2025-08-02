import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "swiper/css/free-mode";
import "swiper/css/autoplay";
import "swiper/css/scrollbar";

import {
  Navigation,
  Pagination,
  Thumbs,
  FreeMode,
  Autoplay,
  Scrollbar,
  Mousewheel,
} from "swiper/modules";

const ImageGallerySwiper = ({ allImages, thumbsSwiper, setThumbsSwiper }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* Swiper Utama */}
      <div className="flex-grow md:w-3/4">
        <Swiper
          spaceBetween={10}
          pagination={{ dynamicBullets: true }}
          thumbs={{ swiper: thumbsSwiper }}
          loop={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          modules={[FreeMode, Navigation, Thumbs, Pagination, Autoplay]}
          className="mySwiper2 h-60 sm:h-30 md:h-60 lg:h-120 w-full rounded-lg overflow-hidden"
          style={{ "--swiper-theme-color": "#1a2f4b" }}
        >
          {allImages.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image.url}
                alt={image.caption || `Gambar ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="md:w-1/4">
        <Swiper
          onSwiper={setThumbsSwiper}
          spaceBetween={10}
          slidesPerView={4}
          direction={"vertical"}
          scrollbar={true}
          freeMode={true}
          mousewheel={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs, Scrollbar, Mousewheel]}
          className="mySwiper h-30 sm:h-60 md:h-60 lg:h-120 w-full"
          style={{ "--swiper-theme-color": "#1a2f4b" }}
          breakpoints={{
            768: {
              direction: "vertical",
              slidesPerView: 4,
            },
            0: {
              direction: "horizontal",
              slidesPerView: 3,
            },
          }}
        >
          {allImages.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image.url}
                alt={image.caption || `Thumbnail ${index + 1}`}
                className="w-full h-full object-cover cursor-pointer rounded-md border-2 border-transparent hover:border-blue-500"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ImageGallerySwiper;
