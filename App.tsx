
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AudioPlayer from './components/AudioPlayer';
import Home from './pages/Home';
import QuranSection from './pages/QuranSection';
import TafseerSection from './pages/TafseerSection';
import BooksSection from './pages/BooksSection';
import DalailSection from './pages/DalailSection';
import Community from './pages/Community';
import Contact from './pages/Contact';
import Rate from './pages/Rate';
import About from './pages/About';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import { AudioClip, AppRoute, User } from './types';
import { Logo } from './constants';
import { useLocalStorage } from './hooks/useLocalStorage';

const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-emerald-900 flex flex-col items-center justify-center z-[9999]">
      <div className="relative">
        <Logo className="w-40 h-40 mb-6 scale-110 animate-pulse" />
        <div className="absolute inset-0 border-4 border-amber-500 rounded-full animate-ping opacity-20"></div>
      </div>
      <h1 className="text-white text-4xl font-bold tracking-tight animate-fadeIn">Noor ul Burhan</h1>
      <p className="text-emerald-400 text-sm uppercase tracking-widest mt-4 animate-fadeIn">Purity in Faith • Wisdom in Knowledge</p>
      
      <div className="mt-12 w-48 h-1.5 bg-emerald-800 rounded-full overflow-hidden">
        <div className="h-full bg-amber-500 animate-[loading_2s_ease-in-out_infinite]"></div>
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode; user: User | null }> = ({ children, user }) => {
  if (!user?.isLoggedIn) {
    return <Navigate to={AppRoute.SIGN_IN} replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [activeAudio, setActiveAudio] = useState<AudioClip | null>(null);
  const [user, setUser] = useLocalStorage<User | null>('auth_user', null);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  const handleLogin = (userData: { name: string; email: string }) => {
    setUser({ ...userData, isLoggedIn: true });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route path={AppRoute.SIGN_IN} element={<SignIn onLogin={handleLogin} />} />
        <Route path={AppRoute.SIGN_UP} element={<SignUp onLogin={handleLogin} />} />
        
        <Route path="*" element={
          <ProtectedRoute user={user}>
            <Layout>
              <Routes>
                <Route path={AppRoute.HOME} element={<Home />} />
                <Route path={AppRoute.QURAN} element={<QuranSection onPlay={setActiveAudio} />} />
                <Route path={AppRoute.TAFSEER} element={<TafseerSection onPlay={setActiveAudio} />} />
                <Route path={AppRoute.BOOKS} element={<BooksSection />} />
                <Route path={AppRoute.DALAIL} element={<DalailSection onPlayAudio={setActiveAudio} />} />
                <Route path={AppRoute.COMMUNITY} element={<Community />} />
                <Route path={AppRoute.CONTACT} element={<Contact />} />
                <Route path={AppRoute.RATE} element={<Rate />} />
                <Route path={AppRoute.ABOUT} element={<About />} />
                <Route path="*" element={<Navigate to={AppRoute.HOME} replace />} />
              </Routes>
            </Layout>
            <AudioPlayer clip={activeAudio} onClose={() => setActiveAudio(null)} />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
};

export default App;
