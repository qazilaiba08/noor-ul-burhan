
import React, { useState, useEffect } from 'react';
import { Book } from '../types';
import { Icons } from '../constants';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { QuranApi } from '../api';

const BooksSection: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [recentlyOpened, setRecentlyOpened] = useLocalStorage<Book[]>('recent_pdfs', []);
  const [viewingBook, setViewingBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const loadBooks = async (query?: string) => {
    setLoading(true);
    // Prioritize Urdu titles
    const fetchedBooks = await QuranApi.searchIslamicBooks(query || "اردو اسلامی کتب");
    setBooks(fetchedBooks);
    setLoading(false);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadBooks(searchQuery || "اردو اسلامی کتب");
  };

  const openBook = (book: Book) => {
    setRecentlyOpened(prev => {
      const filtered = prev.filter(b => b.id !== book.id);
      return [book, ...filtered].slice(0, 5);
    });
    setViewingBook(book);
  };

  const handleDownload = (e: React.MouseEvent, book: Book) => {
    e.stopPropagation();
    window.open(book.pdfUrl, '_blank');
  };

  if (viewingBook) {
    return (
      <div className="space-y-6 pb-32 animate-fadeIn">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setViewingBook(null)}
            className="flex items-center space-x-2 text-emerald-700 font-bold bg-white px-4 py-2 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            <span>Back to Library</span>
          </button>
          <div className="flex space-x-2">
            <button 
              onClick={(e) => handleDownload(e, viewingBook)}
              className="p-3 bg-emerald-600 text-white rounded-xl shadow-lg hover:bg-emerald-700 flex items-center space-x-2 px-4"
            >
              <Icons.Download />
              <span className="text-sm font-bold">PDF</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
           <div className="bg-emerald-900 px-6 py-4 text-white flex justify-between items-center">
              <div className="truncate pr-4">
                <h3 className="font-bold text-lg truncate max-w-md arabic-text" dir="rtl">{viewingBook.title}</h3>
                <p className="text-emerald-300 text-xs uppercase tracking-widest">Urdu Digital Edition</p>
              </div>
           </div>
           <div className="aspect-[3/4] sm:aspect-video bg-slate-900 flex items-center justify-center relative">
              <iframe 
                src={`https://archive.org/embed/${viewingBook.id}&playlist=1`} 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-32 animate-fadeIn">
      <header className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-slate-800">Islamic Library</h2>
          <p className="text-slate-500">Search and read thousands of authentic <span className="text-emerald-600 font-bold">Urdu</span> Islamic PDFs</p>
        </div>

        <form onSubmit={handleSearch} className="flex-1 lg:max-w-md relative">
          <input 
            type="text"
            placeholder="اردو کتب تلاش کریں (مثلاً: وظائف، حج)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none text-right arabic-text text-lg"
            dir="rtl"
          />
          <div className="absolute left-4 top-4 text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <button type="submit" className="hidden">Search</button>
        </form>
      </header>

      {recentlyOpened.length > 0 && (
        <section>
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
            <span className="w-2 h-8 bg-emerald-500 rounded-full"></span>
            <span>Jump Back In</span>
          </h3>
          <div className="flex space-x-6 overflow-x-auto pb-6 scrollbar-hide">
            {recentlyOpened.map(book => (
              <div 
                key={book.id}
                onClick={() => openBook(book)}
                className="flex-shrink-0 w-36 cursor-pointer group"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md mb-3 group-hover:scale-105 transition-all group-hover:shadow-xl relative border border-slate-100">
                  <img src={book.coverUrl} className="w-full h-full object-cover" alt={book.title} />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                </div>
                <p className="text-[10px] font-bold text-slate-800 truncate px-1 uppercase tracking-tight arabic-text text-center" dir="rtl">{book.title}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="animate-pulse space-y-4">
              <div className="aspect-[3/4] bg-slate-200 rounded-3xl"></div>
              <div className="h-4 bg-slate-200 rounded w-3/4 mx-auto"></div>
              <div className="h-3 bg-slate-100 rounded w-1/2 mx-auto"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {books.length > 0 ? books.map(book => (
            <div 
              key={book.id}
              onClick={() => openBook(book)}
              className="bg-white rounded-3xl p-4 flex flex-col border border-slate-100 hover:border-emerald-300 hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-5 relative shadow-md">
                <img 
                  src={book.coverUrl} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={book.title}
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/islamic/400/600'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                   <p className="text-white text-[11px] font-medium leading-relaxed italic line-clamp-3 arabic-text text-right" dir="rtl">{book.description}</p>
                </div>
              </div>
              <div className="space-y-1 mb-6 flex-grow">
                <h4 className="text-base font-bold text-slate-800 group-hover:text-emerald-700 transition-colors line-clamp-2 min-h-[48px] arabic-text text-right" dir="rtl">{book.title}</h4>
                <p className="text-emerald-600 text-[10px] font-bold uppercase tracking-widest truncate arabic-text text-right" dir="rtl">{book.author}</p>
              </div>
              <div className="mt-auto flex gap-2">
                <button 
                  onClick={(e) => { e.stopPropagation(); openBook(book); }}
                  className="flex-1 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-bold text-xs hover:bg-emerald-600 hover:text-white transition-all"
                >
                  پڑھیں
                </button>
                <button 
                  onClick={(e) => handleDownload(e, book)}
                  className="px-3 py-2 bg-slate-50 text-slate-400 rounded-xl hover:bg-emerald-600 hover:text-white transition-all"
                  title="Direct PDF"
                >
                  <Icons.Download />
                </button>
              </div>
            </div>
          )) : (
            <div className="col-span-full py-20 text-center space-y-4">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
                <Icons.Books />
              </div>
              <p className="text-slate-500 font-medium">"{searchQuery}" کے لیے کوئی کتاب نہیں ملی۔</p>
              <button onClick={() => { setSearchQuery(''); loadBooks(); }} className="text-emerald-600 font-bold hover:underline">دوبارہ تلاش کریں</button>
            </div>
          )}
        </div>
      )}
      
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default BooksSection;
