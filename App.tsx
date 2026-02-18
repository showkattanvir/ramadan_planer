
import React, { useState, useEffect } from 'react';
import { RAMADAN_DAYS, SALAT_LIST, CHECKLIST_ITEMS } from './constants';
import { UserProgress } from './types';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DailyPlanner from './components/DailyPlanner';
import Guidance from './components/Guidance';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'planner' | 'guidance'>('planner');
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [progress, setProgress] = useState<UserProgress>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Initialize data from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('ramadan_planner_progress');
    if (savedProgress) {
      try {
        setProgress(JSON.parse(savedProgress));
      } catch (e) {
        console.error("Failed to parse local storage data", e);
      }
    }
  }, []);

  // Save to localStorage whenever progress changes
  useEffect(() => {
    if (Object.keys(progress).length > 0) {
      localStorage.setItem('ramadan_planner_progress', JSON.stringify(progress));
    }
  }, [progress]);

  const updateSalat = (day: number, salatName: string, type: 'farz' | 'sunnah', value: boolean) => {
    setProgress(prev => {
      const dayProgress = prev[day] || { 
        salat: {}, 
        checklist: {}, 
        quran: { ayat: '', page: '', para: '' },
        specialAchievement: '' 
      };
      const salatState = dayProgress.salat[salatName] || { farz: false, sunnah: false };
      
      return {
        ...prev,
        [day]: {
          ...dayProgress,
          salat: {
            ...dayProgress.salat,
            [salatName]: { ...salatState, [type]: value }
          }
        }
      };
    });
  };

  const updateChecklist = (day: number, itemName: string, value: boolean) => {
    setProgress(prev => {
      const dayProgress = prev[day] || { 
        salat: {}, 
        checklist: {}, 
        quran: { ayat: '', page: '', para: '' },
        specialAchievement: '' 
      };
      return {
        ...prev,
        [day]: {
          ...dayProgress,
          checklist: { ...dayProgress.checklist, [itemName]: value }
        }
      };
    });
  };

  const updateQuran = (day: number, field: 'ayat' | 'page' | 'para', value: string) => {
    setProgress(prev => {
      const dayProgress = prev[day] || { 
        salat: {}, 
        checklist: {}, 
        quran: { ayat: '', page: '', para: '' },
        specialAchievement: '' 
      };
      return {
        ...prev,
        [day]: {
          ...dayProgress,
          quran: { ...dayProgress.quran, [field]: value }
        }
      };
    });
  };

  const updateAchievement = (day: number, text: string) => {
    setProgress(prev => {
      const dayProgress = prev[day] || { 
        salat: {}, 
        checklist: {}, 
        quran: { ayat: '', page: '', para: '' },
        specialAchievement: '' 
      };
      return {
        ...prev,
        [day]: {
          ...dayProgress,
          specialAchievement: text
        }
      };
    });
  };

  const exportData = () => {
    const dataStr = JSON.stringify(progress, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'ramadan_planner_backup.json');
    linkElement.click();
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const files = event.target.files;
    if (!files || files.length === 0) return;
    fileReader.readAsText(files[0], "UTF-8");
    fileReader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        setProgress(json);
        alert("ডাটা সফলভাবে আপলোড করা হয়েছে!");
        setIsSidebarOpen(false);
      } catch (err) {
        alert("ভুল ফাইল ফরম্যাট!");
      }
    };
  };

  return (
    <div className="min-h-screen flex bg-emerald-50/30">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static transition-transform duration-300 ease-in-out`}>
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} 
          currentDay={currentDayIndex + 1}
          setDay={(idx) => { setCurrentDayIndex(idx); setIsSidebarOpen(false); }}
          onExport={exportData}
          onImport={importData}
          closeSidebar={() => setIsSidebarOpen(false)}
        />
      </div>

      <main className="flex-1 w-full overflow-x-hidden">
        {/* Mobile Navbar */}
        <div className="md:hidden bg-emerald-900 text-white p-4 flex items-center justify-between sticky top-0 z-30 shadow-lg">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <img src="https://png.pngtree.com/png-vector/20250218/ourlarge/pngtree-ramadan-logo-art-premeum-png-image_15506448.png" className="w-8 h-8" alt="Logo" />
            <span className="font-bold text-amber-400">রমাদান প্ল্যানার</span>
          </div>
          <div className="w-10"></div> {/* Spacer for center alignment */}
        </div>

        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          <Header activeTab={activeTab} day={currentDayIndex + 1} />

          <div className="mt-6">
            {activeTab === 'planner' ? (
              <DailyPlanner 
                data={RAMADAN_DAYS[currentDayIndex] || RAMADAN_DAYS[0]} 
                userDayProgress={progress[currentDayIndex + 1] || { 
                  salat: {}, 
                  checklist: {}, 
                  quran: { ayat: '', page: '', para: '' },
                  specialAchievement: '' 
                }}
                onSalatChange={updateSalat}
                onChecklistChange={updateChecklist}
                onQuranChange={updateQuran}
                onAchievementChange={updateAchievement}
              />
            ) : (
              <Guidance />
            )}
          </div>

          <footer className="mt-12 text-center text-slate-400 text-xs pb-10">
            <p>© Inspired by As-Sunnah Foundation | Developed by Showkat Tanvir</p>
            <p></p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
