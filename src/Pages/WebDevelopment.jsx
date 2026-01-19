import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Server, Database, Globe, Lock, Zap, ChevronRight, Layers, Cpu, Cloud, Terminal } from 'lucide-react';

const WebDevelopment = () => {
  return (
    <div className="bg-slate-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=2706&auto=format&fit=crop" 
            alt="Coding Screen" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-green-900/80"></div>
        </div>

        {/* Abstract Matrix/Code Effect */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, #ffffff 25%, #ffffff 26%, transparent 27%, transparent 74%, #ffffff 75%, #ffffff 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, #ffffff 25%, #ffffff 26%, transparent 27%, transparent 74%, #ffffff 75%, #ffffff 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}></div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                  Full Stack Engineering
              </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Web <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Development</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-light">
            Engineering robust, scalable, and secure web applications tailored for the modern enterprise.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-400 bg-black/30 inline-flex px-4 py-2 rounded-full backdrop-blur-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-green-400 font-semibold">Web Development</span>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="w-full lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Custom Engineering</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Solutions for <br/>
                <span className="text-blue-600">Complex Needs.</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  At <strong>QRYZZTAX TECHNOLOGY</strong>, we don't just write code; we architect solutions. Whether you need a high-performance SaaS platform, a complex internal ERP system, or a customer-facing portal, our development lifecycle is designed to deliver reliability and speed.
                </p>
                <p>
                  We leverage modern <strong>Full-Stack technologies</strong> (MERN, Python/Django, Next.js) to build applications that are secure, scalable, and easy to maintain. Our focus is on writing clean, modular code that supports your business logic without bloat.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <h3 className="text-4xl font-extrabold text-blue-600 mb-2">99.9%</h3>
                    <p className="text-gray-600 text-sm font-medium">Uptime Guarantee on Deployments</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <h3 className="text-4xl font-extrabold text-green-500 mb-2">2x</h3>
                    <p className="text-gray-600 text-sm font-medium">Faster Performance Optimization</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <h3 className="text-4xl font-extrabold text-gray-800 mb-2">API</h3>
                    <p className="text-gray-600 text-sm font-medium">First Architecture Approach</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                    <h3 className="text-4xl font-extrabold text-blue-400 mb-2">24/7</h3>
                    <p className="text-gray-600 text-sm font-medium">Support & Maintenance</p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE WEB SERVICES GRID */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              What We Build
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                Scalable architectures designed for growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Globe size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom SaaS Applications</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Multi-tenant Software-as-a-Service platforms built on cloud infrastructure (AWS/Azure) with subscription management.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Layers size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Enterprise ERP & CRM</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Tailor-made internal tools to automate workflows, manage inventory, and track customer data, integrating seamlessly.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Server size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">API Development</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                RESTful and GraphQL API development to connect your mobile apps, third-party services, and frontend interfaces efficiently.
              </p>
            </div>

            {/* Card 4 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Database size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Database Architecture</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Designing optimized database schemas (SQL & NoSQL) to handle high-volume data transactions and ensuring data integrity.
              </p>
            </div>

            {/* Card 5 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Lock size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cybersecurity Integration</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Implementing OWASP standards, SSL/TLS encryption, and secure authentication (OAuth/JWT) to protect your application.
              </p>
            </div>

            {/* Card 6 */}
            <div className="group bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Zap size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Progressive Web Apps (PWA)</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Websites that function like native mobile apps—offline capabilities, push notifications, and fast loading speeds.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. TECH STACK STRIP */}
      <section className="py-20 bg-slate-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
            <h3 className="text-center text-xl font-bold text-gray-500 mb-12 uppercase tracking-widest">
                Powered By Modern Technologies
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                
                {/* Tech Column 1 */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 text-center hover:border-blue-200 transition-colors">
                    <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                        <Code2 size={24} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Frontend</h4>
                    <p className="text-sm text-gray-500">React.js, Next.js, Vue, Tailwind CSS</p>
                </div>

                {/* Tech Column 2 */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 text-center hover:border-green-200 transition-colors">
                    <div className="bg-green-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                        <Terminal size={24} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Backend</h4>
                    <p className="text-sm text-gray-500">Node.js, Python/Django, Go</p>
                </div>

                {/* Tech Column 3 */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 text-center hover:border-blue-200 transition-colors">
                    <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                        <Database size={24} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Database</h4>
                    <p className="text-sm text-gray-500">PostgreSQL, MongoDB, Redis</p>
                </div>

                 {/* Tech Column 4 */}
                 <div className="bg-white p-6 rounded-xl border border-gray-100 text-center hover:border-green-200 transition-colors">
                    <div className="bg-green-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                        <Cloud size={24} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Cloud & DevOps</h4>
                    <p className="text-sm text-gray-500">AWS, Docker, CI/CD, Vercel</p>
                </div>

            </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-gray-900 text-white relative overflow-hidden text-center">
        {/* Abstract Tech Lines */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4ade80 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[80px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-green-500/30">
             <Code2 className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Build Scalable Software
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
            From proof-of-concept to enterprise-grade deployment, we are your technical partners.
          </p>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
              Start Development
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default WebDevelopment;