import React from 'react';
import { JaggedShapes } from './JaggedShapes';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-fifa-purple/90 backdrop-blur-md border-b-4 border-uw-dark overflow-hidden h-[100px] flex items-center shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
      <div className="absolute inset-0 noise-overlay opacity-[0.05] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 h-full flex items-center justify-between relative z-10 w-full max-w-7xl">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-12 h-12 bg-uw-dark flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-[4px_4px_0_var(--color-fifa-lime)] group-hover:shadow-[4px_4px_0_var(--color-fifa-mint)]">
            <svg className="w-8 h-8 text-fifa-lime" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11 2L9 9H2L8 14L6 21L12 17L18 21L16 14L22 9H15L13 2H11Z" />
            </svg>
          </div>
          <div className="font-display text-4xl text-white uppercase tracking-tight ml-4 mt-2 group-hover:text-fifa-lime transition-colors">
            Ultra<span className="text-fifa-lime drop-shadow-[2px_2px_0_#111]">Whistle</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 font-sans font-black text-sm tracking-[0.1em] text-white uppercase">
          <a href="#war-room" className="text-fifa-lime border-b-4 border-fifa-lime pb-1 drop-shadow-md">War Room</a>
          <a href="#how-it-works" className="border-b-4 border-transparent hover:border-fifa-lime hover:text-fifa-lime pb-1 transition-all">How it Works</a>
          <a href="#legend-nfts" className="border-b-4 border-transparent hover:border-fifa-lime hover:text-fifa-lime pb-1 transition-all">Legend NFTs</a>
          <a href="#leaderboard" className="border-b-4 border-transparent hover:border-fifa-lime hover:text-fifa-lime pb-1 transition-all">Leaderboard</a>
          <a href="#docs" className="border-b-4 border-transparent hover:border-fifa-lime hover:text-fifa-lime pb-1 transition-all">Docs</a>
        </nav>

        {/* CTA */}
        <button className="bg-fifa-lime text-uw-dark font-sans font-black uppercase tracking-wider px-8 py-3 border-4 border-uw-dark shadow-[4px_4px_0_#111111] hover:bg-uw-dark hover:text-white hover:shadow-[6px_6px_0_var(--color-fifa-lime)] hover:-translate-y-1 transition-all">
          Connect Wallet
        </button>
      </div>
    </header>
  );
}
