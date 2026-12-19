import { useEffect, useState } from 'react';
import { SparkleDoodle, SneakerDoodle } from './doodles';
import { playBounce } from '@/lib/sounds';

const QUOTES = [
  'Small steps today build unstoppable energy tomorrow.',
  'Every move counts — your streak starts with one.',
  'Show up for yourself, one minute at a time.',
  'You don’t need a gym. You need a moment.',
  'Energy grows the moment you spend it.',
];

export default function Splash() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [quote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeMs = reduced ? 100 : 1600;
    const removeMs = reduced ? 400 : 2100;
    const t1 = window.setTimeout(() => setFading(true), fadeMs);
    const t2 = window.setTimeout(() => setVisible(false), removeMs);
    // One soft boop per bounce; browsers may stay silent until a first tap — that's fine.
    let bounceTimer: number | undefined;
    if (!reduced) {
      bounceTimer = window.setInterval(() => {
        if (!fading) playBounce();
      }, 900);
      playBounce();
    }
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (bounceTimer !== undefined) window.clearInterval(bounceTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-page px-6 text-center transition-opacity duration-500 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex items-center justify-center">
        <SparkleDoodle className="splash-sparkle absolute -left-10 -top-6 h-7 w-7" />
        <SparkleDoodle className="splash-sparkle-late absolute -right-10 top-2 h-5 w-5" />
        <SparkleDoodle className="splash-sparkle-late absolute -bottom-4 left-2 h-6 w-6" />
        <div className={window.matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : 'splash-bounce'}>
          <SneakerDoodle className="h-28 w-40" />
        </div>
      </div>

      <h1 className="splash-pop text-4xl font-extrabold tracking-tight text-ink">FitStreak</h1>
      <p className="max-w-xs text-sm leading-relaxed text-ink-soft">“{quote}”</p>
    </div>
  );
}
