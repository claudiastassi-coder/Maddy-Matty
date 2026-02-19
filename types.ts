
export enum AppView {
  HOME = 'home',
  CHARACTERS = 'characters',
  CHAT = 'chat',
  STORIES = 'stories',
  GALLERY = 'gallery'
}

export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  color: string;
  traits: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
