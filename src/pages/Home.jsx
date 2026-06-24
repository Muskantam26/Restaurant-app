import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Utensils, BookOpen } from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import Canvas3D from '../components/Canvas3D';
import HeroModel from '../components/3d/HeroModel';
import Ingredients from '../components/3d/Ingredients';

export default function Home() {
  const darkMode = useSelector((state) => state.theme.darkMode);

  const revealVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <div className={`overflow-x-hidden ${darkMode ? 'text-white' : 'text-obsidian-950'}`}>
      
      {/* 1. HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
        {/* Floating 3D Ingredients Particles */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Canvas3D showControls={false}>
            <Ingredients count={25} />
          </Canvas3D>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Welcome Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400 text-xs uppercase tracking-widest font-mono">
              <Sparkles size={12} className="animate-spin" /> Michelin Star Gastronomy
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-semibold leading-tight tracking-wide">
              Where Culinary <br />
              <span className="text-gold-500 text-gold-gradient animate-pulse">Artistry Meets</span> <br />
              Luxury.
            </h1>
            
            <p className={`text-base md:text-lg leading-relaxed max-w-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Indulge in a premium symphony of local flavors, curated by master artisans, surrounded by timeless grandeur.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/book"
                className="px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white rounded font-serif text-sm tracking-widest uppercase shadow-lg hover:shadow-gold-500/20 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Book a Table
              </Link>
              <Link
                to="/menu"
                className={`px-8 py-4 border rounded font-serif text-sm tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-0.5 ${
                  darkMode
                    ? 'border-white/20 hover:bg-white/5 hover:border-gold-500 text-white'
                    : 'border-obsidian-950/20 hover:bg-black/5 hover:border-gold-500 text-obsidian-950'
                }`}
              >
                Explore Menu
              </Link>
            </div>
          </motion.div>

          {/* 3D Rotating Gold rings model */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="relative h-[400px] md:h-[500px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/5 to-transparent rounded-full filter blur-3xl pointer-events-none" />
            <Canvas3D>
              <HeroModel />
            </Canvas3D>
          </motion.div>
        </div>
      </section>

      {/* 2. CURATED LUXURY EXPERIENCE HIGHLIGHTS */}
      <section className={`py-24 border-t transition-colors duration-300 ${
        darkMode ? 'bg-obsidian-900/30 border-gold-500/5' : 'bg-gold-50/15 border-gold-500/15'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-16">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-3 max-w-lg mx-auto"
          >
            <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold">The Fine Dining Journey</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Unveil L'Étoile</h2>
            <div className="h-[1.5px] w-20 bg-gold-500 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen size={24} />,
                title: 'Our Heritage',
                desc: 'Discover Chef Pierre Laurent\'s philosophy of classical French cooking combined with locally foraged ingredients.',
                linkText: 'Our Legacy Story',
                linkUrl: '/about'
              },
              {
                icon: <Utensils size={24} />,
                title: 'The Menu Atelier',
                desc: 'Browse our selection of A5 Wagyu beef, truffle burrata salads, and interactive gold-leaf specials.',
                linkText: 'Explore Menu Selection',
                linkUrl: '/menu'
              },
              {
                icon: <Calendar size={24} />,
                title: 'Table Reservations',
                desc: 'Experience our custom layout plans, select a seat from our seating blueprints, and lock in your dining time.',
                linkText: 'Secure Seat Online',
                linkUrl: '/book'
              }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className={`p-8 rounded-xl border text-left flex flex-col justify-between h-[280px] shadow-xl group transition-all relative ${
                  darkMode 
                    ? 'bg-obsidian-950/40 border-gold-500/10 hover:border-gold-500/30' 
                    : 'bg-white border-gold-500/15 hover:border-gold-500/40'
                }`}
              >
                <div className="absolute inset-0 border border-transparent group-hover:border-gold-500/20 transition-colors duration-500 rounded-xl pointer-events-none z-20" />
                
                <div className="space-y-4">
                  <div className="inline-block p-3 rounded-lg border border-gold-500/20 text-gold-500 bg-gold-500/5">
                    {card.icon}
                  </div>
                  <h3 className="font-serif text-xl font-semibold tracking-wide group-hover:text-gold-400 transition-colors">
                    {card.title}
                  </h3>
                  <p className={`text-xs leading-relaxed line-clamp-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {card.desc}
                  </p>
                </div>

                <Link
                  to={card.linkUrl}
                  className="text-xs uppercase font-mono tracking-widest text-gold-500 group-hover:text-gold-400 font-semibold flex items-center gap-1 mt-4"
                >
                  {card.linkText} &rarr;
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
