import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ isFinished }) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random incremental steps for realistic feel
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Small delay before transition out
      const timeout = setTimeout(() => {
        setShow(false);
        if (isFinished) isFinished();
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [progress, isFinished]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100vh',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian-950 text-white"
        >
          {/* Glowing Monogram Logo */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold-500/30 gold-glow">
              <span className="font-serif text-4xl font-bold tracking-widest text-gold-500">É</span>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-t-2 border-b-2 border-gold-500/60"
              />
            </div>
            <h1 className="font-serif text-2xl tracking-[0.3em] uppercase text-gold-200">
              L'Étoile
            </h1>
            <p className="mt-1 text-xs tracking-[0.4em] uppercase text-gold-500/80">
              Haute Cuisine
            </p>
          </motion.div>

          {/* Loading status */}
          <div className="mt-16 w-64">
            <div className="flex justify-between text-xs tracking-widest uppercase text-gold-400 mb-2 font-mono">
              <span>Initializing</span>
              <span>{Math.min(progress, 100)}%</span>
            </div>
            <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-gold-600 to-gold-400"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
