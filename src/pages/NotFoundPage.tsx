import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { LanguageSelector } from '../components/LanguageSelector';
import { useI18n } from '../i18n';

interface NotFoundPageProps {
  title?: string;
  description?: string;
}

export function NotFoundPage({ title, description }: NotFoundPageProps) {
  const { t, isRTL } = useI18n();
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] flex flex-col">
      <div className="w-full max-w-2xl mx-auto px-4 pt-5 flex justify-end">
        <LanguageSelector />
      </div>

      <div className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-md bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] shadow-[0_12px_36px_rgba(17,24,39,0.06)] p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#E11D48]">
            <Compass className="h-7 w-7" strokeWidth={1.8} />
          </div>
          <p
            className="text-sm font-extrabold text-[#E11D48] tabular-nums mb-1 bidi-isolate"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            404
          </p>
          <h1 className="text-xl font-bold text-[#111827]">
            {title ?? t.notFound.title}
          </h1>
          <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">
            {description ?? t.notFound.description}
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#FF7A00] hover:bg-[#FF6B00] px-6 text-sm font-bold text-white shadow-[0_8px_20px_rgba(255,122,0,0.26)] transition-colors"
          >
            <BackArrow className="h-4 w-4" />
            <span>{t.common.backToHome}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
