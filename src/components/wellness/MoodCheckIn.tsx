import { useEffect, useState } from 'react';
import { HeartPulse, Trash2 } from 'lucide-react';
import { todayISO } from '@/lib/dates';
import { createId } from '@/lib/storage';
import { MoodEntry, MoodLevel, MOOD_LEVELS, wellnessStore } from '@/lib/wellness';

const MOOD_STYLES: Record<MoodLevel, string> = {
  Great: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  Good: 'bg-teal-500/15 text-teal-600 dark:text-teal-400',
  Okay: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  Low: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
  Stressed: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
};

export default function MoodCheckIn() {
  const [entries, setEntries] = useState<MoodEntry[]>(() => wellnessStore.mood.load());
  const [mood, setMood] = useState<MoodLevel | ''>('');
  const [anxiety, setAnxiety] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    wellnessStore.mood.save(entries);
  }, [entries]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mood === '') {
      setError('Pick a mood to save your check-in.');
      return;
    }
    setEntries((prev) => [
      { id: createId(), date: todayISO(), mood, anxiety, note: note.trim() },
      ...prev,
    ]);
    setMood('');
    setAnxiety(null);
    setNote('');
    setError(null);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="space-y-3" noValidate>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {MOOD_LEVELS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMood(m);
                setError(null);
              }}
              aria-pressed={mood === m}
              className={`min-h-12 rounded-xl border px-2 text-sm font-medium transition ${
                mood === m
                  ? 'border-transparent bg-accent-soft text-accent-text ring-2 ring-accent'
                  : 'border-line bg-surface text-ink-soft hover:bg-surface-2'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        {error && <p className="text-sm text-rose-500">{error}</p>}

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-ink-soft">Anxiety level (optional):</span>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setAnxiety(anxiety === n ? null : n)}
                aria-pressed={anxiety === n}
                className={`h-11 w-11 rounded-xl border text-sm font-semibold transition ${
                  anxiety === n
                    ? 'border-transparent bg-accent text-accent-text'
                    : 'border-line bg-surface text-ink-soft hover:bg-surface-2'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          aria-label="Note (optional)"
          placeholder="Short note (optional)"
          maxLength={300}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
        <button
          type="submit"
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-text transition hover:bg-accent-strong sm:w-auto"
        >
          <HeartPulse className="h-4 w-4" /> Save check-in
        </button>
      </form>

      {entries.length === 0 ? (
        <p className="rounded-xl bg-surface-2 px-4 py-6 text-center text-sm text-ink-faint">
          No check-ins yet. How are you feeling today?
        </p>
      ) : (
        <ul className="divide-y divide-line">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-start justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 text-sm">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${MOOD_STYLES[entry.mood]}`}>
                    {entry.mood}
                  </span>
                  {entry.anxiety !== null && (
                    <span className="text-xs text-ink-faint">Anxiety {entry.anxiety}/5</span>
                  )}
                  <span className="text-xs text-ink-faint">{entry.date}</span>
                </p>
                {entry.note && <p className="mt-1 text-sm text-ink-soft">{entry.note}</p>}
              </div>
              <button
                type="button"
                onClick={() => setEntries((prev) => prev.filter((x) => x.id !== entry.id))}
                aria-label={`Delete ${entry.mood} check-in from ${entry.date}`}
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
