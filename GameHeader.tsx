
import React from 'react';
import { DollarSign, Zap, Map, Settings, Gem, Trophy } from 'lucide-react';

interface GameHeaderProps {
  money: number;
  diamonds: number;
  moneyPerSecond: number;
  onOpenSettings: () => void;
  onOpenPrestige: () => void;
  onOpenAchievements: () => void;
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return Math.floor(num).toString();
};

export const GameHeader: React.FC<GameHeaderProps> = ({ 
    money, 
    diamonds, 
    moneyPerSecond,
    onOpenSettings,
    onOpenPrestige,
    onOpenAchievements
}) => {
  return (
    <div className="w-full px-4 py-3 bg-white border-b-4 border-slate-200 z-50 flex justify-between items-center shadow-sm">
      
      {/* Map / Prestige Button */}
      <div className="flex flex-col space-y-2">
        <button 
            onClick={onOpenPrestige}
            className="w-10 h-10 bg-purple-100 hover:bg-purple-200 border-2 border-purple-400 rounded-full flex items-center justify-center text-purple-600 transition-transform active:scale-90"
        >
            <Map size={20} fill="currentColor" className="opacity-80" />
        </button>
        
        {/* Achievements Button */}
        <button 
            onClick={onOpenAchievements}
            className="w-10 h-10 bg-yellow-100 hover:bg-yellow-200 border-2 border-yellow-400 rounded-full flex items-center justify-center text-yellow-600 transition-transform active:scale-90"
        >
            <Trophy size={18} fill="currentColor" />
        </button>
      </div>

      {/* Resources Center */}
      <div className="flex flex-col space-y-2 items-center w-full px-2">
        
        {/* Money Bar */}
        <div className="relative w-full max-w-[200px] h-9 bg-slate-100 rounded-full border-2 border-slate-300 flex items-center justify-between px-1 shadow-inner">
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 bg-green-500 rounded-full p-1.5 border-4 border-white shadow-sm z-10">
            <DollarSign size={16} className="text-white" strokeWidth={4} />
          </div>
          <span className="w-full text-center font-black text-slate-700 text-xl leading-none pt-0.5 tracking-tight pl-2">
            {formatNumber(money)}
          </span>
        </div>

        {/* Stats Row */}
        <div className="flex space-x-2 w-full max-w-[220px] justify-center">
            {/* Money Per Second */}
            <div className="flex items-center px-2 py-0.5 bg-slate-50 rounded-lg border border-slate-200">
                <Zap size={10} className="text-green-500 fill-green-500 mr-1" />
                <span className="text-xs font-bold text-slate-500">
                    {formatNumber(moneyPerSecond)}/s
                </span>
            </div>

            {/* Diamonds */}
            <div className="flex items-center px-2 py-0.5 bg-slate-50 rounded-lg border border-slate-200">
                <Gem size={10} className="text-yellow-500 fill-yellow-500 mr-1" />
                <span className="text-xs font-bold text-slate-500">
                    {diamonds}
                </span>
            </div>
        </div>
      </div>

      {/* Settings Button */}
      <button 
        onClick={onOpenSettings}
        className="w-10 h-10 bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 rounded-full flex items-center justify-center text-slate-500 transition-transform active:scale-90"
      >
        <Settings size={20} />
      </button>

    </div>
  );
};
