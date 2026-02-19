import React from 'react';
import { TRANSLATIONS, Language } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface CommunityCTAProps {
  onChatClick: () => void;
  onStoriesClick: () => void;
  language: Language;
}

const CommunityCTA: React.FC<CommunityCTAProps> = ({ onChatClick, onStoriesClick, language }) => {
  const t = TRANSLATIONS[language].cta;
  const revealRef = useReveal({ y: 60, duration: 1.2 });

  return (
    <section className="py-24">
      <div ref={revealRef} className="relative bg-slate-900 rounded-[50px] p-16 text-center space-y-8 shadow-[0_20px_60px_-15px_rgba(219,39,119,0.5)] overflow-hidden min-h-[500px] flex flex-col justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://yt3.ggpht.com/q3FMbpmWrOTQNeWPXOuS6BYiE7pEoJTBV2oKJ0bq2rlVJCgXu07PoxlCqj2vBlsOfnBGWYIcckJu=s800-c-fcrop64=1,2aab0000d555ffff-rw-nd-v1" 
            alt="Community Hub Background" 
            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-pink-600/60 via-violet-700/60 to-indigo-800/80 backdrop-blur-[2px]"></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-400/20 rounded-full blur-[80px] pointer-events-none"></div>
        
        <div className="relative z-10 space-y-8">
          <h2 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter uppercase leading-none drop-shadow-2xl">
            {t.headline.split(' ').map((word: string, i: number) => (
              <React.Fragment key={i}>
                {word} {i === 1 && <br />}
              </React.Fragment>
            ))}
          </h2>
          <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto font-bold leading-relaxed drop-shadow-lg">
            {t.sub}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
            <button 
              onClick={onChatClick}
              className="px-12 py-6 rounded-full bg-white text-slate-950 font-black text-2xl hover:scale-105 transition-transform active:scale-95 shadow-2xl"
            >
              {t.chatBtn}
            </button>
            <button 
              onClick={onStoriesClick}
              className="px-12 py-6 rounded-full bg-slate-950/40 border-2 border-white/40 text-white font-black text-2xl hover:bg-white/20 transition-all backdrop-blur-sm shadow-xl"
            >
              {t.storyBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityCTA;