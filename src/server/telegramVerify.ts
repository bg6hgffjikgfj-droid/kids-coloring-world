import crypto from 'node:crypto';

export interface VerifiedTelegramUser {
  id: number;
  first_name: string;
  username?: string;
  language_code?: string;
}

export interface TelegramVerifyResult {
  valid: boolean;
  user?: VerifiedTelegramUser;
  error?: string;
}

const MAX_AUTH_AGE_SECONDS = 86400; // 24 hours

export function verifyTelegramInitData(
  initData: string,
  botToken: string
): TelegramVerifyResult {
  if (!initData || typeof initData !== 'string' || initData.length > 8192) {
    return { valid: false, error: 'Invalid initData payload' };
  }
  if (!botToken || botToken === 'MY_TELEGRAM_BOT_TOKEN') {
    return { valid: false, error: 'Bot token not configured' };
  }

  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash || !/^[a-f0-9]{64}$/i.test(hash)) {
    return { valid: false, error: 'Missing or malformed hash' };
  }

  const authDateStr = params.get('auth_date');
  const authDate = authDateStr ? Number(authDateStr) : 0;
  const nowSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(authDate) || authDate <= 0 || nowSec - authDate > MAX_AUTH_AGE_SECONDS) {
    return { valid: false, error: 'Expired auth_date' };
  }

  const pairs: string[] = [];
  params.forEach((value, key) => {
    if (key !== 'hash') {
      pairs.push(`${key}=${value}`);
    }
  });
  pairs.sort();
  const dataCheckString = pairs.join('\n');

  const secretKey = crypto
    .createHmac('sha256', 'WebAppData')
    .update(botToken)
    .digest();

  const computedHash = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex');

  const computedBuf = Buffer.from(computedHash, 'hex');
  const providedBuf = Buffer.from(hash.toLowerCase(), 'hex');

  if (computedBuf.length !== providedBuf.length || !crypto.timingSafeEqual(computedBuf, providedBuf)) {
    return { valid: false, error: 'Signature mismatch' };
  }

  const rawUser = params.get('user');
  if (!rawUser) {
    return { valid: false, error: 'Missing user object' };
  }

  try {
    const parsed = JSON.parse(rawUser) as Partial<VerifiedTelegramUser>;
    if (typeof parsed.id !== 'number' || !Number.isFinite(parsed.id)) {
      return { valid: false, error: 'Invalid user id' };
    }
    return {
      valid: true,
      user: {
        id: parsed.id,
        first_name: typeof parsed.first_name === 'string' ? parsed.first_name.slice(0, 64) : 'Artist',
        username: typeof parsed.username === 'string' ? parsed.username.slice(0, 64) : undefined,
        language_code:
          typeof parsed.language_code === 'string' ? parsed.language_code.slice(0, 12) : undefined,
      },
    };
  } catch {
    return { valid: false, error: 'Malformed user JSON' };
  }
}
