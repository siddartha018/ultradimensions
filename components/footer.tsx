import React from 'react';
import { Facebook, Twitter, Youtube, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  return (
    <div className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left section */}
          <div className="col-span-7 grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* HELPFUL LINKS text */}
            <div className="col-span-4 mb-6">
              <h2 className="text-3xl font-bold tracking-wider text-white">HELPFUL LINKS</h2>
              <div className="w-12 h-1 bg-white mt-2"></div>
            </div>

            {/* First column */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">What We Do</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">ULTRA WASHTEX PVT LTD</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ULTRA AGRO FARMS PVT LTD</a></li>
              </ul>
            </div>

            {/* Second column */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Who We Are</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">ULTRA AVENUES PVT LTD</a></li>
                <li><a href="#" className="hover:text-white transition-colors">VANDANA AUTOMOBILES</a></li>
                <li><a href="#" className="hover:text-white transition-colors">SUHAS MOVIE CUBES</a></li>
                <li><a href="#" className="hover:text-white transition-colors">SHRAVANA POWER</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ULTRA BLOO</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>

            {/* Third column */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Information</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">NAVAL ELECTRONIC</a></li>
                <li><a href="#" className="hover:text-white transition-colors">RADAR</a></li>
                <li><a href="#" className="hover:text-white transition-colors">COMMUNICATIONS</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ELECTRONIC WARFARE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">MARINE</a></li>
              </ul>
            </div>

            {/* Fourth column */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Connect</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Media Relations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Multimedia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Disclosures</a></li>
              </ul>
            </div>
          </div>

          {/* Right section - Newsletter */}
          <div className="col-span-5 md:pl-12 border-l border-gray-700">
            <h2 className="text-3xl font-bold mb-4">Join the Vector Star newsletter</h2>
            <p className="text-gray-300 mb-6">
              Get articles on the innovative projects UD Group scientists and engineers are working on right now.
            </p>
            <button className="bg-white text-black px-6 py-3 flex items-center space-x-2 hover:bg-gray-300 transition-colors rounded-lg shadow-md">
              <span className="font-semibold">SIGN UP NOW</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-16 pt-8 border-t border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Logo and copyright */}
            <div className="flex items-center space-x-4">
              <div className="relative h-8 w-[120px]">
                <Image
                  src="/api/placeholder/120/40"
                  alt="UD Group Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-sm text-gray-400">
                © 2024 ULTRA DIMENSIONS.<br />
                All Rights Reserved.
              </div>
            </div>

            {/* Legal links */}
            <div className="flex flex-col space-y-2 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>

            {/* Social links */}
            <div className="flex flex-col space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Social Media</span>
                <span className="text-sm">[ STOCK PRICE ]</span>
              </div>
              <div className="flex space-x-4">
                <Facebook className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
                <Twitter className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
                <Youtube className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
                <Linkedin className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
                <Instagram className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;