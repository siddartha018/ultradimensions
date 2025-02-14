"use client"

import React from 'react';
import { motion } from 'framer-motion';

const TopPart = () => {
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
            ULTRA DIMENSIONS
          </motion.h2>
          
          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            Ultra-Dimensions Pvt Ltd (UDPL) is headquartered in Visakhapatnam and it offers diverse services to the Defense Sector with focus on Naval and maritime systems. UDPL specializes in executing turn key projects for Defense domain with focus on Naval Electronic Systems, Communications, Electronic warfare, Naval Design - Reverse Engineering & Manufacturing - Storage Space Management Solutions - Modernization & Augmentation.
          </motion.p>

          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            The firm is registered with most of the Defence Organizations like Material organizations, Naval Dockyard various projects of DRDO like NPOL, NSTL, DMRL, DLRL, RCI, DRDL, HEMRL, NMRL, CVRDE, Central Wksp and DMDE, Hyderabad, MES, CPWD(E)G, MoD(F)etc.
          </motion.p>

          <motion.p 
            className="text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            The firm is also registered with Military Engineering Services as a Class-I contractor presently being considered for up gradation to S-class at New Delhi. We are spread all over India and we use all disciplines of engineering in our projects. (Reg No: 405/2004).
          </motion.p>
        </motion.div>

        {/* Right Video */}
        <motion.div 
          className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl"
          variants={itemVariants}
        >
          <video 
            className="w-full h-full object-cover"
            autoPlay 
            loop 
            muted
            playsInline
          >
            <source src="/company-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TopPart;
