import React from 'react';
import { BookOpen, Home, Image, PawPrint } from 'lucide-react';
import { AppView, Language } from '../types/app';
import { UI_TEXT } from '../data/catalog';

interface MobileBottomNavProps {
  lang: Language;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  lang,
  currentView,
  onNavigate,
}) => {
  if (currentView === 'coloring') return null;
  const t = UI_TEXT[lang];

  const tabs: {
    view: AppView;
    label: string;
    icon: React.ReactNode;
    activeMatch: AppView[];
  }[] = [
    {
      view: 'home',
      label: t.navHome,
      icon: <Home className="w-5 h-5" />,
      activeMatch: ['home'],
    },
    {
      view: 'arabic-letters',
      label: t.navLetters,
      icon: <BookOpen className="w-5 h-5" />,
      activeMatch: ['arabic-letters', 'english-letters'],
    },
    {
      view: 'animals',
      label: t.navAnimals,
      icon: <PawPrint className="w-5 h-5" />,
      activeMatch: ['animals'],
    },
    {
      view: 'gallery',
      label: t.navGallery,
      icon: <Image className="w-5 h-5" />,
      activeMatch: ['gallery', 'certificate'],
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200"
    >
      <div className="grid grid-cols-4 h-16 items-center">
        {tabs.map((tab) => {
          const isActive = tab.activeMatch.includes(currentView);
          return (
            <button
              key={tab.view}
              type="button"
              onClick={() => onNavigate(tab.view)}
              className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors cursor-pointer ${
                isActive ? 'text-sky-600 font-extrabold' : 'text-slate-500 font-semibold'
              }`}
            >
              {tab.icon}
              <span className="text-[11px] mt-1 whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
