import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass, Layers, ShieldCheck, Zap } from 'lucide-react';
import { GameIcon } from '../components/GameIcon';
import { SiteHeader } from '../components/SiteHeader';
import { trackEvent } from '../config/analytics';
import { useGames } from '../hooks/useGames';
import { interpolate, useI18n } from '../i18n';

const HERO_IMAGE = '/src/assets/images/portal_hero_gaming_1797989971932.jpg';

export function HomePage() {
  const { games, loading, error } = useGames();
  const { t, isRTL } = useI18n();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const featuredGame = games.find((g) => g.featured) ?? games[0];
  const ForwardArrow = isRTL ? ArrowLeft : ArrowRight;

  const gamesCountLabel =
    games.length === 1
      ? interpolate(t.common.gamesAvailableSingular, { count: games.length })
      : interpolate(t.common.gamesAvailablePlural, { count: games.length });

  const isSingleGame = games.length === 1;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] flex flex-col">
      <SiteHeader
        primaryGameRoute={featuredGame?.route ?? '/roblox'}
        primaryGameTitle={featuredGame?.title ?? 'Roblox'}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 sm:space-y-10">
        {/* Top Horizontal Trending Games Rail */}
        <section id="trending" aria-labelledby="trending-heading">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div className="min-w-0">
              <h2
                id="trending-heading"
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111827]"
              >
                {t.home.trendingTitle}
              </h2>
              <p className="mt-1 text-sm text-[#6B7280] leading-snug">
                {t.home.trendingSubtitle}
              </p>
            </div>
            <span className="text-xs font-semibold text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
              {loading ? '...' : gamesCountLabel}
            </span>
          </div>

          {loading ? (
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {[1, 2].map((key) => (
                <div
                  key={key}
                  className="shrink-0 w-72 h-24 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] p-4 animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl bg-[#FEF2F2] border border-[#DC2626]/20 px-5 py-4 text-sm text-[#DC2626]"
            >
              {error}
            </div>
          ) : games.length === 0 ? (
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] px-5 py-8 text-center text-sm text-[#6B7280]">
              {t.home.emptyGames}
            </div>
          ) : (
            <div
              className={
                isSingleGame
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
                  : 'flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar'
              }
            >
              {games.map((game) => (
                <Link
                  key={game.id}
                  to={game.route}
                  onClick={() =>
                    trackEvent('select_game', {
                      game_slug: game.slug,
                      game_title: game.title,
                      source: 'trending_card',
                    })
                  }
                  className={`group flex items-center justify-between gap-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#FF7A00] p-4 shadow-[0_8px_24px_rgba(17,24,39,0.05)] hover:shadow-[0_12px_28px_rgba(255,122,0,0.14)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] ${
                    isSingleGame
                      ? 'w-full'
                      : 'snap-start shrink-0 w-[84vw] max-w-[330px]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <GameIcon
                      src={game.icon}
                      alt={game.title}
                      themeColor={game.themeColor}
                      size="lg"
                      className="drop-shadow-[0_6px_14px_rgba(37,99,235,0.22)] transition-transform duration-200 group-hover:scale-105"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-base font-extrabold text-[#111827] truncate bidi-isolate"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {game.title}
                        </span>
                        {game.badge && (
                          <span className="shrink-0 inline-flex items-center rounded-md bg-[#DCFCE7] border border-[#22C55E] px-2 py-0.5 text-[10px] font-bold text-[#059669] leading-none whitespace-nowrap bidi-isolate">
                            {game.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#6B7280] flex items-center gap-1.5">
                        <span className="bidi-isolate">{game.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#FF7A00] font-semibold">
                          {t.common.directEntry}
                        </span>
                      </p>
                    </div>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F9FAFB] text-[#6B7280] group-hover:bg-[#FF7A00] group-hover:text-white transition-colors duration-200">
                    <ForwardArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Refined Split Hero Showcase */}
        <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] shadow-[0_12px_36px_rgba(17,24,39,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-9 lg:p-11 flex flex-col justify-center">
            <p className="text-xs font-bold text-[#059669] mb-2.5">
              {t.home.heroEyebrow}
            </p>
            <h1
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111827] leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              {t.home.heroTitle}
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-[#6B7280] leading-relaxed max-w-prose">
              {t.home.heroSubtitle}
            </p>

            {featuredGame && (
              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  to={featuredGame.route}
                  onClick={() =>
                    trackEvent('select_game', {
                      game_slug: featuredGame.slug,
                      game_title: featuredGame.title,
                      source: 'hero_cta',
                    })
                  }
                  className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#FF8A1A] to-[#FF6A00] hover:from-[#FF7F0A] hover:to-[#F26000] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] px-6 text-sm font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_22px_rgba(255,115,0,0.28)] transition-all duration-200 whitespace-nowrap"
                >
                  <span>
                    {interpolate(t.home.startWith, { game: featuredGame.title })}
                  </span>
                  <ForwardArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
                <a
                  href="#how-it-works"
                  onClick={() =>
                    trackEvent('nav_click', { destination: 'how_it_works', source: 'hero_secondary' })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl px-4 text-sm font-semibold text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB] transition-colors whitespace-nowrap"
                >
                  {t.home.exploreHow}
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 relative overflow-hidden bg-[#F9FAFB] aspect-[16/10] lg:aspect-auto lg:min-h-[340px]">
            {heroImgFailed ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#F9FAFB] text-[#6B7280] p-8 text-center">
                <Compass className="h-12 w-12 text-[#FF7A00] mb-3" strokeWidth={1.6} />
                <p className="text-sm font-semibold text-[#111827] bidi-isolate">
                  Spacestan Games Hub
                </p>
                <p className="mt-1 text-xs text-[#6B7280]">
                  {t.home.heroFallbackSubtitle}
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMAGE}
                alt="Geometric gaming blocks and wireless controller on a light studio surface"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            )}
          </div>
        </section>

        {/* Clean Highlight Cards */}
        <section
          id="how-it-works"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] p-5 sm:p-6 shadow-[0_6px_20px_rgba(17,24,39,0.03)]">
            <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#FF7A00]">
              <Zap className="h-5 w-5" strokeWidth={2} />
            </div>
            <h3 className="text-base font-bold text-[#111827]">
              {t.home.feature1Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed">
              {t.home.feature1Body}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] p-5 sm:p-6 shadow-[0_6px_20px_rgba(17,24,39,0.03)]">
            <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
              <Layers className="h-5 w-5" strokeWidth={2} />
            </div>
            <h3 className="text-base font-bold text-[#111827]">
              {t.home.feature2Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed">
              {t.home.feature2Body}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] p-5 sm:p-6 shadow-[0_6px_20px_rgba(17,24,39,0.03)]">
            <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#059669]">
              <ShieldCheck className="h-5 w-5" strokeWidth={2} />
            </div>
            <h3 className="text-base font-bold text-[#111827]">
              {t.home.feature3Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed">
              {t.home.feature3Body}
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E7EB] bg-[#FFFFFF] mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B7280]">
          <p className="font-semibold text-[#111827] bidi-isolate">
            Spacestan Games Hub
          </p>
          <p>{t.home.footerTagline}</p>
        </div>
      </footer>
    </div>
  );
}
