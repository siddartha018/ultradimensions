import React from 'react';
import { Facebook, Twitter, Youtube, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Montserrat } from 'next/font/google';
import Link from 'next/link';

const montserrat = Montserrat({ subsets: ['latin'] });

const Footer = () => {
  return (
    <footer className={`w-full bg-white text-black ${montserrat.className} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Main footer content */}
        <div className="space-y-8">
          {/* HELPFUL LINKS text */}
          <div className="group text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-wider text-black transition-transform duration-300 group-hover:translate-x-2">
              OTHER DETAILS
            </h2>
            <div className="w-12 h-1 bg-white mt-2 transition-all duration-300 group-hover:w-24 mx-auto"></div>
          </div>

          {/* Footer columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {footerColumns.map((column, index) => (
              <div key={index} className="space-y-4">
                <h3 className="font-semibold text-lg text-center sm:text-left">
                  {column.title}
                </h3>
                <ul className="space-y-3 text-gray-700">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex} className="transform transition-all duration-300 hover:-translate-y-1 text-center sm:text-left">
                      <Link
                        href="#" 
                        className="inline-flex items-center hover: transition-colors group relative"
                      >
                        <span className="mr-1">{link}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                        <span className="absolute -bottom-0.5 left-0 w-full h-0.5 bg-white transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col space-y-8 lg:space-y-0 lg:flex-row lg:justify-between lg:items-center">
            {/* Logo and copyright */}
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 group">
              <div className="relative h-12 w-[150px] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="https://www.ultradimensions.com/wp-content/uploads/2020/12/unnamed-1.png"
                  alt="UD Group Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="text-sm text-gray-700 text-center sm:text-left">
                © {new Date().getFullYear()} ULTRA DIMENSIONS.<br />
                All Rights Reserved.
              </div>
            </div>

            {/* Legal links */}
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-700">
              {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((text, index) => (
                <Link
                  key={index} 
                  href="#" 
                  className="relative overflow-hidden group hover:text-gray-600 transition-colors px-2"
                >
                  {text}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                </Link>
              ))}
            </div>

            {/* Social links */}
            <div className="flex flex-col space-y-4 items-center lg:items-end">
              <span className="text-sm font-medium">Connect With Us</span>
              <div className="flex space-x-6">
                {[
                  { icon: Facebook, link: '#', label: 'Facebook' },
                  { icon: Twitter, link: '#', label: 'Twitter' },
                  { icon: Youtube, link: '#', label: 'Youtube' },
                  { icon: Linkedin, link: '#', label: 'LinkedIn' },
                  { icon: Instagram, link: '#', label: 'Instagram' }
                ].map(({ icon: Icon, link, label }, index) => (
                  <Link 
                    key={index}
                    href={link}
                    aria-label={label}
                    className="group"
                  >
                    <Icon className="w-6 h-6 transform transition-all duration-300 group-hover:scale-125 group-hover:text-blue-400" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const footerColumns = [
  {
    title: "Groups of Companies",
    links: [
      "ULTRA AUDIO MASTER PVT LTD",
      "ULTRA AUDIO POWER PVT LTD",
      "ULTRA MATRIX PVT LTD",
      "ULTRA MARINE SYSTEMS",
      "ULTRA MARINE CYBER PVT LTD",
      "BRAHMAANI POWER PROJECTS",
      "ULTRA BLOG",
      "SENORA - THE BOUTIQUE",
      "ULTRA MATRIX GURU INDUSTRY",
      "AMERICAN SKILLS AND SYSTEMS"
    ]
  },
  {
    title: "Products",
    links: [
      "NAVAL ELECTRONIC SYSTEM",
      "RADAR",
      "COMMUNICATIONS",
      "ELECTRONIC WARFARE",
      "MARINE",
      "MACHINING",
      "MANUFACTURING AND FABRICATION"
    ]
  },
  {
    title: "Our Presence",
    links: [
      "New Delhi",
      "Mumbai",
      "Goa",
      "Cochin",
      "Karwar",
      "Hyderabad",
      "Port Blair",
      "Kolkata",
      "St.Petersburg (Russia)"
    ]
  },
  {
    title: "Connect",
    links: [
      "Contact Us",
      "Media Relations", 
      "Investor Relations",
      "News & Events"
    ]
  }
];

export default Footer;