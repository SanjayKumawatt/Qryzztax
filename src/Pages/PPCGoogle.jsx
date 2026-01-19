import React from 'react';
import { Link } from 'react-router-dom';
import { MousePointerClick, TrendingUp, Code, Settings, PieChart, Target, ChevronRight, Hash, DollarSign, Zap } from 'lucide-react';

// Note: Ensure image path is correct or use the Unsplash link
import img from "../assets/services/img5.avif"; 

const PPCGoogleAdwords = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
            alt="PPC Analytics" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 p-4 bg-white/5 backdrop-blur-md rounded-lg border border-white/10 hidden md:block animate-bounce-slow">
            <div className="text-xs text-gray-300">ROAS</div>
            <div className="text-xl font-bold text-green-400">450%</div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  Paid Acquisition
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            PPC <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Engineering</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Algorithmic campaign management powered by Google Ads API and automated scripts to maximize ROI.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">Google Ads (PPC)</span>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Algorithmic Bidding</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Beyond Basic <br/>
                <span className="text-blue-600">Keyword Bidding.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Running profitable Google Ads campaigns requires more than just selecting keywords. At <strong>QRYZZTAX TECHNOLOGY</strong>, we approach PPC as a data science problem. We utilize **automated bidding strategies** and **custom JavaScript scripts** to manage bids 24/7 based on real-time performance data.
                </p>
                
                <p>
                  We focus on the technical foundation: configuring **Server-Side Tagging (GTM)** for accurate data collection, integrating CRM data via APIs to track offline conversions, and structuring accounts for maximum Quality Score efficiency.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
               {/* Code Terminal Visual */}
               <div className="bg-[#1e1e1e] p-6 rounded-xl shadow-2xl border border-gray-800 font-mono text-sm relative overflow-hidden group hover:border-blue-500/50 transition-colors">
                  {/* Terminal Header */}
                  <div className="flex items-center gap-2 mb-4 border-b border-gray-700 pb-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="ml-2 text-xs text-gray-500">bid_optimizer.js</span>
                  </div>

                  {/* Code Content */}
                  <div className="text-gray-300">
                      <div className="mb-2 text-gray-500">// Automating Bid Adjustments based on ROAS</div>
                      <div>
                          <span className="text-purple-400">async function</span> <span className="text-yellow-300">optimizeBids</span>(<span className="text-orange-300">campaignId</span>) &#123;
                      </div>
                      <div className="pl-4">
                          <span className="text-blue-400">const</span> cpa = <span className="text-blue-400">await</span> <span className="text-yellow-300">getCPA</span>(campaignId);
                      </div>
                      <div className="pl-4">
                          <span className="text-blue-400">const</span> target = 45.00; <span className="text-gray-500">// Target CPA</span>
                      </div>
                      <br/>
                      <div className="pl-4">
                          <span className="text-purple-400">if</span> (cpa &gt; target) &#123;
                      </div>
                      <div className="pl-8">
                          <span className="text-gray-500">// Reduce spend on underperforming ads</span>
                      </div>
                      <div className="pl-8 text-red-400">
                          reduceBid(0.15); 
                      </div>
                      <div className="pl-4">
                          &#125; <span className="text-purple-400">else</span> &#123;
                      </div>
                      <div className="pl-8">
                          <span className="text-gray-500">// Scale winning ads aggressively</span>
                      </div>
                      <div className="pl-8 text-green-400">
                          increaseBid(0.10); 
                      </div>
                      <div className="pl-4">&#125;</div>
                      <div>&#125;</div>
                  </div>
                  
                  {/* Execution Status */}
                  <div className="mt-4 pt-4 border-t border-gray-700 flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-400">Script Running... Optimized 1,420 keywords</span>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Bg Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Technical PPC Solutions
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                We manage the technical infrastructure that drives your paid acquisition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Code size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Automated Scripts</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Implementation of Google Ads Scripts to automate tedious tasks like search term mining, broken link checking, and budget pacing.
              </p>
            </div>

            {/* Service 2 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Target size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Conversion Tracking</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Setup of Google Tag Manager (GTM) with complex triggers to track form submissions, button clicks, and AJAX events accurately.
              </p>
            </div>

            {/* Service 3 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Hash size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Feed Management</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Optimizing XML/JSON product feeds for Google Shopping (Merchant Center), ensuring data attributes are clean and error-free.
              </p>
            </div>

            {/* Service 4 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Settings size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">API Integrations</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Connecting Google Ads directly to your CRM (Salesforce/HubSpot) to feed back "Offline Conversions" for better machine learning.
              </p>
            </div>

            {/* Service 5 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <PieChart size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Looker Dashboards</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Creating live, interactive data visualizations that combine data from Google Ads, Analytics, and your internal databases.
              </p>
            </div>

             {/* Service 6 */}
             <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <MousePointerClick size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Technical CRO</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Optimizing landing page load speeds and structure (Core Web Vitals) to improve Quality Scores and lower CPCs.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. METRICS STRIP */}
      <section className="py-20 border-b border-gray-100 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold text-gray-500 mb-12 uppercase tracking-widest">
                Our Optimization Philosophy
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <div className="text-4xl font-extrabold text-blue-600 mb-3">API</div>
                    <div className="text-lg font-bold text-gray-800 uppercase tracking-wide">First Approach</div>
                    <p className="text-sm text-gray-500 mt-2">Connecting data points for smarter bidding strategies.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <div className="text-4xl font-extrabold text-green-500 mb-3">100%</div>
                    <div className="text-lg font-bold text-gray-800 uppercase tracking-wide">Data Ownership</div>
                    <p className="text-sm text-gray-500 mt-2">You own the ad account and all historical data.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <div className="text-4xl font-extrabold text-blue-600 mb-3">A/B</div>
                    <div className="text-lg font-bold text-gray-800 uppercase tracking-wide">Scientific Testing</div>
                    <p className="text-sm text-gray-500 mt-2">Continuous iteration of ads and landing pages.</p>
                </div>
            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-gray-900 text-white relative overflow-hidden text-center">
        {/* Abstract Glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-[100px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-green-500/30">
             <DollarSign className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Optimize Your Ad Spend
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            Stop wasting budget on guesswork. Let us engineer a campaign structure that delivers measurable ROI.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Get a Technical Audit
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default PPCGoogleAdwords;