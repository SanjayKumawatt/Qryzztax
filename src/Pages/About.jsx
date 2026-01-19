import React from 'react';
import { Target, Eye, ShieldCheck, Cpu, Globe, Award, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Image import wahi rakha hai
import img from "../assets/about.avif";
import AboutSection from '../Component/AboutSection'; // Ensure ye wahi file hai jo humne pehle banayi thi

const About = () => {
    return (
        <div className="bg-white font-sans">

            {/* 1. HERO SECTION */}
            <div className="relative w-full h-[60vh] bg-gray-900 flex items-center justify-center overflow-hidden">
                
                {/* Background Image with Modern Gradient Overlay */}
                <div className="absolute inset-0">
                    <img
                        src={img}
                        alt="Qryzztax Team"
                        className="w-full h-full object-cover opacity-30"
                    />
                    {/* Blue-Green Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-gray-900/80 to-green-900/40"></div>
                </div>

                {/* Decorative Abstract Shapes */}
                <div className="absolute top-0 right-0 p-10 opacity-20">
                    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="2" strokeDasharray="10 10" className="animate-spin-slow"/>
                    </svg>
                </div>

                <div className="relative container mx-auto px-4 text-center md:text-left z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-4">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        <span className="text-blue-50 text-xs font-bold tracking-widest uppercase">
                            Who We Are
                        </span>
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                        Architecting the <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
                            Digital Future.
                        </span>
                    </h1>
                    
                    <p className="text-blue-100 text-lg md:text-xl max-w-2xl leading-relaxed">
                        <strong>QRYZZTAX TECHNOLOGY PRIVATE LIMITED</strong> is a premier software development startup dedicated to transforming complex business challenges into scalable, high-performance technical solutions.
                    </p>
                </div>
            </div>

            {/* 2. MISSION & VISION SECTION */}
            <section className="py-20 bg-slate-50 relative overflow-hidden">
                {/* Bg Decor */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                        {/* Mission Card */}
                        <div className="group bg-white p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                            
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                                    <Target size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wide">Our Mission</h3>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    To empower enterprises by delivering robust, secure, and scalable software architectures. We aim to streamline operations through automation and provide custom digital solutions that drive measurable business growth.
                                </p>
                            </div>
                        </div>

                        {/* Vision Card */}
                        <div className="group bg-white p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                            
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-xl bg-green-500 text-white flex items-center justify-center mb-6 shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform duration-300">
                                    <Eye size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wide">Our Vision</h3>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    To be the global benchmark in software engineering excellence, recognized for our commitment to code quality, innovation, and long-term client partnerships in the evolving digital landscape.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Integrate the AboutSection Component (Detailed Text) */}
            <AboutSection />

            {/* 3. CORE VALUES / WHY US */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-20">
                        <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Why Us</span>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-2 mb-6">
                            Why Choose Qryzztax?
                        </h2>
                        <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
                        <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                            We don't just write code; we build assets. Here is what sets our technical approach apart from the competition.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Feature List */}
                        {[
                            { title: "Modern Tech Stack", icon: Cpu, color: "text-blue-600", desc: "We utilize the latest frameworks (React, Node, Python, AWS) to ensure your application is future-proof." },
                            { title: "Security First", icon: ShieldCheck, color: "text-green-500", desc: "We integrate security protocols at every stage of the SDLC, ensuring your data remains compromised-free." },
                            { title: "Scalable Architecture", icon: Globe, color: "text-blue-600", desc: "Our solutions are designed to grow with your business, handling increased loads without performance degradation." },
                            { title: "Agile Methodology", icon: Award, color: "text-green-500", desc: "We follow Agile practices, ensuring transparent communication, rapid iterations, and timely delivery." },
                            { title: "Quality Assurance", icon: CheckCircle2, color: "text-blue-600", desc: "Rigorous testing (Manual & Automated) across devices guarantees a bug-free user experience upon launch." },
                            { title: "24/7 Technical Support", icon: null, color: "text-gray-800", desc: "Our relationship doesn't end at deployment. We provide ongoing maintenance and support.", customIcon: <div className="text-3xl font-bold text-gray-800">24/7</div> }
                        ].map((feature, index) => (
                            <div key={index} className="group p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-300">
                                <div className={`mb-6 ${feature.color} transform group-hover:scale-110 transition-transform duration-300`}>
                                    {feature.icon ? <feature.icon size={40} /> : feature.customIcon}
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                                    {feature.title}
                                </h4>
                                <p className="text-gray-600 leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. CTA SECTION */}
            <section className="py-24 bg-gradient-to-br from-blue-900 to-slate-900 text-white text-center relative overflow-hidden">
                {/* Glow Effects */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight">
                        Ready to Build Your Next Project?
                    </h2>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-12 font-light">
                        Partner with <span className="font-bold text-white">QRYZZTAX TECHNOLOGY</span> to turn your technical requirements into a working reality.
                    </p>
                    <Link to="/contact">
                        <button className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-green-500/25 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 uppercase tracking-wider text-sm">
                            Contact Us Today
                            <ChevronRight size={20} />
                        </button>
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default About;