import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Smartphone, Layout, MousePointer2, Code2, ChevronRight, CheckCircle2, PenTool, Layers } from 'lucide-react';

// Note: Ensure image path is correct
import img from "../assets/services/img2.avif";

const WebsiteDesign = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src={img}
            alt="UI UX Design" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Abstract Shapes */}
        <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-50%] left-[-10%] w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[100px]"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  UI/UX Engineering
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Design</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Crafting intuitive, responsive, and user-centric digital experiences that convert visitors into customers.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">Website Design</span>
          </div>
        </div>
      </div>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2 relative">
               {/* Decorative Image Container */}
               <div className="relative rounded-2xl p-2 bg-gradient-to-br from-blue-100 to-green-100 shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="bg-white p-2 rounded-xl overflow-hidden">
                     <img 
                        src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2670&auto=format&fit=crop" 
                        alt="Wireframing Process" 
                        className="rounded-lg w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                     />
                  </div>
               </div>
               {/* Floating Badge */}
               <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow border border-gray-100">
                  <div className="bg-green-100 p-2 rounded-full">
                    <CheckCircle2 className="text-green-600" size={24} />
                  </div>
                  <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">Pixel Perfect</p>
                      <p className="font-bold text-gray-900">100% Responsive</p>
                  </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">User Centric Approach</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Designing for <br/>
                <span className="text-blue-600">Impact & Usability.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  At <strong>QRYZZTAX TECHNOLOGY</strong>, website design goes beyond aesthetics. We focus on <strong>User Experience (UX)</strong> and <strong>User Interface (UI)</strong> engineering. Our goal is to create interfaces that are not only visually stunning but also highly functional and intuitive for your end-users.
                </p>
                <p>
                  We design with development in mind. Our mockups and prototypes are structured to ensure seamless transition into code (React, Vue, or HTML5), ensuring pixel-perfect implementation and responsive behavior across all devices.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. OUR DESIGN SERVICES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Bg Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              UI/UX Capabilities
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                From initial sketches to high-fidelity interactive prototypes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Monitor size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Responsive Web Design</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We design fluid layouts that adapt perfectly to any screen size—desktop, tablet, or 4K monitors—ensuring a consistent experience.
              </p>
            </div>

            {/* Service 2 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Smartphone size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mobile-First UI</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Prioritizing mobile users with touch-friendly navigation, optimized load layouts, and accessible interfaces for iOS and Android.
              </p>
            </div>

            {/* Service 3 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Layout size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Wireframing & Prototyping</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Creating low-fidelity wireframes to define structure and high-fidelity interactive prototypes (Figma/Adobe XD) for user testing.
              </p>
            </div>

            {/* Service 4 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <MousePointer2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Landing Page Design</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                High-conversion landing pages focused on clear Call-to-Actions (CTAs), readability, and guiding the user journey effectively.
              </p>
            </div>

            {/* Service 5 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Code2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Design Systems</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Building comprehensive component libraries (buttons, inputs, typography) to ensure consistency across large-scale applications.
              </p>
            </div>

             {/* Service 6 */}
             <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Layers size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dashboard Interfaces</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Specialized in designing complex admin panels and SaaS dashboards that present data clearly and are easy to navigate.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. TOOLS & TECHNOLOGIES */}
      <section className="py-24 border-b border-gray-100 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-12 uppercase tracking-wide">Tools We Use</h3>
            <div className="flex flex-wrap justify-center gap-10 md:gap-20">
                {/* Tools - Standard SVG Icons */}
                {[
                  { name: 'Figma', img: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
                  { name: 'Adobe XD', img: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Adobe_XD_CC_icon.svg' },
                  { name: 'Illustrator', img: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg' },
                  
                ].map((tool, index) => (
                  <div key={index} className="flex flex-col items-center gap-3 group">
                    <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center p-4 group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-300">
                        <img src={tool.img} alt={tool.name} className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300" />
                    </div>
                    <span className="font-bold text-gray-500 text-sm group-hover:text-blue-600 transition-colors">{tool.name}</span>
                  </div>
                ))}
            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-gray-900 text-white relative overflow-hidden text-center">
        {/* Abstract Shapes */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 opacity-10 rounded-full blur-3xl transform translate-x-1/3 translate-y-1/3"></div>

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Let's Design Your Vision
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            Get a high-fidelity prototype that brings your ideas to life before a single line of code is written.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Start Your Design Project
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default WebsiteDesign;