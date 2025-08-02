// src/components/shared/LocationInfo.jsx
import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';

const LocationInfo = ({ locationName, locationUrl }) => {
  if (!locationName) {
    return null;
  }

  return (
    <div className="flex items-center text-gray-700">
      {locationUrl && (
        <a
          href={locationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-primary-color text-white rounded-lg shadow-md hover:bg-primary-dark transition-colors duration-300 flex items-center justify-center text-sm font-semibold"
        >
          Check the full itinerary on Maps
          <FaExternalLinkAlt className="text-xs ml-2" />
        </a>
      )}
    </div>
  );
};

export default LocationInfo;