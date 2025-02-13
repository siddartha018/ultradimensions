import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative h-screen min-h-[500px] w-full overflow-hidden">
      {/* Background Video or Image (Use one or the other) */}
      <video
        className="absolute inset-0 w-screen h-full object-cover"
        src="/path/to/your/video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Image - Use this if you don't have a video.  Replace with your image path. */}
      {/* <div className="absolute inset-0 w-full h-full bg-[url('/path/to/your/hero-image.jpg')] bg-cover bg-center"></div> */}


      {/* Overlay - Improved for better contrast */}
      {/* <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" /> */}

      {/* Content Container - Improved layout and responsiveness */}
      <div className="absolute bottom-0 left-0 w-full flex items-start justify-start p-4"> {/* Align content to bottom left */}
        <div className="w-full text-left"> {/* Changed container to full width */}
          <div className="max-w-5xl py-16 md:py-32"> {/* Added padding and centered content on larger screens */}
            <div className="max-w-3xl space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight"> {/* Improved typography */}
                Innovation Above All
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed"> {/* Improved typography */}
                Explore next-generation air dominance solutions. We are committed to pushing the boundaries of what is possible, delivering cutting-edge technologies that redefine the future of aerospace.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 md:py-6 text-lg rounded-lg transition duration-300 ease-in-out flex items-center"> {/* Improved button styling and responsiveness */}
                Learn More
                <ArrowRight className="ml-3 w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}