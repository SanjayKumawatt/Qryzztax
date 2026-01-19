import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ChevronRight, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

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
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t-4 border-green-500 font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Column 1: Company Logo & Info */}
          <div className="flex flex-col items-start">

            {/* SVG Logo (Header se match karta hua) */}
            <Link to="/" className="flex gap-3 items-center mb-6 group">
              <div className="h-10 w-10 relative flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 5 L90 28 V72 L50 95 L10 72 V28 L50 5Z" className="stroke-blue-500" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M50 30 C38.9543 30 30 38.9543 30 50 C30 61.0457 38.9543 70 50 70 C61.0457 70 70 61.0457 70 50 C70 38.9543 61.0457 30 50 30 Z" className="stroke-green-500" strokeWidth="6" />
                  <circle cx="50" cy="50" r="4" className="fill-blue-500" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-blue-500 leading-none tracking-tight">
                  QRYZZTAX
                </span>
                <span className="text-[10px] font-bold text-green-500 tracking-[0.2em] uppercase mt-1">
                  Technology Pvt. Ltd.
                </span>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering businesses with next-generation technology solutions. From custom software to digital dominance, we build the future.
            </p>


          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-6 tracking-wide uppercase text-white border-b-2 border-green-500 inline-block pb-1">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {servicesList.map((service, index) => (
                <li key={index}>
                  <Link
                    to={`/services/${service.toLowerCase().replace(/ /g, '-')}`}
                    className="flex items-start hover:text-green-400 transition-colors duration-200 group"
                  >
                    <ChevronRight
                      size={14}
                      className="mr-2 mt-1 text-green-500 group-hover:translate-x-1 transition-transform flex-shrink-0"
                    />
                    <span>{service}</span>
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 tracking-wide uppercase text-white border-b-2 border-blue-600 inline-block pb-1">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Contact Us', path: '/contact' }
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center hover:text-blue-400 transition-colors duration-200 group"
                  >
                    <ChevronRight size={14} className="mr-2 text-blue-500 group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Address & Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 tracking-wide uppercase text-white border-b-2 border-green-500 inline-block pb-1">
              Get in Touch
            </h3>
            <ul className="space-y-6 text-sm text-gray-400">

              {/* Address */}
              <li className="flex items-start group">
                <MapPin className="mt-1 mr-3 text-green-500 flex-shrink-0 group-hover:text-green-400 transition-colors" size={20} />
                <span className="leading-relaxed group-hover:text-gray-300 transition-colors">
                  Shop No 126 Lk-k Lpc,<br />
                  Rohini, Prashant Vihar,<br />
                  North West Delhi, Delhi,<br />
                  India, 110085
                </span>
              </li>

              {/* Email */}
              <li className="flex items-center group">
                <Mail className="mr-3 text-green-500 flex-shrink-0 group-hover:text-green-400 transition-colors" size={20} />
                <a href="mailto:support@qryzztax.in" className="hover:text-white transition-colors break-all font-medium">
                  support@qryzztax.in
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-4 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
          <p className="text-center md:text-left mb-4 md:mb-0">
            © {currentYear} <strong className="text-white hover:text-green-400 transition-colors">QRYZZTAX TECHNOLOGY PVT. LTD.</strong> All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;