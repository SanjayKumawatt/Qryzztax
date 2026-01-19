import React from 'react';
import { Link } from 'react-router-dom';
import { PenTool, Layers, Palette, LayoutTemplate, CheckCircle2, ChevronRight, Brush, Command } from 'lucide-react';

// Note: Ensure image path is correct
import img from "../assets/services/img.avif";

const LogoBranding = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop" 
            alt="Design Creative Workspace" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Abstract Floating Shapes */}
        <div className="absolute top-[-50%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-50%] right-[-10%] w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[100px]"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  Creative Services
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Logo & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Branding</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 font-light max-w-2xl mx-auto mb-8">
            Building memorable corporate identities that define your digital presence and build trust.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">Logo & Branding</span>
          </div>
        </div>
      </div>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Identity Design</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                More Than Just a <br/>
                <span className="text-blue-600">Visual Symbol.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  At <strong>QRYZZTAX TECHNOLOGY</strong>, we believe that branding is the foundation of user experience. A strong visual identity instills trust and sets the tone for your software products, mobile apps, and corporate communications.
                </p>
                <p>
                  Our design team combines artistic creativity with <strong>strategic thinking</strong>. We don't just draw symbols; we create scalable design systems that look perfect on everything—from a mobile app icon to a large billboard.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
               <div className="relative rounded-2xl p-2 bg-gradient-to-br from-blue-100 to-green-100 shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="bg-white p-2 rounded-xl overflow-hidden">
                     <img 
                        src={img} 
                        alt="Sketching Logos" 
                        className="rounded-lg w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                     />
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. OUR BRANDING SERVICES */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Bg Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Our Design Solutions
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                Comprehensive branding packages tailored to elevate your business identity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <PenTool size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Logo Design</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Custom, vector-based logos designed to reflect your core business values. We deliver multiple concepts and scalable formats (SVG, EPS, PNG).
              </p>
            </div>

            {/* Card 2 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Palette size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Brand Guidelines</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Complete style guides defining color palettes (Hex/CMYK), typography rules, and usage protocols to ensure brand consistency.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Layers size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Corporate Identity</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Professional stationery design including business cards, letterheads, email signatures, and presentation templates (PPT).
              </p>
            </div>

            {/* Card 4 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <LayoutTemplate size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">UI/UX Assets</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Designing user-interface elements, app icons, and digital assets that align perfectly with your software and mobile applications.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. DESIGN PROCESS */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Column: Timeline */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">
                Our Creative Process
              </h2>
              <p className="text-gray-600 text-lg mb-10">
                We follow a structured approach to ensure the final design meets your business objectives and technical requirements.
              </p>
              
              <div className="space-y-2">
                {[
                  { title: 'Discovery & Research', desc: 'Understanding your business niche, competitors, and target audience.', icon: Command },
                  { title: 'Concept Development', desc: 'Sketching initial ideas and creating digital drafts for review.', icon: Brush },
                  { title: 'Refinement & Iteration', desc: 'Polishing the selected concept based on your feedback.', icon: Layers },
                  { title: 'Final Delivery', desc: 'Providing source files (AI, PSD) and export formats for web & print.', icon: CheckCircle2 }
                ].map((step, index, arr) => (
                  <div key={index} className="flex group">
                    <div className="mr-6 flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shadow-sm group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 relative z-10">
                        <step.icon size={18} />
                      </div>
                      {index !== arr.length - 1 && <div className="h-full w-0.5 bg-gray-200 my-2 group-hover:bg-blue-200 transition-colors"></div>}
                    </div>
                    <div className="pb-10 pt-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{step.title}</h4>
                      <p className="text-gray-600 text-base leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: CTA Card */}
            <div className="w-full lg:w-1/2">
                <div className="bg-gray-900 rounded-3xl p-10 md:p-14 text-white flex flex-col justify-center relative overflow-hidden h-full shadow-2xl">
                    
                    {/* Background Gradients */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-green-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -mr-20 -mt-20"></div>
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -ml-20 -mb-20"></div>
                    
                    <div className="relative z-10">
                        <h3 className="text-3xl md:text-4xl font-bold mb-6">
                            Need a Brand Makeover?
                        </h3>
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            Whether you are a startup looking for a fresh identity or an enterprise needing a rebrand, QRYZZTAX is ready to help you stand out.
                        </p>
                        
                        <ul className="space-y-4 mb-10 text-gray-300">
                            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-400" size={24}/> <span className="font-medium">100% Vector Scalable Files</span></li>
                            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-400" size={24}/> <span className="font-medium">Full Copyright Ownership</span></li>
                            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-400" size={24}/> <span className="font-medium">Web & Print Ready Formats</span></li>
                        </ul>

                        <Link to="/contact">
                            <button className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
                            Get a Free Quote
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default LogoBranding;