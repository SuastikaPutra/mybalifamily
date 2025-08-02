// src/components/common/HeroSection/HeroSection.jsx
import React from "react";

const HeroSection = ({ title, subtitle, backgroundImage }) => {
  const defaultTitle = "Selamat Datang di Website Kami";
  const defaultSubtitle = "";
  const defaultBgImage = "url('/assets/images/default-hero.jpg')"; // Pastikan ada gambar default ini

  const bgStyle = {
    backgroundImage: `url(${backgroundImage || defaultBgImage})`,
  };

  return (
    <section
      className="relative h-80 bg-cover bg-center"
      style={bgStyle}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex items-center justify-center h-full text-white text-center">
        <div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4">
            {title || defaultTitle}
          </h1>
          <p className="text-xl font-heading">{subtitle || defaultSubtitle}</p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
