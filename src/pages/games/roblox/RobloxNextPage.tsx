import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Monitor,
  Smartphone,
  TabletSmartphone,
  User,
} from 'lucide-react';
import robuxLogo from '../../../assets/images/Robux_Logo.webp';
import robuxCoin from '../../../assets/images/Robux_coins_Black.svg.png';
import { LanguageSelector } from '../../../components/LanguageSelector';
import { trackEvent } from '../../../config/analytics';
import { interpolate, useI18n } from '../../../i18n';
import type { GamePageProps, PlatformId, RobloxSelection } from '../../../types/game';
import { ROBLOX_PROGRESS_STEPS, ROBLOX_STORAGE_KEY } from './data';

function getSafeHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

function PlatformGlyph({ id }: { id: PlatformId }) {
  switch (id) {
    case 'android':
      return <Smartphone className="h-3.5 w-3.5 text-[#FF7A00] shrink-0" />;
    case 'iphone':
      return <TabletSmartphone className="h-3.5 w-3.5 text-[#FF7A00] shrink-0" />;
    case 'pc':
      return <Monitor className="h-3.5 w-3.5 text-[#FF7A00] shrink-0" />;
  }
}

export function RobloxNextPage({ game }: GamePageProps) {
  const { t, isRTL } = useI18n();
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRTL ? ArrowLeft : ArrowRight;

  const [selection] = useState<RobloxSelection | null>(() => {
    try {
      const raw = sessionStorage.getItem(ROBLOX_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as RobloxSelection;
    } catch {
      return null;
    }
  });

  const [progress, setProgress] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 100;
    }
    return 0;
  });

  useEffect(() => {
    if (!selection || progress >= 100) return;

    // Realistic staged progression with brief natural pauses at each step
    const keyframes: Array<{ time: number; value: number }> = [
      { time: 0, value: 0 },
      { time: 700, value: 24 },
      { time: 1100, value: 26 },
      { time: 1950, value: 54 },
      { time: 2400, value: 56 },
      { time: 3350, value: 84 },
      { time: 3900, value: 86 },
      { time: 4550, value: 100 },
    ];
    const totalDuration = keyframes[keyframes.length - 1].time;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(now - startTime, totalDuration);
      let currentVal = 0;

      for (let i = 0; i < keyframes.length - 1; i++) {
        const start = keyframes[i];
        const end = keyframes[i + 1];
        if (elapsed >= start.time && elapsed <= end.time) {
          const segRatio =
            end.time === start.time
              ? 1
              : (elapsed - start.time) / (end.time - start.time);
          const eased = 1 - Math.pow(1 - segRatio, 2);
          currentVal = start.value + (end.value - start.value) * eased;
          break;
        }
      }

      setProgress(elapsed >= totalDuration ? 100 : Math.round(currentVal));

      if (elapsed < totalDuration) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [selection]);

  const activeStep = ROBLOX_PROGRESS_STEPS.find(
    (step) => progress < step.threshold
  );
  const progressStatusLabel =
    progress >= 100
      ? t.robloxNext.progressLabelReady
      : activeStep
        ? `${t.robloxNext.steps[activeStep.id].title}...`
        : t.robloxNext.progressLabelPreparing;

  const isComplete = progress >= 100;
  const trackedCompleteRef = useRef(false);

  useEffect(() => {
    if (!selection || !isComplete || trackedCompleteRef.current) return;
    trackedCompleteRef.current = true;
    trackEvent('preparation_complete', {
      game_slug: game.slug,
      platform: selection.platformId,
      bundle_id: selection.packageId,
      bundle_amount: selection.packageAmount,
    });
  }, [isComplete, selection, game.slug]);

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] flex flex-col">
      <header className="w-full max-w-2xl mx-auto px-4 pt-5 pb-2 flex items-center justify-between gap-3">
        <Link
          to={game.route}
          onClick={() =>
            trackEvent('edit_selections_click', {
              game_slug: game.slug,
              step: isComplete ? 'completed' : 'preparing',
            })
          }
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] hover:text-[#111827] transition-colors min-h-[44px] whitespace-nowrap"
        >
          <BackArrow className="h-4 w-4 shrink-0" />
          <span>{t.common.editSelections}</span>
        </Link>
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline text-xs font-medium text-[#6B7280] whitespace-nowrap">
            {interpolate(t.common.stepOf, { current: 2, total: 2 })}
          </span>
          <LanguageSelector />
        </div>
      </header>

      <main className="flex-1 w-full max-w-lg mx-auto px-4 pt-2 pb-12">
        <div className="bg-[#FFFFFF] rounded-3xl shadow-[0_14px_44px_rgba(17,24,39,0.08)] border border-[#E5E7EB]/80 overflow-hidden">
          {/* Card Header */}
          <div className="px-6 pt-7 pb-6 text-center border-b border-[#F3F4F6] bg-gradient-to-b from-[#EFF6FF]/65 via-[#FFFFFF] to-[#FFFFFF]">
            <div className="flex justify-center mb-4">
              <img
                src={robuxLogo}
                alt={game.title}
                className="h-20 w-20 sm:h-[88px] sm:w-[88px] object-contain drop-shadow-[0_12px_22px_rgba(37,99,235,0.28)] select-none"
              />
            </div>

            {selection ? (
              <>
                <h1
                  className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111827]"
                  style={{ textWrap: 'balance' }}
                >
                  {isComplete
                    ? t.robloxNext.titleReady
                    : t.robloxNext.titlePreparing}
                </h1>
                <p className="mt-1.5 text-sm text-[#6B7280]">
                  {isComplete
                    ? t.robloxNext.subtitleReady
                    : t.robloxNext.subtitlePreparing}
                </p>

                {/* Highlighted Amount Summary */}
                <div className="mt-5 py-5 px-4 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] shadow-[0_4px_12px_rgba(17,24,39,0.06)] mb-2.5">
                    <img
                      src={robuxCoin}
                      alt=""
                      aria-hidden="true"
                      className="h-8 w-8 object-contain select-none"
                    />
                  </div>
                  <span
                    className="text-4xl font-extrabold tracking-tight text-[#111827] tabular-nums leading-none bidi-isolate"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {selection.packageAmount}
                  </span>
                  <span className="mt-1.5 text-xs font-semibold text-[#6B7280] bidi-isolate">
                    Robux
                  </span>

                  <div className="mt-4 pt-3.5 border-t border-[#E5E7EB] w-full grid grid-cols-2 gap-3 text-center">
                    <div className="min-w-0">
                      <span className="flex items-center justify-center gap-1 text-[11px] text-[#6B7280] mb-0.5">
                        <User className="h-3.5 w-3.5 text-[#FF7A00] shrink-0" />
                        <span>{t.robloxNext.summaryUser}</span>
                      </span>
                      <span
                        className="block text-xs font-bold text-[#111827] truncate bidi-isolate"
                        title={selection.username}
                      >
                        {selection.username}
                      </span>
                    </div>

                    <div className="min-w-0 border-s border-[#E5E7EB] ps-3">
                      <span className="flex items-center justify-center gap-1 text-[11px] text-[#6B7280] mb-0.5">
                        <PlatformGlyph id={selection.platformId} />
                        <span>{t.robloxNext.summaryPlatform}</span>
                      </span>
                      <span
                        className="block text-xs font-bold text-[#111827] truncate bidi-isolate"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {selection.platformLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h1 className="text-xl font-bold text-[#111827]">
                  {t.robloxNext.noSelectionTitle}
                </h1>
                <p className="mt-2 text-sm text-[#6B7280]">
                  {t.robloxNext.noSelectionBody}
                </p>
                <Link
                  to={game.route}
                  className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#FF7A00] hover:bg-[#FF6B00] px-6 text-sm font-bold text-white shadow-[0_8px_20px_rgba(255,122,0,0.28)] transition-colors"
                >
                  <span>{t.robloxNext.goBackSelect}</span>
                </Link>
              </>
            )}
          </div>

          {/* Progress & Steps */}
          {selection && (
            <div className="p-6 space-y-6">
              {/* Progress Bar */}
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-2.5">
                  <span
                    className={`flex items-center gap-1.5 transition-colors ${
                      isComplete ? 'text-[#059669]' : 'text-[#111827]'
                    }`}
                  >
                    {!isComplete && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FF7A00] shrink-0" />
                    )}
                    {isComplete && (
                      <Check
                        className="h-3.5 w-3.5 text-[#16A34A] shrink-0"
                        strokeWidth={2.75}
                      />
                    )}
                    <span>{progressStatusLabel}</span>
                  </span>
                  <span
                    className={`text-sm font-extrabold tabular-nums bidi-isolate transition-colors ${
                      isComplete ? 'text-[#059669]' : 'text-[#FF7A00]'
                    }`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {progress}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={t.robloxNext.progressAria}
                  dir="ltr"
                  className="relative h-3.5 w-full rounded-full bg-[#ECEFF3] shadow-[inset_0_1px_2px_rgba(17,24,39,0.08)] overflow-hidden"
                >
                  <div
                    className="relative h-full rounded-full transition-[width,background] duration-200 ease-out overflow-hidden"
                    style={{
                      width: `${progress}%`,
                      background: isComplete
                        ? 'linear-gradient(90deg, #22C55E 0%, #059669 100%)'
                        : 'linear-gradient(90deg, #FF8A1A 0%, #FF6B00 65%, #EF4444 100%)',
                    }}
                  >
                    {!isComplete && (
                      <span
                        aria-hidden="true"
                        className="progress-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Sequential Checklist */}
              <ul className="divide-y divide-[#F3F4F6]" aria-live="polite">
                {ROBLOX_PROGRESS_STEPS.map((step, index) => {
                  const prevThreshold =
                    index === 0 ? 0 : ROBLOX_PROGRESS_STEPS[index - 1].threshold;
                  const stepDone = progress >= step.threshold;
                  const stepActive = !stepDone && progress >= prevThreshold;
                  const copy = t.robloxNext.steps[step.id];

                  return (
                    <li
                      key={step.id}
                      className="flex items-center gap-3.5 py-3.5 first:pt-1 last:pb-1"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                          stepDone
                            ? 'bg-[#DCFCE7] text-[#16A34A] border border-[#22C55E]/40'
                            : stepActive
                              ? 'bg-[#FFF7ED] text-[#FF7A00] border border-[#FF7A00]'
                              : 'bg-[#F9FAFB] text-[#6B7280] border border-[#E5E7EB]'
                        }`}
                      >
                        {stepDone ? (
                          <Check className="h-4.5 w-4.5" strokeWidth={2.5} />
                        ) : stepActive ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <span
                            className="text-xs font-bold tabular-nums bidi-isolate"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {index + 1}
                          </span>
                        )}
                      </span>

                      <div className="min-w-0 flex-1 text-start">
                        <p
                          className={`text-sm font-semibold transition-colors ${
                            stepDone
                              ? 'text-[#059669]'
                              : stepActive
                                ? 'text-[#FF7A00]'
                                : 'text-[#6B7280]'
                          }`}
                        >
                          {copy.title}
                        </p>
                        <p className="text-xs text-[#6B7280] leading-snug">
                          {copy.description}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 text-[11px] font-semibold whitespace-nowrap ${
                          stepDone
                            ? 'text-[#059669]'
                            : stepActive
                              ? 'text-[#FF7A00]'
                              : 'text-[#6B7280]'
                        }`}
                      >
                        {stepDone
                          ? t.robloxNext.statusDone
                          : stepActive
                            ? t.robloxNext.statusActive
                            : t.robloxNext.statusPending}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Final CTA */}
              {isComplete ? (
                <div className="pt-2 space-y-2.5">
                  <a
                    href={game.destinationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('outbound_offer_click', {
                        game_slug: game.slug,
                        platform: selection.platformId,
                        bundle_id: selection.packageId,
                        bundle_amount: selection.packageAmount,
                        destination_domain: getSafeHostname(game.destinationUrl),
                      })
                    }
                    className="group w-full min-h-[54px] flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#16A34A] to-[#059669] hover:from-[#15803D] hover:to-[#047857] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] text-white text-base font-bold tracking-tight transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_26px_rgba(5,150,105,0.3)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_16px_32px_rgba(5,150,105,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
                  >
                    <span>{t.robloxNext.continueToOffer}</span>
                    <ForwardArrow className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </a>
                  <p className="text-center text-xs text-[#6B7280]">
                    {t.robloxNext.newTabHint}
                  </p>
                </div>
              ) : (
                <div className="pt-2 text-center">
                  <span className="inline-block text-xs font-medium text-[#6B7280]">
                    {t.robloxNext.waitHint}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
