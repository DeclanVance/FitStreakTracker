import { useEffect, useState } from 'react';
import { CalendarDays, Check, Flame, Pencil, Timer, X } from 'lucide-react';
import { ACTIVITY_TYPES, ActivityEntry, EntryValues } from '@/lib/types';
import { todayISO } from '@/lib/dates';
import { emptyDraft, EntryDraft, FieldErrors, FieldName, validateDraft } from '@/lib/validation';
import { ACTIVITY_META } from '@/lib/activities';

interface Props {
  editing: ActivityEntry | null;
  onSave: (values: EntryValues) => void;
  onCancelEdit: () => void;
}

export default function EntryForm({ editing, onSave, onCancelEdit }: Props) {
  const [draft, setDraft] = useState<EntryDraft>(emptyDraft());
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (editing) {
      setDraft({
        date: editing.date,
        activity: editing.activity,
        minutes: String(editing.minutes),
        energy: editing.energy,
      });
      setErrors({});
    } else {
      setDraft(emptyDraft());
      setErrors({});
    }
  }, [editing]);

  const setField = (field: keyof EntryDraft, value: string | number) => {
    setDraft((d) => ({ ...d, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateDraft(draft);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    onSave({
      date: draft.date,
      activity: draft.activity as EntryValues['activity'],
      minutes: Number(draft.minutes.trim()),
      energy: draft.energy as number,
    });
    if (!editing) {
      setDraft(emptyDraft());
      setErrors({});
    }
  };

  const inputClass = (field: FieldName) =>
    `w-full rounded-xl border bg-surface px-3.5 py-3 text-base text-ink outline-none transition focus:ring-2 ${
      errors[field]
        ? 'border-rose-400 focus:ring-rose-500/20'
        : 'border-line focus:border-accent focus:ring-accent/20'
    }`;

  const errorText = (field: FieldName) =>
    errors[field] ? <p className="mt-1.5 text-sm text-rose-500">{errors[field]}</p> : null;

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
          {editing ? <Pencil className="h-5 w-5 text-accent" /> : <Timer className="h-5 w-5 text-accent" />}
          {editing ? 'Edit activity' : 'Log an activity'}
        </h2>
        {editing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-ink-soft transition hover:bg-surface-2"
          >
            <X className="h-4 w-4" /> Cancel
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="entry-date" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-soft">
            <CalendarDays className="h-4 w-4 text-ink-faint" /> Date
          </label>
          <input
            id="entry-date"
            type="date"
            max={todayISO()}
            value={draft.date}
            onChange={(e) => setField('date', e.target.value)}
            className={inputClass('date')}
          />
          {errorText('date')}
        </div>

        <div>
          <label htmlFor="entry-minutes" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-soft">
            <Timer className="h-4 w-4 text-ink-faint" /> Minutes
          </label>
          <input
            id="entry-minutes"
            type="text"
            inputMode="numeric"
            placeholder="e.g. 30"
            value={draft.minutes}
            onChange={(e) => setField('minutes', e.target.value)}
            className={inputClass('minutes')}
          />
          {errorText('minutes')}
        </div>
      </div>

      <div className="mt-4">
        <span className="mb-1.5 block text-sm font-medium text-ink-soft">Activity</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {ACTIVITY_TYPES.map((type) => {
            const meta = ACTIVITY_META[type];
            const Icon = meta.icon;
            const selected = draft.activity === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setField('activity', type)}
                aria-pressed={selected}
                className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-sm font-medium transition ${
                  selected
                    ? `${meta.bg} ${meta.text} border-transparent ring-2 ring-accent`
                    : 'border-line bg-surface text-ink-soft hover:bg-surface-2'
                }`}
              >
                <Icon className="h-5 w-5" />
                {type}
              </button>
            );
          })}
        </div>
        {errorText('activity')}
      </div>

      <div className="mt-4">
        <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-soft">
          <Flame className="h-4 w-4 text-ink-faint" /> Energy after (1–5)
        </span>
        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((n) => {
            const selected = draft.energy === n;
            return (
              <button
                key={n}
                type="button"
                onClick={() => setField('energy', n)}
                aria-pressed={selected}
                className={`min-h-12 rounded-xl border text-base font-semibold transition ${
                  selected
                    ? 'border-transparent bg-accent text-accent-text ring-2 ring-accent/30'
                    : 'border-line bg-surface text-ink-soft hover:bg-surface-2'
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
        {errorText('energy')}
      </div>

      <button
        type="submit"
        className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 text-base font-semibold text-accent-text shadow-sm transition hover:bg-accent-strong active:scale-[0.99]"
      >
        <Check className="h-5 w-5" />
        {editing ? 'Save changes' : 'Save activity'}
      </button>
    </form>
  );
}
