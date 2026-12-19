import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Cloud,
  ExternalLink,
  Info,
  Languages,
  Lock,
  Mail,
  Send,
  ShieldCheck,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CERTIFICATE_REQUIRED_ARTWORKS, UI_TEXT } from '../data/catalog';
import { Language, ParentSettings, UserProgress } from '../types/app';
import {
  pullProgressFromCloud,
  pushProgressToCloud,
  shareAppViaTelegram,
  TelegramSessionState,
} from '../utils/telegram';

import { HILLTOPADS_DIRECT_LINK_URL } from './SponsoredDiscoverCard';

interface ParentZoneViewProps {
  lang: Language;
  isMuted: boolean;
  progress: UserProgress;
  settings: ParentSettings;
  telegramSession: TelegramSessionState;
  onToggleLanguage: () => void;
  onToggleMute: () => void;
  onUpdateSettings: (next: ParentSettings) => void;
  onUpdateChildName: (name: string) => void;
  onApplySyncedProgress: (progress: UserProgress) => void;
  onResetProgress: () => Promise<void>;
  onBack: () => void;
}

export const ParentZoneView: React.FC<ParentZoneViewProps> = ({
  lang,
  isMuted,
  progress,
  settings,
  telegramSession,
  onToggleLanguage,
  onToggleMute,
  onUpdateSettings,
  onUpdateChildName,
  onApplySyncedProgress,
  onResetProgress,
  onBack,
}) => {
  const t = UI_TEXT[lang];
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const [confirmReset, setConfirmReset] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const handleCloudSyncNow = async () => {
    setSyncMessage(lang === 'ar' ? 'جارٍ المزامنة...' : 'Syncing...');
    const pushed = await pushProgressToCloud(progress);
    if (pushed) {
      onUpdateSettings({
        ...settings,
        lastSyncedAt: new Date().toISOString(),
      });
      setSyncMessage(
        lang === 'ar' ? 'تمت مزامنة التقدم بنجاح.' : 'Progress synced successfully.'
      );
      return;
    }

    const pulled = await pullProgressFromCloud();
    if (pulled) {
      onApplySyncedProgress(pulled);
      setSyncMessage(
        lang === 'ar' ? 'تم استعادة التقدم من السحابة.' : 'Progress restored from cloud.'
      );
      return;
    }

    setSyncMessage(
      lang === 'ar'
        ? 'المزامنة السحابية متاحة عند فتح التطبيق داخل تيليجرام وتفعيل الخادم.'
        : 'Cloud sync is active when running inside verified Telegram Mini App with backend configured.'
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 px-4 py-2.5 text-sm font-extrabold text-slate-800 cursor-pointer min-h-[44px]"
          >
            <BackIcon className="w-4 h-4" />
            <span>{t.back}</span>
          </button>
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-sky-700" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {lang === 'ar' ? 'منطقة أولياء الأمور' : 'Parent Zone'}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            shareAppViaTelegram(
              lang === 'ar'
                ? 'جرب تطبيق تلوين الحروف والحيوانات الممتع للأطفال!'
                : 'Check out Kids Coloring World for kids ages 3–8!'
            )
          }
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 py-2.5 text-sm font-extrabold cursor-pointer min-h-[44px]"
        >
          <Send className="w-4 h-4" />
          <span>
            {lang === 'ar' ? 'مشاركة التطبيق عبر تيليجرام' : 'Share via Telegram'}
          </span>
        </button>
      </div>

      {/* 1. Language & Sound Settings */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          {lang === 'ar' ? 'إعدادات اللغة والصوت' : 'Language & Sound Settings'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 p-4 cursor-pointer min-h-[56px]"
          >
            <span className="flex items-center gap-2.5 font-extrabold text-slate-800">
              <Languages className="w-5 h-5 text-sky-600" />
              <span>{lang === 'ar' ? 'اللغة الحالية: العربية' : 'Language: English'}</span>
            </span>
            <span className="text-xs font-extrabold text-sky-700">{t.switchLang}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 p-4 cursor-pointer min-h-[56px]"
          >
            <span className="flex items-center gap-2.5 font-extrabold text-slate-800">
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-rose-600" />
              ) : (
                <Volume2 className="w-5 h-5 text-emerald-600" />
              )}
              <span>{isMuted ? t.soundOff : t.soundOn}</span>
            </span>
            <span className="text-xs font-extrabold text-slate-600">
              {isMuted
                ? lang === 'ar'
                  ? 'تشغيل'
                  : 'Turn On'
                : lang === 'ar'
                ? 'إيقاف'
                : 'Mute'}
            </span>
          </button>
        </div>
      </section>

      {/* 2. Manage Child Progress & Optional Sync */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          {lang === 'ar' ? 'إدارة تقدم الطفل' : 'Manage Child Progress'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <p className="text-slate-500 font-bold">{t.completedCount}</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
              {progress.completedIds.length} / {CERTIFICATE_REQUIRED_ARTWORKS}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <p className="text-slate-500 font-bold">{t.starsEarned}</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
              {progress.stars}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <p className="text-slate-500 font-bold">
              {lang === 'ar' ? 'هوية تيليجرام' : 'Telegram Session'}
            </p>
            <p className="text-sm font-extrabold text-slate-900 mt-1">
              {telegramSession.verified
                ? `${telegramSession.firstName ?? 'Verified'} (✓)`
                : telegramSession.isTelegram
                ? lang === 'ar'
                  ? 'بانتظار التحقق الخادمي'
                  : 'Pending server check'
                : lang === 'ar'
                ? 'وضع الويب / PWA المحلي'
                : 'Local Web / PWA Mode'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label
            htmlFor="parent-child-name"
            className="text-sm font-extrabold text-slate-700 shrink-0"
          >
            {t.certificateNameLabel}
          </label>
          <input
            id="parent-child-name"
            type="text"
            value={progress.childName}
            onChange={(e) => onUpdateChildName(e.target.value)}
            placeholder={t.certificateNamePlaceholder}
            className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCloudSyncNow}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 px-4 py-2.5 text-xs font-extrabold text-sky-900 cursor-pointer min-h-[44px]"
            >
              <Cloud className="w-4 h-4" />
              <span>
                {lang === 'ar' ? 'مزامنة سحابية اختيارية' : 'Optional Cloud Sync'}
              </span>
            </button>
            {syncMessage && (
              <span className="text-xs font-bold text-slate-600">{syncMessage}</span>
            )}
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 px-4 py-2.5 text-xs font-extrabold text-rose-700 cursor-pointer min-h-[44px]"
            >
              <Trash2 className="w-4 h-4" />
              <span>
                {lang === 'ar' ? 'إعادة ضبط تقدم الطفل' : 'Reset Child Progress'}
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 text-xs font-extrabold cursor-pointer min-h-[44px]"
              >
                {lang === 'ar' ? 'تأكيد المسح' : 'Confirm Reset'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2.5 text-xs font-extrabold cursor-pointer min-h-[44px]"
              >
                {t.parentGateCancel}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Share & Save Controls */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          {lang === 'ar' ? 'التحكم في المشاركة والحفظ' : 'Sharing & Saving Controls'}
        </h2>

        <div className="space-y-3">
          <label className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4 cursor-pointer">
            <span className="text-sm font-bold text-slate-800">
              {lang === 'ar'
                ? 'السماح بحفظ الصور كملف PNG'
                : 'Allow saving artworks as PNG'}
            </span>
            <input
              type="checkbox"
              checked={settings.allowSavePng}
              onChange={(e) =>
                onUpdateSettings({ ...settings, allowSavePng: e.target.checked })
              }
              className="w-5 h-5 accent-sky-600 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4 cursor-pointer">
            <span className="text-sm font-bold text-slate-800">
              {lang === 'ar' ? 'السماح بمشاركة اللوحات' : 'Allow sharing artworks'}
            </span>
            <input
              type="checkbox"
              checked={settings.allowShare}
              onChange={(e) =>
                onUpdateSettings({ ...settings, allowShare: e.target.checked })
              }
              className="w-5 h-5 accent-sky-600 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4 cursor-pointer">
            <span className="text-sm font-bold text-slate-800">
              {lang === 'ar'
                ? 'طلب موافقة ولي الأمر قبل المشاركة'
                : 'Require parent verification before sharing'}
            </span>
            <input
              type="checkbox"
              checked={settings.requireParentGateForShare}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  requireParentGateForShare: e.target.checked,
                })
              }
              className="w-5 h-5 accent-sky-600 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4 cursor-pointer">
            <span className="text-sm font-bold text-slate-800">
              {lang === 'ar'
                ? 'تفعيل أزرار «اكتشف المزيد» الإعلانية (تظهر بعد الإنجاز وفي قسم أولياء الأمور)'
                : 'Enable "Discover More" sponsored links (after tasks & in Parent Zone)'}
            </span>
            <input
              type="checkbox"
              checked={settings.showParentPromo}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  showParentPromo: e.target.checked,
                })
              }
              className="w-5 h-5 accent-sky-600 cursor-pointer"
            />
          </label>
        </div>
      </section>

      {/* 4. Privacy Information + 5. App Info & Contact */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-lg font-extrabold text-slate-900">
              {lang === 'ar' ? 'معلومات الخصوصية' : 'Privacy Information'}
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'ar'
              ? 'نحن نحترم خصوصية طفلك بالكامل: لا يجمع التطبيق أي بيانات شخصية عن الأطفال، ولا يضم إعلانات أو روابط خارجية داخل صفحات الأطفال، وتُحفظ جميع الرسومات والتقدم محلياً على جهازك باستخدام IndexedDB.'
              : 'We strictly protect children’s privacy: this app collects zero personal data from children, contains zero ads or external links inside kids screens, and stores all artworks and progress locally on your device via IndexedDB.'}
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-3">
          <div className="flex items-center gap-2 text-sky-700">
            <Info className="w-5 h-5" />
            <h2 className="text-lg font-extrabold text-slate-900">
              {lang === 'ar' ? 'معلومات التطبيق والتواصل' : 'App Information & Contact'}
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'ar'
              ? 'تلوين الحروف والحيوانات (الإصدار 1.0) — مصمم للأطفال من ٣ إلى ٨ سنوات ويعمل دون إنترنت كتطبيق PWA أو Telegram Mini App أو Android WebView.'
              : 'Kids Coloring World (v1.0) — Built for ages 3–8, works offline as a PWA, Telegram Mini App, or Android WebView.'}
          </p>
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 pt-1">
            <Mail className="w-4 h-4 text-sky-600" />
            <span>support@kidscoloringworld.app</span>
          </div>
        </div>
      </section>

      {/* 6. Independent Adult-Only Area (Never visible in kids interface) */}
      <section className="rounded-3xl bg-slate-100 border border-slate-200 p-6 space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-extrabold text-slate-500">
            {lang === 'ar'
              ? 'مساحة خاصة بأولياء الأمور (لا تظهر في واجهة الطفل)'
              : 'Parents-Only Information Space (Hidden from Kids UI)'}
          </p>
          <h3 className="text-base font-extrabold text-slate-900">
            {lang === 'ar'
              ? 'نصيحة تربوية للآباء والأمهات'
              : 'Educational Tip for Parents'}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'ar'
              ? 'شارك طفلك نطق الحرف والكلمة بصوت مسموع أثناء التلوين، وشجعه على اختيار الألوان بحرية لتنمية المهارات الحركية الدقيقة والربط البصري بين الحرف والحيوان.'
              : 'Practice saying each letter and animal name together while your child colors to reinforce phonetic recognition and fine motor skills.'}
          </p>
        </div>

        {settings.showParentPromo && (
          <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs font-bold text-slate-500">
              {lang === 'ar'
                ? 'رابط خارجي مخصص للبالغين فقط (بإشراف ولي الأمر)'
                : 'Sponsored external link for adults only'}
            </p>
            <a
              href={HILLTOPADS_DIRECT_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-3 text-sm font-extrabold transition-colors min-h-[44px] whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'اكتشف المزيد' : 'Discover More'}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        )}
      </section>
    </div>
  );
};
