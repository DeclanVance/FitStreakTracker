import { isValidDateString } from './dates';

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable; app keeps working in memory
  }
}

// Generic list persistence: returns [] unless storage holds a valid array of objects.
export function loadList<T>(key: string, sanitize: (item: Record<string, unknown>) => T | null): T[] {
  const parsed = readJson(key);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) => (typeof item === 'object' && item !== null ? sanitize(item as Record<string, unknown>) : null))
    .filter((item): item is T => item !== null);
}

export function saveList<T>(key: string, items: T[]): void {
  writeJson(key, items);
}

export function isValidId(id: unknown): id is string {
  return typeof id === 'string' && id.length > 0;
}

export function isOptionalText(value: unknown, maxLen = 300): value is string | undefined {
  return value === undefined || (typeof value === 'string' && value.length <= maxLen);
}

export { isValidDateString };
