
export interface AudioClip {
  id: string;
  title: string;
  artist: string;
  duration: string;
  url: string;
  category: 'Tilawat' | 'Tarjuma' | 'Tafseer-Ruku' | 'Tafseer-Para';
  description?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  pdfUrl: string;
  coverUrl: string;
  description: string;
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
}

export interface Comment {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}

export interface Suggestion {
  id: string;
  name: string;
  message: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export interface Reciter {
  id: string;
  name: string;
  englishName: string;
}

export interface Language {
  id: string;
  name: string;
  nativeName: string;
}

export enum AppRoute {
  HOME = '/',
  SIGN_IN = '/signin',
  SIGN_UP = '/signup',
  QURAN = '/quran',
  TAFSEER = '/tafseer',
  BOOKS = '/books',
  DALAIL = '/dalail',
  COMMUNITY = '/community',
  CONTACT = '/contact',
  ABOUT = '/about',
  RATE = '/rate',
  SPLASH = '/splash'
}
