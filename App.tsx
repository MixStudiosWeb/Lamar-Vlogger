
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GameHeader } from './components/GameHeader';
import { ClickArea } from './components/ClickArea';
import { UpgradePanel } from './components/UpgradePanel';
import { BottomNav } from './components/BottomNav';
import { FloatingTextOverlay } from './components/FloatingText';
import { LoadingScreen } from './components/LoadingScreen';
import { StudioIntro } from './components/StudioIntro';
import { TutorialOverlay } from './components/TutorialOverlay';
import { SettingsModal } from './components/SettingsModal';
import { PrestigeModal } from './components/PrestigeModal';
import { AchievementsModal } from './components/AchievementsModal';

import { STAGES, UPGRADES, INITIAL_STATE, TRANSLATIONS, ACHIEVEMENTS } from './constants';
import { GameState, Upgrade, FloatingText, UpgradeCategory, Settings, Achievement } from './types';
import { playClickSound, playUnlockSound, playPrestigeSound, toggleMusic } from './utils/audio';

type AppState = 'intro' | 'loading' | 'game';

export default function App() {
  const [appState, setAppState] = useState<AppState>('intro');
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [activeTab, setActiveTab] = useState<UpgradeCategory>('equipment');

  // Modals
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPrestigeOpen, setIsPrestigeOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);

  const lang = gameState.settings.language;
  const t = (key: string) => TRANSLATIONS[key][lang] || key;

  // --- DERIVED STATS ---
  const clickPower = useMemo(() => {
    let power = 1; 
    UPGRADES.filter(u => u.type === 'click').forEach(u => {
      const level = gameState.upgrades[u.id] || 0;
      power += level * u.basePower;
    });
    // Apply Prestige Multiplier
    return power * gameState.prestigeMultiplier;
  }, [gameState.upgrades, gameState.prestigeMultiplier]);

  const autoIncome = useMemo(() => {
    let income = 0;
    UPGRADES.filter(u => u.type === 'auto').forEach(u => {
      const level = gameState.upgrades[u.id] || 0;
      income += level * u.basePower;
    });
    // Apply Prestige Multiplier
    return income * gameState.prestigeMultiplier;
  }, [gameState.upgrades, gameState.prestigeMultiplier]);

  const currentStage = useMemo(() => {
    // Stage logic uses lifetime earnings in this prestige run
    return [...STAGES].reverse().find(s => gameState.totalEarnings >= s.minEarnings) || STAGES[0];
  }, [gameState.totalEarnings]);

  const nextStage = useMemo(() => {
    const currentIndex = STAGES.indexOf(currentStage);
    return STAGES[currentIndex + 1] || null;
  }, [currentStage]);

  const progressPercent = useMemo(() => {
    if (!nextStage) return 100;
    const prevThreshold = currentStage.minEarnings;
    const nextThreshold = nextStage.minEarnings;
    const current = gameState.totalEarnings;
    const totalNeeded = nextThreshold - prevThreshold;
    const currentProgress = current - prevThreshold;
    return Math.min(100, Math.max(0, (currentProgress / totalNeeded) * 100));
  }, [gameState.totalEarnings, currentStage, nextStage]);

  // --- GAME LOOP ---
  useEffect(() => {
    if (appState !== 'game') return;

    // Check Achievements
    const newUnlocked: string[] = [];
    ACHIEVEMENTS.forEach(ach => {
        if (!gameState.unlockedAchievements.includes(ach.id) && ach.condition(gameState)) {
            newUnlocked.push(ach.id);
        }
    });

    if (newUnlocked.length > 0) {
        if (gameState.settings.sfxEnabled) playUnlockSound();
        setGameState(prev => {
            let diamondBonus = 0;
            newUnlocked.forEach(id => {
                const ach = ACHIEVEMENTS.find(a => a.id === id);
                if (ach) diamondBonus += ach.reward;
            });
            return {
                ...prev,
                unlockedAchievements: [...prev.unlockedAchievements, ...newUnlocked],
                diamonds: prev.diamonds + diamondBonus
            };
        });
        
        // Show visual feedback for achievement
        const textId = Date.now();
        setFloatingTexts(prev => [
            ...prev,
            { id: textId, x: window.innerWidth / 2 - 50, y: 100, text: "🏆 Achievement!", color: '#fbbf24' }
        ]);
        setTimeout(() => setFloatingTexts(prev => prev.filter(ft => ft.id !== textId)), 2000);
    }

    if (autoIncome === 0) return;

    const intervalId = setInterval(() => {
      setGameState(prev => ({
        ...prev,
        money: prev.money + (autoIncome / 10),
        totalEarnings: prev.totalEarnings + (autoIncome / 10),
        lifetimeEarnings: prev.lifetimeEarnings + (autoIncome / 10)
      }));
    }, 100);
    return () => clearInterval(intervalId);
  }, [autoIncome, appState, gameState, gameState.unlockedAchievements, gameState.settings.sfxEnabled]);

  // --- ACTIONS ---

  const handleScreenClick = useCallback((x: number, y: number) => {
    // SFX
    if (gameState.settings.sfxEnabled) playClickSound();

    setGameState(prev => {
      let nextTutorialStep = prev.tutorialStep;
      if (prev.tutorialStep === 1) {
        if (prev.money + clickPower >= 15) nextTutorialStep = 2;
      }

      return {
        ...prev,
        money: prev.money + clickPower,
        totalEarnings: prev.totalEarnings + clickPower,
        lifetimeEarnings: prev.lifetimeEarnings + clickPower,
        clickCount: prev.clickCount + 1,
        tutorialStep: nextTutorialStep
      };
    });

    const id = Date.now() + Math.random();
    setFloatingTexts(prev => [
      ...prev,
      { id, x, y, text: `+$${Math.floor(clickPower)}`, color: '#22c55e' }
    ]);
    setTimeout(() => {
      setFloatingTexts(prev => prev.filter(ft => ft.id !== id));
    }, 800);
  }, [clickPower, gameState.settings.sfxEnabled]);

  const buyUpgrade = (upgrade: Upgrade) => {
    const currentLevel = gameState.upgrades[upgrade.id] || 0;
    const cost = Math.floor(upgrade.baseCost * Math.pow(1.15, currentLevel));

    if (gameState.money >= cost) {
      if (gameState.settings.sfxEnabled) playClickSound(); // Simple feedback
      
      setGameState(prev => {
        let nextTutorialStep = prev.tutorialStep;
        if (prev.tutorialStep === 2 && upgrade.category === 'equipment') nextTutorialStep = 3;
        else if (prev.tutorialStep === 5 && upgrade.category === 'lifestyle') nextTutorialStep = 6;

        return {
            ...prev,
            money: prev.money - cost,
            upgrades: { ...prev.upgrades, [upgrade.id]: currentLevel + 1 },
            tutorialStep: nextTutorialStep
        };
      });
    }
  };

  const handleSettingsUpdate = (newSettings: Settings) => {
    toggleMusic(newSettings.musicEnabled);
    setGameState(prev => ({ ...prev, settings: newSettings }));
  };

  const handlePrestige = () => {
    if (gameState.settings.sfxEnabled) playPrestigeSound();

    const potentialBonus = Math.floor(Math.sqrt(gameState.totalEarnings / 1000000) * 10) / 10;
    const newMultiplier = 1 + potentialBonus;

    setGameState(prev => ({
        ...INITIAL_STATE,
        // Keep these
        diamonds: prev.diamonds,
        lifetimeEarnings: prev.lifetimeEarnings,
        unlockedAchievements: prev.unlockedAchievements,
        settings: prev.settings,
        tutorialStep: 7, // Skip tutorial
        // New stats
        prestigeMultiplier: newMultiplier
    }));
    setIsPrestigeOpen(false);
  };

  // --- RENDER ---
  
  if (appState === 'intro') {
    return <StudioIntro onComplete={() => setAppState('loading')} />;
  }

  if (appState === 'loading') {
    return <LoadingScreen language={lang} onComplete={() => {
        setAppState('game');
        if (gameState.settings.musicEnabled) toggleMusic(true);
    }} />;
  }

  return (
    <div className="flex flex-col h-screen max-w-xl mx-auto bg-slate-50 relative shadow-2xl overflow-hidden border-x-4 border-slate-200">
      
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={gameState.settings}
        onUpdateSettings={handleSettingsUpdate}
      />

      <PrestigeModal
        isOpen={isPrestigeOpen}
        onClose={() => setIsPrestigeOpen(false)}
        gameState={gameState}
        onPrestige={handlePrestige}
      />

      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        gameState={gameState}
        achievements={ACHIEVEMENTS}
      />

      {appState === 'game' && gameState.tutorialStep < 7 && (
        <TutorialOverlay step={gameState.tutorialStep} language={lang} onNext={(() => {
            setGameState(prev => {
                if (prev.tutorialStep === 0) return { ...prev, tutorialStep: 1 };
                if (prev.tutorialStep === 3) return { ...prev, tutorialStep: 4 };
                if (prev.tutorialStep === 6) return { ...prev, tutorialStep: 7 };
                return prev;
            });
        })} />
      )}

      {/* HEADER */}
      <GameHeader 
        money={gameState.money} 
        diamonds={gameState.diamonds} 
        moneyPerSecond={autoIncome}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenPrestige={() => setIsPrestigeOpen(true)}
        onOpenAchievements={() => setIsAchievementsOpen(true)}
      />

      {/* PROGRESS BAR */}
      {nextStage && (
        <div className="w-full h-4 bg-slate-200 relative">
             <div 
              className="h-full bg-gradient-to-r from-green-400 to-green-500 transition-all duration-300 rounded-r-full"
              style={{ width: `${progressPercent}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-[9px] font-black text-slate-500 uppercase tracking-widest">
                {t('header.next')} {nextStage.name[lang]}
            </div>
        </div>
      )}

      {/* CLICK AREA */}
      <div className="flex-none h-[40vh] relative z-0">
          <ClickArea 
            stage={currentStage} 
            onClick={handleScreenClick}
            clickPower={clickPower}
            isTutorialActive={gameState.tutorialStep === 1}
            language={lang}
          />
      </div>

      {/* TAB TITLE */}
      <div className="flex-1 bg-slate-100 relative z-10 rounded-t-3xl -mt-6 shadow-[0_-5px_15px_rgba(0,0,0,0.1)] border-t-4 border-white overflow-hidden flex flex-col">
         <div className="text-center py-2 bg-white border-b border-slate-100">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                {activeTab === 'equipment' ? t('tab.equipment') : activeTab === 'lifestyle' ? t('tab.lifestyle') : t('tab.style')}
            </span>
         </div>
         
         <UpgradePanel 
            money={gameState.money} 
            ownedUpgrades={gameState.upgrades} 
            onBuy={buyUpgrade} 
            category={activeTab}
            tutorialStep={gameState.tutorialStep}
            language={lang}
         />
      </div>

      {/* BOTTOM NAV */}
      <BottomNav 
        activeTab={activeTab} 
        onTabChange={(tab) => {
            if (gameState.tutorialStep > 0 && gameState.tutorialStep < 7 && gameState.tutorialStep !== 4) return;
            if (gameState.tutorialStep === 4 && tab === 'lifestyle') setGameState(prev => ({...prev, tutorialStep: 5}));
            setActiveTab(tab);
        }} 
        upgradeCounts={{ equipment: 0, lifestyle: 0, fashion: 0 }} 
        tutorialStep={gameState.tutorialStep}
        language={lang}
      />

      <FloatingTextOverlay items={floatingTexts} />

    </div>
  );
}
