import React from 'react';
import { CHARACTERS } from '../constants';
import { TRANSLATIONS, Language } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface TwinIdentityProps {
  language: Language;
}

const TwinIdentity: React.FC<TwinIdentityProps> = ({ language }) => {
  const t = TRANSLATIONS[language].identity;
  const headerRef = useReveal({ y: 20 });
  const gridRef = useReveal({ y: 50, stagger: 0.3 });
  const synergyRef = useReveal({ y: 30, delay: 0.5 });

  return (
    <section className="py-24 space-y-16">
      <div ref={headerRef} className="text-center space-y-4">
        <h2 className="text-5xl font-black italic tracking-tighter uppercase">{t.headline}</h2>
        <p className="text-slate-500 text-lg uppercase tracking-widest font-bold">{t.sub}</p>
      </div>

      <div ref={gridRef} className="grid md:grid-cols-2 gap-8">
        {CHARACTERS.map((char) => (
          <div 
            key={char.id}
            className={`group relative overflow-hidden rounded-[40px] p-10 transition-all duration-500 border border-white/5 ${
              char.id === 'maddy' 
                ? 'hover:bg-pink-500/5 hover:border-pink-500/20' 
                : 'hover:bg-blue-500/5 hover:border-blue-500/20'
            }`}
          >
            <div className="relative z-10 flex flex-col h-full justify-between space-y-8">
              <div>
                <span className={`text-sm font-black uppercase tracking-widest ${char.id === 'maddy' ? 'text-pink-500' : 'text-blue-500'}`}>
                  {char.role}
                </span>
                <h3 className="text-5xl font-black mt-2 text-white">{char.name}</h3>
              </div>
              
              <div className="space-y-4">
                <p className="text-slate-400 text-lg leading-relaxed">
                  {char.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {char.traits.map(trait => (
                    <span key={trait} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-bold text-white/70">
                      #{trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Immagine di sfondo */}
            <div className="absolute right-0 bottom-0 w-2/3 h-2/3 opacity-10 grayscale group-hover:grayscale-0 group-hover:opacity-30 transition-all duration-700 transform translate-x-10 translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0">
                <img 
                  src={char.image} 
                  alt={char.name} 
                  className="w-full h-full object-cover rounded-tl-[100px]"
                />
            </div>
          </div>
        ))}
      </div>

      <div ref={synergyRef} className="glass-panel p-12 rounded-[40px] text-center border-dashed border-2 border-white/10">
        <h4 className="text-3xl font-black mb-4 uppercase">{t.synergyTitle}</h4>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          {t.synergyDesc}
        </p>
      </div>
    </section>
  );
};

export default TwinIdentity;