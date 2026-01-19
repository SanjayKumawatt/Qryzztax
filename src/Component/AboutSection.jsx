import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import img from "../assets/about.avif";

const AboutSection = () => {
  return (
    <section className="py-20 bg-white overflow-hidden relative" id="about">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* --- Left Side: Image with Creative Border --- */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl p-2 bg-gradient-to-br from-blue-500 to-green-400 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-white p-1 rounded-xl overflow-hidden">
                <img 
                  src={img}
                  alt="About Qryzztax Technology" 
                  className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            
            
          </div>

          {/* --- Right Side: Text Content --- */}
          <div className="w-full lg:w-1/2">
            <span className="text-green-600 font-bold tracking-wider uppercase text-sm mb-2 block">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 font-sans leading-tight">
              About <span className="text-blue-600">QRYZZTAX</span> <br/> 
              <span className="text-gray-800">TECHNOLOGY PVT. LTD.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600 font-sans leading-relaxed">
              <p>
                <strong>QRYZZTAX TECHNOLOGY PRIVATE LIMITED</strong> is a core <strong>Software Development Technology Startup</strong> offering end-to-end technical solutions including Custom Website & App Design, Development, CRM Application Software, ERP Systems, and Enterprise E-Commerce Solutions.
              </p>

              <p>
                We build high-performance software architectures to streamline your business operations. Our team focuses on:
              </p>

              {/* Feature List */}
              <ul className="space-y-3 mt-2 mb-6">
                {[
                  "Developing Secure Applications",
                  "Automating Complex Workflows",
                  "Scalable IT Infrastructure"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="text-green-500 flex-shrink-0" size={20} />
                    <span className="font-medium text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              
              <p className="border-l-4 border-blue-500 pl-4 italic bg-blue-50 py-2 pr-2 rounded-r-lg">
                "We strategize an integrated technical approach that defines digital excellence for your assets."
              </p>

              <div className="pt-4">
                <p className="text-base text-gray-500 mb-2">Get in touch with our tech team:</p>
                <a 
                  href="mailto:info@qryzztax.com" 
                  className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-green-600 hover:underline transition-colors text-lg"
                >
                  support@qryzztax.in
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;