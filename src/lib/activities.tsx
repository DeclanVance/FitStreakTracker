import { Bike, Flower2, Footprints, Trophy, Zap, type LucideIcon } from 'lucide-react';
import type { ActivityType } from './types';

export const ACTIVITY_META: Record<
  ActivityType,
  { icon: LucideIcon; text: string; bg: string; bar: string }
> = {
  Walking: {
    icon: Footprints,
    text: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-100 dark:bg-emerald-500/15',
    bar: 'bg-emerald-500',
  },
  Cycling: {
    icon: Bike,
    text: 'text-sky-600 dark:text-sky-400',
    bg: 'bg-sky-100 dark:bg-sky-500/15',
    bar: 'bg-sky-500',
  },
  Sports: {
    icon: Trophy,
    text: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-100 dark:bg-amber-500/15',
    bar: 'bg-amber-500',
  },
  Running: {
    icon: Zap,
    text: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-100 dark:bg-rose-500/15',
    bar: 'bg-rose-500',
  },
  Yoga: {
    icon: Flower2,
    text: 'text-teal-600 dark:text-teal-400',
    bg: 'bg-teal-100 dark:bg-teal-500/15',
    bar: 'bg-teal-500',
  },
};
