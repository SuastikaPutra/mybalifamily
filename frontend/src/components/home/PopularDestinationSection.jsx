import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../common/SectionHeader/SectionHeader';
import PopularDestinationCarousel from '../common/PopularDestinationCarousel/PopularDestinationCarousel';

const PopularDestinationSection = ({ destinations }) => {
  return (
    <motion.section
      className="container mx-auto px-4 sm:px-6 lg:px-15 py-12 bg-white border-b border-b-gray-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <SectionHeader title="Popular Destination" />
      <PopularDestinationCarousel destinations={destinations} />
    </motion.section>
  );
};

export default PopularDestinationSection;
