import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'fitstreak_hydration_v1';

interface HydrationData {
  date: string;
  glasses: number;
  goal: number;
}

const getTodayKey = () => new Date().toISOString().split('T')[0];

export const HydrationTracker: React.FC = () => {
  const [data, setData] = useState<HydrationData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: HydrationData = JSON.parse(saved);
        if (parsed.date === getTodayKey()) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return { date: getTodayKey(), glasses: 0, goal: 8 };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addGlass = () =>
    setData((prev) => ({ ...prev, glasses: Math.min(prev.glasses + 1, 30) }));

  const removeGlass = () =>
    setData((prev) => ({ ...prev, glasses: Math.max(prev.glasses - 1, 0) }));

  const resetToday = () =>
    setData((prev) => ({ ...prev, glasses: 0 }));

  const updateGoal = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, Math.min(20, Number(e.target.value) || 8));
    setData((prev) => ({ ...prev, goal: value }));
  };

  const progress = Math.min(100, Math.round((data.glasses / data.goal) * 100));

  return (
    <div className="rounded-2xl border border-current/15 p-5 shadow-sm bg-white/5 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {/* Cute SVG Water Droplet */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M16 3C16 3 6 14 6 20C6 25.5228 10.4772 30 16 30C21.5228 30 26 25.5228 26 20C26 14 16 3 16 3Z"
              className="fill-sky-400/90"
            />
            <circle cx="12.5" cy="19.5" r="1.3" className="fill-slate-900" />
            <circle cx="19.5" cy="19.5" r="1.3" className="fill-slate-900" />
            <path
              d="M13 23C14 24.3 18 24.3 19 23"
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <h3 className="text-lg font-bold leading-tight">Hydration</h3>
            <p className="text-xs opacity-70">Today&apos;s water intake</p>
          </div>
        </div>
        <span className="text-sm font-semibold px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300">
          {progress}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-3 rounded-full bg-current/10 overflow-hidden mb-4">
        <div
          className="h-full rounded-full bg-sky-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Counter */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <div className="text-3xl font-extrabold">
            {data.glasses}{' '}
            <span className="text-base font-normal opacity-60">
              / {data.goal} glasses
            </span>
          </div>
          <p className="text-xs opacity-70 mt-0.5">
            {data.glasses >= data.goal
              ? 'Daily goal reached!'
              : `${data.goal - data.glasses} more to hit your goal`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={removeGlass}
            className="w-10 h-10 rounded-xl border border-current/20 font-bold text-lg hover:bg-current/10 transition"
            aria-label="Remove one glass"
          >
            -
          </button>
          <button
            type="button"
            onClick={addGlass}
            className="px-4 h-10 rounded-xl bg-sky-500 text-white font-semibold hover:bg-sky-600 transition"
          >
            +1 Glass
          </button>
        </div>
      </div>

      {/* Goal & Reset */}
      <div className="flex items-center justify-between pt-3 border-t border-current/10 text-xs">
        <label className="flex items-center gap-2 opacity-80">
          <span>Daily goal:</span>
          <input
            type="number"
            min={1}
            max={20}
            value={data.goal}
            onChange={updateGoal}
            className="w-14 px-2 py-1 rounded-lg border border-current/20 bg-transparent text-center"
          />
        </label>
        <button
          type="button"
          onClick={resetToday}
          className="opacity-70 hover:opacity-100 underline"
        >
          Reset today
        </button>
      </div>
    </div>
  );
};
Click Commit changes.

Step 2: Add It Inside Your Wellness Hub
Open your Wellness Hub file on GitHub (usually src/components/WellnessHub.tsx or inside src/App.tsx).

Click the pencil icon (Edit).

At the very top of that file, add the import:

TypeScript
import { HydrationTracker } from './HydrationTracker';
(If WellnessHub.tsx is in a different folder than HydrationTracker.tsx, adjust the path—for example './components/HydrationTracker'.)

Inside the return (...) where your Wellness Hub cards are rendered, drop this tag right where you want it to appear:

TypeScript
<HydrationTracker />
Click Commit changes.

Step 3: Wait for Auto-Deploy & Test
Go to the Actions tab on GitHub and wait ~1–2 minutes until Deploy FitStreak to GitHub Pages turns green.

Open [https://declanvance.github.io/FitStreakTracker/](https://declanvance.github.io/FitStreakTracker/) and press Ctrl + Shift + R (hard refresh).

Tap +1 Glass, refresh the page, and verify the count stays saved in localStorage.

If you want me to place <HydrationTracker/> into your exact WellnessHub.tsx for you,
