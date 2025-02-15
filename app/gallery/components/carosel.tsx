"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    'https://www.ultradimensions.com/wp-content/uploads/2024/05/bb24-300x300-1.jpg',
    'https://www.ultradimensions.com/wp-content/uploads/2024/05/bb11-300x300-1.jpg',
    'https://www.ultradimensions.com/wp-content/uploads/2024/05/bb10-300x300-1.jpg',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [images.length]); // Ensure effect runs only when `images.length` changes

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">GALLERY</h1>
      
      <div className="relative overflow-hidden w-full h-[400px] flex items-center justify-center">
        <div 
          className="flex transition-transform duration-1000 ease-in-out h-full"
          style={{ 
            transform: `translateX(-${currentIndex * 100}%)`,
            width: `${images.length * 100}%`
          }}
        >
          {images.map((image, index) => (
            <div 
              key={index} 
              className="relative w-full h-full flex-shrink-0 flex items-center justify-center"
            >
              <Image
                src={image}
                alt={`Gallery image ${index + 1}`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === index ? 'bg-black' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
