import React from "react";
import { Link } from "react-router-dom";
import TourCard from "../common/TourCard/TourCard";
import SectionHeader from "../common/SectionHeader/SectionHeader";
import { motion } from "framer-motion";

const TourPackagesSection = ({ tourPackagesWithTours }) => {
  return (
    <motion.section
      className="container mx-auto px-4 sm:px-6 lg:px-10 py-12"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <SectionHeader title="Tour Package" />

      {tourPackagesWithTours.length > 0 ? (
        <div className="space-y-16">
          {tourPackagesWithTours.map((pkg, pkgIndex) => (
            <motion.div
              key={pkg.id}
              className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-200"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: pkgIndex * 0.1 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg lg:text-2xl font-text text-accent font-bold text-with-line-thin mb-3">
                  {pkg.name}
                </h3>
              </div>

              {pkg.tours?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {pkg.tours.map((tour, i) => (
                    <motion.div
                      key={tour.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                    >
                      <TourCard tour={tour} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500">
                  There are no tours in this package yet.
                </p>
              )}

              <motion.div
                className="learn-more pt-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  to={`/tour-packages/${pkg.slug}`}
                  className="learn-more-link"
                >
                  <span className="circle" aria-hidden="true"></span>
                  <span className="icon arrow"></span>
                  <span className="button-text text-sm lg:text-lg">
                    See More Tours
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          There are no Tour Packages available yet.
        </p>
      )}
    </motion.section>
  );
};

export default TourPackagesSection;
