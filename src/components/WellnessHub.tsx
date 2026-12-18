import { useState } from 'react';
import { ChevronDown, Heart, LayoutGrid } from 'lucide-react';
import SleepTracker from './wellness/SleepTracker';
import PeriodTracker from './wellness/PeriodTracker';
import MoodCheckIn from './wellness/MoodCheckIn';
import MealLog from './wellness/MealLog';
import YogaGuide from './wellness/YogaGuide';
import DoodlePad from './wellness/DoodlePad';

const TABS = [
  { id: 'sleep', label: 'Sleep' },
  { id: 'period', label: 'Period' },
  { id: 'mood', label: 'Mood' },
  { id: 'meals', label: 'Meals' },
  { id: 'yoga', label: 'Yoga' },
  { id: 'doodle', label: 'Doodle' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function WellnessHub() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<TabId>('sleep');

  return (
    <section className="rounded-2xl border border-line bg-surface shadow-sm" aria-label="Wellness Hub">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-14 w-full items-center justify-between gap-3 px-5 py-3 text-left sm:px-6"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft">
            <Heart className="h-5 w-5 text-accent" />
          </span>
          <span>
            <span className="block font-semibold text-ink">Wellness Hub</span>
            <span className="block text-xs text-ink-faint">
              Sleep, period, mood, meals, yoga, and doodle tools
            </span>
          </span>
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-ink-faint transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="border-t border-line px-5 pb-5 pt-4 sm:px-6">
          <div
            role="tablist"
            aria-label="Wellness tools"
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1"
          >
            <LayoutGrid className="mt-2.5 hidden h-4 w-4 shrink-0 text-ink-faint sm:block" aria-hidden="true" />
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`min-h-11 shrink-0 rounded-xl px-4 text-sm font-semibold transition ${
                  tab === t.id
                    ? 'bg-accent text-accent-text'
                    : 'bg-surface-2 text-ink-soft hover:bg-accent-soft hover:text-accent-text'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="mt-4">
            {tab === 'sleep' && <SleepTracker />}
            {tab === 'period' && <PeriodTracker />}
            {tab === 'mood' && <MoodCheckIn />}
            {tab === 'meals' && <MealLog />}
            {tab === 'yoga' && <YogaGuide />}
            {tab === 'doodle' && <DoodlePad />}
          </div>
        </div>
      )}
    </section>
  );
}
