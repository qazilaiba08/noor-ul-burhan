
import React, { useState, useEffect } from 'react';
import { AudioClip, VideoItem } from '../types';
import { Icons } from '../constants';
import { QuranApi } from '../api';
import { DALAIL_VIDEOS } from '../mockData';

interface DalailSectionProps {
  onPlayAudio: (clip: AudioClip) => void;
}

const DalailSection: React.FC<DalailSectionProps> = ({ onPlayAudio }) => {
  const [activeTab, setActiveTab] = useState<'Portal' | 'Video' | 'Audio' | 'PDF'>('Portal');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [dalailClips, setDalailClips] = useState<AudioClip[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'Audio') {
      const loadData = async () => {
        setLoading(true);
        const allClips = await QuranApi.getAudioClips();
        const curated = allClips.slice(0, 7).map((c, i) => ({
          ...c,
          title: `Hizb Al-Yawm: Part ${i + 1}`,
          category: 'Tilawat' as const,
          description: `Daily recitation segment from Dalail-ul-Khairat Sharif.`
        }));
        setDalailClips(curated);
        setLoading(false);
      };
      loadData();
    }
  }, [activeTab]);

  return (
    <div className="pb-32 space-y-8 animate-fadeIn">
      {/* Dynamic Header */}
      <div className="bg-emerald-900 p-8 md:p-12 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full -mr-32 -mt-32 opacity-30"></div>
        <div className="relative z-10 space-y-6 max-w-3xl">
          <div className="flex items-center space-x-4">
             <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
                <Icons.Dalail />
             </div>
             <div>
                <h2 className="text-4xl font-bold">Dalail-ul-Khairat</h2>
                <p className="text-emerald-300 text-sm font-medium tracking-wide uppercase">Sacred Salutations & Blessings</p>
             </div>
          </div>
          
          <p className="text-emerald-100 text-lg leading-relaxed italic border-l-4 border-amber-500 pl-6 py-2">
            "Indeed, Allah and His angels shower blessings on the Prophet. O you who believe! Send your blessings on him and salute him with a worthy greeting." (33:56)
          </p>

          <div className="flex flex-wrap gap-2 p-1.5 bg-black/20 rounded-2xl w-fit border border-white/10 backdrop-blur-sm">
            {[
              { id: 'Portal', label: 'Live Portal', icon: <Icons.Home /> },
              { id: 'Video', label: 'Videos', icon: <Icons.Play /> },
              { id: 'Audio', label: 'Audio', icon: <Icons.Tafseer /> },
              { id: 'PDF', label: 'Full Text', icon: <Icons.Books /> }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-amber-500 text-emerald-950 shadow-lg scale-105' : 'text-emerald-300 hover:text-white hover:bg-white/10'}`}
              >
                <span className="scale-75">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeTab === 'Portal' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col min-h-[80vh]">
             <div className="bg-slate-50 px-8 py-4 border-b flex justify-between items-center">
                <div className="flex items-center space-x-3">
                   <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                   <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                   <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                   <span className="ml-4 text-xs font-bold text-slate-400 uppercase tracking-widest">dalailalkhairat.co.uk • Secure Connection</span>
                </div>
                <div className="flex space-x-2">
                   <button 
                     onClick={() => window.open('https://www.dalailalkhairat.co.uk/', '_blank')}
                     className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl text-xs font-bold hover:bg-emerald-600 hover:text-white transition-all"
                   >
                     Open External
                   </button>
                </div>
             </div>
             <div className="flex-1 bg-slate-900 relative">
                <iframe 
                  src="https://www.dalailalkhairat.co.uk/" 
                  className="w-full h-full min-h-[700px] border-none"
                  title="Dalail ul Khairat Interactive"
                  allow="autoplay"
                ></iframe>
             </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
             {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, idx) => (
               <button 
                 key={day}
                 className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all text-center group"
                 onClick={() => {
                   // This is a placeholder for deep-linking if the iframe allowed URL params
                   alert(`Opening Hizb for ${day} in the portal...`);
                 }}
               >
                 <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">{day}</p>
                 <p className="text-emerald-800 font-bold arabic-text text-lg group-hover:text-emerald-600">الجزء {idx + 1}</p>
               </button>
             ))}
          </div>
        </div>
      )}

      {activeTab === 'Video' && (
        <div className="space-y-8 animate-fadeIn">
          {selectedVideo && (
            <div className="bg-black rounded-[2rem] overflow-hidden aspect-video shadow-2xl relative border-4 border-emerald-100">
              <video 
                src={selectedVideo.videoUrl} 
                controls 
                autoPlay 
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute top-6 right-6 bg-white/20 hover:bg-white/50 p-3 rounded-full text-white backdrop-blur-md transition-all"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DALAIL_VIDEOS.map(v => (
              <div 
                key={v.id}
                onClick={() => setSelectedVideo(v)}
                className="bg-white rounded-[2rem] overflow-hidden cursor-pointer group shadow-sm hover:shadow-2xl transition-all border border-slate-100"
              >
                <div className="aspect-video relative">
                   <img src={v.thumbnail} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={v.title} />
                   <div className="absolute inset-0 bg-emerald-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <div className="w-20 h-20 bg-white/95 rounded-full flex items-center justify-center text-emerald-700 shadow-2xl transform scale-75 group-hover:scale-100 transition-transform">
                         <Icons.Play />
                      </div>
                   </div>
                   <div className="absolute bottom-4 left-4 bg-emerald-900/80 backdrop-blur-sm text-white text-[10px] px-3 py-1.5 rounded-full font-bold uppercase tracking-widest">
                      {v.duration}
                   </div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-xl text-slate-800 group-hover:text-emerald-700 transition-colors">{v.title}</h4>
                  <p className="text-slate-400 text-xs mt-1">Full HD Presentation • Noor ul Burhan Media</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Audio' && (
        <div className="grid gap-4 animate-fadeIn">
          {loading ? (
            <div className="py-24 flex flex-col items-center">
              <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Fetching Sacred Audio...</p>
            </div>
          ) : (
            dalailClips.map((clip, i) => (
              <div 
                key={clip.id}
                className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between group hover:border-emerald-300 hover:shadow-xl transition-all"
              >
                 <div className="flex items-center space-x-5">
                    <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 font-bold text-xl shadow-inner group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-slate-800">{clip.title}</h4>
                      <p className="text-slate-400 text-sm italic">{clip.description}</p>
                    </div>
                 </div>
                 <button 
                   onClick={() => onPlayAudio(clip)}
                   className="w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all hover:bg-emerald-700"
                 >
                   <Icons.Play />
                 </button>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'PDF' && (
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-50 items-center animate-fadeIn">
           <div className="relative group">
              <img src="https://picsum.photos/seed/dalailtext/400/600" className="w-full aspect-[3/4] object-cover rounded-[2rem] shadow-2xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500" alt="Dalail PDF" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-400 rounded-full flex items-center justify-center font-bold text-emerald-900 shadow-xl border-4 border-white">
                 Digital Text
              </div>
           </div>
           <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-emerald-600 font-bold text-xs uppercase tracking-[0.2em]">Sacred Publication</span>
                <h3 className="text-4xl font-bold text-slate-800 leading-tight">Dalail-ul-Khairat Digital Edition</h3>
                <p className="text-slate-500 leading-relaxed">
                  The original Arabic script formatted for the ultimate digital reading experience. Perfect for recitation on any device.
                </p>
              </div>
              <div className="space-y-4">
                 <button className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 flex items-center justify-center space-x-3">
                    <Icons.Books />
                    <span>Open Reading Mode</span>
                 </button>
                 <button className="w-full py-5 bg-slate-100 text-slate-700 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all flex items-center justify-center space-x-3">
                    <Icons.Download />
                    <span>Download PDF (12MB)</span>
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default DalailSection;
