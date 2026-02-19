import React, { useState, useEffect } from 'react';
import { SOCIALS } from '../data/socials';
import { TRANSLATIONS, Language } from '../data/translations';
import { useReveal } from '../hooks/useReveal';
import gsap from 'gsap';

interface SocialHubProps {
  language: Language;
}

interface DynamicFollowers {
  [key: string]: number;
}

const SocialHub: React.FC<SocialHubProps> = ({ language }) => {
  const t = TRANSLATIONS[language].hub;
  const [dynamicFollowers, setDynamicFollowers] = useState<DynamicFollowers | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const headerRef = useReveal({ y: 20 });
  const gridRef = useReveal({ y: 40, stagger: 0.1 });

  useEffect(() => {
    const fetchFollowers = async () => {
      try {
        // Simulated API delay for smooth loading states
        await new Promise(resolve => setTimeout(resolve, 800));
        const response = await fetch('/api/socials');
        if (response.ok) {
          const data = await response.json();
          setDynamicFollowers(data);
        } else {
          // Fallback to null to trigger static defaults
          setDynamicFollowers(null);
        }
      } catch (error) {
        console.error("Failed to fetch social stats:", error);
        setDynamicFollowers(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFollowers();
  }, []);

  const formatCount = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M+';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K+';
    return num.toString();
  };

  const handleShare = async (e: React.MouseEvent, url: string, name: string) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(name);
      setTimeout(() => setCopiedId(null), 2500);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const activePlatforms = SOCIALS.filter(platform => platform.active);

  // Default value if total followers can't be calculated
  const totalFollowersBase = 1200000;
  const currentTotal = dynamicFollowers 
    ? Object.values(dynamicFollowers).reduce((a: number, b: number) => a + (b || 0), 0)
    : totalFollowersBase;

  const getGlowColor = (platformName: string) => {
    const name = platformName.toLowerCase();
    if (name.includes('youtube')) return 'rgba(239, 68, 68, 0.6)';
    if (name.includes('instagram')) return 'rgba(219, 39, 119, 0.6)';
    if (name.includes('tiktok')) return 'rgba(34, 211, 238, 0.5)';
    if (name.includes('facebook')) return 'rgba(37, 99, 235, 0.6)';
    if (name.includes('discord')) return 'rgba(79, 70, 229, 0.6)';
    return 'rgba(255, 255, 255, 0.2)';
  };

  const onHover = (e: React.MouseEvent<HTMLAnchorElement>, platformName: string) => {
    const target = e.currentTarget;
    const glowColor = getGlowColor(platformName);
    
    gsap.to(target, {
      scale: 1.08,
      y: -12,
      duration: 0.5,
      ease: 'power3.out',
      boxShadow: `0 40px 80px -20px ${glowColor}, 0 0 30px 0 ${glowColor.replace('0.6', '0.2')}`,
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      overwrite: 'auto'
    });

    const icon = target.querySelector('.platform-icon');
    if (icon) {
      gsap.to(icon, { scale: 1.25, rotate: 8, duration: 0.6, ease: 'power3.out' });
    }
  };

  const onLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = e.currentTarget;
    gsap.to(target, {
      scale: 1,
      y: 0,
      duration: 0.4,
      ease: 'power3.out',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      overwrite: 'auto'
    });

    const icon = target.querySelector('.platform-icon');
    if (icon) {
      gsap.to(icon, { scale: 1, rotate: 0, duration: 0.4, ease: 'power3.out' });
    }
  };

  return (
    <section id="hub" className="py-24 space-y-16">
      <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="space-y-4">
          <h2 className="text-5xl md:text-6xl font-black italic tracking-tighter uppercase leading-none">
            {t.headline}
          </h2>
          <p className="text-slate-500 text-lg font-bold max-w-md">{t.sub}</p>
        </div>
        <div className="px-8 py-4 rounded-full bg-slate-900/50 border border-white/10 text-white font-black flex items-center space-x-4 shadow-xl backdrop-blur-md">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="uppercase tracking-widest text-xs">
            {isLoading ? 'SYNCING...' : `${formatCount(currentTotal)} ${t.online}`}
          </span>
        </div>
      </div>

      <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {activePlatforms.map((platform) => {
          const platformKey = platform.name.toLowerCase();
          const liveCount = dynamicFollowers?.[platformKey];
          const displayCount = liveCount ? formatCount(liveCount) : (platform.followers || "N/A");
          const isCopied = copiedId === platform.name;

          return (
            <div key={platform.name} className="relative group">
              {/* Refined Share Button */}
              <button
                onClick={(e) => handleShare(e, platform.url, platform.name)}
                className={`absolute top-6 right-6 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 z-30 backdrop-blur-xl border border-white/10 shadow-2xl ${
                  isCopied 
                    ? 'bg-green-500 text-white border-green-400 scale-110' 
                    : 'bg-white/5 text-slate-400 hover:bg-white hover:text-slate-950 hover:scale-110 active:scale-90'
                }`}
                aria-label={`Share ${platform.name} profile`}
                title={isCopied ? "Link Copied!" : "Copy Profile URL"}
              >
                <i className={`fas ${isCopied ? 'fa-check' : 'fa-share-nodes'} text-sm`}></i>
              </button>

              <a 
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={(e) => onHover(e, platform.name)}
                onMouseLeave={onLeave}
                className="block glass-panel p-10 rounded-[48px] flex flex-col items-center text-center space-y-8 transition-all duration-500 border border-white/5"
              >
                {/* Icon Container */}
                <div className="platform-icon w-24 h-24 rounded-[32px] bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center text-5xl text-white shadow-inner border border-white/5 transition-transform">
                  {platform.icon.startsWith('fa-') ? (
                    <i className={`fab ${platform.icon}`}></i>
                  ) : (
                    <img src={platform.icon} alt={platform.name} className="w-12 h-12 object-contain" />
                  )}
                </div>
                
                {/* Text Content */}
                <div className="space-y-2 min-h-[70px]">
                  {isLoading ? (
                    <div className="space-y-3 flex flex-col items-center">
                      <div className="h-8 w-24 bg-white/5 rounded-full animate-pulse"></div>
                      <div className="h-4 w-16 bg-white/5 rounded-full animate-pulse"></div>
                    </div>
                  ) : (
                    <>
                      <div className="text-3xl font-black text-white tracking-tight">
                        {displayCount}
                      </div>
                      <div className={`text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 ${isCopied ? 'text-green-400' : 'text-slate-500'}`}>
                        {isCopied ? 'Copied to Clipboard' : platform.name}
                      </div>
                    </>
                  )}
                </div>

                {/* CTA Button */}
                <div className="w-full py-4 rounded-3xl bg-white/5 border border-white/10 text-white font-black text-sm uppercase tracking-widest group-hover:bg-white group-hover:text-slate-950 group-hover:border-white transition-all duration-300">
                  {platform.cta || 'Explore'}
                </div>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SocialHub;