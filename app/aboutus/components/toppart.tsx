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
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-12"
      >
        {/* Title Section */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl font-bold text-gray-900 mb-12"
        >
          Our History
        </motion.h1>

        {/* Main Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Text Content */}
          <motion.div 
            className="space-y-6"
            variants={itemVariants}
          >
            <div className="prose prose-lg">
              <motion.p variants={itemVariants} className="text-gray-700 leading-relaxed mb-6">
                Ultra-Dimensions Pvt Ltd (UDPL) is headquartered in Visakhapatnam and it offers diverse services to the Defense Sector with focus on Naval and maritime systems. UDPL specializes in executing turn key projects for Defense domain with focus on Naval Electronic Systems, Communications, Electronic warfare, Naval Design - Reverse Engineering & Manufacturing - Storage Space Management Solutions - Modernization & Augmentation.
              </motion.p>

              <motion.p variants={itemVariants} className="text-gray-700 leading-relaxed mb-6">
                The firm is registered with most of the Defence Organizations like Material organizations, Naval Dockyard various projects of DRDO like NPOL, NSTL, DMRL, DLRL, RCI, DRDL, HEMRL, NMRL, CVRDE, Central Wksp and DMDE, Hyderabad, MES, CPWD(E)G, MoD(F)etc.
              </motion.p>

              <motion.p variants={itemVariants} className="text-gray-700 leading-relaxed">
                The firm is also registered with Military Engineering Services as a Class-I contractor presently being considered for up gradation to S-class at New Delhi. We are spread all over India and we use all disciplines of engineering in our projects. (Reg No: 405/2004).
              </motion.p>
            </div>

            {/* Call to Action Button */}
            <motion.div variants={itemVariants} className="mt-8">
              <a 
                href="#" 
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition-colors duration-300"
              >
                CENTENNIAL E-BOOK
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column - Video Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Accelerating Tomorrow
            </h2>
            <p className="text-gray-600 mb-6">
              Take a journey looking back at the innovations and achievements that helped our customers rise to some of the world most vital challenges.
            </p>
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/udpvid.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default TopPart;