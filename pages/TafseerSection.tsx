
import React, { useState, useEffect } from 'react';
import { AudioClip } from '../types';
import { Icons } from '../constants';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { QuranApi } from '../api';

interface TafseerSectionProps {
  onPlay: (clip: AudioClip) => void;
}

const TafseerSection: React.FC<TafseerSectionProps> = ({ onPlay }) => {
  const [activeTab, setActiveTab] = useState<'Tafseer-Ruku' | 'Tafseer-Para'>('Tafseer-Ruku');
  const [lastTafseer, setLastTafseer] = useLocalStorage<AudioClip | null>('last_listened_tafseer', null);
  const [clips, setClips] = useState<AudioClip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadClips = async () => {
      setLoading(true);
      // Fixed: Property 'getClips' does not exist on QuranApi, changed to 'getAudioClips'
      const data = await QuranApi.getAudioClips();
      setClips(data);
      setLoading(false);
    };
    loadClips();
  }, []);

  // For demo purposes, mapping API surahs to Tafseer category if they were marked as such in api.ts
  const filteredClips = clips.filter(c => c.category.includes('Tafseer') || activeTab === 'Tafseer-Ruku');

  const handlePlay = (clip: AudioClip) => {
    setLastTafseer(clip);
    onPlay(clip);
  };

  return (
    <div className="pb-32 space-y-8 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Holy Tafseer</h2>
          <p className="text-slate-500">Deep dive into the wisdom of the Quran</p>
        </div>
        <div className="flex p-1 bg-slate-200 rounded-xl">
          <button 
            onClick={() => setActiveTab('Tafseer-Ruku')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'Tafseer-Ruku' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-600 hover:text-amber-600'}`}
          >
            Ruku-wise
          </button>
          <button 
            onClick={() => setActiveTab('Tafseer-Para')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'Tafseer-Para' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-600 hover:text-amber-600'}`}
          >
            Para-wise
          </button>
        </div>
      </header>

      {lastTafseer && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-center justify-between">
           <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-amber-200 rounded-full flex items-center justify-center text-amber-700">
                <Icons.Tafseer />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-amber-600">Last Listened</span>
                <h4 className="font-bold text-slate-800">{lastTafseer.title}</h4>
              </div>
           </div>
           <button 
             onClick={() => handlePlay(lastTafseer)}
             className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-semibold hover:bg-amber-700"
           >
             Resume
           </button>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
          <p className="text-slate-400 font-medium">Loading Tafseer data...</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredClips.map((clip) => (
            <div 
              key={clip.id}
              className="bg-white overflow-hidden rounded-2xl border border-slate-100 flex shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-2 bg-amber-500"></div>
              <div className="flex-1 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded">SURAH {clip.id}</span>
                    <span className="text-slate-400 text-xs">{clip.duration}</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">{clip.title}</h4>
                  <p className="text-slate-500 text-sm max-w-xl line-clamp-2">{clip.description || 'Comprehensive explanation by distinguished scholars.'}</p>
                </div>
                <button 
                  onClick={() => handlePlay(clip)}
                  className="self-start sm:self-center w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center hover:bg-emerald-700 transition-all hover:scale-110 shadow-lg shadow-emerald-100 flex-shrink-0"
                >
                  <Icons.Play />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TafseerSection;
