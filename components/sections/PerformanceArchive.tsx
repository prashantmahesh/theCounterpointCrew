import React from 'react';
import { Play, Calendar } from 'lucide-react';

interface Performance {
  title: string;
  description: string;
  imageAlt: string;
  imageSrc?: string;
  reelId?: string;
}

interface Show {
  date: string;
  title: string;
  location: string;
  ticketLink?: string;
  altTicketLink?: string;
  badge?: string;
  past?: boolean;
}

interface PerformanceArchiveProps {
  performances: Performance[];
  upcomingShows: Show[];
  onOpenModal: (reelId: string) => void;
}

const PerformanceArchive: React.FC<PerformanceArchiveProps> = ({ performances, upcomingShows, onOpenModal }) => {
  const upcoming = upcomingShows.filter(s => !s.past);
  const pastShows = upcomingShows.filter(s => s.past);

  // Map performance titles to cover art images
  const coverArtMap: { [key: string]: string } = {
    'Santhoshakke': '/reel/santhoshakke.jpeg',
    'Sangathil': '/reel/sangathil.jpeg',
    'Meri Maa': '/reel/merimaa.jpeg',
    'Ave Maria': '/reel/avemaria.jpeg'
  };

  return (
    <>
    <section id="events" className="relative isolate flex flex-col overflow-hidden border-t border-white/10 bg-slate-950 xl:aspect-[3/2] print:bg-slate-900 print:border-slate-800">
      <div className="relative order-2 xl:absolute xl:inset-0 xl:-z-10 print:hidden" aria-hidden="true">
        <img src="/pictures/archive-bandstand-backdrop.webp" alt="" className="w-full aspect-[3/2] xl:h-full object-contain object-center" loading="lazy" />
        <div className="absolute inset-0 bg-slate-950/60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-transparent to-slate-950/50"></div>
      </div>
      <div className="order-1 w-full max-w-7xl mx-auto px-6 pt-8 pb-6">
        <div className="flex flex-wrap justify-between items-end gap-6 mb-5">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-2 print:text-white">Performance Archive</h3>
            <p className="text-slate-300 text-sm">Watch our Instagram reels</p>
          </div>

        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 xl:absolute xl:inset-x-6 xl:top-1/2 xl:-translate-y-1/2 xl:max-w-7xl xl:mx-auto">
          {/* Instagram Reel Cards */}
          {performances && performances.length > 0 && performances.map((perf, i) => {
            if (!perf.reelId) return null;
            
            const coverArt = perf.imageSrc || coverArtMap[perf.title] || null;
            
            return (
              <button 
                key={`reel-${i}`}
                onClick={() => onOpenModal(perf.reelId!)}
                className="group relative aspect-[9/16] overflow-hidden rounded-xl bg-gradient-to-br from-pastel-pink/20 to-pastel-blue/20 border border-white/10 hover:border-pastel-pink/50 transition-all duration-300 cursor-pointer"
              >
                {/* Cover Art Image */}
                {coverArt && (
                  <img 
                    src={coverArt} 
                    alt={perf.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 bg-slate-800/50"></div>
                <div className="relative h-full flex flex-col items-center justify-center p-4 text-center z-10">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-pastel-pink transition-all duration-300">
                    <Play size={25} fill="white" className="ml-1 text-white" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-white mb-2">{perf.title}</h4>
                  <p className="hidden sm:block text-xs text-slate-300 mb-3">{perf.description}</p>
                  <span className="text-[10px] text-pastel-pink font-bold uppercase tracking-widest">Watch on Instagram</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              </button>
            );
          })}
          
        </div>

      </div>
    </section>
    <section aria-label="Show calendar" className="bg-slate-950 border-t border-white/10 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {pastShows.length > 0 && (
          <div className="">
            <h4 className="text-sm font-serif font-bold text-slate-300 mb-4 uppercase tracking-wider">Past Independent Shows</h4>
            <ul className="flex flex-wrap gap-x-8 gap-y-4">
              {pastShows.map((show, i) => (
                <li key={i} className="border-l-2 border-white/10 pl-3">
                  <div className="text-xs text-slate-300">{show.date}</div>
                  <div className="text-sm text-slate-300">{show.title}</div>
                </li>
              ))}
            </ul>
          </div>
        )}
          <aside className="mt-6 text-sm text-slate-200">
            <h4 className="flex items-center gap-2 text-white font-semibold mb-1"><Calendar size={16} className="text-pastel-blue" />Upcoming Shows</h4>
            {upcoming.length === 0 ? <p>No shows on the calendar just yet, but stay tuned for our next performance!</p> : upcoming.map(show => (
              <p key={show.title + show.date} className="mt-2">{show.date}, {show.title}{show.ticketLink && <a href={show.ticketLink} target="_blank" rel="noopener noreferrer" className="text-pastel-pink ml-2 underline">Book tickets</a>}</p>
            ))}
          </aside>
      </div>
    </section>
    </>
  );
};

export default PerformanceArchive;
