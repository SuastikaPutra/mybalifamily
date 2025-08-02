import React, { useState } from "react";
import {
  FaInfoCircle,
  FaSuitcase,
  FaUserSlash,
  FaTimesCircle,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

const renderBulletPoints = (items, symbol = "•") => {
  const filteredItems = items ? items.filter((item) => item && item.item) : [];

  if (filteredItems.length === 0) {
    return <p className="text-gray-500">Tidak ada data.</p>;
  }

  return (
    <ul className="list-none space-y-1 text-gray-700">
      {filteredItems.map((item, index) => (
        <li key={index} className="flex items-center font-text">
          <span className="mr-2 text-accent text-2xl">{symbol}</span>
          <span>{item.item}</span>
        </li>
      ))}
    </ul>
  );
};

const AccordionItem = ({
  title,
  content,
  icon: Icon,
  iconColor,
  id,
  openAccordion,
  setOpenAccordion,
}) => {
  const isOpen = openAccordion === id;
  return (
    <div className="border border-gray-200 rounded-lg mb-2">
      <button
        className={`flex justify-between items-center w-full p-4 text-left text-sm md:text-md lg:text-lg font-semibold text-gray-800 rounded-lg focus:outline-none transition-colors
                ${isOpen ? "bg-gray-100" : "bg-white hover:bg-gray-100"}`}
        onClick={() => setOpenAccordion(isOpen ? null : id)}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id}`}
      >
        <span className="flex items-center font-text">
          <Icon className={`mr-2 ${iconColor}`} /> {title}
        </span>
        {isOpen ? (
          <FaChevronUp className="w-4 h-4 text-accent" />
        ) : (
          <FaChevronDown className="w-4 h-4 text-accent" />
        )}
      </button>
      {isOpen && (
        <div
          id={`accordion-content-${id}`}
          className="p-4 bg-white text-gray-700"
        >
          {content}
        </div>
      )}
    </div>
  );
};

const AccordionSection = ({
  importantInformation,
  whatToBring,
  notSuitableFor,
  notAllowed,
}) => {
  const [openAccordion, setOpenAccordion] = useState(null);

  return (
    <div className="mt-8">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-3 font-heading">
        Important information
      </h2>
      <div className="space-y-4">
        <AccordionItem
          id="what_to_bring"
          title="What to Bring"
          icon={FaSuitcase}
          iconColor="text-primary"
          content={renderBulletPoints(whatToBring, "✓")}
          openAccordion={openAccordion}
          setOpenAccordion={setOpenAccordion}
        />

        <AccordionItem
          id="important_information"
          title="You have to know before you go"
          icon={FaInfoCircle}
          iconColor="text-primary"
          content={renderBulletPoints(importantInformation, "•")}
          openAccordion={openAccordion}
          setOpenAccordion={setOpenAccordion}
        />

        <AccordionItem
          id="not_suitable_for"
          title="Not suitable for"
          icon={FaUserSlash}
          iconColor="text-primary"
          content={renderBulletPoints(notSuitableFor, "•")}
          openAccordion={openAccordion}
          setOpenAccordion={setOpenAccordion}
        />

        <AccordionItem
          id="not_allowed"
          title="Not allowed"
          icon={FaTimesCircle}
          iconColor="text-primary"
          content={renderBulletPoints(notAllowed, "×")}
          openAccordion={openAccordion}
          setOpenAccordion={setOpenAccordion}
        />
      </div>
    </div>
  );
};

export default AccordionSection;
