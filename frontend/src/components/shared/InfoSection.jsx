import React from "react";
import { FaMapMarkerAlt, FaClock, FaWallet } from "react-icons/fa";

const InfoSection = ({ price, duration, meetingPoint }) => {
  const formattedPrice = price ? `US $${price.toLocaleString("en-US")}` : "N/A";
  return (
    <>
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-6 font-heading mt-8">
        Program Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-300 overflow-hidden rounded-lg mb-6 shadow-sm">
        <div className="font-text bg-gray-100 p-6 flex flex-col items-center justify-center text-center">
          <FaWallet className="text-4xl text-gray-800 mb-2" />
          <p className="text-base lg:text-lg font-semibold text-gray-800">
            Tour Price
          </p>
          <p className="text-sm md:text-base text-gray-600 break-words whitespace-normal w-full">
            {formattedPrice}
          </p>
        </div>

        <div className="font-text bg-gray-100 p-6 flex flex-col items-center justify-center text-center">
          <FaClock className="text-4xl text-gray-800 mb-2" />
          <p className="text-base lg:text-lg font-semibold text-gray-800">
            Duration
          </p>
          <p className="text-sm md:text-base text-gray-600 break-words whitespace-normal w-full">
            {duration || "N/A"}
          </p>
        </div>

        <div className="font-text bg-gray-100 p-6 flex flex-col items-center justify-center text-center">
          <FaMapMarkerAlt className="text-4xl text-gray-800 mb-2" />
          <p className="text-md lg:text-lg font-semibold text-gray-800">
            Pick-up Point
          </p>
          <p className="text-sm md:text-base text-gray-600 break-words whitespace-normal w-full">
            {meetingPoint || "N/A"}
          </p>
        </div>
      </div>
    </>
  );
};

export default InfoSection;
