import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Code2, Rocket, Cpu } from 'lucide-react';

const HeroSection = () => {
  return (
    // --- Main Background with Deep Blue-Green Gradient ---
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-700 to-green-600 overflow-hidden font-sans">
      
      {/* --- Abstract Background Pattern Overlay --- */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between py-16 md:py-24 lg:py-32 gap-12">
          
          {/* --- LEFT COLUMN: Text Content --- */}
          <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
            
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mx-auto md:mx-0 backdrop-blur-sm">
                <Rocket size={16} className="text-green-300" />
                <span className="text-sm font-semibold text-blue-50 tracking-wide">
                  Welcome to QRYZZTAX Technology
                </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Innovating Your <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-200">
                Digital Future.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-blue-100 max-w-xl mx-auto md:mx-0 leading-relaxed font-light">
              We are a next-gen technology startup delivering cutting-edge software, branding, and digital strategies to scale your business globally.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
              {/* Primary Button */}
              <Link
                to="/contact"
                className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white text-blue-700 hover:bg-green-50 font-bold rounded-lg shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                Start a Project
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Secondary Button */}
              <Link
                to="/services"
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 border-2 border-white/30 text-white font-bold rounded-lg hover:bg-white/10 hover:border-white transition-all duration-300"
              >
                Our Services
              </Link>
            </div>

             {/* Trust Indicators */}
             <div className="pt-8 flex items-center justify-center md:justify-start gap-8 text-blue-200 text-sm font-medium">
                <div className="flex items-center gap-2">
                    <Code2 size={18} className="text-green-300" />
                    <span>Custom Dev</span>
                </div>
                <div className="flex items-center gap-2">
                    <Layers size={18} className="text-green-300" />
                    <span>Scalable Arch</span>
                </div>
                <div className="flex items-center gap-2">
                    <Cpu size={18} className="text-green-300" />
                    <span>AI Solutions</span>
                </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: QRYZZTAX Custom Illustration --- */}
          <div className="w-full md:w-1/2 flex justify-center relative">
            
            {/* Background Glow Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-500 rounded-full mix-blend-overlay filter blur-[64px] opacity-40 animate-pulse"></div>
            
            {/* Custom SVG Illustration aligning with Logo Shape (Hexagon) */}
            <svg className="w-full max-w-lg h-auto drop-shadow-2xl" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Central Hexagon Group */}
                <g className="animate-[spin_10s_linear_infinite]" style={{transformBox: 'fill-box', transformOrigin: 'center'}}>
                  <circle cx="250" cy="250" r="180" stroke="white" strokeOpacity="0.1" strokeWidth="2" strokeDasharray="10 10" />
                  <circle cx="250" cy="250" r="140" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
                </g>

                {/* Floating Hexagon (Main Brand Element) */}
                <path d="M250 100 L380 175 V325 L250 400 L120 325 V175 L250 100 Z" 
                      fill="url(#grad1)" stroke="white" strokeWidth="2" fillOpacity="0.2" className="drop-shadow-lg"/>
                
                {/* Inner Connecting Lines */}
                <path d="M250 100 V400 M120 175 L380 325 M380 175 L120 325" stroke="url(#grad2)" strokeWidth="2" strokeOpacity="0.6" />

                {/* Tech Nodes (Dots) */}
                <circle cx="250" cy="100" r="8" fill="#4ade80" className="animate-ping" />
                <circle cx="380" cy="175" r="6" fill="#60a5fa" />
                <circle cx="380" cy="325" r="6" fill="#4ade80" />
                <circle cx="250" cy="400" r="6" fill="#60a5fa" />
                <circle cx="120" cy="325" r="6" fill="#4ade80" />
                <circle cx="120" cy="175" r="6" fill="#60a5fa" />
                
                {/* Center Core */}
                <circle cx="250" cy="250" r="20" fill="white" className="shadow-white shadow-lg" />
                <circle cx="250" cy="250" r="10" fill="#3b82f6" />

                <defs>
                  <linearGradient id="grad1" x1="120" y1="100" x2="380" y2="400" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#22c55e" stopOpacity="0.5"/>
                    <stop offset="1" stopColor="#3b82f6" stopOpacity="0.5"/>
                  </linearGradient>
                  <linearGradient id="grad2" x1="250" y1="100" x2="250" y2="400" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#86efac"/>
                    <stop offset="1" stopColor="#93c5fd"/>
                  </linearGradient>
                </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;