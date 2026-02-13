
import React, { useState } from 'react';
import { Stage, Language } from '../types';
import { User, Smartphone, Box, Zap } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface ClickAreaProps {
  stage: Stage;
  onClick: (x: number, y: number) => void;
  clickPower: number;
  isTutorialActive: boolean;
  language: Language;
}

export const ClickArea: React.FC<ClickAreaProps> = ({ stage, onClick, clickPower, isTutorialActive, language }) => {
  const [isPressed, setIsPressed] = useState(false);
  
  const t = (key: string) => TRANSLATIONS[key][language] || key;

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsPressed(true);
    onClick(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    setIsPressed(false);
  };

  // Render different "Houses" based on stage
  const renderHouse = () => {
    switch(stage.houseType) {
        case 'mansion':
            return (
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-64 h-40 bg-purple-200 border-4 border-purple-900 rounded-xl z-0">
                    <div className="absolute -top-10 left-0 w-full h-10 bg-purple-400 border-4 border-purple-900 border-b-0" style={{clipPath: 'polygon(0% 100%, 50% 0%, 100% 100%)'}}></div>
                    <div className="absolute bottom-0 left-10 w-12 h-24 bg-purple-900 rounded-t-lg"></div>
                    <div className="absolute top-8 right-8 w-16 h-16 bg-sky-200 border-4 border-purple-900 window-pane"></div>
                </div>
            );
        case 'house':
             return (
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-56 h-32 bg-yellow-100 border-4 border-slate-800 rounded-lg z-0">
                    <div className="absolute -top-12 left-0 w-full h-12 bg-red-400 border-4 border-slate-800 border-b-0" style={{clipPath: 'polygon(0% 100%, 50% 0%, 100% 100%)'}}></div>
                    <div className="absolute bottom-0 left-8 w-10 h-20 bg-amber-800 border-x-2 border-t-2 border-slate-800 rounded-t-md"></div>
                    <div className="absolute top-6 right-8 w-12 h-12 bg-blue-200 border-2 border-slate-800"></div>
                </div>
            );
        case 'shack':
            return (
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48 h-32 bg-amber-700 border-4 border-amber-950 rounded-sm z-0 transform -rotate-1">
                     <div className="absolute -top-4 left-0 w-full h-6 bg-slate-600 skew-x-12 border-2 border-black"></div>
                     <div className="absolute bottom-0 left-14 w-10 h-16 bg-black opacity-40"></div>
                </div>
            );
        default: // box
            return (
                 <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-32 h-24 bg-amber-200 border-4 border-amber-700 z-0 flex items-center justify-center">
                    <Box size={40} className="text-amber-700 opacity-20" />
                    <div className="absolute -right-12 bottom-0 w-16 h-16 bg-slate-700 rounded-full blur-xl opacity-20"></div>
                 </div>
            );
    }
  }

  // During tutorial step 1 (Clicking), this area pops above the overlay
  const zIndexClass = isTutorialActive ? "z-[100] ring-4 ring-sky-400 ring-offset-4 ring-offset-black/50" : "z-10";

  return (
    <div className={`relative h-[45vh] w-full overflow-hidden bg-gradient-to-b ${stage.bgGradient} shadow-inner transition-all duration-500 ${zIndexClass}`}>
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-10 left-10 text-white/40 animate-pulse">
        <Zap size={32} />
      </div>
      
      {/* Ground */}
      <div className="absolute bottom-0 w-full h-24 bg-green-500 border-t-4 border-green-700 z-10">
         {/* Grass details */}
         <div className="absolute -top-3 left-10 w-4 h-4 bg-green-500 rotate-45"></div>
         <div className="absolute -top-2 left-1/3 w-3 h-3 bg-green-500 rotate-45"></div>
         <div className="absolute -top-3 right-20 w-5 h-5 bg-green-500 rotate-45"></div>
      </div>
      
      {/* Rain effect (CSS) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')]"></div>

      {/* House/Environment */}
      {renderHouse()}

      {/* Main Clickable Area */}
      <div 
        className="absolute inset-0 z-20 cursor-pointer touch-manipulation"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div className="relative w-full h-full">
            
            {/* Character & Setup Group */}
            <div 
                className={`
                    absolute bottom-12 left-1/2 -translate-x-1/2 flex items-end
                    transition-transform duration-100
                    ${isPressed ? 'scale-95 translate-y-1' : 'scale-100'}
                `}
            >
                {/* The "Vlogger" Character (Constructed with Icons/Shapes to avoid Emoji) */}
                <div className="relative mr-2 flex flex-col items-center">
                     {/* Speech Bubble */}
                    <div className="absolute -top-16 -right-12 bg-white px-3 py-1 rounded-2xl rounded-bl-none border-2 border-black shadow-md animate-bounce-subtle">
                        <span className="font-black text-xs text-black uppercase">{t('ui.click')}</span>
                    </div>

                    {/* Head */}
                    <div className="w-16 h-16 bg-amber-200 rounded-full border-4 border-black relative z-10 overflow-hidden">
                         {/* Beanie (if broke) */}
                         <div className="absolute top-0 w-full h-6 bg-red-500"></div>
                         {/* Face */}
                         <div className="absolute top-8 left-4 w-2 h-2 bg-black rounded-full"></div>
                         <div className="absolute top-8 right-4 w-2 h-2 bg-black rounded-full"></div>
                         <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-2 bg-black rounded-b-full"></div>
                    </div>
                    {/* Body */}
                    <div className="w-12 h-14 bg-slate-100 -mt-2 border-4 border-black rounded-xl flex items-center justify-center">
                        <div className="text-[8px] font-bold text-slate-300">SHIRT</div>
                    </div>
                    {/* Legs */}
                    <div className="flex space-x-1 -mt-2">
                        <div className="w-4 h-12 bg-slate-700 border-4 border-black rounded-b-md"></div>
                        <div className="w-4 h-12 bg-slate-700 border-4 border-black rounded-b-md"></div>
                    </div>
                </div>

                {/* Phone Setup */}
                <div className="relative h-32 w-12 flex flex-col items-center justify-end">
                    {/* Phone */}
                    <div className="w-14 h-8 bg-slate-800 border-2 border-slate-400 rounded-lg absolute top-0 rotate-3 flex items-center justify-center">
                        <div className="w-1 h-1 bg-red-500 rounded-full animate-ping"></div>
                    </div>
                    {/* Tripod Stand */}
                    <div className="w-2 h-24 bg-slate-400 border border-slate-600"></div>
                    <div className="w-16 h-2 bg-slate-400 border border-slate-600 rounded-full"></div>
                </div>
            </div>

        </div>
      </div>
      
    </div>
  );
};
