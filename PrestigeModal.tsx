
import React from 'react';
import { X, Plane, Star } from 'lucide-react';
import { GameState } from '../types';
import { TRANSLATIONS } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  gameState: GameState;
  onPrestige: () => void;
}

export const PrestigeModal: React.FC<Props> = ({ isOpen, onClose, gameState, onPrestige }) => {
  if (!isOpen) return null;
  const lang = gameState.settings.language;
  const t = (key: string) => TRANSLATIONS[key][lang] || key;

  // Formula: sqrt(totalEarnings / 1,000,000)
  // Example: 1,000,000 = 1x bonus (Total 2x)
  // Example: 4,000,000 = 2x bonus (Total 3x)
  const potentialBonus = Math.floor(Math.sqrt(gameState.totalEarnings / 1000000) * 10) / 10;
  const nextMultiplier = (1 + potentialBonus).toFixed(1);
  const currentMultiplier = gameState.prestigeMultiplier.toFixed(1);
  
  const canPrestige = potentialBonus > 0;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 shadow-2xl border-4 border-purple-300 animate-pop-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X size={24} />
        </button>

        <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center border-4 border-purple-400">
                <Plane size={40} className="text-purple-600" />
            </div>
        </div>

        <h2 className="text-2xl font-black text-slate-700 mb-2 text-center uppercase tracking-wide">
          {t('prestige.title')}
        </h2>
        
        <p className="text-center text-slate-500 text-sm font-medium mb-6 leading-relaxed">
            {t('prestige.desc')}
        </p>

        {/* Stats Comparison */}
        <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border-2 border-slate-100 mb-6">
            <div className="text-center">
                <span className="block text-xs font-bold text-slate-400 uppercase">{t('prestige.current')}</span>
                <span className="text-2xl font-black text-slate-600">x{currentMultiplier}</span>
            </div>
            <div className="text-purple-400">➜</div>
            <div className="text-center">
                <span className="block text-xs font-bold text-purple-400 uppercase">{t('prestige.new')}</span>
                <span className="text-3xl font-black text-purple-600">x{nextMultiplier}</span>
            </div>
        </div>

        <div className="bg-red-50 border border-red-100 p-3 rounded-lg mb-6">
            <p className="text-[10px] text-red-500 font-bold text-center uppercase">
                {t('prestige.warning')}
            </p>
        </div>

        <button 
            onClick={onPrestige}
            disabled={!canPrestige}
            className={`
                w-full py-4 rounded-xl font-black uppercase text-white shadow-xl transition-all flex items-center justify-center space-x-2
                ${canPrestige 
                    ? 'bg-purple-500 hover:bg-purple-600 border-b-4 border-purple-700 active:border-b-0 active:translate-y-1' 
                    : 'bg-slate-300 border-b-4 border-slate-400 cursor-not-allowed opacity-70'}
            `}
        >
            <Star size={20} fill="currentColor" />
            <span>{t('prestige.button')}</span>
        </button>
        
        {!canPrestige && (
            <p className="text-center text-xs text-slate-400 mt-2 font-bold">
                (Ganhe mais dinheiro para viajar)
            </p>
        )}

      </div>
    </div>
  );
};
