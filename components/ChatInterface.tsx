
import React, { useState, useRef, useEffect } from 'react';
import { gemini } from '../services/geminiService';
import { Message } from '../types';
import { TRANSLATIONS, Language } from '../data/translations';

interface ChatInterfaceProps {
  language: Language;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ language }) => {
  const t = TRANSLATIONS[language].chat;
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'model',
      text: t.welcome,
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await gemini.sendMessage(input, language);
    
    const modelMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[70vh] glass-panel rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in duration-300">
      <div className="p-6 border-b border-white/10 bg-white/5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex -space-x-3">
            <img src="https://picsum.photos/seed/maddy/100/100" className="w-10 h-10 rounded-full border-2 border-slate-900" alt="M" />
            <img src="https://picsum.photos/seed/matty/100/100" className="w-10 h-10 rounded-full border-2 border-slate-900" alt="M" />
          </div>
          <h2 className="font-black uppercase tracking-tighter italic">WBStory Chat</h2>
        </div>
        <div className="flex items-center text-[10px] font-black uppercase text-green-400 tracking-widest">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
          {t.online}
        </div>
      </div>

      <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-6 py-4 rounded-[30px] shadow-sm ${
              m.role === 'user' 
                ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-tr-none' 
                : 'bg-slate-900/80 text-slate-100 rounded-tl-none border border-white/10'
            }`}>
              <p className="whitespace-pre-wrap leading-relaxed font-medium">{m.text}</p>
              <div className={`text-[10px] mt-2 opacity-50 font-black ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-900/80 px-6 py-4 rounded-[30px] rounded-tl-none border border-white/10 flex space-x-2">
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-white/10 bg-white/5">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.placeholder}
            className="w-full bg-slate-950/50 border border-white/10 rounded-full py-5 pl-8 pr-20 focus:outline-none focus:ring-4 focus:ring-pink-500/20 transition-all text-white placeholder-slate-600 font-medium"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="absolute right-3 w-14 h-14 rounded-full bg-pink-600 text-white flex items-center justify-center hover:bg-pink-500 transition-all disabled:opacity-50 shadow-lg shadow-pink-500/20 active:scale-90"
          >
            <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : 'fa-paper-plane'} text-xl`}></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;