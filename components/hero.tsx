import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative h-3/4 min-h-[670px] w-full overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="herovid.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

      {/* Content Container */}
      <div className="absolute bottom-0 left-0 w-full flex items-start justify-start p-4">
        <div className="w-full text-left">
          <div className="max-w-5xl py-16 md:py-32">
            <div className="max-w-3xl space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
                Innovation Above All
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
                Explore next-generation air dominance solutions. We are committed to pushing the boundaries of what is possible, delivering cutting-edge technologies that redefine the future of aerospace.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 md:py-6 text-lg rounded-lg transition duration-300 ease-in-out flex items-center">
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