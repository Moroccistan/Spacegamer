import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass, Layers, ShieldCheck, Zap } from 'lucide-react';
import { GameIcon } from '../components/GameIcon';
import { SiteHeader } from '../components/SiteHeader';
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

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] flex flex-col">
      <SiteHeader
        primaryGameRoute={featuredGame?.route ?? '/roblox'}
        primaryGameTitle={featuredGame?.title ?? 'Roblox'}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        {/* Top Horizontal Trending Games Rail */}
        <section id="trending" aria-labelledby="trending-heading">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <h2
                id="trending-heading"
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#111827]"
              >
                {t.home.trendingTitle}
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                {t.home.trendingSubtitle}
              </p>
            </div>
            <span className="text-xs font-medium text-[#6B7280] tabular-nums whitespace-nowrap">
              {loading ? '...' : gamesCountLabel}
            </span>
          </div>

          {loading ? (
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {[1, 2].map((key) => (
                <div
                  key={key}
                  className="shrink-0 w-72 h-28 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] p-4 animate-pulse"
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
            <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar">
              {games.map((game) => (
                <Link
                  key={game.id}
                  to={game.route}
                  className="group snap-start shrink-0 w-[290px] sm:w-[320px] flex items-center justify-between gap-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#FF7A00] p-4 shadow-[0_6px_24px_rgba(17,24,39,0.04)] hover:shadow-[0_10px_28px_rgba(255,122,0,0.12)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <GameIcon
                      src={game.icon}
                      alt={game.title}
                      themeColor={game.themeColor}
                      size="lg"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-base font-bold text-[#111827] truncate bidi-isolate"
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
                        <span className="text-[#FF7A00] font-medium">
                          {t.common.directEntry}
                        </span>
                      </p>
                    </div>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F9FAFB] text-[#6B7280] group-hover:bg-[#FFF7ED] group-hover:text-[#FF7A00] transition-colors">
                    <ForwardArrow className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Clean Split Hero Showcase */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] shadow-[0_10px_30px_rgba(17,24,39,0.04)] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#059669] mb-3">
                {t.home.heroEyebrow}
              </p>
              <h1
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] leading-[1.2]"
                style={{ textWrap: 'balance' }}
              >
                {t.home.heroTitle}
              </h1>
              <p className="mt-4 text-base text-[#6B7280] leading-relaxed max-w-prose">
                {t.home.heroSubtitle}
              </p>
            </div>

            {featuredGame && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={featuredGame.route}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#FF7A00] hover:bg-[#FF6B00] px-6 text-sm font-bold text-white shadow-[0_10px_22px_rgba(255,122,0,0.26)] transition-all whitespace-nowrap"
                >
                  <span>
                    {interpolate(t.home.startWith, { game: featuredGame.title })}
                  </span>
                  <ForwardArrow className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-[48px] items-center justify-center px-3 text-sm font-semibold text-[#6B7280] hover:text-[#111827] transition-colors whitespace-nowrap"
                >
                  {t.home.exploreHow}
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#E5E7EB] bg-[#FFFFFF] shadow-[0_10px_30px_rgba(17,24,39,0.04)] min-h-[260px]">
            {heroImgFailed ? (
              <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center bg-[#F9FAFB] text-[#6B7280] p-8 text-center">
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
                className="w-full h-full object-cover min-h-[260px]"
              />
            )}
          </div>
        </section>

        {/* Architecture & Experience Highlights */}
        <section
          id="how-it-works"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-[#E5E7EB]"
        >
          <div className="pt-4">
            <Zap className="h-5 w-5 text-[#FF7A00] mb-3" strokeWidth={2} />
            <h3 className="text-base font-bold text-[#111827]">
              {t.home.feature1Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed">
              {t.home.feature1Body}
            </p>
          </div>

          <div className="pt-4">
            <Layers className="h-5 w-5 text-[#059669] mb-3" strokeWidth={2} />
            <h3 className="text-base font-bold text-[#111827]">
              {t.home.feature2Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed">
              {t.home.feature2Body}
            </p>
          </div>

          <div className="pt-4">
            <ShieldCheck className="h-5 w-5 text-[#059669] mb-3" strokeWidth={2} />
            <h3 className="text-base font-bold text-[#111827]">
              {t.home.feature3Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed">
              {t.home.feature3Body}
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E7EB] bg-[#FFFFFF] mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7280]">
          <p className="font-medium text-[#111827] bidi-isolate">
            Spacestan Games Hub
          </p>
          <p>{t.home.footerTagline}</p>
        </div>
      </footer>
    </div>
  );
}
