import React from "react";
import { Link } from "react-router-dom";
import ActivityCard from "../common/ActivityCard/ActivityCard";
import SectionHeader from "../common/SectionHeader/SectionHeader";
import { motion } from "framer-motion";

const LatestActivitiesSection = ({ activities }) => {
  return (
    <motion.section
      className="container mx-auto px-4 sm:px-6 lg:px-10 py-12"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <SectionHeader title="Activities" />

      {activities.length > 0 ? (
        <motion.div
          className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-200"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <ActivityCard activity={activity} />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="learn-more pt-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link to={`/activities`} className="learn-more-link">
              <span className="circle" aria-hidden="true"></span>
              <span className="icon arrow"></span>
              <span className="button-text text-sm lg:text-lg">
                See More Activities
              </span>
            </Link>
          </motion.div>
        </motion.div>
      ) : (
        <p className="text-center text-gray-500">Belum ada aktivitas.</p>
      )}
    </motion.section>
  );
};

export default LatestActivitiesSection;
