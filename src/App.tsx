import { useEffect, useState } from 'react';
import { Activity, Dumbbell } from 'lucide-react';
import EntryForm from '@/components/EntryForm';
import Dashboard from '@/components/Dashboard';
import HistoryList from '@/components/HistoryList';
import WellnessHub from '@/components/WellnessHub';
import ThemeToggle from '@/components/ThemeToggle';
import Splash from '@/components/Splash';
import { ActivityEntry, EntryValues } from '@/lib/types';
import { createId, loadEntries, loadGoal, purgeStaleData, saveEntries, saveGoal } from '@/lib/storage';
import { playPop } from '@/lib/sounds';

export default function App() {
  const [entries, setEntries] = useState<ActivityEntry[]>(() => {
    purgeStaleData();
    return loadEntries();
  });
  const [goal, setGoal] = useState<number>(() => loadGoal());
  const [editing, setEditing] = useState<ActivityEntry | null>(null);

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  useEffect(() => {
    saveGoal(goal);
  }, [goal]);

  const addEntry = (values: EntryValues) => {
    setEntries((prev) => [{ id: createId(), ...values }, ...prev]);
  };

  const updateEntry = (values: EntryValues) => {
    if (!editing) return;
    setEntries((prev) => prev.map((e) => (e.id === editing.id ? { ...e, ...values } : e)));
    setEditing(null);
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    setEditing((current) => (current && current.id === id ? null : current));
  };

  const handleSave = (values: EntryValues) => {
    if (editing) updateEntry(values);
    else {
      addEntry(values);
      playPop();
    }
  };

  return (
    <div className="min-h-screen bg-page">
      <Splash />
      <header className="sticky top-0 z-10 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
              <Activity className="h-5 w-5 text-accent-text" />
            </span>
            <div>
              <h1 className="text-lg font-bold leading-tight text-ink">FitStreak</h1>
              <p className="text-xs text-ink-faint">Track your movement, build your streak</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-4 px-4 py-6 sm:px-6">
        <Dashboard entries={entries} goal={goal} onGoalChange={setGoal} />
        <EntryForm
          editing={editing}
          onSave={handleSave}
          onCancelEdit={() => setEditing(null)}
        />
        <HistoryList entries={entries} onEdit={setEditing} onDelete={deleteEntry} />

        <WellnessHub />

        <footer className="flex items-center justify-center gap-2 pt-2 text-xs text-ink-faint">
          <Dumbbell className="h-3.5 w-3.5" />
          Your data stays in this browser — no account needed.
        </footer>
      </main>
    </div>
  );
}
