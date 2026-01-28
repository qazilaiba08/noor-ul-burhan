
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Logo, Icons, COLORS } from '../constants';
import { AppRoute, User } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [user, setUser] = useLocalStorage<User | null>('auth_user', null);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate(AppRoute.SIGN_IN);
  };

  const menuItems = [
    { icon: <Icons.Home />, label: 'Home', path: AppRoute.HOME },
    { icon: <Icons.Quran />, label: 'Quran Shareef', path: AppRoute.QURAN },
    { icon: <Icons.Tafseer />, label: 'Tafseer', path: AppRoute.TAFSEER },
    { icon: <Icons.Books />, label: 'Islamic Books', path: AppRoute.BOOKS },
    { icon: <Icons.Dalail />, label: 'Dalail-ul-Khairat', path: AppRoute.DALAIL },
    { icon: <Icons.Community />, label: 'Community', path: AppRoute.COMMUNITY },
    { icon: <Icons.Contact />, label: 'Contact Us', path: AppRoute.CONTACT },
    { icon: <Icons.Rate />, label: 'Rate Us', path: AppRoute.RATE },
    { icon: <Icons.About />, label: 'About App', path: AppRoute.ABOUT },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 relative">
      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-emerald-900 text-white transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:block
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex flex-col items-center">
          <Logo className="w-20 h-20 mb-3" />
          <h1 className="text-xl font-bold tracking-tight">Noor ul Burhan</h1>
          <p className="text-emerald-300 text-[10px] uppercase tracking-widest mt-1">Quran Kareem Community</p>
        </div>

        <nav className="mt-6 px-4 space-y-1 overflow-y-auto max-h-[calc(100vh-250px)]">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors
                ${isActive ? 'bg-emerald-800 text-amber-400 font-semibold' : 'text-emerald-100 hover:bg-emerald-800/50 hover:text-white'}
              `}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-emerald-800">
           <button 
             onClick={handleLogout}
             className="w-full flex items-center space-x-3 px-4 py-3 text-emerald-300 hover:text-white hover:bg-emerald-800/50 rounded-xl transition-all"
           >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
             <span>Sign Out</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 text-slate-600 lg:hidden hover:bg-slate-100 rounded-md"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <div className="flex items-center space-x-3">
             <div className="lg:hidden"><Logo className="w-10 h-10" /></div>
             <span className="font-bold text-slate-800 hidden sm:inline-block">Noor ul Burhan</span>
          </div>

          <div className="flex items-center space-x-4">
             <div className="flex flex-col items-end mr-2 hidden sm:flex">
               <span className="text-xs font-bold text-slate-800">{user?.name}</span>
               <span className="text-[10px] text-slate-400">Premium Member</span>
             </div>
             <button className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
               {user?.name?.[0].toUpperCase() || 'A'}
             </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
