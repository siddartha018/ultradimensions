import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Promise() {
  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src=""
        alt="Space background with Earth view"
        fill
        className="object-cover"
        priority
      />

      {/* Content Overlay */}
      <div className="relative z-10 h-full w-full bg-black/20">
        <div className="container mx-auto px-4 py-8 h-full flex flex-col justify-between">
          {/* Top Section */}
          <div>
            <h2 className="text-white/90 text-sm font-medium tracking-wider">[02] OUR PROMISE</h2>
          </div>

          {/* Main Content */}
          <div className="max-w-6xl mx-auto text-center space-y-8 mb-20">
            <h3 className="text-white/90 text-xl sm:text-2xl font-medium tracking-wide">
              ENSURING THOSE WE SERVE ALWAYS STAY
            </h3>
            <h1 className="text-white text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider leading-tight">
              AHEAD <span className="opacity-80">OF</span> READY
            </h1>
            <p className="text-white/90 text-lg sm:text-xl font-medium">
              It is our identity, our culture, and our promise.
            </p>
            <Button variant="default" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded">
              LEARN MORE
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Bottom Grid Overlay - CSS Background */}
          <div
            className="absolute bottom-0 left-0 right-0 h-32 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(0deg, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
              maskImage: "linear-gradient(to bottom, transparent, black)",
            }}
          />
        </div>
      </div>
    </div>
  )
}
