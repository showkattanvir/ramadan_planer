
import React, { useState, useEffect } from 'react';
import { RAMADAN_DAYS, SALAT_LIST, CHECKLIST_ITEMS } from './constants';
import { UserProgress, User } from './types';
import { dbService } from './db';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DailyPlanner from './components/DailyPlanner';
import Guidance from './components/Guidance';
import Auth from './components/Auth';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'planner' | 'guidance'>('planner');
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [progress, setProgress] = useState<UserProgress>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Auth: Check session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('ramadan_current_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  // Database: Fetch progress when user changes
  useEffect(() => {
    const fetchProgress = async () => {
      if (user) {
        setIsLoading(true);
        try {
          const userProgress = await dbService.getProgress(user.id);
          setProgress(userProgress);
        } catch (e) {
          console.error("Failed to fetch progress", e);
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchProgress();
  }, [user]);

  // Database: Save progress whenever it changes
  useEffect(() => {
    const saveProgress = async () => {
      if (user && Object.keys(progress).length >= 0) {
        await dbService.saveProgress(user.id, progress);
      }
    };
    saveProgress();
  }, [progress, user]);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('ramadan_current_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ramadan_current_user');
    setProgress({});
  };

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
    linkElement.setAttribute('download', `${user?.name || 'user'}_ramadan_backup.json`);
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

  if (isLoading && !user) {
    return (
      <div className="min-h-screen bg-emerald-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-400/20 border-t-amber-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex bg-emerald-50/30">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static transition-transform duration-300 ease-in-out`}>
        <Sidebar 
          user={user}
          activeTab={activeTab} 
          setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} 
          currentDay={currentDayIndex + 1}
          setDay={(idx) => { setCurrentDayIndex(idx); setIsSidebarOpen(false); }}
          onExport={exportData}
          onImport={importData}
          onLogout={handleLogout}
          closeSidebar={() => setIsSidebarOpen(false)}
        />
      </div>

      <main className="flex-1 w-full overflow-x-hidden">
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
            <img src="https://i.ibb.co.com/2124mpdX/pngtree-ramadan-logo-art-premeum-png-image-15506448-removebg-preview.png" className="w-8 h-8" alt="Logo" />
            <span className="font-bold text-amber-400">রমাদান প্ল্যানার</span>
          </div>
          <div className="w-10"></div>
        </div>

        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
               <div className="w-10 h-10 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
               <p className="text-sm font-bold text-emerald-800 animate-pulse">ডাটাবেস থেকে তথ্য আনা হচ্ছে...</p>
            </div>
          ) : (
            <>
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
            </>
          )}

          <footer className="mt-12 text-center text-slate-400 text-xs pb-10">
            <p>© আস-সুন্নাহ ফাউন্ডেশন দ্বারা অনুপ্রাণিত |ডেভেলপার শওকত তানভীর</p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
