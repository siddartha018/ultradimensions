"use client";
import React, { useState, useEffect } from 'react';
import { ChevronDown, Search, Moon, Sun, Menu } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check if user has dark mode preference saved
    const darkModePreference = localStorage.getItem('darkMode');
    setIsDarkMode(darkModePreference === 'true');

    // Apply dark mode class if needed
    if (darkModePreference === 'true') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  };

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
    <nav className="w-full bg-white dark:bg-black shadow-lg transition-colors duration-300">
      <div className="max-w-8xl mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center group">
            <Image 
              src="https://www.ultradimensions.com/wp-content/uploads/2020/12/unnamed-1.png" 
              alt="UD Group Logo" 
              width={40}
              height={40}
              className="h-10 mr-2 transition-transform duration-300 group-hover:scale-110" 
            />
            {/* <div className="text-gray-800 font-extrabold text-2xl tracking-tight group-hover:text-blue-900 transition-colors duration-300">
              UD Group
            </div> */}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-16">
            {Object.entries(dropdownData).map(([label, items]) => (
              <DropdownMenu 
                key={label} 
                label={label} 
                items={items}
                isActive={activeDropdown === label}
                onOpen={() => setActiveDropdown(label)}
                onClose={() => setActiveDropdown(null)}
              />
            ))}

            <Link href="/contact" className="text-gray-800 dark:text-gray-200 hover:text-blue-900 dark:hover:text-blue-400 font-medium relative group">
              Contact
              {/* <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span> */}
            </Link>

            {/* <Link href="/suppliers" className="text-gray-800 dark:text-gray-200 hover:text-blue-900 dark:hover:text-blue-400 font-medium relative group">
              Suppliers
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </Link> */}
          </div>

          {/* Right side icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={toggleDarkMode}
              className="p-2 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-gray-200" />
              ) : (
                <Moon className="w-5 h-5 text-gray-800" />
              )}
            </button>
            <button className="p-2 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110">
              <Search className="w-5 h-5 text-gray-800 dark:text-gray-200" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-800 dark:text-gray-200 hover:text-blue-900 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 transition-all duration-300"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 ${isMenuOpen ? 'max-h-screen' : 'max-h-0 overflow-hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 shadow-inner">
          {Object.entries(dropdownData).map(([label, items]) => (
            <React.Fragment key={label}>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="block w-full px-3 py-2 text-gray-800 dark:text-gray-200 font-medium hover:bg-blue-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-300"
              >
                {label}
              </button>
              {items.map(item => (
                <Link
                  key={item.label}
                  href={item.path}
                  className="block w-full px-6 py-2 text-gray-800 dark:text-gray-200 font-medium hover:bg-blue-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </React.Fragment>
          ))}
          <Link href="/contact" className="block w-full px-3 py-2 text-gray-800 dark:text-gray-200 font-medium hover:bg-blue-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-300">
            Contact
          </Link>
          <Link href="/suppliers" className="block w-full px-3 py-2 text-gray-800 dark:text-gray-200 font-medium hover:bg-blue-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-300">
            Suppliers
          </Link>
        </div>
      </div>
    </nav>
  );
};

const DropdownMenu = ({ 
  label, 
  items, 
  isActive,
  onOpen,
  onClose
}: { 
  label: string; 
  items: { label: string; path: string; }[];
  isActive: boolean;
  onOpen: () => void;
  onClose: () => void;
}) => {
  return (
    <div 
      className="relative group"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        className="flex items-center text-gray-800 dark:text-gray-200 hover:text-blue-900 dark:hover:text-blue-400 font-medium relative group"
      >
        {label}
        <ChevronDown
          className={`ml-1 w-4 h-4 transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
        />
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
      </button>
      <div
        className={`absolute left-0 mt-2 w-64 bg-white dark:bg-gray-900 rounded-lg shadow-2xl py-3 transition-all duration-300 ease-in-out z-10 ${
          isActive ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
        }`}
      >
        {items.map(item => (
          <Link
            key={item.label}
            href={item.path}
            className="block px-6 py-3 text-base font-medium text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-900 dark:hover:text-blue-400 transition-all duration-300 hover:translate-x-2"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Navbar;