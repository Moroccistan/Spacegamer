import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Flame,
  HelpCircle,
  Monitor,
  ShieldCheck,
  Smartphone,
  TabletSmartphone,
  User,
  Zap,
} from 'lucide-react';
import robuxLogo from '../../../assets/images/Robux_Logo.webp';
import robuxCoin from '../../../assets/images/Robux_coins_Black.svg.png';
import { LanguageSelector } from '../../../components/LanguageSelector';
import { trackEvent } from '../../../config/analytics';
import { interpolate, useI18n } from '../../../i18n';
import type { GamePageProps, PlatformId, RobloxSelection } from '../../../types/game';
import {
  DEFAULT_ROBLOX_PACKAGE_ID,
  ROBLOX_FAQ_IDS,
  ROBLOX_PACKAGES,
  ROBLOX_PLATFORMS,
  ROBLOX_STORAGE_KEY,
  type FaqId,
  type RobloxPackageId,
} from './data';

function renderPlatformIcon(id: PlatformId, isSelected: boolean) {
  const colorClass = isSelected ? 'text-[#FF7A00]' : 'text-[#6B7280]';
  switch (id) {
    case 'android':
      return <Smartphone className={`h-6 w-6 ${colorClass}`} strokeWidth={1.9} />;
    case 'iphone':
      return (
        <TabletSmartphone className={`h-6 w-6 ${colorClass}`} strokeWidth={1.9} />
      );
    case 'pc':
      return <Monitor className={`h-6 w-6 ${colorClass}`} strokeWidth={1.9} />;
  }
}

export function RobloxPage({ game }: GamePageProps) {
  const navigate = useNavigate();
  const { t, isRTL } = useI18n();
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRTL ? ArrowLeft : ArrowRight;

  const [username, setUsername] = useState<string>(() => {
    try {
      const raw = sessionStorage.getItem(ROBLOX_STORAGE_KEY);
      if (!raw) return '';
      const parsed = JSON.parse(raw) as Partial<RobloxSelection>;
      return parsed.username ?? '';
    } catch {
      return '';
    }
  });
  const [platformId, setPlatformId] = useState<PlatformId>(() => {
    try {
      const raw = sessionStorage.getItem(ROBLOX_STORAGE_KEY);
      if (!raw) return 'android';
      const parsed = JSON.parse(raw) as Partial<RobloxSelection>;
      if (
        parsed.platformId === 'android' ||
        parsed.platformId === 'iphone' ||
        parsed.platformId === 'pc'
      ) {
        return parsed.platformId;
      }
      return 'android';
    } catch {
      return 'android';
    }
  });
  const [packageId, setPackageId] = useState<RobloxPackageId>(() => {
    try {
      const raw = sessionStorage.getItem(ROBLOX_STORAGE_KEY);
      if (!raw) return DEFAULT_ROBLOX_PACKAGE_ID;
      const parsed = JSON.parse(raw) as Partial<RobloxSelection>;
      const match = ROBLOX_PACKAGES.find((pkg) => pkg.id === parsed.packageId);
      return match ? match.id : DEFAULT_ROBLOX_PACKAGE_ID;
    } catch {
      return DEFAULT_ROBLOX_PACKAGE_ID;
    }
  });
  const [errorKey, setErrorKey] = useState<'empty' | 'short' | null>(null);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<FaqId | null>(ROBLOX_FAQ_IDS[0]);

  const selectedPackage =
    ROBLOX_PACKAGES.find((p) => p.id === packageId) ?? ROBLOX_PACKAGES[0];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = username.trim();
    if (!cleaned) {
      setErrorKey('empty');
      trackEvent('form_validation_error', {
        game_slug: game.slug,
        error_type: 'empty',
      });
      return;
    }
    if (cleaned.length < 3) {
      setErrorKey('short');
      trackEvent('form_validation_error', {
        game_slug: game.slug,
        error_type: 'short',
      });
      return;
    }

    const selectedPlatform = ROBLOX_PLATFORMS.find((p) => p.id === platformId)!;

    const payload: RobloxSelection = {
      username: cleaned,
      platformId: selectedPlatform.id,
      platformLabel: selectedPlatform.label,
      packageId: selectedPackage.id,
      packageAmount: selectedPackage.amount,
      packageLabel: t.roblox.packages[selectedPackage.id].label,
      savedAt: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(ROBLOX_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors gracefully
    }

    trackEvent('form_submit', {
      game_slug: game.slug,
      platform: selectedPlatform.id,
      bundle_id: selectedPackage.id,
      bundle_amount: selectedPackage.amount,
    });

    setErrorKey(null);
    navigate(game.nextRoute);
  }

  const errorMessage =
    errorKey === 'empty'
      ? t.roblox.errEmpty
      : errorKey === 'short'
        ? t.roblox.errTooShort
        : null;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] flex flex-col">
      {/* Compact back navigation + language switcher */}
      <header className="w-full max-w-2xl mx-auto px-4 pt-5 pb-2 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] hover:text-[#111827] transition-colors min-h-[44px] whitespace-nowrap"
        >
          <BackArrow className="h-4 w-4 shrink-0" />
          <span>{t.common.backToGames}</span>
        </Link>
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline text-xs font-medium text-[#6B7280] whitespace-nowrap">
            {interpolate(t.common.stepOf, { current: 1, total: 2 })}
          </span>
          <LanguageSelector />
        </div>
      </header>

      <main className="flex-1 w-full max-w-lg mx-auto px-4 pt-2 pb-12">
        <div className="bg-[#FFFFFF] rounded-3xl shadow-[0_14px_44px_rgba(17,24,39,0.08)] border border-[#E5E7EB]/80 overflow-hidden">
          {/* Card Header with Uploaded Roblox Logo */}
          <div className="relative px-6 pt-7 pb-6 text-center border-b border-[#F3F4F6] bg-gradient-to-b from-[#EFF6FF]/65 via-[#FFFFFF] to-[#FFFFFF]">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] border border-[#22C55E] px-3.5 py-1 text-xs font-semibold text-[#059669] mb-5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A] shrink-0" />
              <span>{t.roblox.offerBadge}</span>
            </div>

            <div className="flex justify-center mb-4">
              <div className="relative">
                <img
                  src={robuxLogo}
                  alt={game.title}
                  className="h-20 w-20 sm:h-[88px] sm:w-[88px] object-contain drop-shadow-[0_12px_22px_rgba(37,99,235,0.28)] select-none"
                />
              </div>
            </div>

            <h1
              className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#111827] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              {interpolate(t.roblox.pageTitle, { game: game.title })}
            </h1>
            <p className="mt-2 text-sm text-[#6B7280] leading-relaxed max-w-sm mx-auto">
              {t.roblox.pageSubtitle}
            </p>
          </div>

          {/* Interactive Form */}
          <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-6 space-y-6">
            {/* Step 1: Username */}
            <div>
              <label
                htmlFor="roblox-username"
                className="flex items-center justify-between text-sm font-semibold text-[#111827] mb-2"
              >
                <span className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FEF2F2] text-xs font-bold text-[#E11D48] tabular-nums bidi-isolate">
                    1
                  </span>
                  <span>{t.roblox.stepUsername}</span>
                </span>
                <span className="text-xs font-normal text-[#6B7280]">
                  {t.common.required}
                </span>
              </label>

              <div className="relative">
                <User
                  className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]"
                  aria-hidden="true"
                />
                <input
                  id="roblox-username"
                  type="text"
                  dir="ltr"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errorKey) setErrorKey(null);
                  }}
                  placeholder={t.roblox.usernamePlaceholder}
                  aria-invalid={Boolean(errorMessage)}
                  aria-describedby={errorMessage ? 'username-error' : undefined}
                  className={`w-full min-h-[50px] rounded-2xl bg-[#F9FAFB] ps-10 pe-4 text-sm font-medium text-[#111827] text-start placeholder:text-[#6B7280]/70 transition-all focus:outline-none ${
                    errorMessage
                      ? 'border-[1.5px] border-[#DC2626] bg-[#FEF2F2]/60 focus:ring-2 focus:ring-[#DC2626]/20'
                      : 'border border-[#E5E7EB] focus:border-[#FF7A00] focus:bg-[#FFFFFF] focus:ring-3 focus:ring-[#FF7A00]/12'
                  }`}
                />
              </div>

              {errorMessage && (
                <p
                  id="username-error"
                  role="alert"
                  className="mt-2 flex items-center gap-1.5 rounded-xl bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#DC2626]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </p>
              )}
            </div>

            {/* Step 2: Platform selector */}
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-[#111827] mb-2.5">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FEF2F2] text-xs font-bold text-[#E11D48] tabular-nums bidi-isolate">
                  2
                </span>
                <span>{t.roblox.stepPlatform}</span>
              </p>

              <div
                role="radiogroup"
                aria-label={t.roblox.platformGroupLabel}
                className="grid grid-cols-3 gap-2.5"
              >
                {ROBLOX_PLATFORMS.map((platform) => {
                  const isSelected = platformId === platform.id;
                  return (
                    <button
                      key={platform.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        setPlatformId(platform.id);
                        trackEvent('select_platform', {
                          game_slug: game.slug,
                          platform: platform.id,
                        });
                      }}
                      className={`relative flex flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-3.5 min-h-[88px] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF7ED] border-2 border-[#FF7A00] shadow-[0_0_0_3px_rgba(255,122,0,0.08),0_4px_14px_rgba(255,122,0,0.12)]'
                          : 'bg-[#F9FAFB] border border-[#E5E7EB] hover:border-[#FF7A00]/50 hover:bg-[#FFFFFF]'
                      }`}
                    >
                      {isSelected && (
                        <span
                          className="absolute top-2 end-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF7A00] text-white"
                          aria-hidden="true"
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                      )}
                      {renderPlatformIcon(platform.id, isSelected)}
                      <span
                        className="text-xs font-bold text-[#111827] bidi-isolate"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {platform.label}
                      </span>
                      <span className="text-[11px] text-[#6B7280] leading-none text-center">
                        {t.roblox.platforms[platform.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Clean Robux Coin Amount Cards */}
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-[#111827] mb-2.5">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FEF2F2] text-xs font-bold text-[#E11D48] tabular-nums bidi-isolate">
                  3
                </span>
                <span>{t.roblox.stepPackage}</span>
              </p>

              <div
                role="radiogroup"
                aria-label={t.roblox.packageGroupLabel}
                className="space-y-2.5"
              >
                {ROBLOX_PACKAGES.map((pkg) => {
                  const isSelected = packageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        setPackageId(pkg.id);
                        trackEvent('select_bundle', {
                          game_slug: game.slug,
                          bundle_id: pkg.id,
                          bundle_amount: pkg.amount,
                        });
                      }}
                      className={`group w-full flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 min-h-[60px] text-start transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF7ED] border-2 border-[#FF7A00] shadow-[0_0_0_4px_rgba(255,122,0,0.08),0_6px_16px_rgba(255,122,0,0.12)]'
                          : 'bg-[#F9FAFB] border border-[#E5E7EB] hover:border-[#FF7A00]/50 hover:bg-[#FFFFFF]'
                      }`}
                    >
                      {/* Coin icon + bold Robux amount */}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-150 ${
                            isSelected
                              ? 'scale-105 bg-[#FFFFFF] shadow-[0_2px_8px_rgba(17,24,39,0.08)]'
                              : 'group-hover:scale-105'
                          }`}
                        >
                          <img
                            src={robuxCoin}
                            alt=""
                            aria-hidden="true"
                            className="h-7 w-7 object-contain select-none"
                          />
                        </span>

                        <div className="flex items-baseline gap-1.5 min-w-0">
                          <span
                            className="text-xl font-extrabold tracking-tight text-[#111827] tabular-nums leading-none bidi-isolate"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {pkg.amount}
                          </span>
                          <span className="text-xs font-semibold text-[#6B7280] leading-none bidi-isolate">
                            Robux
                          </span>
                        </div>
                      </div>

                      {/* Trailing badge + active check indicator */}
                      <div className="flex items-center gap-2 shrink-0">
                        {pkg.badge === 'Popular' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-3 py-1 text-[11px] font-bold text-white leading-none whitespace-nowrap shadow-[0_2px_8px_rgba(22,163,74,0.28)] bidi-isolate">
                            <Flame
                              className="h-3 w-3 text-[#FDE047] fill-[#FDE047] shrink-0"
                              aria-hidden="true"
                            />
                            <span>Popular</span>
                          </span>
                        )}
                        {pkg.badge === 'Fast' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-bold text-white leading-none whitespace-nowrap shadow-[0_2px_8px_rgba(37,99,235,0.28)] bidi-isolate">
                            <Zap
                              className="h-3 w-3 text-[#FDE047] fill-[#FDE047] shrink-0"
                              aria-hidden="true"
                            />
                            <span>Fast</span>
                          </span>
                        )}
                        {!pkg.badge && (
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? 'border-[#FF7A00] bg-[#FF7A00] text-white'
                                : 'border-[#D1D5DB] bg-[#FFFFFF]'
                            }`}
                          >
                            {isSelected && (
                              <Check className="h-3 w-3" strokeWidth={3} />
                            )}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="group relative w-full min-h-[56px] flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-[#FF8A1A] to-[#FF6A00] hover:from-[#FF7F0A] hover:to-[#F26000] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] text-white text-base font-bold tracking-tight transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_12px_28px_rgba(255,115,0,0.34)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_16px_34px_rgba(255,107,0,0.42)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] focus-visible:ring-offset-2"
            >
              <span>{t.roblox.continueBtn}</span>
              <ForwardArrow className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </button>
          </form>

          {/* Collapsible FAQ Footer Bar */}
          <div className="border-t border-[#F3F4F6]">
            <button
              type="button"
              onClick={() => {
                const nextOpen = !isFaqOpen;
                setIsFaqOpen(nextOpen);
                trackEvent('faq_toggle', {
                  game_slug: game.slug,
                  section_open: nextOpen,
                });
              }}
              aria-expanded={isFaqOpen}
              className="w-full flex items-center justify-between gap-3 px-6 py-4 min-h-[56px] bg-[#FEF2F2]/75 hover:bg-[#FEF2F2] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5 text-sm font-bold text-[#E11D48]">
                <HelpCircle className="h-4.5 w-4.5 text-[#DC2626] shrink-0" />
                <span>{t.roblox.faqTitle}</span>
              </span>
              <ChevronDown
                className={`h-4.5 w-4.5 text-[#E11D48] shrink-0 transition-transform duration-200 ${
                  isFaqOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isFaqOpen && (
              <div className="px-6 py-4 bg-[#FFFFFF] divide-y divide-[#F3F4F6]">
                {ROBLOX_FAQ_IDS.map((faqId) => {
                  const item = t.roblox.faqs[faqId];
                  const expanded = openFaqId === faqId;
                  return (
                    <div key={faqId} className="py-3 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => {
                          const willExpand = !expanded;
                          setOpenFaqId(willExpand ? faqId : null);
                          trackEvent('faq_item_toggle', {
                            game_slug: game.slug,
                            faq_id: faqId,
                            expanded: willExpand,
                          });
                        }}
                        aria-expanded={expanded}
                        className="w-full flex items-center justify-between gap-3 text-start py-1 text-sm font-semibold text-[#111827] hover:text-[#FF7A00] transition-colors cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                            expanded ? 'rotate-180 text-[#FF7A00]' : ''
                          }`}
                        />
                      </button>
                      {expanded && (
                        <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
