import React from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/app';

interface PWAInstallButtonProps {
  lang: Language;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ lang }) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();

  if (isInstalled || !isInstallable) {
    return null;
  }

  return (
    <div className="flex justify-end mb-3">
      <button
        type="button"
        onClick={install}
        aria-label={lang === 'ar' ? 'ثبّت التطبيق' : 'Install app'}
        className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-extrabold text-white shadow-sm hover:bg-sky-700 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>{lang === 'ar' ? 'ثبّت' : 'Install'}</span>
      </button>
    </div>
  );
};
