import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import TwinIdentity from './components/TwinIdentity';
import SocialHub from './components/SocialHub';
import ChatInterface from './components/ChatInterface';
import AboutTwins from './components/AboutTwins';
import FeaturedContent from './components/FeaturedContent';
import CommunityCTA from './components/CommunityCTA';
import Gallery from './components/Gallery';
import MagicWand from './components/MagicWand';
import { AppView } from './types';
import { gemini } from './services/geminiService';
import { TRANSLATIONS, Language } from './data/translations';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [language, setLanguage] = useState<Language>('it');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const renderHome = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <Hero 
        onChatClick={() => setCurrentView(AppView.CHAT)} 
        onStoriesClick={() => setCurrentView(AppView.STORIES)} 
        language={language}
      />
      <AboutTwins onDiscoverTraits={() => setCurrentView(AppView.CHARACTERS)} language={language} />
      <TwinIdentity language={language} />
      <FeaturedContent />
      <SocialHub language={language} />
      <CommunityCTA onChatClick={() => setCurrentView(AppView.CHAT)} onStoriesClick={() => setCurrentView(AppView.STORIES)} language={language} />
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case AppView.HOME: return renderHome();
      case AppView.CHAT: return <ChatInterface language={language} />;
      case AppView.CHARACTERS: return <TwinIdentity language={language} />;
      case AppView.GALLERY: return <Gallery language={language} />;
      case AppView.STORIES: return (
        <div className="py-12 max-w-4xl mx-auto animate-in zoom-in duration-500">
          <div className="text-center mb-12">
             <h2 className="text-6xl font-black tracking-tighter uppercase italic gradient-text">
               {TRANSLATIONS[language].stories.headline}
             </h2>
             <p className="text-slate-500 font-bold mt-4 uppercase tracking-[0.3em] text-[10px]">
               Creative Studio x Gemini 3
             </p>
          </div>
          <CreatorStudio language={language} />
        </div>
      );
      default: return renderHome();
    }
  };

  return (
    <Layout activeView={currentView} setView={setCurrentView} language={language} setLanguage={setLanguage}>
      <MagicWand />
      {renderContent()}
    </Layout>
  );
};

const CreatorStudio = ({ language }: { language: Language }) => {
  const t = TRANSLATIONS[language].stories;
  const [activeTab, setActiveTab] = useState<'script' | 'video'>('script');
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const has = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(has);
      }
    };
    checkKey();
  }, []);

  const handleOpenKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  const handleGenerateScript = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResult('');
    setVideoUrl('');
    try {
      const story = await gemini.generateStory(prompt, language);
      setResult(story);
    } catch (e) {
      setResult("Ops! Lo script è andato perso nel multiverso.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!prompt.trim()) return;
    if (!hasApiKey) {
      handleOpenKey();
      return;
    }

    setLoading(true);
    setResult('');
    setVideoUrl('');
    try {
      const url = await gemini.generateVideo(prompt);
      setVideoUrl(url);
    } catch (e: any) {
      if (e.message === "KEY_RESET_REQUIRED") {
        setHasApiKey(false);
        alert("Chiave API scaduta o non valida. Selezionane una nuova.");
        handleOpenKey();
      } else {
        setResult("Errore nella regia AI: " + e.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-center bg-white/5 p-1.5 rounded-full border border-white/10 max-w-md mx-auto">
        <button 
          onClick={() => setActiveTab('script')}
          className={`flex-1 py-3 px-6 rounded-full font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'script' ? 'bg-pink-600 text-white shadow-lg shadow-pink-500/20' : 'text-slate-500 hover:text-white'}`}
        >
          {t.tabStory}
        </button>
        <button 
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-3 px-6 rounded-full font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'video' ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20' : 'text-slate-500 hover:text-white'}`}
        >
          {t.tabVideo}
        </button>
      </div>

      <div className="glass-panel p-10 rounded-[40px] space-y-8 border-2 border-white/5 shadow-2xl relative overflow-hidden">
        <div className="space-y-4">
          <label className="text-slate-500 font-black uppercase tracking-widest text-[10px] ml-4">{t.label}</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-44 bg-slate-900/40 border border-white/10 rounded-[30px] p-8 focus:outline-none focus:ring-4 focus:ring-pink-500/20 text-white text-xl placeholder-slate-700 font-medium transition-all resize-none"
            placeholder={t.placeholder}
          ></textarea>
        </div>

        {activeTab === 'script' ? (
          <button 
            onClick={handleGenerateScript}
            disabled={loading}
            className="w-full py-7 rounded-[30px] bg-gradient-to-r from-pink-600 to-rose-600 text-white font-black text-2xl hover:shadow-[0_20px_50px_rgba(219,39,119,0.4)] transition-all disabled:opacity-50 transform hover:-translate-y-1 active:scale-95"
          >
            {loading ? <span className="flex items-center justify-center"><i className="fas fa-circle-notch fa-spin mr-3"></i> {t.loading}</span> : <span>{t.btn}</span>}
          </button>
        ) : (
          <div className="space-y-6">
            <button 
              onClick={handleGenerateVideo}
              disabled={loading}
              className="w-full py-7 rounded-[30px] bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-black text-2xl hover:shadow-[0_20px_50px_rgba(139,92,246,0.4)] transition-all disabled:opacity-50 transform hover:-translate-y-1 active:scale-95"
            >
              {loading ? <span className="flex items-center justify-center"><i className="fas fa-film fa-pulse mr-3"></i> {t.loadingVideo}</span> : <span>{t.btnVideo}</span>}
            </button>
            {loading && (
              <div className="text-center p-6 rounded-2xl bg-violet-500/5 border border-violet-500/20">
                <p className="text-xs font-bold text-violet-400 animate-pulse">{t.videoNotice}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {(result || videoUrl) && (
        <div className={`glass-panel p-12 rounded-[50px] border-l-[12px] animate-in slide-in-from-bottom duration-700 shadow-2xl ${activeTab === 'script' ? 'border-pink-500' : 'border-violet-500'}`}>
          <h3 className={`font-black uppercase tracking-[0.2em] text-sm mb-8 ${activeTab === 'script' ? 'text-pink-500' : 'text-violet-500'}`}>
            {activeTab === 'script' ? t.output : 'WB Trailer Preview'}
          </h3>
          
          {result && <p className="text-white text-2xl leading-relaxed italic font-medium whitespace-pre-wrap">"{result}"</p>}
          
          {videoUrl && (
            <div className="space-y-8">
              <video controls autoPlay className="w-full aspect-video rounded-[30px] shadow-2xl border border-white/10" src={videoUrl}></video>
              <div className="flex justify-center">
                 <a href={videoUrl} download="WBStory_Trailer.mp4" className="px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-xs hover:bg-white hover:text-slate-950 transition-all flex items-center">
                   <i className="fas fa-download mr-3"></i> Download Trailer
                 </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;