
import React from 'react';
import { X, Lock, CheckCircle2 } from 'lucide-react';
import { Achievement, GameState } from '../types';
import { TRANSLATIONS } from '../constants';
import * as Icons from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  gameState: GameState;
  achievements: Achievement[];
}

export const AchievementsModal: React.FC<Props> = ({ isOpen, onClose, gameState, achievements }) => {
  if (!isOpen) return null;
  const lang = gameState.settings.language;
  const t = (key: string) => TRANSLATIONS[key][lang] || key;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 shadow-2xl border-4 border-slate-200 animate-pop-in h-[70vh] flex flex-col">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X size={24} />
        </button>

        <h2 className="text-2xl font-black text-slate-700 mb-6 text-center uppercase tracking-wide">
          {t('achievements.title')}
        </h2>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1 shop-scroll">
            {achievements.map((ach) => {
                const isUnlocked = gameState.unlockedAchievements.includes(ach.id);
                const Icon = (Icons as any)[ach.icon] || Icons.Trophy;

                return (
                    <div 
                        key={ach.id}
                        className={`
                            relative rounded-2xl p-3 border-b-4 flex items-center transition-all
                            ${isUnlocked 
                                ? 'bg-yellow-50 border-yellow-200' 
                                : 'bg-slate-100 border-slate-200 opacity-70 grayscale'
                            }
                        `}
                    >
                        {/* Icon */}
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mr-3 border-2 ${isUnlocked ? 'bg-yellow-400 border-yellow-600 text-white' : 'bg-slate-200 border-slate-300 text-slate-400'}`}>
                            {isUnlocked ? <Icon size={24} /> : <Lock size={20} />}
                        </div>

                        {/* Text */}
                        <div className="flex-1">
                            <h4 className={`font-black text-sm ${isUnlocked ? 'text-slate-800' : 'text-slate-500'}`}>
                                {ach.title[lang]}
                            </h4>
                            <p className="text-xs font-medium text-slate-400 leading-tight">
                                {ach.description[lang]}
                            </p>
                        </div>

                        {/* Status */}
                        {isUnlocked && (
                            <div className="absolute top-2 right-2 text-green-500">
                                <CheckCircle2 size={16} />
                            </div>
                        )}
                        <div className="absolute bottom-2 right-2 bg-slate-900/10 px-1.5 rounded text-[10px] font-bold text-slate-500 flex items-center">
                            +{ach.reward} 💎
                        </div>
                    </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};
