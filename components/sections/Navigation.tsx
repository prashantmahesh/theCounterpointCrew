import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.getElementById('mobile-menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 py-4 md:py-6 flex justify-between items-center pointer-events-none print:absolute print:bg-transparent print:pointer-events-auto">
      <div className="bg-black/30 backdrop-blur-md px-4 md:px-6 py-2 md:py-3 rounded-full border border-white/10 pointer-events-auto flex gap-3 md:gap-6 items-center print:bg-transparent print:border-none print:px-0">
        <a href="#" onClick={() => setMenuOpen(false)} className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
          <img 
            src="/logo/logo-white.png" 
            alt="The Counterpoint Crew" 
            className="h-10 md:h-12 w-auto"
          />
        </a>
        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(open => !open)}
          className="md:hidden print:hidden flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pastel-pink"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className="h-4 w-[1px] bg-white/20 print:hidden hidden md:block"></div>
        <div className="hidden md:flex gap-4 text-xs font-medium text-slate-300 print:text-slate-400">
          <a href="#about" className="hover:text-white hover:glow-text transition-colors">About Us</a>
          <a href="#team" className="hover:text-white hover:glow-text transition-colors">Team</a>
          <a href="#gallery" className="hover:text-white hover:glow-text transition-colors">Gallery</a>
          <a href="#events" className="hover:text-white hover:glow-text transition-colors">Events</a>
        </div>
      </div>
      <a href="#contact" onClick={() => setMenuOpen(false)} className="pointer-events-auto bg-pastel-pink text-slate-900 px-4 md:px-6 py-2 md:py-3 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_20px_rgba(252,231,243,0.3)] print:hidden whitespace-nowrap">
        Contact us
      </a>
      {menuOpen && (
        <div id="mobile-navigation" className="md:hidden print:hidden pointer-events-auto absolute top-full left-4 right-4 rounded-2xl border border-white/15 bg-slate-950/95 backdrop-blur-md p-2 shadow-2xl">
          {[
            ['#about', 'About Us'],
            ['#team', 'Team'],
            ['#gallery', 'Gallery'],
            ['#events', 'Events'],
          ].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pastel-pink">{label}</a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;

