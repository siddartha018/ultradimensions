"use client"

import React from 'react';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const LatestPics = () => {
  const news = [
    {
      name: "Modernization of Naval Aircraft Yards Kochi",
      description: "Modernization of NAY Kochi including repair facilities with state of Art automated machineries and Composite repair bays. The NAYs undertake servicing/repairs of Naval Aircraft, Aero Engines, Rotables and Test Equipment.",
      image: "https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2FHBCU-Event-Page_Laila_Yette.jpg%3Fh%3D2000%26iar%3D0%26w%3D3000%26rev%3Dde52609558d243a5b53e62e16a4f12c5&w=1920&q=75",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Modernization of Naval Aircraft Yards Goa", 
      description: "Modernization of NAY Goa including repair facilities with state of Art automated machineries and Composite repair bays. The NAYs undertake servicing/repairs of Naval Aircraft, Aero Engines, Rotables and Test Equipment.",
      image: "https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2Fsites%2F2%2F2022%2F12%2Fwomenaerospace.jpg%3Fh%3D1687%26iar%3D0%26w%3D3000%26rev%3D00f24ef0cd0f405292f6dbef5efade96&w=1920&q=75",
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "High Pressure Hydraulic Filter",
      description: "High pressure hydraulic filter element for AN-32 Aircraft of Indian Air Force",
      image: "https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2Fadvanced-technology-lab-employees-cleanroom.jpg%3Fh%3D544%26iar%3D0%26w%3D800%26rev%3D8b40e3f1712a4b16ba1a13a86422b034&w=640&q=100", 
      year: "2023-2024",
      status: "Ongoing"
    },
    {
      name: "Capital Dredging Works",
      description: "Successfully completed over Twenty Eight Lakh Cub Mtrs of Capital/Maintenance dredging in Indian Navy waters at Ship Building Centre, Visakhapatnam to meet critical MOD Strategic project requirements.",
      image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/careers/students---early-careers/Solar%20Panel%20Girl.jpg.pc-adaptive.full.medium.jpg",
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

export default LatestPics;