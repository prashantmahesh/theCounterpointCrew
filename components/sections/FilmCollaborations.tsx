import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Film } from 'lucide-react';

const films = [
  { title: 'Kantara', language: 'Kannada', credit: 'Background score', poster: 'kantara' },
  { title: 'Vrushakarma', language: 'Telugu', credit: 'Teaser background score', poster: 'vrushakarma' },
  { title: 'Melody of Mercy', language: 'Hollywood film', credit: 'Background score', poster: 'melody-of-mercy' },
  { title: 'Premada Oorali', language: 'Kannada', credit: 'Background score · The Celebration song', poster: 'premada-oorali' },
  { title: 'Hosajeevana', language: 'Kannada', credit: 'Background score', poster: 'hosajeevana' },
  { title: 'Laxmi Putra', language: 'Kannada', credit: 'Background score', poster: 'laxmi-putra' },
  { title: 'Radha Rukmini Krishna', language: 'Kannada', credit: 'Background score · Radhaikum Kannanukum song', poster: 'rukmini-radha-krishna' },
  { title: 'XY (Maayavan Universe)', language: 'Tamil', credit: 'Background score', poster: 'xy' },
];

const FilmCollaborations: React.FC = () => {
  const slider = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    const track = slider.current;
    if (!track) return;
    const card = track.querySelector('article');
    const distance = (card?.getBoundingClientRect().width ?? 260) + 24;
    track.scrollBy({ left: direction * distance, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <section id="film-collaborations" aria-labelledby="film-collaborations-title" className="bg-slate-900 px-6 py-16 md:py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-pastel-pink text-xs font-bold uppercase tracking-widest mb-3">Our voices on screen</p>
            <h2 id="film-collaborations-title" className="text-3xl md:text-4xl font-serif font-bold mb-4">Film Collaborations</h2>
            <p className="text-slate-300 leading-relaxed">Beyond the concert stage, The Counterpoint Crew brings its collective voice to cinema. From atmospheric background scores to songs of celebration, our choral textures have contributed to stories across Kannada, Telugu, Tamil and international film projects.</p>
          </div>
          <div className="flex gap-3">
            <button type="button" aria-label="Previous film" onClick={() => move(-1)} className="p-3 rounded-full border border-white/20 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ChevronLeft size={20} /></button>
            <button type="button" aria-label="Next film" onClick={() => move(1)} className="p-3 rounded-full border border-white/20 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ChevronRight size={20} /></button>
          </div>
        </div>
        <div ref={slider} role="region" aria-label="Film collaboration posters" tabIndex={0} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pastel-blue">
          {films.map(film => (
            <article key={film.title} className="w-56 md:w-64 shrink-0 snap-start overflow-hidden rounded-xl border border-white/10 bg-slate-800/50">
              <div className="aspect-[2/3] bg-slate-950 flex items-center justify-center">
                {film.poster ? <img src={`/films/${film.poster}.webp`} alt={`${film.title} film poster`} loading="lazy" className="h-full w-full object-contain" /> : <div className="p-6 text-center text-pastel-blue"><Film size={40} className="mx-auto mb-4" /><span className="font-serif text-2xl">{film.title}</span></div>}
              </div>
              <div className="p-5">
                <p className="text-[10px] text-pastel-pink uppercase tracking-widest mb-2">{film.language}</p>
                <h3 className="font-serif text-xl font-bold mb-2">{film.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{film.credit}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FilmCollaborations;
