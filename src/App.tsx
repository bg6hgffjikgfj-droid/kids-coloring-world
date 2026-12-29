import { useEffect, useState } from 'react';
import { AnimalsView } from './components/AnimalsView';
import { CertificateView } from './components/CertificateView';
import { ColoringStudio } from './components/ColoringStudio';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LettersView } from './components/LettersView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ParentalGateModal } from './components/ParentalGateModal';
import { ParentZoneView } from './components/ParentZoneView';
import { CERTIFICATE_REQUIRED_ARTWORKS, getTodayKey } from './data/catalog';
import {
  AppView,
  BrushStroke,
  ColoringTarget,
  Language,
  ParentSettings,
  SavedArtwork,
  UserProgress,
} from './types/app';
import { setAudioMuted } from './utils/audio';
import {
  DEFAULT_PROGRESS,
  hydrateFromIndexedDB,
  loadArtworks,
  loadProgress,
  loadSettings,
  removeArtwork,
  resetAllChildData,
  saveArtworks,
  saveProgress,
  saveSettings,
} from './utils/storage';
import {
  bindTelegramBackButton,
  initializeTelegramSession,
  pushProgressToCloud,
  TelegramSessionState,
} from './utils/telegram';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [view, setView] = useState<AppView>('home');
  const [previousView, setPreviousView] = useState<AppView>('home');
  const [lettersTab, setLettersTab] = useState<'ar' | 'en'>('ar');
  const [activeTarget, setActiveTarget] = useState<ColoringTarget | null>(null);
  const [editingArtwork, setEditingArtwork] = useState<SavedArtwork | null>(null);
  const [artworks, setArtworks] = useState<SavedArtwork[]>(() => loadArtworks());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [settings, setSettings] = useState<ParentSettings>(() => loadSettings());
  const [isMuted, setIsMuted] = useState(false);
  const [skippedDailyKey, setSkippedDailyKey] = useState<string | null>(null);
  const [showParentZoneGate, setShowParentZoneGate] = useState(false);
  const [telegramSession, setTelegramSession] = useState<TelegramSessionState>({
    isTelegram: false,
    verified: false,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Hydrate artworks, progress, and settings from Dexie IndexedDB
  useEffect(() => {
    void hydrateFromIndexedDB().then(({ artworks: dbArts, progress: dbProg, settings: dbSet }) => {
      if (dbArts) setArtworks(dbArts);
      if (dbProg) setProgress(dbProg);
      if (dbSet) setSettings(dbSet);
    });
  }, []);

  // Initialize Telegram Mini App SDK & verify initData via backend
  useEffect(() => {
    void initializeTelegramSession().then((session) => {
      setTelegramSession(session);
      if (session.verified && session.firstName) {
        setProgress((prev) => {
          if (prev.childName) return prev;
          const updated = { ...prev, childName: session.firstName! };
          saveProgress(updated);
          return updated;
        });
      }
    });
  }, []);

  // Bind Telegram native BackButton when not on Home view
  useEffect(() => {
    return bindTelegramBackButton(view !== 'home', () => {
      if (view === 'coloring') {
        setView(previousView);
      } else {
        setView('home');
      }
    });
  }, [view, previousView]);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      setAudioMuted(next);
      return next;
    });
  };

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'arabic-letters') setLettersTab('ar');
    if (nextView === 'english-letters') setLettersTab('en');
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartColoring = (target: ColoringTarget) => {
    setPreviousView(view);
    setActiveTarget(target);
    const existing = artworks.find((a) => a.targetId === target.id) ?? null;
    setEditingArtwork(existing);
    setView('coloring');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditGalleryArtwork = (art: SavedArtwork) => {
    setPreviousView('gallery');
    setActiveTarget({
      id: art.targetId,
      kind: art.kind,
      titleAr: art.titleAr,
      titleEn: art.titleEn,
      letter: art.letter,
      illustration: art.illustration,
    });
    setEditingArtwork(art);
    setView('coloring');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveArtwork = (
    target: ColoringTarget,
    regionColors: Record<string, string>,
    strokes: BrushStroke[]
  ): number => {
    const nowIso = new Date().toISOString();
    const existingIdx = artworks.findIndex((a) => a.targetId === target.id);
    const savedItem: SavedArtwork = {
      id: existingIdx >= 0 ? artworks[existingIdx].id : `art-${Date.now()}`,
      targetId: target.id,
      kind: target.kind,
      titleAr: target.titleAr,
      titleEn: target.titleEn,
      letter: target.letter,
      illustration: target.illustration,
      regionColors,
      strokes,
      savedAt: nowIso,
    };

    const nextArtworks =
      existingIdx >= 0
        ? artworks.map((a, idx) => (idx === existingIdx ? savedItem : a))
        : [savedItem, ...artworks];
    setArtworks(nextArtworks);
    saveArtworks(nextArtworks, savedItem);
    setEditingArtwork(savedItem);

    const todayKey = getTodayKey();
    const isNewCompletion = !progress.completedIds.includes(target.id);
    const isNewDaily =
      Boolean(target.isDailyChallenge) &&
      !progress.dailyChallengesCompleted.includes(todayKey);

    let earnedStars = isNewCompletion ? 1 : 0;
    if (isNewDaily) {
      earnedStars += 2;
    }

    const nextCompletedIds = isNewCompletion
      ? [...progress.completedIds, target.id]
      : progress.completedIds;

    const earnedCertificateNow =
      !progress.certificateEarnedAt &&
      nextCompletedIds.length >= CERTIFICATE_REQUIRED_ARTWORKS;

    const nextProgress: UserProgress = {
      ...progress,
      stars: progress.stars + earnedStars,
      completedIds: nextCompletedIds,
      dailyChallengesCompleted: isNewDaily
        ? [...progress.dailyChallengesCompleted, todayKey]
        : progress.dailyChallengesCompleted,
      certificateEarnedAt: earnedCertificateNow
        ? nowIso
        : progress.certificateEarnedAt,
    };
    setProgress(nextProgress);
    saveProgress(nextProgress);

    if (settings.cloudSyncEnabled && telegramSession.verified) {
      void pushProgressToCloud(nextProgress);
    }

    return earnedStars;
  };

  const handleDeleteArtwork = (id: string) => {
    const nextArtworks = artworks.filter((a) => a.id !== id);
    setArtworks(nextArtworks);
    removeArtwork(id, nextArtworks);
  };

  const handleChangeChildName = (name: string) => {
    const next = { ...progress, childName: name };
    setProgress(next);
    saveProgress(next);
  };

  const handleUpdateSettings = (next: ParentSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const handleResetProgress = async () => {
    await resetAllChildData();
    setArtworks([]);
    setProgress(DEFAULT_PROGRESS);
  };

  const handleUnlockBonusAnimal = (bonusId: string) => {
    setProgress((prev) => {
      const existing = prev.unlockedBonusIds ?? [];
      if (existing.includes(bonusId)) return prev;
      const next: UserProgress = {
        ...prev,
        unlockedBonusIds: [...existing, bonusId],
      };
      saveProgress(next);
      return next;
    });
  };

  const todayKey = getTodayKey();

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-20 md:pb-8 ${
        lang === 'ar' ? 'font-ar' : 'font-en'
      }`}
    >
      <Header
        lang={lang}
        currentView={view}
        onNavigate={handleNavigate}
        onToggleLanguage={handleToggleLanguage}
      />

      <main>
        {view === 'home' && (
          <HomeView
            lang={lang}
            progress={progress}
            isMuted={isMuted}
            isDailySkipped={skippedDailyKey === todayKey}
            showParentPromo={settings.showParentPromo}
            onToggleMute={handleToggleMute}
            onSkipDaily={() => setSkippedDailyKey(todayKey)}
            onNavigate={handleNavigate}
            onStartColoring={handleStartColoring}
            onUnlockBonusAnimal={handleUnlockBonusAnimal}
            onOpenParentZone={() => setShowParentZoneGate(true)}
          />
        )}

        {(view === 'arabic-letters' || view === 'english-letters') && (
          <LettersView
            lang={lang}
            initialTab={lettersTab}
            completedIds={progress.completedIds}
            onTabChange={(tab) => {
              setLettersTab(tab);
              setView(tab === 'ar' ? 'arabic-letters' : 'english-letters');
            }}
            onStartColoring={handleStartColoring}
          />
        )}

        {view === 'animals' && (
          <AnimalsView
            lang={lang}
            completedIds={progress.completedIds}
            onStartColoring={handleStartColoring}
          />
        )}

        {view === 'coloring' && activeTarget && (
          <ColoringStudio
            key={`${activeTarget.id}-${editingArtwork?.id ?? 'new'}`}
            lang={lang}
            target={activeTarget}
            existingArtwork={editingArtwork}
            settings={settings}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onBack={() => setView(previousView)}
            onSaveArtwork={handleSaveArtwork}
            onOpenGallery={() => setView('gallery')}
          />
        )}

        {view === 'gallery' && (
          <GalleryView
            lang={lang}
            artworks={artworks}
            progress={progress}
            settings={settings}
            onEditArtwork={handleEditGalleryArtwork}
            onDeleteArtwork={handleDeleteArtwork}
            onNavigate={handleNavigate}
          />
        )}

        {view === 'certificate' && (
          <CertificateView
            lang={lang}
            progress={progress}
            showParentPromo={settings.showParentPromo}
            onChangeName={handleChangeChildName}
            onBack={() => setView('home')}
          />
        )}

        {view === 'parent-zone' && (
          <ParentZoneView
            lang={lang}
            isMuted={isMuted}
            progress={progress}
            settings={settings}
            telegramSession={telegramSession}
            onToggleLanguage={handleToggleLanguage}
            onToggleMute={handleToggleMute}
            onUpdateSettings={handleUpdateSettings}
            onUpdateChildName={handleChangeChildName}
            onApplySyncedProgress={(synced) => {
              setProgress(synced);
              saveProgress(synced);
            }}
            onResetProgress={handleResetProgress}
            onBack={() => setView('home')}
          />
        )}
      </main>

      <MobileBottomNav
        lang={lang}
        currentView={view}
        onNavigate={handleNavigate}
      />

      <OfflineIndicator lang={lang} />

      {showParentZoneGate && (
        <ParentalGateModal
          lang={lang}
          mode="adult"
          onConfirm={() => {
            setShowParentZoneGate(false);
            setView('parent-zone');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onCancel={() => setShowParentZoneGate(false)}
        />
      )}
    </div>
  );
}
