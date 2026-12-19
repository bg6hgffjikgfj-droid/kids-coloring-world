import React from 'react';
import { Languages } from 'lucide-react';
import { AppView, Language } from '../types/app';
import { UI_TEXT } from '../data/catalog';

interface HeaderProps {
  lang: Language;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onToggleLanguage: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  currentView,
  onNavigate,
  onToggleLanguage,
}) => {
  const t = UI_TEXT[lang];

  const navItems: { view: AppView; label: string; activeMatch: AppView[] }[] = [
    { view: 'home', label: t.navHome, activeMatch: ['home'] },
    { view: 'arabic-letters', label: t.navLetters, activeMatch: ['arabic-letters', 'english-letters'] },
    { view: 'animals', label: t.navAnimals, activeMatch: ['animals'] },
    { view: 'gallery', label: t.navGallery, activeMatch: ['gallery', 'certificate'] },
  ];

  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-base sm:text-lg font-extrabold tracking-tight text-sky-700 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.brand}
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-slate-600">
          {navItems.map((item) => {
            const isActive = item.activeMatch.includes(currentView);
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-sky-600 text-sky-700'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Language Switcher Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-slate-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <Languages className="w-4 h-4 shrink-0" />
            <span>{t.switchLang}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
