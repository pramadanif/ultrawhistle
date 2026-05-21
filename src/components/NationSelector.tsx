import React from 'react';
import { motion } from 'motion/react';
import { JaggedShapes } from './JaggedShapes';

const FLAGS = ['🇧🇷', '🇫🇷', '🇦🇷', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', '🇩🇪', '🇪🇸'];

export function NationSelector() {
  return (
    <section className="relative w-full bg-fifa-purple text-white py-32 overflow-hidden px-6 lg:px-12 border-y-8 border-uw-dark">
      {/* Dynamic Background */}
      <JaggedShapes color="fill-fifa-blue/80" className="mix-blend-multiply" />
      
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
        <motion.h2 
          className="font-display text-[80px] sm:text-[120px] md:text-[160px] uppercase leading-[0.8] tracking-tighter mb-16 drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: 'spring', bounce: 0.4 }}
        >
          WHICH NATION<br/>DO YOU FIGHT FOR?
        </motion.h2>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 w-full max-w-5xl mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {FLAGS.map((flag, i) => (
            <motion.button 
              key={i} 
              className="relative aspect-square bg-white/10 glass-panel flex items-center justify-center text-6xl md:text-8xl shadow-[8px_8px_0_#111111] border-4 border-uw-dark group overflow-hidden"
              variants={{
                hidden: { opacity: 0, scale: 0.8, rotate: -10 },
                visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring' } }
              }}
              whileHover={{ scale: 1.15, zIndex: 20, rotate: i % 2 === 0 ? 5 : -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-fifa-lime/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none holo-shimmer" />
              <span className="relative z-10 drop-shadow-[4px_4px_0_rgba(0,0,0,0.5)] group-hover:drop-shadow-[0_0_20px_var(--color-fifa-lime)] transition-shadow duration-300">
                {flag}
              </span>
            </motion.button>
          ))}
        </motion.div>

        <motion.button 
          className="bg-white text-uw-dark font-sans font-black uppercase tracking-widest px-12 py-6 text-xl hover:bg-fifa-lime transition-all duration-300 shadow-[8px_8px_0_#111111] hover:shadow-[12px_12px_0_var(--color-fifa-blue)] border-4 border-uw-dark active:-translate-y-1 relative overflow-hidden group/btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute inset-0 bg-fifa-blue/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 pointer-events-none"></div>
          <span className="relative z-10 group-hover/btn:text-fifa-blue transition-colors">Connect Wallet to Join — Free to Start</span>
        </motion.button>
      </div>
    </section>
  );
}
