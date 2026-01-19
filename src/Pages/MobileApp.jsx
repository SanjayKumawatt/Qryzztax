import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Code, Layers, Zap, Shield, Repeat, ChevronRight, Cpu, Command, Box, Wifi } from 'lucide-react';

// Note: Image path check kar lena
import img from "../assets/services/img3.avif";

const MobileAppDevelopment = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src={img}
            alt="Mobile App Coding" 
            className="w-full h-full object-cover opacity-20" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Abstract Floating Circles */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-green-500/20 rounded-full blur-2xl"></div>

        <div className="relative z-10 text-center px-4">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  iOS & Android Solutions
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Mobile App <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Development</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Building high-performance native and cross-platform applications for the mobile-first world.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">Mobile Apps</span>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Visual Part: CSS Phone Mockup with Glow */}
            <div className="w-full lg:w-1/2 relative flex justify-center">
               {/* Background Glow */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[650px] bg-gradient-to-br from-blue-400/30 to-green-400/30 blur-3xl -z-10 rounded-full"></div>
               
               {/* Phone Body */}
               <div className="relative mx-auto border-gray-900 bg-gray-900 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl z-10">
                  <div className="h-[32px] w-[3px] bg-gray-900 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
                  <div className="h-[46px] w-[3px] bg-gray-900 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
                  <div className="h-[46px] w-[3px] bg-gray-900 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
                  <div className="h-[64px] w-[3px] bg-gray-900 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
                  <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white relative group">
                      <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="App Screen" />
                      {/* Overlay content inside phone */}
                      <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                         <p className="text-white font-bold text-xl">Next-Gen UI</p>
                         <p className="text-gray-300 text-sm">Seamless Experiences</p>
                      </div>
                  </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Mobile Engineering</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Engineering <br/>
                <span className="text-blue-600">Next-Gen Mobility.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 font-body text-lg leading-relaxed">
                <p>
                  At <strong>QRYZZTAX TECHNOLOGY</strong>, we understand that mobile apps are more than just smaller versions of websites. They require <strong>optimized performance, offline capabilities, and seamless hardware integration</strong> (Camera, GPS, Sensors).
                </p>
                <p>
                  Whether you need a robust Enterprise app to manage field operations or a consumer-facing app with millions of users, our engineering team chooses the right tech stack (Native vs. Hybrid) to ensure scalability and speed.
                </p>

                <div className="pt-4 grid gap-4">
                  <div className="flex items-center bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                    <div className="bg-green-100 p-2 rounded-full mr-3"><Zap className="text-green-600" size={20} /></div>
                    <span className="font-medium text-gray-800">60fps Performance UI Rendering</span>
                  </div>
                  <div className="flex items-center bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                    <div className="bg-blue-100 p-2 rounded-full mr-3"><Shield className="text-blue-600" size={20} /></div>
                    <span className="font-medium text-gray-800">End-to-End Encryption for User Data</span>
                  </div>
                  <div className="flex items-center bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                    <div className="bg-green-100 p-2 rounded-full mr-3"><Repeat className="text-green-600" size={20} /></div>
                    <span className="font-medium text-gray-800">Real-time Sync with Cloud Databases</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE MOBILE SERVICES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              App Development Capabilities
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                Covering the entire mobile spectrum from iOS to IoT.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: iOS */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="mb-6 bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                 <Command size={28} /> 
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">iOS App Development</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Native iOS applications built with <strong>Swift</strong> and <strong>SwiftUI</strong>. Strict adherence to Apple's Human Interface Guidelines for a premium experience.
              </p>
            </div>

            {/* Card 2: Android */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="mb-6 bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                 <Smartphone size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Android App Development</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Robust native Android apps using <strong>Kotlin</strong> and <strong>Jetpack Compose</strong>. Designed to work flawlessly across the fragmented Android ecosystem.
              </p>
            </div>

            {/* Card 3: Cross-Platform */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="mb-6 bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                 <Layers size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cross-Platform (Hybrid)</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Write once, deploy everywhere. We use <strong>React Native</strong> and <strong>Flutter</strong> to build apps that perform near-native on both platforms.
              </p>
            </div>

            {/* Card 4: Enterprise Mobility */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="mb-6 bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                 <Cpu size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Enterprise Mobility</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Secure, internal apps for employees to manage workflows, inventory, and CRM data on the go, integrated with your existing ERP systems.
              </p>
            </div>

             {/* Card 5: App Maintenance */}
             <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="mb-6 bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                 <Code size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Maintenance & Upgrades</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ongoing support to keep your app compatible with the latest OS versions (iOS 17+, Android 14+), fixing bugs, and optimizing performance.
              </p>
            </div>

             {/* Card 6: IoT & Wearables */}
             <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="mb-6 bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                 <Wifi size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">IoT & Wearables</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Connecting mobile apps to smart devices and wearables via Bluetooth (BLE) and WiFi for healthcare, smart home, and industrial tracking.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. TECH STACK ICONS */}
      <section className="py-24 bg-slate-50 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold text-gray-500 mb-12 uppercase tracking-widest">
                Technology Stack
            </h3>
            <div className="flex flex-wrap justify-center gap-12 md:gap-20">
                {/* Tech Items with Hover Effect */}
                {[
                    { name: "Swift", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg" },
                    { name: "Kotlin", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
                    { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                    { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
                    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" }
                ].map((tech, index) => (
                    <div key={index} className="flex flex-col items-center gap-3 group">
                        <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center p-4 group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-300">
                            <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300" />
                        </div>
                        <span className="font-bold text-gray-500 text-sm group-hover:text-blue-600 transition-colors">{tech.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-slate-900 text-white text-center relative overflow-hidden">
        {/* Abstract Lines */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-green-500/30">
             <Smartphone className="w-10 h-10 text-green-400" />
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Have an App Idea?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            Let's turn your concept into a downloadable reality on App Store and Play Store.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Discuss Your Project
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default MobileAppDevelopment;