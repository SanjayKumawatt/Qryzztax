import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BarChart3, RefreshCw, ShieldCheck, Smartphone, Settings, ChevronRight, CheckCircle2, Zap, Database } from 'lucide-react';

// NOTE: Apni image ka path sahi kar lena agar alag ho
import img from "../assets/services/img4.avif";

const CRMSoftware = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Overlay */}
        <div className="absolute inset-0">
            {/* Fallback Image / Network Image for Demo */}
            <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop" 
                alt="CRM Dashboard Analytics" 
                className="w-full h-full object-cover opacity-20" 
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Abstract Shapes */}
        <div className="absolute top-[-50%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-50%] right-[-10%] w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[100px]"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  Enterprise Solutions
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            CRM <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Application Software</span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Centralize data, automate workflows, and drive business intelligence with custom-built CRM architectures.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">CRM Software</span>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Why Custom?</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Beyond Standard <br/>
                <span className="text-blue-600">Software Limitations.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Off-the-shelf CRM tools often come with bloated features you don't need and limitations on the ones you do. At <strong>QRYZZTAX TECHNOLOGY</strong>, we develop bespoke CRM architectures tailored specifically to your organizational hierarchy and sales processes.
                </p>
                <p>
                  Our goal is to eliminate data silos. We build platforms that integrate seamlessly with your website, email servers, and ERP systems, ensuring a single source of truth for your customer data.
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                      "Data Sovereignty",
                      "Role-Based Access",
                      "Custom Reporting",
                      "One-Time Licensing"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center text-gray-800 font-medium bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                        <CheckCircle2 className="text-green-500 mr-3 flex-shrink-0" size={20} /> 
                        {item}
                    </div>
                  ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative">
               {/* Decorative Background Blob */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-blue-100 to-green-100 rounded-full blur-3xl opacity-50 -z-10"></div>
               
               {/* Image Container */}
               <div className="relative rounded-2xl p-2 bg-white shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500 border border-gray-100">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-t-2xl"></div>
                  <img 
                    src={img} // Ensure this path is correct
                    alt="CRM Interface by Qryzztax" 
                    className="rounded-xl w-full h-auto object-cover"
                  />
                  
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE FEATURES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-green-600 font-bold tracking-wider uppercase text-sm">Capabilities</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
              Core Functionalities
            </h2>
            <div className="h-1.5 w-20 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
                Designed to streamline operations from lead acquisition to customer retention using modern tech stacks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature Cards */}
            {[
                { title: "Lead Management", icon: Users, color: "text-blue-600", desc: "Automated lead capturing from websites, assignment rules, and interaction history tracking in one unified profile." },
                { title: "Workflow Automation", icon: RefreshCw, color: "text-green-500", desc: "Trigger automated emails, follow-up tasks, and notifications based on deal stages, reducing manual data entry." },
                { title: "Sales Analytics", icon: BarChart3, color: "text-blue-600", desc: "Visual dashboards displaying sales pipelines, conversion rates, and team performance metrics for data-driven decisions." },
                { title: "Integration Modules", icon: Settings, color: "text-green-500", desc: "Seamless API connectivity with third-party tools like Outlook, Gmail, Quickbooks, and custom ERP solutions." },
                { title: "Role-Based Security", icon: ShieldCheck, color: "text-blue-600", desc: "Granular access controls ensuring that sales reps, managers, and admins only see the data relevant to them." },
                { title: "Mobile CRM Access", icon: Smartphone, color: "text-green-500", desc: "Dedicated mobile interfaces enabling field sales teams to update status, view contacts, and close deals on the go." }
            ].map((feature, index) => (
                <div key={index} className="group p-8 bg-slate-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1">
                    <div className={`w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-shadow ${feature.color}`}>
                        <feature.icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                        {feature.desc}
                    </p>
                </div>
            ))}

          </div>
        </div>
      </section>

      {/* 4. TECHNICAL BENEFITS (Tech Specs) */}
      <section className="py-20">
        <div className="container mx-auto px-4">
            <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-3xl p-8 md:p-16 text-white shadow-2xl relative overflow-hidden">
                
                {/* Bg Decor */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20"></div>

                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
                    <div className="lg:w-2/3">
                        <div className="flex items-center gap-3 mb-4 text-green-400">
                            <Database size={24} />
                            <span className="font-bold uppercase tracking-wider">Under the Hood</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-6">Built for Scalability & Speed</h3>
                        <p className="text-blue-100 text-lg leading-relaxed mb-8">
                            We build CRMs using robust backend frameworks (Node.js/Python) and scalable databases (PostgreSQL/MongoDB). Our architecture supports high data volume, ensuring that as your customer base grows, your software remains fast and responsive.
                        </p>
                        
                        <div className="flex flex-wrap gap-4">
                            <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold border border-white/20">Node.js / Python</span>
                            <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold border border-white/20">React / Next.js</span>
                            <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold border border-white/20">AWS Cloud</span>
                        </div>
                    </div>

                    <div className="lg:w-1/3 w-full">
                        <div className="grid grid-cols-2 gap-4">
                             <div className="bg-white/10 p-6 rounded-2xl text-center backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors">
                                 <span className="block text-3xl font-bold text-green-400 mb-1">100%</span>
                                 <span className="text-xs text-gray-300 uppercase tracking-wider">Custom Code</span>
                             </div>
                             <div className="bg-white/10 p-6 rounded-2xl text-center backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors">
                                 <span className="block text-3xl font-bold text-blue-400 mb-1">AES</span>
                                 <span className="text-xs text-gray-300 uppercase tracking-wider">256-Bit Encrypted</span>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 text-center bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Optimize Your Sales Operations
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Stop adapting your business to limited software. Let <span className="text-blue-600 font-bold">QRYZZTAX</span> build software that adapts to your business.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Request a CRM Demo
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default CRMSoftware;