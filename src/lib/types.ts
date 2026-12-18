export const ACTIVITY_TYPES = ['Walking', 'Cycling', 'Sports', 'Running', 'Yoga'] as const;

export type ActivityType = (typeof ACTIVITY_TYPES)[number];

export interface ActivityEntry {
  id: string;
  date: string; // YYYY-MM-DD
  activity: ActivityType;
  minutes: number;
  energy: number; // 1-5
}

export interface EntryValues {
  date: string;
  activity: ActivityType;
  minutes: number;
  energy: number;
}
