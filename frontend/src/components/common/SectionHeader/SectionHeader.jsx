import React from 'react';

const SectionHeader = ({ title, className = "", titleClassName = "" }) => {
  return (
    <div className={`text-center ${className}`}>
      <h1 className={`font-heading text-xl lg:text-3xl font-bold text-with-line text-accent mb-10 ${titleClassName}`}>
        {title}
      </h1>
    </div>
  );
};

export default SectionHeader;