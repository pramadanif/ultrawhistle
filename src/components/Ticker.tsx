import React from 'react';
import { motion } from 'motion/react';

const TICKER_ITEMS = [
  "🇧🇷 Brazil War Room: 12,400 conviction tokens staked",
  "⚡ 3,847 transactions on X Layer today",
  "🏆 Argentina fans are leading the Legacy Score",
  "🔴 LIVE: France vs Germany — Momentum Window OPEN",
  "🏴󠁧󠁢󠁥󠁮󠁧󠁿 England War Room defending against surge",
  "💎 42 New Legend NFTs minted block 8,391,002"
];

export function Ticker() {
  return (
    <div className="w-full bg-fifa-blue border-y-4 border-fifa-lime text-fifa-mint py-1 overflow-hidden flex items-center shadow-[0_4px_0_#111111] z-10 relative">
      <motion.div 
        className="flex gap-12 items-center font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {/* Duplicate items for seamless looping */}
        {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <React.Fragment key={i}>
            <span>{item}</span>
            <span className="text-fifa-lime text-lg font-black">///</span>
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}
