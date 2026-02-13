
import React from 'react';
import { Upgrade, UpgradeCategory, Language } from '../types';
import * as Icons from 'lucide-react';
import { UPGRADES, TRANSLATIONS } from '../constants';

interface UpgradePanelProps {
  money: number;
  ownedUpgrades: Record<string, number>;
  onBuy: (upgrade: Upgrade) => void;
  category: UpgradeCategory;
  tutorialStep: number;
  language: Language;
}

export const UpgradePanel: React.FC<UpgradePanelProps> = ({ money, ownedUpgrades, onBuy, category, tutorialStep, language }) => {
  const t = (key: string) => TRANSLATIONS[key][language] || key;

  const filteredUpgrades = React.useMemo(() => {
    return UPGRADES.filter((u: Upgrade) => u.category === category);
  }, [category]);

  const calculateCost = (upgrade: Upgrade, currentLevel: number) => {
    return Math.floor(upgrade.baseCost * Math.pow(1.15, currentLevel));
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 shop-scroll pb-24 relative">
      <div className="p-4 space-y-3">
        {filteredUpgrades.map((upgrade: Upgrade, index: number) => {
          const level = ownedUpgrades[upgrade.id] || 0;
          const cost = calculateCost(upgrade, level);
          const canAfford = money >= cost;

          // Tutorial Logic
          let isTutorialTarget = false;
          if (tutorialStep === 2 && category === 'equipment' && index === 0) isTutorialTarget = true;
          if (tutorialStep === 5 && category === 'lifestyle' && index === 0) isTutorialTarget = true;

          const zIndexClass = isTutorialTarget ? "z-[100] relative ring-4 ring-green-400 ring-offset-2 scale-[1.02]" : "z-0";

          // Dynamic Icon Rendering
          const IconComponent = (Icons as any)[upgrade.iconName] || Icons.HelpCircle;

          return (
            <div 
              key={upgrade.id}
              className={`bg-white rounded-2xl p-2 border-b-4 border-slate-200 flex items-center justify-between group transition-all ${zIndexClass} ${canAfford ? 'active:scale-[0.99]' : ''}`}
            >
              {/* Icon Box */}
              <div className="w-16 h-16 bg-slate-100 rounded-xl border-2 border-slate-200 flex items-center justify-center shrink-0 mr-3">
                <IconComponent size={28} className="text-slate-600" />
              </div>

              {/* Info */}
              <div className="flex-1 mr-2 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                   <h4 className="font-bold text-slate-800 truncate text-sm">{upgrade.name[language]}</h4>
                   <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">Lv.{level}</span>
                </div>
                <div className="flex items-center space-x-1 mb-1">
                   {upgrade.type === 'click' ? <Icons.MousePointer size={10} className="text-sky-500"/> : <Icons.Clock size={10} className="text-orange-500"/>}
                   <span className="text-xs font-bold text-slate-500">+{upgrade.basePower} {upgrade.type === 'click' ? t('ui.perClick') : t('ui.perSec')}</span>
                </div>
              </div>

              {/* Buy Button */}
              <button 
                onClick={() => canAfford && onBuy(upgrade)}
                disabled={!canAfford}
                className={`
                  w-24 h-12 rounded-xl border-b-4 flex flex-col items-center justify-center transition-all
                  ${canAfford 
                    ? 'bg-green-500 border-green-700 text-white active:border-b-0 active:translate-y-1' 
                    : 'bg-slate-300 border-slate-400 text-slate-500 cursor-not-allowed'
                  }
                `}
              >
                <span className="text-[10px] uppercase font-bold opacity-80 mb-[-2px]">{t('ui.buy')}</span>
                <span className="font-black text-sm">${cost >= 1000 ? (cost/1000).toFixed(1)+'k' : cost}</span>
              </button>
            </div>
          );
        })}
        
        {filteredUpgrades.length === 0 && (
            <div className="text-center text-slate-400 py-10 font-bold opacity-50">
                {t('ui.soon')}
            </div>
        )}
      </div>
    </div>
  );
};
