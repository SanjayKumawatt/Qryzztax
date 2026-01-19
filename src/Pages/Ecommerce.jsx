import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, CreditCard, Server, Box, RefreshCw, ShieldCheck, ChevronRight, Zap, Globe, Smartphone, Package } from 'lucide-react';

// Note: Ensure image path is correct
import img from "../assets/services/img4.avif"; 

const EcommerceServices = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=2670&auto=format&fit=crop" 
            alt="E-Commerce Logistics" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Floating Cart Abstract */}
        <div className="absolute top-10 right-10 p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 animate-bounce-slow hidden md:block">
            <ShoppingCart className="text-green-400" size={32} />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  Digital Retail
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">E-Commerce</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Building scalable, secure, and high-performance digital storefronts that handle high-volume traffic with ease.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">E-Commerce</span>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">High Performance</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Scalability Meets <br/>
                <span className="text-blue-600">Transaction Security.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  At <strong>QRYZZTAX TECHNOLOGY</strong>, we treat e-commerce as a complex engineering challenge. It's not just about listing products; it's about managing high-concurrency traffic, ensuring <strong>PCI-DSS compliant</strong> payments, and syncing inventory across multiple channels in milliseconds.
                </p>
                <p>
                  Whether you need a custom <strong>Headless Solution</strong> (Next.js + Shopify/Magento API) or a robust multi-vendor marketplace, our architecture ensures zero downtime during peak sales events like Black Friday.
                </p>
              </div>
            </div>

            {/* Architecture Diagram */}
            <div className="w-full lg:w-1/2">
               <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                  {/* Decorative Header */}
                  <div className="flex items-center gap-2 mb-8 border-b border-gray-100 pb-4">
                      <Server size={20} className="text-gray-400" />
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Headless Architecture</span>
                  </div>

                  <div className="flex flex-col space-y-6 relative z-10 items-center">
                      
                      {/* Frontend Layer */}
                      <div className="w-full max-w-xs bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-xl text-white text-center shadow-lg transform hover:-translate-y-1 transition-transform">
                          <div className="flex justify-center mb-2"><Globe size={24} /></div>
                          <span className="font-bold">Storefront (Next.js)</span>
                          <p className="text-xs text-blue-100">Ultra-fast, SEO Optimized</p>
                      </div>

                      {/* API Connector */}
                      <div className="h-8 w-0.5 bg-gray-300 relative">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-200 px-2 py-1 rounded text-[10px] font-mono text-gray-500">GraphQL API</div>
                      </div>

                      {/* Backend Layer */}
                      <div className="w-full max-w-sm grid grid-cols-3 gap-3">
                          <div className="bg-white border border-green-200 p-3 rounded-xl text-center shadow-sm hover:border-green-500 transition-colors">
                              <ShieldCheck size={20} className="mx-auto text-green-500 mb-1" />
                              <span className="text-xs font-bold text-gray-700">Payments</span>
                          </div>
                          <div className="bg-white border border-gray-200 p-3 rounded-xl text-center shadow-sm hover:border-gray-400 transition-colors">
                              <Box size={20} className="mx-auto text-gray-600 mb-1" />
                              <span className="text-xs font-bold text-gray-700">CMS Core</span>
                          </div>
                          <div className="bg-white border border-orange-200 p-3 rounded-xl text-center shadow-sm hover:border-orange-500 transition-colors">
                              <RefreshCw size={20} className="mx-auto text-orange-500 mb-1" />
                              <span className="text-xs font-bold text-gray-700">ERP Sync</span>
                          </div>
                      </div>

                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Technical Capabilities
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                From monolithic platforms to microservices-based architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <ShoppingCart size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Store Development</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Building bespoke e-commerce platforms using the MERN stack (MongoDB, Express, React, Node) for complete control over features.
              </p>
            </div>

            {/* Service 2 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Server size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Headless Commerce</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Decoupling the frontend (Next.js) from the backend (Shopify Plus/BigCommerce) to achieve lightning-fast page loads.
              </p>
            </div>

            {/* Service 3 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <CreditCard size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Payment Gateway Integration</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Secure integration of global payment processors (Stripe, PayPal, Razorpay) ensuring PCI-DSS compliance and fraud protection.
              </p>
            </div>

            {/* Service 4 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Package size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CMS Customization</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Advanced theme development and plugin customization for WooCommerce, Magento, and Shopify to fit unique needs.
              </p>
            </div>

            {/* Service 5 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Box size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Inventory & ERP Sync</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Automating stock levels by connecting your online store with internal ERPs (SAP, Oracle, Zoho) to prevent overselling.
              </p>
            </div>

             {/* Service 6 */}
             <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Zap size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Multi-Vendor Marketplaces</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Developing complex platforms where multiple vendors can register, upload products, and manage orders independently.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. PLATFORMS STRIP */}
      <section className="py-20 bg-slate-50 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
            <h3 className="text-xl font-bold text-gray-500 mb-12 uppercase tracking-widest">
                Platforms We Engineer On
            </h3>
            <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
                {[
                    { name: "Shopify Plus", icon: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg" },
                    { name: "WooCommerce", icon: "https://upload.wikimedia.org/wikipedia/commons/2/2a/WooCommerce_logo.svg" },
                    { name: "Magento", icon: "https://upload.wikimedia.org/wikipedia/commons/6/64/Magento_Logo.svg" },
                    { name: "OpenCart", icon: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Opencart_logo.png" },
                    { name: "Headless (Custom)", icon: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg" }
                ].map((platform, index) => (
                    <div key={index} className="flex flex-col items-center gap-3 group">
                        <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center p-4 group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-300">
                            <img src={platform.icon} alt={platform.name} className="w-full h-full object-contain" />
                        </div>
                        <span className="font-bold text-sm text-gray-500 group-hover:text-blue-600 transition-colors">{platform.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-slate-900 text-white text-center relative overflow-hidden">
        {/* Abstract Glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-[100px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-green-500/30">
             <ShoppingCart className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Ready to Scale Your Sales?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            Build a store that doesn't just look good, but performs flawlessly under pressure.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Start Your Project
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default EcommerceServices;