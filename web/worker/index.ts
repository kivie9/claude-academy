import { Hono } from 'hono';
import { createAuth } from './auth';
import type { Env } from './env';
import { handleStaticAndSeo } from './seo';
import { syncRoutes } from './sync';

const app = new Hono<{ Bindings: Env }>();

app.get('/api/health', (c) => {
  return c.json({ ok: true });
});

app.on(['GET', 'POST'], '/api/auth/*', async (c) => {
  if (!c.env.BETTER_AUTH_SECRET) {
    return c.json({ error: 'Server missing BETTER_AUTH_SECRET' }, 500);
  }
  const url = new URL(c.req.url);
  const auth = createAuth(c.env, url.origin);
  return auth.handler(c.req.raw);
});

app.route('/api/sync', syncRoutes);

app.all('/api/*', (c) => {
  return c.json({ error: 'Not found' }, 404);
});

app.all('*', (c) => {
  return handleStaticAndSeo(c.req.raw, c.env);
});

export default app;
