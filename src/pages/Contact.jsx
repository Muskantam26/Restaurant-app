import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { useSelector } from 'react-redux';

export default function Contact() {
  const darkMode = useSelector((state) => state.theme.darkMode);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

    setTimeout(() => {
      setFormSubmitted(false);
    }, 4500);
  };

  const revealVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <div className={`pt-32 pb-24 min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-obsidian-950 text-white' : 'bg-white text-obsidian-950'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        
        {/* Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold">Get In Touch</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-wide">Contact & Location</h1>
          <div className="h-[1.5px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Details & Map */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
            className="space-y-8 text-left"
          >
            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-semibold">Join Us Tonight</h2>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Nestled in the historic heritage quarters, L\'Étoile offers valet parking, accessible entryways, and absolute confidentiality for private dining parties.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Address */}
              <div className="flex gap-3 items-start">
                <div className="p-3 border border-gold-500/20 rounded-full text-gold-500 mt-1">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold">Address</h4>
                  <p className={`text-xs mt-1 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    12, Royal Chambers Passage,<br />
                    Colaba Heritage Zone,<br />
                    Mumbai, 400001
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-3 items-start">
                <div className="p-3 border border-gold-500/20 rounded-full text-gold-500 mt-1">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold">Hours of Dining</h4>
                  <p className={`text-xs mt-1 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <strong>Lunch:</strong> 12:00 PM – 4:00 PM<br />
                    <strong>Dinner:</strong> 6:30 PM – 11:30 PM<br />
                    <span className="text-gold-500">Open Daily</span>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-3 items-start">
                <div className="p-3 border border-gold-500/20 rounded-full text-gold-500 mt-1">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold">Hotlines</h4>
                  <p className={`text-xs mt-1 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    +91 22 8765 4321<br />
                    +91 999 888 7777
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-3 items-start">
                <div className="p-3 border border-gold-500/20 rounded-full text-gold-500 mt-1">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold">Email</h4>
                  <p className={`text-xs mt-1 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    reservations@letoilecuisine.com<br />
                    events@letoilecuisine.com
                  </p>
                </div>
              </div>

            </div>

            {/* Iframe Map */}
            <div className="h-[280px] rounded-xl overflow-hidden border border-gold-500/10 shadow-2xl relative">
              <iframe
                title="L'Étoile Restaurant Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.2045548685117!2d72.82772591489694!3d18.9279549871732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c23fefd0bf%3A0xe54e60934fb6bb08!2sColaba%20Causeway%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1689000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: darkMode ? 'invert(90%) hue-rotate(180deg) grayscale(80%)' : 'none' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Enquiry Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
            className={`p-8 md:p-10 rounded-xl border shadow-2xl text-left space-y-6 ${
              darkMode ? 'glass-dark' : 'glass-light'
            }`}
          >
            <div className="space-y-1">
              <h3 className="font-serif text-2xl font-semibold">General Enquiry</h3>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Have plans for a private banquet or custom catering? Fill in details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-gold-500 font-semibold font-mono">Your Name</label>
                <input
                  type="text"
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Johnathan"
                  className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                    darkMode
                      ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                      : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                  }`}
                />
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-gold-500 font-semibold font-mono">Your Email</label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                    darkMode
                      ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                      : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                  }`}
                />
              </div>

              {/* Subject */}
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-gold-500 font-semibold font-mono">Subject</label>
                <input
                  type="text"
                  required
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="E.g., Private Event / Special Request"
                  className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                    darkMode
                      ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                      : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                  }`}
                />
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-gold-500 font-semibold font-mono">Message</label>
                <textarea
                  required
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Describe your request..."
                  className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                    darkMode
                      ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                      : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={formSubmitted}
                className={`w-full py-3.5 flex items-center justify-center gap-2 font-serif text-xs tracking-widest uppercase rounded shadow transition-all duration-300 ${
                  formSubmitted
                    ? 'bg-emerald-600 text-white border-transparent'
                    : 'bg-gradient-to-r from-gold-600 to-gold-500 text-white hover:from-gold-500 hover:to-gold-400'
                }`}
              >
                {formSubmitted ? (
                  <>
                    <Check size={14} /> Message Sent Successfully
                  </>
                ) : (
                  <>
                    <Send size={14} /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
