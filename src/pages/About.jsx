import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Star, Compass, ShieldCheck } from 'lucide-react';
import { useSelector } from 'react-redux';

// --- STAT COUNTER ---
function StatCounter({ value, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value, 10);
      if (start === end) return;

      const duration = 1.8;
      const totalSteps = 60;
      const stepTime = (duration * 1000) / totalSteps;
      const increment = end / totalSteps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-serif text-4xl md:text-5xl font-bold text-gold-500">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const darkMode = useSelector((state) => state.theme.darkMode);

  const revealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const chefs = [
    {
      name: 'Chef Pierre Laurent',
      role: 'Chef de Cuisine',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=500&q=80',
      bio: 'Trained under classic French masters, Pierre brings 20+ years of Michelin star expertise and precise plating style.'
    },
    {
      name: 'Sora Tanaka',
      role: 'Master Pastry Chef',
      image: 'https://images.unsplash.com/photo-1581090464762-646851b9d426?auto=format&fit=crop&w=500&q=80',
      bio: 'Combining Japanese aesthetics with French pastry techniques to craft L\'Étoile\'s signature chocolate dome.'
    }
  ];

  return (
    <div className={`pt-32 pb-24 min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-obsidian-950 text-white' : 'bg-white text-obsidian-950'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">
        
        {/* Page title banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold">The Story of L'Étoile</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-wide">Our Culinary Legacy</h1>
          <div className="h-[1.5px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Section 1: History grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4 relative"
          >
            <div className="absolute inset-0 bg-gold-500/5 rounded-2xl filter blur-3xl -z-10" />
            <div className="rounded-xl overflow-hidden border border-gold-500/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80" 
                alt="Luxury seating area" 
                className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-gold-500/10 shadow-2xl mt-8">
              <img 
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80" 
                alt="Chef placing garnishing" 
                className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-left"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold">Decade of Excellence</h2>
            <p className={`text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Established in 2012, L\'Étoile is born from a desire to combine French classical kitchen techniques with fresh, local, organic produce. Every recipe tells a story of dedicated farmers, artisanal foragers, and precise cooking philosophy.
            </p>
            <p className={`text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Under the guidance of Chef de Cuisine Pierre Laurent, our dining room serves as a theater of hospitality, where sensory triggers are stimulated with customized lighting, delicate aromas, and perfectly engineered acoustic balances.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gold-500/10 text-center">
              <div>
                <StatCounter value="12" />
                <p className="text-[10px] uppercase tracking-widest text-gold-500/70 mt-1 font-mono">Years Legacy</p>
              </div>
              <div>
                <StatCounter value="150" suffix="k" />
                <p className="text-[10px] uppercase tracking-widest text-gold-500/70 mt-1 font-mono">Happy Guests</p>
              </div>
              <div>
                <StatCounter value="450" />
                <p className="text-[10px] uppercase tracking-widest text-gold-500/70 mt-1 font-mono">Daily Plates</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Section 2: Honor & Accolades */}
        <div className={`p-8 md:p-12 rounded-2xl border ${
          darkMode ? 'bg-obsidian-900/50 border-gold-500/10' : 'bg-gold-50/20 border-gold-500/20'
        }`}>
          <div className="text-center space-y-3 mb-12">
            <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold">Accolades</span>
            <h3 className="font-serif text-3xl font-bold">Michelin Star & Design Awards</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Award size={32} />, title: 'Three Michelin Stars', desc: 'Awarded consecutively since 2018 for outstanding cooking standards and exceptional techniques.' },
              { icon: <Star size={32} />, title: 'Best Fine Dining Interior', desc: 'Architectural Gold Award winner for incorporating acoustic engineering and glassmorphism elements.' },
              { icon: <ShieldCheck size={32} />, title: 'Sustainable Gastronomy', desc: 'Committed to a zero-plastic and 100% farm-to-table sourcing pipeline for fresh daily ingredients.' }
            ].map((award, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center space-y-3 p-6 rounded-xl border border-gold-500/5 bg-black/5 hover:border-gold-500/25 transition-all"
              >
                <div className="inline-block p-4 rounded-full border border-gold-500/20 text-gold-500 bg-gold-500/5">
                  {award.icon}
                </div>
                <h4 className="font-serif text-lg font-bold tracking-wide">{award.title}</h4>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{award.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 3: Meet the Chefs */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold">Artisans</span>
            <h3 className="font-serif text-3xl font-bold">The Kitchen Masters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {chefs.map((chef, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.15 }}
                whileHover={{ y: -8 }}
                className={`rounded-2xl border overflow-hidden transition-all shadow-xl group text-left ${
                  darkMode ? 'bg-obsidian-950/40 border-gold-500/10' : 'bg-white border-gold-500/15'
                }`}
              >
                <div className="h-72 overflow-hidden relative">
                  <img src={chef.image} alt={chef.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <span className="absolute bottom-4 left-6 bg-burgundy-900 border border-gold-500/30 text-white text-[9px] font-mono tracking-widest uppercase px-3 py-1 rounded">
                    {chef.role}
                  </span>
                </div>
                <div className="p-6 space-y-2">
                  <h4 className="font-serif text-xl font-bold tracking-wide group-hover:text-gold-400 transition-colors">{chef.name}</h4>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{chef.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
