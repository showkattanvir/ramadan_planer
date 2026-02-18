
import React from 'react';
import { DailyData, UserProgress } from '../types';
import { SALAT_LIST, CHECKLIST_ITEMS } from '../constants';

interface DailyPlannerProps {
  data: DailyData;
  userDayProgress: UserProgress[number];
  onSalatChange: (day: number, salat: string, type: 'farz' | 'sunnah', val: boolean) => void;
  onChecklistChange: (day: number, item: string, val: boolean) => void;
  onQuranChange: (day: number, field: 'ayat' | 'page' | 'para', val: string) => void;
  onAchievementChange: (day: number, text: string) => void;
}

const DailyPlanner: React.FC<DailyPlannerProps> = ({ 
  data, 
  userDayProgress, 
  onSalatChange, 
  onChecklistChange, 
  onQuranChange,
  onAchievementChange 
}) => {
  const voluntaryPrayers = ["তারাবীহ", "তাহাজ্জুদ", "দুহা", "তাহিয়াতুল ওযু"];

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top Section: Ayat, Hadith */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
        {/* Ayat of the Day */}
        <div className="bg-white p-5 md:p-8 rounded-3xl shadow-lg border border-emerald-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 gold-gradient"></div>
          <h3 className="text-lg font-bold text-emerald-800 mb-4 md:mb-6 flex items-center">
            <span className="mr-2 bg-emerald-50 p-1.5 rounded-lg text-emerald-600">📖</span> দিনের আয়াত
          </h3>
          <p className="text-2xl md:text-3xl font-arabic text-center mb-4 md:mb-6 leading-relaxed text-slate-800 font-bold" dir="rtl">
            {data.ayat.arabic}
          </p>
          <div className="p-3 md:p-4 bg-slate-50 rounded-xl border-l-4 border-amber-400">
            <p className="text-slate-600 italic text-sm md:text-lg leading-relaxed">"{data.ayat.translation}"</p>
          </div>
          <div className="mt-3 flex justify-end">
             <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">{data.ayat.reference}</span>
          </div>
        </div>

        {/* Hadith of the Day */}
        <div className="bg-white p-5 md:p-8 rounded-3xl shadow-lg border border-emerald-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 gold-gradient"></div>
          <h3 className="text-lg font-bold text-emerald-800 mb-4 md:mb-6 flex items-center">
            <span className="mr-2 bg-amber-50 p-1.5 rounded-lg text-amber-600">📜</span> দিনের হাদীস
          </h3>
          <p className="text-slate-700 leading-relaxed text-sm md:text-lg mb-4 md:mb-6 font-medium">
            {data.hadith.text}
          </p>
          <div className="flex justify-end">
            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">{data.hadith.reference}</span>
          </div>
        </div>
      </div>

      {/* Dua Section */}
      <div className="bg-emerald-900 text-white p-6 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden border-2 border-amber-400/20">
        <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-8 flex items-center text-amber-400">
          <span className="mr-2 bg-white/10 p-1.5 rounded-lg">🤲</span> দিনের দু'আ
        </h3>
        <p className="text-2xl md:text-4xl font-arabic text-center mb-6 md:mb-8 leading-relaxed font-bold" dir="rtl">
          {data.dua.arabic}
        </p>
        <div className="text-center">
            <p className="text-emerald-100 text-sm md:text-xl italic mb-3">"{data.dua.translation}"</p>
            <p className="text-[10px] text-amber-400/60 font-bold tracking-widest uppercase">{data.dua.reference}</p>
        </div>
      </div>

      {/* Daily Task Card */}
      <div className="bg-amber-50 border-l-8 border-amber-500 p-4 md:p-6 rounded-2xl md:rounded-3xl flex items-center gap-4 shadow-md">
         <div className="hidden sm:block bg-amber-500 text-white p-3 rounded-xl font-bold">কাজ</div>
         <p className="text-amber-900 text-sm md:text-lg font-bold"><span className="sm:hidden text-amber-600 font-black">কাজ: </span>{data.task}</p>
      </div>

      {/* Trackers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* Salat Tracker */}
        <div className="bg-white p-5 md:p-8 rounded-3xl shadow-xl border border-emerald-50">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center border-b pb-4">
            <span className="mr-2">🕌</span> সালাত ট্র্যাকার
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-3 text-[10px] font-black text-emerald-800 uppercase tracking-tighter opacity-50">
              <span>নামাজ</span>
              <span className="text-center">ফরয</span>
              <span className="text-center">সুন্নত</span>
            </div>
            {SALAT_LIST.map(name => (
              <div key={name} className="grid grid-cols-3 items-center py-2 border-b border-slate-50 last:border-0">
                <span className="text-xs md:text-sm font-bold text-slate-600">{name}</span>
                <div className="flex justify-center">
                  {!voluntaryPrayers.includes(name) ? (
                    <input 
                      type="checkbox" 
                      checked={userDayProgress.salat[name]?.farz || false}
                      onChange={(e) => onSalatChange(data.day, name, 'farz', e.target.checked)}
                      className="w-5 h-5 md:w-6 md:h-6 accent-emerald-600"
                    />
                  ) : <span className="text-slate-100">—</span>}
                </div>
                <div className="flex justify-center">
                  <input 
                    type="checkbox" 
                    checked={userDayProgress.salat[name]?.sunnah || false}
                    onChange={(e) => onSalatChange(data.day, name, 'sunnah', e.target.checked)}
                    className="w-5 h-5 md:w-6 md:h-6 accent-amber-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quran and Names */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-emerald-50">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">📖 কুরআন</h3>
            <div className="grid grid-cols-3 gap-2">
              {['ayat', 'page', 'para'].map((field) => (
                <div key={field}>
                  <label className="text-[9px] font-bold text-slate-400 block mb-1 uppercase text-center">{field === 'ayat' ? 'আয়াত' : field === 'page' ? 'পৃষ্ঠা' : 'পারা'}</label>
                  <input 
                    type="text" 
                    value={userDayProgress.quran[field as keyof typeof userDayProgress.quran]}
                    onChange={(e) => onQuranChange(data.day, field as any, e.target.value)}
                    className="w-full bg-slate-50 p-2 rounded-lg text-center text-xs font-bold focus:ring-1 focus:ring-emerald-500 outline-none" 
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl border border-emerald-50">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">✨ আল্লাহর নাম</h3>
            <div className="space-y-3">
              {data.allahNames.map((name, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-emerald-50/50 rounded-xl">
                  <span className="text-xs font-bold text-slate-700">{name.translation}</span>
                  <span className="text-lg font-arabic font-bold text-emerald-900">{name.arabic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Checklist */}
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-emerald-50">
          <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">✅ চেকলিস্ট</h3>
          <div className="space-y-1 md:space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
            {CHECKLIST_ITEMS.map(item => (
              <label key={item} className="flex items-center p-2 rounded-xl hover:bg-emerald-50 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={userDayProgress.checklist[item] || false}
                  onChange={(e) => onChecklistChange(data.day, item, e.target.checked)}
                  className="w-5 h-5 rounded border-emerald-300 text-emerald-600 mr-3" 
                />
                <span className="text-xs md:text-sm font-semibold text-slate-600">{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Achievement */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-emerald-50">
        <h3 className="text-lg font-bold text-emerald-900 mb-4">🏆 বিশেষ অর্জন</h3>
        <textarea 
          value={userDayProgress.specialAchievement}
          onChange={(e) => onAchievementChange(data.day, e.target.value)}
          placeholder="আজকে বিশেষ কোনো আমল করেছেন? এখানে লিখে রাখুন..." 
          className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 focus:border-emerald-500 outline-none min-h-[100px] text-sm md:text-lg"
        />
      </div>
    </div>
  );
};

export default DailyPlanner;
