import { ACTIVITY_TYPES, ActivityType } from './types';
import { isValidDateString, todayISO } from './dates';

export interface EntryDraft {
  date: string;
  activity: string;
  minutes: string;
  energy: number | null;
}

export type FieldName = 'date' | 'activity' | 'minutes' | 'energy';
export type FieldErrors = Partial<Record<FieldName, string>>;

export function emptyDraft(): EntryDraft {
  return { date: '', activity: '', minutes: '', energy: null };
}

export function draftFromEntry(entry: {
  date: string;
  activity: ActivityType;
  minutes: number;
  energy: number;
}): EntryDraft {
  return {
    date: entry.date,
    activity: entry.activity,
    minutes: String(entry.minutes),
    energy: entry.energy,
  };
}

export function validateDraft(draft: EntryDraft): FieldErrors {
  const errors: FieldErrors = {};

  if (draft.date === '') {
    errors.date = 'Date is required.';
  } else if (!isValidDateString(draft.date)) {
    errors.date = 'Enter a real calendar date.';
  } else if (draft.date > todayISO()) {
    errors.date = 'Date cannot be in the future.';
  }

  if (draft.activity === '') {
    errors.activity = 'Choose an activity.';
  } else if (!ACTIVITY_TYPES.includes(draft.activity as ActivityType)) {
    errors.activity = 'Choose a valid activity.';
  }

  const minutesRaw = draft.minutes.trim();
  if (minutesRaw === '') {
    errors.minutes = 'Minutes is required.';
  } else {
    const n = Number(minutesRaw);
    if (!Number.isFinite(n) || n <= 0) {
      errors.minutes = 'Minutes must be a positive number.';
    }
  }

  if (draft.energy === null) {
    errors.energy = 'Pick an energy rating from 1 to 5.';
  } else if (draft.energy < 1 || draft.energy > 5) {
    errors.energy = 'Energy must be between 1 and 5.';
  }

  return errors;
}
