import crypto from 'node:crypto';

export function verifyAdminRequest(
  request: Request
): { ok: true } | { ok: false; status: 401 | 503; error: string } {
  const configuredToken = process.env.ADMIN_ACCESS_TOKEN;
  if (!configuredToken) {
    return {
      ok: false,
      status: 503,
      error: 'ADMIN_ACCESS_TOKEN is not configured on the server.',
    };
  }

  const authHeader = request.headers.get('authorization') || '';
  const prefix = 'Bearer ';
  if (!authHeader.startsWith(prefix)) {
    return { ok: false, status: 401, error: 'Missing bearer authorization.' };
  }

  const provided = authHeader.slice(prefix.length).trim();
  const a = Buffer.from(provided);
  const b = Buffer.from(configuredToken);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, status: 401, error: 'Invalid authorization token.' };
  }

  return { ok: true };
}
