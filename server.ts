import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { verifyTelegramInitData } from './src/server/telegramVerify.ts';

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), '.data');
const SYNC_FILE = path.resolve(DATA_DIR, 'sync-store.json');

interface SyncRecord {
  updatedAt: string;
  stars: number;
  completedIds: string[];
  dailyChallengesCompleted: string[];
  childName: string;
  certificateEarnedAt: string | null;
}

function readSyncStore(): Record<string, SyncRecord> {
  try {
    if (!fs.existsSync(SYNC_FILE)) return {};
    const raw = fs.readFileSync(SYNC_FILE, 'utf-8');
    return JSON.parse(raw) as Record<string, SyncRecord>;
  } catch {
    return {};
  }
}

function writeSyncStore(store: Record<string, SyncRecord>) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(SYNC_FILE, JSON.stringify(store), 'utf-8');
  } catch {
    // Ignore disk write issues in read-only environments
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/telegram/verify', (req, res) => {
    const initData = req.body?.initData;
    if (typeof initData !== 'string') {
      res.status(400).json({ verified: false, error: 'initData required' });
      return;
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken || botToken === 'MY_TELEGRAM_BOT_TOKEN') {
      res.json({ verified: false, reason: 'not_configured' });
      return;
    }

    const result = verifyTelegramInitData(initData, botToken);
    if (!result.valid || !result.user) {
      res.status(401).json({ verified: false, error: result.error });
      return;
    }

    res.json({ verified: true, user: result.user });
  });

  app.get('/api/sync', (req, res) => {
    const initData = req.header('x-telegram-init-data');
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!initData || !botToken || botToken === 'MY_TELEGRAM_BOT_TOKEN') {
      res.status(401).json({ error: 'Verified Telegram session required' });
      return;
    }

    const auth = verifyTelegramInitData(initData, botToken);
    if (!auth.valid || !auth.user) {
      res.status(401).json({ error: auth.error || 'Unauthorized' });
      return;
    }

    const store = readSyncStore();
    const key = String(auth.user.id);
    res.json({ record: store[key] ?? null });
  });

  app.post('/api/sync', (req, res) => {
    const initData = req.header('x-telegram-init-data');
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!initData || !botToken || botToken === 'MY_TELEGRAM_BOT_TOKEN') {
      res.status(401).json({ error: 'Verified Telegram session required' });
      return;
    }

    const auth = verifyTelegramInitData(initData, botToken);
    if (!auth.valid || !auth.user) {
      res.status(401).json({ error: auth.error || 'Unauthorized' });
      return;
    }

    const body = req.body as Partial<SyncRecord>;
    const sanitized: SyncRecord = {
      updatedAt: new Date().toISOString(),
      stars: typeof body.stars === 'number' && body.stars >= 0 ? Math.floor(body.stars) : 0,
      completedIds: Array.isArray(body.completedIds)
        ? body.completedIds.filter((x): x is string => typeof x === 'string').slice(0, 200)
        : [],
      dailyChallengesCompleted: Array.isArray(body.dailyChallengesCompleted)
        ? body.dailyChallengesCompleted
            .filter((x): x is string => typeof x === 'string')
            .slice(0, 365)
        : [],
      childName: typeof body.childName === 'string' ? body.childName.slice(0, 64) : '',
      certificateEarnedAt:
        typeof body.certificateEarnedAt === 'string' ? body.certificateEarnedAt.slice(0, 40) : null,
    };

    const store = readSyncStore();
    store[String(auth.user.id)] = sanitized;
    writeSyncStore(store);
    res.json({ ok: true, record: sanitized });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
