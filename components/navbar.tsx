"use client";
import React, { useState } from 'react';
import { ChevronDown, Search, Globe, Menu } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const dropdownData = {
    "Who we are": [
      { label: "About Us", path: "/aboutus" },
      { label: "Vision & People", path: "/visionandpeople" },
      { label: "Our Clients", path: "/clients" },
      { label: "Group of Companies", path: "/companies" }
    ],
    "What we do": [
      { label: "Projects", path: "/projects" },
      { label: "Our Ventures", path: "/ventures" }
    ],
    "News": [
      { label: "Achievements", path: "/acheivements" },
      { label: "Gallery", path: "/gallery" }
    ],
    "Careers": [
      { label: "Career", path: "/career" }
    ],
  };

  return (
    <nav className="w-full bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <Image 
              src="https://www.ultradimensions.com/wp-content/uploads/2020/12/unnamed-1.png" 
              alt="UD Group Logo" 
              width={40}
              height={40}
              className="h-10 mr-2" 
            />
            <div className="text-gray-800 font-extrabold text-2xl tracking-tight">
              UD Group
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {Object.entries(dropdownData).map(([label, items]) => (
              <DropdownMenu key={label} label={label} items={items} />
            ))}

            <Link href="/contact" className="text-gray-800 hover:text-blue-900 font-medium">
              Contact
            </Link>

            <Link href="/suppliers" className="text-gray-800 hover:text-blue-900 font-medium">
              Suppliers
            </Link>
          </div>

          {/* Right side icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 hover:bg-blue-50 rounded-full transition-colors">
              <Globe className="w-5 h-5 text-gray-800" />
            </button>
            <button className="p-2 hover:bg-blue-50 rounded-full transition-colors">
              <Search className="w-5 h-5 text-gray-800" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-800 hover:text-blue-900 hover:bg-blue-50 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white shadow-inner">
            {Object.entries(dropdownData).map(([label, items]) => (
              <React.Fragment key={label}>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-gray-800 font-medium hover:bg-blue-50 rounded-md"
                >
                  {label}
                </button>
                {items.map(item => (
                  <Link
                    key={item.label}
                    href={item.path}
                    className="block px-6 py-2 text-gray-800 font-medium hover:bg-blue-50 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </React.Fragment>
            ))}
            <Link href="/contact" className="block px-3 py-2 text-gray-800 font-medium hover:bg-blue-50 rounded-md">
              Contact
            </Link>
            <Link href="/suppliers" className="block px-3 py-2 text-gray-800 font-medium hover:bg-blue-50 rounded-md">
              Suppliers
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const DropdownMenu = ({ label, items }: { label: string; items: { label: string; path: string; }[] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative group">
      <button
        className="flex items-center text-gray-800 hover:text-blue-900 font-medium"
        onClick={() => setIsOpen(!isOpen)}
      >
        {label}
        <ChevronDown
          className={`ml-1 w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-2xl py-3 transition-all duration-300 ease-in-out z-10 ${
          isOpen ? 'opacity-100 visible translate-y-1' : 'opacity-0 invisible'
        }`}
      >
        {items.map(item => (
          <Link
            key={item.label}
            href={item.path}
            className="block px-6 py-3 text-base font-medium text-gray-800 hover:bg-blue-50 hover:text-blue-900 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Navbar;