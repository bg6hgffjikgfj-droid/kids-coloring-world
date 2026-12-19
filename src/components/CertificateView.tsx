import React from 'react';
import { ArrowLeft, ArrowRight, Award, Download, Printer, Star } from 'lucide-react';
import { UI_TEXT } from '../data/catalog';
import { Language, UserProgress } from '../types/app';
import { downloadBlob } from '../utils/exportPng';
import { SponsoredDiscoverCard } from './SponsoredDiscoverCard';

interface CertificateViewProps {
  lang: Language;
  progress: UserProgress;
  showParentPromo: boolean;
  onChangeName: (name: string) => void;
  onBack: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  lang,
  progress,
  showParentPromo,
  onChangeName,
  onBack,
}) => {
  const t = UI_TEXT[lang];
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const displayName =
    progress.childName.trim() || (lang === 'ar' ? 'الفنان الصغير' : 'Little Artist');
  const earnedDate = progress.certificateEarnedAt
    ? new Date(progress.certificateEarnedAt).toLocaleDateString(
        lang === 'ar' ? 'ar-EG' : 'en-US'
      )
    : new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US');

  const handleSaveCertificatePng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background & Double Gold Frame
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, 1400, 980);

    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 22;
    ctx.strokeRect(36, 36, 1328, 908);

    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 4;
    ctx.strokeRect(64, 64, 1272, 852);

    ctx.textAlign = 'center';
    ctx.direction = lang === 'ar' ? 'rtl' : 'ltr';

    // Brand
    ctx.fillStyle = '#0369A1';
    ctx.font = 'bold 30px Cairo, Fredoka, sans-serif';
    ctx.fillText(t.brand, 700, 150);

    // Title
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 60px Cairo, Fredoka, sans-serif';
    ctx.fillText(t.certificateTitle, 700, 260);

    // Subtitle
    ctx.fillStyle = '#475569';
    ctx.font = '600 30px Cairo, Fredoka, sans-serif';
    ctx.fillText(t.certificateSubtitle, 700, 355);

    // Name Highlight
    ctx.fillStyle = '#0284C7';
    ctx.font = 'bold 64px Cairo, Fredoka, sans-serif';
    ctx.fillText(displayName, 700, 480);

    ctx.strokeStyle = '#FCD34D';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(380, 520);
    ctx.lineTo(1020, 520);
    ctx.stroke();

    // Description
    ctx.fillStyle = '#334155';
    ctx.font = '600 28px Cairo, Fredoka, sans-serif';
    ctx.fillText(t.certificateDesc, 700, 620);

    // Stats & Date
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 26px Cairo, Fredoka, sans-serif';
    const footerText = `${progress.stars} ★   ·   ${progress.completedIds.length} ${t.completedCount}   ·   ${t.certificateEarnedDate}: ${earnedDate}`;
    ctx.fillText(footerText, 700, 790);

    canvas.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, 'little-artist-certificate.png');
      }
    }, 'image/png');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 px-4 py-2.5 text-sm font-extrabold text-slate-800 cursor-pointer min-h-[44px]"
        >
          <BackIcon className="w-4 h-4" />
          <span>{t.back}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSaveCertificatePng}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            <span>{t.certificateSavePng}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer min-h-[44px]"
          >
            <Printer className="w-4 h-4" />
            <span>{t.certificatePrint}</span>
          </button>
        </div>
      </div>

      {/* Optional Child Name Input (entered by parent) */}
      <div className="no-print rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3">
        <label
          htmlFor="artist-name-input"
          className="text-sm font-extrabold text-slate-700 shrink-0"
        >
          {t.certificateNameLabel}
        </label>
        <input
          id="artist-name-input"
          type="text"
          value={progress.childName}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder={t.certificateNamePlaceholder}
          className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      {/* Colorful Certificate Card */}
      <section className="rounded-3xl bg-[#FFFDF7] border-8 border-amber-400 p-8 sm:p-12 shadow-lg text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto border-2 border-amber-300">
          <Award className="w-11 h-11" />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-extrabold text-sky-700">{t.brand}</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            {t.certificateTitle}
          </h1>
        </div>

        <p className="text-base sm:text-lg font-semibold text-slate-600">
          {t.certificateSubtitle}
        </p>

        <div className="py-4 border-y-2 border-amber-200 max-w-lg mx-auto">
          <p className="text-3xl sm:text-4xl font-extrabold text-sky-700">
            {displayName}
          </p>
        </div>

        <p className="text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
          {t.certificateDesc}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 pt-4 text-sm font-extrabold text-slate-700">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
            <span className="tabular-nums">
              {progress.stars} {t.starsEarned}
            </span>
          </div>
          <div className="tabular-nums">
            {progress.completedIds.length} {t.completedCount}
          </div>
          <div className="tabular-nums">
            {t.certificateEarnedDate}: {earnedDate}
          </div>
        </div>
      </section>

      <SponsoredDiscoverCard
        lang={lang}
        enabled={showParentPromo}
        variant="banner"
        className="no-print"
        messageAr="مبروك إتمام ١٠ لوحات! اكتشف المزيد بإشراف ولي الأمر."
        messageEn="Congrats on completing 10 artworks! Discover more with a parent."
      />
    </div>
  );
};
