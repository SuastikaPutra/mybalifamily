import React, { useState } from "react";
import { FaCheckCircle, FaTimesCircle, FaStickyNote } from "react-icons/fa";

const renderListItems = (items, type) => {
  const filteredItems = items?.filter((item) => item?.item) || [];
  if (filteredItems.length === 0) {
    return <p className="text-gray-500">Tidak ada data.</p>;
  }

  const Icon = type === "include" ? FaCheckCircle : FaTimesCircle;
  const iconColor = type === "include" ? "text-green-500" : "text-red-500";

  return (
    <ul className="space-y-2">
      {filteredItems.map((item, index) => (
        <li key={index} className="flex items-start text-gray-700">
          <Icon className={`mt-1 mr-2 shrink-0 ${iconColor}`} />
          <span className="break-words">{item.item}</span>
        </li>
      ))}
    </ul>
  );
};

const DetailsTabs = ({ includes, excludes }) => {
  const [activeTab, setActiveTab] = useState("includes");

  const tabs = [
    { key: "includes", label: "Includes" },
    { key: "excludes", label: "Excludes" },
    { key: "notes", label: "Notes" },
  ];

  return (
    <div className="w-full">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-4 font-heading mt-8">
        Offer Details
      </h2>

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200 overflow-x-auto">
        <ul className="flex flex-wrap text-sm md:text-md lg:text-md font-medium text-center min-w-[320px]">
          {tabs.map((tab) => (
            <li key={tab.key} className="mr-2">
              <button
                className={`whitespace-nowrap px-4 py-2 border-b-2 rounded-t-lg transition-all duration-200
                  ${
                    activeTab === tab.key
                      ? "border-primary text-primary font-bold"
                      : "border-transparent hover:text-gray-600 hover:border-gray-300"
                  }`}
                onClick={() => setActiveTab(tab.key)}
                type="button"
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "includes" && (
          <div className="p-4">{renderListItems(includes, "include")}</div>
        )}
        {activeTab === "excludes" && (
          <div className="p-4">{renderListItems(excludes, "exclude")}</div>
        )}
        {activeTab === "notes" && (
          <div className="p-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center">
              <FaStickyNote className="mr-2 text-purple-600" /> Important Notes
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm sm:text-base">
              <li>
                A 50% deposit is payable at the time of booking. The remaining
                payment can be made upon drop-off back to the hotel.
              </li>
              <li>
                For payment, please transfer to the following account:{" "}
                <strong>9000040575681 (Mandiri)</strong> in the name of I KADEK
                GEMA ARIASA.
              </li>
              <li>
                You can send proof of deposit transfer to WhatsApp{" "}
                <a
                  href="https://wa.me/6281933023204"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  +62 819-3302-3204
                </a>
                .
              </li>
              <li>
                If the tour exceeds 10 hours, an additional 10% of the tour
                package price will be charged.
              </li>
              <li>
                Please note that entrance fees are not included in the tour
                price.
              </li>
              <li>Minimum booking is 2 adults.</li>
              <li>Maximum booking is 5 persons.</li>
              <li>
                Contact us if the booking reaches 12 pax, for transportation
                reservation.
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsTabs;
