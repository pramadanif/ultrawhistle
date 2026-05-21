import React from 'react';
import { motion } from 'motion/react';

const CARDS = [
  { match: "ARG vs FRA", arc: "Late Comeback", score: 98.4, type: "Legendary" },
  { match: "BRA vs GER", arc: "First Half Domination", score: 92.1, type: "Epic" },
  { match: "ENG vs USA", arc: "Clean Sheet Defense", score: 88.7, type: "Rare" },
];

export function LegendNFT() {
  return (
    <section id="legend-nfts" className="bg-fifa-blue text-white py-24 px-6 lg:px-12 border-y-8 border-uw-dark bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.3)_100%)] relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
        <motion.h2 
          className="font-display text-[90px] md:text-[140px] uppercase leading-none mb-4 tracking-tighter drop-shadow-[4px_4px_0_var(--color-fifa-lime)]"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', bounce: 0.3 }}
        >
          EARN YOUR <span className="text-fifa-red drop-shadow-[4px_4px_0_var(--color-fifa-lime)]">LEGEND.</span>
        </motion.h2>
        <motion.p 
          className="font-sans font-black text-2xl uppercase tracking-widest mb-16 bg-white text-uw-dark px-6 py-2 border-4 border-uw-dark shadow-[4px_4px_0_#111111]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Forever On-Chain. Soulbound. Not for sale.
        </motion.p>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
        >
          {CARDS.map((card, i) => (
            <motion.div 
              key={i} 
              className={`bg-white/5 backdrop-blur-3xl rounded-none border-4 border-uw-dark p-2 relative overflow-hidden group shadow-[16px_16px_0_#111111] z-10 hover:z-20`}
              variants={{
                hidden: { opacity: 0, y: 50, rotateY: 30 },
                visible: { opacity: 1, y: 0, rotateY: 0, transition: { type: 'spring', duration: 0.8 } }
              }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              {/* Animated border glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-fifa-lime via-fifa-mint to-fifa-blue opacity-50 group-hover:rotate-180 transition-transform duration-1000 blur-md pointer-events-none" />
              
              <div className="bg-[#111111]/90 relative h-full rounded-none p-6 flex flex-col border border-white/10 holo-shimmer group-hover:border-white/30 transition-colors">
                <div className="flex justify-between items-start mb-12">
                  <div className="font-mono text-xs font-bold text-fifa-lime uppercase tracking-widest bg-fifa-lime/10 border border-fifa-lime px-2 py-1 shadow-[2px_2px_0_var(--color-fifa-lime)] group-hover:shadow-[0_0_10px_var(--color-fifa-lime)] transition-shadow">
                    {card.type}
                  </div>
                  <svg className="w-8 h-8 text-fifa-red group-hover:drop-shadow-[0_0_8px_var(--color-fifa-red)] transition-all" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2z"/></svg>
                </div>
                
                <h4 className="font-display text-5xl uppercase mb-2 text-white text-left drop-shadow-[2px_2px_0_var(--color-fifa-purple)]">{card.match}</h4>
                <div className="font-mono text-fifa-orange font-bold text-sm mb-auto text-left tracking-wide">ARC: {card.arc}</div>
                
                <div className="mt-12 pt-6 border-t-2 border-white/10 flex items-end justify-between">
                  <div className="text-left">
                    <div className="font-mono text-xs text-fifa-mint mb-1 font-bold">ACCURACY SCORE</div>
                    <div className="font-display text-5xl text-white tracking-wider drop-shadow-[0_0_4px_rgba(255,255,255,0.4)]">{card.score}</div>
                  </div>
                  
                  {/* Mini waveform */}
                  <div className="flex gap-1 h-12 opacity-80 group-hover:opacity-100 transition-opacity">
                    {[30, 70, 40, 90, 60, 100, 50].map((h, j) => (
                      <div key={j} className="w-1.5 bg-gradient-to-t from-fifa-red to-fifa-lime" style={{ height: `${h}%`, alignSelf: 'flex-end' }} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-20bg-white border-4 border-uw-dark p-6 shadow-[8px_8px_0_#111111] max-w-3xl transform hover:rotate-0 rotate-1 mt-16 bg-white transition-transform duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono font-bold text-uw-dark text-center md:text-lg">
            Your Legacy Score compounds across the tournament. Consistently demonstrating high-conviction accuracy mints higher-tier Legend NFTs on X Layer, a permanent testament to your football intellect.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
