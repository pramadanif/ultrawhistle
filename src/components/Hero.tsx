import React from 'react';
import { motion } from 'motion/react';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  } as const;

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: 'spring' as const, stiffness: 100, damping: 10 } 
    }
  } as const;

  return (
    <section className="relative w-full bg-white text-uw-dark pt-12 pb-24 overflow-hidden px-6 lg:px-12 border-b-8 border-uw-dark">
      {/* Background grid texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <motion.div 
        className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row items-stretch gap-12 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        
        {/* Left Column: Typographic Collage */}
        <div className="flex-1 flex flex-col justify-center select-none relative pb-12 lg:pb-0">
          <motion.h1 
            className="font-display text-[120px] sm:text-[160px] md:text-[220px] lg:text-[280px] leading-[0.75] uppercase text-mask-bg tracking-tighter italic"
            variants={itemVariants}
          >
            WE<br/>ARE<br/>ONE
          </motion.h1>
          <motion.div 
            className="absolute -bottom-6 -left-4 lg:bottom-12 font-display text-[80px] md:text-[120px] lg:text-[160px] leading-none text-fifa-red mix-blend-multiply opacity-90 -rotate-2 z-20 pointer-events-none drop-shadow-[4px_4px_0_var(--color-fifa-orange)]"
            variants={itemVariants}
            whileHover={{ scale: 1.05, rotate: 0 }}
            transition={{ type: 'spring' }}
          >
            ULTRA<br/>WHISTLE
          </motion.div>
          
          <motion.div 
            className="absolute top-12 right-0 md:right-12 font-sans font-black text-xl bg-uw-dark text-fifa-mint inline-block px-6 py-2 uppercase tracking-widest rotate-3 shadow-[4px_4px_0_var(--color-fifa-lime)] border-2 border-fifa-lime glass-panel backdrop-blur-md"
            variants={itemVariants}
          >
            THE LIVING PULSE ON X LAYER
          </motion.div>
        </div>

        {/* Right Column: Graphic Block */}
        <motion.div 
          className="w-full lg:w-[480px] flex flex-col shrink-0 border-4 border-uw-dark shadow-[16px_16px_0_var(--color-fifa-blue)] bg-uw-dark group relative"
          variants={itemVariants}
        >
          {/* Subtle Glow Behind Block */}
          <div className="absolute -inset-4 bg-fifa-blue opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>

          <div className="bg-fifa-lime aspect-[4/3] p-8 flex flex-col items-center justify-center relative overflow-hidden border-b-4 border-uw-dark z-10">
            {/* Dynamic background shapes */}
             <div className="absolute top-0 w-[200%] h-[200%] concentric-bg opacity-30 group-hover:scale-110 transition-transform duration-1000 ease-out origin-center holo-shimmer mix-blend-overlay"></div>
            
            <div className="flex justify-between items-start w-full absolute top-6 left-6 right-6">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#111] bg-white/50 px-2 py-1 backdrop-blur-sm border border-uw-dark shadow-[2px_2px_0_#111]">Genesis Block</span>
              <span className="w-3 h-3 bg-white rounded-full animate-pulse border-2 border-uw-dark shadow-[0_0_12px_#fff]"></span>
            </div>

            <motion.span 
              className="font-display text-fifa-red text-[200px] leading-none z-10 drop-shadow-[5px_5px_0_#111111]"
              whileHover={{ scale: 1.1, rotate: -2 }}
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              26
            </motion.span>
            <div className="bg-fifa-purple text-fifa-lime font-sans font-black uppercase py-2 px-8 tracking-widest text-xl z-10 -mt-6 rotate-[-4deg] border-2 border-uw-dark shadow-[4px_4px_0_#111]">
              World Cup
            </div>
          </div>
          
          <div className="bg-white p-10 text-uw-dark flex flex-col justify-between items-start self-stretch h-full min-h-[300px] z-10">
             <div className="w-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-4 h-4 bg-fifa-blue border-2 border-uw-dark"></div>
                  <h3 className="font-display tracking-widest text-3xl uppercase text-fifa-blue drop-shadow-[1px_1px_0_rgba(0,0,0,0.1)]">WAR ROOM ACTIVE</h3>
                </div>
                <p className="font-sans font-bold text-base leading-snug text-uw-gray mb-6">
                  Where Fan Conviction Becomes On-Chain Legend. Stake your conviction tokens every 5 minutes to earn exclusive Legend NFTs.
                </p>
                <div className="flex gap-2">
                   <span className="font-mono text-[10px] uppercase bg-fifa-purple text-white px-2 py-1 font-bold border border-uw-dark shadow-[2px_2px_0_var(--color-fifa-lime)]">X-Layer</span>
                   <span className="font-mono text-[10px] uppercase bg-gray-200 text-uw-dark px-2 py-1 font-bold border border-uw-dark shadow-[2px_2px_0_#111]">Mainnet</span>
                </div>
             </div>
             
             <button className="bg-fifa-red text-white font-display text-3xl uppercase tracking-wider w-full py-5 mt-8 hover:bg-uw-dark hover:text-fifa-lime transition-all duration-300 border-2 border-uw-dark shadow-[6px_6px_0_#111111] active:translate-y-1 active:shadow-[2px_2px_0_#111111] flex justify-between items-center px-6 group/btn overflow-hidden relative">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 pointer-events-none"></div>
                <span className="relative z-10 group-hover/btn:drop-shadow-[0_0_8px_var(--color-fifa-lime)] transition-all">ENTER THE BATTLE</span>
                <motion.svg 
                  className="w-8 h-8 relative z-10" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  whileHover={{ x: 5 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </motion.svg>
             </button>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
