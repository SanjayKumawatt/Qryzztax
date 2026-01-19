import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

// Maine image import hata diya hai kyunki hum SVG use kar rahe hain
// import logo from "../assets/logo.png";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Saari services ki list yahan hai
  const servicesList = [
    "Logo & Branding",
    "Website Design",
    "Web Development",
    "Mobile App Development",
    "CRM Application Software",
    "Digital Strategy & Analytics",
    "Programmatic Advertising",
    "PPC Services (Google Adwords)",
    "Online Reputation Management",
    "ECommerce Services"
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          {/* --- LOGO SECTION --- */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link to="/" className="flex gap-3 items-center group">
              
              {/* --- CUSTOM SVG LOGO FOR QRYZZTAX --- */}
              <div className="h-12 w-12 relative flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Hexagon Shape */}
                  <path d="M50 5 L90 28 V72 L50 95 L10 72 V28 L50 5Z" className="stroke-blue-600" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Letter Q styling */}
                  <path d="M50 30 C38.9543 30 30 38.9543 30 50 C30 61.0457 38.9543 70 50 70 C61.0457 70 70 61.0457 70 50 C70 38.9543 61.0457 30 50 30 Z" className="stroke-green-500" strokeWidth="6"/>
                  <path d="M62 62 L74 74" className="stroke-green-500" strokeWidth="8" strokeLinecap="round"/>
                  {/* Tech Dots */}
                  <circle cx="50" cy="50" r="4" className="fill-blue-600" />
                </svg>
              </div>

              <div className="flex flex-col justify-center">
                <span className="text-xl md:text-2xl font-extrabold text-blue-700 leading-none tracking-tight">
                  QRYZZTAX
                </span>
                <span className="text-[10px] md:text-xs font-bold text-green-600 tracking-[0.2em] uppercase mt-1">
                  Technology Pvt. Ltd.
                </span>
              </div>
            </Link>
          </div>

          {/* --- DESKTOP NAVIGATION --- */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-gray-700 hover:text-green-500 font-medium transition-colors">
              HOME
            </Link>

            <Link to="/about" className="text-gray-700 hover:text-green-500 font-medium transition-colors">
              ABOUT US
            </Link>

            {/* Services Dropdown (Group Hover se chalega) */}
            <div className="relative group h-20 flex items-center">
              <button className="flex items-center gap-1 text-gray-700 group-hover:text-green-500 font-medium focus:outline-none transition-colors">
                SERVICES
                <ChevronDown size={16} className="mt-0.5" />
              </button>

              {/* Dropdown Menu */}
              <div className="absolute top-20 left-0 w-64 bg-white shadow-xl border-t-4 border-green-500 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <ul className="py-2">
                  {servicesList.map((service, index) => (
                    <li key={index}>
                      <Link
                        to={`/services/${service.toLowerCase().replace(/ /g, '-')}`}
                        className="block px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 border-b border-gray-100 last:border-0 transition-colors"
                      >
                        {service}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link to="/contact" className="text-gray-700 hover:text-green-500 font-medium transition-colors">
              CONTACT US
            </Link>
          </nav>

          {/* --- MOBILE MENU BUTTON --- */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-green-500 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU OVERLAY --- */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg h-screen overflow-y-auto pb-20">
          <div className="flex flex-col px-4 pt-2 pb-4 space-y-1">
            <Link
              to="/"
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-green-500 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              HOME
            </Link>
            <Link
              to="/about"
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-green-500 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              ABOUT US
            </Link>

            {/* Mobile Services Section */}
            <div className="px-3 py-2">
              <span className="block text-base font-medium text-green-600 mb-2 border-b border-gray-200 pb-1">
                SERVICES
              </span>
              <ul className="pl-4 space-y-2 border-l-2 border-green-100">
                {servicesList.map((service, index) => (
                  <li key={index}>
                    <Link
                      to={`/services/${service.toLowerCase().replace(/ /g, '-')}`}
                      className="block text-sm text-gray-600 hover:text-green-500"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact"
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-green-500 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              CONTACT US
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;