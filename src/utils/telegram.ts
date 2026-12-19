import { UserProgress } from '../types/app';

export interface TelegramThemeParams {
  bg_color?: string;
  secondary_bg_color?: string;
  text_color?: string;
  hint_color?: string;
  button_color?: string;
  button_text_color?: string;
}

interface TelegramWebAppInstance {
  initData?: string;
  initDataUnsafe?: { user?: { id?: number; first_name?: string } };
  colorScheme?: 'light' | 'dark';
  themeParams?: TelegramThemeParams;
  ready?: () => void;
  expand?: () => void;
  openTelegramLink?: (url: string) => void;
  BackButton?: {
    show: () => void;
    hide: () => void;
    onClick: (cb: () => void) => void;
    offClick: (cb: () => void) => void;
  };
}

export interface TelegramSessionState {
  isTelegram: boolean;
  verified: boolean;
  userId?: number;
  firstName?: string;
  colorScheme?: 'light' | 'dark';
}

function getTg(): TelegramWebAppInstance | null {
  if (typeof window === 'undefined') return null;
  return (
    (window as unknown as { Telegram?: { WebApp?: TelegramWebAppInstance } }).Telegram
      ?.WebApp ?? null
  );
}

export function applyTelegramTheme(): 'light' | 'dark' | null {
  const tg = getTg();
  if (!tg || !tg.initData) return null;

  const tp = tg.themeParams;
  if (tp) {
    const root = document.documentElement;
    if (tp.bg_color) root.style.setProperty('--tg-bg-color', tp.bg_color);
    if (tp.secondary_bg_color) {
      root.style.setProperty('--tg-secondary-bg-color', tp.secondary_bg_color);
    }
    if (tp.text_color) root.style.setProperty('--tg-text-color', tp.text_color);
    if (tp.button_color) root.style.setProperty('--tg-button-color', tp.button_color);
  }
  return tg.colorScheme ?? 'light';
}

export async function initializeTelegramSession(): Promise<TelegramSessionState> {
  const tg = getTg();
  if (!tg) {
    return { isTelegram: false, verified: false };
  }

  try {
    tg.ready?.();
    tg.expand?.();
    const colorScheme = applyTelegramTheme() ?? undefined;
    const initData = tg.initData ?? '';

    if (!initData) {
      // Opened in normal web browser with script present
      return { isTelegram: false, verified: false };
    }

    const res = await fetch('/api/telegram/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initData }),
    });

    if (!res.ok) {
      return { isTelegram: true, verified: false, colorScheme };
    }

    const data = (await res.json()) as {
      verified?: boolean;
      user?: { id: number; first_name: string };
    };

    if (data.verified && data.user) {
      return {
        isTelegram: true,
        verified: true,
        userId: data.user.id,
        firstName: data.user.first_name,
        colorScheme,
      };
    }

    return {
      isTelegram: true,
      verified: false,
      colorScheme,
    };
  } catch {
    return { isTelegram: Boolean(tg.initData), verified: false };
  }
}

export function bindTelegramBackButton(
  shouldShow: boolean,
  onBack: () => void
): () => void {
  const tg = getTg();
  if (!tg?.BackButton || !tg.initData) {
    return () => {};
  }

  if (shouldShow) {
    tg.BackButton.show();
    tg.BackButton.onClick(onBack);
  } else {
    tg.BackButton.hide();
  }

  return () => {
    try {
      tg.BackButton?.offClick(onBack);
    } catch {
      // Safe cleanup
    }
  };
}

export function shareAppViaTelegram(shareText: string) {
  const appUrl = window.location.origin;
  const tgShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    appUrl
  )}&text=${encodeURIComponent(shareText)}`;

  const tg = getTg();
  if (tg?.openTelegramLink && tg.initData) {
    tg.openTelegramLink(tgShareUrl);
    return;
  }

  if (navigator.share) {
    navigator.share({ title: shareText, url: appUrl }).catch(() => {});
    return;
  }

  window.location.assign(tgShareUrl);
}

export async function pushProgressToCloud(
  progress: UserProgress
): Promise<boolean> {
  const tg = getTg();
  if (!tg?.initData || !navigator.onLine) return false;
  try {
    const res = await fetch('/api/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-telegram-init-data': tg.initData,
      },
      body: JSON.stringify(progress),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function pullProgressFromCloud(): Promise<UserProgress | null> {
  const tg = getTg();
  if (!tg?.initData || !navigator.onLine) return null;
  try {
    const res = await fetch('/api/sync', {
      method: 'GET',
      headers: { 'x-telegram-init-data': tg.initData },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { record?: UserProgress | null };
    return data.record ?? null;
  } catch {
    return null;
  }
}
