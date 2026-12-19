import { verifyTelegramInitData } from '../../src/server/telegramVerify';

interface NetlifyEvent {
  httpMethod: string;
  headers: Record<string, string | undefined>;
  body: string | null;
}

const memoryStore = new Map<string, Record<string, unknown>>();

export const handler = async (event: NetlifyEvent) => {
  const initData =
    event.headers['x-telegram-init-data'] || event.headers['X-Telegram-Init-Data'];
  const botToken = process.env.TELEGRAM_BOT_TOKEN;

  if (!initData || !botToken || botToken === 'MY_TELEGRAM_BOT_TOKEN') {
    return {
      statusCode: 401,
      body: JSON.stringify({ error: 'Verified Telegram session required' }),
    };
  }

  const auth = verifyTelegramInitData(initData, botToken);
  if (!auth.valid || !auth.user) {
    return {
      statusCode: 401,
      body: JSON.stringify({ error: auth.error || 'Unauthorized' }),
    };
  }

  const key = String(auth.user.id);

  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ record: memoryStore.get(key) ?? null }),
    };
  }

  if (event.httpMethod === 'POST') {
    try {
      const body = event.body ? (JSON.parse(event.body) as Record<string, unknown>) : {};
      const record = {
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
          typeof body.certificateEarnedAt === 'string'
            ? body.certificateEarnedAt.slice(0, 40)
            : null,
      };
      memoryStore.set(key, record);
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ok: true, record }),
      };
    } catch {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid JSON payload' }),
      };
    }
  }

  return {
    statusCode: 405,
    body: JSON.stringify({ error: 'Method Not Allowed' }),
  };
};
