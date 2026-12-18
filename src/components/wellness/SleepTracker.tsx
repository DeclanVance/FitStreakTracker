import { useEffect, useState } from 'react';
import { MoonStar, Trash2 } from 'lucide-react';
import { todayISO } from '@/lib/dates';
import { createId } from '@/lib/storage';
import { SleepEntry, wellnessStore } from '@/lib/wellness';

const inputClass =
  'min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20';

export default function SleepTracker() {
  const [entries, setEntries] = useState<SleepEntry[]>(() => wellnessStore.sleep.load());
  const [date, setDate] = useState('');
  const [hours, setHours] = useState('');
  const [errors, setErrors] = useState<{ date?: string; hours?: string }>({});

  useEffect(() => {
    wellnessStore.sleep.save(entries);
  }, [entries]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!date) next.date = 'Date is required.';
    else if (date > todayISO()) next.date = 'Date cannot be in the future.';

    const h = Number(hours);
    if (hours.trim() === '') next.hours = 'Hours is required.';
    else if (!Number.isFinite(h) || h < 0.5 || h > 24) next.hours = 'Hours must be between 0.5 and 24.';

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setEntries((prev) => [{ id: createId(), date, hours: h }, ...prev]);
    setDate('');
    setHours('');
    setErrors({});
  };

  const average =
    entries.length > 0
      ? (entries.reduce((sum, e) => sum + e.hours, 0) / entries.length).toFixed(1)
      : null;

  return (
    <div className="space-y-4">
      {average !== null && (
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-4">
          <MoonStar className="h-5 w-5 text-accent" />
          <p className="text-sm text-ink-soft">
            Average sleep: <span className="font-bold text-ink">{average} hours</span> across{' '}
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'}.
          </p>
        </div>
      )}

      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]" noValidate>
        <div>
          <input
            type="date"
            aria-label="Sleep date"
            max={todayISO()}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setErrors((er) => ({ ...er, date: undefined }));
            }}
            className={inputClass}
          />
          {errors.date && <p className="mt-1 text-sm text-rose-500">{errors.date}</p>}
        </div>
        <div>
          <input
            type="text"
            inputMode="decimal"
            placeholder="Hours slept (e.g. 7.5)"
            aria-label="Hours slept"
            value={hours}
            onChange={(e) => {
              setHours(e.target.value);
              setErrors((er) => ({ ...er, hours: undefined }));
            }}
            className={inputClass}
          />
          {errors.hours && <p className="mt-1 text-sm text-rose-500">{errors.hours}</p>}
        </div>
        <button
          type="submit"
          className="min-h-11 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-text transition hover:bg-accent-strong"
        >
          Add
        </button>
      </form>

      {entries.length === 0 ? (
        <p className="rounded-xl bg-surface-2 px-4 py-6 text-center text-sm text-ink-faint">
          No sleep logged yet. Record your first night above.
        </p>
      ) : (
        <ul className="divide-y divide-line">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-center justify-between gap-3 py-2.5">
              <p className="text-sm text-ink">
                <span className="font-semibold">{entry.hours} hours</span>
                <span className="ml-2 text-ink-faint">{entry.date}</span>
              </p>
              <button
                type="button"
                onClick={() => setEntries((prev) => prev.filter((x) => x.id !== entry.id))}
                aria-label={`Delete sleep entry for ${entry.date}`}
                className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-faint transition hover:bg-rose-500/10 hover:text-rose-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
