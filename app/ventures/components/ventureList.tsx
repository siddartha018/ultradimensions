"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import Image from 'next/image';

const VentureList = () => {
  const ventures = [
    {
      name: "MODERNIZATION OF AIRCRAFT SPARES",
      description: "Specializing in the modernization and upgrade of aircraft spare parts and components to meet current aviation standards and requirements.",
      image: "/ventures/aircraft.jpg"
    },
    {
      name: "MANUFACTURING AND FABRICATION", 
      description: "State-of-the-art manufacturing and fabrication facilities for precision engineering components and structures.",
      image: "/ventures/manufacturing.jpg"
    },
    {
      name: "ELECTRONIC WARFARE",
      description: "Development and implementation of advanced electronic warfare systems and solutions for defense applications.",
      image: "/ventures/electronic.jpg"
    },
    {
      name: "RADAR",
      description: "Design, development, and maintenance of radar systems for military and civilian applications.",
      image: "/ventures/radar.jpg"
    },
    {
      name: "MATERIAL HANDLING",
      description: "Comprehensive material handling solutions including equipment supply, installation, and maintenance services.",
      image: "/ventures/material.jpg"
    },
    {
      name: "MARINE",
      description: "Marine engineering services and solutions for naval and commercial maritime applications.",
      image: "/ventures/marine.jpg"
    },
    {
      name: "NAVAL ELECTRONIC SYSTEM",
      description: "Specialized electronic systems and solutions designed specifically for naval applications and maritime operations.",
      image: "/ventures/naval.jpg"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
        className="text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-4">Our Ventures</h2>
        <div className="w-24 h-1 bg-red-600 mx-auto"></div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {ventures.map((venture, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            className="h-full"
          >
            <Card className="h-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-gray-100">
              <CardContent className="p-6">
                <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={venture.image}
                    alt={venture.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{venture.name}</h3>
                <p className="text-gray-600">{venture.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default VentureList;