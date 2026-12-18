import { isValidDateString } from './dates';
import { isValidId, loadList, saveList } from './wellnessStorage';

const SLEEP_KEY = 'fitstreak.wellness.sleep.v1';
const PERIOD_KEY = 'fitstreak.wellness.period.v1';
const MOOD_KEY = 'fitstreak.wellness.mood.v1';
const MEALS_KEY = 'fitstreak.wellness.meals.v1';
const DOODLE_KEY = 'fitstreak.wellness.doodles.v1';

export interface SleepEntry {
  id: string;
  date: string;
  hours: number;
}

export interface PeriodEntry {
  id: string;
  startDate: string;
  endDate: string | null;
  note: string;
}

export type MoodLevel = 'Great' | 'Good' | 'Okay' | 'Low' | 'Stressed';
export const MOOD_LEVELS: MoodLevel[] = ['Great', 'Good', 'Okay', 'Low', 'Stressed'];

export interface MoodEntry {
  id: string;
  date: string;
  mood: MoodLevel;
  anxiety: number | null;
  note: string;
}

export type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
export const MEAL_TYPES: MealType[] = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

export interface MealEntry {
  id: string;
  date: string;
  meal: MealType;
  description: string;
}

export interface DoodleImage {
  id: string;
  dataUrl: string;
  createdAt: string;
}

function sanitizeSleep(item: Record<string, unknown>): SleepEntry | null {
  const hours = Number(item.hours);
  if (!isValidId(item.id) || typeof item.date !== 'string' || !isValidDateString(item.date)) return null;
  if (!Number.isFinite(hours) || hours < 0.5 || hours > 24) return null;
  return { id: item.id, date: item.date, hours };
}

function sanitizePeriod(item: Record<string, unknown>): PeriodEntry | null {
  if (!isValidId(item.id)) return null;
  const startDate = item.startDate;
  const endDate = item.endDate;
  if (typeof startDate !== 'string' || !isValidDateString(startDate)) return null;
  if (endDate !== null && (typeof endDate !== 'string' || !isValidDateString(endDate))) return null;
  if (typeof item.note !== 'string' || item.note.length > 300) return null;
  return { id: item.id, startDate, endDate, note: item.note };
}

function sanitizeMood(item: Record<string, unknown>): MoodEntry | null {
  if (!isValidId(item.id) || typeof item.date !== 'string' || !isValidDateString(item.date)) return null;
  if (typeof item.mood !== 'string' || !MOOD_LEVELS.includes(item.mood as MoodLevel)) return null;
  let anxiety: number | null = null;
  if (item.anxiety !== null && item.anxiety !== undefined) {
    const n = Number(item.anxiety);
    if (!Number.isInteger(n) || n < 1 || n > 5) return null;
    anxiety = n;
  }
  if (typeof item.note !== 'string' || item.note.length > 300) return null;
  return { id: item.id, date: item.date, mood: item.mood as MoodLevel, anxiety, note: item.note };
}

function sanitizeMeal(item: Record<string, unknown>): MealEntry | null {
  if (!isValidId(item.id) || typeof item.date !== 'string' || !isValidDateString(item.date)) return null;
  if (typeof item.meal !== 'string' || !MEAL_TYPES.includes(item.meal as MealType)) return null;
  if (typeof item.description !== 'string' || item.description.length > 300) return null;
  return { id: item.id, date: item.date, meal: item.meal as MealType, description: item.description };
}

function sanitizeDoodle(item: Record<string, unknown>): DoodleImage | null {
  if (!isValidId(item.id)) return null;
  if (typeof item.dataUrl !== 'string' || !item.dataUrl.startsWith('data:image/png;base64,')) return null;
  if (typeof item.createdAt !== 'string' || item.createdAt === '') return null;
  return { id: item.id, dataUrl: item.dataUrl, createdAt: item.createdAt };
}

export const wellnessStore = {
  sleep: {
    load: (): SleepEntry[] => loadList(SLEEP_KEY, sanitizeSleep),
    save: (items: SleepEntry[]): void => saveList(SLEEP_KEY, items),
  },
  period: {
    load: (): PeriodEntry[] => loadList(PERIOD_KEY, sanitizePeriod),
    save: (items: PeriodEntry[]): void => saveList(PERIOD_KEY, items),
  },
  mood: {
    load: (): MoodEntry[] => loadList(MOOD_KEY, sanitizeMood),
    save: (items: MoodEntry[]): void => saveList(MOOD_KEY, items),
  },
  meals: {
    load: (): MealEntry[] => loadList(MEALS_KEY, sanitizeMeal),
    save: (items: MealEntry[]): void => saveList(MEALS_KEY, items),
  },
  doodles: {
    load: (): DoodleImage[] => loadList(DOODLE_KEY, sanitizeDoodle),
    save: (items: DoodleImage[]): void => saveList(DOODLE_KEY, items),
  },
};
