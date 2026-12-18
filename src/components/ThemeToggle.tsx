import { useEffect, useState } from 'react';
import { Check, Palette } from 'lucide-react';
import { loadTheme, saveTheme, Theme, THEMES } from '@/lib/storage';

const THEME_LABELS: Record<Theme, { name: string; swatch: string }> = {
  light: { name: 'Light', swatch: '#f8fafc' },
  dark: { name: 'Dark', swatch: '#0f172a' },
  ocean: { name: 'Ocean', swatch: '#06b6d4' },
  sunset: { name: 'Sunset', swatch: '#f97316' },
  forest: { name: 'Forest', swatch: '#16a34a' },
};

function applyThemeClass(theme: Theme): void {
  let suffix: string = theme;
  if (theme === 'dark') {
    suffix = 'dark';
  } else if (theme !== 'light') {
    try {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) suffix = `${theme}-dark`;
    } catch {
      // fall back to the light variant
    }
  }
  document.documentElement.classList.remove(
    'theme-light',
    'theme-dark',
    'theme-ocean',
    'theme-ocean-dark',
    'theme-sunset',
    'theme-sunset-dark',
    'theme-forest',
    'theme-forest-dark',
  );
  document.documentElement.classList.add(`theme-${suffix}`);
  document.documentElement.classList.toggle('dark', suffix.endsWith('dark'));
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => loadTheme());
  const [open, setOpen] = useState(false);

  useEffect(() => {
    applyThemeClass(theme);
    saveTheme(theme);
  }, [theme]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change color theme"
        className="flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-sm font-medium text-ink-soft transition hover:bg-surface-2"
      >
        <Palette className="h-4 w-4" style={{ color: `rgb(var(--accent))` }} />
        <span className="hidden sm:inline">{THEME_LABELS[theme].name}</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            role="menu"
            className="absolute right-0 z-30 mt-2 w-44 overflow-hidden rounded-xl border border-line bg-surface shadow-lg"
          >
            {THEMES.map((t) => (
              <button
                key={t}
                type="button"
                role="menuitemradio"
                aria-checked={theme === t}
                onClick={() => {
                  setTheme(t);
                  setOpen(false);
                }}
                className="flex min-h-11 w-full items-center justify-between px-3 text-sm font-medium text-ink transition hover:bg-surface-2"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="h-4 w-4 rounded-full border border-line"
                    style={{ backgroundColor: THEME_LABELS[t].swatch }}
                  />
                  {THEME_LABELS[t].name}
                </span>
                {theme === t && <Check className="h-4 w-4" style={{ color: `rgb(var(--accent))` }} />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
