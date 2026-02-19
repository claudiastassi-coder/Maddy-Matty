import React from 'react';
import { TRANSLATIONS, Language } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface GalleryProps {
  language: Language;
}

const GALLERY_IMAGES = [
  {
    url: 'https://yt3.ggpht.com/Giqp7_CykoyeOK4YZzieiDLCHsDqSm76WMmBMRpZMkjM_jKagAtyBXce0OufEVqXnWY2tI4ltEHPpg=s722-c-fcrop64=1,2a6e0000d591ffff-rw-nd-v1',
    title: 'Maddy & Matty Official',
    tag: 'Official Drop'
  },
  {
    url: 'https://images.unsplash.com/photo-1543269664-76bc3997d9ea?q=80&w=800&auto=format&fit=crop',
    title: 'Studio Vibes',
    tag: 'Behind the Scenes'
  },
  {
    url: 'https://images.unsplash.com/photo-1551817670-15242393c001?q=80&w=800&auto=format&fit=crop',
    title: 'Twin Power',
    tag: 'Creativity'
  },
  {
    url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop',
    title: 'The Crew',
    tag: 'Community'
  }
];

const Gallery: React.FC<GalleryProps> = ({ language }) => {
  const t = TRANSLATIONS[language].gallery;
  const headerRef = useReveal({ y: 20 });
  const gridRef = useReveal({ y: 40, stagger: 0.2 });

  return (
    <section className="py-12 space-y-16 animate-in fade-in duration-700">
      <div ref={headerRef} className="text-center space-y-4">
        <h2 className="text-6xl font-black italic tracking-tighter uppercase gradient-text">{t.headline}</h2>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">{t.sub}</p>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
        {GALLERY_IMAGES.map((img, idx) => (
          <div 
            key={idx} 
            className="group relative aspect-square rounded-[50px] overflow-hidden bg-slate-900 border-2 border-white/5 hover:border-pink-500/50 transition-all duration-700 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]"
          >
            <img 
              src={img.url} 
              alt={img.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
              <span className="text-pink-500 font-black text-xs uppercase tracking-[0.3em] mb-3">{img.tag}</span>
              <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">{img.title}</h3>
              <button className="mt-6 w-fit px-8 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-slate-950 transition-all">
                {t.viewImage}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;