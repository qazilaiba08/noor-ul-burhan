
import React, { useState, useEffect } from 'react';
import { AudioClip } from '../types';
import { Icons } from '../constants';
import { QuranApi, RECITERS, LANGUAGES } from '../api';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface QuranSectionProps {
  onPlay: (clip: AudioClip) => void;
}

const QuranSection: React.FC<QuranSectionProps> = ({ onPlay }) => {
  const [activeTab, setActiveTab] = useState<'All' | 'Tilawat' | 'Tarjuma' | 'Tafseer-Ruku' | 'Tafseer-Para'>('All');
  const [clips, setClips] = useState<AudioClip[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  
  const [selectedReciter, setSelectedReciter] = useLocalStorage<string>('selected_reciter', 'ar.alafasy');
  const [selectedLanguage, setSelectedLanguage] = useLocalStorage<string>('selected_language', 'ur.jalandhry');

  const [expandedSurah, setExpandedSurah] = useState<number | null>(null);
  const [surahData, setSurahData] = useState<any>(null);
  const [loadingSurah, setLoadingSurah] = useState(false);

  useEffect(() => {
    const loadClips = async () => {
      setLoading(true);
      const data = await QuranApi.getAudioClips(selectedReciter);
      setClips(data);
      setLoading(false);
    };
    loadClips();
  }, [selectedReciter]);

  const toggleSurahReader = async (surahNumber: number) => {
    if (expandedSurah === surahNumber) {
      setExpandedSurah(null);
      return;
    }
    setExpandedSurah(surahNumber);
    setLoadingSurah(true);
    const data = await QuranApi.getSurahWithTranslation(surahNumber, selectedLanguage);
    setSurahData(data);
    setLoadingSurah(false);
  };

  const filteredClips = clips.filter(c => {
    const matchesTab = activeTab === 'All' || c.category === activeTab;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.id.includes(searchQuery);
    return matchesTab && matchesSearch;
  });

  return (
    <div className="pb-32 space-y-6 animate-fadeIn">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-slate-800">Quran Shareef</h2>
          <p className="text-slate-500 text-sm">Explore all 114 Surahs with Urdu translation & audio</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 flex-1 lg:max-w-2xl">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search Surah (Name/Number)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            />
            <div className="absolute left-3 top-2.5 text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
          </div>

          <select 
            value={selectedReciter}
            onChange={(e) => setSelectedReciter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            {RECITERS.map(r => (
              <option key={r.id} value={r.id}>{r.englishName}</option>
            ))}
          </select>

          <select 
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none font-medium"
          >
            {LANGUAGES.map(l => (
              <option key={l.id} value={l.id}>{l.nativeName}</option>
            ))}
          </select>
        </div>
      </header>

      <div className="flex overflow-x-auto p-1 bg-slate-100 rounded-2xl w-fit scrollbar-hide border border-slate-200">
        {['All', 'Tilawat', 'Tarjuma', 'Tafseer-Ruku', 'Tafseer-Para'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${activeTab === tab ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-600 hover:text-emerald-700'}`}
          >
            {tab.replace('-', ' ')}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <div className="w-16 h-16 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
          <p className="text-emerald-800 font-bold tracking-widest text-sm uppercase">Loading Sacred Library...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredClips.length > 0 ? filteredClips.map((clip) => (
            <div 
              key={clip.id}
              className={`bg-white rounded-2xl border transition-all flex flex-col ${expandedSurah === parseInt(clip.id) ? 'col-span-full border-emerald-500 ring-4 ring-emerald-50' : 'border-slate-100 hover:border-emerald-200 hover:shadow-md'}`}
            >
              <div 
                className="p-4 flex items-center justify-between cursor-pointer"
                onClick={() => toggleSurahReader(parseInt(clip.id))}
              >
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className={`w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center font-bold text-lg ${expandedSurah === parseInt(clip.id) ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-emerald-700'}`}>
                    {clip.id}
                  </div>
                  <div className="truncate">
                    <h4 className="font-bold text-slate-800 truncate">{clip.title}</h4>
                    <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">{clip.category.replace('-', ' ')}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onPlay(clip); }}
                    className="w-9 h-9 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                    title="Play Audio"
                  >
                    <Icons.Play />
                  </button>
                  <div className={`transition-transform duration-300 ${expandedSurah === parseInt(clip.id) ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {expandedSurah === parseInt(clip.id) && (
                <div className="border-t border-slate-100 p-6 bg-slate-50/50 animate-fadeIn overflow-hidden">
                  {loadingSurah ? (
                    <div className="py-12 flex flex-col items-center">
                      <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                      <p className="text-xs text-slate-400">Loading sacred text...</p>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      <div className="text-center">
                         <h3 className="arabic-text text-4xl text-emerald-900 mb-2">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</h3>
                         <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                           {surahData?.name} • {surahData?.englishName} • {surahData?.revelationType}
                         </p>
                      </div>
                      
                      <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
                        {surahData?.ayahs.map((ayah: any, idx: number) => (
                          <div key={ayah.number} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-colors">
                            <div className="flex items-center justify-between mb-4 border-b border-slate-50 pb-2">
                               <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center justify-center">
                                 {ayah.numberInSurah}
                               </span>
                            </div>
                            <p className="text-right arabic-text text-3xl text-emerald-950 leading-[2.2] mb-4" dir="rtl">
                              {ayah.text}
                            </p>
                            <p className="text-slate-600 text-lg leading-relaxed border-r-4 border-emerald-100 pr-4 py-1 italic font-medium arabic-text text-right" dir="rtl">
                               {surahData?.translationAyahs[idx]?.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )) : (
            <div className="col-span-full py-24 text-center space-y-4">
              <div className="text-slate-300 text-6xl">∅</div>
              <p className="text-slate-400 font-medium">No Surahs match your search criteria.</p>
              <button onClick={() => setSearchQuery('')} className="text-emerald-600 font-bold hover:underline">Clear Search</button>
            </div>
          )}
        </div>
      )}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #10b981; border-radius: 10px; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default QuranSection;
