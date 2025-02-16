import Image from "next/image"

import Link from "next/link"

export default function JoinSection() {
  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2F22-2001-Stephanie-Vost-Hero.jpg%3Fh%3D1000%26iar%3D0%26w%3D2000%26rev%3D0e01bc65e7424ff1b5a9cb634b39340d&w=1920&q=75"
        alt="Industrial warehouse with military vehicles"
        fill
        priority
        className="object-cover"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      
      {/* Content */}
      <div className="relative h-full container mx-auto px-4 flex items-center">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            One of Fortune Most Innovative Companies
          </h1>
          <p className="text-xl md:text-2xl text-white/90">
            We are Defining Possible Every Day
          </p>
          <br />
          <br />
          <Link href="/career" passHref legacyBehavior>
    <a className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 mt-400 rounded-lg font-medium"> 
        Join Our Team
    </a>
</Link>
        </div>
      </div>
    </section>
  )
}
