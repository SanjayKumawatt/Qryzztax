import React from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Compass, Target, Database, PieChart, Activity, ChevronRight, BarChart4, TrendingUp, Search } from 'lucide-react';

// Note: Image path check kar lena
import img from "../assets/services/img5.avif";

const DigitalStrategyAnalytics = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src={img}
            alt="Data Analytics" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Animated Graph Lines (Abstract) */}
        <div className="absolute bottom-0 left-0 w-full h-32 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, transparent 50%, #4ade80 50%)', backgroundSize: '40px 100%', clipPath: 'polygon(0 100%, 10% 80%, 20% 90%, 30% 60%, 40% 80%, 50% 40%, 60% 70%, 70% 30%, 80% 50%, 90% 20%, 100% 0, 100% 100%)' }}></div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  Business Intelligence
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Digital Strategy & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Analytics</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Transforming raw data into actionable technical roadmaps and business intelligence.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">Strategy & Analytics</span>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Data-Driven Growth</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Stop Guessing. <br/>
                <span className="text-blue-600">Start Knowing.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  In the digital age, guessing is not a strategy. At <strong>QRYZZTAX TECHNOLOGY</strong>, we bridge the gap between business goals and technical execution. We don't just implement software; we define the <strong>Digital Transformation Roadmap</strong> that ensures your technology investment yields maximum ROI.
                </p>
                <p>
                  Our analytics services go beyond basic reporting. We implement comprehensive <strong>Business Intelligence (BI)</strong> architectures, setting up data warehouses, tracking custom KPIs, and visualizing user behavior to optimize your digital assets continuously.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
               <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:-translate-y-1 transition-transform group">
                      <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <TrendingUp size={24} />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Predictive Analysis</h4>
                      <p className="text-sm text-gray-500">Forecasting trends using historical data models.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:-translate-y-1 transition-transform group">
                      <div className="bg-green-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                          <Database size={24} />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Data Warehousing</h4>
                      <p className="text-sm text-gray-500">Centralizing fragmented data sources.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:-translate-y-1 transition-transform group">
                      <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <Target size={24} />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">KPI Definition</h4>
                      <p className="text-sm text-gray-500">Setting measurable technical benchmarks.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:-translate-y-1 transition-transform group">
                      <div className="bg-green-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                          <PieChart size={24} />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Visual Reporting</h4>
                      <p className="text-sm text-gray-500">Custom dashboards for stakeholders.</p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Strategic Solutions
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                Aligning your technology stack with your long-term business objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Compass size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Technology Roadmapping</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Auditing your current IT infrastructure and designing a phased plan to adopt new technologies (Cloud, AI, Automation) that drive efficiency.
              </p>
            </div>

            {/* Service 2 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <BarChart4 size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">BI & Custom Dashboards</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Developing custom dashboards (using PowerBI, Tableau, or custom React builds) to visualize sales, traffic, and operational metrics in real-time.
              </p>
            </div>

            {/* Service 3 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Activity size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">User Behavior Analytics</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Implementing tools to track user journeys, heatmaps, and session recordings, helping us optimize UI/UX for better conversion rates.
              </p>
            </div>

            {/* Service 4 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Target size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Conversion Engineering (CRO)</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                A technical approach to improving conversions. We run A/B tests on landing pages and checkout flows to scientifically prove what works best.
              </p>
            </div>

            {/* Service 5 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Database size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Data Integration</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Connecting disparate systems (CRM, ERP, Marketing Tools) via APIs to ensure data flows seamlessly across your organization.
              </p>
            </div>

            {/* Service 6 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <LineChart size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Performance Audits</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Deep-dive technical audits of your digital assets to identify bottlenecks in speed, security, and SEO structure.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. ANALYTICS TOOLS */}
      <section className="py-20 bg-slate-50 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
            <h3 className="text-xl font-bold text-gray-500 mb-12 uppercase tracking-widest">
                Analytics Stack We Deploy
            </h3>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
               {[
                 { name: "Google Analytics 4", icon: "https://upload.wikimedia.org/wikipedia/commons/7/77/Google_Analytics_logo.svg" },
                 { name: "PowerBI", icon: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg" },
                 { name: "Tableau", icon: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Tableau_Logo.png" },
                 { name: "Mixpanel", icon: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Mixpanel_logo.svg" },
                 { name: "Hotjar", icon: "https://upload.wikimedia.org/wikipedia/commons/b/b3/Hotjar_logo.svg" }
               ].map((tool, index) => (
                 <div key={index} className="flex flex-col items-center gap-3 group">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center p-3 group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-300">
                        <img src={tool.icon} alt={tool.name} className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100" />
                    </div>
                    <span className="font-bold text-xs text-gray-500 group-hover:text-blue-600 transition-colors">{tool.name}</span>
                 </div>
               ))}
            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-gray-900 text-white relative overflow-hidden text-center">
        {/* Abstract Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-500 rounded-full opacity-10 blur-[80px]"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-10 blur-[80px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-blue-500/30">
             <BarChart4 className="w-10 h-10 text-blue-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Turn Data Into Revenue
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            Stop relying on guesswork. Let our engineers build the analytics infrastructure you need to scale with confidence.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Start Your Audit
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default DigitalStrategyAnalytics;