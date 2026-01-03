
import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';

const AdminDashboard: React.FC = () => {
  const { data, updateConfig, addPost, deletePost, updateService } = useSite();
  const [activeTab, setActiveTab] = useState<'general' | 'posts' | 'services'>('general');
  
  const [configForm, setConfigForm] = useState(data.config);
  const [postForm, setPostForm] = useState({ title: '', content: '' });

  const handleConfigSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig(configForm);
    alert('설정이 실시간으로 반영되었습니다.');
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postForm.title || !postForm.content) return;
    addPost(postForm);
    setPostForm({ title: '', content: '' });
    alert('게시글이 성공적으로 등록되었습니다.');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col lg:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 bg-zinc-900/50 backdrop-blur-xl border-r border-white/5 p-8 flex flex-col">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center font-black text-black">F</div>
          <div className="text-lg font-black tracking-widest">ADMIN PANEL</div>
        </div>
        
        <nav className="flex-grow space-y-2">
          {[
            { id: 'general', label: '사이트 브랜딩', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
            { id: 'posts', label: '게시글 & 공지', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z' },
            { id: 'services', label: '서비스 항목', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${
                activeTab === tab.id ? 'bg-purple-600 text-white shadow-[0_10px_30px_rgba(138,43,226,0.3)] scale-[1.02]' : 'text-zinc-500 hover:bg-white/5'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={tab.icon}></path></svg>
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-10">
          <a href="/" className="flex items-center justify-center gap-2 w-full py-4 bg-zinc-800 rounded-2xl text-zinc-300 text-sm font-bold hover:bg-zinc-700 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            홈페이지로 이동
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 lg:p-20 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {activeTab === 'general' && (
            <div className="animate-fadeInUp">
              <header className="mb-12">
                <h2 className="text-4xl font-black mb-2">사이트 브랜딩 설정</h2>
                <p className="text-zinc-500">웹사이트의 전반적인 비주얼과 기본 정보를 관리합니다.</p>
              </header>

              <form onSubmit={handleConfigSave} className="space-y-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="block text-zinc-500 text-xs uppercase tracking-widest font-black">브랜드 메인 타이틀</label>
                    <input 
                      type="text" 
                      value={configForm.heroTitle} 
                      onChange={e => setConfigForm({...configForm, heroTitle: e.target.value})}
                      className="w-full bg-zinc-900 border border-white/5 rounded-2xl p-5 text-white focus:border-purple-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-zinc-500 text-xs uppercase tracking-widest font-black">포인트 테마 색상</label>
                    <div className="flex gap-4">
                      <div className="relative group">
                        <input 
                          type="color" 
                          value={configForm.primaryColor} 
                          onChange={e => setConfigForm({...configForm, primaryColor: e.target.value})}
                          className="h-16 w-16 bg-transparent border-none cursor-pointer rounded-2xl overflow-hidden"
                        />
                        <div className="absolute inset-0 pointer-events-none rounded-2xl ring-2 ring-white/10 group-hover:ring-white/20"></div>
                      </div>
                      <input 
                        type="text" 
                        value={configForm.primaryColor} 
                        onChange={e => setConfigForm({...configForm, primaryColor: e.target.value})}
                        className="flex-1 bg-zinc-900 border border-white/5 rounded-2xl p-5 text-white font-mono uppercase"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-zinc-500 text-xs uppercase tracking-widest font-black">히어로 배경 이미지 URL</label>
                  <input 
                    type="text" 
                    value={configForm.heroImage} 
                    onChange={e => setConfigForm({...configForm, heroImage: e.target.value})}
                    className="w-full bg-zinc-900 border border-white/5 rounded-2xl p-5 text-white outline-none"
                    placeholder="https://..."
                  />
                  {configForm.heroImage && (
                    <div className="mt-2 h-40 w-full rounded-2xl overflow-hidden border border-white/5">
                      <img src={configForm.heroImage} className="w-full h-full object-cover opacity-50" alt="Preview" />
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <label className="block text-zinc-500 text-xs uppercase tracking-widest font-black">메인 슬로건</label>
                  <input 
                    type="text" 
                    value={configForm.heroSubtitle} 
                    onChange={e => setConfigForm({...configForm, heroSubtitle: e.target.value})}
                    className="w-full bg-zinc-900 border border-white/5 rounded-2xl p-5 text-white outline-none"
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-zinc-500 text-xs uppercase tracking-widest font-black">에이전시 상세 소개</label>
                  <textarea 
                    rows={6}
                    value={configForm.aboutText} 
                    onChange={e => setConfigForm({...configForm, aboutText: e.target.value})}
                    className="w-full bg-zinc-900 border border-white/5 rounded-2xl p-5 text-white resize-none outline-none leading-relaxed"
                  ></textarea>
                </div>

                <div className="p-8 bg-zinc-900/50 rounded-[2rem] border border-white/5 space-y-8">
                  <h3 className="text-xl font-bold border-b border-white/5 pb-4">상담원 & SNS 정보</h3>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                      <label className="text-zinc-500 text-xs font-bold uppercase">상담원 이름</label>
                      <input 
                        type="text" 
                        value={configForm.agentName} 
                        onChange={e => setConfigForm({...configForm, agentName: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-xl p-4 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-zinc-500 text-xs font-bold uppercase">카톡 ID</label>
                      <input 
                        type="text" 
                        value={configForm.kakaoId} 
                        onChange={e => setConfigForm({...configForm, kakaoId: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-xl p-4 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-zinc-500 text-xs font-bold uppercase">텔레그램 ID</label>
                      <input 
                        type="text" 
                        value={configForm.telegramId} 
                        onChange={e => setConfigForm({...configForm, telegramId: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-xl p-4 text-white"
                      />
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full py-6 bg-purple-600 rounded-3xl font-black text-xl hover:bg-purple-700 transition-all transform active:scale-[0.98] shadow-2xl shadow-purple-600/20">
                  실시간 브랜딩 적용하기
                </button>
              </form>
            </div>
          )}

          {activeTab === 'posts' && (
            <div className="animate-fadeInUp">
              <header className="mb-12">
                <h2 className="text-4xl font-black mb-2">게시글 관리</h2>
                <p className="text-zinc-500">최신 뉴스 및 공지사항을 등록하거나 삭제합니다.</p>
              </header>
              
              <form onSubmit={handlePostSubmit} className="mb-16 p-10 bg-zinc-900 rounded-[2.5rem] border border-white/5 space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  새 공지사항 작성
                </h3>
                <input 
                  placeholder="게시글 제목" 
                  value={postForm.title}
                  onChange={e => setPostForm({...postForm, title: e.target.value})}
                  className="w-full bg-black border border-white/10 rounded-2xl p-5 text-white font-bold text-lg outline-none focus:border-purple-500"
                />
                <textarea 
                  placeholder="공지 내용을 상세히 입력하세요..." 
                  rows={4}
                  value={postForm.content}
                  onChange={e => setPostForm({...postForm, content: e.target.value})}
                  className="w-full bg-black border border-white/10 rounded-2xl p-5 text-white resize-none outline-none leading-relaxed"
                ></textarea>
                <button className="w-full py-5 bg-white text-black font-black rounded-2xl hover:bg-zinc-200 transition-colors text-lg">
                  게시글 등록 완료
                </button>
              </form>

              <div className="space-y-4">
                {data.posts.map(post => (
                  <div key={post.id} className="flex items-center justify-between p-8 bg-zinc-900/40 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
                    <div>
                      <div className="text-xs text-zinc-600 font-mono mb-1">{post.date}</div>
                      <div className="text-xl font-bold">{post.title}</div>
                      <div className="text-sm text-zinc-500 line-clamp-1 mt-1">{post.content}</div>
                    </div>
                    <button 
                      onClick={() => { if(confirm('삭제하시겠습니까?')) deletePost(post.id); }}
                      className="p-4 text-zinc-600 hover:text-red-500 hover:bg-red-500/5 rounded-2xl transition-all"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="animate-fadeInUp">
               <header className="mb-12">
                <h2 className="text-4xl font-black mb-2">서비스 리스트</h2>
                <p className="text-zinc-500">에이전시가 제공하는 핵심 서비스들을 관리합니다.</p>
              </header>
              <div className="grid gap-8">
                {data.services.map(service => (
                  <div key={service.id} className="p-10 bg-zinc-900 border border-white/5 rounded-[2.5rem] space-y-6 hover:border-purple-500/30 transition-all">
                    <div className="space-y-2">
                      <label className="text-zinc-500 text-xs font-black uppercase tracking-widest">서비스 명칭</label>
                      <input 
                        value={service.title} 
                        onChange={e => updateService(service.id, { title: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-2xl p-5 text-white font-black text-2xl outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-zinc-500 text-xs font-black uppercase tracking-widest">상세 설명</label>
                      <textarea 
                        value={service.description} 
                        onChange={e => updateService(service.id, { description: e.target.value })}
                        rows={3}
                        className="w-full bg-black border border-white/10 rounded-2xl p-5 text-white text-lg outline-none resize-none leading-relaxed"
                      ></textarea>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
