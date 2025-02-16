"use client"

import { MoveRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const slides = [
  {
    image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/f35-training/MMRT_2_800x450.jpg.pc-adaptive.1280.medium.jpg",
    title: "Naval Ship Building",
    description: "Ultra Dimensions has developed competence in the area of design, manufacture, outfitting, installation, test and trial of systems onboard new construction submarines. For the past 18 years we are associated with work related to fabrication, pipe design, development and fabrication as per the 2D/3D drawings for installation onboard underwater vessels.",
    link: "READ MORE",
    href: "#",
  },
  {
    image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/mfc/photo/missile-defense/mfc-pac-3-mse-masthead-1.jpg.pc-adaptive.1280.medium.jpg",
    title: "Naval Repairs & Upgrades", 
    description: "We have successfully executed project related to retrofitting onboard ships and submarines. We have executed major retrofitting of fuel systems, hydraulic systems, seawater systems and firemain system onboard INS Jalashwa along with refurbishment of various types of valves.",
    link: "READ MORE",
    href: "#",
  },
  {
    image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/training/Training-Human-and-AI-Teams.jpg.pc-adaptive.1280.medium.jpg",
    title: "Naval Electronic Systems",
    description: "Naval Electronic Systems are a vital part of Ships & Submarines in Defence Sector. As majority of the Electronic Systems used to be imported, we have started focusing on developing Indigenous Systems with Global Quality to support the Indian Navy Initiatives.",
    link: "READ MORE",
    href: "#",
  },
  {
    image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/lcs/lcs-masthead.jpg.pc-adaptive.1280.medium.jpg",
    title: "Radars",
    description: "As radars require high domain expertise and advanced technology capabilities in Electronics & Signal Processing, UDPL has focused efforts in the past decade in developing Indigenous Radar Test Systems, Simulators & Radar processors.",
    link: "READ MORE",
    href: "#",
  },
  {
    image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/photo/electronic-warfare/EW-Hero.jpg.pc-adaptive.1280.medium.jpg",
    title: "Communications",
    description: "UDPL has developed a core team and expertise in the development of Indigenous advanced communications systems like Radios, robust systems solutions, and ongoing system support for a wide range of Defence Operations.",
    link: "READ MORE",
    href: "#",
  }
]

export default function HeroSec() {
  const plugin = Autoplay({ delay: 4000, stopOnInteraction: false })

  return (
    <section className="w-full min-h-[400px] py-8">
      <div className="max-w-[1400px] grid grid-cols-1  md:grid-cols-2 gap-8 px-4 xl:mx-auto  ">
        <div className="flex flex-col justify-center space-y-8">
          <div>
            <h2 className="mb-4 font-mono ml-4 text-sm font-medium tracking-wider text-muted-foreground">[01] WHAT WE DO</h2>
            <h1 className="text-4xl ml-4 font-semibold leading-tight md:text-5xl lg:text-6xl">
            Innovating shipbuilding, electronics, and defense systems.
            </h1>
          </div>
          <Link
            href="/aboutus"
            className="group flex ml-4 w-fit items-center gap-2 bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            LEARN MORE
            <MoveRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="relative flex justify-end">
          <Carousel 
            className="w-full"
            plugins={[plugin]}
          >
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={slide.image || "/placeholder.svg"}
                      alt={slide.title}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                      <h3 className="mb-2 text-xl font-medium">{slide.title}</h3>
                      <p className="mb-4 text-sm text-gray-200 line-clamp-3">{slide.description}</p>
                      <Link
                        href={slide.href}
                        className="inline-block border-b border-white/30 text-sm hover:border-white"
                      >
                        {slide.link}
                      </Link>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 size-10 rounded-full border-2 bg-white text-black" />
            <CarouselNext className="right-4 size-10 rounded-full border-2 bg-white text-black" />
          </Carousel>
        </div>
        </div>
     
    </section>
  )
}
