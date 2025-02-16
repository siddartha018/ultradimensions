import Image from "next/image"
import { ArrowRight } from 'lucide-react'


interface Domain {
  name: string
  image: string
}

const domains: Domain[] = [
  {
    name: "Air",
    image: "https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2Fautonomous-systems-card.jpg%3Fh%3D800%26iar%3D0%26w%3D1000%26rev%3D5a7cac7502c04850b18ae474a986cc7d&w=640&q=100",
  },
  {
    name: "Land",
    image: "https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2FArmaments-and-Ammunition-Northrop-Grumman-Land-Capability.jpg%3Fh%3D1063%26iar%3D0%26w%3D1500%26rev%3De428684f2c1a48fba82a1a3a8d0908c3&w=640&q=100",
  },
  {
    name: "Sea", 
    image: "https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2F2022%2F10%2Fartist-rendering-of-future-class-ballistic-missile-submarine.jpg%3Fh%3D1084%26iar%3D0%26w%3D1500%26rev%3D1b3207e382ca4866a94c3df8b20a490b&w=640&q=100",
  },
  {
    name: "Space",
    image: "https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2FNorthropGrummanBoostsSuccessfulArtemisILaunchwithWorldsLargestandMostPowerfulRocketBoosters.jpg%3Fh%3D499%26iar%3D0%26w%3D750%26rev%3D3bf2ae0769a94dc698386741fa01c00b&w=640&q=100",
  },
  {
    name: "Cyber",
    image: "https://www.northropgrumman.com/_next/image?url=https%3A%2F%2Fcdn.northropgrumman.com%2F-%2Fmedia%2Fwp-content%2Fuploads%2FNorthrop-Grummans-Digital-Cockpit-Completes-Initial-Operational-Test-and-Evaluation.jpg%3Fh%3D707%26iar%3D0%26w%3D989%26rev%3D18b03e87ebbc4ae283ed06537d41a32c&w=640&q=100",
  }
]

export default function CapabilitiesSection() {
  return (
    <section className="px-4 py-12 md:py-16 lg:py-20">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium tracking-wider">[03] CAPABILITIES BY DOMAIN</h2>
          <a href="#" className="text-sm underline hover:no-underline">
            View All
          </a>
        </div>
        
        <h3 className="text-2xl md:text-3xl text-center max-w-2xl mx-auto mb-12">
          Products trusted for our customers most important missions.
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {domains.map((domain) => (
            <a
              key={domain.name}
              href="#"
              className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-black/20"
            >
              <Image
                src={domain.image || "/placeholder.svg"}
                alt={`${domain.name} domain capability`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <h4 className="text-xl md:text-2xl font-medium text-white">
                  {domain.name}
                </h4>
                <ArrowRight className="text-white opacity-0 transform translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
