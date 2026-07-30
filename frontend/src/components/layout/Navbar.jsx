import React from 'react';
import {
  ShieldCheck,
  Compass,
  Library,
  Target,
  Sparkles,
  Settings,
  Sun,
  Moon,
  User
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, isDarkMode, setIsDarkMode, userProfile }) {
  return (
    <header className={`sticky top-0 z-40 border-b ${isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'} backdrop-blur-md px-4 lg:px-8 py-3 transition-colors`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

        {/* Logo & Brand Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('explore')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-600 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 text-white font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-amber-500 bg-clip-text text-transparent">
                LIBRARIA
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
                Trust Verified
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">Authentic Reviews & Curator Ecosystem</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className={`hidden md:flex items-center gap-1 p-1.5 rounded-xl border ${isDarkMode ? 'bg-slate-800/40 border-slate-700/50' : 'bg-slate-100 border-slate-200'}`}>
          <button
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'home'
              ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
              : isDarkMode ? 'text-slate-300 hover:text-white hover:bg-slate-800/60' : 'text-slate-700 hover:bg-slate-200'
              }`}
          >
            <Compass className="w-4 h-4" /> Home
          </button>

          <button
            onClick={() => setActiveTab('discover')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'discover'
              ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
              : isDarkMode ? 'text-slate-300 hover:text-white hover:bg-slate-800/60' : 'text-slate-700 hover:bg-slate-200'
              }`}
          >
            <Library className="w-4 h-4" /> Discover Books
          </button>

          <button
            onClick={() => setActiveTab('collections')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'collections'
              ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
              : isDarkMode ? 'text-slate-300 hover:text-white hover:bg-slate-800/60' : 'text-slate-700 hover:bg-slate-200'
              }`}
          >
            <Target className="w-4 h-4" /> Curated Book Collections
          </button>

          <button
            onClick={() => setActiveTab('ai-assistant')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'ai-assistant'
              ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
              : isDarkMode ? 'text-slate-300 hover:text-white hover:bg-slate-800/60' : 'text-slate-700 hover:bg-slate-200'
              }`}
          >
            <Sparkles className="w-4 h-4 text-purple-400" /> AI Assistant
          </button>
        </nav>

        {/* User Profile & Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition ${isDarkMode ? 'bg-slate-800 hover:bg-slate-700/80 border-slate-700' : 'bg-slate-100 hover:bg-slate-200 border-slate-300'
              }`}
          >
            <img src={userProfile?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'} alt="User" className="w-6 h-6 rounded-full object-cover border border-amber-400" />
            <div className="text-left hidden lg:block">
              <div className={`text-xs font-bold leading-none ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{userProfile?.name || 'User'}</div>
              <div className="text-[10px] text-slate-400 leading-none mt-1 font-mono">Profile</div>
            </div>
          </button>

          {userProfile?.role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`p-2 rounded-lg transition ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              title="Admin Dashboard"
            >
              <Settings className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-lg transition ${isDarkMode ? 'text-slate-400 hover:text-amber-400 hover:bg-slate-800' : 'text-slate-600 hover:text-amber-600 hover:bg-slate-200'
              }`}
            title="Toggle Theme Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
