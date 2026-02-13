
import React from 'react';
import { X, Volume2, VolumeX, Music, Globe, RefreshCcw } from 'lucide-react';
import { Settings, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onUpdateSettings: (newSettings: Settings) => void;
}

export const SettingsModal: React.FC<Props> = ({ isOpen, onClose, settings, onUpdateSettings }) => {
  if (!isOpen) return null;

  const t = (key: string) => TRANSLATIONS[key][settings.language] || key;

  const handleLanguageChange = (lang: Language) => {
    onUpdateSettings({ ...settings, language: lang });
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 shadow-2xl border-4 border-slate-200 animate-pop-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X size={24} />
        </button>

        <h2 className="text-2xl font-black text-slate-700 mb-6 text-center uppercase tracking-wide">
          {t('settings.title')}
        </h2>

        {/* Language */}
        <div className="mb-6">
          <div className="flex items-center text-slate-500 mb-2 font-bold">
            <Globe size={18} className="mr-2" />
            <span>{t('settings.language')}</span>
          </div>
          <div className="flex space-x-2">
            {(['pt', 'en', 'es'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                className={`flex-1 py-2 rounded-xl font-bold uppercase text-sm border-2 transition-all ${
                  settings.language === lang
                    ? 'bg-sky-500 border-sky-600 text-white shadow-md'
                    : 'bg-slate-100 border-slate-200 text-slate-400 hover:bg-slate-200'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Audio */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center text-slate-500 mb-2 font-bold">
            <Volume2 size={18} className="mr-2" />
            <span>{t('settings.audio')}</span>
          </div>
          
          {/* Music Toggle */}
          <button
            onClick={() => onUpdateSettings({ ...settings, musicEnabled: !settings.musicEnabled })}
            className={`w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all ${
              settings.musicEnabled ? 'bg-green-100 border-green-300' : 'bg-slate-100 border-slate-200'
            }`}
          >
            <div className="flex items-center text-slate-700 font-bold">
              <Music size={20} className="mr-3" />
              {t('settings.music')}
            </div>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${settings.musicEnabled ? 'bg-green-500' : 'bg-slate-400'}`}>
              <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${settings.musicEnabled ? 'translate-x-4' : ''}`} />
            </div>
          </button>

          {/* SFX Toggle */}
          <button
            onClick={() => onUpdateSettings({ ...settings, sfxEnabled: !settings.sfxEnabled })}
            className={`w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all ${
              settings.sfxEnabled ? 'bg-green-100 border-green-300' : 'bg-slate-100 border-slate-200'
            }`}
          >
            <div className="flex items-center text-slate-700 font-bold">
              {settings.sfxEnabled ? <Volume2 size={20} className="mr-3" /> : <VolumeX size={20} className="mr-3" />}
              {t('settings.sfx')}
            </div>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${settings.sfxEnabled ? 'bg-green-500' : 'bg-slate-400'}`}>
              <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${settings.sfxEnabled ? 'translate-x-4' : ''}`} />
            </div>
          </button>
        </div>

        <div className="text-center text-[10px] text-slate-300 font-bold uppercase tracking-widest mt-8">
            v1.2.0 • MixStudios
        </div>

      </div>
    </div>
  );
};
