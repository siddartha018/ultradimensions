"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import Image from 'next/image';
import Link from 'next/link';

const Companies = () => {
  const companies = [
    { 
      name: "ULTRA WASHTEX PVT LTD", 
      description: "Textile manufacturing and processing",
      image: "/companies/washtex.jpg",
      route: "/companies/washtex"
    },
    { 
      name: "SHRAVANA POWER PROJECTS", 
      description: "Power generation and distribution",
      image: "/companies/shravana.jpg", 
      route: "/companies/shravana"
    },
    { 
      name: "VANDANA MALLS AND SCREENS", 
      description: "Retail and entertainment",
      image: "/companies/vandana-malls.jpg",
      route: "/companies/vandana-malls"
    },
    { 
      name: "SUHAS MOVIE CUBES PVT LTD", 
      description: "Entertainment and cinema",
      image: "/companies/suhas.jpg",
      route: "/companies/suhas"
    },
    { 
      name: "ULTRA AVENUES PVT LTD", 
      description: "Real estate development",
      image: "/companies/avenues.jpg",
      route: "/companies/avenues"
    },
    { 
      name: "VANDANA AUTOMOBILES PVT LTD", 
      description: "Automotive sales and service",
      image: "/companies/vandana-auto.jpg",
      route: "/companies/vandana-auto"
    },
    { 
      name: "ULTRA AGRO FARMS PVT LTD", 
      description: "Agricultural production",
      image: "/companies/agro.jpg",
      route: "/companies/agro"
    },
    { 
      name: "ULTRA RATITE FARM INDUSTRY", 
      description: "Specialized farming",
      image: "/companies/ratite.jpg",
      route: "/companies/ratite"
    },
    { 
      name: "MAGUVA – THE BOUTIQUE", 
      description: "Fashion retail",
      image: "/companies/maguva.jpg",
      route: "/companies/maguva"
    },
    { 
      name: "ULTRA BLOO", 
      description: "Innovation and technology",
      image: "/companies/bloo.jpg",
      route: "/companies/bloo"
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
        <h2 className="text-4xl font-bold mb-4">Our Group of Companies</h2>
        <div className="w-24 h-1 bg-red-600 mx-auto"></div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {companies.map((company, index) => (
          <Link href={company.route} key={index}>
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              className="h-full cursor-pointer"
            >
              <Card className="h-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-gray-100">
                <CardContent className="p-6">
                  <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={company.image}
                      alt={company.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{company.name}</h3>
                  <p className="text-gray-600">{company.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
};

export default Companies;
