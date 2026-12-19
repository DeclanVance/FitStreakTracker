import { useMemo, useState } from 'react';
import { CalendarClock, CheckCircle2, Flame, Target } from 'lucide-react';
import { ActivityEntry } from '@/lib/types';
import { computeAlert, computeWeekStats, WeekStats } from '@/lib/stats';
import { ACTIVITY_META } from '@/lib/activities';
import { CheeringDoodle, PlantDoodle, SneakerDoodle, SparkleDoodle, TrophyDoodle } from './doodles';

interface Props {
  entries: ActivityEntry[];
  goal: number;
  onGoalChange: (goal: number) => void;
}

const DONUT_COLORS: Record<string, string> = {
  Walking: '#10b981',
  Cycling: '#0ea5e9',
  Sports: '#f59e0b',
  Running: '#f43f5e',
  Yoga: '#14b8a6',
};

function polarToXY(cx: number, cy: number, r: number, pct: number) {
  const angle = pct * 2 * Math.PI - Math.PI / 2;
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

function DonutChart({ stats }: { stats: WeekStats }) {
  const data = stats.byActivity.filter((d) => d.minutes > 0);
  const total = data.reduce((s, d) => s + d.minutes, 0);

  if (data.length === 0) {
    return (
      <div className="flex h-44 flex-col items-center justify-center rounded-xl bg-surface-2 text-center text-sm text-ink-faint">
        <CheeringDoodle className="mb-2 h-16 w-16" />
        No activity in the last 7 days yet.
      </div>
    );
  }

  const size = 160;
  const c = size / 2;
  const r = 58;
  const stroke = 22;
  let acc = 0;

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
      <svg viewBox={`0 0 ${size} ${size}`} className="h-40 w-40 shrink-0">
        <circle cx={c} cy={c} r={r} fill="none" stroke="rgb(var(--surface-2))" strokeWidth={stroke} />
        {data.map((d) => {
          const pct = d.minutes / total;
          const start = polarToXY(c, c, r, acc);
          const end = polarToXY(c, c, r, acc + pct - 0.0001);
          const largeArc = pct > 0.5 ? 1 : 0;
          acc += pct;
          return (
            <path
              key={d.type}
              d={`M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`}
              fill="none"
              stroke={DONUT_COLORS[d.type]}
              strokeWidth={stroke}
              strokeLinecap="butt"
            />
          );
        })}
        <text x={c} y={c - 2} textAnchor="middle" className="text-xl font-bold" style={{ fill: 'rgb(var(--ink))' }}>
          {total}
        </text>
        <text x={c} y={c + 16} textAnchor="middle" className="text-[10px]" style={{ fill: 'rgb(var(--ink-faint))' }}>
          minutes
        </text>
      </svg>
      <ul className="w-full space-y-2">
        {data.map((d) => (
          <li key={d.type} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-ink-soft">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: DONUT_COLORS[d.type] }} />
              {d.type}
            </span>
            <span className="font-semibold text-ink">{d.minutes} min</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Dashboard({ entries, goal, onGoalChange }: Props) {
  const stats = useMemo(() => computeWeekStats(entries), [entries]);
  const alert = useMemo(() => computeAlert(entries, goal), [entries, goal]);
  const [goalDraft, setGoalDraft] = useState(String(goal));
  const [goalError, setGoalError] = useState<string | null>(null);

  const progress = Math.min(100, goal > 0 ? (stats.totalMinutes / goal) * 100 : 0);
  const remaining = Math.max(0, goal - stats.totalMinutes);

  const submitGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(goalDraft);
    if (!Number.isFinite(n) || n <= 0) {
      setGoalError('Goal must be a positive number.');
      return;
    }
    setGoalError(null);
    onGoalChange(Math.round(n));
  };

  const alertStyles =
    alert.kind === 'inactive'
      ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
      : alert.kind === 'congrats'
        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
        : 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300';

  const AlertIcon =
    alert.kind === 'inactive' ? Flame : alert.kind === 'congrats' ? CheckCircle2 : Target;

  return (
    <section className="relative space-y-4" aria-label="Last 7 days dashboard">
      <SneakerDoodle className="anim-float pointer-events-none absolute -left-14 top-24 hidden h-14 w-20 opacity-70 xl:block" />
      <SparkleDoodle className="anim-float-late pointer-events-none absolute -right-10 top-10 hidden h-7 w-7 opacity-70 xl:block" />
      <PlantDoodle className="anim-float pointer-events-none absolute -right-14 bottom-40 hidden h-14 w-12 opacity-70 xl:block" />
      <div
        className={`relative flex items-start gap-3 overflow-hidden rounded-2xl border p-4 ${alertStyles}`}
        role="status"
        aria-live="polite"
      >
        {alert.kind === 'congrats' ? (
          <TrophyDoodle className="anim-pop h-12 w-12 shrink-0" />
        ) : (
          <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
        )}
        <p className="self-center text-sm font-medium leading-relaxed">{alert.message}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-ink-faint">
            <Flame className="h-4 w-4 text-accent" /> Active minutes
          </div>
          <p className="mt-2 text-2xl font-bold text-ink">
            {stats.totalMinutes}
            <span className="ml-1 text-sm font-medium text-ink-faint">last 7 days</span>
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-ink-faint">
            <CalendarClock className="h-4 w-4 text-accent" /> Active days
          </div>
          <p className="mt-2 text-2xl font-bold text-ink">
            {stats.activeDays}
            <span className="ml-1 text-sm font-medium text-ink-faint">/ 7 last 7 days</span>
          </p>
        </div>

        <div className="col-span-2 rounded-2xl border border-line bg-surface p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wide text-ink-faint">
            <span className="flex items-center gap-2">
              <Target className="h-4 w-4 text-accent" /> Weekly goal progress
            </span>
            <span className="normal-case text-ink-soft">
              {stats.totalMinutes} / {goal} min
            </span>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-accent transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-ink-soft">
            {remaining > 0 ? `${remaining} minutes to go` : 'Goal reached!'}
          </p>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">
            Minutes by activity — last 7 days
          </h3>
          <div className="mt-4">
            <DonutChart stats={stats} />
          </div>
        </div>

        <form
          onSubmit={submitGoal}
          className="rounded-2xl border border-line bg-surface p-5 shadow-sm lg:col-span-2"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">Weekly goal</h3>
          <div className="mt-4 flex items-center gap-2">
            <input
              type="text"
              inputMode="numeric"
              value={goalDraft}
              onChange={(e) => {
                setGoalDraft(e.target.value);
                setGoalError(null);
              }}
              className="w-full rounded-xl border border-line bg-surface px-3.5 py-3 text-base text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
            <span className="shrink-0 text-sm font-medium text-ink-soft">min / week</span>
          </div>
          {goalError && <p className="mt-1.5 text-sm text-rose-500">{goalError}</p>}
          <button
            type="submit"
            className="mt-3 min-h-11 w-full rounded-xl border border-accent px-4 text-sm font-semibold text-accent transition hover:bg-accent/10"
          >
            Update goal
          </button>
        </form>
      </div>
    </section>
  );
}
