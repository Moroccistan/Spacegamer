import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, X } from 'lucide-react';
import { SUPPORTED_LANGUAGES, useI18n } from '../i18n';

interface LanguageSelectorProps {
  className?: string;
}

export function LanguageSelector({ className = '' }: LanguageSelectorProps) {
  const { language, setLanguage, currentMeta, t } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.common.selectLanguage}
        className="inline-flex items-center gap-1.5 min-h-[40px] rounded-xl bg-[#F9FAFB] hover:bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#FF7A00]/60 px-2.5 sm:px-3 text-xs font-bold text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
      >
        <Globe className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
        <span
          className="bidi-isolate tracking-wide"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {currentMeta.shortCode}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#6B7280] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <>
          {/* Mobile backdrop for clean tap-outside dismissal */}
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="sm:hidden fixed inset-0 z-40 bg-[#111827]/25 backdrop-blur-[1px]"
          />

          {/* Centered sheet on mobile, anchored dropdown on desktop */}
          <div
            role="listbox"
            aria-label={t.common.selectLanguage}
            className="fixed inset-x-3 top-[72px] mx-auto max-w-[400px] z-50 sm:absolute sm:inset-x-auto sm:top-full sm:end-0 sm:mx-0 sm:mt-2 sm:w-[370px] sm:max-w-none rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] shadow-[0_20px_50px_rgba(17,24,39,0.18)] overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-[#F3F4F6] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-[#FF7A00] shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold text-[#111827]">
                  {t.common.selectLanguage}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center rounded-md bg-[#F3F4F6] px-2 py-0.5 text-[11px] font-bold text-[#6B7280] tabular-nums bidi-isolate"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {SUPPORTED_LANGUAGES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="sm:hidden flex h-7 w-7 items-center justify-center rounded-lg bg-[#F9FAFB] text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 p-2.5 max-h-[min(62vh,340px)] overflow-y-auto">
              {SUPPORTED_LANGUAGES.map((item) => {
                const isSelected = item.code === language;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setLanguage(item.code);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between gap-1.5 rounded-xl px-2.5 py-2.5 min-h-[44px] text-start transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] ${
                      isSelected
                        ? 'bg-[#FFF7ED] border border-[#FF7A00] text-[#111827]'
                        : 'bg-[#F9FAFB] border border-transparent text-[#111827] hover:bg-[#F3F4F6]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`shrink-0 inline-flex items-center justify-center rounded-md px-1.5 py-0.5 text-[10px] font-bold leading-none bidi-isolate ${
                          isSelected
                            ? 'bg-[#FF7A00] text-white'
                            : 'bg-[#FFFFFF] border border-[#E5E7EB] text-[#6B7280]'
                        }`}
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.shortCode}
                      </span>
                      <span
                        dir={item.dir}
                        className="text-xs font-semibold truncate"
                      >
                        {item.nativeName}
                      </span>
                    </div>

                    {isSelected && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#FF7A00]"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
