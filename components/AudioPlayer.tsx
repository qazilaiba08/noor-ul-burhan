
import React, { useState, useEffect, useRef } from 'react';
import { AudioClip } from '../types';
import { Icons, COLORS } from '../constants';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface AudioPlayerProps {
  clip: AudioClip | null;
  onClose?: () => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ clip, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [lastPlayed, setLastPlayed] = useLocalStorage<AudioClip | null>('last_played_audio', null);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (clip) {
      setLastPlayed(clip);
      setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.play().catch(err => console.error("Playback failed", err));
      }
    }
  }, [clip]);

  useEffect(() => {
     // Persistent resume logic could go here if needed
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (time: number) => {
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  if (!clip && !lastPlayed) return null;

  const activeClip = clip || lastPlayed;

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:left-72 bg-emerald-900 text-white p-4 shadow-2xl z-50 flex flex-col space-y-2 border-t border-emerald-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="bg-emerald-800 p-2 rounded-lg flex-shrink-0">
            <Icons.Quran />
          </div>
          <div className="truncate">
            <h4 className="font-semibold text-sm truncate">{activeClip?.title}</h4>
            <p className="text-xs text-emerald-300 truncate">{activeClip?.artist}</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <button className="text-emerald-300 hover:text-white"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M8.445 14.832A1 1 0 0010 14V6a1 1 0 00-1.555-.832l-6 4a1 1 0 000 1.664l6 4zM14.555 14.832A1 1 0 0016 14V6a1 1 0 00-1.555-.832l-6 4a1 1 0 000 1.664l6 4z" /></svg></button>
          <button onClick={togglePlay} className="text-amber-400 hover:scale-110 transition-transform">
            {isPlaying ? <Icons.Pause /> : <Icons.Play />}
          </button>
          <button className="text-emerald-300 hover:text-white"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4zM11.555 5.168A1 1 0 0010 6v8a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4z" /></svg></button>
        </div>

        <div className="hidden sm:flex items-center space-x-2">
           <span className="text-xs font-mono">{formatTime(currentTime)}</span>
           <div className="w-32 lg:w-48 bg-emerald-800 h-1.5 rounded-full overflow-hidden">
             <div 
               className="bg-amber-500 h-full" 
               style={{ width: `${(currentTime / duration) * 100}%` }}
             />
           </div>
           <span className="text-xs font-mono">{formatTime(duration)}</span>
        </div>

        {onClose && (
          <button onClick={onClose} className="text-emerald-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}
      </div>

      <input 
        type="range" 
        min="0" 
        max={duration || 0} 
        value={currentTime} 
        onChange={handleSeek}
        className="w-full h-1 bg-emerald-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
      />

      <audio 
        ref={audioRef}
        src={activeClip?.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />
    </div>
  );
};

export default AudioPlayer;
