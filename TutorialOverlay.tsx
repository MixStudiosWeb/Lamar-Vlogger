
import React from 'react';
import { MousePointer2, ArrowDown } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface TutorialOverlayProps {
  step: number;
  onNext: () => void;
  language: Language;
}

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({ step, onNext, language }) => {
  if (step >= 7) return null; // Tutorial finished
  
  const t = (key: string) => TRANSLATIONS[key][language] || key;

  const LamarFace = () => (
    <div className="w-16 h-16 bg-sky-200 rounded-full border-4 border-black overflow-hidden mr-4 shrink-0 shadow-inner relative">
         <div className="absolute top-2 w-full h-4 bg-red-500"></div>
         <div className="absolute top-6 left-3 w-2 h-2 bg-black rounded-full"></div>
         <div className="absolute top-6 right-3 w-2 h-2 bg-black rounded-full"></div>
         {/* Mouth animation based on step for variety */}
         <div className={`absolute bottom-3 left-1/2 -translate-x-1/2 w-6 h-3 bg-black rounded-b-full ${step % 2 === 0 ? 'scale-y-100' : 'scale-y-50'}`}></div>
    </div>
  );

  const renderContent = () => {
    switch (step) {
      case 0: // Intro
        return (
          <div className="absolute inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
             <div className="bg-white rounded-3xl p-6 max-w-sm shadow-2xl border-4 border-sky-500 transform scale-100 animate-pop-in">
                <div className="flex items-center mb-4">
                    <LamarFace />
                    <div>
                        <h3 className="font-black text-xl text-sky-600 uppercase">{t('tutorial.0.title')}</h3>
                        <p className="text-sm font-bold text-slate-400">Lamar - Futuro Astro</p>
                    </div>
                </div>
                <p className="text-slate-700 font-bold mb-6 text-lg leading-tight">
                    {t('tutorial.0.text')}
                </p>
                <button 
                    onClick={onNext}
                    className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-black uppercase rounded-xl shadow-[0_4px_0_#15803d] active:shadow-none active:translate-y-1 transition-all"
                >
                    {t('tutorial.0.btn')}
                </button>
             </div>
          </div>
        );
      
      case 1: // Teach Click
        return (
            <div className="absolute inset-0 z-[90] pointer-events-none">
                <div className="absolute inset-0 bg-black/30"></div>
                
                {/* Dialogue Bubble */}
                <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-64 pointer-events-auto">
                    <div className="bg-white p-4 rounded-2xl border-2 border-slate-800 shadow-lg mb-4 relative">
                        <p className="font-bold text-slate-700 text-center">{t('tutorial.1.bubble')}</p>
                        <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-slate-800 transform rotate-45"></div>
                    </div>
                </div>

                <div className="absolute top-[40%] left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce-subtle">
                     <MousePointer2 size={64} className="text-white drop-shadow-lg fill-sky-500 transform rotate-[-15deg]" />
                </div>
            </div>
        );

      case 2: // Teach Shop (Equipment)
         return (
            <div className="absolute inset-0 z-[90] pointer-events-none">
                 <div className="absolute inset-0 bg-black/30"></div>
                 
                 <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-72 pointer-events-auto">
                     <div className="bg-white p-3 rounded-2xl border-2 border-slate-800 shadow-lg mb-4 text-center">
                        <p className="font-bold text-slate-700 text-sm">{t('tutorial.2.bubble')}</p>
                     </div>
                     <div className="flex justify-center animate-bounce-horizontal">
                        <ArrowDown size={48} className="text-green-400 fill-green-400 drop-shadow-lg" />
                     </div>
                 </div>
            </div>
         );

      case 3: // Explain Passive (Dialogue)
        return (
            <div className="absolute inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
               <div className="bg-white rounded-3xl p-6 max-w-sm shadow-2xl border-4 border-sky-500 transform scale-100 animate-pop-in">
                  <div className="flex items-center mb-4">
                      <LamarFace />
                      <div>
                          <h3 className="font-black text-xl text-sky-600 uppercase">{t('tutorial.3.title')}</h3>
                          <p className="text-sm font-bold text-slate-400">Lamar - O Visionário</p>
                      </div>
                  </div>
                  <p className="text-slate-700 font-bold mb-6 text-lg leading-tight">
                      {t('tutorial.3.text')}
                  </p>
                  <button 
                      onClick={onNext}
                      className="w-full py-4 bg-sky-500 hover:bg-sky-600 text-white font-black uppercase rounded-xl shadow-[0_4px_0_#0284c7] active:shadow-none active:translate-y-1 transition-all"
                  >
                      {t('tutorial.3.btn')}
                  </button>
               </div>
            </div>
        );

      case 4: // Teach Tab Switch
         return (
            <div className="absolute inset-0 z-[90] pointer-events-none">
                 <div className="absolute inset-0 bg-black/30"></div>
                 
                 {/* Pointing to bottom nav */}
                 <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-64 pointer-events-auto flex flex-col items-center">
                     <div className="bg-white p-3 rounded-2xl border-2 border-slate-800 shadow-lg mb-2 text-center">
                        <p className="font-bold text-slate-700">{t('tutorial.4.bubble')}</p>
                     </div>
                     <ArrowDown size={48} className="text-white drop-shadow-lg animate-bounce" />
                 </div>
            </div>
         );

      case 5: // Teach Buy Passive
         return (
            <div className="absolute inset-0 z-[90] pointer-events-none">
                 <div className="absolute inset-0 bg-black/30"></div>
                 
                 <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-72 pointer-events-auto text-center">
                     <div className="bg-white p-3 rounded-2xl border-2 border-slate-800 shadow-lg mb-4">
                        <p className="font-bold text-slate-700 text-sm">{t('tutorial.5.bubble')}</p>
                     </div>
                     <div className="flex justify-center animate-bounce-horizontal">
                        <ArrowDown size={48} className="text-green-400 fill-green-400 drop-shadow-lg" />
                     </div>
                 </div>
            </div>
         );
      
      case 6: // Final Intro
        return (
            <div className="absolute inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
               <div className="bg-white rounded-3xl p-6 max-w-sm shadow-2xl border-4 border-sky-500 transform scale-100 animate-pop-in">
                  <div className="flex items-center mb-4">
                      <LamarFace />
                      <div>
                          <h3 className="font-black text-xl text-sky-600 uppercase">{t('tutorial.6.title')}</h3>
                      </div>
                  </div>
                  <p className="text-slate-700 font-bold mb-2 text-lg leading-tight">
                      {t('tutorial.6.text1')}
                  </p>
                  <p className="text-slate-500 font-medium mb-6 text-sm">
                      {t('tutorial.6.text2')}
                  </p>
                  <button 
                      onClick={onNext}
                      className="w-full py-4 bg-purple-500 hover:bg-purple-600 text-white font-black uppercase rounded-xl shadow-[0_4px_0_#7e22ce] active:shadow-none active:translate-y-1 transition-all"
                  >
                      {t('tutorial.6.btn')}
                  </button>
               </div>
            </div>
        );

      default:
        return null;
    }
  };

  return renderContent();
};
