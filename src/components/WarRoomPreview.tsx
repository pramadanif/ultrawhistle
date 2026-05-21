import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function WarRoomPreview() {
  const [timeLeft, setTimeLeft] = useState(47);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 59));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="war-room" className="bg-uw-dark text-white py-24 px-6 lg:px-12 relative overflow-hidden border-b-8 border-uw-dark shadow-[inset_0px_20px_40px_rgba(0,0,0,0.5)]">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(var(--color-fifa-lime) 1px, transparent 1px), linear-gradient(90deg, var(--color-fifa-lime) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-fifa-purple/15 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
        
        <motion.div 
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: 'spring' }}
        >
          <h2 className="font-display text-8xl md:text-[120px] uppercase leading-[0.85] tracking-tighter mb-8 drop-shadow-[4px_4px_0_var(--color-fifa-purple)]">
            THE BATTLE IS<br/>
            <span className="text-fifa-lime drop-shadow-[0_0_12px_rgba(196,255,0,0.4)]">HAPPENING</span><br/>
            RIGHT NOW
          </h2>
          <div className="font-mono text-lg text-white/90 max-w-xl mx-auto lg:mx-0 mb-12 border-l-4 border-fifa-lime pl-6 glass-panel py-4 pr-4 border-y border-r border-[#ffffff10]">
            Join thousands of fans staking their conviction in real-time. The X Layer network is processing every pulse of the match.
          </div>
          <button className="bg-fifa-red text-white font-display uppercase tracking-widest text-3xl px-12 py-6 border-4 border-uw-dark hover:bg-fifa-lime hover:text-uw-dark transition-all w-full md:w-auto shadow-[8px_8px_0_#111111] hover:shadow-[12px_12px_0_var(--color-fifa-blue)] active:-translate-y-1 relative overflow-hidden group/btn">
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500 pointer-events-none" style={{ transform: 'skewX(-20deg)' }}></div>
            <span className="relative z-10 group-hover/btn:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">ENTER THE WAR ROOM</span>
          </button>
        </motion.div>

        {/* Mock UI Card */}
        <motion.div 
          className="w-full lg:w-[600px] bg-white/5 backdrop-blur-3xl border-4 border-fifa-lime p-1 shadow-[16px_16px_0_var(--color-fifa-red)] relative overflow-hidden group"
          initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring' }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="absolute -inset-2 bg-fifa-lime opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-700 rounded-full pointer-events-none"></div>

          <div className="bg-[#18181B]/90 border border-white/10 p-6 md:p-8 h-full flex flex-col relative z-10">
          
            <div className="flex justify-between items-end mb-8 border-b-2 border-white/10 pb-4">
              <div>
                <div className="font-mono text-xs font-bold text-fifa-lime tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-fifa-lime shadow-[0_0_8px_var(--color-fifa-lime)]"></span> X LAYER NETWORK
                </div>
                <div className="font-display text-3xl uppercase tracking-wide drop-shadow-sm">Global Pool</div>
              </div>
              <div className="text-right">
                <div className="font-display text-uw-dark bg-fifa-lime px-3 py-1 text-xl animate-pulse inline-block mb-1 shadow-[2px_2px_0_#111]">LIVE</div>
                <div className="font-mono text-xs tracking-widest font-bold text-white/60 block mt-1">1,247 TX / sec</div>
              </div>
            </div>

            {/* Countdown */}
            <div className="bg-fifa-red/10 border-2 border-fifa-red p-4 mb-10 flex items-center justify-between shadow-[inset_0_0_20px_rgba(255,0,34,0.3)] backdrop-blur-sm">
              <span className="font-sans font-black text-fifa-red uppercase tracking-widest text-sm flex items-center gap-3">
                <span className="w-3 h-3 bg-fifa-red animate-ping shadow-[0_0_12px_var(--color-fifa-red)]" />
                Momentum Window
              </span>
              <span className="font-mono text-3xl font-bold text-white drop-shadow-[0_0_15px_var(--color-fifa-red)]">00:{timeLeft.toString().padStart(2, '0')}</span>
            </div>

            {/* Bars */}
            <div className="space-y-6">
              {[
                { flag: '🇫🇷', name: 'FRANCE', val: '84%', color: 'from-fifa-purple to-fifa-blue' },
                { flag: '🇦🇷', name: 'ARGENTINA', val: '72%', color: 'from-fifa-orange to-fifa-red' },
                { flag: '🇧🇷', name: 'BRAZIL', val: '65%', color: 'from-fifa-lime to-fifa-mint' },
                { flag: '󠁥󠁮󠁧󠁿', name: 'ENGLAND', val: '51%', color: 'from-white to-gray-400' },
                { flag: '🇩🇪', name: 'GERMANY', val: '48%', color: 'from-gray-500 to-[#111111]' },
              ].map((team, i) => (
                <div key={i} className="flex items-center gap-4 group/row cursor-pointer">
                  <div className="text-2xl w-8 text-center origin-center group-hover/row:scale-125 transition-transform">{team.flag}</div>
                  <div className="font-display text-lg w-24 truncate tracking-wider group-hover/row:text-fifa-lime transition-colors">{team.name}</div>
                  <div className="flex-1 h-4 bg-black border border-white/20 overflow-hidden relative shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: team.val }}
                      transition={{ duration: 1.5, delay: i * 0.1, ease: 'easeOut' }}
                      viewport={{ once: true }}
                      className={`h-full bg-gradient-to-r ${team.color} opacity-90 group-hover/row:opacity-100 group-hover/row:brightness-125 transition-all`}
                    />
                    {/* Tick marks */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iOSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTAgMEwxMCA5IiBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIwLjIiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')]"></div>
                  </div>
                  <div className="font-mono text-sm font-bold text-right w-12 text-white/50 group-hover/row:text-fifa-lime group-hover/row:drop-shadow-[0_0_5px_var(--color-fifa-lime)] transition-colors">{team.val}</div>
                </div>
              ))}
            </div>

            {/* Waveform visualizer mock */}
            <div className="mt-10 pt-6 border-t-2 border-white/10 relative">
              <div className="absolute inset-0 bg-fifa-lime opacity-5 blur-xl pointer-events-none"></div>
              <div className="font-mono text-xs font-bold text-white/50 mb-2 tracking-widest flex justify-between relative z-10">
                <span>CCI WAVEFORM</span>
                <span className="text-fifa-lime drop-shadow-[0_0_8px_var(--color-fifa-lime)]">STABLE</span>
              </div>
              <div className="h-16 flex items-end gap-[2px] overflow-hidden opacity-90 relative z-10">
                 {Array.from({length: 50}).map((_, i) => (
                    <motion.div
                      key={i}
                      className={`flex-1 ${i % 3 === 0 ? 'bg-fifa-red' : i % 2 === 0 ? 'bg-fifa-purple' : 'bg-fifa-lime'}`}
                      animate={{ height: [`${Math.random() * 20 + 20}%`, `${Math.random() * 80 + 20}%`, `${Math.random() * 20 + 20}%`] }}
                      transition={{ duration: Math.random() * 1.5 + 0.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                 ))}
              </div>
            </div>
            
          </div>
        </motion.div>

      </div>
    </section>
  );
}
