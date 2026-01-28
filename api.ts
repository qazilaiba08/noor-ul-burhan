
import { GoogleGenAI } from "@google/genai";
import { DALAIL_VIDEOS } from './mockData';
import { AudioClip, Book, VideoItem, Reciter, Language } from './types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const AL_QURAN_BASE_URL = "https://api.alquran.cloud/v1";
const ARCHIVE_SEARCH_URL = "https://archive.org/advancedsearch.php";

export const RECITERS: Reciter[] = [
  { id: 'ar.alafasy', name: 'مشاري راشد العفاسي', englishName: 'Mishary Rashid Alafasy' },
  { id: 'ar.abdurrahmansudais', name: 'عبد الرحمن السديس', englishName: 'Abdurrahman Al-Sudais' },
  { id: 'ar.saoodshuraym', name: 'سعود الشریم', englishName: 'Saoud Al-Shuraym' },
  { id: 'ar.mahermuaiqly', name: 'ماهر المعيقلي', englishName: 'Maher Al-Muaiqly' },
  { id: 'ar.hudhaify', name: 'علي الحذيفي', englishName: 'Ali Al-Hudhaify' },
  { id: 'ar.minshawi', name: 'محمد صديق المنشاوي', englishName: 'Siddiq Al-Minshawi' },
];

export const LANGUAGES: Language[] = [
  { id: 'ur.jalandhry', name: 'Urdu', nativeName: 'جالندھری (Fateh Muhammad Jalandhry)' },
  { id: 'ur.kanzuliman', name: 'Urdu', nativeName: 'کنز الایمان (Ahmed Raza Khan)' },
  { id: 'ur.maududi', name: 'Urdu', nativeName: 'مودودی (Abul Ala Maududi)' },
  { id: 'ur.ahmedali', name: 'Urdu', nativeName: 'احمد علی (Ahmed Ali)' },
  { id: 'ur.junagarhi', name: 'Urdu', nativeName: 'جوناگڑھی (Muhammad Junagarhi)' },
  { id: 'en.sahih', name: 'English', nativeName: 'Sahih International' },
  { id: 'fr.hamidullah', name: 'French', nativeName: 'Hamidullah' },
  { id: 'tr.ates', name: 'Turkish', nativeName: 'Süleyman Ateş' },
];

export const QuranApi = {
  getQuranFullText: async (): Promise<any> => {
    try {
      const response = await fetch(`${AL_QURAN_BASE_URL}/quran/quran-uthmani`);
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error("Uthmani API Error:", error);
      return null;
    }
  },

  getSurahList: async (): Promise<any[]> => {
    try {
      const response = await fetch(`${AL_QURAN_BASE_URL}/surah`);
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error("Surah List API Error:", error);
      return [];
    }
  },

  getAudioClips: async (reciterId: string = 'ar.alafasy'): Promise<AudioClip[]> => {
    try {
      const response = await fetch(`${AL_QURAN_BASE_URL}/surah`);
      const result = await response.json();
      
      if (result.code !== 200) throw new Error("Failed to fetch surahs");

      return result.data.map((surah: any) => {
        const surahNum = surah.number;
        const category: any = surahNum <= 10 ? 'Tilawat' : 
                          surahNum % 5 === 0 ? 'Tafseer-Ruku' : 
                          surahNum % 3 === 0 ? 'Tarjuma' : 'Tafseer-Para';
        
        const audioUrl = `https://cdn.islamic.network/quran/audio-surah/128/${reciterId}/${surahNum}.mp3`;
        const reciter = RECITERS.find(r => r.id === reciterId);

        return {
          id: surahNum.toString(),
          title: `Surah ${surah.englishName}`,
          artist: reciter ? reciter.englishName : surah.name,
          duration: "Full Surah",
          url: audioUrl,
          category: category,
          description: `${surah.englishNameTranslation} (${surah.name}) - ${surah.revelationType} • ${surah.numberOfAyahs} Ayahs`
        };
      });
    } catch (error) {
      console.error("Audio API Error:", error);
      return [];
    }
  },
  
  getSurahWithTranslation: async (surahNumber: number, editionId: string): Promise<any> => {
    try {
      const [uthmaniRes, transRes] = await Promise.all([
        fetch(`${AL_QURAN_BASE_URL}/surah/${surahNumber}/quran-uthmani`),
        fetch(`${AL_QURAN_BASE_URL}/surah/${surahNumber}/${editionId}`)
      ]);
      const uthmani = await uthmaniRes.json();
      const trans = await transRes.json();
      
      return {
        ...uthmani.data,
        translationAyahs: trans.data.ayahs
      };
    } catch (error) {
      console.error("Translation API Error:", error);
      return null;
    }
  },

  // Free API for Islamic Books via Internet Archive - Fixed for Urdu
  searchIslamicBooks: async (query: string = "Urdu Islamic Books"): Promise<Book[]> => {
    try {
      // Specifically querying for Urdu language (lang:urd) and Islamic subjects
      const params = new URLSearchParams({
        q: `(subject:"Islamic" OR subject:"Urdu Islamic" OR subject:"Muslim") AND language:"urd" AND mediatype:texts AND (${query})`,
        fl: "identifier,title,creator,description,date",
        sort: "downloads desc",
        rows: "20",
        output: "json"
      });

      const response = await fetch(`${ARCHIVE_SEARCH_URL}?${params.toString()}`);
      const data = await response.json();
      
      if (!data.response || !data.response.docs) return [];

      return data.response.docs.map((doc: any) => ({
        id: doc.identifier,
        title: doc.title,
        author: doc.creator || "مستند عالم دین",
        pdfUrl: `https://archive.org/download/${doc.identifier}/${doc.identifier}.pdf`,
        coverUrl: `https://archive.org/services/img/${doc.identifier}`,
        description: doc.description || `${doc.title} کا اردو ترجمہ اور تفصیل۔`
      }));
    } catch (error) {
      console.error("Books API Error:", error);
      return [];
    }
  },

  getDailyReflection: async (): Promise<string> => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'Provide a short, beautiful, and inspiring daily Islamic reflection or verse explanation in URDU (approx 50 words) for the "Noor ul Burhan" Quran app. Include a "Dua of the day" in Urdu.',
        config: { temperature: 0.8 }
      });
      return response.text || "علم حاصل کرنا ہر مسلمان پر فرض ہے۔ اللہ تعالیٰ ہمارے دلوں کو قرآن کی روشنی سے منور فرمائے۔";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "بیشک تنگی کے ساتھ آسانی ہے۔ اپنے دل کو اللہ کے ذکر سے جوڑے رکھیں۔";
    }
  }
};
