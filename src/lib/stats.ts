import { ACTIVITY_TYPES, ActivityEntry, ActivityType } from './types';
import { daysAgoISO, todayISO } from './dates';

export interface WeekStats {
  totalMinutes: number;
  activeDays: number;
  byActivity: { type: ActivityType; minutes: number }[];
}

// "This week" = today plus the 6 prior days.
export function computeWeekStats(entries: ActivityEntry[]): WeekStats {
  const start = daysAgoISO(6);
  const end = todayISO();
  const recent = entries.filter((e) => e.date >= start && e.date <= end);
  const byActivity = ACTIVITY_TYPES.map((type) => ({
    type,
    minutes: recent
      .filter((e) => e.activity === type)
      .reduce((sum, e) => sum + e.minutes, 0),
  }));
  return {
    totalMinutes: recent.reduce((sum, e) => sum + e.minutes, 0),
    activeDays: new Set(recent.map((e) => e.date)).size,
    byActivity,
  };
}

export type AlertKind = 'inactive' | 'short' | 'congrats';

export interface SmartAlert {
  kind: AlertKind;
  message: string;
  remaining: number;
}

export function computeAlert(entries: ActivityEntry[], goal: number): SmartAlert {
  const remaining = Math.max(0, goal - computeWeekStats(entries).totalMinutes);

  if (entries.length === 0) {
    return {
      kind: 'short',
      message: `You're ${goal} minutes short of this week's goal.`,
      remaining,
    };
  }

  const cutoff = daysAgoISO(2); // today plus the two prior days = last 3 days
  const activeInLast3Days = entries.some((e) => e.date >= cutoff);
  if (!activeInLast3Days) {
    return {
      kind: 'inactive',
      message: 'No activity logged for 3 days. Time to move!',
      remaining,
    };
  }

  if (remaining > 0) {
    return {
      kind: 'short',
      message: `You're ${remaining} minutes short of this week's goal.`,
      remaining,
    };
  }

  return {
    kind: 'congrats',
    message: 'Goal met! You hit your weekly active-minutes target.',
    remaining: 0,
  };
}
