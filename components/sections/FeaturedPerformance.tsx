import React from 'react';
import { Play, Mic } from 'lucide-react';

import { Performance } from '../../types';

interface FeaturedPerformanceProps {
  performance: Performance;
  onOpenModal: (reelId: string) => void;
}

const FeaturedPerformance: React.FC<FeaturedPerformanceProps> = ({ performance, onOpenModal }) => {
  return (
    <section className="relative isolate overflow-hidden py-32 px-6 print:py-12">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <img src="/pictures/featured-backdrop.webp" alt="" className="w-full h-full object-cover object-[50%_65%] -scale-x-100" loading="lazy" />
        <div className="absolute inset-0 bg-slate-900/20"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-slate-900/65 via-slate-900/25 to-slate-900/10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-slate-900/35"></div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <button 
          onClick={() => performance.reelId && onOpenModal(performance.reelId)}
          className="w-full md:w-1/2 relative group cursor-pointer"
          disabled={!performance.reelId}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-pastel-pink to-pastel-blue rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-1000 print:hidden"></div>
          <div className="relative aspect-video bg-slate-800 rounded-2xl overflow-hidden border border-white/10 shadow-2xl print:border-slate-700">
            <img src={performance.imageSrc ?? '/reel/santhoshakke.jpeg'} alt={performance.imageAlt} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" loading="lazy"/>
            <div className="absolute inset-0 flex items-center justify-center print:hidden">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Play size={32} fill="currentColor" className="ml-2"/>
              </div>
            </div>
            {performance.reelId && (
              <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white print:hidden">
                Watch on Instagram
              </div>
            )}
          </div>
        </button>
        
        <div className="w-full md:w-1/2 space-y-8">
          <div className="flex items-center gap-3 text-pastel-pink print:text-pink-400">
            <Mic size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Featured Performance</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight print:text-white">
            {performance.title}
          </h2>
          <p className="text-slate-200 leading-relaxed text-lg print:text-slate-300">
            {performance.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPerformance;

