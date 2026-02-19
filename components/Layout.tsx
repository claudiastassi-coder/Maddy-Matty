import React, { useState } from 'react';
import { AppView } from '../types';
import Footer from './Footer';
import { TRANSLATIONS, Language } from '../data/translations';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  setView: (view: AppView) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setView, language, setLanguage }) => {
  const t = TRANSLATIONS[language];
  const [showLangs, setShowLangs] = useState(false);

  const langNames: Record<Language, string> = {
    it: 'Italiano',
    en: 'English',
    fr: 'Français',
    es: 'Español',
    de: 'Deutsch',
    zh: '中文'
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => setView(AppView.HOME)}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-violet-500 flex items-center justify-center font-black text-white text-xl transition-transform group-hover:scale-110">
              W
            </div>
            <h1 className="text-2xl font-black tracking-tighter uppercase italic hidden sm:block">
              Maddy <span className="text-pink-500">&</span> Matty
            </h1>
          </div>

          <nav className="hidden md:flex space-x-8">
            {[
              { id: AppView.HOME, label: t.nav.home, icon: 'fa-house' },
              { id: AppView.CHARACTERS, label: t.nav.characters, icon: 'fa-user-group' },
              { id: AppView.CHAT, label: t.nav.chat, icon: 'fa-comments' },
              { id: AppView.STORIES, label: t.nav.stories, icon: 'fa-clapperboard' },
              { id: AppView.GALLERY, label: t.nav.gallery, icon: 'fa-images' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center space-x-2 transition-all duration-300 font-bold uppercase tracking-widest text-[10px] ${
                  activeView === item.id ? 'text-pink-500 scale-105' : 'text-slate-500 hover:text-white'
                }`}
              >
                <i className={`fas ${item.icon}`}></i>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="relative">
            <button 
              onClick={() => setShowLangs(!showLangs)}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-black uppercase flex items-center space-x-2 hover:bg-white/10 transition-colors"
            >
              <i className="fas fa-globe"></i>
              <span>{language}</span>
              <i className={`fas fa-chevron-down text-[10px] transition-transform ${showLangs ? 'rotate-180' : ''}`}></i>
            </button>
            
            {showLangs && (
              <div className="absolute top-full right-0 mt-2 w-40 glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                {Object.keys(langNames).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang as Language);
                      setShowLangs(false);
                    }}
                    className={`w-full text-left px-4 py-3 text-xs font-bold hover:bg-white/5 transition-colors ${language === lang ? 'text-pink-500' : 'text-slate-400'}`}
                  >
                    {langNames[lang as Language]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="container mx-auto px-6 py-12 max-w-6xl">
          {children}
        </div>
      </main>

      {/* Mobile Nav Bar */}
      <div className="md:hidden sticky bottom-0 z-50 glass-panel border-t border-white/10 flex justify-around py-5">
        {[
          { id: AppView.HOME, icon: 'fa-house' },
          { id: AppView.CHARACTERS, icon: 'fa-user-group' },
          { id: AppView.CHAT, icon: 'fa-comments' },
          { id: AppView.STORIES, icon: 'fa-clapperboard' },
          { id: AppView.GALLERY, icon: 'fa-images' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`text-2xl transition-all ${
              activeView === item.id ? 'text-pink-500 scale-125' : 'text-slate-500'
            }`}
          >
            <i className={`fas ${item.icon}`}></i>
          </button>
        ))}
      </div>

      <Footer setView={setView} language={language} />
    </div>
  );
};

export default Layout;