
import React from 'react';
import { AppView } from '../types';
import { TRANSLATIONS, Language } from '../data/translations';

interface FooterProps {
  setView: (view: AppView) => void;
  language: Language;
}

const Footer: React.FC<FooterProps> = ({ setView, language }) => {
  const t = TRANSLATIONS[language].nav;

  return (
    <footer className="bg-slate-950 py-20 border-t border-white/5 mt-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-violet-500 flex items-center justify-center font-black text-white text-2xl shadow-lg shadow-pink-500/20">W</div>
              <h2 className="text-2xl font-black tracking-tighter uppercase italic">WBStory Universe</h2>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed text-lg font-medium">
              Creatività, IA e community in un unico posto. Join the Crew.
            </p>
          </div>
          
          <div>
            <h4 className="font-black text-white mb-6 uppercase tracking-widest text-[10px]">Naviga</h4>
            <ul className="space-y-4 text-slate-500 font-bold uppercase tracking-widest text-[10px]">
              <li><button onClick={() => setView(AppView.HOME)} className="hover:text-pink-500 transition-colors">{t.home}</button></li>
              <li><button onClick={() => setView(AppView.CHARACTERS)} className="hover:text-pink-500 transition-colors">{t.characters}</button></li>
              <li><button onClick={() => setView(AppView.CHAT)} className="hover:text-pink-500 transition-colors">{t.chat}</button></li>
              <li><button onClick={() => setView(AppView.STORIES)} className="hover:text-pink-500 transition-colors">{t.stories}</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white mb-6 uppercase tracking-widest text-[10px]">Social Mirror</h4>
            <div className="grid grid-cols-2 gap-4 uppercase tracking-widest text-[10px] font-black">
              <a href="https://tiktok.com/@maddymatty" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors">
                <i className="fab fa-tiktok"></i> <span>TikTok</span>
              </a>
              <a href="https://instagram.com/maddymatty" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors">
                <i className="fab fa-instagram"></i> <span>Instagram</span>
              </a>
              <a href="https://youtube.com/@maddymatty" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors">
                <i className="fab fa-youtube"></i> <span>YouTube</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors">
                <i className="fab fa-discord"></i> <span>Discord</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">
          <p>&copy; {new Date().getFullYear()} WBStory Universe.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-slate-400">Privacy</a>
            <a href="#" className="hover:text-slate-400">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
