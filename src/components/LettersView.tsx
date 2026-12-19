import React, { useState } from 'react';
import { Palette, Volume2, X } from 'lucide-react';
import { ARABIC_LETTERS, ENGLISH_LETTERS, UI_TEXT } from '../data/catalog';
import { ArabicLetterItem, ColoringTarget, EnglishLetterItem, Language } from '../types/app';
import { speakBilingual, speakText } from '../utils/audio';
import { ColorableIllustration } from './illustrations/ColorableIllustration';

interface LettersViewProps {
  lang: Language;
  initialTab: 'ar' | 'en';
  completedIds: string[];
  onTabChange: (tab: 'ar' | 'en') => void;
  onStartColoring: (target: ColoringTarget) => void;
}

export const LettersView: React.FC<LettersViewProps> = ({
  lang,
  initialTab,
  completedIds,
  onTabChange,
  onStartColoring,
}) => {
  const t = UI_TEXT[lang];
  const [selectedArabic, setSelectedArabic] = useState<ArabicLetterItem | null>(null);
  const [selectedEnglish, setSelectedEnglish] = useState<EnglishLetterItem | null>(null);

  const handleOpenArabicColoring = (item: ArabicLetterItem) => {
    setSelectedArabic(null);
    onStartColoring({
      id: item.id,
      kind: 'arabic',
      titleAr: item.wordAr,
      titleEn: item.wordEn,
      letter: item.letter,
      illustration: item.illustration,
    });
  };

  const handleOpenEnglishColoring = (item: EnglishLetterItem) => {
    setSelectedEnglish(null);
    onStartColoring({
      id: item.id,
      kind: 'english',
      titleAr: item.wordAr,
      titleEn: item.wordEn,
      letter: item.letter,
      illustration: item.illustration,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Header + Segmented Language Tab */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {initialTab === 'ar' ? t.arabicLettersTitle : t.englishLettersTitle}
        </h1>

        <div className="inline-flex items-center gap-1 p-1.5 bg-slate-200/80 rounded-2xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => onTabChange('ar')}
            className={`px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap min-h-[44px] ${
              initialTab === 'ar'
                ? 'bg-white text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.tabArabic}
          </button>
          <button
            type="button"
            onClick={() => onTabChange('en')}
            className={`px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap min-h-[44px] ${
              initialTab === 'en'
                ? 'bg-white text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.tabEnglish}
          </button>
        </div>
      </div>

      {/* Arabic 28 Letters Grid */}
      {initialTab === 'ar' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
          {ARABIC_LETTERS.map((item) => {
            const isDone = completedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedArabic(item);
                  speakText(`${item.nameAr}، ${item.wordAr}`, 'ar');
                }}
                className="group relative rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md active:scale-[0.98] p-4 flex flex-col items-center text-center transition-all cursor-pointer"
              >
                <span
                  className="text-5xl font-extrabold leading-none mb-2"
                  style={{ color: item.accentColor }}
                >
                  {item.letter}
                </span>
                <div className="w-20 h-20 my-1">
                  <ColorableIllustration
                    illustration={item.illustration}
                    regionColors={{}}
                  />
                </div>
                <span className="text-base font-extrabold text-slate-900 mt-1">
                  {item.wordAr}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {item.wordEn}
                </span>
                {isDone && (
                  <span className="mt-1.5 text-[11px] font-bold text-emerald-700">
                    {lang === 'ar' ? '✓ ملون' : '✓ Colored'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* English 26 Letters Grid */}
      {initialTab === 'en' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {ENGLISH_LETTERS.map((item) => {
            const isDone = completedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200 hover:border-blue-400 p-5 flex flex-col justify-between gap-4 transition-all"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span
                      className="font-en text-5xl font-bold leading-none block"
                      style={{ color: item.accentColor }}
                    >
                      {item.letter}
                    </span>
                    <h2 className="font-en text-xl font-bold text-slate-900 mt-2">
                      {item.wordEn}
                    </h2>
                    <p className="text-sm font-semibold text-slate-500">
                      {item.wordAr}
                    </p>
                  </div>
                  <div
                    onClick={() => setSelectedEnglish(item)}
                    className="w-24 h-24 shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-1.5 cursor-pointer hover:scale-105 transition-transform"
                  >
                    <ColorableIllustration
                      illustration={item.illustration}
                      regionColors={{}}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => speakText(`${item.letter}, ${item.wordEn}`, 'en')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 py-2.5 px-3 text-xs font-extrabold transition-colors cursor-pointer min-h-[44px]"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span className="whitespace-nowrap">{t.listenPronunciation}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEnglishColoring(item)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 text-xs font-extrabold transition-colors cursor-pointer min-h-[44px]"
                  >
                    <Palette className="w-4 h-4 shrink-0" />
                    <span className="whitespace-nowrap">{t.startColoringBtn}</span>
                  </button>
                </div>
                {isDone && (
                  <p className="text-xs font-bold text-emerald-700">
                    {lang === 'ar' ? '✓ تم تلوين هذا الحرف' : '✓ Completed'}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Arabic Letter Detail Modal */}
      {selectedArabic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4"
          onClick={() => setSelectedArabic(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900">
                {selectedArabic.nameAr} · {selectedArabic.nameEn}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedArabic(null)}
                aria-label="Close"
                className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div
                className="text-8xl sm:text-9xl font-extrabold leading-none select-none"
                style={{ color: selectedArabic.accentColor }}
              >
                {selectedArabic.letter}
              </div>
              <div className="w-44 h-44 shrink-0">
                <ColorableIllustration
                  illustration={selectedArabic.illustration}
                  regionColors={{}}
                />
              </div>
            </div>

            <div className="text-center space-y-1">
              <p className="text-3xl font-extrabold text-slate-900">
                {selectedArabic.wordAr}
              </p>
              <p className="font-en text-lg font-bold text-slate-500">
                {selectedArabic.wordEn}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  speakBilingual(
                    `${selectedArabic.nameAr}، ${selectedArabic.wordAr}`,
                    selectedArabic.wordEn,
                    lang
                  )
                }
                className="flex items-center justify-center gap-2 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 py-3.5 px-5 text-base font-extrabold transition-colors cursor-pointer min-h-[52px]"
              >
                <Volume2 className="w-5 h-5 shrink-0" />
                <span>{t.listenLetterAndWord}</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenArabicColoring(selectedArabic)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white py-3.5 px-5 text-base font-extrabold transition-colors cursor-pointer min-h-[52px]"
              >
                <Palette className="w-5 h-5 shrink-0" />
                <span>{t.goToColoring}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* English Letter Detail Modal */}
      {selectedEnglish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4"
          onClick={() => setSelectedEnglish(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-en text-xl font-extrabold text-slate-900">
                {selectedEnglish.letter} · {selectedEnglish.wordEn}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedEnglish(null)}
                aria-label="Close"
                className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div
                className="font-en text-8xl sm:text-9xl font-extrabold leading-none select-none"
                style={{ color: selectedEnglish.accentColor }}
              >
                {selectedEnglish.letter}
              </div>
              <div className="w-44 h-44 shrink-0">
                <ColorableIllustration
                  illustration={selectedEnglish.illustration}
                  regionColors={{}}
                />
              </div>
            </div>

            <div className="text-center space-y-1">
              <p className="font-en text-3xl font-extrabold text-slate-900">
                {selectedEnglish.wordEn}
              </p>
              <p className="text-lg font-bold text-slate-500">
                {selectedEnglish.wordAr}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  speakText(`${selectedEnglish.letter}, ${selectedEnglish.wordEn}`, 'en')
                }
                className="flex items-center justify-center gap-2 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 py-3.5 px-5 text-base font-extrabold transition-colors cursor-pointer min-h-[52px]"
              >
                <Volume2 className="w-5 h-5 shrink-0" />
                <span>{t.listenPronunciation}</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenEnglishColoring(selectedEnglish)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white py-3.5 px-5 text-base font-extrabold transition-colors cursor-pointer min-h-[52px]"
              >
                <Palette className="w-5 h-5 shrink-0" />
                <span>{t.goToColoring}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
