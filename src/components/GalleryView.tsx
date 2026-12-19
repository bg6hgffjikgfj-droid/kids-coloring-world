import React, { useState } from 'react';
import { Award, Download, Palette, Share2, Trash2 } from 'lucide-react';
import { CERTIFICATE_REQUIRED_ARTWORKS, UI_TEXT } from '../data/catalog';
import { AppView, Language, ParentSettings, SavedArtwork, UserProgress } from '../types/app';
import { downloadBlob, sharePngBlob, svgToPngBlob } from '../utils/exportPng';
import { ColorableIllustration } from './illustrations/ColorableIllustration';
import { ParentalGateModal } from './ParentalGateModal';
import { SponsoredDiscoverCard } from './SponsoredDiscoverCard';

interface GalleryViewProps {
  lang: Language;
  artworks: SavedArtwork[];
  progress: UserProgress;
  settings: ParentSettings;
  onEditArtwork: (artwork: SavedArtwork) => void;
  onDeleteArtwork: (id: string) => void;
  onNavigate: (view: AppView) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  lang,
  artworks,
  progress,
  settings,
  onEditArtwork,
  onDeleteArtwork,
  onNavigate,
}) => {
  const t = UI_TEXT[lang];
  const certificateUnlocked = progress.completedIds.length >= CERTIFICATE_REQUIRED_ARTWORKS;
  const [pendingShare, setPendingShare] = useState<{ art: SavedArtwork; index: number } | null>(
    null
  );

  const exportArtworkBlob = async (art: SavedArtwork) => {
    const svgEl = document.getElementById(`gallery-svg-${art.id}`)?.querySelector('svg');
    if (!svgEl) return null;
    const width = art.letter ? 1150 : 900;
    const height = art.letter ? 800 : 900;
    return svgToPngBlob(svgEl, width, height);
  };

  const handleDownloadArtwork = async (art: SavedArtwork, index: number) => {
    const blob = await exportArtworkBlob(art);
    if (blob) {
      downloadBlob(blob, `artwork-${index + 1}.png`);
    }
  };

  const handleConfirmShare = async () => {
    if (!pendingShare) return;
    const { art, index } = pendingShare;
    setPendingShare(null);
    const blob = await exportArtworkBlob(art);
    if (blob) {
      await sharePngBlob(
        blob,
        `artwork-${index + 1}.png`,
        lang === 'ar' ? art.titleAr : art.titleEn
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {t.galleryTitle}
        </h1>

        {certificateUnlocked && (
          <button
            type="button"
            onClick={() => onNavigate('certificate')}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 text-sm font-extrabold transition-colors cursor-pointer min-h-[48px] self-start sm:self-auto"
          >
            <Award className="w-5 h-5" />
            <span>{t.certificateBtn}</span>
          </button>
        )}
      </div>

      {artworks.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center space-y-5">
          <p className="text-lg font-bold text-slate-600">{t.galleryEmpty}</p>
          <button
            type="button"
            onClick={() => onNavigate('animals')}
            className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white px-6 py-3.5 text-base font-extrabold cursor-pointer min-h-[50px]"
          >
            <Palette className="w-5 h-5" />
            <span>{t.galleryEmptyCta}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {artworks.map((art, idx) => (
            <article
              key={art.id}
              className="rounded-3xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4"
            >
              <div
                id={`gallery-svg-${art.id}`}
                className="w-full aspect-square rounded-2xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center"
              >
                <ColorableIllustration
                  illustration={art.illustration}
                  letter={art.letter}
                  regionColors={art.regionColors}
                  strokes={art.strokes}
                />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {art.letter ? `${art.letter} · ` : ''}
                  {lang === 'ar' ? art.titleAr : art.titleEn}
                </h2>
                <p className="text-xs font-semibold text-slate-500 mt-0.5 tabular-nums">
                  {new Date(art.savedAt).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEditArtwork(art)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white py-2.5 px-3 text-xs font-extrabold cursor-pointer min-h-[44px]"
                >
                  <Palette className="w-4 h-4 shrink-0" />
                  <span>{t.editArtwork}</span>
                </button>

                {settings.allowSavePng && (
                  <button
                    type="button"
                    aria-label={t.downloadPng}
                    onClick={() => handleDownloadArtwork(art, idx)}
                    className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                )}

                {settings.allowShare && (
                  <button
                    type="button"
                    aria-label={t.shareArtwork}
                    onClick={async () => {
                      if (settings.requireParentGateForShare) {
                        setPendingShare({ art, index: idx });
                      } else {
                        const blob = await exportArtworkBlob(art);
                        if (blob) {
                          await sharePngBlob(
                            blob,
                            `artwork-${idx + 1}.png`,
                            lang === 'ar' ? art.titleAr : art.titleEn
                          );
                        }
                      }
                    }}
                    className="w-11 h-11 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  aria-label={t.deleteArtwork}
                  onClick={() => onDeleteArtwork(art.id)}
                  className="w-11 h-11 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 flex items-center justify-center cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {artworks.length > 0 && (
        <SponsoredDiscoverCard
          lang={lang}
          enabled={settings.showParentPromo}
          variant="banner"
          messageAr="معرضك مليء بالإبداع! اكتشف المزيد بإشراف ولي الأمر."
          messageEn="Your gallery is full of creativity! Discover more with a parent."
        />
      )}

      {pendingShare && (
        <ParentalGateModal
          lang={lang}
          onConfirm={handleConfirmShare}
          onCancel={() => setPendingShare(null)}
        />
      )}
    </div>
  );
};
