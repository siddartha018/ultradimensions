"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Promise() {
  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      {/* Background Image with reduced opacity */}
      <Image
        src="https://www.lockheedmartin.com/content/dam/lockheed-martin/general/home/ahead-of-ready-earth-masthead-1920x725.jpg"
        alt="Space background with Earth view"
        fill
        className="object-cover "
        priority
      />

      {/* Content Overlay with darker background */}
      <div className="relative z-10 h-full w-full bg-black/20">
        <div className="container mx-auto px-4 py-8 h-full flex flex-col justify-between">
          {/* Top Section */}
          <div>
            <h2 className="text-white text-sm font-bold tracking-wider">[02] OUR PROMISE</h2>
          </div>

          {/* Main Content */}
          <div className="max-w-6xl mx-auto text-center space-y-8 mb-20">
            {/* <h3 className="text-white text-xl sm:text-2xl font-bold tracking-wide">
              EMPOWERING THOSE WE SERVE
            </h3>
            <h1 className="text-white text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-wider leading-tight">
              STAY AHEAD
            </h1>
            <p className="text-white text-lg sm:text-xl font-bold">
              Our commitment, our culture, our promise.
            </p> */}
            <Link href="/visionandpeople">
              <Button 
                variant="default" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 mt-5 text-lg rounded shadow-lg hover:shadow-xl transition-all duration-300 font-bold"
              >
                LEARN MORE
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Bottom Grid Overlay with increased opacity */}
          <div
            className="absolute bottom-0 left-0 right-0 h-32 "
            style={{
              backgroundImage:
                "linear-gradient(0deg, rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
              maskImage: "linear-gradient(to bottom, transparent, black)",
            }}
          />
        </div>
      </div>
    </div>
  )
}
