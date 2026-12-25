import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  Compass,
  Copy,
  Globe,
  MoreHorizontal,
  Share,
  X,
} from 'lucide-react';
import { trackEvent } from '../config/analytics';
import { useI18n } from '../i18n';
import {
  INAPP_DISMISSED_STORAGE_KEY,
  buildAndroidIntentUrl,
  copyTextToClipboard,
  detectInAppBrowser,
} from '../utils/inAppBrowser';

type DismissMethod = 'close_button' | 'continue_button' | 'backdrop' | 'escape';
type CopyState = 'idle' | 'copied' | 'failed';

function readSessionDismissed(): boolean {
  try {
    return window.sessionStorage.getItem(INAPP_DISMISSED_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function getShareableCurrentUrl(): string {
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete('preview_inapp');
    url.searchParams.delete('preview_os');
    return url.toString();
  } catch {
    return window.location.href;
  }
}

export function InAppBrowserDialog() {
  const { t } = useI18n();
  const location = useLocation();
  const info = useMemo(() => detectInAppBrowser(), []);

  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (!info.isInApp) return false;
    if (info.isPreview) return true;
    return !readSessionDismissed();
  });

  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [showAndroidHint, setShowAndroidHint] = useState(false);

  const primaryActionRef = useRef<HTMLButtonElement | null>(null);
  const shownTrackedRef = useRef(false);
  const copyResetTimerRef = useRef<number | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const appLabel = info.appName ?? t.inAppBrowser.genericAppName;
  const analyticsAppName = info.appId ?? 'other_webview';

  const handleDismiss = (method: DismissMethod) => {
    setIsOpen(false);
    if (!info.isPreview) {
      try {
        window.sessionStorage.setItem(INAPP_DISMISSED_STORAGE_KEY, '1');
      } catch {
        // Ignore storage errors inside restricted WebViews
      }
      trackEvent('inapp_dialog_dismiss', {
        app_name: analyticsAppName,
        os: info.os,
        dismiss_method: method,
      });
    }
  };

  useEffect(() => {
    if (!isOpen || shownTrackedRef.current || info.isPreview) return;
    shownTrackedRef.current = true;
    trackEvent('inapp_dialog_shown', {
      app_name: analyticsAppName,
      os: info.os,
      page_path: `${location.pathname}${location.search}`,
    });
  }, [isOpen, info.isPreview, info.os, analyticsAppName, location.pathname, location.search]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      primaryActionRef.current?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleDismiss('escape');
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current !== null) {
        window.clearTimeout(copyResetTimerRef.current);
      }
    };
  }, []);

  if (!isOpen || !info.isInApp) return null;

  const handleOpenExternalBrowser = () => {
    const targetUrl = getShareableCurrentUrl();
    setShowAndroidHint(true);

    if (!info.isPreview) {
      trackEvent('inapp_open_browser_click', {
        app_name: analyticsAppName,
        os: info.os,
      });
    }

    if (info.os === 'android') {
      const intentUrl = buildAndroidIntentUrl(targetUrl);
      window.location.href = intentUrl;
    }
  };

  const handleCopyLink = async () => {
    const targetUrl = getShareableCurrentUrl();
    const copied = await copyTextToClipboard(targetUrl);

    setCopyState(copied ? 'copied' : 'failed');

    if (!info.isPreview) {
      trackEvent('inapp_copy_link_click', {
        app_name: analyticsAppName,
        os: info.os,
        copied,
      });
    }

    if (copyResetTimerRef.current !== null) {
      window.clearTimeout(copyResetTimerRef.current);
    }
    copyResetTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
    }, 2600);
  };

  const eyebrowParts = t.inAppBrowser.eyebrow.split('{app}');
  const eyebrowPrefix = eyebrowParts[0] ?? '';
  const eyebrowSuffix = eyebrowParts.slice(1).join('{app}');

  const isCopied = copyState === 'copied';
  const isCopyFailed = copyState === 'failed';

  const copyButtonClasses = isCopied
    ? 'bg-[#DCFCE7] text-[#059669] border border-[#22C55E]/40'
    : isCopyFailed
      ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/30'
      : info.os === 'android'
        ? 'bg-[#F9FAFB] hover:bg-[#F3F4F6] text-[#111827] border border-[#E5E7EB]'
        : 'bg-gradient-to-b from-[#FF8A1A] to-[#FF6A00] hover:from-[#FF7F0A] hover:to-[#F26000] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_24px_rgba(255,115,0,0.28)]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inapp-dialog-title"
      aria-describedby="inapp-dialog-desc"
    >
      {/* Backdrop */}
      <div
        className="dialog-backdrop-in fixed inset-0 bg-[#111827]/50 backdrop-blur-[2px]"
        onClick={() => handleDismiss('backdrop')}
        aria-hidden="true"
      />

      {/* Mobile Bottom Sheet / Desktop Centered Modal */}
      <div className="dialog-sheet-in relative z-10 w-full sm:max-w-md bg-[#FFFFFF] rounded-t-3xl sm:rounded-3xl shadow-[0_-12px_40px_rgba(17,24,39,0.16)] sm:shadow-[0_24px_60px_rgba(17,24,39,0.2)] px-6 pt-3 sm:pt-6 pb-safe sm:pb-6 overflow-hidden">
        {/* Mobile drag affordance */}
        <div
          className="sm:hidden w-10 h-1.5 rounded-full bg-[#E5E7EB] mx-auto mb-4"
          aria-hidden="true"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={() => handleDismiss('close_button')}
          aria-label={t.inAppBrowser.closeAria}
          className="absolute top-3.5 sm:top-4 end-3.5 sm:end-4 flex h-11 w-11 items-center justify-center rounded-full text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center pt-1">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#FF7A00]">
            <Compass className="h-7 w-7" strokeWidth={1.9} />
          </div>

          <p className="text-xs font-semibold text-[#FF7A00] mb-1.5">
            {eyebrowPrefix}
            {info.appName ? (
              <bdi dir="ltr" className="font-bold">
                {appLabel}
              </bdi>
            ) : (
              appLabel
            )}
            {eyebrowSuffix}
          </p>

          <h2
            id="inapp-dialog-title"
            className="text-xl font-extrabold tracking-tight text-[#111827] leading-snug"
            style={{ textWrap: 'balance' }}
          >
            {t.inAppBrowser.title}
          </h2>

          <p
            id="inapp-dialog-desc"
            className="mt-2 text-sm text-[#6B7280] leading-relaxed"
          >
            {t.inAppBrowser.subtitle}
          </p>
        </div>

        {/* iOS visual 2-step guide */}
        {info.os === 'ios' && (
          <div className="mt-5 rounded-2xl bg-[#F9FAFB] px-4 py-3.5 text-start">
            <p className="text-xs font-bold text-[#111827] mb-3">
              {t.inAppBrowser.iosStepsTitle}
            </p>
            <ol className="space-y-2.5">
              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#111827] shadow-[0_1px_4px_rgba(17,24,39,0.08)]">
                  <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="flex-1 pt-0.5 text-xs leading-relaxed text-[#374151]">
                  <span>{t.inAppBrowser.iosStep1}</span>
                  <Share
                    className="inline-block h-3.5 w-3.5 ms-1.5 text-[#6B7280] align-text-bottom"
                    aria-hidden="true"
                  />
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#FF7A00] shadow-[0_1px_4px_rgba(17,24,39,0.08)]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex-1 pt-0.5 text-xs leading-relaxed text-[#374151]">
                  {t.inAppBrowser.iosStep2}
                </span>
              </li>
            </ol>
          </div>
        )}

        {/* General WebView hint */}
        {info.os === 'other' && (
          <p className="mt-5 rounded-2xl bg-[#F9FAFB] px-4 py-3 text-center text-xs leading-relaxed text-[#6B7280]">
            {t.inAppBrowser.otherStepsHint}
          </p>
        )}

        {/* Action buttons */}
        <div className="mt-5 space-y-2.5">
          {info.os === 'android' && (
            <button
              ref={primaryActionRef}
              type="button"
              onClick={handleOpenExternalBrowser}
              className="w-full min-h-[52px] flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#FF8A1A] to-[#FF6A00] hover:from-[#FF7F0A] hover:to-[#F26000] active:scale-[0.99] text-white text-sm font-bold transition-all duration-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_24px_rgba(255,115,0,0.28)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] focus-visible:ring-offset-2"
            >
              <Globe className="h-4.5 w-4.5 shrink-0" />
              <span className="whitespace-nowrap">
                {t.inAppBrowser.openInBrowser}
              </span>
            </button>
          )}

          <button
            ref={info.os === 'android' ? undefined : primaryActionRef}
            type="button"
            onClick={handleCopyLink}
            aria-live="polite"
            className={`w-full min-h-[50px] px-4 py-2.5 flex items-center justify-center gap-2 rounded-2xl text-sm font-bold transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] focus-visible:ring-offset-2 ${copyButtonClasses}`}
          >
            {isCopied ? (
              <Check className="h-4.5 w-4.5 shrink-0" strokeWidth={2.5} />
            ) : isCopyFailed ? (
              <AlertCircle className="h-4.5 w-4.5 shrink-0" />
            ) : (
              <Copy className="h-4 w-4 shrink-0" />
            )}
            <span className={isCopyFailed ? 'text-center leading-tight' : 'whitespace-nowrap'}>
              {isCopied
                ? t.inAppBrowser.linkCopied
                : isCopyFailed
                  ? t.inAppBrowser.copyFailed
                  : t.inAppBrowser.copyLink}
            </span>
          </button>

          {info.os === 'android' && showAndroidHint && (
            <p
              role="status"
              className="pt-1 text-center text-xs leading-relaxed text-[#6B7280]"
            >
              {t.inAppBrowser.androidFallbackHint}
            </p>
          )}
        </div>

        {/* Dismiss footer */}
        <div className="mt-4 pt-3 border-t border-[#F3F4F6] text-center">
          <button
            type="button"
            onClick={() => handleDismiss('continue_button')}
            className="min-h-[44px] px-4 rounded-xl text-xs font-semibold text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
          >
            {t.inAppBrowser.continueHere}
          </button>
        </div>
      </div>
    </div>
  );
}
