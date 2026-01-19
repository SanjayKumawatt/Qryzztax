import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, Smartphone, PenTool, Layout, 
  Database, BarChart3, Globe, MousePointerClick, 
  ShieldAlert, ShoppingCart, ChevronRight, Zap 
} from 'lucide-react';

// Note: Ensure image path is correct
import img from "../assets/services/img.avif"; 

const Services = () => {
  
  // Services Data Array - Updated Slugs for consistency
  const servicesList = [
    {
      title: "Logo & Branding",
      desc: "Creating scalable vector identities and corporate design systems that define your digital presence.",
      icon: <PenTool size={32} />,
      link: "/services/logo-branding",
      color: "blue"
    },
    {
      title: "Website Design",
      desc: "UI/UX engineering focused on responsive layouts, wireframing, and interactive prototypes.",
      icon: <Layout size={32} />,
      link: "/services/website-design",
      color: "green"
    },
    {
      title: "Web Development",
      desc: "Full-stack development using MERN, Python, and Next.js for scalable enterprise applications.",
      icon: <Code2 size={32} />,
      link: "/services/web-development",
      color: "blue"
    },
    {
      title: "Mobile App Dev",
      desc: "Native (iOS/Android) and Cross-platform (React Native/Flutter) apps with high performance.",
      icon: <Smartphone size={32} />,
      link: "/services/mobile-app-development",
      color: "green"
    },
    {
      title: "CRM Software",
      desc: "Custom-built CRM architectures to centralize data, automate sales, and track leads.",
      icon: <Database size={32} />,
      link: "/services/crm-software",
      color: "blue"
    },
    {
      title: "Digital Strategy",
      desc: "Technical roadmapping and BI dashboards to align technology with business goals.",
      icon: <BarChart3 size={32} />,
      link: "/services/digital-strategy",
      color: "green"
    },
    {
      title: "Programmatic Ads",
      desc: "Automated media buying infrastructure using DSPs, RTB algorithms, and API integrations.",
      icon: <Globe size={32} />,
      link: "/services/programmatic-advertising",
      color: "blue"
    },
    {
      title: "PPC (Google Ads)",
      desc: "Algorithmic campaign management using scripts and server-side conversion tracking.",
      icon: <MousePointerClick size={32} />,
      link: "/services/ppc-services",
      color: "green"
    },
    {
      title: "ORM Services",
      desc: "Technical reputation management using SEO engineering and sentiment analysis APIs.",
      icon: <ShieldAlert size={32} />,
      link: "/services/orm-services",
      color: "blue"
    },
    {
      title: "E-Commerce",
      desc: "High-concurrency storefronts with secure payment gateways and ERP inventory sync.",
      icon: <ShoppingCart size={32} />,
      link: "/services/ecommerce-services",
      color: "green"
    }
  ];

  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2670&auto=format&fit=crop" 
            alt="Services Overview" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Abstract Shapes */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  End-to-End Solutions
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Capabilities</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Technical excellence delivered through scalable software, design, and data strategies.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">Services</span>
          </div>
        </div>
      </div>

      {/* 2. SERVICES GRID */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Technology Landscape
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              From coding complex backends to engineering automated marketing systems, we cover the entire digital spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <div 
                key={index} 
                className="group relative bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col"
              >
                {/* Top Border Gradient on Hover */}
                <div className={`absolute top-0 left-0 w-full h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${service.color === 'blue' ? 'bg-blue-500' : 'bg-green-500'}`}></div>

                {/* Icon */}
                <div className={`mb-6 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-md ${
                  service.color === 'blue' 
                    ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' 
                    : 'bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white'
                }`}>
                  {service.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                  {service.desc}
                </p>
                
                {/* Link */}
                <Link 
                  to={service.link} 
                  className={`inline-flex items-center font-bold text-sm tracking-wide transition-colors uppercase ${
                    service.color === 'blue' ? 'text-blue-600 hover:text-blue-800' : 'text-green-600 hover:text-green-800'
                  }`}
                >
                  Learn More <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROCESS STRIP */}
      <section className="py-24 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
             
             {/* Left Text */}
             <div className="lg:w-1/2">
                <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">How We Work</span>
                <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                  Our Engineering <br/>
                  <span className="text-blue-600">Lifecycle.</span>
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  We don't rely on guesswork. Every project at <strong>QRYZZTAX TECHNOLOGY</strong> follows a strict Software Development Life Cycle (SDLC) to ensure quality, security, and timely delivery.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center p-3 bg-slate-50 rounded-lg border border-gray-100">
                        <Zap size={20} className="text-green-500 mr-3"/> 
                        <span className="font-semibold text-gray-700">Agile Sprints</span>
                    </div>
                    <div className="flex items-center p-3 bg-slate-50 rounded-lg border border-gray-100">
                        <Zap size={20} className="text-blue-500 mr-3"/> 
                        <span className="font-semibold text-gray-700">CI/CD Pipeline</span>
                    </div>
                    <div className="flex items-center p-3 bg-slate-50 rounded-lg border border-gray-100">
                        <Zap size={20} className="text-green-500 mr-3"/> 
                        <span className="font-semibold text-gray-700">Automated QA</span>
                    </div>
                    <div className="flex items-center p-3 bg-slate-50 rounded-lg border border-gray-100">
                        <Zap size={20} className="text-blue-500 mr-3"/> 
                        <span className="font-semibold text-gray-700">Cloud Deployment</span>
                    </div>
                </div>
             </div>

             {/* Right Process Steps */}
             <div className="lg:w-1/2 w-full">
                <div className="grid grid-cols-2 gap-6">
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg transition-shadow">
                      <div className="text-5xl font-black text-gray-100 mb-2">01</div>
                      <h4 className="text-lg font-bold text-gray-900">Discovery</h4>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg transition-shadow translate-y-8">
                      <div className="text-5xl font-black text-gray-100 mb-2">02</div>
                      <h4 className="text-lg font-bold text-gray-900">Architecture</h4>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg transition-shadow">
                      <div className="text-5xl font-black text-gray-100 mb-2">03</div>
                      <h4 className="text-lg font-bold text-gray-900">Development</h4>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg transition-shadow translate-y-8">
                      <div className="text-5xl font-black text-gray-100 mb-2">04</div>
                      <h4 className="text-lg font-bold text-gray-900">Deployment</h4>
                   </div>
                </div>
             </div>

          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-gray-900 text-white text-center relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Have a Technical Challenge?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            Our engineers are ready to architect the perfect solution for your business.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Talk to an Expert
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Services;
