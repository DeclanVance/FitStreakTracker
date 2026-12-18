import { useEffect, useRef, useState } from 'react';
import { Flower2, Pause, Play, RotateCcw } from 'lucide-react';

interface Pose {
  name: string;
  instructions: string;
}

const POSES: Pose[] = [
  {
    name: "Child's Pose",
    instructions: 'Kneel, sit your hips back onto your heels, and stretch your arms forward with your forehead resting down. Breathe slowly into your lower back.',
  },
  {
    name: 'Cat-Cow',
    instructions: 'On hands and knees, alternate between arching your back and looking up (cow), then rounding your spine and tucking your chin (cat). Move with your breath.',
  },
  {
    name: 'Downward Dog',
    instructions: 'From hands and knees, lift your hips high to form an upside-down V. Press your palms down, lengthen your spine, and let your heels reach toward the floor.',
  },
  {
    name: 'Cobra',
    instructions: 'Lie face down with hands under your shoulders. Gently press up to lift your chest, keeping your elbows slightly bent and shoulders relaxed.',
  },
  {
    name: 'Seated Forward Fold',
    instructions: 'Sit with your legs extended, hinge forward from the hips, and reach toward your feet. Keep your back long rather than forcing the stretch.',
  },
];

function playChime(): void {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = 'sine';
      const start = ctx.currentTime + i * 0.15;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.65);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch {
    // audio unavailable; visual signal still fires
  }
}

function vibrate(): void {
  try {
    if ('vibrate' in navigator) navigator.vibrate([200, 100, 200]);
  } catch {
    // unsupported device; visual signal still fires
  }
}

function PoseCard({ pose }: { pose: Pose }) {
  const [duration, setDuration] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [done, setDone] = useState(false);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const clear = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => clear, []);

  const start = (seconds: number) => {
    clear();
    setDuration(seconds);
    setRemaining(seconds);
    setDone(false);
    setPaused(false);
    intervalRef.current = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clear();
          setDone(true);
          setPaused(false);
          playChime();
          vibrate();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
  };

  const togglePause = () => {
    if (duration === null || done) return;
    setPaused((p) => {
      if (!p) {
        clear();
      } else if (remaining > 0) {
        intervalRef.current = window.setInterval(() => {
          setRemaining((r) => {
            if (r <= 1) {
              clear();
              setDone(true);
              setPaused(false);
              playChime();
              vibrate();
              return 0;
            }
            return r - 1;
          });
        }, 1000);
      }
      return !p;
    });
  };

  const pct = duration !== null && duration > 0 ? ((duration - remaining) / duration) * 100 : done ? 100 : 0;

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="flex items-center gap-2 font-semibold text-ink">
            <Flower2 className="h-4 w-4 text-accent" />
            {pose.name}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{pose.instructions}</p>
        </div>
      </div>

      <div className="mt-4">
        {duration === null ? (
          <div className="flex gap-2">
            {[30, 60].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => start(s)}
                className="min-h-11 flex-1 rounded-xl border border-line bg-surface-2 px-4 text-sm font-semibold text-ink-soft transition hover:bg-accent-soft hover:text-accent-text"
              >
                {s}s hold
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold tabular-nums text-ink" aria-live="polite">
                {done ? 'Done!' : `${remaining}s`}
              </p>
              <div className="flex gap-2">
                {!done && (
                  <button
                    type="button"
                    onClick={togglePause}
                    aria-label={paused ? 'Resume timer' : 'Pause timer'}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-ink-soft transition hover:bg-surface-2"
                  >
                    {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    clear();
                    setDuration(null);
                    setRemaining(0);
                    setDone(false);
                    setPaused(false);
                  }}
                  aria-label="Reset timer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-ink-soft transition hover:bg-surface-2"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-2">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-linear ${done ? 'bg-emerald-500' : 'bg-accent'}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            {done && (
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                Nice hold. Flow to the next pose when you're ready.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function YogaGuide() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-soft">
        A gentle beginner sequence. Pick a hold time for each pose, breathe slowly, and stop if anything hurts.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {POSES.map((pose) => (
          <PoseCard key={pose.name} pose={pose} />
        ))}
      </div>
    </div>
  );
}
