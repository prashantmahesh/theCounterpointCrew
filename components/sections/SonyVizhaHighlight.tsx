import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const photos = ['/highlights/sony-vizha-1.webp', '/highlights/sony-vizha-2.webp'];

const SonyVizhaHighlight: React.FC = () => {
  const [photo, setPhoto] = useState(0);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (video.current) video.current.playbackRate = 0.75;
    if (playing) {
      video.current?.play().catch(() => setPlaying(false));
    } else {
      video.current?.pause();
    }
  }, [playing]);

  return (
    <section id="sony-vizha" aria-labelledby="sony-vizha-title" className="relative isolate overflow-hidden px-6 py-24 md:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <video ref={video} muted loop playsInline preload="metadata" poster={photos[0]} className="h-full w-full object-cover object-[60%_50%]">
          <source src="/highlights/sony-vizha.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-slate-900/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-slate-900/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-center">
        <div className="w-full md:w-1/2 space-y-6">
          <p className="text-xs font-bold uppercase tracking-widest text-pastel-pink">On Stage</p>
          <h2 id="sony-vizha-title" className="text-4xl md:text-5xl font-serif font-bold leading-tight">A moment to remember</h2>
          <p className="text-xl text-white font-medium">Sony Vizha Launch</p>
          <p className="text-lg leading-relaxed text-slate-200">The Counterpoint Crew shared the stage with A. R. Rahman and the Sunshine Orchestra at the launch of Sony Vizha.</p>
          <button type="button" onClick={() => setPlaying(value => !value)} aria-label={playing ? 'Pause background video' : 'Play background video'} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-slate-900/50 px-4 py-2 text-sm hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? 'Pause background' : 'Play background'}
          </button>
        </div>
        <div className="w-full md:w-1/2" role="region" aria-label="Sony Vizha launch photos" aria-roledescription="carousel">
          <div className="overflow-hidden rounded-2xl border border-white/20 shadow-2xl bg-slate-900">
            <img src={photos[photo]} alt={`Sony Vizha launch with A. R. Rahman, the choir and orchestra — photo ${photo + 1}`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </div>
          <div className="mt-4 flex items-center justify-center gap-5">
            <button type="button" aria-label="Previous launch photo" onClick={() => setPhoto((photo + photos.length - 1) % photos.length)} className="rounded-full border border-white/30 bg-slate-900/60 p-3 hover:bg-slate-800"><ChevronLeft size={20} /></button>
            <span aria-live="polite" className="text-sm text-slate-200">{photo + 1} / {photos.length}</span>
            <button type="button" aria-label="Next launch photo" onClick={() => setPhoto((photo + 1) % photos.length)} className="rounded-full border border-white/30 bg-slate-900/60 p-3 hover:bg-slate-800"><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SonyVizhaHighlight;
