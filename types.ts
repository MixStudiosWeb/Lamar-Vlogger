
export type UpgradeCategory = 'equipment' | 'lifestyle' | 'fashion';
export type Language = 'pt' | 'en' | 'es';

export interface Upgrade {
  id: string;
  name: Record<Language, string>; // Changed to Record for translation
  type: 'click' | 'auto';
  category: UpgradeCategory;
  baseCost: number;
  basePower: number; 
  iconName: string;
  description: Record<Language, string>; // Changed to Record for translation
}

export interface Achievement {
  id: string;
  icon: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  condition: (state: GameState) => boolean;
  reward: number; // Diamonds
}

export interface Settings {
  language: Language;
  musicEnabled: boolean;
  sfxEnabled: boolean;
}

export interface GameState {
  money: number;
  diamonds: number;
  totalEarnings: number; // Lifetime earnings (current run)
  lifetimeEarnings: number; // All time (across prestiges)
  clickCount: number;
  startTime: number;
  upgrades: Record<string, number>;
  tutorialStep: number;
  
  // New Systems
  prestigeMultiplier: number; // Defaults to 1.0
  unlockedAchievements: string[]; // IDs of unlocked achievements
  settings: Settings;
}

export interface Stage {
  id: number;
  name: Record<Language, string>; // Changed to Record for translation
  minEarnings: number;
  bgGradient: string;
  houseType: 'box' | 'shack' | 'house' | 'mansion';
  description: Record<Language, string>; // Changed to Record for translation
}

export interface FloatingText {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
}
