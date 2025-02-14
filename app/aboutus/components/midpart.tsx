"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const AboutUs = () => {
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
          className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          variants={itemVariants}
        >
          <Image
            src="/company-building.jpg"
            alt="Ultra Dimensions Building"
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
            About Ultra Dimensions
          </motion.h2>
          
          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            Since 1994, Ultra Dimensions has been undertaking various contractual orders for supply of equipment, spares to Indian Naval organizations in Visakhapatnam. The firm through its excellent track record of quality service got itself registered in Military Engineering Service (MES) as B-Class Contractors.
          </motion.p>

          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            Ultra Dimensions Pvt Ltd (UDPL) is the major constituents of Ultra Group Companies with its headquarters located in Visakhapatnam. We are engaged in various activities like supply of equipment, spares, undertaking AMC, repair works, fabrication, spare fitting, and other items in the field of Gas, electrical, hull fabrication, engineering works and equipment supplies.
          </motion.p>

          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            We have also ventured into development of Indigenous Electronic systems in the field of Radars, Communications, Electronic warfare & naval systems. We have developed expertise in delivering Gas-turbine Test beds, Reverse Engineering of Radar & Communication sub systems, Simulators & ATE for Indian Defence.
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutUs;