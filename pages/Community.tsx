
import React, { useState } from 'react';
import { Comment, Suggestion } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const Community: React.FC = () => {
  const [comments, setComments] = useLocalStorage<Comment[]>('app_comments', [
    { id: '1', name: 'Zaid Ahmed', message: 'MashaAllah, a very beautiful app. The audio quality is great!', timestamp: Date.now() - 3600000 },
    { id: '2', name: 'Fatima Zahra', message: 'The Tafseer section is really helpful for beginners.', timestamp: Date.now() - 86400000 }
  ]);
  const [suggestions, setSuggestions] = useLocalStorage<Suggestion[]>('app_suggestions', []);

  const [newComment, setNewComment] = useState({ name: '', message: '' });
  const [newSuggestion, setNewSuggestion] = useState({ name: '', message: '' });

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.name || !newComment.message) return;
    const comment: Comment = {
      id: Date.now().toString(),
      name: newComment.name,
      message: newComment.message,
      timestamp: Date.now()
    };
    setComments([comment, ...comments]);
    setNewComment({ name: '', message: '' });
  };

  const handleSuggestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSuggestion.name || !newSuggestion.message) return;
    const suggestion: Suggestion = {
      id: Date.now().toString(),
      name: newSuggestion.name,
      message: newSuggestion.message
    };
    setSuggestions([...suggestions, suggestion]);
    setNewSuggestion({ name: '', message: '' });
    alert('Thank you! Your suggestion has been received.');
  };

  return (
    <div className="pb-32 grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
      <div className="lg:col-span-2 space-y-8">
        <header>
          <h2 className="text-3xl font-bold text-slate-800">Community Discussion</h2>
          <p className="text-slate-500">Share your thoughts and connect with others</p>
        </header>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Post a Comment</h3>
          <form onSubmit={handleCommentSubmit} className="space-y-4">
            <input 
              type="text" 
              placeholder="Your Name"
              value={newComment.name}
              onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
            <textarea 
              placeholder="Your Message"
              rows={3}
              value={newComment.message}
              onChange={(e) => setNewComment({ ...newComment, message: e.target.value })}
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none"
            />
            <button className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100">
              Submit Comment
            </button>
          </form>
        </section>

        <div className="space-y-4">
          {comments.map(c => (
            <div key={c.id} className="bg-white p-6 rounded-2xl border border-slate-50 shadow-sm flex items-start space-x-4">
               <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold flex-shrink-0">
                 {c.name[0]}
               </div>
               <div className="flex-1">
                 <div className="flex items-center justify-between mb-1">
                   <h4 className="font-bold text-slate-800">{c.name}</h4>
                   <span className="text-[10px] text-slate-400 font-mono">
                     {new Date(c.timestamp).toLocaleDateString()}
                   </span>
                 </div>
                 <p className="text-slate-600 text-sm">{c.message}</p>
               </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <section className="bg-emerald-900 p-6 rounded-2xl text-white shadow-xl">
           <h3 className="text-xl font-bold mb-4">Suggestions</h3>
           <p className="text-emerald-200 text-sm mb-6">How can we make Noor ul Burhan better for you? We value your feedback.</p>
           <form onSubmit={handleSuggestionSubmit} className="space-y-4">
             <input 
                type="text" 
                placeholder="Name"
                value={newSuggestion.name}
                onChange={(e) => setNewSuggestion({ ...newSuggestion, name: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-emerald-800 border border-emerald-700 text-white placeholder-emerald-400 focus:ring-2 focus:ring-amber-500 outline-none transition-all"
             />
             <textarea 
                placeholder="Message"
                rows={4}
                value={newSuggestion.message}
                onChange={(e) => setNewSuggestion({ ...newSuggestion, message: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-emerald-800 border border-emerald-700 text-white placeholder-emerald-400 focus:ring-2 focus:ring-amber-500 outline-none transition-all resize-none"
             />
             <button className="w-full py-3 bg-amber-500 text-emerald-950 rounded-lg font-bold hover:bg-amber-400 transition-colors">
               Send Suggestion
             </button>
           </form>
        </section>

        <div className="bg-white p-6 rounded-2xl border border-slate-100">
           <h4 className="font-bold text-slate-800 mb-2">Community Guidelines</h4>
           <ul className="text-xs text-slate-500 space-y-2 list-disc pl-4">
             <li>Be respectful to fellow community members</li>
             <li>Focus on spiritual and educational content</li>
             <li>Do not share personal sensitive information</li>
             <li>Avoid political or controversial debates</li>
           </ul>
        </div>
      </div>
    </div>
  );
};

export default Community;
