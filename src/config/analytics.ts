export type GtagEventParams = Record<
  string,
  string | number | boolean | undefined
>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID: string =
  import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || 'G-SKH9MJRL43';

function isAnalyticsAvailable(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(GA_MEASUREMENT_ID) &&
    typeof window.gtag === 'function'
  );
}

export function trackPageView(path: string, title?: string): void {
  if (!isAnalyticsAvailable()) return;

  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: title ?? document.title,
  });
}

export function trackEvent(eventName: string, params?: GtagEventParams): void {
  if (!isAnalyticsAvailable()) return;

  window.gtag?.('event', eventName, params);
}
