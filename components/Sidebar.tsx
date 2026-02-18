
import React, { useRef } from 'react';
import { RAMADAN_DAYS } from '../constants';

interface SidebarProps {
  activeTab: 'planner' | 'guidance';
  setActiveTab: (tab: 'planner' | 'guidance') => void;
  currentDay: number;
  setDay: (idx: number) => void;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
  closeSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, currentDay, setDay, onExport, onImport, closeSidebar }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <aside className="w-72 sidebar-gradient text-white flex flex-col shrink-0 h-screen shadow-2xl overflow-hidden">
      <div className="p-6 md:p-8 flex flex-col items-center text-center border-b border-white/10 relative">
        <button 
          onClick={closeSidebar}
          className="md:hidden absolute top-4 right-4 text-white/50 hover:text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative mb-3 md:mb-4">
          <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-20"></div>
          <img 
            src="https://i.ibb.co.com/2124mpdX/pngtree-ramadan-logo-art-premeum-png-image-15506448-removebg-preview.png" 
            alt="Ramadan Moon" 
            className="w-16 h-16 md:w-20 md:h-20 relative z-10 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]" 
          />
        </div>
        <div>
            <h1 className="text-xl md:text-2xl font-bold text-amber-400 tracking-wide">রমাদান প্ল্যানার</h1>
            <p className="text-[10px] text-emerald-100/50 uppercase tracking-widest mt-1">Tanvir Haider</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 md:p-5 space-y-2 md:space-y-3 custom-scrollbar">
        <button 
          onClick={() => setActiveTab('planner')}
          className={`w-full text-left px-5 py-3 md:py-4 rounded-xl md:rounded-2xl transition-all flex items-center gap-3 ${activeTab === 'planner' ? 'bg-amber-500 text-white shadow-lg font-bold' : 'text-emerald-50 hover:bg-white/10'}`}
        >
          <span className="text-lg">📅</span> আজকের প্ল্যানার
        </button>
        <button 
          onClick={() => setActiveTab('guidance')}
          className={`w-full text-left px-5 py-3 md:py-4 rounded-xl md:rounded-2xl transition-all flex items-center gap-3 ${activeTab === 'guidance' ? 'bg-amber-500 text-white shadow-lg font-bold' : 'text-emerald-50 hover:bg-white/10'}`}
        >
          <span className="text-lg">📖</span> নির্দেশিকা ও নিয়ম
        </button>

        <div className="pt-6">
          <p className="text-[10px] font-bold text-amber-400/60 uppercase px-5 mb-3 tracking-widest">দিন পরিবর্তন করুন</p>
          <div className="grid grid-cols-4 gap-2 px-1">
            {RAMADAN_DAYS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setDay(idx)}
                className={`w-full aspect-square flex items-center justify-center rounded-lg md:rounded-xl text-xs md:text-sm font-bold transition-all border ${currentDay === idx + 1 ? 'bg-amber-500 border-amber-400 text-white shadow-lg scale-105' : 'bg-white/5 border-white/5 text-emerald-100 hover:bg-white/10'}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 mt-6 space-y-1">
          <p className="text-[10px] font-bold text-emerald-300/40 uppercase px-5 mb-3 tracking-widest">ব্যাকআপ</p>
          <button 
            onClick={onExport}
            className="w-full text-left px-5 py-2 text-sm text-emerald-100 hover:bg-white/10 rounded-lg flex items-center gap-3 transition-colors"
          >
            📥 ডাটা ডাউনলোড
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-full text-left px-5 py-2 text-sm text-emerald-100 hover:bg-white/10 rounded-lg flex items-center gap-3 transition-colors"
          >
            📤 ডাটা আপলোড
          </button>
          <input type="file" ref={fileInputRef} onChange={onImport} accept=".json" className="hidden" />
        </div>
      </nav>

      <div className="p-4 bg-black/20 m-4 rounded-xl border border-white/5">
          <p className="text-[10px] text-emerald-200/50 leading-relaxed italic text-center">"ধৈর্যের প্রতিদান হলো জান্নাত।"</p>
      </div>
    </aside>
  );
};

export default Sidebar;
