import { SocialPlatform } from '../types/social';

export const SOCIALS: SocialPlatform[] = [
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@MaddyAndMatty',
    followers: '500K+',
    icon: 'fa-youtube',
    active: true,
    color: 'hover:bg-red-600 shadow-red-500/20',
    cta: 'Iscriviti Ora'
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/maddyandmatty_official/',
    followers: '320K+',
    icon: 'fa-instagram',
    active: true,
    color: 'hover:bg-gradient-to-tr hover:from-purple-600 hover:to-pink-500 shadow-pink-500/20',
    cta: 'Segui il Feed'
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@maddyandmatty_official',
    followers: '1.2M+',
    icon: 'fa-tiktok',
    active: true,
    color: 'hover:bg-black shadow-slate-500/20',
    cta: 'Guarda i Reel'
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61577100635324&locale=it_IT',
    followers: '100K+',
    icon: 'fa-facebook',
    active: true,
    color: 'hover:bg-blue-600 shadow-blue-500/20',
    cta: 'Join the Community'
  },
  {
    name: 'Discord',
    url: 'https://discord.gg/maddymatty',
    followers: '50K+',
    icon: 'fa-discord',
    active: false,
    color: 'hover:bg-indigo-600 shadow-indigo-500/20',
    cta: 'Entra nel Server'
  }
];