import React from 'react';
import {
  Award,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Images,
  Lock,
  Palette,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AppView, ColoringTarget, Language, UserProgress } from '../types/app';
import {
  BONUS_ARTWORKS,
  BONUS_UNLOCK_STARS,
  CERTIFICATE_REQUIRED_ARTWORKS,
  getDailyChallengeTarget,
  getSuggestedPictureOfTheDay,
  getTodayKey,
  UI_TEXT,
} from '../data/catalog';
import { ColorableIllustration } from './illustrations/ColorableIllustration';
import { PWAInstallButton } from './PWAInstallButton';
import {
  BONUS_ANIMAL_UNLOCK_URL,
  SponsoredDiscoverCard,
} from './SponsoredDiscoverCard';
import { HomeAdBanner } from './HomeAdBanner';

interface HomeViewProps {
  lang: Language;
  progress: UserProgress;
  isMuted: boolean;
  isDailySkipped: boolean;
  showParentPromo: boolean;
  onToggleMute: () => void;
  onSkipDaily: () => void;
  onNavigate: (view: AppView) => void;
  onStartColoring: (target: ColoringTarget) => void;
  onUnlockBonusAnimal: (bonusId: string) => void;
  onOpenParentZone: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  progress,
  isMuted,
  isDailySkipped,
  showParentPromo,
  onToggleMute,
  onSkipDaily,
  onNavigate,
  onStartColoring,
  onUnlockBonusAnimal,
  onOpenParentZone,
}) => {
  const t = UI_TEXT[lang];
  const completedCount = progress.completedIds.length;
  const certificateUnlocked = completedCount >= CERTIFICATE_REQUIRED_ARTWORKS;
  const remainingForCert = Math.max(0, CERTIFICATE_REQUIRED_ARTWORKS - completedCount);
  const bonusUnlocked = progress.stars >= BONUS_UNLOCK_STARS;

  const suggestedTarget = getSuggestedPictureOfTheDay();
  const dailyTarget = getDailyChallengeTarget();
  const todayKey = getTodayKey();
  const isDailyDone = progress.dailyChallengesCompleted.includes(todayKey);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <PWAInstallButton lang={lang} />

      <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight text-balance">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>

          {/* Sound Toggle */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-rose-600" />
              ) : (
                <Volume2 className="w-4 h-4 text-sky-600" />
              )}
              <span>{isMuted ? t.soundOff : t.soundOn}</span>
            </button>
          </div>
        </div>

        {/* 4 Kid-Friendly Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <button
            type="button"
            onClick={() => onNavigate('arabic-letters')}
            className="flex items-center justify-center gap-3 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white px-6 py-5 text-lg font-extrabold shadow-sm transition-all cursor-pointer min-h-[68px]"
          >
            <BookOpen className="w-7 h-7 shrink-0" />
            <span className="whitespace-nowrap">{t.btnLetters}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('animals')}
            className="flex items-center justify-center gap-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white px-6 py-5 text-lg font-extrabold shadow-sm transition-all cursor-pointer min-h-[68px]"
          >
            <PawPrint className="w-7 h-7 shrink-0" />
            <span className="whitespace-nowrap">{t.btnAnimals}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="flex items-center justify-center gap-3 rounded-2xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white px-6 py-5 text-lg font-extrabold shadow-sm transition-all cursor-pointer min-h-[68px]"
          >
            <Images className="w-7 h-7 shrink-0" />
            <span className="whitespace-nowrap">{t.btnGallery}</span>
          </button>

          <button
            type="button"
            onClick={() => onStartColoring(dailyTarget)}
            className="flex items-center justify-center gap-3 rounded-2xl bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-slate-900 px-6 py-5 text-lg font-extrabold shadow-sm transition-all cursor-pointer min-h-[68px]"
          >
            <Trophy className="w-7 h-7 shrink-0" />
            <span className="whitespace-nowrap">{t.btnDaily}</span>
          </button>
        </div>
      </section>

      {/* Progress & Certificate Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-500">{t.completedCount}</p>
            <p className="text-3xl font-extrabold text-slate-900 tabular-nums mt-1">
              {completedCount}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600">
            <CheckCircle2 className="w-7 h-7" />
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-500">{t.starsEarned}</p>
            <p className="text-3xl font-extrabold text-slate-900 tabular-nums mt-1">
              {progress.stars}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500">
            <Star className="w-7 h-7 fill-amber-400" />
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-slate-500">{t.certificateBtn}</p>
              <p className="text-sm font-bold text-slate-800 mt-1">
                {certificateUnlocked
                  ? t.certificateUnlocked
                  : t.certificateLocked.replace('{remaining}', String(remainingForCert))}
              </p>
            </div>
            <Award
              className={`w-7 h-7 shrink-0 ${
                certificateUnlocked ? 'text-emerald-600' : 'text-slate-400'
              }`}
            />
          </div>
          {certificateUnlocked ? (
            <button
              type="button"
              onClick={() => onNavigate('certificate')}
              className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 text-sm font-extrabold transition-colors cursor-pointer min-h-[44px]"
            >
              {t.certificateBtn}
            </button>
          ) : (
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-sky-600 h-full transition-all"
                style={{
                  width: `${Math.min(100, (completedCount / CERTIFICATE_REQUIRED_ARTWORKS) * 100)}%`,
                }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Suggested Picture of the Day + Daily Challenge */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-44 h-44 sm:w-48 sm:h-48 shrink-0 rounded-2xl border border-slate-200 bg-slate-50 p-2">
            <ColorableIllustration
              illustration={suggestedTarget.illustration}
              letter={suggestedTarget.letter}
              regionColors={{}}
            />
          </div>
          <div className="flex-1 text-center sm:text-start space-y-3">
            <p className="text-xs font-extrabold text-sky-700">{t.suggestedTitle}</p>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {lang === 'ar'
                ? `${suggestedTarget.letter} · ${suggestedTarget.titleAr}`
                : `${suggestedTarget.letter} · ${suggestedTarget.titleEn}`}
            </h2>
            <p className="text-sm text-slate-500">
              {suggestedTarget.titleAr} / {suggestedTarget.titleEn}
            </p>
            <button
              type="button"
              onClick={() => onStartColoring(suggestedTarget)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 text-base font-extrabold transition-all cursor-pointer min-h-[48px]"
            >
              <Palette className="w-5 h-5" />
              <span>{t.suggestedCta}</span>
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-40 h-40 shrink-0 rounded-2xl border border-slate-200 bg-amber-50/40 p-2">
              <ColorableIllustration
                illustration={dailyTarget.illustration}
                regionColors={{}}
              />
            </div>
            <div className="flex-1 text-center sm:text-start space-y-3">
              <p className="text-xs font-extrabold text-amber-700">{t.dailyBadge}</p>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {lang === 'ar' ? dailyTarget.titleAr : dailyTarget.titleEn}
              </h2>
              <p className="text-sm text-slate-500">
                {isDailyDone
                  ? lang === 'ar'
                    ? 'أحسنت! أكملت تحدي اليوم بنجاح.'
                    : 'Nice! You completed today’s challenge.'
                  : isDailySkipped
                  ? lang === 'ar'
                    ? 'تم تجاوز تحدي اليوم بكل لطف — يمكنك تلوينه في أي وقت.'
                    : 'Today’s challenge was skipped — color it anytime you like.'
                  : lang === 'ar'
                  ? 'لوّن صورة اليوم للحصول على نجمتين إضافيتين!'
                  : 'Color today’s picture to earn 2 bonus stars!'}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <button
                  type="button"
                  onClick={() => onStartColoring(dailyTarget)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 px-5 py-3 text-sm font-extrabold transition-all cursor-pointer min-h-[48px]"
                >
                  <Trophy className="w-4 h-4" />
                  <span>{t.startColoringBtn}</span>
                </button>
                {!isDailyDone && !isDailySkipped && (
                  <button
                    type="button"
                    onClick={onSkipDaily}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 px-4 py-3 text-xs font-bold transition-colors cursor-pointer min-h-[48px]"
                  >
                    {t.skipChallenge}
                  </button>
                )}
              </div>
            </div>
          </div>

          {progress.dailyChallengesCompleted.length > 0 && (
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <CalendarCheck2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-bold text-slate-700">{t.dailyHistoryTitle}:</span>
              <span className="tabular-nums">
                {progress.dailyChallengesCompleted.slice(-5).join(' · ')}
              </span>
            </div>
          )}

          {isDailyDone && (
            <SponsoredDiscoverCard
              lang={lang}
              enabled={showParentPromo}
              variant="compact"
            />
          )}
        </div>
      </section>

      {/* Bonus Drawings Section (Unlocked at 5 Stars) */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-6 h-6 text-violet-600" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {t.bonusTitle}
            </h2>
          </div>
          <p
            className={`text-sm font-bold ${
              bonusUnlocked ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            {bonusUnlocked
              ? t.bonusUnlocked
              : t.bonusLocked.replace('{stars}', String(progress.stars))}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {BONUS_ARTWORKS.map((item) => {
            const isLinkUnlockableAnimal =
              item.id === 'bonus-butterfly' || item.id === 'bonus-dinosaur';
            const unlockedIds = progress.unlockedBonusIds ?? [];
            const isIndividuallyUnlocked = unlockedIds.includes(item.id);
            const isLocked = !bonusUnlocked && !isIndividuallyUnlocked;

            if (isLocked && isLinkUnlockableAnimal) {
              return (
                <a
                  key={item.id}
                  href={BONUS_ANIMAL_UNLOCK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onUnlockBonusAnimal(item.id)}
                  className="rounded-2xl border border-slate-200 bg-slate-50 hover:border-violet-400 hover:bg-violet-50/40 hover:shadow-sm p-4 flex flex-col items-center text-center gap-3 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className="relative w-28 h-28">
                    <ColorableIllustration
                      illustration={item.illustration}
                      regionColors={{}}
                    />
                    <div className="absolute inset-0 rounded-xl bg-slate-900/15 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-700">
                        <Lock className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-sm font-extrabold text-slate-900">
                      {lang === 'ar' ? item.nameAr : item.nameEn}
                    </span>
                    <span className="block text-[11px] font-bold text-violet-700">
                      {lang === 'ar' ? 'اضغط لفتح التلوين' : 'Tap to unlock'}
                    </span>
                  </div>
                </a>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                disabled={isLocked}
                onClick={() =>
                  onStartColoring({
                    id: item.id,
                    kind: 'bonus',
                    titleAr: item.nameAr,
                    titleEn: item.nameEn,
                    illustration: item.illustration,
                  })
                }
                className={`rounded-2xl border p-4 flex flex-col items-center text-center gap-3 transition-all ${
                  isLocked
                    ? 'border-slate-200 bg-slate-50 opacity-75 cursor-not-allowed'
                    : 'border-slate-200 bg-white hover:border-violet-400 hover:shadow-sm cursor-pointer active:scale-[0.98]'
                }`}
              >
                <div className="relative w-28 h-28">
                  <ColorableIllustration
                    illustration={item.illustration}
                    regionColors={{}}
                  />
                  {isLocked && (
                    <div className="absolute inset-0 rounded-xl bg-slate-900/15 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-700">
                        <Lock className="w-5 h-5" />
                      </div>
                    </div>
                  )}
                </div>
                <span className="text-sm font-extrabold text-slate-900">
                  {lang === 'ar' ? item.nameAr : item.nameEn}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Discrete Parent Zone Access */}
      <footer className="pt-2 flex items-center justify-center">
        <button
          type="button"
          onClick={onOpenParentZone}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-3 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer min-h-[44px]"
        >
          <ShieldCheck className="w-4 h-4 text-sky-700" />
          <span>{lang === 'ar' ? 'منطقة أولياء الأمور' : 'Parent Zone'}</span>
        </button>
      </footer>

      <HomeAdBanner enabled={showParentPromo} />
      </div>
    </div>
  );
};
