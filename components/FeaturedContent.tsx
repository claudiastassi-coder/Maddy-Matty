
import React from 'react';

const FeaturedContent: React.FC = () => {
  return (
    <section className="py-24 space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black italic tracking-tighter uppercase">ULTIMO DROP</h2>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Trending Now on YouTube</p>
      </div>
      <div className="relative aspect-video w-full rounded-[40px] overflow-hidden bg-slate-900 border-4 border-white/5 group cursor-pointer shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <img 
          src="https://yt3.ggpht.com/JR_WERrldaYAZ57yCS1k6H2lToMuAxC8mYmAYEoM9Gkb0uGlGyUXFTX9Npcso6970sU86GGz84m2uA=s800-c-fcrop64=1,2ab30000d54cffff-rw-nd-v1" 
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" 
          alt="Video Preview" 
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-28 h-28 rounded-full bg-white text-slate-950 flex items-center justify-center text-4xl shadow-[0_0_50px_rgba(255,255,255,0.4)] group-hover:scale-110 transition-transform">
            <i className="fas fa-play ml-1"></i>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-slate-950 to-transparent">
          <div className="inline-block px-3 py-1 rounded-md bg-red-600 text-white text-[10px] font-black uppercase mb-4">New Release</div>
          <h4 className="text-3xl font-black text-white italic tracking-tighter uppercase">WBStory: Il Ritorno dei Gemelli</h4>
          <div className="flex items-center space-x-6 mt-4 text-slate-300 font-bold text-sm">
            <span><i className="fas fa-eye mr-2 text-pink-500"></i> 450K Views</span>
            <span><i className="fas fa-comment mr-2 text-blue-500"></i> 18K Comments</span>
            <span><i className="fas fa-clock mr-2 text-slate-500"></i> 1 Ora Fa</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedContent;