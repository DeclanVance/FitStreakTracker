import { useEffect, useState } from 'react';
import { CalendarHeart, Trash2 } from 'lucide-react';
import { todayISO } from '@/lib/dates';
import { createId } from '@/lib/storage';
import { PeriodEntry, wellnessStore } from '@/lib/wellness';

const inputClass =
  'min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20';

export default function PeriodTracker() {
  const [entries, setEntries] = useState<PeriodEntry[]>(() => wellnessStore.period.load());
  const [startDate, setStartDate] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    wellnessStore.period.save(entries);
  }, [entries]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate) {
      setError('Period start date is required.');
      return;
    }
    if (startDate > todayISO()) {
      setError('Start date cannot be in the future.');
      return;
    }
    setEntries((prev) => [{ id: createId(), startDate, endDate: null, note: note.trim() }, ...prev]);
    setStartDate('');
    setNote('');
    setError(null);
  };

  const latest = entries.length > 0 ? entries[0] : null;
  const daysSince = latest
    ? Math.floor((Date.now() - new Date(latest.startDate + 'T00:00:00').getTime()) / 86400000)
    : null;

  return (
    <div className="space-y-4">
      {latest && daysSince !== null && (
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-4">
          <CalendarHeart className="h-5 w-5 text-accent" />
          <p className="text-sm text-ink-soft">
            Last start: <span className="font-semibold text-ink">{latest.startDate}</span> —{' '}
            <span className="font-bold text-ink">
              {daysSince === 0 ? 'today' : daysSince === 1 ? 'yesterday' : `${daysSince} days ago`}
            </span>
            .
          </p>
        </div>
      )}

      <form onSubmit={submit} className="space-y-3" noValidate>
        <div>
          <label htmlFor="period-start" className="mb-1.5 block text-sm font-medium text-ink-soft">
            Period start date
          </label>
          <input
            id="period-start"
            type="date"
            max={todayISO()}
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setError(null);
            }}
            className={inputClass}
          />
          {error && <p className="mt-1 text-sm text-rose-500">{error}</p>}
        </div>
        <div>
          <label htmlFor="period-note" className="mb-1.5 block text-sm font-medium text-ink-soft">
            Note (optional)
          </label>
          <input
            id="period-note"
            type="text"
            placeholder="e.g. light, cramps"
            maxLength={300}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          className="min-h-11 w-full rounded-xl bg-accent px-5 text-sm font-semibold text-accent-text transition hover:bg-accent-strong sm:w-auto"
        >
          Add entry
        </button>
      </form>

      {entries.length === 0 ? (
        <p className="rounded-xl bg-surface-2 px-4 py-6 text-center text-sm text-ink-faint">
          Nothing recorded yet. This log stays private in your browser.
        </p>
      ) : (
        <ul className="divide-y divide-line">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-start justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">Start: {entry.startDate}</p>
                {entry.note && <p className="mt-0.5 text-sm text-ink-soft">{entry.note}</p>}
              </div>
              <button
                type="button"
                onClick={() => setEntries((prev) => prev.filter((x) => x.id !== entry.id))}
                aria-label={`Delete period entry starting ${entry.startDate}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-faint transition hover:bg-rose-500/10 hover:text-rose-500"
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
