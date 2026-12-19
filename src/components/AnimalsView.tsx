import React from 'react';
import { AudioLines, Palette, Volume2 } from 'lucide-react';
import { ANIMALS, UI_TEXT } from '../data/catalog';
import { ColoringTarget, Language } from '../types/app';
import { playAnimalSound, speakBilingual } from '../utils/audio';
import { ColorableIllustration } from './illustrations/ColorableIllustration';

interface AnimalsViewProps {
  lang: Language;
  completedIds: string[];
  onStartColoring: (target: ColoringTarget) => void;
}

export const AnimalsView: React.FC<AnimalsViewProps> = ({
  lang,
  completedIds,
  onStartColoring,
}) => {
  const t = UI_TEXT[lang];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {t.animalsTitle}
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {ANIMALS.map((animal) => {
          const isDone = completedIds.includes(animal.id);
          return (
            <article
              key={animal.id}
              className="rounded-3xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4 hover:border-emerald-400 transition-colors"
            >
              {/* White Colorable SVG Preview */}
              <div
                onClick={() =>
                  onStartColoring({
                    id: animal.id,
                    kind: 'animal',
                    titleAr: animal.nameAr,
                    titleEn: animal.nameEn,
                    illustration: animal.illustration,
                    soundKey: animal.soundKey,
                  })
                }
                className="w-full aspect-square rounded-2xl bg-slate-50 border border-slate-200 p-3 cursor-pointer hover:bg-emerald-50/40 transition-colors"
              >
                <ColorableIllustration
                  illustration={animal.illustration}
                  regionColors={{}}
                />
              </div>

              {/* Name in Arabic & English */}
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    {animal.nameAr}
                  </h2>
                  <p className="font-en text-sm font-bold text-slate-500">
                    {animal.nameEn}
                  </p>
                </div>
                {isDone && (
                  <span className="text-xs font-extrabold text-emerald-700">
                    {lang === 'ar' ? '✓ ملون' : '✓ Colored'}
                  </span>
                )}
              </div>

              {/* 3 Interactive Action Buttons */}
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => playAnimalSound(animal.soundKey)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-slate-900 py-2.5 px-2.5 text-xs font-extrabold transition-all cursor-pointer min-h-[44px]"
                  >
                    <AudioLines className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.animalSoundBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => speakBilingual(animal.nameAr, animal.nameEn, lang)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 active:scale-[0.98] text-sky-900 py-2.5 px-2.5 text-xs font-extrabold transition-all cursor-pointer min-h-[44px]"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.animalNameBtn}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onStartColoring({
                      id: animal.id,
                      kind: 'animal',
                      titleAr: animal.nameAr,
                      titleEn: animal.nameEn,
                      illustration: animal.illustration,
                      soundKey: animal.soundKey,
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white py-3 px-4 text-sm font-extrabold transition-all cursor-pointer min-h-[48px]"
                >
                  <Palette className="w-4 h-4 shrink-0" />
                  <span>{t.startColoringBtn}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
