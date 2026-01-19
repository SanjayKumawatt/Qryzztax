import React from 'react';
import { BarChart3, Users, Search, Share2, Settings, FileText, Code2, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const DevelopmentSection = () => {
  // Maine features ko "Process Steps" mein convert kar diya hai taaki grid meaningful lage
  const processSteps = [
    { title: "Requirement Analysis", icon: <Search size={28} />, desc: "Understanding logic" },
    { title: "UI/UX Design", icon: <Users size={28} />, desc: "Creating prototypes" },
    { title: "Core Development", icon: <Code2 size={28} />, desc: "Writing clean code" },
    { title: "Quality Assurance", icon: <Settings size={28} />, desc: "Rigorous testing" },
    { title: "Deployment", icon: <Rocket size={28} />, desc: "Live server setup" },
    { title: "Growth & Scale", icon: <BarChart3 size={28} />, desc: "Analytics & SEO" },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* --- Left Side: Interactive Process Grid --- */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {processSteps.map((item, index) => (
                <div 
                  key={index} 
                  className="group relative bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Hover Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="relative z-10 flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className="mb-3 p-3 bg-blue-50 rounded-full text-blue-600 group-hover:bg-white/20 group-hover:text-white transition-colors duration-300">
                      {item.icon}
                    </div>
                    {/* Text */}
                    <h3 className="font-bold text-gray-800 text-sm sm:text-base group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 group-hover:text-blue-100 transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* --- Right Side: Text Content --- */}
          <div className="w-full lg:w-1/2 lg:pl-4">
            <span className="text-green-600 font-bold tracking-wider uppercase text-sm mb-2 block">
              How We Work
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Website & Mobile App <br/>
              <span className="text-blue-600">Development Cycle</span>
            </h2>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-sans">
              <p>
                The first step at <strong>QRYZZTAX TECHNOLOGY</strong> is to thoroughly analyze your technical requirements and business logic. We evaluate the scope of work to establish a robust software architecture. 
              </p>
              

[Image of software architecture diagram]

              <p>
                 This foundation allows us to design scalable databases and backend systems tailored specifically for your web and mobile applications.
              </p>

              <p className="border-l-4 border-green-500 pl-4 bg-green-50/50 py-2 rounded-r-lg">
                Once the technical blueprint is ready, we proceed to the <strong>core development phase</strong> using modern frameworks like React, Node.js, and Flutter.
              </p>

              <p>
                We ensure rigorous testing across multiple environments—including Chrome, Safari, iOS, and Android—to guarantee cross-platform compatibility. Our team focuses on writing clean, secure code and fixing all potential bugs prior to the final deployment.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-10 rounded-lg shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-1 uppercase tracking-wider text-sm">
                  Start Your Project
                </button>
              </Link>
              
              <Link to="/services">
                <button className="w-full sm:w-auto border-2 border-gray-200 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-bold py-4 px-10 rounded-lg transition-all duration-300 uppercase tracking-wider text-sm">
                  View Portfolio
                </button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DevelopmentSection;