"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Check, ArrowRight } from 'lucide-react';

const Vision = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 1.2, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut"
      }
    }
  };

  const coreValues = [
    "Dedication to serving our customers",
    "Uncompromising Integrity & Honesty", 
    "Constant Respect for Each Other",
    "Commitment to Innovation & Improvement"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-indigo-50">
      <div className="container mx-auto px-4 py-32 max-w-7xl">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <motion.div className="space-y-14" variants={itemVariants}>
            <div className="space-y-6">
              <motion.div 
                className="flex items-center gap-3 text-indigo-600 font-semibold tracking-wider text-sm font-['Playfair_Display']"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <span className="h-[2px] w-12 bg-indigo-600"></span>
                SHAPING THE FUTURE
              </motion.div>
              <motion.h2 
                className="text-4xl font-bold text-gray-900 leading-tight font-['Playfair_Display']"
                variants={itemVariants}
              >
                Our Vision & <span className="text-indigo-600">Mission</span>
              </motion.h2>
            </div>
            
            <motion.p 
              className="text-xl text-gray-700 leading-relaxed font-light font-['Lora']"
              variants={itemVariants}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              To be a Global Leader in delivering turnkey projects for Defence & Aerospace, with high quality, in a safe and environmentally responsible manner, and be a Technology leader in Next Generation Innovations in our field of work.
            </motion.p>

            <motion.div 
              className="space-y-6 bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500"
              variants={itemVariants}
            >
              <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-4 font-['Playfair_Display']">
                PEOPLE
                <motion.div
                  className="h-1.5 w-16 bg-red-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: 64 }}
                  viewport={{ once: true }}
                />
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed font-['Lora']">
                We believe the Strength of our organization is our People, and place our utmost importance in the quality of people we have as a part of our Organization. We ensure that every single person in our organization adheres to our core values.
              </p>
            </motion.div>

            <motion.div className="space-y-8" variants={itemVariants}>
              <h3 className="text-2xl font-bold text-gray-900 font-['Playfair_Display']">CORE VALUES</h3>
              <ul className="space-y-6">
                {coreValues.map((value, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-center gap-6 p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                    variants={itemVariants}
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="bg-green-100 p-3 rounded-full">
                      <Check className="h-6 w-6 text-green-600" />
                    </div>
                    <span className="text-base text-gray-800 font-medium font-['Lora']">{value}</span>
                    <ArrowRight className="h-5 w-5 text-gray-400 ml-auto" />
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="relative h-[700px] rounded-[2.5rem] overflow-hidden shadow-2xl group"
            variants={imageVariants}
          >
            <Image
              src="/cmd.jpg"
              alt="Chairman"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              priority
            />
            <motion.div 
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="absolute bottom-0 left-0 right-0 p-12">
                <motion.h3 
                  className="text-white text-3xl font-bold mb-4 font-['Playfair_Display']"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  Our Chairman
                </motion.h3>
                <motion.p 
                  className="text-gray-200 text-lg font-light font-['Lora']"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  Leading with Vision and Innovation
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Vision;
