import { verifyTelegramInitData } from '../../src/server/telegramVerify';

interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
}

export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const parsed = event.body ? (JSON.parse(event.body) as { initData?: unknown }) : {};
    const initData = parsed.initData;
    if (typeof initData !== 'string') {
      return {
        statusCode: 400,
        body: JSON.stringify({ verified: false, error: 'initData required' }),
      };
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken || botToken === 'MY_TELEGRAM_BOT_TOKEN') {
      return {
        statusCode: 200,
        body: JSON.stringify({ verified: false, reason: 'not_configured' }),
      };
    }

    const result = verifyTelegramInitData(initData, botToken);
    if (!result.valid || !result.user) {
      return {
        statusCode: 401,
        body: JSON.stringify({ verified: false, error: result.error }),
      };
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ verified: true, user: result.user }),
    };
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ verified: false, error: 'Invalid request body' }),
    };
  }
};
