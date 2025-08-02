import React, { useEffect, useState } from "react";
import HeroSection from "../components/common/HeroSection/HeroSection";
import ActivityCard from "../components/common/ActivityCard/ActivityCard";
import { getAllActivities } from "../services/activityService";
import activityHero from "../assets/images/activities/activities-hero.jpg";
import { motion } from "framer-motion";

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const data = await getAllActivities();
        setActivities(data.data);
      } catch (err) {
        setError("Failed to load activity list.");
        console.error("Error fetching activities list:", err);
      }
    };
    fetchActivities();
  }, []);

  if (error) {
    return (
      <div className="text-center text-red-500 py-10 text-xl">{error}</div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col pt-20 lg:pt-24 border-b border-b-gray-300">
      <HeroSection
        title="Activities"
        subtitle=""
        backgroundImage={activityHero}
      />

      <div className="container mx-auto px-4 py-12">
        {activities.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6 md:p-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            {activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <ActivityCard activity={activity} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <p className="text-center text-gray-500 text-lg">
            No activities available at the moment.
          </p>
        )}
      </div>
    </div>
  );
};

export default ActivityList;
