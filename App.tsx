
import React, { useState, useEffect, useRef } from 'react';
import { AppScreen, UserStats, DailyData, AppTheme, Task } from './types';
import { getStats, updateStatsAfterCompletion, isCompletedToday } from './services/streakService';
import { getDailyData } from './constants';
import { audioService } from './services/audioService';
import { generateDailyPack } from './services/aiService';

const SMART_LINK = 'https://www.effectivegatecpm.com/fm370rjdv?key=8b97b7a0a0fa16ccdd1dab5cb9b802b5';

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
const PACK_STORAGE_KEY = 'daily_brain_reset_pack';
const LOGO_URL = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiEdo59Ne7sHNZ0w1BFasCDDFL_4j9aoF50xXTk_o0NbEKkJh9leZSFQRTxqJuGV1I0ug08OU38dMOFNMe01_ngwM9HaQqYWjezBQgCSqN3G2c5GN5AFv06HSrmkQ8l62mufbmv9M43RMHFDVlTq4K4hCqSg-ztcHDJ5bCCGYwVwbl7fHziyKMORGZw7o4-/s1024/ChatGPT%20Image%20Jan%207,%202026,%2006_42_33%20PM.png";

const triggerAd = () => {
    window.open(SMART_LINK, '_blank');
};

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
  const [dailyData, setDailyData] = useState<DailyData | null>(null);
  const [currentLogicIndex, setCurrentLogicIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSoundOn, setIsSoundOn] = useState(audioService.isEnabled());
  const [currentTheme, setCurrentTheme] = useState<AppTheme>(stats.theme || 'strawberry');
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(stats.tasks || []);
  const [tempName, setTempName] = useState(stats.userName || '');
  const [newTaskText, setNewTaskText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    document.body.className = THEMES[currentTheme].bgClass;
  }, [currentTheme]);

  useEffect(() => {
    const loadData = async () => {
      const today = new Date().toDateString();
      const cached = localStorage.getItem(PACK_STORAGE_KEY);
      
      if (cached) {
        const { date, data } = JSON.parse(cached);
        if (date === today) {
          setDailyData(data);
          return;
        }
      }

      setIsLoading(true);
      try {
        const newData = await generateDailyPack(stats.userName);
        setDailyData(newData);
        localStorage.setItem(PACK_STORAGE_KEY, JSON.stringify({ date: today, data: newData }));
      } catch (e) {
        setDailyData(getDailyData());
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [stats.userName]);

  const saveToStorage = (updatedStats: UserStats) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStats));
    setStats(updatedStats);
  };

  const handleResetData = () => {
    const confirmReset = window.confirm("আপনি কি নিশ্চিত যে আপনি সব ডাটা মুছে ফেলতে চান? এটি আপনার স্ট্রিক এবং সব টাস্ক ডিলিট করে দেবে। ⚠️");
    if (confirmReset) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(PACK_STORAGE_KEY);
      setStats({ streak: 0, lastCompletedDate: null, userName: '', tasks: [] });
      setTasks([]);
      setTempName('');
      setCurrentTheme('strawberry');
      setScreen(AppScreen.HOME);
      audioService.play('tap');
      alert("সব ডাটা মুছে ফেলা হয়েছে! 🪄");
    }
  };

  const handleStart = () => {
    if (isLoading || !dailyData) return;
    
    // Only trigger ad if not yet completed today
    if (!isCompletedToday()) {
      triggerAd(); 
      setScreen(AppScreen.LOGIC);
    } else {
      setScreen(AppScreen.RESULT);
    }
  };

  const handleFinish = () => {
    const newStats = updateStatsAfterCompletion();
    const finalStats = { ...newStats, theme: currentTheme, userName: stats.userName, tasks };
    saveToStorage(finalStats);
    audioService.play('success');
    setScreen(AppScreen.RESULT);
  };

  const addTask = () => {
    if (!newTaskText.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      text: newTaskText,
      emotion: '😊',
      completed: false
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    saveToStorage({ ...stats, tasks: updatedTasks });
    setNewTaskText('');
    audioService.play('tap');
  };

  const toggleTask = (id: string) => {
    const updatedTasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTasks(updatedTasks);
    saveToStorage({ ...stats, tasks: updatedTasks });
    audioService.play('tap');
  };

  const deleteTask = (id: string) => {
    const updatedTasks = tasks.filter(t => t.id !== id);
    setTasks(updatedTasks);
    saveToStorage({ ...stats, tasks: updatedTasks });
    audioService.play('tap');
  };

  const handleShare = async () => {
    const shareText = `আমি টানা ${stats.streak} দিন 'ডেইলি ব্রেইন রিসেট' সম্পন্ন করেছি! 🔥 আপনিও নিজের মানসিক সতেজতা ফেরাতে আজই শুরু করুন!`;
    const shareUrl = window.location.origin;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ডেইলি ব্রেইন রিসেট',
          text: shareText,
          url: shareUrl,
        });
        audioService.play('success');
      } catch (err) {
        console.log('Share failed', err);
      }
    } else {
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      alert('শেয়ার করার লিংক কপি করা হয়েছে! 🎀');
      audioService.play('tap');
    }
  };

  const downloadStreakCard = () => {
    triggerAd(); // Keep Ad here as a small reward for completion
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = THEMES[currentTheme].lightHex;
    ctx.fillRect(0, 0, 1080, 1080);

    const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    };

    ctx.fillStyle = 'white';
    drawRoundedRect(140, 140, 800, 800, 100);
    ctx.fill();

    ctx.fillStyle = THEMES[currentTheme].hex;
    ctx.beginPath();
    ctx.arc(540, 320, 80, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 70px Hind Siliguri, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ডেইলি ব্রেইন রিসেট', 540, 480);

    ctx.fillStyle = THEMES[currentTheme].hex;
    ctx.font = '900 240px Hind Siliguri, sans-serif';
    ctx.fillText(stats.streak.toString(), 540, 720);

    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 60px Hind Siliguri, sans-serif';
    ctx.fillText('দিনের স্ট্রিক 🔥', 540, 820);

    ctx.font = '500 40px Hind Siliguri, sans-serif';
    ctx.fillText('আপনিও আজই শুরু করুন!', 540, 910);

    try {
        const link = document.createElement('a');
        link.download = `brain-reset-streak-${stats.streak}.png`;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        audioService.play('success');
    } catch (e) {
        alert("ডাউনলোড করতে সমস্যা হয়েছে। দয়া করে স্ক্রিনশট নিন! 🌸");
    }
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
            className="w-10 h-10 sm:w-12 h-12 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-sm flex items-center justify-center text-lg sm:text-xl"
            aria-label="থিম পরিবর্তন"
          >
            🎨
          </button>
          <button 
            onClick={() => { setIsSoundOn(!isSoundOn); audioService.setEnabled(!isSoundOn); }}
            className="w-10 h-10 sm:w-12 h-12 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-sm flex items-center justify-center text-lg sm:text-xl"
            aria-label="শব্দ নিয়ন্ত্রণ"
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
              <p className="mt-4 text-slate-500 font-medium px-4">
                {isCompletedToday() ? 'আজকের লক্ষ্য পূরণ হয়েছে! ✨' : 'আজ না করলে স্ট্রিক ভেঙে যাবে ⚠️'}
              </p>
            </Card>

            <PrimaryButton onClick={handleStart} className={themeConfig.btnClass} disabled={isLoading && !isCompletedToday()}>
              {isCompletedToday() ? "আজকের ফলাফল দেখুন ✨" : (isLoading ? "লোড হচ্ছে..." : "ব্রেইন রিসেট শুরু করুন 🪄")}
            </PrimaryButton>
          </div>
        )}

        {screen === AppScreen.TASKS && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in slide-in-from-right-4 duration-500 w-full max-w-md mx-auto">
             <div className={`${themeConfig.textClass} font-bold ${themeConfig.secondary} px-6 py-2 rounded-full`}>আজকের গুরুত্বপূর্ণ কাজ 📝</div>
             <Card className="p-4 w-full">
                <div className="flex gap-2 mb-6">
                  <input 
                    type="text" 
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="নতুন কাজ লিখুন..."
                    className="flex-1 p-4 rounded-2xl bg-slate-50 border-2 border-transparent outline-none focus:border-rose-200 transition-all font-medium"
                    onKeyDown={(e) => e.key === 'Enter' && addTask()}
                  />
                  <button 
                    onClick={addTask}
                    className={`p-4 rounded-2xl ${themeConfig.btnClass} shadow-md`}
                    aria-label="কাজ যোগ করুন"
                  >
                    ➕
                  </button>
                </div>
                <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                  {tasks.length === 0 ? (
                    <p className="text-center text-slate-400 py-8 italic">এখনও কোনো কাজ যোগ করা হয়নি...</p>
                  ) : (
                    tasks.map(task => (
                      <div key={task.id} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-slate-50 group transition-all hover:bg-slate-50">
                        <button 
                          onClick={() => toggleTask(task.id)}
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${task.completed ? 'bg-green-400 border-green-400 text-white' : 'border-slate-200'}`}
                        >
                          {task.completed && '✓'}
                        </button>
                        <span className={`flex-1 font-bold break-words ${task.completed ? 'text-slate-300 line-through' : 'text-slate-700'}`}>{task.text}</span>
                        <button 
                          onClick={() => deleteTask(task.id)}
                          className="text-slate-300 hover:text-rose-400 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all p-2"
                        >
                          🗑️
                        </button>
                      </div>
                    ))
                  )}
                </div>
             </Card>
          </div>
        )}

        {screen === AppScreen.LOGIC && dailyData && (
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
                      selectedOption === i ? `${themeConfig.primary} text-white border-transparent` : 'bg-white border-slate-50 text-slate-600 active:bg-slate-100'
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
                } else {
                    alert('আবার চেষ্টা করুন! 🌸');
                    setSelectedOption(null);
                }
              }}
              className={themeConfig.btnClass}
            >
              পরবর্তী ধাপে যান ✨
            </PrimaryButton>
          </div>
        )}

        {screen === AppScreen.VOCAB && dailyData && (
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

        {screen === AppScreen.REFLECTION && dailyData && (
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
            <Card className="text-center py-10 relative overflow-hidden">
              <div className={`text-6xl font-black ${themeConfig.accent} mb-2`}>{stats.streak}</div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-sm">দিনের স্ট্রিক 🔥</div>
              <canvas ref={canvasRef} width="1080" height="1080" className="hidden"></canvas>
            </Card>
            <div className="w-full space-y-3">
              <PrimaryButton onClick={downloadStreakCard} className={themeConfig.btnClass}>
                ফটো ডাউনলোড করুন 📸
              </PrimaryButton>
              <button 
                onClick={handleShare}
                className="w-full py-4 sm:py-5 px-6 rounded-[2rem] text-base sm:text-lg font-bold transition-all active:scale-95 bg-blue-500 hover:bg-blue-600 text-white shadow-lg flex items-center justify-center gap-2"
              >
                শেয়ার করুন 🚀
              </button>
              <button 
                onClick={() => { audioService.play('tap'); navigator.clipboard.writeText(`আমি টানা ${stats.streak} দিন ডেইলি ব্রেইন রিসেট করছি! ✨ আপনিও আজই শুরু করুন!`); alert('কপি হয়েছে! 🎀'); }}
                className="w-full py-4 font-bold text-slate-500 bg-white/50 rounded-[2rem] active:bg-white/80 transition-all"
              >
                টেক্সট কপি করুন 🎀
              </button>
            </div>
          </div>
        )}

        {screen === AppScreen.SETTINGS && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
            <Card className="p-6 w-full">
              <h3 className="text-xl font-bold mb-4">প্রোফাইল সেটিংস 👤</h3>
              <input 
                type="text" 
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder="আপনার নাম"
                className="w-full p-4 rounded-2xl border-2 border-slate-50 mb-4 outline-none focus:border-rose-200 font-bold text-slate-700"
              />
              <button 
                onClick={() => { audioService.play('tap'); saveToStorage({...stats, userName: tempName}); alert('সেভ হয়েছে! ✨'); }}
                className={`w-full py-4 rounded-2xl font-bold ${themeConfig.btnClass}`}
              >
                নাম সেভ করুন
              </button>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">বিপজ্জনক এলাকা ⚠️</p>
                <button 
                  onClick={handleResetData}
                  className="w-full py-3 rounded-2xl border-2 border-rose-100 text-rose-500 font-bold hover:bg-rose-50 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  🗑️ সব ডাটা মুছে ফেলুন
                </button>
              </div>
            </Card>
            <div className="flex flex-col gap-3 w-full">
              <button onClick={() => { audioService.play('tap'); setScreen(AppScreen.ABOUT); }} className="text-slate-400 font-bold py-2 underline hover:text-slate-600 transition-all">আমাদের সম্পর্কে</button>
              <button onClick={() => { audioService.play('tap'); setScreen(AppScreen.PRIVACY); }} className="text-slate-400 font-bold py-2 underline hover:text-slate-600 transition-all">গোপনীয়তা নীতি</button>
            </div>
          </div>
        )}

        {(screen === AppScreen.ABOUT || screen === AppScreen.PRIVACY) && (
          <div className="animate-in fade-in slide-in-from-bottom-4 w-full">
            <Card className="prose prose-slate w-full max-w-md mx-auto">
              <h2 className="text-2xl font-black mb-4">
                  {screen === AppScreen.ABOUT ? 'আমাদের সম্পর্কে 🌸' : 'গোপনীয়তা নীতি 🛡️'}
              </h2>
              {screen === AppScreen.ABOUT ? (
                  <div className="space-y-4">
                    <p className="text-slate-600 leading-relaxed font-medium">
                      "ডেইলি ব্রেইন রিসেট" হলো একটি সাধারণ কিন্তু শক্তিশালী অ্যাপ যা আপনাকে প্রতিদিন মাত্র ২ মিনিট সময় দিয়ে একটি সুন্দর মানসিক অভ্যাস গড়তে সাহায্য করে। বিশেষ করে ছাত্র এবং যুবকদের জন্য ডিজাইন করা এই অ্যাপটি আপনার লজিক্যাল চিন্তাভাবনা বাড়াতে এবং আত্ম-উপলব্ধি করতে সাহায্য করবে।
                    </p>
                    <div className="pt-4 border-t border-slate-100">
                      <p className="text-slate-500 text-sm font-bold mb-2 uppercase tracking-wider">অফিসিয়াল ওয়েবসাইট</p>
                      <a 
                        href="https://arijitmahata.vercel.app/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 font-bold ${themeConfig.accent} hover:underline`}
                      >
                        arijitmahata.vercel.app 🌐
                      </a>
                    </div>
                  </div>
              ) : (
                  <ul className="text-slate-600 list-disc pl-5 space-y-2 font-medium">
                    <li>আমরা কোনো ব্যক্তিগত তথ্য সংগ্রহ করি না।</li>
                    <li>আপনার ফোনের LocalStorage-এ শুধুমাত্র আপনার স্ট্রিক এবং সেটিংস সেভ থাকে।</li>
                    <li>কোনো থার্ড পার্টি কোম্পানির সাথে তথ্য শেয়ার করা হয় না।</li>
                    <li>আপনি যেকোনো সময় ব্রাউজার ডাটা ক্লিয়ার করে সব তথ্য মুছে ফেলতে পারেন।</li>
                  </ul>
              )}
              <PrimaryButton onClick={() => setScreen(AppScreen.SETTINGS)} className={`mt-6 ${themeConfig.btnClass}`}>ফিরে যান</PrimaryButton>
            </Card>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-white/20 py-4 flex justify-around items-center px-4 max-w-lg mx-auto z-40 rounded-t-[2.5rem] shadow-2xl safe-area-bottom">
        <button 
            onClick={() => { audioService.play('tap'); setScreen(AppScreen.HOME); }} 
            className={`flex flex-col items-center gap-1 transition-all ${screen === AppScreen.HOME ? themeConfig.accent : 'text-slate-400 opacity-60'}`}
        >
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold">হোম</span>
        </button>
        <button 
            onClick={() => { audioService.play('tap'); setScreen(AppScreen.TASKS); }} 
            className={`flex flex-col items-center gap-1 transition-all ${screen === AppScreen.TASKS ? themeConfig.accent : 'text-slate-400 opacity-60'}`}
        >
          <span className="text-xl">📝</span>
          <span className="text-[10px] font-bold">কাজ</span>
        </button>
        <button 
            onClick={() => { audioService.play('tap'); setScreen(AppScreen.SETTINGS); }} 
            className={`flex flex-col items-center gap-1 transition-all ${screen === AppScreen.SETTINGS ? themeConfig.accent : 'text-slate-400 opacity-60'}`}
        >
          <span className="text-xl">⚙️</span>
          <span className="text-[10px] font-bold">সেটিংস</span>
        </button>
      </footer>
    </div>
  );
};

export default App;
