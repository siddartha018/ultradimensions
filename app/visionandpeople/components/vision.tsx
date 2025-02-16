"use client"

import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';


const Vision = () => {
  const coreValues = [
    "Dedication to serving our customers",
    "Uncompromising Integrity & Honesty", 
    "Constant Respect for Each Other",
    "Commitment to Innovation & Improvement"
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-10">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6 tracking-tight">
                Our Vision & <span className="text-blue-900 dark:text-blue-400">Mission</span>
              </h2>
              <p className="text-xl text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
                To be a Global Leader in delivering turnkey projects for Defence & Aerospace, with high quality, in a safe and environmentally responsible manner.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg transition-colors duration-300">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 tracking-tight">PEOPLE</h3>
              <p className="text-gray-800 dark:text-gray-200 font-medium leading-relaxed">
                We believe the Strength of our organization is our People, and place our utmost importance in the quality of people we have as a part of our Organization.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6 tracking-tight">CORE VALUES</h3>
              <ul className="space-y-4">
                {coreValues.map((value, index) => (
                  <li key={index} className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-lg shadow-lg transition-all duration-300 hover:translate-x-2">
                    <Check className="h-5 w-5 text-blue-900 dark:text-blue-400" />
                    <span className="text-gray-800 dark:text-gray-200 font-medium">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://www.lockheedmartin.com/content/dam/lockheed-martin/aero/photo/f22/f-22_3.jpg.pc-adaptive.768.medium.jpg"
              alt="Chairman"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent">
              {/* <div className="absolute bottom-0 p-8">
                <h3 className="text-white text-3xl font-bold mb-2 tracking-tight">Our Chairman</h3>
                <p className="text-gray-200 font-medium">Leading with Vision and Innovation</p>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vision;
