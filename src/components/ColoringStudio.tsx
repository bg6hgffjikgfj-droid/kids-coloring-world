import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Brush,
  Check,
  Download,
  Eraser,
  PaintBucket,
  Redo2,
  Share2,
  Sparkles,
  Star,
  Trash2,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { COLOR_PALETTE, MAGIC_HARMONIOUS_PALETTE, UI_TEXT } from '../data/catalog';
import { BrushStroke, ColoringTarget, Language, ParentSettings, SavedArtwork } from '../types/app';
import {
  playAnimalSound,
  playApplauseSound,
  playBrushSound,
  playMagicSound,
  playPopSound,
  speakBilingual,
} from '../utils/audio';
import { downloadBlob, sharePngBlob, svgToPngBlob } from '../utils/exportPng';
import { clearDraft, loadDraft, saveDraft } from '../utils/storage';
import { ConfettiBurst } from './ConfettiBurst';
import { ColorableIllustration } from './illustrations/ColorableIllustration';
import { ParentalGateModal } from './ParentalGateModal';
import { SponsoredDiscoverCard } from './SponsoredDiscoverCard';

interface ColoringStudioProps {
  lang: Language;
  target: ColoringTarget;
  existingArtwork?: SavedArtwork | null;
  settings: ParentSettings;
  isMuted: boolean;
  onToggleMute: () => void;
  onBack: () => void;
  onSaveArtwork: (
    target: ColoringTarget,
    regionColors: Record<string, string>,
    strokes: BrushStroke[]
  ) => number;
  onOpenGallery: () => void;
}

type ToolMode = 'fill' | 'brush-large' | 'brush-small' | 'eraser';

interface HistorySnapshot {
  regionColors: Record<string, string>;
  strokes: BrushStroke[];
}

export const ColoringStudio: React.FC<ColoringStudioProps> = ({
  lang,
  target,
  existingArtwork,
  settings,
  isMuted,
  onToggleMute,
  onBack,
  onSaveArtwork,
  onOpenGallery,
}) => {
  const t = UI_TEXT[lang];
  const initialDraft = useRef(loadDraft(target.id));

  const [selectedColor, setSelectedColor] = useState<string>(COLOR_PALETTE[0].hex);
  const [tool, setTool] = useState<ToolMode>('fill');
  const [regionColors, setRegionColors] = useState<Record<string, string>>(
    () => initialDraft.current?.regionColors ?? existingArtwork?.regionColors ?? {}
  );
  const [strokes, setStrokes] = useState<BrushStroke[]>(
    () => initialDraft.current?.strokes ?? existingArtwork?.strokes ?? []
  );
  const [undoStack, setUndoStack] = useState<HistorySnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<HistorySnapshot[]>([]);
  const [celebrationStars, setCelebrationStars] = useState<number | null>(null);
  const [magicBurst, setMagicBurst] = useState(false);
  const [showParentGate, setShowParentGate] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const activeStrokeIdRef = useRef<string | null>(null);

  const viewWidth = target.letter ? 460 : 320;
  const viewHeight = 320;

  // Auto-save draft whenever regionColors or strokes change so navigating away keeps progress
  useEffect(() => {
    saveDraft(target.id, {
      regionColors,
      strokes,
      updatedAt: new Date().toISOString(),
    });
  }, [target.id, regionColors, strokes]);

  const commitChange = (nextRegions: Record<string, string>, nextStrokes: BrushStroke[]) => {
    setUndoStack((prev) => [...prev.slice(-29), { regionColors, strokes }]);
    setRedoStack([]);
    setRegionColors(nextRegions);
    setStrokes(nextStrokes);
  };

  const handleRegionTap = (regionId: string) => {
    if (tool !== 'fill') return;
    playPopSound();
    const next = {
      ...regionColors,
      [regionId]: selectedColor,
    };
    commitChange(next, strokes);
  };

  const getSvgCoords = (clientX: number, clientY: number): { x: number; y: number } | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const transformed = pt.matrixTransform(ctm.inverse());
    return {
      x: Math.max(6, Math.min(viewWidth - 6, transformed.x)),
      y: Math.max(6, Math.min(viewHeight - 6, transformed.y)),
    };
  };

  const getStrokeWidth = (mode: ToolMode) => {
    if (mode === 'brush-large') return 20;
    if (mode === 'brush-small') return 8;
    return 18; // eraser
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (tool === 'fill') return;
    // Multi-touch safety: lock onto the primary active drawing pointer
    if (activePointerIdRef.current !== null && activePointerIdRef.current !== e.pointerId) {
      return;
    }

    const coords = getSvgCoords(e.clientX, e.clientY);
    if (!coords) return;

    activePointerIdRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }

    const strokeId = `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    activeStrokeIdRef.current = strokeId;

    setUndoStack((prev) => [...prev.slice(-29), { regionColors, strokes }]);
    setRedoStack([]);

    const strokeColor = tool === 'eraser' ? '#FFFFFF' : selectedColor;
    const newStroke: BrushStroke = {
      id: strokeId,
      color: strokeColor,
      size: getStrokeWidth(tool),
      points: [coords],
    };
    setStrokes((prev) => [...prev, newStroke]);
    playBrushSound();
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (
      !activeStrokeIdRef.current ||
      activePointerIdRef.current !== e.pointerId ||
      tool === 'fill'
    ) {
      return;
    }
    const coords = getSvgCoords(e.clientX, e.clientY);
    if (!coords) return;

    const currentId = activeStrokeIdRef.current;
    setStrokes((prev) =>
      prev.map((s) => (s.id === currentId ? { ...s, points: [...s.points, coords] } : s))
    );
    playBrushSound();
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (activePointerIdRef.current === e.pointerId) {
      activePointerIdRef.current = null;
      activeStrokeIdRef.current = null;
    }
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const prevSnapshot = undoStack[undoStack.length - 1];
    setRedoStack((prev) => [...prev, { regionColors, strokes }]);
    setUndoStack((prev) => prev.slice(0, -1));
    setRegionColors(prevSnapshot.regionColors);
    setStrokes(prevSnapshot.strokes);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const nextSnapshot = redoStack[redoStack.length - 1];
    setUndoStack((prev) => [...prev, { regionColors, strokes }]);
    setRedoStack((prev) => prev.slice(0, -1));
    setRegionColors(nextSnapshot.regionColors);
    setStrokes(nextSnapshot.strokes);
  };

  const handleClear = () => {
    if (Object.keys(regionColors).length === 0 && strokes.length === 0) return;
    commitChange({}, []);
  };

  const handleMagicColor = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const regionNodes = svg.querySelectorAll('[data-region]');
    const nextRegions: Record<string, string> = {};
    const offset = Math.floor(Math.random() * MAGIC_HARMONIOUS_PALETTE.length);

    let idx = 0;
    regionNodes.forEach((node) => {
      const id = node.getAttribute('data-region');
      if (id && !nextRegions[id]) {
        nextRegions[id] =
          MAGIC_HARMONIOUS_PALETTE[(idx + offset) % MAGIC_HARMONIOUS_PALETTE.length];
        idx += 1;
      }
    });
    if (target.letter) {
      nextRegions['letter'] =
        MAGIC_HARMONIOUS_PALETTE[(idx + offset + 2) % MAGIC_HARMONIOUS_PALETTE.length];
    }

    commitChange(nextRegions, strokes);
    playMagicSound();
    setMagicBurst(true);
    setTimeout(() => setMagicBurst(false), 1000);
  };

  const handleSave = () => {
    const earned = onSaveArtwork(target, regionColors, strokes);
    clearDraft(target.id);
    playApplauseSound();
    setCelebrationStars(earned);
  };

  const handleDownloadPng = async () => {
    const svg = svgRef.current;
    if (!svg) return;
    const w = target.letter ? 1150 : 900;
    const h = target.letter ? 800 : 900;
    const blob = await svgToPngBlob(svg, w, h);
    if (blob) {
      downloadBlob(blob, `${target.id}-coloring.png`);
    }
  };

  const handleParentShareConfirm = async () => {
    setShowParentGate(false);
    const svg = svgRef.current;
    if (!svg) return;
    const w = target.letter ? 1150 : 900;
    const h = target.letter ? 800 : 900;
    const blob = await svgToPngBlob(svg, w, h);
    if (blob) {
      await sharePngBlob(
        blob,
        `${target.id}-coloring.png`,
        lang === 'ar' ? target.titleAr : target.titleEn
      );
    }
  };

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4">
      <ConfettiBurst active={magicBurst || celebrationStars !== null} />

      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-3 sm:p-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 px-3.5 py-2.5 text-sm font-extrabold text-slate-800 cursor-pointer min-h-[44px]"
          >
            <BackIcon className="w-4 h-4" />
            <span>{t.back}</span>
          </button>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {target.letter ? `${target.letter} · ` : ''}
              {lang === 'ar' ? target.titleAr : target.titleEn}
            </h1>
            {target.isDailyChallenge && (
              <p className="text-xs font-extrabold text-amber-700">{t.dailyBadge}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleMagicColor}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white px-4 py-2.5 text-xs sm:text-sm font-extrabold cursor-pointer min-h-[44px]"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t.magicColor}</span>
          </button>

          {target.soundKey && (
            <button
              type="button"
              onClick={() => playAnimalSound(target.soundKey!)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 px-3.5 py-2.5 text-xs font-extrabold cursor-pointer min-h-[44px]"
            >
              <AudioLines className="w-4 h-4" />
              <span>{t.animalSoundBtn}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => speakBilingual(target.titleAr, target.titleEn, lang)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 px-3.5 py-2.5 text-xs font-extrabold cursor-pointer min-h-[44px]"
          >
            <Volume2 className="w-4 h-4" />
            <span>{t.listenPronunciation}</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? t.soundOff : t.soundOn}
            className="w-11 h-11 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-rose-600" />
            ) : (
              <Volume2 className="w-4 h-4 text-sky-600" />
            )}
          </button>
        </div>
      </div>

      {/* Main Coloring Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Coloring Canvas */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-3 sm:p-5 flex items-center justify-center shadow-xs">
          <div
            className={`w-full ${
              target.letter ? 'max-w-2xl aspect-[46/32]' : 'max-w-lg aspect-square'
            } rounded-2xl border-2 border-slate-300 bg-white overflow-hidden select-none`}
            style={{ touchAction: tool === 'fill' ? 'manipulation' : 'none' }}
          >
            <ColorableIllustration
              svgRef={svgRef}
              illustration={target.illustration}
              letter={target.letter}
              regionColors={regionColors}
              strokes={strokes}
              onRegionClick={handleRegionTap}
              interactive={tool === 'fill'}
              className="w-full h-full"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            />
          </div>
        </div>

        {/* Palette & Drawing Tools */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 space-y-4">
          {/* 4 Drawing Tools: Fill, Large Brush, Small Brush, Eraser */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTool('fill')}
              className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-2 text-xs font-extrabold border-2 transition-all cursor-pointer min-h-[50px] ${
                tool === 'fill'
                  ? 'border-sky-600 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <PaintBucket className="w-4 h-4 shrink-0" />
              <span>{t.toolFill}</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('brush-large')}
              className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-2 text-xs font-extrabold border-2 transition-all cursor-pointer min-h-[50px] ${
                tool === 'brush-large'
                  ? 'border-sky-600 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Brush className="w-5 h-5 shrink-0" />
              <span>{t.toolBrushLarge}</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('brush-small')}
              className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-2 text-xs font-extrabold border-2 transition-all cursor-pointer min-h-[50px] ${
                tool === 'brush-small'
                  ? 'border-sky-600 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Brush className="w-3.5 h-3.5 shrink-0" />
              <span>{t.toolBrushSmall}</span>
            </button>

            <button
              type="button"
              onClick={() => setTool('eraser')}
              className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-2 text-xs font-extrabold border-2 transition-all cursor-pointer min-h-[50px] ${
                tool === 'eraser'
                  ? 'border-sky-600 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Eraser className="w-4 h-4 shrink-0" />
              <span>{t.toolEraser}</span>
            </button>
          </div>

          {/* 12-Color Kids Palette */}
          <div className="grid grid-cols-6 lg:grid-cols-4 gap-2.5">
            {COLOR_PALETTE.map((c) => {
              const active = selectedColor === c.hex && tool !== 'eraser';
              const lightColor =
                c.hex === '#FFFFFF' || c.hex === '#FACC15' || c.hex === '#38BDF8';
              return (
                <button
                  key={c.id}
                  type="button"
                  title={lang === 'ar' ? c.nameAr : c.nameEn}
                  aria-label={lang === 'ar' ? c.nameAr : c.nameEn}
                  onClick={() => {
                    setSelectedColor(c.hex);
                    if (tool === 'eraser') setTool('fill');
                  }}
                  className={`w-full aspect-square min-h-[44px] rounded-2xl border-2 transition-transform cursor-pointer flex items-center justify-center ${
                    active
                      ? 'border-slate-900 scale-105 ring-2 ring-sky-400 ring-offset-2'
                      : 'border-slate-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {active && (
                    <Check
                      className={`w-5 h-5 ${lightColor ? 'text-slate-900' : 'text-white'}`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Undo, Redo & Clear */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={undoStack.length === 0}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 py-3 px-2 text-xs font-extrabold text-slate-700 cursor-pointer min-h-[48px]"
            >
              <Undo2 className="w-4 h-4 shrink-0" />
              <span>{t.undo}</span>
            </button>

            <button
              type="button"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 py-3 px-2 text-xs font-extrabold text-slate-700 cursor-pointer min-h-[48px]"
            >
              <Redo2 className="w-4 h-4 shrink-0" />
              <span>{t.redo}</span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 py-3 px-2 text-xs font-extrabold text-rose-700 cursor-pointer min-h-[48px]"
            >
              <Trash2 className="w-4 h-4 shrink-0" />
              <span>{t.clear}</span>
            </button>
          </div>

          {/* Save, Download PNG & Parent-Gated Share */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleSave}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white py-3.5 px-5 text-base font-extrabold shadow-sm transition-all cursor-pointer min-h-[52px]"
            >
              <Star className="w-5 h-5 fill-amber-300 text-amber-300" />
              <span>{t.saveFinish}</span>
            </button>

            {(settings.allowSavePng || settings.allowShare) && (
              <div
                className={`grid gap-2 ${
                  settings.allowSavePng && settings.allowShare ? 'grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {settings.allowSavePng && (
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white py-3 px-3 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer min-h-[46px]"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>{t.downloadPng}</span>
                  </button>
                )}

                {settings.allowShare && (
                  <button
                    type="button"
                    onClick={() => {
                      if (settings.requireParentGateForShare) {
                        setShowParentGate(true);
                      } else {
                        void handleParentShareConfirm();
                      }
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white py-3 px-3 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer min-h-[46px]"
                  >
                    <Share2 className="w-4 h-4 shrink-0" />
                    <span>{t.shareArtwork}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Gentle Celebration Modal */}
      {celebrationStars !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl border border-slate-200 space-y-5">
            <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto">
              <Star className="w-11 h-11 fill-amber-400" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.greatJob}
            </h2>
            <p className="text-base font-bold text-slate-600">
              {celebrationStars > 0
                ? t.earnedStarsMsg.replace('{stars}', String(celebrationStars))
                : lang === 'ar'
                ? 'تم حفظ لوحتك الجميلة في معرضي!'
                : 'Your lovely artwork has been saved to My Gallery!'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCelebrationStars(null)}
                className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 py-3 px-4 text-sm font-extrabold text-slate-800 cursor-pointer min-h-[48px]"
              >
                {t.keepColoring}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCelebrationStars(null);
                  onOpenGallery();
                }}
                className="rounded-xl bg-violet-600 hover:bg-violet-700 py-3 px-4 text-sm font-extrabold text-white cursor-pointer min-h-[48px]"
              >
                {t.goGallery}
              </button>
            </div>
            <SponsoredDiscoverCard
              lang={lang}
              enabled={settings.showParentPromo}
              variant="compact"
            />
          </div>
        </div>
      )}

      {/* Parental Gate for Sharing */}
      {showParentGate && (
        <ParentalGateModal
          lang={lang}
          onConfirm={handleParentShareConfirm}
          onCancel={() => setShowParentGate(false)}
        />
      )}
    </div>
  );
};
