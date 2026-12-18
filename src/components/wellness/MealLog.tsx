import { useEffect, useState } from 'react';
import { Trash2, UtensilsCrossed } from 'lucide-react';
import { todayISO } from '@/lib/dates';
import { createId } from '@/lib/storage';
import { MealEntry, MealType, MEAL_TYPES, wellnessStore } from '@/lib/wellness';

const inputClass =
  'min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20';

export default function MealLog() {
  const [entries, setEntries] = useState<MealEntry[]>(() => wellnessStore.meals.load());
  const [date, setDate] = useState(todayISO());
  const [meal, setMeal] = useState<MealType | ''>('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ date?: string; meal?: string }>({});

  useEffect(() => {
    wellnessStore.meals.save(entries);
  }, [entries]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!date) next.date = 'Date is required.';
    else if (date > todayISO()) next.date = 'Date cannot be in the future.';
    if (meal === '') {
      next.meal = 'Pick a meal type.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    if (meal === '') return;
    setEntries((prev) => [{ id: createId(), date, meal, description: description.trim() }, ...prev]);
    setMeal('');
    setDescription('');
    setErrors({});
  };

  const today = todayISO();
  const todaysMeals = entries.filter((e) => e.date === today);

  const renderRow = (entry: MealEntry, showDate: boolean) => (
    <li key={entry.id} className="flex items-start justify-between gap-3 py-2.5">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">
          {entry.meal}
          {showDate && <span className="ml-2 font-normal text-ink-faint">{entry.date}</span>}
        </p>
        {entry.description && <p className="mt-0.5 text-sm text-ink-soft">{entry.description}</p>}
      </div>
      <button
        type="button"
        onClick={() => setEntries((prev) => prev.filter((x) => x.id !== entry.id))}
        aria-label={`Delete ${entry.meal} entry`}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-faint transition hover:bg-rose-500/10 hover:text-rose-500"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="space-y-3" noValidate>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_2fr]">
          <div>
            <input
              type="date"
              aria-label="Meal date"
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
            <select
              aria-label="Meal type"
              value={meal}
              onChange={(e) => {
                setMeal(e.target.value as MealType | '');
                setErrors((er) => ({ ...er, meal: undefined }));
              }}
              className={inputClass}
            >
              <option value="">Meal type…</option>
              {MEAL_TYPES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            {errors.meal && <p className="mt-1 text-sm text-rose-500">{errors.meal}</p>}
          </div>
          <input
            type="text"
            aria-label="Meal description"
            placeholder="What did you have? (optional)"
            maxLength={300}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-text transition hover:bg-accent-strong sm:w-auto"
        >
          <UtensilsCrossed className="h-4 w-4" /> Log meal
        </button>
      </form>

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">Today's meals</h4>
        {todaysMeals.length === 0 ? (
          <p className="mt-2 rounded-xl bg-surface-2 px-4 py-4 text-center text-sm text-ink-faint">
            Nothing logged today yet.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-line">{todaysMeals.map((e) => renderRow(e, false))}</ul>
        )}
      </div>

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">Recent history</h4>
        {entries.length === 0 ? (
          <p className="mt-2 rounded-xl bg-surface-2 px-4 py-4 text-center text-sm text-ink-faint">
            No meals logged yet. Add your first above.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-line">{entries.map((e) => renderRow(e, true))}</ul>
        )}
      </div>
    </div>
  );
}
