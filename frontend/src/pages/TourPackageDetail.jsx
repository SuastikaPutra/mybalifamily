import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTourPackageBySlug } from "../services/tourPackageService";
import TourCard from "../components/common/TourCard/TourCard";
import HeroSection from "../components/common/HeroSection/HeroSection";
import { motion } from "framer-motion";

const TourPackageDetail = () => {
  const { slug } = useParams();
  const [tourPackage, setTourPackage] = useState(null);
  const [error, setError] = useState(null);
  const [isReady, setIsReady] = useState(false); // 👈 penanda animasi boleh dijalankan

  useEffect(() => {
    const fetchTourPackage = async () => {
      try {
        const data = await getTourPackageBySlug(slug);
        setTourPackage(data);

        // tunggu sebentar agar sinkron dengan global loader (opsional: ubah delay sesuai kebutuhan)
        setTimeout(() => setIsReady(true), 300);
      } catch (err) {
        setError("Tour Package not found or an error occurred.");
        console.error(err);
      }
    };

    fetchTourPackage();
  }, [slug]);

  if (error) {
    return (
      <div className="text-center text-red-500 py-10 text-xl">{error}</div>
    );
  }

  if (!tourPackage) {
    return (
      <div className="text-center text-gray-500 py-10">
        Tour Package data is not available.
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col pt-20 lg:pt-24 border-b border-gray-300">
      <HeroSection
        title={tourPackage.name}
        subtitle=""
        backgroundImage={tourPackage.image}
      />

      <div className="container mx-auto px-4 py-8">
        <motion.div
          className="p-6 md:p-8"
          initial={{ opacity: 0, y: 40 }}
          animate={isReady ? { opacity: 1, y: 0 } : {}} // 👈 animasi hanya jika isReady true
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-accent font-heading text-center mb-6">
            Tours in This Package
          </h2>
          <p className="font-heading text-center text-accent text-sm md:text-md lg:text-lg mb-6">
            {tourPackage.description}
          </p>

          {tourPackage.tours && tourPackage.tours.length > 0 ? (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-6"
              initial="hidden"
              animate={isReady ? "visible" : "hidden"} // 👈 trigger animasi anak
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
            >
              {tourPackage.tours.map((tour, index) => (
                <motion.div
                  key={tour.id}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <TourCard tour={tour} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <p className="text-center text-gray-500">
              No tours found in this package yet.
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default TourPackageDetail;
