export type SocialPlatform = {
  name: string;
  url: string;
  followers: string;
  icon: string; // FontAwesome class or SVG path
  active: boolean;
  // UI helpers to maintain the existing aesthetic
  color?: string;
  cta?: string;
}