import React from 'react';
import { motion } from 'motion/react';

const STEPS = [
  {
    num: "01",
    title: "JOIN YOUR NATION'S WAR ROOM",
    desc: "Connect your wallet on X Layer and swear allegiance. Your conviction adds to the national pool momentum.",
    color: "bg-fifa-purple text-white"
  },
  {
    num: "02",
    title: "STAKE YOUR CONVICTION",
    desc: "Every 5 minutes, Momentum Windows open. Stake your tokens on live match outcomes and team performance metrics.",
    color: "bg-fifa-blue text-fifa-lime"
  },
  {
    num: "03",
    title: "EARN YOUR LEGEND NFT",
    desc: "Accuracy yields Legacy Score. Top the leaderboards to permanently mint your conviction onto the blockchain as a Soulbound Legend NFT.",
    color: "bg-fifa-mint text-uw-dark"
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#F4F4F5] py-24 px-6 lg:px-12 text-uw-dark border-b-8 border-uw-dark">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="font-display text-8xl md:text-[120px] uppercase leading-none mb-16 tracking-tight text-center md:text-left drop-shadow-[4px_4px_0_rgba(0,0,0,0.1)] relative z-10"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: 'spring', bounce: 0.2 }}
        >
          HOW WE <br/> <span className="text-fifa-red inline-block drop-shadow-[5px_5px_0_var(--color-fifa-lime)]">DOMINATE</span>
        </motion.h2>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 border-t-4 border-l-4 border-uw-dark relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
        >
          {STEPS.map((step, i) => (
            <motion.div 
              key={i} 
              className={`flex flex-col relative p-8 md:p-12 border-r-4 border-b-4 border-uw-dark ${step.color} group overflow-hidden`}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 15 } }
              }}
              whileHover={{ scale: 1.02, zIndex: 20 }}
              transition={{ type: 'spring', bounce: 0.4 }}
            >
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 pointer-events-none z-0"></div>
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none mix-blend-overlay">
                {i === 2 && <div className="absolute inset-0 spike-bg"></div>}
              </div>
              
              {/* Ghost Number */}
              <motion.div 
                className={`absolute top-4 left-4 font-display text-[80px] leading-none ${i === 1 ? 'text-outline-cyan' : 'text-outline-ghost'} opacity-30 z-0 pointer-events-none mix-blend-overlay`}
                whileHover={{ scale: 1.2, rotate: -5 }}
                transition={{ type: 'spring' }}
              >
                {step.num}
              </motion.div>
              
              <div className="mt-16 z-10 flex-1 group-hover:-translate-y-2 transition-transform duration-300">
                <h3 className="font-display text-4xl uppercase tracking-widest mb-4">
                  {step.title}
                </h3>
                
                <p className={`font-mono text-base font-bold leading-relaxed ${i === 1 ? 'text-fifa-lime' : (i === 0 ? 'text-white/90' : 'text-uw-dark/80')}`}>
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
