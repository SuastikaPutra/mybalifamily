import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram} from "react-icons/fa";

const Footer = () => {
  const socialLinks = {
    instagram: "https://www.instagram.com/mybalifamily/",
  };

  return (
    <footer className="bg-white py-12 text-gray-700 text-center">
      <div className="container mx-auto px-4 font-text">
        <div className="mb-6 flex flex-col items-center">
          <Link
            to="/"
            className="text-2xl font-bold text-gray-800 font-logo flex items-center"
          >
            <img
              src="/images/mybalifamily-png.png"
              alt="MyBaliFamily Logo"
              loading="lazy"
              className="h-20 mr-2"
            />
            My Bali Family
          </Link>
        </div>

        <p className="text-xl mb-2">
          Jalan Manggis, Banjar Telabah, Kecamatan Sukawati,
        </p>
        <p className="text-xl mb-4">Kabupaten Gianyar, Bali</p>

        <p className="text-xl mb-2">+62 819-3302-3204</p>
        <p className="text-xl mb-6">mybalifamily.com</p>

        <div className="flex justify-center space-x-6 text-accent mb-10">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors duration-300"
          >
            <FaInstagram size={36} /> 
          </a>
        </div>
        <p className="text-base text-gray-600">
          Copyright 2025 © by My Bali Family
        </p>
      </div>
    </footer>
  );
};

export default Footer;
