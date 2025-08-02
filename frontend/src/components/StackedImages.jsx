import React from "react";
import aboutImage1 from "../assets/images/about-us/about-us-1.jpg"
import aboutImage2 from "../assets/images/about-us/about-us-2.jpg"

const StackedImages = () => {
  return (
    <div className="relative w-fit mx-auto mt-10">
      {/* Background image (kanan bawah) */}
      <img
        src={aboutImage1}
        alt="Temple"
        loading="lazy"
        className="h-80 rounded-sm shadow-lg"
      />

      <img
        src={aboutImage2}
        alt="Rice Field"
        loading="lazy"
        className="invisible lg:visible h-60 rounded-sm shadow-lg absolute top-10 -left-37"
      />
    </div>
  );
};

export default StackedImages;
