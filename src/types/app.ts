export type Language = 'ar' | 'en';

export type AppView =
  | 'home'
  | 'arabic-letters'
  | 'english-letters'
  | 'animals'
  | 'coloring'
  | 'gallery'
  | 'certificate'
  | 'parent-zone';

export interface ParentSettings {
  allowShare: boolean;
  allowSavePng: boolean;
  requireParentGateForShare: boolean;
  cloudSyncEnabled: boolean;
  lastSyncedAt: string | null;
  showParentPromo: boolean;
}

export type IllustrationKey =
  | 'lion'
  | 'duck'
  | 'apple'
  | 'fox'
  | 'camel'
  | 'horse'
  | 'sheep'
  | 'bear'
  | 'corn'
  | 'rabbit'
  | 'giraffe'
  | 'fish'
  | 'sun'
  | 'falcon'
  | 'frog'
  | 'airplane'
  | 'envelope'
  | 'bird'
  | 'cloud'
  | 'elephant'
  | 'moon'
  | 'book'
  | 'lemon'
  | 'banana'
  | 'star'
  | 'crescent'
  | 'flower'
  | 'hand'
  | 'ball'
  | 'cat'
  | 'dog'
  | 'grapes'
  | 'ice_cream'
  | 'juice'
  | 'kite'
  | 'monkey'
  | 'nose'
  | 'orange'
  | 'penguin'
  | 'queen'
  | 'tiger'
  | 'umbrella'
  | 'violin'
  | 'whale'
  | 'xylophone'
  | 'yoyo'
  | 'zebra'
  | 'turtle'
  | 'rocket'
  | 'castle'
  | 'butterfly'
  | 'dinosaur';

export type AnimalSoundKey =
  | 'lion'
  | 'tiger'
  | 'elephant'
  | 'giraffe'
  | 'monkey'
  | 'rabbit'
  | 'cat'
  | 'dog'
  | 'horse'
  | 'bear'
  | 'fish'
  | 'bird'
  | 'frog'
  | 'fox'
  | 'camel'
  | 'sheep'
  | 'penguin'
  | 'whale'
  | 'zebra'
  | 'turtle';

export interface ArabicLetterItem {
  id: string;
  letter: string;
  nameAr: string;
  nameEn: string;
  wordAr: string;
  wordEn: string;
  illustration: IllustrationKey;
  accentColor: string;
}

export interface EnglishLetterItem {
  id: string;
  letter: string;
  wordEn: string;
  wordAr: string;
  illustration: IllustrationKey;
  accentColor: string;
}

export interface AnimalItem {
  id: string;
  nameAr: string;
  nameEn: string;
  illustration: IllustrationKey;
  soundKey: AnimalSoundKey;
  soundLabelAr: string;
  soundLabelEn: string;
  accentColor: string;
}

export interface BonusArtworkItem {
  id: string;
  nameAr: string;
  nameEn: string;
  illustration: IllustrationKey;
}

export interface ColoringTarget {
  id: string;
  kind: 'arabic' | 'english' | 'animal' | 'bonus';
  titleAr: string;
  titleEn: string;
  letter?: string;
  illustration: IllustrationKey;
  soundKey?: AnimalSoundKey;
  isDailyChallenge?: boolean;
}

export interface BrushStroke {
  id: string;
  color: string;
  size: number;
  points: { x: number; y: number }[];
}

export interface ColoringDraft {
  regionColors: Record<string, string>;
  strokes: BrushStroke[];
  updatedAt: string;
}

export interface SavedArtwork {
  id: string;
  targetId: string;
  kind: 'arabic' | 'english' | 'animal' | 'bonus';
  titleAr: string;
  titleEn: string;
  letter?: string;
  illustration: IllustrationKey;
  regionColors: Record<string, string>;
  strokes: BrushStroke[];
  savedAt: string;
}

export interface UserProgress {
  stars: number;
  completedIds: string[];
  dailyChallengesCompleted: string[];
  childName: string;
  certificateEarnedAt: string | null;
  unlockedBonusIds?: string[];
}
