import { useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useGames } from '../hooks/useGames';
import { useI18n } from '../i18n';
import { GAME_REGISTRY } from './games/registry';
import { NotFoundPage } from './NotFoundPage';

interface GameRouteResolverProps {
  step: 'main' | 'next';
}

export function GameRouteResolver({ step }: GameRouteResolverProps) {
  const { slug } = useParams<{ slug: string }>();
  const { games, loading, error } = useGames();
  const { t } = useI18n();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex flex-col items-center justify-center gap-3 text-[#6B7280]">
        <Loader2 className="h-7 w-7 animate-spin text-[#FF7A00]" />
        <p className="text-sm font-medium">{t.common.loadingGame}</p>
      </div>
    );
  }

  if (error) {
    return (
      <NotFoundPage
        title={t.common.loadErrorTitle}
        description={error}
      />
    );
  }

  const normalizedSlug = (slug ?? '').toLowerCase();
  const game = games.find((item) => item.slug.toLowerCase() === normalizedSlug);
  const registryItem = GAME_REGISTRY[normalizedSlug];

  if (!game || !registryItem) {
    return <NotFoundPage />;
  }

  const TargetComponent =
    step === 'next' ? registryItem.NextPage : registryItem.MainPage;

  return <TargetComponent game={game} />;
}
