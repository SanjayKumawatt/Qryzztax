import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Server, Globe, Zap, Shield, Database, ChevronRight, Binary, DollarSign, Layers } from 'lucide-react';

// Note: Ensure image path is correct
import img from "../assets/services/img5.avif"; 

const ProgrammaticAdvertising = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1558494949-ef526b0042a0?q=80&w=2668&auto=format&fit=crop" 
            alt="AdTech Servers" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Digital Noise / Binary Effect */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), repeating-linear-gradient(45deg, #000 25%, #222 25%, #222 75%, #000 75%, #000)', backgroundPosition: '0 0, 10px 10px', backgroundSize: '20px 20px' }}></div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  Automated Media Buying
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Programmatic <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Advertising</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Leveraging algorithmic automation and real-time data to engineer precise ad delivery systems.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">AdTech Solutions</span>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Algorithmic Trading</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Automating Media <br/>
                <span className="text-blue-600">Through Code.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Programmatic Advertising is the intersection of software engineering and media buying. At <strong>QRYZZTAX TECHNOLOGY</strong>, we don't just "run ads"; we build and configure the <strong>AdTech infrastructure</strong> that allows brands to purchase inventory via automated algorithms.
                </p>
                <p>
                  We specialize in setting up <strong>DSP (Demand Side Platforms)</strong>, integrating <strong>DMP (Data Management Platforms)</strong>, and developing custom scripts for <strong>Real-Time Bidding (RTB)</strong>. Our focus is on the technical backend that ensures your ads are served to the right user, at the right time, with millisecond latency.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
               {/* Tech Card Visual */}
               <div className="bg-gray-900 p-8 rounded-3xl shadow-2xl relative overflow-hidden border border-gray-800">
                  {/* Glowing Orbs */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-green-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500 rounded-full blur-3xl opacity-20 -ml-10 -mb-10"></div>
                  
                  <div className="grid grid-cols-2 gap-6 relative z-10 text-white">
                      <div className="border border-gray-700 p-5 rounded-2xl bg-gray-800/50 backdrop-blur-sm hover:border-green-500 transition-colors group">
                          <Binary className="text-green-400 mb-3 group-hover:scale-110 transition-transform" size={28} />
                          <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Algorithm</div>
                          <div className="text-xl font-bold mt-1">RTB Engine</div>
                      </div>
                      <div className="border border-gray-700 p-5 rounded-2xl bg-gray-800/50 backdrop-blur-sm hover:border-blue-500 transition-colors group">
                          <Globe className="text-blue-400 mb-3 group-hover:scale-110 transition-transform" size={28} />
                          <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Global Reach</div>
                          <div className="text-xl font-bold mt-1">DSP Integration</div>
                      </div>
                      <div className="col-span-2 border border-gray-700 p-5 rounded-2xl bg-gray-800/50 backdrop-blur-sm flex items-center justify-between hover:border-yellow-500 transition-colors">
                          <div>
                              <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Latency</div>
                              <div className="text-2xl font-bold text-green-400 mt-1 font-mono">~100ms</div>
                          </div>
                          <Zap className="text-yellow-400 fill-yellow-400 animate-pulse" size={32} />
                      </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. ADTECH SERVICES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              AdTech Engineering Services
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                We handle the technical setup, API integrations, and data security for your programmatic ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Cpu size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">DSP & SSP Configuration</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Technical setup of Demand Side Platforms (Google DV360, The Trade Desk) and connecting them to Supply Side Platforms for inventory access.
              </p>
            </div>

            {/* Service 2 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Database size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">DMP Integration</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Implementing Data Management Platforms to collect, organize, and activate first-party and third-party audience data securely.
              </p>
            </div>

            {/* Service 3 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <DollarSign size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Real-Time Bidding (RTB)</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Developing custom bidding logic and scripts to optimize ad spend efficiency, ensuring you bid on the right impression at the right price.
              </p>
            </div>

            {/* Service 4 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Shield size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ad Fraud Protection</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Implementing cybersecurity protocols and verification tools (like IAS/DoubleVerify API) to filter out bot traffic and ensure brand safety.
              </p>
            </div>

            {/* Service 5 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Server size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">API Development</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Building custom APIs to connect your CRM or internal databases with ad platforms for dynamic creative optimization (DCO).
              </p>
            </div>

             {/* Service 6 */}
             <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Layers size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cross-Device Tracking</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Engineering deterministic and probabilistic matching models to track user journeys across mobile, desktop, and CTV.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. PROCESS FLOW */}
      <section className="py-24 bg-slate-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-center text-gray-500 mb-16 uppercase tracking-widest">
                The Programmatic Workflow
            </h3>
            
            {/* Desktop View: Steps */}
            <div className="hidden md:flex justify-between items-start max-w-6xl mx-auto text-center relative">
                {/* Connecting Line */}
                <div className="absolute top-8 left-0 w-full h-1 bg-gray-200 -z-10 rounded-full"></div>
                
                {[
                    { num: 1, title: "User Visits", icon: Globe, color: "bg-blue-600" },
                    { num: 2, title: "SSP Request", icon: Server, color: "bg-blue-500" },
                    { num: 3, title: "Ad Exchange", icon: Binary, color: "bg-green-500" },
                    { num: 4, title: "DSP Bid", icon: DollarSign, color: "bg-green-600" },
                    { num: 5, title: "Ad Served", icon: Zap, color: "bg-green-700" }
                ].map((step, index) => (
                    <div key={index} className="flex flex-col items-center group cursor-pointer">
                        <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300 z-10 border-4 border-slate-50`}>
                            <step.icon size={28} />
                        </div>
                        <div className="mt-6 bg-white px-4 py-3 rounded-xl shadow-sm border border-gray-100 group-hover:shadow-md transition-all">
                            <span className="text-xs font-bold text-gray-400 block mb-1">STEP 0{step.num}</span>
                            <h4 className="font-bold text-gray-800">{step.title}</h4>
                        </div>
                    </div>
                ))}
            </div>

            {/* Mobile View: Vertical List */}
            <div className="md:hidden space-y-4">
                {[
                    { num: 1, title: "User Visits Site", color: "bg-blue-600" },
                    { num: 2, title: "SSP Sends Ad Request", color: "bg-blue-500" },
                    { num: 3, title: "Ad Exchange Auction", color: "bg-green-500" },
                    { num: 4, title: "DSP Bids Algorithmically", color: "bg-green-600" },
                    { num: 5, title: "Winning Ad is Served", color: "bg-green-700" }
                ].map((step, index) => (
                    <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <div className={`w-10 h-10 ${step.color} rounded-full flex items-center justify-center text-white font-bold shrink-0`}>{step.num}</div>
                        <span className="font-bold text-gray-700">{step.title}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-slate-900 text-white text-center relative overflow-hidden">
        {/* Abstract Lines */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Automate Your Ad Infrastructure
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            Partner with <span className="font-bold text-white">QRYZZTAX TECHNOLOGY</span> to implement secure, data-driven programmatic solutions.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Setup Your DSP
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default ProgrammaticAdvertising;