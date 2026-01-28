
import { AudioClip, Book, VideoItem } from './types';

export const QURAN_CLIPS: AudioClip[] = [
  { id: '1', title: 'Surah Al-Fatiha', artist: 'Mishary Rashid Alafasy', duration: '1:45', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', category: 'Tilawat' },
  { id: '2', title: 'Surah Al-Baqarah (1-5)', artist: 'Abdul Rahman Al-Sudais', duration: '5:00', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', category: 'Tilawat' },
  { id: '3', title: 'Al-Fatiha Translation', artist: 'Dr. Israr Ahmed', duration: '3:20', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', category: 'Tarjuma' },
  { id: '4', title: 'Al-Baqarah Ruku 1 Tafseer', artist: 'Mufti Menk', duration: '5:00', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', category: 'Tafseer-Ruku', description: 'Detailed explanation of the first Ruku of Al-Baqarah.' },
  { id: '5', title: 'Para 1 Tafseer Summary', artist: 'Nouman Ali Khan', duration: '15:00', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', category: 'Tafseer-Para' },
];

export const BOOKS: Book[] = [
  { id: 'b1', title: 'Wazaif-e-Karima', author: 'Spiritual Scholars', pdfUrl: '#', coverUrl: 'https://picsum.photos/seed/book1/200/300', description: 'A collection of powerful daily supplications and wazaif.' },
  { id: 'b2', title: 'Hajj Masail', author: 'Mufti Khalid', pdfUrl: '#', coverUrl: 'https://picsum.photos/seed/book2/200/300', description: 'Complete guide for Hajj and Umrah rituals and issues.' },
  { id: 'b3', title: 'Khatme Qadria', author: 'Sufi Masters', pdfUrl: '#', coverUrl: 'https://picsum.photos/seed/book3/200/300', description: 'Authentic way to perform Khatme Qadria.' },
];

export const DALAIL_VIDEOS: VideoItem[] = [
  { id: 'v1', title: 'Dalail-ul-Khairat Introduction', thumbnail: 'https://picsum.photos/seed/v1/400/225', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', duration: '10:30' },
  { id: 'v2', title: 'Beautiful Recitation', thumbnail: 'https://picsum.photos/seed/v2/400/225', videoUrl: 'https://www.w3schools.com/html/movie.mp4', duration: '05:45' },
];
