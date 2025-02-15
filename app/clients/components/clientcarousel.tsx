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
    { name: "Indian Navy", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/Badge_of_the_Indian_Air_Force.svg-1-272x300.png" },
    { name: "Indian Army", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/client2-150x99-1.png" },
    { name: "Indian Air Force", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/dmde-768x423.jpg" },
    { name: "DRDO", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/cc11-300x300-1.jpg" },
    { name: "BEL", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/cc13-300x300-1.jpg" },
    { name: "HAL", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/9-1-300x300-1.jpg" },
    { name: "Coast Guard", logo: "https://www.ultradimensions.com/wp-content/uploads/elementor/thumbs/3-1-300x300-1-qpazi8fxn7la01gv1nt606uix10zurm4mid6fg0czo.jpg" },
    { name: "ISRO", logo: "https://www.ultradimensions.com/wp-content/uploads/elementor/thumbs/6-1-300x300-1-qpazpb673b9zed6uq7x29wkfwg5gsqpdxj5rhfio5g.jpg" },
    { name: "ECIL", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/client6-150x99-1.png" },
    { name: "NSTL", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/1-1-300x300-1.jpg" },
    { name: "DLRL", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/navy.png" },
    { name: "RCI", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/client3-150x99-1.png" },
    { name: "HAL", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/cc12-300x300-1.jpg" },
    { name: "Coast Guard", logo: "https://www.ultradimensions.com/wp-content/uploads/elementor/thumbs/images-2-qpb0aflmoa6yawiadum8t2och61ervk8i2xkqa76bo.jpg" },
    { name: "NSTL", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/2-1-300x300-1.jpg" },
    { name: "DLRL", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/gg1-300x300-1.jpg" },
    { name: "RCI", logo: "https://www.ultradimensions.com/wp-content/uploads/2024/06/16-1-300x300-1.jpg" }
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
