import { useMemo, useState } from 'react';
import { Pencil, Search, Trash2, X } from 'lucide-react';
import { ACTIVITY_TYPES, ActivityEntry } from '@/lib/types';
import { relativeDayLabel } from '@/lib/dates';
import { ACTIVITY_META } from '@/lib/activities';
import { CheeringDoodle, DottedAccent, SparkleDoodle } from './doodles';

interface Props {
  entries: ActivityEntry[];
  onEdit: (entry: ActivityEntry) => void;
  onDelete: (id: string) => void;
}

interface Filters {
  activity: string;
  date: string;
  search: string;
}

const EMPTY_FILTERS: Filters = { activity: '', date: '', search: '' };

function EnergyDots({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-0.5" title={`Energy after: ${value}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-1.5 w-1.5 rounded-full ${n <= value ? 'bg-amber-400' : 'bg-line'}`}
        />
      ))}
    </span>
  );
}

export default function HistoryList({ entries, onEdit, onDelete }: Props) {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);

  const setFilter = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const fieldClass =
    'min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20';

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return [...entries]
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
      .filter((e) => {
        if (filters.activity && e.activity !== filters.activity) return false;
        if (filters.date && e.date !== filters.date) return false;
        if (q && !e.activity.toLowerCase().includes(q) && !String(e.minutes).includes(q)) return false;
        return true;
      });
  }, [entries, filters]);

  const hasActiveFilters =
    filters.activity !== '' || filters.date !== '' || filters.search.trim() !== '';

  const visibleCount = entries.length === 0 ? 0 : filtered.length;

  return (
    <section className="relative rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6" aria-label="History">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">History</h2>
        <DottedAccent className="hidden h-5 w-14 sm:block" />
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => setFilters(EMPTY_FILTERS)}
            className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-ink-soft transition hover:bg-surface-2"
          >
            <X className="h-4 w-4" /> Reset filters
          </button>
        )}
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            type="text"
            placeholder="Search…"
            value={filters.search}
            onChange={(e) => setFilter({ search: e.target.value })}
            className="min-h-11 w-full rounded-xl border border-line bg-surface pl-9 pr-3 text-base text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder:text-ink-faint"
          />
        </div>
        <select
          value={filters.activity}
          onChange={(e) => setFilter({ activity: e.target.value })}
          aria-label="Filter by activity"
          className={fieldClass}
        >
          <option value="">All activities</option>
          {ACTIVITY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={filters.date}
          onChange={(e) => setFilter({ date: e.target.value })}
          aria-label="Filter by date"
          className={fieldClass}
        />
      </div>

      {entries.length > 0 && (
        <p className="mt-2 text-sm text-ink-faint" aria-live="polite">
          Showing {visibleCount} {visibleCount === 1 ? 'entry' : 'entries'}
          {hasActiveFilters ? ' matching your filters' : ''}.
        </p>
      )}

      {entries.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-xl bg-surface-2 px-6 py-10 text-center">
          <CheeringDoodle className="mb-3 h-20 w-20" />
          <p className="font-medium text-ink-soft">No activities logged yet</p>
          <p className="mt-1 text-sm text-ink-faint">
            Log your first activity using the form above — your cheering squad is ready!
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-xl bg-surface-2 px-6 py-10 text-center">
          <SparkleDoodle className="mb-3 h-10 w-10" />
          <p className="font-medium text-ink-soft">No entries match your filters</p>
          <p className="mt-1 text-sm text-ink-faint">Try adjusting or resetting the filters.</p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {filtered.map((entry) => {
            const meta = ACTIVITY_META[entry.activity];
            const Icon = meta.icon;
            return (
              <li key={entry.id} className="flex items-center gap-3 py-3">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${meta.bg}`}>
                  <Icon className={`h-5 w-5 ${meta.text}`} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">
                    {entry.activity}
                    <span className="ml-2 text-sm font-normal text-ink-soft">{entry.minutes} min</span>
                  </p>
                  <div className="mt-0.5 flex items-center gap-2 text-sm text-ink-faint">
                    <span>{relativeDayLabel(entry.date)}</span>
                    <EnergyDots value={entry.energy} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onEdit(entry)}
                  aria-label={`Edit ${entry.activity} on ${entry.date}`}
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-faint transition hover:bg-surface-2 hover:text-ink"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(entry.id)}
                  aria-label={`Delete ${entry.activity} on ${entry.date}`}
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-faint transition hover:bg-rose-500/10 hover:text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
