import React, { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    const targetElement = document.querySelector('#book-table');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClick}
          className="fixed bottom-6 right-6 z-30 flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white rounded-full shadow-2xl hover:from-gold-500 hover:to-gold-400 group border border-gold-400/20"
        >
          <CalendarDays size={18} className="animate-pulse" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-serif tracking-widest uppercase transition-all duration-300 group-hover:max-w-[120px]">
            Book Table
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
