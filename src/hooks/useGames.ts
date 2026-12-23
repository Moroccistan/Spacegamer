import { useEffect, useState } from 'react';
import type { GameEntry } from '../types/game';

interface UseGamesResult {
  games: GameEntry[];
  loading: boolean;
  error: string | null;
}

export function useGames(): UseGamesResult {
  const [games, setGames] = useState<GameEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGames() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/data/games.json', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(`تعذّر تحميل قائمة الألعاب (${response.status})`);
        }
        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('صيغة ملف البيانات غير صالحة.');
        }
        setGames(data as GameEntry[]);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'حدث خطأ أثناء تحميل بيانات الألعاب.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadGames();
    return () => controller.abort();
  }, []);

  return { games, loading, error };
}
