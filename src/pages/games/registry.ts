import type { GameRegistryItem } from '../../types/game';
import { RobloxPage } from './roblox/RobloxPage';
import { RobloxNextPage } from './roblox/RobloxNextPage';

/**
 * Central slug -> game page registry.
 * To add a new game (e.g. `freefire`):
 * 1. Add its entry to `/public/data/games.json`
 * 2. Create `src/pages/games/freefire/FreeFirePage.tsx` and `FreeFireNextPage.tsx`
 * 3. Register `'freefire'` below.
 */
export const GAME_REGISTRY: Record<string, GameRegistryItem> = {
  roblox: {
    MainPage: RobloxPage,
    NextPage: RobloxNextPage,
  },
};
