import React from 'react';
import { motion } from 'motion/react';

export function VerticalCTA() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 hidden md:block">
      <motion.button 
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        className="bg-fifa-lime text-uw-dark font-sans font-black uppercase tracking-widest px-4 py-8 border-l-4 border-fifa-blue flex items-center justify-center writing-vertical-rl origin-right group shadow-[-8px_0px_0px_0px_#1C38FF]"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <span className="group-hover:text-fifa-red transition-colors">Join War Room</span>
      </motion.button>
    </div>
  );
}
