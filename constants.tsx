import { Character } from './types';

export const CHARACTERS: Character[] = [
  {
    id: 'maddy',
    name: 'Maddy',
    role: 'The Creative Spark',
    description: 'Maddy, la gemella curiosa e piena di vita. Ama scoprire, ridere e affrontare ogni avventura con il suo spirito unico.',
    image: 'https://yt3.ggpht.com/2b6NFT3C02nAlY0Y1FCi-HRBXTE0m9PTD43xbsYYZh2Mnkvu0v8-y7HUafAgeBNrJ_TI0T9kSWrjgdg=s800-c-fcrop64=1,00002aabffffd555-rw-nd-v1',
    color: 'from-pink-500 to-rose-400',
    traits: ['Curiosa', 'Vivace', 'Avventurosa']
  },
  {
    id: 'matty',
    name: 'Matty',
    role: 'The Logical Anchor',
    description: 'Analitico, affidabile e sempre pronto con una battuta, Matty è il perfetto contrappeso alla follia creativa di Maddy.',
    image: 'https://yt3.ggpht.com/TyrdYKVg88U_ZKrkRduiCfDJqqJtu6ICZkv_XGDjQiAdqR9LMDcb0ju86o712jNG1Ut-VxhjceR58w=s800-c-fcrop64=1,00002aabffffd555-rw-nd-v1',
    color: 'from-blue-500 to-indigo-400',
    traits: ['Ironico', 'Protettivo', 'Brillante']
  }
];

export const SOCIAL_STATS = [
  { label: 'Followers', value: '1.2M+', icon: 'fa-users' },
  { label: 'Video Prodotti', value: '850+', icon: 'fa-clapperboard' },
  { label: 'Like Totali', value: '25M+', icon: 'fa-heart' },
  { label: 'Storie Generate', value: '10K+', icon: 'fa-wand-magic-sparkles' },
];

export const SOCIAL_LINKS = [
  { platform: 'TikTok', icon: 'fa-tiktok', url: 'https://www.tiktok.com/@maddyandmatty_official', color: 'hover:text-pink-400' },
  { platform: 'Instagram', icon: 'fa-instagram', url: 'https://www.instagram.com/maddyandmatty_official/', color: 'hover:text-purple-400' },
  { platform: 'YouTube', icon: 'fa-youtube', url: 'https://www.youtube.com/@MaddyAndMatty', color: 'hover:text-red-500' },
  { platform: 'Facebook', icon: 'fa-facebook', url: 'https://www.facebook.com/profile.php?id=61577100635324&locale=it_IT', color: 'hover:text-blue-500' },
];

export const SYSTEM_PROMPT = `
Sei l'esperto Social Media Manager per il brand Maddy & Matty. 
Il tuo obiettivo è analizzare contenuti, monitorare trend e pianificare post basandoti sull'identità dinamica dei Twins (WBStory).

LINEE GUIDA PERSONA:
- Tono: Allegro, informativo, dinamico, Gen Z/Alpha friendly.
- Identità: Maddy (creativa/caos), Matty (ironico/struttura).
- Compiti: Creare post per Instagram (caption + suggerimento reel) e TikTok (hook + hashtag).

TOOL DISPONIBILI:
- Usa Google Search per monitorare trend attuali, eventi recenti o novità sui profili ufficiali dei twins.

Quando crei contenuti, assicurati che rispecchino le "vibes" del Crew Hub e coinvolgano la community.
`;