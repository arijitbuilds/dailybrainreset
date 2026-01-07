
import React, { useState, useEffect, useRef } from 'react';
import { AppScreen, UserStats, DailyData, AppTheme, Task } from './types';
import { getStats, updateStatsAfterCompletion, isCompletedToday } from './services/streakService';
import { getDailyData } from './constants';
import { audioService } from './services/audioService';

const THEMES: Record<AppTheme, { name: string; primary: string; secondary: string; accent: string; bgClass: string; btnClass: string; textClass: string; hex: string; lightHex: string }> = {
  lavender: {
    name: 'ল্যাভেন্ডার ড্রিম',
    primary: 'bg-indigo-400',
    secondary: 'bg-indigo-50',
    accent: 'text-indigo-600',
    bgClass: 'theme-lavender',
    btnClass: 'bg-indigo-400 hover:bg-indigo-500 text-white',
    textClass: 'text-indigo-900',
    hex: '#818cf8',
    lightHex: '#e0e7ff'
  },
  strawberry: {
    name: 'স্ট্রবেরি শেক',
    primary: 'bg-rose-400',
    secondary: 'bg-rose-50',
    accent: 'text-rose-600',
    bgClass: 'theme-strawberry',
    btnClass: 'bg-rose-400 hover:bg-rose-500 text-white',
    textClass: 'text-rose-900',
    hex: '#fb7185',
    lightHex: '#ffe4e6'
  },
  mint: {
    name: 'মিন্ট ম্যাজিক',
    primary: 'bg-teal-400',
    secondary: 'bg-teal-50',
    accent: 'text-teal-600',
    bgClass: 'theme-mint',
    btnClass: 'bg-teal-400 hover:bg-teal-500 text-white',
    textClass: 'text-teal-900',
    hex: '#2dd4bf',
    lightHex: '#ccfbf1'
  },
  peach: {
    name: 'পিচ প্যারাডাইস',
    primary: 'bg-orange-400',
    secondary: 'bg-orange-50',
    accent: 'text-orange-600',
    bgClass: 'theme-peach',
    btnClass: 'bg-orange-400 hover:bg-orange-500 text-white',
    textClass: 'text-orange-900',
    hex: '#fb923c',
    lightHex: '#ffedd5'
  }
};

const STORAGE_KEY = 'daily_brain_reset_stats';
const LOGO_URL = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiEdo59Ne7sHNZ0w1BFasCDDFL_4j9aoF50xXTk_o0NbEKkJh9leZSFQRTxqJuGV1I0ug08OU38dMOFNMe01_ngwM9HaQqYWjezBQgCSqN3G2c5GN5AFv06HSrmkQ8l62mufbmv9M43RMHFDVlTq4K4hCqSg-ztcHDJ5bCCGYwVwbl7fHziyKMORGZw7o4-/s1024/ChatGPT%20Image%20Jan%207,%202026,%2006_42_33%20PM.png";

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-white/70 backdrop-blur-sm custom-card border border-white/50 p-6 sm:p-8 w-full max-w-md mx-auto shadow-xl shadow-slate-200/50 ${className}`}>
    {children}
  </div>
);

const PrimaryButton: React.FC<{ onClick: () => void; children: React.ReactNode; disabled?: boolean; className?: string }> = ({ onClick, children, disabled, className = "" }) => (
  <button
    onClick={() => {
      audioService.play('tap');
      onClick();
    }}
    disabled={disabled}
    className={`w-full py-4 sm:py-5 px-6 rounded-[2rem] text-base sm:text-lg font-bold transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${className}`}
  >
    {children}
  </button>
);

const App: React.FC = () => {
  const [stats, setStats] = useState<UserStats>(getStats());
  const [screen, setScreen] = useState<AppScreen>(AppScreen.HOME);
  const [dailyData] = useState<DailyData>(getDailyData());
  const [currentLogicIndex, setCurrentLogicIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSoundOn, setIsSoundOn] = useState(audioService.isEnabled());
  const [currentTheme, setCurrentTheme] = useState<AppTheme>(stats.theme || 'strawberry');
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(stats.tasks || []);
  const [tempName, setTempName] = useState(stats.userName || '');
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskEmotion, setNewTaskEmotion] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    document.body.className = THEMES[currentTheme].bgClass;
  }, [currentTheme]);

  const saveToStorage = (updatedStats: UserStats) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStats));
    setStats(updatedStats);
  };

  const handleStart = () => {
    isCompletedToday() ? setScreen(AppScreen.RESULT) : setScreen(AppScreen.LOGIC);
  };

  const handleFinish = () => {
    const newStats = updateStatsAfterCompletion();
    const finalStats = { ...newStats, theme: currentTheme, userName: stats.userName, tasks };
    saveToStorage(finalStats);
    audioService.play('success');
    setScreen(AppScreen.RESULT);
  };

  const themeConfig = THEMES[currentTheme];

  return (
    <div className="min-h-[100dvh] flex flex-col max-w-lg mx-auto p-4 sm:p-6 pb-24 sm:pb-32">
      <header className="flex justify-between items-center py-4 mb-4 sm:mb-8 sticky top-0 z-50">
        <div 
          className="w-12 h-12 sm:w-14 sm:h-14 bg-white/80 backdrop-blur-md rounded-2xl shadow-md flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all overflow-hidden border-2 border-white" 
          onClick={() => setScreen(AppScreen.HOME)}
        >
          <img src={LOGO_URL} alt="Logo" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex gap-2 sm:gap-3">
          <button 
            onClick={() => setShowThemePicker(!showThemePicker)}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-sm flex items-center justify-center text-lg sm:text-xl"
          >
            🎨
          </button>
          <button 
            onClick={() => setScreen(AppScreen.SETTINGS)}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-sm flex items-center justify-center text-lg sm:text-xl"
          >
            ⚙️
          </button>
          <button 
            onClick={() => { setIsSoundOn(!isSoundOn); audioService.setEnabled(!isSoundOn); }}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-sm flex items-center justify-center text-lg sm:text-xl"
          >
            {isSoundOn ? '🔊' : '🔇'}
          </button>
        </div>

        {showThemePicker && (
          <div className="absolute top-16 right-0 bg-white rounded-3xl shadow-2xl p-4 w-48 border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="grid grid-cols-1 gap-2">
              {(Object.keys(THEMES) as AppTheme[]).map((t) => (
                <button
                  key={t}
                  onClick={() => { setCurrentTheme(t); setShowThemePicker(false); }}
                  className={`flex items-center gap-3 p-2 rounded-xl transition-all ${currentTheme === t ? 'bg-slate-50' : ''}`}
                >
                  <div className={`w-6 h-6 rounded-full ${THEMES[t].primary}`} />
                  <span className="text-sm font-bold text-slate-600">{THEMES[t].name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col justify-center gap-6">
        {screen === AppScreen.HOME && (
          <div className="flex flex-col items-center gap-6 sm:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 bg-white/50 backdrop-blur-md rounded-[2rem] shadow-xl border-4 border-white overflow-hidden float-icon">
                <img src={LOGO_URL} alt="Brain" className="w-full h-full object-cover" />
              </div>
              <h1 className={`text-3xl sm:text-4xl font-black ${themeConfig.textClass} tracking-tight`}>
                {stats.userName ? `স্বাগতম, ${stats.userName}!` : 'ডেইলি ব্রেইন রিসেট'}
              </h1>
            </div>
            
            <Card className="text-center py-8 sm:py-12">
              <div className="text-6xl sm:text-7xl mb-4 float-icon">🔥</div>
              <div className={`text-3xl sm:text-4xl font-black ${themeConfig.accent}`}>{stats.streak} দিনের স্ট্রিক</div>
              <p className="mt-4 text-slate-500 font-medium">
                {isCompletedToday() ? 'আজকের লক্ষ্য পূরণ হয়েছে! ✨' : 'আজ না করলে স্ট্রিক ভেঙে যাবে ⚠️'}
              </p>
            </Card>

            <PrimaryButton onClick={handleStart} className={themeConfig.btnClass}>
              {isCompletedToday() ? "আজকের ফলাফল দেখুন ✨" : "ব্রেইন রিসেট শুরু করুন 🪄"}
            </PrimaryButton>
          </div>
        )}

        {screen === AppScreen.LOGIC && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className={`${themeConfig.textClass} font-bold ${themeConfig.secondary} px-6 py-2 rounded-full text-sm sm:text-base`}>
              ধাঁধা সমাধান ({currentLogicIndex + 1}/৫) 🧩
            </div>
            <Card>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-6 leading-tight">
                {dailyData.logic[currentLogicIndex].question}
              </h2>
              <div className="space-y-3">
                {dailyData.logic[currentLogicIndex].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelectedOption(i); audioService.play('tap'); }}
                    className={`w-full p-4 rounded-2xl text-left font-bold border-2 transition-all ${
                      selectedOption === i ? `${themeConfig.primary} text-white border-transparent` : 'bg-white border-slate-50 text-slate-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </Card>
            <PrimaryButton 
              disabled={selectedOption === null}
              onClick={() => {
                if (selectedOption === dailyData.logic[currentLogicIndex].correctIndex) {
                  audioService.play('correct');
                  if (currentLogicIndex < 4) { setCurrentLogicIndex(currentLogicIndex + 1); setSelectedOption(null); }
                  else setScreen(AppScreen.VOCAB);
                } else alert('আবার চেষ্টা করুন! 🌸');
              }}
              className={themeConfig.btnClass}
            >
              পরবর্তী ধাপে যান ✨
            </PrimaryButton>
          </div>
        )}

        {screen === AppScreen.VOCAB && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in slide-in-from-right-4">
            <div className={`${themeConfig.textClass} font-bold ${themeConfig.secondary} px-6 py-2 rounded-full`}>নতুন শব্দ শিখুন 📖</div>
            <Card className="text-center py-10">
              <div className="text-4xl sm:text-5xl font-black text-slate-800 mb-2">{dailyData.vocab.word}</div>
              <div className={`text-lg sm:text-xl font-bold ${themeConfig.accent} mb-6 italic`}>"{dailyData.vocab.meaning}"</div>
              <div className="bg-slate-50 p-6 rounded-3xl text-slate-600 font-medium leading-relaxed">
                {dailyData.vocab.sentence}
              </div>
            </Card>
            <PrimaryButton onClick={() => setScreen(AppScreen.REFLECTION)} className={themeConfig.btnClass}>
              রিফ্লেকশন ধাপে যান 🌸
            </PrimaryButton>
          </div>
        )}

        {screen === AppScreen.REFLECTION && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in slide-in-from-right-4">
            <div className={`${themeConfig.textClass} font-bold ${themeConfig.secondary} px-6 py-2 rounded-full`}>আজকের চিন্তা 💭</div>
            <Card className="text-center py-12">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 leading-relaxed mb-6">
                {dailyData.reflection}
              </h2>
              <p className="text-slate-400 italic text-sm">চোখ বন্ধ করে কিছুক্ষণ এটি নিয়ে ভাবুন...</p>
            </Card>
            <PrimaryButton onClick={handleFinish} className={themeConfig.btnClass}>
              আজকের কাজ সম্পন্ন করুন 🪄
            </PrimaryButton>
          </div>
        )}

        {screen === AppScreen.RESULT && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-500">
            <div className="text-center">
              <div className="text-7xl mb-4">🎉</div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-800">অপূর্ব কাজ করেছেন!</h2>
            </div>
            <Card className="text-center py-10">
              <div className={`text-6xl font-black ${themeConfig.accent} mb-2`}>{stats.streak}</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-sm">দিনের স্ট্রিক 🔥</div>
            </Card>
            <div className="w-full space-y-3">
              <PrimaryButton onClick={() => setScreen(AppScreen.HOME)} className={themeConfig.btnClass}>
                হোমে ফিরে যান 🏠
              </PrimaryButton>
              <button 
                onClick={() => { navigator.clipboard.writeText(`আমি টানা ${stats.streak} দিন ডেইলি ব্রেইন রিসেট করছি! ✨`); alert('কপি হয়েছে! 🎀'); }}
                className="w-full py-4 font-bold text-slate-500 bg-white/50 rounded-[2rem]"
              >
                শেয়ার করুন 🎀
              </button>
            </div>
          </div>
        )}

        {screen === AppScreen.SETTINGS && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">প্রোফাইল সেটিংস 👤</h3>
              <input 
                type="text" 
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder="আপনার নাম"
                className="w-full p-4 rounded-2xl border-2 border-slate-50 mb-4 outline-none focus:border-rose-200"
              />
              <button 
                onClick={() => { saveToStorage({...stats, userName: tempName}); alert('সেভ হয়েছে! ✨'); }}
                className={`w-full py-3 rounded-2xl font-bold ${themeConfig.btnClass}`}
              >
                নাম সেভ করুন
              </button>
            </Card>
            <PrimaryButton onClick={() => setScreen(AppScreen.HOME)} className={themeConfig.btnClass}>
              ফিরে যান 🏠
            </PrimaryButton>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/60 backdrop-blur-xl border-t border-white/20 py-4 flex justify-around items-center px-4 max-w-lg mx-auto z-40 rounded-t-[2.5rem] shadow-2xl safe-area-bottom">
        <button onClick={() => setScreen(AppScreen.HOME)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-rose-400">
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold">হোম</span>
        </button>
        <button onClick={() => setScreen(AppScreen.TASKS)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-rose-400">
          <span className="text-xl">📝</span>
          <span className="text-[10px] font-bold">কাজ</span>
        </button>
        <button onClick={() => setScreen(AppScreen.SETTINGS)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-rose-400">
          <span className="text-xl">⚙️</span>
          <span className="text-[10px] font-bold">সেটিংস</span>
        </button>
      </footer>
    </div>
  );
};

export default App;
