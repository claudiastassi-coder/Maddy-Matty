import React from 'react';
import { TRANSLATIONS, Language } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface HeroProps {
  onChatClick: () => void;
  onStoriesClick: () => void;
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ onChatClick, onStoriesClick, language }) => {
  const t = TRANSLATIONS[language].hero;
  const revealRef = useReveal({ y: 30, stagger: 0.15, duration: 1.2 });

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden rounded-[40px] mb-24">
      {/* Dynamic Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950/60"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div ref={revealRef} className="relative z-10 text-center px-4 max-w-5xl flex flex-col items-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-black uppercase tracking-[0.2em]">
          {t.tag}
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none text-white mb-4">
          MADDY <span className="gradient-text italic">&</span> MATTY
        </h1>

        {/* Logo ufficiale Madeddis */}
        <div className="mb-8 animate-in fade-in zoom-in duration-1000 delay-300">
          <img 
            src="/Logo Scontornato.png" 
            alt="Maddy & Matty Official Logo" 
            className="w-48 md:w-72 h-auto object-contain drop-shadow-[0_10px_30px_rgba(236,72,153,0.3)]"
          />
        </div>

        <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          {t.sub}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
          <button 
            onClick={onChatClick}
            className="w-full sm:w-auto px-10 py-5 rounded-full bg-pink-600 hover:bg-pink-500 text-white font-black text-xl shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all hover:scale-105 active:scale-95"
          >
            {t.ctaChat}
          </button>
          <button 
            onClick={onStoriesClick}
            className="w-full sm:w-auto px-10 py-5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white font-black text-xl transition-all"
          >
            {t.ctaStories}
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <i className="fas fa-chevron-down text-white text-2xl"></i>
      </div>
    </section>
  );
};

export default Hero;