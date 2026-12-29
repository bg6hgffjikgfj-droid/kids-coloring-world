import {
  ColoringDraft,
  ParentSettings,
  SavedArtwork,
  UserProgress,
} from '../types/app';
import {
  dbClearAllProgressAndArtworks,
  dbDeleteArtwork,
  dbDeleteDraft,
  dbGetAllArtworks,
  dbGetAllDrafts,
  dbGetProgress,
  dbGetSettings,
  dbPutArtwork,
  dbPutDraft,
  dbPutProgress,
  dbPutSettings,
} from './db';

const ARTWORKS_KEY = 'kcw_saved_artworks_v1';
const PROGRESS_KEY = 'kcw_user_progress_v1';
const DRAFTS_KEY = 'kcw_coloring_drafts_v1';
const SETTINGS_KEY = 'kcw_parent_settings_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  stars: 0,
  completedIds: [],
  dailyChallengesCompleted: [],
  childName: '',
  certificateEarnedAt: null,
  unlockedBonusIds: [],
};

export const DEFAULT_SETTINGS: ParentSettings = {
  allowShare: true,
  allowSavePng: true,
  requireParentGateForShare: true,
  cloudSyncEnabled: false,
  lastSyncedAt: null,
  showParentPromo: true,
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      dailyChallengesCompleted: Array.isArray(parsed.dailyChallengesCompleted)
        ? parsed.dailyChallengesCompleted
        : [],
      childName: typeof parsed.childName === 'string' ? parsed.childName : '',
      certificateEarnedAt:
        typeof parsed.certificateEarnedAt === 'string' ? parsed.certificateEarnedAt : null,
      unlockedBonusIds: Array.isArray(parsed.unlockedBonusIds)
        ? parsed.unlockedBonusIds.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
  void dbPutProgress(progress);
}

export function loadSettings(): ParentSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ParentSettings>;
    return {
      allowShare: typeof parsed.allowShare === 'boolean' ? parsed.allowShare : true,
      allowSavePng: typeof parsed.allowSavePng === 'boolean' ? parsed.allowSavePng : true,
      requireParentGateForShare:
        typeof parsed.requireParentGateForShare === 'boolean'
          ? parsed.requireParentGateForShare
          : true,
      cloudSyncEnabled:
        typeof parsed.cloudSyncEnabled === 'boolean' ? parsed.cloudSyncEnabled : false,
      lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null,
      showParentPromo:
        typeof parsed.showParentPromo === 'boolean' ? parsed.showParentPromo : true,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: ParentSettings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore
  }
  void dbPutSettings(settings);
}

export function loadArtworks(): SavedArtwork[] {
  try {
    const raw = localStorage.getItem(ARTWORKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveArtworks(artworks: SavedArtwork[], updatedItem?: SavedArtwork) {
  try {
    localStorage.setItem(ARTWORKS_KEY, JSON.stringify(artworks));
  } catch {
    // Ignore storage quota errors
  }
  if (updatedItem) {
    void dbPutArtwork(updatedItem);
  }
}

export function removeArtwork(id: string, nextArtworks: SavedArtwork[]) {
  try {
    localStorage.setItem(ARTWORKS_KEY, JSON.stringify(nextArtworks));
  } catch {
    // Ignore
  }
  void dbDeleteArtwork(id);
}

export function loadDraft(targetId: string): ColoringDraft | null {
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw) as Record<string, ColoringDraft>;
    return all[targetId] ?? null;
  } catch {
    return null;
  }
}

export function saveDraft(targetId: string, draft: ColoringDraft) {
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    const all: Record<string, ColoringDraft> = raw ? JSON.parse(raw) : {};
    all[targetId] = draft;
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
  void dbPutDraft(targetId, draft);
}

export function clearDraft(targetId: string) {
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    if (!raw) return;
    const all: Record<string, ColoringDraft> = JSON.parse(raw);
    delete all[targetId];
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(all));
  } catch {
    // Ignore
  }
  void dbDeleteDraft(targetId);
}

export async function hydrateFromIndexedDB(): Promise<{
  artworks: SavedArtwork[] | null;
  progress: UserProgress | null;
  settings: ParentSettings | null;
}> {
  const [dbArts, dbProg, dbSet, dbDrafts] = await Promise.all([
    dbGetAllArtworks(),
    dbGetProgress(),
    dbGetSettings(),
    dbGetAllDrafts(),
  ]);

  if (dbArts && dbArts.length > 0) {
    try {
      localStorage.setItem(ARTWORKS_KEY, JSON.stringify(dbArts));
    } catch {
      // Ignore
    }
  } else {
    const localArts = loadArtworks();
    for (const art of localArts) {
      void dbPutArtwork(art);
    }
  }

  if (dbDrafts && Object.keys(dbDrafts).length > 0) {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(dbDrafts));
    } catch {
      // Ignore
    }
  }

  if (dbProg) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(dbProg));
    } catch {
      // Ignore
    }
  } else {
    void dbPutProgress(loadProgress());
  }

  if (dbSet) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(dbSet));
    } catch {
      // Ignore
    }
  } else {
    void dbPutSettings(loadSettings());
  }

  return {
    artworks: dbArts && dbArts.length > 0 ? dbArts : null,
    progress: dbProg,
    settings: dbSet,
  };
}

export async function resetAllChildData() {
  try {
    localStorage.removeItem(ARTWORKS_KEY);
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(DRAFTS_KEY);
  } catch {
    // Ignore
  }
  await dbClearAllProgressAndArtworks();
}
