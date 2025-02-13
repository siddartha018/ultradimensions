import Image from "next/image"
import Link from "next/link"
import { Play } from "lucide-react"

interface VideoCard {
  title: string
  imageUrl: string
  link: string
}

const videoCards: VideoCard[] = [
  {
    title: "X-59 Afterburner",
    imageUrl: "",
    link: "#x59",
  },
  {
    title: "Modernizing the F-22 Fleet",
    imageUrl: "",
    link: "#f22",
  },
  {
    title: "Command an Autonomous Black Hawk Helicopter from 300 Miles Away",
    imageUrl: "",
    link: "#blackhawk",
  },
  {
    title: "U.S. Army Veteran 💠 Human Performance Engineer",
    imageUrl: "",
    link: "#engineer",
  },
]

export default function VideoShorts() {
  return (
    <section className="w-full px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">VIDEO SHORTS</h2>
          <Link href="/shorts" className="text-sm font-medium underline hover:text-gray-700">
            View All Shorts
          </Link>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {videoCards.map((card, index) => (
            <Link key={index} href={card.link} className="group relative aspect-[3/4] overflow-hidden rounded-lg">
              {/* Image */}
              <Image
                src={card.imageUrl || "/placeholder.svg"}
                alt={card.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-sm font-medium text-white sm:text-base">{card.title}</h3>
                </div>
              </div>

              {/* Play Button */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform">
                <div className="rounded-full bg-red-600 p-3 text-white transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-6 w-6" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

