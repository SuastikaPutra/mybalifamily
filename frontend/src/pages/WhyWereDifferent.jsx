import React from 'react';
import HeroSection from '../components/common/HeroSection/HeroSection';
import image from '../assets/images/why-were-different/why-were-different-1.jpg';
import imageHero from '../assets/images/why-were-different/why-were-different-hero.jpg';
import { motion } from 'framer-motion';

const WhyWereDifferent = () => {
  return (
    <div className="min-h-screen flex flex-col pt-24">
      <HeroSection
        title="Why We're Different"
        subtitle="Discover what makes us unique"
        backgroundImage={imageHero}
      />

      <section className="container mx-auto px-4 lg:px-8 py-16 md:py-24 border-b border-b-gray-300">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-12"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Text Section */}
          <motion.div
            className="md:w-1/2 font-text text-sm md:text-md lg:text-lg"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
              Your vacation is around the corner and you have an important decision to make when choosing a tour operator. We understand this and know that vacations don’t happen often, so our goal is to pull out all the stops to{' '}
              <span className="font-bold text-accent">make your trip as AMAZING & MEMORABLE</span> as we can.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              We always compete on quality and our entire team works super hard to deliver you the best experience possible. We can’t inform you about how other companies operate, but{' '}
              <span className="font-bold text-accent">with My Bali Family, we can promise you that every detail is covered and we will always go above and beyond.</span>
            </p>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <img
              src={image}
              alt="Why We're Different"
              loading="lazy"
              className="rounded-lg shadow-md w-full h-auto object-cover"
            />
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default WhyWereDifferent;
