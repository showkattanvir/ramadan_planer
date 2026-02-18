
import React from 'react';

interface HeaderProps {
  activeTab: 'planner' | 'guidance';
  day: number;
}

const Header: React.FC<HeaderProps> = ({ activeTab, day }) => {
  return (
    <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 className="text-3xl font-bold text-slate-800">
          {activeTab === 'planner' ? `রমাদান: দিন ${day}` : 'নির্দেশিকা ও আমল'}
        </h2>
        <p className="text-emerald-600 font-medium">
          {activeTab === 'planner' ? 'মাসব্যাপী আত্মশুদ্ধির পরিকল্পনা' : 'রমাদানকে ফলপ্রসূ করার নিয়মাবলী'}
        </p>
      </div>
      
      {activeTab === 'planner' && (
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-emerald-100">
          <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-sm font-semibold text-emerald-800">আজকের আমল চলমান</span>
        </div>
      )}
    </header>
  );
};

export default Header;
