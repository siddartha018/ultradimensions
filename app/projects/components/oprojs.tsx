"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import Image from 'next/image';
import Link from 'next/link';

const OProjects = () => {
  const projects = [
    {
      name: "Modernization of Naval Aircraft Yards Kochi",
      description: "Modernization of NAY Kochi including repair facilities with state of Art automated machineries and Composite repair bays. The NAYs undertake servicing/repairs of Naval Aircraft, Aero Engines, Rotables and Test Equipment.",
      image: "/projects/nay-kochi.jpg",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Modernization of Naval Aircraft Yards Goa",
      description: "Modernization of NAY Goa including repair facilities with state of Art automated machineries and Composite repair bays. The NAYs undertake servicing/repairs of Naval Aircraft, Aero Engines, Rotables and Test Equipment.",
      image: "/projects/nay-goa.jpg",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "High Pressure Hydraulic Filter",
      description: "High pressure hydraulic filter element for AN-32 Aircraft of Indian Air Force",
      image: "/projects/hydraulic-filter.jpg",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Capital Dredging Works",
      description: "Successfully completed over Twenty Eight Lakh Cub Mtrs of Capital/Maintenance dredging in Indian Navy waters at Ship Building Centre, Visakhapatnam to meet critical MOD Strategic project requirements.",
      image: "/projects/dredging.jpg",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Design & Fabrication of Marine Dry-dock Gates",
      description: "Rs.117 Crore contract to fabricate, assemble, test & commission 09 Nos Dry-dock Gates to replace floating caisson gates, sliding caisson gates and miter Gates for various Dry-docks of Naval dockyard Mumbai.",
      image: "/projects/drydock.jpg",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Pipe Fabrication & Fitment",
      description: "Experience under the Belt - Pipe fabrication & fitment works",
      image: "/projects/pipe.jpg",
      year: "2023-2024",
      status: "Ongoing"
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
        <h2 className="text-4xl font-bold mb-4">Ongoing Projects</h2>
        <div className="w-24 h-1 bg-red-600 mx-auto"></div>
      </motion.div>

      <div className="flex justify-center gap-4 mb-8">
        <Link href="/projects/completed">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition-colors"
          >
            Completed Projects
          </motion.button>
        </Link>
        <Link href="/projects/ongoing">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors"
          >
            Ongoing Projects
          </motion.button>
        </Link>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map((project, index) => (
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
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover"
                  />
                  <div className={`absolute top-2 right-2 px-3 py-1 rounded-full text-white text-sm font-medium ${project.status === 'Completed' ? 'bg-green-500' : 'bg-blue-500'}`}>
                    {project.status}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{project.name}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="text-sm font-semibold text-indigo-600">
                  {project.year}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default OProjects;