import React from "react";
import { Link } from "react-router-dom";
import HeroSection from "../components/common/HeroSection/HeroSection";
import { FaEnvelope } from "react-icons/fa";
import StackedImages from "../components/StackedImages";
import profileImage from "../assets/images/our-team/profile.jpg";
import heroImage from "../assets/images/about-us/about-hero.png";
import { motion } from "framer-motion";

const AboutUs = () => {
  const teamMembers = [
    { name: "Kadek Open", role: "Host", img: profileImage },
    { name: "Made", role: "Tour Guide", img: profileImage },
    { name: "Wayan", role: "Tour Guide", img: profileImage },
    { name: "Komang", role: "Tour Guide", img: profileImage },
  ];

  return (
    <div className="min-h-screen flex flex-col pt-24">
      <HeroSection title="About Us" subtitle="" backgroundImage={heroImage} />

      <div className="container mx-auto py-12">
        <motion.section
          className="mb-12 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center justify-center font-text px-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-sm lg:text-md text-accent leading-relaxed">
              <span className="font-logo font-bold text-2xl text-black">
                My Bali Family
              </span>{" "}
              is here to provide services that make you feel like you have a
              family in Bali and offer tour packages in Bali at very affordable
              prices that will certainly make you comfortable and happy. Bali is
              very famous for its tourist destinations which are popular and no
              less interesting, so we are here to accompany you during your
              vacation with tour packages to various interesting tourist
              destinations you can explore.
            </p>
            <p className="text-sm lg:text-md text-accent leading-relaxed mt-4">
              At My Bali Family, we create tours based on frequently visited
              tourist destinations that are renowned for their beauty, always
              prioritizing social and cultural tourism. My Bali Family makes it
              easy for you to decide which package you will choose to enjoy your
              vacation on the island of Bali.
            </p>
          </div>
          <div className="flex justify-center">
            <StackedImages />
          </div>
        </motion.section>

        <motion.section
          className="max-w-4xl mx-auto px-4 py-12 font-text"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:items-start gap-10">
            <div className="md:w-1/3">
              <h2 className="font-heading text-3xl lg:text-5xl font-bold text-accent leading-tight">
                Vision & Mission
              </h2>
            </div>
            <div className="md:w-2/3 space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-accent mb-2">Vision</h3>
                <p className="text-gray-700 leading-relaxed text-sm lg:text-md">
                  To inspire the world to see, understand, and honor the authentic soul of Bali through meaningful, respectful, and sustainable experiences.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-accent mb-2">Mission</h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-1 text-sm lg:text-md">
                  <li>Provide services that are easily accessible to the global community.</li>
                  <li>Make it easier for customers to find out about the various services we offer.</li>
                </ol>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="max-w-7xl mx-auto px-4 py-12 text-accent"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-heading font-bold text-center text-gray-900 mb-8">
            Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <img
                  src={member.img}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-70 rounded-2xl object-cover shadow-sm"
                />
                <div className="mt-4">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-gray-700">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="text-center py-12 border-b border-b-gray-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-heading font-bold text-center text-gray-900 mb-8">
            Location On Maps
          </h2>
          <div className="w-full h-60 bg-gray-50 overflow-hidden px-4 sm:px-10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3944.9092589088127!2d115.28821177501383!3d-8.60471059144065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOMKwMzYnMTcuMCJTIDExNcKwMTcnMjYuOCJF!5e0!3m2!1sid!2sid!4v1752841571622!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutUs;
