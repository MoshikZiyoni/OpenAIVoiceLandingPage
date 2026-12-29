import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

function VisitorTracker() {
  const location = useLocation();
  const lastTrackedPath = useRef(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    const fullPath = `${location.pathname}${location.search || ''}`;
    if (!fullPath || lastTrackedPath.current === fullPath) return;
    lastTrackedPath.current = fullPath;

    const payload = {
      path: fullPath,
      referer: typeof document !== 'undefined' ? document.referrer || 'direct' : 'direct',
      screen:
        typeof window !== 'undefined' && window.screen
          ? `${window.screen.width}x${window.screen.height}`
          : undefined,
    };

    fetch('/api/track/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});

    // Notify GA4 on SPA route changes (initial page_view is sent by gtag config in index.html)
    if (isFirstMount.current) {
      isFirstMount.current = false;
    } else if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: fullPath,
        page_location: window.location.href,
      });
    }
  }, [location.pathname, location.search]);

  return null;
}

export default VisitorTracker;
