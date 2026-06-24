import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSelector } from 'react-redux';

const GALLERY_CATEGORIES = ['All', 'Dining Room', 'Atelier Kitchen', 'Fine Plates', 'Cellar'];

const GALLERY_PHOTOS = [
  { 
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', 
    caption: 'The Grand Dining Hall', 
    category: 'Dining Room' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80', 
    caption: 'Our Culinary Atelier', 
    category: 'Atelier Kitchen' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80', 
    caption: 'Signature Pastry Crafting', 
    category: 'Fine Plates' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&w=800&q=80', 
    caption: 'The Private Wine Cellar', 
    category: 'Cellar' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1505935428862-770b6f24f629?auto=format&fit=crop&w=800&q=80', 
    caption: 'Exclusive Table Arrangement', 
    category: 'Dining Room' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80', 
    caption: 'Chef plating signature courses', 
    category: 'Atelier Kitchen' 
  },
];

export default function Gallery() {
  const darkMode = useSelector((state) => state.theme.darkMode);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = activeCategory === 'All' 
    ? GALLERY_PHOTOS 
    : GALLERY_PHOTOS.filter(p => p.category === activeCategory);

  const revealVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <div className={`pt-32 pb-24 min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-obsidian-950 text-white' : 'bg-white text-obsidian-950'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        
        {/* Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold">Our Visual Portfolio</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-wide">The Dining Atelier</h1>
          <div className="h-[1.5px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded text-xs md:text-sm font-serif tracking-widest uppercase transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-white shadow-md scale-105'
                  : darkMode
                    ? 'border border-gold-500/10 text-white/70 hover:border-gold-500/40 hover:text-white'
                    : 'border border-gold-500/20 text-obsidian-800 hover:border-gold-500 hover:text-obsidian-950'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Columns */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.url}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.03, y: -4 }}
                onClick={() => setLightboxIndex(GALLERY_PHOTOS.findIndex(p => p.url === photo.url))}
                className={`break-inside-avoid rounded-lg overflow-hidden border shadow-lg cursor-zoom-in group ${
                  darkMode ? 'border-gold-500/10 bg-obsidian-950/40' : 'border-gold-500/20 bg-white'
                }`}
              >
                <div className="relative overflow-hidden bg-obsidian-900">
                  <img src={photo.url} alt={photo.caption} className="w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                    <span className="text-gold-500 text-[8px] font-mono uppercase tracking-widest bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/20 mb-2">
                      {photo.category}
                    </span>
                    <h3 className="font-serif text-base font-semibold tracking-wider text-gold-300 text-center">{photo.caption}</h3>
                    <p className="text-[10px] text-white/70 uppercase tracking-widest mt-1 font-mono">View Space</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              <X size={24} />
            </button>

            <button
              onClick={() => setLightboxIndex((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)}
              className="absolute left-6 p-2 border border-white/20 text-white rounded-full hover:bg-white/10 hidden md:block"
            >
              <ChevronLeft size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[80vh] overflow-hidden rounded border border-gold-500/30"
            >
              <img 
                src={GALLERY_PHOTOS[lightboxIndex].url} 
                alt={GALLERY_PHOTOS[lightboxIndex].caption} 
                className="max-w-full max-h-[75vh] object-contain"
              />
            </motion.div>
            
            <div className="text-center mt-4 space-y-1">
              <span className="text-gold-500 text-[9px] font-mono uppercase tracking-widest bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/20">
                {GALLERY_PHOTOS[lightboxIndex].category}
              </span>
              <p className="font-serif text-lg text-gold-300 tracking-wider">
                {GALLERY_PHOTOS[lightboxIndex].caption}
              </p>
            </div>

            <button
              onClick={() => setLightboxIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length)}
              className="absolute right-6 p-2 border border-white/20 text-white rounded-full hover:bg-white/10 hidden md:block"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
