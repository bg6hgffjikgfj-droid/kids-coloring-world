import Dexie, { type Table } from 'dexie';
import {
  ColoringDraft,
  ParentSettings,
  SavedArtwork,
  UserProgress,
} from '../types/app';

interface DraftRecord extends ColoringDraft {
  targetId: string;
}

interface ProgressRecord extends UserProgress {
  key: string;
}

interface SettingsRecord extends ParentSettings {
  key: string;
}

class KidsColoringDatabase extends Dexie {
  artworks!: Table<SavedArtwork, string>;
  drafts!: Table<DraftRecord, string>;
  progress!: Table<ProgressRecord, string>;
  settings!: Table<SettingsRecord, string>;

  constructor() {
    super('KidsColoringWorldDB');
    this.version(1).stores({
      artworks: 'id, targetId, savedAt',
      drafts: 'targetId, updatedAt',
      progress: 'key',
      settings: 'key',
    });
  }
}

export const db = new KidsColoringDatabase();

export async function dbPutArtwork(artwork: SavedArtwork) {
  try {
    await db.artworks.put(artwork);
  } catch {
    // Fallback handled by localStorage mirror
  }
}

export async function dbDeleteArtwork(id: string) {
  try {
    await db.artworks.delete(id);
  } catch {
    // Safe fallback
  }
}

export async function dbGetAllArtworks(): Promise<SavedArtwork[] | null> {
  try {
    const items = await db.artworks.orderBy('savedAt').reverse().toArray();
    return items;
  } catch {
    return null;
  }
}

export async function dbPutDraft(targetId: string, draft: ColoringDraft) {
  try {
    await db.drafts.put({ ...draft, targetId });
  } catch {
    // Safe fallback
  }
}

export async function dbDeleteDraft(targetId: string) {
  try {
    await db.drafts.delete(targetId);
  } catch {
    // Safe fallback
  }
}

export async function dbGetAllDrafts(): Promise<Record<string, ColoringDraft> | null> {
  try {
    const rows = await db.drafts.toArray();
    const map: Record<string, ColoringDraft> = {};
    for (const r of rows) {
      map[r.targetId] = {
        regionColors: r.regionColors,
        strokes: r.strokes,
        updatedAt: r.updatedAt,
      };
    }
    return map;
  } catch {
    return null;
  }
}

export async function dbPutProgress(progress: UserProgress) {
  try {
    await db.progress.put({ ...progress, key: 'main' });
  } catch {
    // Safe fallback
  }
}

export async function dbGetProgress(): Promise<UserProgress | null> {
  try {
    const row = await db.progress.get('main');
    if (!row) return null;
    return {
      stars: row.stars,
      completedIds: row.completedIds,
      dailyChallengesCompleted: row.dailyChallengesCompleted,
      childName: row.childName,
      certificateEarnedAt: row.certificateEarnedAt,
    };
  } catch {
    return null;
  }
}

export async function dbPutSettings(settings: ParentSettings) {
  try {
    await db.settings.put({ ...settings, key: 'main' });
  } catch {
    // Safe fallback
  }
}

export async function dbGetSettings(): Promise<ParentSettings | null> {
  try {
    const row = await db.settings.get('main');
    if (!row) return null;
    return {
      allowShare: row.allowShare,
      allowSavePng: row.allowSavePng,
      requireParentGateForShare: row.requireParentGateForShare,
      cloudSyncEnabled: row.cloudSyncEnabled,
      lastSyncedAt: row.lastSyncedAt,
      showParentPromo:
        typeof row.showParentPromo === 'boolean' ? row.showParentPromo : true,
    };
  } catch {
    return null;
  }
}

export async function dbClearAllProgressAndArtworks() {
  try {
    await db.artworks.clear();
    await db.drafts.clear();
    await db.progress.clear();
  } catch {
    // Safe fallback
  }
}
