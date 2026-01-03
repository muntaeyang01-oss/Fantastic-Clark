
import React from 'react';
import { useSite } from '../context/SiteContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data } = useSite();

  return (
    <div className="min-h-screen flex flex-col selection:bg-purple-600 selection:text-white">
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter" style={{ color: data.config.primaryColor }}>
            FANTASTIC CLARK
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest text-gray-400">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#booking" className="hover:text-white transition-colors">Booking</a>
            <a href="#/admin" className="px-3 py-1 rounded bg-white/5 border border-white/10 hover:bg-white/10 transition-all">Admin</a>
          </div>
        </nav>
      </header>
      
      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-zinc-950 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center md:text-left grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ color: data.config.primaryColor }}>FANTASTIC CLARK</h3>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              세계 정상급 프리미엄 카지노 에이전시. 최상의 서비스와 신뢰를 보장합니다.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-widest text-xs">Contact</h4>
            <p className="text-zinc-500 text-sm">Kakao: {data.config.kakaoId}</p>
            <p className="text-zinc-500 text-sm">Telegram: {data.config.telegramId}</p>
          </div>
          <div>
            <p className="text-zinc-600 text-xs">
              © 2024 Fantastic Clark Agency. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
