import React from 'react';
import { motion } from 'motion/react';

const LEADERS = [
  { rank: "01", flag: "🇦🇷", address: "0x7F...4A9C", score: "94,204", nfts: 12 },
  { rank: "02", flag: "🇫🇷", address: "0x12...B3E1", score: "88,115", nfts: 9 },
  { rank: "03", flag: "🇧🇷", address: "0x9C...D0F2", score: "87,942", nfts: 10 },
  { rank: "04", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", address: "0x4A...1109", score: "82,550", nfts: 7 },
  { rank: "05", flag: "🇩🇪", address: "0x8E...C33D", score: "79,800", nfts: 8 },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } }
} as const;

export function Leaderboard() {
  return (
    <section id="leaderboard" className="bg-fifa-mint text-uw-dark py-24 px-6 lg:px-12 border-b-8 border-uw-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-20 blur-[100px] rounded-full pointer-events-none mix-blend-overlay"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring' }}
        >
          <h2 className="font-display text-[90px] md:text-[130px] uppercase leading-[0.8] tracking-tighter mix-blend-color-burn">
            HALL OF<br/>LEGENDS
          </h2>
          <button className="bg-fifa-red border-4 border-uw-dark shadow-[4px_4px_0_#111111] hover:shadow-[8px_8px_0_var(--color-fifa-orange)] tracking-wider px-8 py-4 text-white font-sans font-black uppercase shrink-0 hover:bg-white hover:text-uw-dark transition-all active:translate-y-1 group relative overflow-hidden">
            <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:-translate-x-full transition-transform duration-700 pointer-events-none" style={{ transform: 'skewX(-20deg)' }}></div>
            View Full Leaderboard
          </button>
        </motion.div>

        <div className="bg-white/80 backdrop-blur-md border-4 border-uw-dark shadow-[16px_16px_0_var(--color-fifa-blue)] overflow-hidden rounded-xl relative group/board">
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none opacity-0 group-hover/board:opacity-100 transition-opacity duration-500"></div>
          
          {/* Header Row */}
          <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b-4 border-uw-dark font-sans font-black uppercase tracking-widest text-sm bg-uw-dark text-fifa-mint">
            <div className="col-span-1">Rank</div>
            <div className="col-span-2">Nation</div>
            <div className="col-span-4">Commander Wallet</div>
            <div className="col-span-3 text-right">Legacy Score</div>
            <div className="col-span-2 text-right">Legends</div>
          </div>
          
          {/* Data Rows */}
          <motion.div 
            className="flex flex-col relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {LEADERS.map((leader, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                whileHover={{ scale: 1.01, backgroundColor: 'var(--color-fifa-lime)' }}
                className={`grid grid-cols-2 md:grid-cols-12 gap-4 p-6 border-b-2 border-uw-dark/20 items-center transition-colors cursor-pointer relative ${i === 0 ? 'bg-amber-100/50 pt-8 pb-8 border-b-4 border-uw-dark' : ''} ${i === LEADERS.length - 1 ? 'border-b-0' : ''}`}
              >
                
                <div className={`col-span-1 font-display text-4xl ${i === 0 ? 'text-fifa-orange' : 'text-uw-dark/40'}`}>
                  {leader.rank}
                </div>
                
                <div className="col-span-1 md:col-span-2 text-5xl drop-shadow-md group-hover:scale-110 transition-transform origin-left">
                  {leader.flag}
                </div>
                
                <div className="col-span-2 md:col-span-4 font-mono font-bold text-lg md:text-xl relative">
                  {leader.address}
                  {i === 0 && <span className="ml-4 inline-block bg-fifa-orange text-white text-[10px] uppercase px-2 py-1 font-sans font-bold -translate-y-1 border border-uw-dark shadow-[2px_2px_0_#111] animate-pulse">Current Leader</span>}
                </div>
                
                <div className={`col-span-1 md:col-span-3 text-left md:text-right font-display text-4xl md:text-5xl ${i === 0 ? 'text-fifa-red drop-shadow-[2px_2px_0_var(--color-fifa-lime)]' : 'text-uw-dark'}`}>
                  {leader.score}
                </div>
                
                <div className="col-span-1 md:col-span-2 text-right font-mono font-bold">
                  <span className="text-xl px-2 py-1 bg-white border-2 border-uw-dark shadow-[2px_2px_0_#111] mr-2 inline-block">{leader.nfts}</span> 
                  <span className="text-xs text-uw-dark/60 uppercase tracking-widest font-black">NFTs</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
