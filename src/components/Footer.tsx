import React from 'react';

export function Footer() {
  return (
    <footer className="bg-uw-dark text-white py-16 px-6 lg:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        <div className="col-span-1 md:col-span-2">
          <div className="font-display text-5xl text-white uppercase tracking-wide mb-4">
            Ultra<span className="text-fifa-lime drop-shadow-[2px_2px_0_#111]">Whistle</span>
          </div>
          <p className="font-mono text-sm text-gray-400 max-w-sm mb-6">
            Powered by conviction, not just capital. The living pulse of the World Cup on X Layer.
          </p>
          <div className="inline-block border border-gray-700 rounded-full px-4 py-2 font-mono text-xs uppercase flex items-center gap-2 max-w-fit">
             <span className="w-2 h-2 rounded-full bg-fifa-lime shadow-[0_0_8px_var(--color-fifa-lime)] animate-pulse"></span>
             Built on X Layer
          </div>
        </div>

        <div>
          <h4 className="font-sans font-bold uppercase tracking-widest text-uw-dark bg-fifa-lime inline-block px-2 py-1 mb-4 text-xs">Protocol</h4>
          <ul className="space-y-3 font-mono text-sm text-gray-400">
            <li><a href="#" className="hover:text-fifa-mint transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-fifa-mint transition-colors">Github</a></li>
            <li><a href="#" className="hover:text-fifa-mint transition-colors">Smart Contracts</a></li>
            <li><a href="#" className="hover:text-fifa-mint transition-colors">Audits</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans font-bold uppercase tracking-widest text-uw-dark bg-fifa-lime inline-block px-2 py-1 mb-4 text-xs">Community</h4>
          <ul className="space-y-3 font-mono text-sm text-gray-400">
            <li><a href="#" className="hover:text-fifa-orange transition-colors">X (Twitter)</a></li>
            <li><a href="#" className="hover:text-fifa-orange transition-colors">Discord</a></li>
            <li><a href="#" className="hover:text-fifa-orange transition-colors">Governance</a></li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center font-mono text-xs text-gray-600">
        <p>© 2026 UltraWhistle. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
