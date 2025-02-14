"use client"

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";

const ClientCarousel = () => {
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

  const clients = [
    { name: "Indian Navy", logo: "/clients/indiannavy.png" },
    { name: "Indian Army", logo: "/clients/indianarmy.png" },
    { name: "Indian Air Force", logo: "/clients/indianairforce.png" },
    { name: "DRDO", logo: "/clients/drdo.png" },
    { name: "BEL", logo: "/clients/bel.png" },
    { name: "HAL", logo: "/clients/hal.png" },
    { name: "Coast Guard", logo: "/clients/coastguard.png" },
    { name: "ISRO", logo: "/clients/isro.png" },
    { name: "ECIL", logo: "/clients/ecil.png" },
    { name: "NSTL", logo: "/clients/nstl.png" },
    { name: "DLRL", logo: "/clients/dlrl.png" },
    { name: "RCI", logo: "/clients/rci.png" }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-4">Our Clients</h2>
        <div className="w-24 h-1 bg-red-600 mx-auto"></div>
      </motion.div>

      <motion.div 
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {clients.map((client, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-center"
          >
            <Card className="w-full h-40 flex items-center justify-center bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="relative w-32 h-32">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain p-4"
                />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ClientCarousel;
