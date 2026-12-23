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
          throw new Error('Unable to load games right now. Please try again shortly.');
        }
        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Unable to load games right now. Please try again shortly.');
        }
        setGames(data as GameEntry[]);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError('Unable to load games right now. Please try again shortly.');
      } finally {
        setLoading(false);
      }
    }

    loadGames();
    return () => controller.abort();
  }, []);

  return { games, loading, error };
}
