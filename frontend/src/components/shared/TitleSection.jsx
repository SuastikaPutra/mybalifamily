// src/components/shared/TitleSection.jsx
import React from 'react';

const TitleSection = ({ title }) => {
  return (
    <h1 className="text-2xl lg:text-4xl font-bold text-accent mb-8 font-heading">
      {title}
    </h1>
  );
};

export default TitleSection;