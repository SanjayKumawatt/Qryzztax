import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Phone, Mail, MapPin } from 'lucide-react';

const ContactSection = () => {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  // Submission Status
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'

  // Input Change Handle
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Form Submit Handle
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    // Start Loading
    setStatus('loading');

    // Simulate API Call (2 seconds delay)
    setTimeout(() => {
      console.log("Form Submitted to QRYZZTAX:", formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });

      // Reset status after 5 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 2000);
  };

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden" id="contact">
      
      {/* Background Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          <div className="absolute bottom-20 -right-20 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        
        {/* Heading Section */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-2 mb-4 font-sans">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We are ready to start your project. Contact <strong>QRYZZTAX TECHNOLOGY</strong> today for a free consultation and quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Contact Info Cards (Left Side) */}
            <div className="lg:col-span-1 space-y-6">
                {/* Email Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                    <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                        <Mail size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900">Email Us</h4>
                        <p className="text-sm text-gray-500">For project inquiries</p>
                        <a href="mailto:info@qryzztax.com" className="text-blue-600 font-medium hover:underline block mt-1">support@qryzztax.in</a>
                    </div>
                </div>

                

                 {/* Location Card */}
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                    <div className="bg-purple-50 p-3 rounded-lg text-purple-600">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900">Office</h4>
                        <p className="text-gray-600 text-sm mt-1">
                            Shop No 126 Lk-k Lpc,  <br/>
                            Rohini, Prashant Vihar,<br/>
                            North West Delhi, Delhi, Delhi, India, 110085
                        </p>
                    </div>
                </div>
            </div>

            {/* Form Section (Right Side - Wider) */}
            <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 relative overflow-hidden">
                
                {/* Top Border Gradient */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-green-500"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Name Input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>

                    {/* Email Input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>

                    {/* Phone Input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 00000 00000"
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>

                    {/* Company Input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Company / Website</label>
                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your Company Name"
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all"
                        />
                    </div>
                </div>

                {/* Message Textarea */}
                <div className="mb-8">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Project Details *</label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Tell us about your project requirements..."
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all resize-none"
                    ></textarea>
                </div>

                {/* Submit Button & Status */}
                <div>
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {status === 'loading' ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Sending...
                            </>
                        ) : (
                            <>
                                <Send size={20} />
                                Get Free Quote
                            </>
                        )}
                    </button>

                    {/* Messages */}
                    {status === 'success' && (
                        <div className="mt-4 p-4 bg-green-50 text-green-700 border border-green-200 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                            <CheckCircle2 size={20} />
                            <span>Message sent successfully! We will contact you shortly.</span>
                        </div>
                    )}

                    {status === 'error' && (
                        <div className="mt-4 p-4 bg-red-50 text-red-600 border border-red-200 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                            <AlertCircle size={20} />
                            <span>Please fill in all required fields (Name, Email, Message).</span>
                        </div>
                    )}
                </div>

                </form>
            </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;