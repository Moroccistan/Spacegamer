export type InAppBrowserId =
  | 'facebook'
  | 'messenger'
  | 'instagram'
  | 'tiktok'
  | 'snapchat'
  | 'twitter'
  | 'linkedin'
  | 'pinterest'
  | 'telegram'
  | 'line'
  | 'wechat'
  | 'whatsapp'
  | 'other_webview';

export type DeviceOS = 'android' | 'ios' | 'other';

export interface InAppBrowserInfo {
  isInApp: boolean;
  appId: InAppBrowserId | null;
  appName: string | null;
  os: DeviceOS;
  isPreview: boolean;
}

export const INAPP_DISMISSED_STORAGE_KEY = 'spacestan_inapp_dialog_dismissed';

interface AppMatcher {
  id: Exclude<InAppBrowserId, 'other_webview'>;
  name: string;
  pattern: RegExp;
}

const APP_MATCHERS: AppMatcher[] = [
  { id: 'messenger', name: 'Messenger', pattern: /FBAN\/.*Messenger|FB_IAB.*Orca|\bMessenger\b/i },
  { id: 'instagram', name: 'Instagram', pattern: /\bInstagram\b/i },
  { id: 'facebook', name: 'Facebook', pattern: /FBAN|FBAV|FB_IAB|FBIOS|FB4A/i },
  { id: 'tiktok', name: 'TikTok', pattern: /BytedanceWebview|\bTikTok\b|musical_ly|\bTrill\b/i },
  { id: 'snapchat', name: 'Snapchat', pattern: /\bSnapchat\b/i },
  { id: 'twitter', name: 'X', pattern: /TwitterAndroid|Twitter for iPhone|Twitter for iPad|\bTwitter\b/i },
  { id: 'linkedin', name: 'LinkedIn', pattern: /LinkedInApp/i },
  { id: 'pinterest', name: 'Pinterest', pattern: /\bPinterest\b/i },
  { id: 'telegram', name: 'Telegram', pattern: /\bTelegram\b/i },
  { id: 'line', name: 'LINE', pattern: /\bLine\//i },
  { id: 'wechat', name: 'WeChat', pattern: /MicroMessenger/i },
  { id: 'whatsapp', name: 'WhatsApp', pattern: /\bWhatsApp\b/i },
];

const NON_INAPP_OS_BROWSERS = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|SamsungBrowser|EdgA|OPR|Firefox/i;

function detectOS(ua: string): DeviceOS {
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  if (
    typeof navigator !== 'undefined' &&
    navigator.platform === 'MacIntel' &&
    navigator.maxTouchPoints > 1
  ) {
    return 'ios';
  }
  return 'other';
}

function getPreviewOverride(ua: string): InAppBrowserInfo | null {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const previewApp = params.get('preview_inapp')?.trim().toLowerCase();
    if (!previewApp) return null;

    const previewOsParam = params.get('preview_os')?.trim().toLowerCase();
    const os: DeviceOS =
      previewOsParam === 'ios' || previewOsParam === 'android' || previewOsParam === 'other'
        ? previewOsParam
        : detectOS(ua);

    const matched = APP_MATCHERS.find((item) => item.id === previewApp);
    if (matched) {
      return {
        isInApp: true,
        appId: matched.id,
        appName: matched.name,
        os,
        isPreview: true,
      };
    }

    return {
      isInApp: true,
      appId: 'instagram',
      appName: 'Instagram',
      os,
      isPreview: true,
    };
  } catch {
    return null;
  }
}

export function detectInAppBrowser(): InAppBrowserInfo {
  if (typeof navigator === 'undefined') {
    return { isInApp: false, appId: null, appName: null, os: 'other', isPreview: false };
  }

  const ua = navigator.userAgent || '';

  const preview = getPreviewOverride(ua);
  if (preview) return preview;

  const os = detectOS(ua);

  for (const matcher of APP_MATCHERS) {
    if (matcher.pattern.test(ua)) {
      return {
        isInApp: true,
        appId: matcher.id,
        appName: matcher.name,
        os,
        isPreview: false,
      };
    }
  }

  // Generic Android WebView detection (avoids Chrome/Firefox/Samsung/Edge false positives)
  const isAndroidWebView =
    os === 'android' &&
    (/\bwv\b/i.test(ua) ||
      (/Version\/[\d.]+.*Chrome\/[\d.]+/i.test(ua) && !NON_INAPP_OS_BROWSERS.test(ua)));

  // Generic iOS embedded WKWebView/UIWebView (WebKit present, standalone Safari & alt browsers absent)
  const isIosWebView =
    os === 'ios' &&
    /AppleWebKit/i.test(ua) &&
    !/Safari\//i.test(ua) &&
    !NON_INAPP_OS_BROWSERS.test(ua);

  if (isAndroidWebView || isIosWebView) {
    return {
      isInApp: true,
      appId: 'other_webview',
      appName: null,
      os,
      isPreview: false,
    };
  }

  return { isInApp: false, appId: null, appName: null, os, isPreview: false };
}

export function buildAndroidIntentUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return rawUrl;
    }
    const scheme = parsed.protocol.replace(':', '');
    const hostAndPath = `${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`;
    const fallback = encodeURIComponent(parsed.toString());
    return `intent://${hostAndPath}#Intent;scheme=${scheme};action=android.intent.action.VIEW;S.browser_fallback_url=${fallback};end`;
  } catch {
    return rawUrl;
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted embedded browsers
    }
  }

  if (typeof document === 'undefined') return false;

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}
