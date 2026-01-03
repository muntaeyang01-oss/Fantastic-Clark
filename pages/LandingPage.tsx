
import React, { useEffect, useState } from 'react';
import { useSite } from '../context/SiteContext';
import Layout from '../components/Layout';

const LandingPage: React.FC = () => {
  const { data } = useSite();
  const { config, services, posts } = data;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shareSite = () => {
    if (navigator.share) {
      navigator.share({
        title: '판타스틱 클락',
        text: '프리미엄 카지노 에이전시 판타스틱 클락을 만나보세요.',
        url: window.location.href,
      });
    } else {
      alert('링크가 복사되었습니다.');
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={config.heroImage} 
            className="w-full h-full object-cover scale-110 animate-[pulse_10s_infinite]" 
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl animate-fadeInUp">
          <span className="inline-block px-4 py-1 rounded-full border border-white/20 text-xs font-bold tracking-[0.3em] uppercase mb-6 bg-white/5 backdrop-blur-sm">
            Exclusive Luxury Experience
          </span>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter purple-glow" style={{ color: config.primaryColor }}>
            {config.heroTitle}
          </h1>
          <p className="text-lg md:text-2xl text-zinc-300 max-w-3xl mx-auto font-light leading-relaxed mb-12">
            {config.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#booking" 
              className="group relative px-12 py-5 rounded-full font-bold uppercase tracking-widest overflow-hidden transition-all shadow-[0_0_30px_rgba(138,43,226,0.3)]"
              style={{ backgroundColor: config.primaryColor }}
            >
              <span className="relative z-10">예약 및 상담 문의</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </a>
            <button 
              onClick={shareSite}
              className="px-10 py-5 rounded-full font-bold uppercase tracking-widest border border-white/20 hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
              </svg>
              공유하기
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-black relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-purple-600/20 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <img 
              src="https://images.unsplash.com/photo-1511193311914-0346f16fea90?auto=format&fit=crop&q=80&w=1200" 
              className="rounded-[3rem] shadow-2xl relative z-10 border border-white/10"
              alt="Casino interior"
            />
          </div>
          <div>
            <h2 className="text-sm uppercase tracking-[0.5em] text-zinc-500 mb-6 font-bold flex items-center gap-4">
              <span className="w-12 h-[1px] bg-zinc-800"></span> 
              Professional Agency
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold mb-10 leading-tight">
              신뢰를 디자인하는 <br/>
              <span style={{ color: config.primaryColor }}>{config.heroTitle}</span>
            </h3>
            <p className="text-xl text-zinc-400 leading-relaxed font-light mb-8">
              {config.aboutText}
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
              <div>
                <div className="text-4xl font-black mb-2" style={{ color: config.primaryColor }}>10+</div>
                <div className="text-zinc-500 text-sm uppercase font-bold tracking-widest">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-2" style={{ color: config.primaryColor }}>24/7</div>
                <div className="text-zinc-500 text-sm uppercase font-bold tracking-widest">VIP Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-sm uppercase tracking-[0.3em] text-zinc-500 mb-4 font-bold">Our Premium Services</h2>
            <h3 className="text-4xl md:text-6xl font-black">당신만을 위한 VIP 케어</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {services.map((service) => (
              <div key={service.id} className="p-10 rounded-[2.5rem] glass hover-lift border border-white/5 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-black border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
                   <div className="w-8 h-8 rounded-full blur-[2px] opacity-50" style={{ backgroundColor: config.primaryColor }}></div>
                   <div className="w-4 h-4 rounded-full absolute" style={{ backgroundColor: config.primaryColor }}></div>
                </div>
                <h4 className="text-2xl font-bold mb-6 group-hover:text-white transition-colors">{service.title}</h4>
                <p className="text-zinc-500 leading-relaxed group-hover:text-zinc-300 transition-colors">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Section */}
      <section id="posts" className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-sm uppercase tracking-[0.3em] text-zinc-500 mb-4 font-bold">Latest News</h2>
              <h3 className="text-4xl font-bold">공지사항 & 업데이트</h3>
            </div>
            <div className="hidden md:block w-32 h-px bg-zinc-800"></div>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {posts.map(post => (
              <div key={post.id} className="group p-8 rounded-3xl bg-zinc-900/40 border border-white/5 hover:bg-zinc-900 transition-all cursor-default flex flex-col md:flex-row gap-6">
                <div className="md:w-32 flex-shrink-0">
                  <div className="text-3xl font-black text-zinc-800 group-hover:text-purple-900 transition-colors font-mono">{post.date.split('-')[2]}</div>
                  <div className="text-xs text-zinc-600 uppercase tracking-widest font-bold">{post.date.split('-')[0]}.{post.date.split('-')[1]}</div>
                </div>
                <div className="flex-grow">
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{post.title}</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2">{post.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-32 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto rounded-[4rem] p-12 md:p-24 border border-white/5 relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] bg-zinc-900">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-purple-600/5 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10 text-center">
            <h2 className="text-sm uppercase tracking-[0.5em] text-zinc-500 mb-8 font-bold">Contact Agent</h2>
            <h3 className="text-4xl md:text-8xl font-black mb-16 leading-[1.1] tracking-tighter">
              Ready to Win? <br/>
              <span style={{ color: config.primaryColor }}>Consult {config.agentName}</span>
            </h3>

            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <a 
                href={`https://qr.kakao.com/talk/${config.kakaoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-8 rounded-[2rem] bg-[#FEE500] text-black font-black text-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-4">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e3/KakaoTalk_logo.svg" className="w-8 h-8" alt="Kakao" />
                  <span>Kakaotalk</span>
                </div>
                <span className="text-sm bg-black/10 px-3 py-1 rounded-full">{config.kakaoId}</span>
              </a>
              <a 
                href={`https://t.me/${config.telegramId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-8 rounded-[2rem] bg-[#0088cc] text-white font-black text-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-blue-500/20"
              >
                <div className="flex items-center gap-4">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" className="w-8 h-8" alt="Telegram" />
                  <span>Telegram</span>
                </div>
                <span className="text-sm bg-white/10 px-3 py-1 rounded-full">{config.telegramId}</span>
              </a>
            </div>
            
            <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Visa_2021.svg" className="h-6" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-8" alt="Mastercard" />
              <div className="text-xl font-black italic">CLARK CASINO</div>
              <div className="text-xl font-black italic">MACAU VIP</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LandingPage;
