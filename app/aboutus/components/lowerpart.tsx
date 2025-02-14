"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const LowerPart = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Image */}
        <motion.div 
          className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
          variants={itemVariants}
        >
          <Image
            src="/achievements.jpg"
            alt="Our Achievements"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Right Content */}
        <motion.div className="space-y-6" variants={itemVariants}>
          <motion.h2 
            className="text-3xl font-bold text-gray-800"
            variants={itemVariants}
          >
            Our Achievements
          </motion.h2>
          
          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            Shubha Navy Verified Vice Admiral Narayan Singh, Deputy Chief of the Naval Staff delegated the modernized Material Organization (MO), Goa to Indian Naval Aviation on 25 March 2022. The turn-key project, executed by M/s Ultra Dimensions Pvt Ltd worked for modernization of MO, Goa to be the first of its kind in Indian Navy. The project was completed in a record time of 120 days to day functioning of the target. Key deliverables included installation of customized storage solutions to enhance target-specific functionality, augmented storage capacity with vertical storage solutions, installation of specialized tools and official storage and retrieval, and maintaining a database from environment within time-bound system. An automated Storage and Retrieval System (ASRS) was installed to optimize space utilization and enable efficient transfer of smaller and tall-carrying items with minimal human intervention.
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LowerPart;
