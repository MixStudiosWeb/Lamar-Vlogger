
import React, { useState, useEffect } from 'react';
import { Smartphone, Zap, Star, Play } from 'lucide-react';
import { Language } from '../types';
import { TIPS, TRANSLATIONS } from '../constants';

interface LoadingScreenProps {
  onComplete: () => void;
  language?: Language;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete, language = 'pt' }) => {
  const [progress, setProgress] = useState(0);
  // Get tips in correct language
  const localizedTips = TIPS.map(t => t[language] || t['pt']);
  const [currentTip, setCurrentTip] = useState(localizedTips[0]);
  const [isReady, setIsReady] = useState(false);

  const t = (key: string) => TRANSLATIONS[key][language] || key;

  useEffect(() => {
    let interval: any;
    
    // Simulate loading process
    const simulateLoading = () => {
      interval = setInterval(() => {
        setProgress((prev) => {
          // If already ready, stop logic
          if (prev >= 100) {
            clearInterval(interval);
            setIsReady(true);
            return 100;
          }

          // Random increment
          const increment = Math.random() * 1.5 + 0.5;
          const newProgress = prev + increment;

          // Change tip logic
          if (prev < 25 && newProgress >= 25) setCurrentTip(localizedTips[Math.floor(Math.random() * localizedTips.length)]);
          if (prev < 50 && newProgress >= 50) setCurrentTip(localizedTips[Math.floor(Math.random() * localizedTips.length)]);
          if (prev < 75 && newProgress >= 75) setCurrentTip(localizedTips[Math.floor(Math.random() * localizedTips.length)]);

          return newProgress >= 100 ? 100 : newProgress;
        });
      }, 60); // Speed of loading
    };

    simulateLoading();

    return () => clearInterval(interval);
  }, [localizedTips]);

  return (
    <div className="fixed inset-0 z-[999] bg-sky-500 flex flex-col items-center justify-between py-12 px-6 text-white overflow-hidden transition-all duration-500">
      
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] text-sky-400 opacity-20 transform -rotate-12 scale-150 pointer-events-none">
        <Smartphone size={400} />
      </div>
      <div className="absolute bottom-[-5%] right-[-5%] text-sky-400 opacity-20 transform rotate-12 scale-150 pointer-events-none">
        <Zap size={300} />
      </div>

      {/* Main Content */}
      <div className={`flex flex-col items-center justify-center flex-1 w-full max-w-sm z-10 transition-all duration-700 ${isReady ? 'scale-105' : ''}`}>
        
        {/* Game Logo */}
        <div className="relative mb-12 animate-bounce-subtle">
           <div className="absolute inset-0 bg-black/20 blur-xl rounded-full transform scale-110"></div>
           <div className="relative bg-white text-sky-600 p-6 rounded-3xl shadow-2xl border-4 border-sky-700 transform -rotate-3">
              <div className="flex items-center justify-center mb-2">
                 <Smartphone size={48} className="text-sky-500 mr-2" />
                 <Star size={32} className="text-yellow-400 fill-yellow-400 animate-spin-slow" />
              </div>
              <h1 className="text-4xl font-black uppercase tracking-tighter text-center leading-none text-sky-600 drop-shadow-sm">
                Lamar
                <span className="block text-xl text-sky-400 mt-1 font-bold tracking-normal">Vlogger Ocioso</span>
              </h1>
           </div>
        </div>

        {/* LOADING STATE UI */}
        {!isReady && (
          <div className="w-full space-y-2 animate-fade-in">
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest opacity-80">
              <span>{t('ui.loadingRes')}</span>
              <span>{Math.floor(progress)}%</span>
            </div>
            
            <div className="h-6 w-full bg-sky-900/30 rounded-full border-2 border-white/20 p-1 backdrop-blur-sm">
              <div 
                className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-full shadow-[0_0_10px_rgba(253,224,71,0.6)] transition-all duration-100 ease-linear relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                 <div className="absolute top-0 left-0 bottom-0 w-full bg-gradient-to-b from-white/40 to-transparent"></div>
              </div>
            </div>
          </div>
        )}

        {/* PLAY BUTTON STATE UI */}
        {isReady && (
          <div className="w-full flex flex-col items-center animate-pop-in">
             <button 
              onClick={onComplete}
              className="group relative w-full max-w-[200px] h-20 bg-gradient-to-b from-green-400 to-green-600 rounded-2xl border-b-8 border-green-800 shadow-xl active:border-b-0 active:translate-y-2 active:shadow-none transition-all duration-150 flex items-center justify-center overflow-hidden"
             >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                
                <div className="flex items-center space-x-3 z-10">
                  <Play size={32} fill="white" className="drop-shadow-md" />
                  <span className="text-3xl font-black uppercase tracking-wider drop-shadow-md">{t('ui.play')}</span>
                </div>
             </button>
             <p className="mt-6 text-sky-100 font-medium text-sm animate-pulse">{t('ui.tapToStart')}</p>
          </div>
        )}

        {/* Dynamic Tip (Only show while loading) */}
        {!isReady && (
          <div className="mt-8 min-h-[5rem] flex items-center justify-center text-center w-full">
            <p className="text-sm font-medium text-sky-50 bg-sky-600/60 px-6 py-3 rounded-2xl backdrop-blur-md border border-sky-400/40 shadow-lg w-full">
              {currentTip}
            </p>
          </div>
        )}

      </div>

      {/* Studio Credit */}
      <div className="z-10 flex flex-col items-center opacity-80">
        <span className="text-[10px] uppercase tracking-[0.2em] mb-1">{t('ui.producedBy')}</span>
        <div className="flex items-center space-x-2 font-black text-xl tracking-tight">
           <div className="w-6 h-6 bg-white text-sky-600 rounded flex items-center justify-center font-bold text-xs">M</div>
           <span>MixStudios</span>
        </div>
      </div>

    </div>
  );
};
