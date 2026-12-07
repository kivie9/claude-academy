import { Hono, type Context } from 'hono';
import { createAuth } from './auth';
import type { Env } from './env';
import { buildSyncUpsertStatements, fetchUserSyncData } from './sync/queries';
import { D1_BATCH_SIZE, NO_STORE_HEADERS, type SyncPostBody } from './sync/types';

export const syncRoutes = new Hono<{ Bindings: Env }>();

type AuthResult =
  | { ok: true; userId: string }
  | { ok: false; response: Response };

async function authenticateSyncRequest(c: Context<{ Bindings: Env }>): Promise<AuthResult> {
  if (!c.env.BETTER_AUTH_SECRET) {
    return { ok: false, response: c.json({ error: 'Server missing BETTER_AUTH_SECRET' }, 500) };
  }
  const url = new URL(c.req.url);
  const auth = createAuth(c.env, url.origin);
  const sessionData = await auth.api.getSession({ headers: c.req.raw.headers });
  if (!sessionData?.user) {
    return { ok: false, response: c.json({ error: 'Unauthorized' }, 401) };
  }
  return { ok: true, userId: sessionData.user.id };
}

syncRoutes.get('/', async (c) => {
  const authResult = await authenticateSyncRequest(c);
  if (!authResult.ok) return authResult.response;

  const since = c.req.query('since');
  const data = await fetchUserSyncData(c.env.DB, authResult.userId, since);

  return c.json(
    {
      serverTime: new Date().toISOString(),
      ...data,
    },
    200,
    NO_STORE_HEADERS
  );
});

syncRoutes.post('/', async (c) => {
  const authResult = await authenticateSyncRequest(c);
  if (!authResult.ok) return authResult.response;

  let body: SyncPostBody;
  try {
    body = await c.req.json<SyncPostBody>();
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400);
  }

  const userId = authResult.userId;
  const nowIso = new Date().toISOString();
  const { statements, appliedLessons, appliedDailyLogs } = buildSyncUpsertStatements(
    c.env.DB,
    userId,
    body,
    nowIso
  );

  if (statements.length > 0) {
    // D1 batch executes up to ~100+ statements cleanly; chunk by D1_BATCH_SIZE to be safe
    for (let i = 0; i < statements.length; i += D1_BATCH_SIZE) {
      await c.env.DB.batch(statements.slice(i, i + D1_BATCH_SIZE));
    }
  }

  const pull = body.fullPull
    ? await fetchUserSyncData(c.env.DB, userId, null)
    : body.since
      ? await fetchUserSyncData(c.env.DB, userId, body.since)
      : null;

  return c.json(
    {
      serverTime: nowIso,
      appliedLessons,
      appliedDailyLogs,
      pull,
    },
    200,
    NO_STORE_HEADERS
  );
});
