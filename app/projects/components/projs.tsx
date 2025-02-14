"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import Image from 'next/image';
import Link from 'next/link';

const Projects = () => {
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
    },
    {
      name: "Automated Storage Retrieval System",
      description: "Automated Storage Retrieval System of Cable Drums at ND(V)",
      image: "/projects/asrs.jpg",
      year: "2016-2017",
      status: "Completed"
    },
    {
      name: "Laser Metal Cutting Machine", 
      description: "Successfully executed the supply, testing and commissioning of advanced Laser metal cutting machine project at Naval Dockyard(Vizag). A laser cutting machine is often used in industrial engineering for precision cutting of components for structural and piping applications and flat metal sheets.",
      image: "/projects/laser.jpg",
      year: "2017-2018",
      status: "Completed"
    },
    {
      name: "Industrial Boiler Piping",
      description: "Complete design, supply, fabrication & installation, testing and successful commissioning of Steam and Condensate lines of length 2.10 Kms for a 110 TPH Boiler at the Machine Testing Center, Visakhapatnam.",
      image: "/projects/boiler.jpg",
      year: "2018-2019", 
      status: "Completed"
    },
    {
      name: "SG Washing System",
      description: "Installation of SG Washing System",
      image: "/projects/washing.jpg",
      year: "2020",
      status: "Completed"
    },
    {
      name: "Ship Based Control System",
      description: "Successfully completed the setting up of 'Technical Infrastructure for Testing of Ship Based Control System' as part of Shop floor modernisation at INS Eksila.",
      image: "/projects/control.jpg",
      year: "2019",
      status: "Completed"
    },
    {
      name: "Flag Bridge Modification",
      description: "Erection by fabrication of New flag bridge structure replacing Old flag bridge along with Air conditioning, Communication systems and Deck flooring for INS Jalashwa(L41) & INS Rana(D52) at ND(V).",
      image: "/projects/bridge.jpg",
      year: "2017",
      status: "Completed"
    },
    {
      name: "T-90 Battle Tank Facility",
      description: "Successfully executed the Maintenance Facility for T-90 Battle tanks at Hyderabad.",
      image: "/projects/tank.jpg",
      year: "2018",
      status: "Completed"
    },
    {
      name: "Soil Bio-Technology Centers",
      description: "Provision of Soil Bio-Technology (SBT) centres at Visakhapatnam, Aravunkadu (Tamilnadu), Jaisalmer (Rajasthan), Chiloda (Gujarat), Airforce Command Hospital (Bengaluru)",
      image: "/projects/sbt.jpg",
      year: "2011",
      status: "Completed"
    },
    {
      name: "Thermal Spraying Technology",
      description: "Reclamation of rotating parts and sub-assemblies Through thermal Spraying Technology",
      image: "/projects/thermal.jpg",
      year: "2019",
      status: "Completed"
    },
    {
      name: "Dock Blocks",
      description: "In-house design, fabrication and supply of MS dock blocks with a load bearing of 500 KSC.",
      image: "/projects/blocks.jpg",
      year: "2020",
      status: "Completed"
    },
    {
      name: "Matsya Dock Caisson Gate",
      description: "Successfully completed major repair/refit of Matsya Dock Caisson Gate within a span of 120 days, during the high time of 1st wave of pandemic.",
      image: "/projects/gate.jpg",
      year: "2020",
      status: "Completed"
    },
    {
      name: "Surya Dock Caisson Gate",
      description: "The inclination of the gate was carried out as per the approved procedure of IRS & Indian Navy. Caisson gate was finally positioned as required in Dry Dock.",
      image: "/projects/surya.jpg",
      year: "2019",
      status: "Completed"
    },
    {
      name: "NAD Accommodation",
      description: "Construction of 45 quarters for Officers, JCOs and other ranks including BT roads, overhead tank, water supply, electrification and playground at NAD, Bheemunipatnam",
      image: "/projects/nad.jpg",
      year: "2018",
      status: "Completed"
    },
    {
      name: "Capital and Maintenance Dredging",
      description: "Successfully completed dredging of over 14 lakh cubic meters within 3 years including design and fabrication of 02 Barge mounted Grab Dredgers",
      image: "/projects/dredging.jpg",
      year: "2019",
      status: "Completed"
    },
    {
      name: "Fuel Complex Automation",
      description: "Supply, Installation, Testing and Commissioning of Revitalization/Automation of Fuel Complex at Naval Dockyard, Visakhapatnam",
      image: "/projects/fuel.jpg",
      year: "2020",
      status: "Completed"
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
        <h2 className="text-4xl font-bold mb-4">Our Projects</h2>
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

export default Projects;