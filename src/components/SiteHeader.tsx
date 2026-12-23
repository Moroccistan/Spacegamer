import { Link } from 'react-router-dom';
import { trackEvent } from '../config/analytics';
import { interpolate, useI18n } from '../i18n';
import { LanguageSelector } from './LanguageSelector';

interface SiteHeaderProps {
  primaryGameRoute?: string;
  primaryGameTitle?: string;
}

export function SiteHeader({
  primaryGameRoute = '/roblox',
  primaryGameTitle = 'Roblox',
}: SiteHeaderProps) {
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-30 w-full bg-[#FFFFFF] border-b border-[#E5E7EB] shadow-[0_1px_8px_rgba(17,24,39,0.03)]">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2.5 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          className="text-lg font-extrabold tracking-tight text-[#111827] whitespace-nowrap shrink-0 bidi-isolate"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Spacestan
        </Link>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#6B7280]"
        >
          <a
            href="#trending"
            onClick={() =>
              trackEvent('nav_click', { destination: 'trending', source: 'header_nav' })
            }
            className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.trending}
          </a>
          <a
            href="#how-it-works"
            onClick={() =>
              trackEvent('nav_click', { destination: 'how_it_works', source: 'header_nav' })
            }
            className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.howItWorks}
          </a>
          <Link
            to={primaryGameRoute}
            onClick={() =>
              trackEvent('select_game', {
                game_slug: primaryGameRoute.replace(/^\//, ''),
                game_title: primaryGameTitle,
                source: 'header_nav',
              })
            }
            className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 bidi-isolate"
          >
            {primaryGameTitle}
          </Link>
        </nav>

        {/* Zone 3: Language selector & primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSelector />
          <Link
            to={primaryGameRoute}
            onClick={() =>
              trackEvent('select_game', {
                game_slug: primaryGameRoute.replace(/^\//, ''),
                game_title: primaryGameTitle,
                source: 'header_cta',
              })
            }
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-[#FF8A1A] to-[#FF6A00] hover:from-[#FF7F0A] hover:to-[#F26000] px-3 sm:px-4 py-2 min-h-[40px] text-xs font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_16px_rgba(255,115,0,0.24)] transition-all whitespace-nowrap shrink-0"
          >
            {interpolate(t.common.openGame, { game: primaryGameTitle })}
          </Link>
        </div>
      </div>
    </header>
  );
}
