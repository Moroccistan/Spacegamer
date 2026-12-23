import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '../config/analytics';

/**
 * Tracks SPA route changes and sends GA4 `page_view` events
 * without duplicating the initial load.
 */
export function GoogleAnalytics() {
  const location = useLocation();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    const fullPath = `${location.pathname}${location.search}`;
    if (lastTrackedPathRef.current === fullPath) return;

    lastTrackedPathRef.current = fullPath;
    const frameId = requestAnimationFrame(() => {
      trackPageView(fullPath, document.title);
    });

    return () => cancelAnimationFrame(frameId);
  }, [location.pathname, location.search]);

  return null;
}
