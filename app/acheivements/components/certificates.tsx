"use client"

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";

const Certificates = () => {
  const certificates = [
    {
      title: "ISO 9001:2015",
      description: "Quality Management System",
      image: "https://www.ultradimensions.com/wp-content/uploads/2024/05/UDPL-ISO-9001-2015-pdf-212x300-1.jpg", // Replace with actual certificate image path
      issuedBy: "International Organization for Standardization",
      issuedDate: "2023"
    },
    {
      title: "ISO 14001:2015",
      description: "Environmental Management System",
      image: "https://www.ultradimensions.com/wp-content/uploads/2024/05/Ultra-Dimensions-Private_r_25082020-pdf-212x300-1.jpg", // Replace with actual certificate image path
      issuedBy: "International Organization for Standardization",
      issuedDate: "2023"
    },
    {
      title: "ISO 45001:2018",
      description: "Occupational Health and Safety Management System",
      image: "/certfi.png", // Replace with actual certificate image path
      issuedBy: "International Organization for Standardization",
      issuedDate: "2023"
    }
  ];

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Our Achievements</h2>
        <div className="w-24 h-1 bg-red-600 mx-auto"></div>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {certificates.map((cert, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="relative h-48 mb-4">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                <p className="text-gray-600 mb-4">{cert.description}</p>
                <div className="text-sm text-gray-500">
                  <p>Issued by: {cert.issuedBy}</p>
                  <p>Year: {cert.issuedDate}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Certificates;
