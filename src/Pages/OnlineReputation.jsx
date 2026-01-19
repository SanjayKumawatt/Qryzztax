import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Search, MessageSquare, TrendingUp, Eye, Lock, ChevronRight, Activity, Globe, Bell } from 'lucide-react';

// Note: Ensure image path is correct
// import img from "../assets/services/img7.avif"; 

const OnlineReputationManagement = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" 
            alt="Reputation Shield" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Radar Scanning Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-green-500/20 rounded-full animate-ping-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-blue-500/20 rounded-full"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  Digital Defense
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Reputation <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Engineering</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Algorithmic control of your digital footprint through technical SEO and AI monitoring.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">ORM</span>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Brand Integrity</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Protecting Your <br/>
                <span className="text-blue-600">Digital Assets.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  In the digital ecosystem, a single negative search result can impact revenue. At <strong>QRYZZTAX TECHNOLOGY</strong>, we treat Reputation Management as a <strong>data engineering challenge</strong>. We don't just "monitor" conversations; we architect the Search Engine Results Pages (SERPs) to reflect your true brand value.
                </p>
                <p>
                  We utilize <strong>Automated Sentiment Analysis</strong> algorithms to detect potential crises before they escalate. By leveraging high-authority technical assets and schema optimizations, we suppress negative links and amplify positive digital properties programmatically.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
               {/* Dashboard Visual */}
               <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                      <div className="flex items-center gap-3">
                          <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Activity size={24} /></div>
                          <div>
                              <h4 className="font-bold text-gray-900">Brand Sentiment Pulse</h4>
                              <p className="text-xs text-green-500 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Live Monitoring</p>
                          </div>
                      </div>
                  </div>
                  
                  {/* Fake Stats */}
                  <div className="space-y-6">
                      <div>
                          <div className="flex justify-between text-sm mb-2 font-medium">
                              <span className="text-gray-600">Positive Citations</span>
                              <span className="text-green-600">88%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                              <div className="bg-green-500 h-full rounded-full" style={{ width: '88%' }}></div>
                          </div>
                      </div>
                      <div>
                          <div className="flex justify-between text-sm mb-2 font-medium">
                              <span className="text-gray-600">Neutral Mentions</span>
                              <span className="text-blue-600">10%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                              <div className="bg-blue-400 h-full rounded-full" style={{ width: '10%' }}></div>
                          </div>
                      </div>
                      <div>
                          <div className="flex justify-between text-sm mb-2 font-medium">
                              <span className="text-gray-600">Negative Flags (Suppressed)</span>
                              <span className="text-red-500">2%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                              <div className="bg-red-400 h-full rounded-full" style={{ width: '2%' }}></div>
                          </div>
                      </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-gray-100 text-xs font-mono text-gray-400 bg-gray-50 p-4 rounded-lg">
                      &gt; Scanning 50+ API endpoints... <br/>
                      &gt; Analyzing NLP vectors... <br/>
                      <span className="text-green-600 font-bold">&gt; Status: Brand Integrity Secure.</span>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Bg Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Technical ORM Solutions
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                We use code, content architecture, and SEO protocols to defend your online presence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <ShieldAlert size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Search Suppression</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Implementing "Reverse SEO" strategies creating high-authority technical assets (microsites, profiles) to push negative results off the first page.
              </p>
            </div>

            {/* Service 2 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Eye size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">API-Based Monitoring</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Using custom scripts to scrape and monitor brand mentions across news, social media, and forums in real-time via APIs.
              </p>
            </div>

            {/* Service 3 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <MessageSquare size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Review Aggregation</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Building centralized dashboards that pull reviews from Google, Trustpilot, and Glassdoor, allowing for rapid, coordinated responses.
              </p>
            </div>

            {/* Service 4 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Search size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">SERP Asset Engineering</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Developing optimized digital assets (Knowledge Panels, Wikidata entries) to control the visual real estate of your brand on search engines.
              </p>
            </div>

            {/* Service 5 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sentiment Analysis (NLP)</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Deploying Natural Language Processing models to categorize customer feedback automatically as Positive, Neutral, or Negative.
              </p>
            </div>

             {/* Service 6 */}
             <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Lock size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Review Gating Logic</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Developing smart feedback forms that route positive experiences to public platforms and negative feedback to internal support tickets.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. PROCESS STEPS */}
      <section className="py-24 bg-slate-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-center text-gray-500 mb-16 uppercase tracking-widest">
                Our Defense Architecture
            </h3>
            
            {/* Steps Visual */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { num: "01", title: "Audit & Scan", icon: Globe, desc: "Deep crawl of all indexable links related to your brand entity." },
                    { num: "02", title: "Strategy & Setup", icon: ShieldAlert, desc: "Deploying monitoring APIs and defining keyword vectors." },
                    { num: "03", title: "Suppress & Promote", icon: TrendingUp, desc: "Technical SEO to rank assets up and push negatives down." },
                    { num: "04", title: "Continuous Guard", icon: Bell, desc: "24/7 automated alert systems for new mentions." }
                ].map((step, index) => (
                    <div key={index} className="relative p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group text-center">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <step.icon size={24} />
                        </div>
                        <span className="absolute top-4 right-4 text-4xl font-black text-gray-100 z-0">{step.num}</span>
                        <h4 className="font-bold text-gray-900 mb-2 relative z-10">{step.title}</h4>
                        <p className="text-sm text-gray-500 relative z-10">{step.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-gray-900 text-white relative overflow-hidden text-center">
        {/* Abstract Glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-[80px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-green-500/30">
             <ShieldAlert className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Secure Your Brand Legacy
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            Don't let algorithms define your reputation. Take control with engineered ORM solutions.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Analyze My Brand Score
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default OnlineReputationManagement;