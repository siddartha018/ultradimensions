"use client"

import React from 'react';
import Image from 'next/image';

const FullScreenImage = () => {
  return (
    <div className="relative h-screen w-screen"> {/* Full screen dimensions */}
      <Image
        src="/superpic1.png" // Path to your image
        alt="Full Screen Image"
        fill
        style={{ objectFit: 'cover' }} // Cover the entire screen
        priority // Optional: prioritize loading this image
      />
    </div>
  );
};

export default FullScreenImage;