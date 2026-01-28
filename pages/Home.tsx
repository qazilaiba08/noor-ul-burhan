
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons, COLORS } from '../constants';
import { AppRoute } from '../types';
import { QuranApi } from '../api';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [reflection, setReflection] = useState<string>('Loading daily wisdom...');

  useEffect(() => {
    QuranApi.getDailyReflection().then(setReflection);
  }, []);

  const features = [
    { title: 'Quran Shareef', desc: 'Recitation & Translation', icon: <Icons.Quran />, path: AppRoute.QURAN, color: 'bg-emerald-500' },
    { title: 'Detailed Tafseer', desc: 'Ruku & Para wise', icon: <Icons.Tafseer />, path: AppRoute.TAFSEER, color: 'bg-amber-500' },
    { title: 'Islamic Library', desc: 'E-Books & PDFs', icon: <Icons.Books />, path: AppRoute.BOOKS, color: 'bg-teal-500' },
    // Fix: Corrected icon name from DALAIL to Dalail and added missing closing tag />
    { title: 'Dalail-ul-Khairat', desc: 'Audio, Video & PDF', icon: <Icons.Dalail />, path: AppRoute.DALAIL, color: 'bg-emerald-600' },
    { title: 'Community', desc: 'Join the Discussion', icon: <Icons.Community />, path: AppRoute.COMMUNITY, color: 'bg-blue-500' },
    { title: 'About App', desc: 'Learn more about us', icon: <Icons.About />, path: AppRoute.ABOUT, color: 'bg-slate-500' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn pb-32">
      <section className="relative h-64 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center text-center p-6 bg-emerald-900">
        <div className="absolute inset-0 opacity-20">
          <img src="https://picsum.photos/seed/islamic/1200/400" className="w-full h-full object-cover" alt="Banner" />
        </div>
        <div className="relative z-10 text-white space-y-2">
          <h2 className="text-3xl md:text-5xl font-bold arabic-text mb-4">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</h2>
          <p className="text-emerald-200 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto italic">
            "And we have made the Quran easy for remembrance, so is there any who will remember?" (54:17)
          </p>
        </div>
      </section>

      {/* Gemini Powered Daily Wisdom */}
      <section className="bg-white border-l-4 border-amber-500 p-6 rounded-2xl shadow-sm">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.657 15.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM16.707 15.293a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 0z" /></svg>
          </div>
          <h4 className="font-bold text-slate-800">Daily Reflection</h4>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
          {reflection}
        </p>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-slate-800">Quick Access</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div 
              key={i}
              onClick={() => navigate(f.path)}
              className="group cursor-pointer bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-emerald-200 transition-all duration-300"
            >
              <div className={`${f.color} w-14 h-14 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-1">{f.title}</h4>
              <p className="text-slate-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-amber-50 rounded-2xl p-6 border border-amber-100 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
         <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white">
              <Icons.Rate />
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Love using Noor ul Burhan?</h4>
              <p className="text-slate-600 text-sm">Help us grow by giving us a 5-star rating.</p>
            </div>
         </div>
         <button 
           onClick={() => navigate(AppRoute.RATE)}
           className="px-6 py-2 bg-amber-600 text-white rounded-full font-semibold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-200"
         >
           Rate Now
         </button>
      </section>
    </div>
  );
};

export default Home;
