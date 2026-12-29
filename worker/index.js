import { handleTrackVisit } from './visitor.js';

const ALLOWED_ROUTES = {
  '/api/demo-call/send-otp': '/api/demo-call/send-otp/',
  '/api/demo-call/send-otp/': '/api/demo-call/send-otp/',
  '/api/demo-call/verify-and-call': '/api/demo-call/verify-and-call/',
  '/api/demo-call/verify-and-call/': '/api/demo-call/verify-and-call/',
};

const TRACK_VISIT_PATHS = new Set(['/api/track/visit', '/api/track/visit/']);

function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (TRACK_VISIT_PATHS.has(url.pathname)) {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204 });
      }
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405);
      }
      return handleTrackVisit(request, env);
    }

    const upstreamPath = ALLOWED_ROUTES[url.pathname];

    if (!upstreamPath) {
      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }
      return jsonResponse({ error: 'Not found' }, 404);
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204 });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405);
    }

    const backendBase = String(env.VOICE_BACKEND_URL || '').trim().replace(/\/+$/, '');
    if (!backendBase) {
      console.error(JSON.stringify({ event: 'missing_backend_url', route: upstreamPath }));
      return jsonResponse({ error: 'שירות השיחות אינו זמין כרגע. נסו שוב בעוד רגע.' }, 503);
    }

    const headers = new Headers();
    headers.set('Content-Type', request.headers.get('Content-Type') || 'application/json');
    headers.set('Accept', 'application/json');

    const clientIp = request.headers.get('CF-Connecting-IP');
    if (clientIp) {
      headers.set('X-Forwarded-For', clientIp);
      headers.set('X-Real-IP', clientIp);
    }

    if (env.DEMO_PROXY_SECRET) {
      headers.set('X-Demo-Proxy-Secret', env.DEMO_PROXY_SECRET);
    }

    try {
      const upstream = await fetch(`${backendBase}${upstreamPath}`, {
        method: 'POST',
        headers,
        body: request.body,
      });

      const safeHeaders = new Headers();
      safeHeaders.set(
        'Content-Type',
        upstream.headers.get('Content-Type') || 'application/json; charset=utf-8'
      );
      safeHeaders.set('Cache-Control', 'no-store');

      return new Response(upstream.body, {
        status: upstream.status,
        headers: safeHeaders,
      });
    } catch (err) {
      console.error(
        JSON.stringify({
          event: 'demo_proxy_error',
          route: upstreamPath,
          error: err instanceof Error ? err.message : String(err),
        })
      );
      return jsonResponse({ error: 'שגיאת תקשורת מול שרת השיחות. נסו שוב בעוד רגע.' }, 502);
    }
  },
};
