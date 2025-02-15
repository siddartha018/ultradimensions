"use client"

import { MoveRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"


import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const slides = [
  {
    image: "",
    title: "Next-Generation Simulation & Training",
    link: "Explore mission readiness solutions for the future",
    href: "#",
  },
  {
    image: "/placeholder.svg?height=600&width=800",
    title: "Advanced Defense Technologies", 
    link: "Discover cutting-edge defense solutions",
    href: "#",
  },
  {
    image: "/placeholder.svg?height=600&width=800",
    title: "Military Training Systems",
    link: "Learn about our training capabilities",
    href: "#",
  },
]

export default function HeroSec() {
//   const [api, setApi] = useState<any>(null)

  const plugin = Autoplay({ delay: 4000, stopOnInteraction: false })

  return (
    <section className="w-screen min-h-[400px] py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 container">
        <div className="flex flex-col justify-center space-y-8">
          <div>
            <h2 className="mb-4 font-mono ml-4 text-sm font-medium tracking-wider text-muted-foreground">[01] WHAT WE DO</h2>
            <h1 className="text-4xl ml-4 font-semibold leading-tight md:text-5xl lg:text-6xl">
              We deliver innovative solutions to the world toughest challenges.
            </h1>
          </div>
          <Link
            href="#"
            className="group flex ml-4 w-fit items-center gap-2 bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            LEARN MORE
            <MoveRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="relative">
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
                      <h3 className="mb-2 text-lg font-medium">{slide.title}</h3>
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
