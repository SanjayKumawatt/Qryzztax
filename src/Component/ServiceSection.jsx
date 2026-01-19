import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Palette, 
  Layout, 
  Code, 
  Smartphone, 
  Database, 
  TrendingUp, 
  Megaphone, 
  MousePointerClick, 
  ShieldCheck, 
  ShoppingCart,
  ArrowRight 
} from 'lucide-react';

const ServicesSection = () => {
  
  const servicesData = [
    {
      title: "Logo & Branding",
      icon: Palette,
      description: "Create a unique identity with memorable logos and cohesive brand guidelines."
    },
    {
      title: "Website Design",
      icon: Layout,
      description: "Stunning, user-friendly UI/UX designs that captivate your audience."
    },
    {
      title: "Web Development",
      icon: Code,
      description: "Robust and scalable websites built with the latest technologies (React, Node, etc)."
    },
    {
      title: "Mobile App Development",
      icon: Smartphone,
      description: "Native and hybrid mobile apps for iOS and Android platforms."
    },
    {
      title: "CRM Application Software",
      icon: Database,
      description: "Custom CRM solutions to manage customer relationships effectively."
    },
    {
      title: "Digital Strategy & Analytics",
      icon: TrendingUp,
      description: "Data-driven strategies to maximize your digital ROI and growth."
    },
    {
      title: "Programmatic Advertising",
      icon: Megaphone,
      description: "Automated ad buying to target the right audience at the right time."
    },
    {
      title: "PPC Services (Google Adwords)",
      icon: MousePointerClick,
      description: "Paid campaigns that drive instant traffic and high-quality leads."
    },
    {
      title: "Online Reputation Management",
      icon: ShieldCheck,
      description: "Build and maintain a positive brand image across the web."
    },
    {
      title: "ECommerce Services",
      icon: ShoppingCart,
      description: "End-to-end e-commerce solutions to boost your online sales."
    }
  ];

  return (
    <section className="py-20 bg-slate-50 font-sans relative overflow-hidden" id="services">
      
      {/* Background Decor (Subtle Tech feel) */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-green-100 rounded-full opacity-20 blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-600 font-bold tracking-wider uppercase text-sm">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
            Our Premium Services
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 leading-relaxed">
            We provide comprehensive digital solutions tailored to elevate your business to the next level using cutting-edge technology.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Hover Top Border Gradient */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

              {/* Icon Container */}
              <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-green-500 transition-all duration-300 shadow-sm group-hover:shadow-md">
                <service.icon 
                  size={28} 
                  className="text-blue-600 group-hover:text-white transition-colors duration-300" 
                />
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed text-sm md:text-base">
                {service.description}
              </p>

              {/* Read More Link */}
              <Link 
                // Slug generation fixed: Replaces '&' and spaces safely
                to={`/services/${service.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                className="inline-flex items-center text-sm font-bold text-blue-600 group-hover:text-green-600 transition-colors uppercase tracking-wide"
              >
                Learn More <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100 max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-green-50 opacity-50"></div>
            <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    Ready to digitize your business?
                </h3>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    From branding to full-stack development, QRYZZTAX has the expertise to bring your vision to life.
                </p>
                <Link 
                    to="/contact" 
                    className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-green-500 text-white font-bold text-lg shadow-lg hover:shadow-blue-500/30 transform hover:scale-105 transition-all duration-300"
                >
                    Get a Quote Today
                    <ArrowRight className="ml-2" size={20}/>
                </Link>
            </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;