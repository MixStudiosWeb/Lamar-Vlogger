
import React from 'react';
import { Home, Camera, Shirt } from 'lucide-react';
import { UpgradeCategory, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface BottomNavProps {
  activeTab: UpgradeCategory;
  onTabChange: (tab: UpgradeCategory) => void;
  upgradeCounts: Record<UpgradeCategory, number>;
  tutorialStep: number;
  language: Language;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, upgradeCounts, tutorialStep, language }) => {
  const t = (key: string) => TRANSLATIONS[key][language] || key;

  const tabs: { id: UpgradeCategory; icon: any; color: string; label: string }[] = [
    { id: 'equipment', icon: Camera, color: 'text-blue-500', label: t('tab.equipment') },
    { id: 'lifestyle', icon: Home, color: 'text-green-500', label: t('tab.lifestyle') },
    { id: 'fashion', icon: Shirt, color: 'text-purple-500', label: t('tab.style') },
  ];

  return (
    <div className="fixed bottom-0 w-full max-w-xl bg-white border-t-4 border-slate-200 p-2 pb-6 z-50 flex justify-around">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        
        // Tutorial Highlight Logic
        const isTutorialTarget = tutorialStep === 4 && tab.id === 'lifestyle';
        const zIndexClass = isTutorialTarget ? "z-[101] relative ring-4 ring-green-400 ring-offset-2 scale-110 bg-white shadow-xl" : "z-0";

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              relative flex flex-col items-center justify-center w-20 h-16 rounded-2xl transition-all duration-200
              ${isActive ? 'bg-sky-100 -translate-y-2 border-b-4 border-sky-300' : 'bg-transparent hover:bg-slate-50'}
              ${zIndexClass}
            `}
          >
            <Icon 
                size={24} 
                strokeWidth={2.5}
                className={`${isActive ? tab.color : isTutorialTarget ? 'text-green-500 animate-pulse' : 'text-slate-400'} mb-1`} 
            />
            <span className={`text-[10px] font-bold uppercase ${isActive ? 'text-slate-700' : 'text-slate-400'}`}>
                {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
