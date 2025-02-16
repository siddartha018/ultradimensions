"use client"

import React from 'react';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const LatestNews = () => {
  const news = [
    {
      name: "Modernization of Naval Aircraft Yards Kochi",
      description: "Modernization of NAY Kochi including repair facilities with state of Art automated machineries and Composite repair bays. The NAYs undertake servicing/repairs of Naval Aircraft, Aero Engines, Rotables and Test Equipment.",
      image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/maritime-systems/hypersonics.jpg.pc-adaptive.1280.medium.jpg",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Modernization of Naval Aircraft Yards Goa", 
      description: "Modernization of NAY Goa including repair facilities with state of Art automated machineries and Composite repair bays. The NAYs undertake servicing/repairs of Naval Aircraft, Aero Engines, Rotables and Test Equipment.",
      image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/masthead/cyber-ad-1920x1125.jpg.pc-adaptive.1280.medium.jpg",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "High Pressure Hydraulic Filter",
      description: "High pressure hydraulic filter element for AN-32 Aircraft of Indian Air Force",
      image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/photo/campaign/21cwf/artificial-intelligence-1920.jpg.pc-adaptive.1280.medium.jpg", 
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Capital Dredging Works",
      description: "Successfully completed over Twenty Eight Lakh Cub Mtrs of Capital/Maintenance dredging in Indian Navy waters at Ship Building Centre, Visakhapatnam to meet critical MOD Strategic project requirements.",
      image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/joint-all-domain-operations/JADO-1920x1125.jpg.pc-adaptive.1280.medium.jpg",
      year: "2023-2024", 
      status: "Ongoing"
    },
    {
      name: "Design & Fabrication of Marine Dry-dock Gates",
      description: "Rs.117 Crore contract to fabricate, assemble, test & commission 09 Nos Dry-dock Gates to replace floating caisson gates, sliding caisson gates and miter Gates for various Dry-docks of Naval dockyard Mumbai.",
      image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/maritime-systems/Undersea-SI.jpg.pc-adaptive.1280.medium.jpg",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Pipe Fabrication & Fitment",
      description: "Experience under the Belt - Pipe fabrication & fitment works",
      image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/naval-launchers-and-munitions/Launchers-Video-Masthead.jpg.pc-adaptive.768.medium.jpg",
      year: "2023-2024",
      status: "Ongoing"
    }
  ];

  const plugin = Autoplay({ delay: 4000, stopOnInteraction: false })

  return (
    <section className="w-screen py-12">
      {/* Header */}
      <div className="max-w-screen-2xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">[04]</span>
            <h2 className="text-l font-medium">ONGOING PROJECTS</h2>
            <div className="w-8 h-0.5 bg-black ml-2"></div>
          </div>
          <a href="#" className="text-sm hover:underline">
            View All
          </a>
        </div>

        {/* News Carousel */}
        <Carousel
          className="w-full"
          plugins={[plugin]}
        >
          <CarouselContent>
            {news.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/3">
                <article className="group px-2">
                  <a href="#" className="block">
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden mb-4">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="space-y-2">
                      <div className="flex gap-4 text-sm">
                        <span className="text-gray-600">{item.year}</span>
                        <span className="text-blue-600">{item.status}</span>
                      </div>
                      <h3 className="text-xl font-medium group-hover:underline line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-gray-600 line-clamp-3">
                        {item.description}
                      </p>
                      <div className="pt-2">
                        <span className="text-sm font-medium hover:underline">
                          READ MORE
                        </span>
                      </div>
                    </div>
                  </a>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 size-10 rounded-full border-2 bg-white text-black" />
          <CarouselNext className="right-4 size-10 rounded-full border-2 bg-white text-black" />
        </Carousel>
      </div>
    </section>
  );
};

export default LatestNews;