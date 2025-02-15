"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const CmdMessage = () => {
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
        {/* Left Content */}
        <motion.div className="space-y-6" variants={itemVariants}>
          <motion.h2 
            className="text-3xl font-bold text-gray-800"
            variants={itemVariants}
          >
            CMD&apos;s MESSAGE
          </motion.h2>
          
          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            Ultra-Dimensions Pvt. Ltd. (UDPL) is one of the leading companies in Visakhapatnam, undertaking various contractual orders for supply of equipment, spares to Indian Naval organizations located in South. In the field areas of maintenance, we have been undertaking various contractual orders for defense sector with focus on Naval and Maritime Systems. Since 1994, Ultra Dimensions has been undertaking various turnkey projects worth crores of rupees for the Defence domain with multi-disciplinary expertise in the domains:
          </motion.p>

          <motion.ul className="list-disc pl-6 space-y-2 text-gray-700">
            <motion.li variants={itemVariants}>Manufacturing</motion.li>
            <motion.li variants={itemVariants}>Projects</motion.li>
            <motion.li variants={itemVariants}>Marketing</motion.li>
            <motion.li variants={itemVariants}>Services</motion.li>
            <motion.li variants={itemVariants}>Ultra Bio care</motion.li>
          </motion.ul>

          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            The UDPL has taken Capital designing and Maintenance, designing of various places in the region. The UDPL has fully mechanized facilities for handling of various projects throughout the year. With ISO 9001:2008 certification, we are factory audit Merit Suppliers, having turnover more than 50 crores.
          </motion.p>

          <motion.div className="space-y-4 pt-4" variants={itemVariants}>
            <p className="text-gray-700">Shri. L S Trinadha Raj</p>
            <p className="text-gray-700">Chairman cum Managing director</p>
            <p className="text-gray-700">Ultra Group of Companies</p>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
          variants={itemVariants}
        >
          <Image
            src="/ab2.png"
            alt="Chairman and Managing Director"
            fill
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CmdMessage;
