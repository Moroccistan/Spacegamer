import type { ComponentType } from 'react';

export interface GameEntry {
  id: string;
  slug: string;
  title: string;
  category: string;
  badge: string;
  icon: string;
  route: string;
  nextRoute: string;
  destinationUrl: string;
  themeColor: string;
  featured: boolean;
}

export type PlatformId = 'android' | 'iphone' | 'pc';

export interface RobloxPlatform {
  id: PlatformId;
  label: string;
  subtitle: string;
}

export interface RobloxPackageOption {
  id: string;
  amount: string;
  label: string;
  description: string;
  badge?: 'Popular' | 'Fast';
}

export interface RobloxSelection {
  username: string;
  platformId: PlatformId;
  platformLabel: string;
  packageId: string;
  packageAmount: string;
  packageLabel: string;
  savedAt: string;
}

export interface GamePageProps {
  game: GameEntry;
}

export interface GameRegistryItem {
  MainPage: ComponentType<GamePageProps>;
  NextPage: ComponentType<GamePageProps>;
}
