import type { PlatformId } from '../../../types/game';
import type { TranslationDict } from '../../../i18n';

export const ROBLOX_STORAGE_KEY = 'spacestan_roblox_selection';

export interface RobloxPlatformConfig {
  id: PlatformId;
  label: string;
}

export const ROBLOX_PLATFORMS: RobloxPlatformConfig[] = [
  { id: 'android', label: 'Android' },
  { id: 'iphone', label: 'iPhone' },
  { id: 'pc', label: 'PC' },
];

export type RobloxPackageId = keyof TranslationDict['roblox']['packages'];

export interface RobloxPackageConfig {
  id: RobloxPackageId;
  amount: string;
  badge?: 'Popular' | 'Fast';
}

export const ROBLOX_PACKAGES: RobloxPackageConfig[] = [
  { id: 'rbx-10000', amount: '24,000', badge: 'Popular' },
  { id: 'rbx-4500', amount: '11,000', badge: 'Fast' },
  { id: 'rbx-1700', amount: '5,250' },
  { id: 'rbx-800', amount: '3,625' },
  { id: 'rbx-400', amount: '2,000' },
];

export const DEFAULT_ROBLOX_PACKAGE_ID: RobloxPackageId = 'rbx-10000';

export type ProgressStepId = keyof TranslationDict['robloxNext']['steps'];

export interface ProgressStepConfig {
  id: ProgressStepId;
  threshold: number;
}

export const ROBLOX_PROGRESS_STEPS: ProgressStepConfig[] = [
  { id: 'save', threshold: 25 },
  { id: 'prepare', threshold: 55 },
  { id: 'verify', threshold: 85 },
  { id: 'ready', threshold: 100 },
];

export type FaqId = keyof TranslationDict['roblox']['faqs'];

export const ROBLOX_FAQ_IDS: FaqId[] = [
  'how-it-works',
  'which-username',
  'change-selection',
  'data-privacy',
];
