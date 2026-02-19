import React from 'react';
import { TRANSLATIONS, Language } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface AboutTwinsProps {
  onDiscoverTraits: () => void;
  language: Language;
}

const AboutTwins: React.FC<AboutTwinsProps> = ({ onDiscoverTraits, language }) => {
  const t = TRANSLATIONS[language].about;
  const imageRef = useReveal({ y: 40, duration: 1.2 });
  const contentRef = useReveal({ y: 30, stagger: 0.2, delay: 0.2 });

  return (
    <section className="py-24 grid lg:grid-cols-2 gap-16 items-center">
      <div ref={imageRef} className="relative group">
        <div className="absolute -inset-4 bg-gradient-to-tr from-pink-500 to-violet-600 rounded-[50px] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative aspect-square rounded-[50px] overflow-hidden border-2 border-white/10 shadow-2xl bg-slate-900">
          <img 
            src="https://yt3.ggpht.com/2q3Lua8jm4X-7AD934XK8zlKJJ30VsUhqrOoI5NCVcF_zAI1QCYYa777H1jsbyXejjytg0qJmSj3=s800-c-fcrop64=1,2aab0000d555ffff-rw-nd-v1" 
            alt="Maddy and Matty Madeddis Official Hub" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
          />
        </div>
        <div className="absolute -bottom-6 -right-6 bg-slate-900 border border-white/10 p-6 rounded-3xl shadow-xl z-10">
          <p className="text-pink-500 font-black italic text-xl">OFFICIAL HUB</p>
        </div>
      </div>
      <div ref={contentRef} className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-5xl font-black tracking-tighter leading-none italic uppercase">{t.headline}</h2>
          <p className="text-2xl text-pink-500 font-black tracking-widest uppercase">{t.tag}</p>
        </div>
        <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-medium">
          <p>{t.p1}</p>
          <p>{t.p2}</p>
        </div>
        <button 
          onClick={onDiscoverTraits}
          className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-black hover:bg-white hover:text-slate-950 transition-all group"
        >
          {t.cta} <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
        </button>
      </div>
    </section>
  );
};

export default AboutTwins;