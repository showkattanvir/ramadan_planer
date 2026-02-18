
import React, { useState } from 'react';
import { User } from '../types';
import { dbService } from '../db';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password || (!isLogin && !name)) {
      setError("সবগুলো ঘর সঠিকভাবে পূরণ করুন।");
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        const user = await dbService.login(email, password);
        onLogin(user);
      } else {
        const user = await dbService.signup(name, email, password);
        onLogin(user);
      }
    } catch (err: any) {
      setError(err.message || 'কিছু একটা ভুল হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-emerald-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/islamic-art.png")' }}></div>
      
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative z-10 border-4 border-amber-400/20">
        <div className="sidebar-gradient p-8 text-center relative">
          <img 
            src="https://i.ibb.co.com/2124mpdX/pngtree-ramadan-logo-art-premeum-png-image-15506448-removebg-preview.png" 
            alt="Logo" 
            className="w-20 h-20 mx-auto mb-3 drop-shadow-lg" 
          />
          <h1 className="text-2xl font-bold text-amber-400">রমাদান প্ল্যানার</h1>
          <p className="text-emerald-100 text-xs mt-1 opacity-70">ব্যক্তিগত ইবাদত ট্র্যাকিং সিস্টেম</p>
        </div>

        <div className="p-8">
          <div className="flex bg-emerald-50 p-1 rounded-2xl mb-6">
            <button 
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${isLogin ? 'bg-emerald-700 text-white shadow-md' : 'text-emerald-800'}`}
            >
              প্রবেশ (Login)
            </button>
            <button 
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${!isLogin ? 'bg-emerald-700 text-white shadow-md' : 'text-emerald-800'}`}
            >
              নতুন অ্যাকাউন্ট (Signup)
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-rose-50 border-l-4 border-rose-500 text-rose-700 text-xs font-bold rounded-lg animate-pulse">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="animate-in slide-in-from-top-2">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 mb-1 block tracking-wider">আপনার নাম</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-5 focus:ring-2 focus:ring-emerald-500 outline-none text-sm transition-all" 
                  placeholder="পুরো নাম লিখুন"
                />
              </div>
            )}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 mb-1 block tracking-wider">ইমেইল ঠিকানা</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-5 focus:ring-2 focus:ring-emerald-500 outline-none text-sm transition-all" 
                placeholder="example@mail.com"
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 mb-1 block tracking-wider">পাসওয়ার্ড</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-5 focus:ring-2 focus:ring-emerald-500 outline-none text-sm transition-all" 
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full gold-gradient text-white font-bold py-4 rounded-2xl shadow-xl hover:scale-[1.01] active:scale-95 transition-all mt-4 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                isLogin ? 'লগইন করুন' : 'অ্যাকাউন্ট খুলুন'
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-4 grayscale opacity-40">
             <img src="https://img.icons8.com/color/48/mongodb.png" className="w-6 h-6" alt="MongoDB" />
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Database Synced</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
