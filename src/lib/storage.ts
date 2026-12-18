import { ActivityType, ACTIVITY_TYPES, ActivityEntry } from './types';
import { isValidDateString } from './dates';

const ENTRIES_KEY = 'fitstreak.entries.v2';
const GOAL_KEY = 'fitstreak.goal.v2';

export const DEFAULT_GOAL = 300;

// Keys used by earlier preview runs; purged on load so old sample data never resurfaces.
const STALE_KEYS = [
  'fitstreak.entries',
  'fitstreak:entries',
  'fitstreak_entries',
  'fitstreak.weeklyGoal',
  'fitstreak.goal',
  'fitstreak:goal',
  'activityEntries',
  'activity-entries',
  'entries',
  'weeklyGoal',
  'weekly-goal',
];

export function purgeStaleData(): void {
  try {
    STALE_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // localStorage unavailable; nothing to purge
  }
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function sanitizeEntry(item: unknown): ActivityEntry | null {
  if (typeof item !== 'object' || item === null) return null;
  const e = item as Record<string, unknown>;
  const minutes = Number(e.minutes);
  const energy = Number(e.energy);
  if (typeof e.id !== 'string' || e.id === '') return null;
  if (typeof e.date !== 'string' || !isValidDateString(e.date)) return null;
  if (!ACTIVITY_TYPES.includes(e.activity as ActivityType)) return null;
  if (!Number.isFinite(minutes) || minutes <= 0) return null;
  if (!Number.isInteger(energy) || energy < 1 || energy > 5) return null;
  return { id: e.id, date: e.date, activity: e.activity as ActivityType, minutes, energy };
}

export function loadEntries(): ActivityEntry[] {
  try {
    const raw = localStorage.getItem(ENTRIES_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(sanitizeEntry)
      .filter((e): e is ActivityEntry => e !== null);
  } catch {
    return [];
  }
}

export function saveEntries(entries: ActivityEntry[]): void {
  try {
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  } catch {
    // storage full or unavailable; app keeps working in memory
  }
}

export function loadGoal(): number {
  try {
    const raw = localStorage.getItem(GOAL_KEY);
    if (raw === null) return DEFAULT_GOAL;
    const n = Number(raw);
    if (Number.isFinite(n) && n > 0) return Math.round(n);
  } catch {
    // ignore
  }
  return DEFAULT_GOAL;
}

export function saveGoal(goal: number): void {
  try {
    localStorage.setItem(GOAL_KEY, String(goal));
  } catch {
    // ignore
  }
}

const THEME_KEY = 'fitstreak.theme.v2';

export const THEMES = ['light', 'dark', 'ocean', 'sunset', 'forest'] as const;

export type Theme = (typeof THEMES)[number];

export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value);
}

export function loadTheme(): Theme {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (isTheme(raw)) return raw;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // ignore
  }
  return 'light';
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}
