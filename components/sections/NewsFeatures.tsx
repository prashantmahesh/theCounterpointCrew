import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const features = [
  {
    publication: 'Bangalore Mirror',
    title: 'The art of turning many voices into one',
    description: 'A look inside the Crew’s rehearsals, musical roots and shared love of harmony.',
    href: 'https://bangaloremirror.indiatimes.com/bangalore/others/the-art-of-turning-many-voices-into-one/articleshow/134863710.cms',
  },
  {
    publication: 'The Hindu',
    title: 'The Counterpoint Crew presents Dakshin Diaries',
    description: 'Featuring our Dakshin Diaries performance at Alliance Française de Bangalore.',
    href: 'https://www.thehindu.com/news/cities/bangalore/bengalurus-the-counterpoint-crew-presents-dakshin-diaries-at-alliance-francaise-de-bangalore/article71682448.ece',
  },
];

const NewsFeatures: React.FC = () => (
  <section id="news" aria-labelledby="news-title" className="border-t border-white/10 bg-slate-950 py-16 px-6">
    <div className="max-w-7xl mx-auto">
      <h2 id="news-title" className="text-3xl font-serif font-bold mb-8">News Features</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {features.map(feature => (
          <a key={feature.publication} href={feature.href} target="_blank" rel="noopener noreferrer" className="group p-6 md:p-8 rounded-xl border border-white/10 bg-slate-900 hover:border-pastel-pink/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-pastel-pink">
            <p className="text-xs font-bold uppercase tracking-widest text-pastel-pink mb-3">{feature.publication}</p>
            <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">{feature.description}</p>
            <span className="inline-flex items-center gap-2 text-sm text-pastel-blue">Read the feature<ArrowUpRight size={16} /></span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default NewsFeatures;
