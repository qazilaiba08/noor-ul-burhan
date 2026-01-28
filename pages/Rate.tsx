
import React, { useState } from 'react';
import { Logo, Icons } from '../constants';
import { useLocalStorage } from '../hooks/useLocalStorage';

const Rate: React.FC = () => {
  const [rating, setRating] = useLocalStorage<number | null>('user_rating', null);
  const [tempRating, setTempRating] = useState<number>(0);

  const handleRate = (val: number) => {
    setRating(val);
    alert('Thank you for your rating! We appreciate your feedback.');
  };

  return (
    <div className="max-w-md mx-auto py-12 text-center space-y-8 animate-fadeIn">
      <div className="flex flex-col items-center">
        <Logo className="w-32 h-32 mb-6" />
        <h2 className="text-3xl font-bold text-slate-800">Enjoying the app?</h2>
        <p className="text-slate-500 mt-2">Your feedback helps us provide a better experience for everyone in the community.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <h3 className="font-bold text-slate-800 mb-6">How would you rate us?</h3>
        <div className="flex justify-center space-x-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button 
              key={star}
              onMouseEnter={() => setTempRating(star)}
              onMouseLeave={() => setTempRating(0)}
              onClick={() => handleRate(star)}
              className="p-1 transition-transform hover:scale-125 focus:outline-none"
            >
              <svg 
                className={`w-12 h-12 ${(tempRating || rating || 0) >= star ? 'text-amber-500' : 'text-slate-200'}`}
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>
          ))}
        </div>
        
        {rating && (
          <p className="mt-6 text-emerald-600 font-bold animate-bounce">
            You rated us {rating} stars! Thank you.
          </p>
        )}
      </div>

      <div className="space-y-4">
        <p className="text-xs text-slate-400">Share with your friends and family</p>
        <div className="flex justify-center space-x-4">
           {['Facebook', 'WhatsApp', 'Twitter'].map(social => (
             <button key={social} className="px-4 py-2 bg-slate-100 rounded-lg text-xs font-bold text-slate-600 hover:bg-emerald-600 hover:text-white transition-colors">
               {social}
             </button>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Rate;
