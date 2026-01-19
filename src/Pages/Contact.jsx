import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, ChevronRight, Send, CheckCircle2, AlertCircle, Loader2, Clock } from 'lucide-react';

// Service Options List
const serviceOptions = [
  "Logo & Branding",
  "Website Design",
  "Web Development",
  "Mobile App Dev",
  "CRM Software",
  "Digital Strategy",
  "Programmatic Ads",
  "PPC (Google Ads)",
  "ORM Services",
  "E-Commerce"
];

const Contact = () => {
  // --- Form State ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    requirements: [], 
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle Checkboxes
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    let updatedRequirements = [...formData.requirements];

    if (checked) {
      updatedRequirements.push(value);
    } else {
      updatedRequirements = updatedRequirements.filter((item) => item !== value);
    }

    setFormData(prev => ({ ...prev, requirements: updatedRequirements }));
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    // Loading State
    setStatus('loading');

    // Simulate API Call
    setTimeout(() => {
        console.log("Form Submitted to QRYZZTAX:", formData);
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', company: '', requirements: [], message: '' });
        
        // Reset Status
        setTimeout(() => setStatus('idle'), 5000);
    }, 2000);
  };

  return (
    <div className="bg-slate-50 font-sans min-h-screen">
      
      {/* 1. HERO SECTION (Breadcrumb style) */}
      <div className="relative w-full py-20 bg-gray-900 flex flex-col items-center justify-center text-white overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-[-50%] left-[-20%] w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-50%] right-[-20%] w-[800px] h-[800px] bg-green-500/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-4 text-center z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Contact Us
          </h1>
          <div className="flex items-center justify-center space-x-2 text-gray-300 text-sm md:text-base">
            <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <ChevronRight size={16} />
            <span className="text-blue-500 font-semibold">Contact</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT SECTION */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* LEFT COLUMN: Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Intro Text */}
              <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Get In Touch</h2>
                  <p className="text-gray-600 leading-relaxed">
                      Have a technical challenge? Our team at <strong>QRYZZTAX TECHNOLOGY</strong> is ready to provide scalable solutions.
                  </p>
              </div>

              {/* Address Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="bg-blue-50 p-3 rounded-xl text-blue-600 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Our Office</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Shop No 126 Lk-k Lpc,<br />
                    Rohini, Prashant Vihar,<br />
                    North West Delhi, Delhi,<br />
                    India, 110085
                  </p>
                  {/* Google Maps Link (Optional) */}
                  
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="bg-green-50 p-3 rounded-xl text-green-600 flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Email Us</h3>
                  <p className="text-gray-600 text-sm mb-1">For project inquiries:</p>
                  <a href="mailto:support@qryzztax.in" className="text-gray-900 hover:text-green-600 font-bold break-all transition-colors">
                    support@qryzztax.in
                  </a>
                </div>
              </div>

              {/* Office Hours (Optional Visual Filler) */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="bg-purple-50 p-3 rounded-xl text-purple-600 flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Working Hours</h3>
                  <p className="text-gray-600 text-sm">Mon - Fri: 10:00 AM - 7:00 PM</p>
                  <p className="text-gray-600 text-sm">Sat - Sun: Closed</p>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10 relative overflow-hidden">
                {/* Top Decorative Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-400"></div>

                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
                  Start Your Project
                </h2>
              
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Input Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
                        <input
                        type="text" name="name" value={formData.name} onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Your Email *</label>
                        <input
                        type="email" name="email" value={formData.email} onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                        <input
                        type="tel" name="phone" value={formData.phone} onChange={handleChange}
                        placeholder="+91..."
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Company / Website</label>
                        <input
                        type="text" name="company" value={formData.company} onChange={handleChange}
                        placeholder="Your Company"
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>
                  </div>

                  {/* Requirements Checkboxes */}
                  <div className="pt-4 pb-2">
                    <label className="block text-gray-800 font-bold mb-4">
                      I am interested in... <span className="text-green-500 text-sm font-normal">(Select all that apply)</span>
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {serviceOptions.map((service, index) => (
                        <label 
                            key={index} 
                            className={`
                                relative flex items-center p-3 border rounded-lg cursor-pointer transition-all select-none
                                ${formData.requirements.includes(service) 
                                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}
                            `}
                        >
                          <input
                            type="checkbox"
                            value={service}
                            checked={formData.requirements.includes(service)}
                            onChange={handleCheckboxChange}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 accent-blue-600"
                          />
                          <span className="ml-2 text-sm font-medium">{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Project Details *</label>
                    <textarea
                        name="message" value={formData.message} onChange={handleChange} rows="5"
                        placeholder="Tell us about your project requirements..."
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wider text-sm"
                    >
                      {status === 'loading' ? (
                          <>
                              <Loader2 className="animate-spin" size={20} />
                              Sending...
                          </>
                      ) : (
                          <>
                              Send Message
                              <Send size={18} />
                          </>
                      )}
                    </button>
                  </div>

                  {/* Status Messages */}
                  {status === 'success' && (
                    <div className="p-4 bg-green-50 text-green-700 border border-green-200 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                      <CheckCircle2 size={20} />
                      <span>Thank you! Your inquiry has been sent to Qryzztax Technology.</span>
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="p-4 bg-red-50 text-red-600 border border-red-200 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                      <AlertCircle size={20} />
                      <span>Please fill in all required fields (Name, Email, Message).</span>
                    </div>
                  )}
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;