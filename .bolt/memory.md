# Project memory

## Product intent & audience

- FitStreak: client-side-only fitness activity tracker; single user, no backend/accounts/auth — all data in browser localStorage.
- Core features: activity log (Date, Activity type, Minutes, Energy rating), weekly goal (default 300 min, editable, persisted), "Last 7 days" dashboard (total minutes, active days X/7, minutes-by-activity donut chart, progress bar), smart alerts, filterable history (category, date range, text search, reset).
- "This week" = today + 6 prior days (rolling), never a calendar week; metrics labeled "Last 7 days".
- Smart alerts recalc on every add/edit/delete/goal change; exact wording required: "No activity logged for 3 days. Time to move!" / "You're [X] minutes short of this week's goal." / congratulatory message when goal met.
- Collapsible "Wellness Hub" (closed by default) below History, six tabbed self-care tools — Sleep, Period, Mood, Meals, Yoga, Doodle. Hub must leave existing features, dashboard, alerts, and existing localStorage keys untouched.
- Full scope confirmed: all six Hub tools + yoga timer with sound/vibration finish + all five themes.

## Brand personality & voice

- Encouraging, task-first, direct; alert strings are fixed by spec — never paraphrase them.
- Motivational empty-state tone across features and Hub tools.
- Newly layered in: playful, cute flat-cartoon charm (mascot, doodles, upbeat student-friendly quotes) without undermining the direct task voice.

## Visual design & UX direction

- Clean, modern, card-based dashboard; form, progress, alerts, and stats visible without scrolling; large touch targets; fully responsive, no horizontal scroll.
- Inline validation errors next to each field; identical validation for create and edit; invalid saves blocked.
- Wellness Hub tools follow same patterns: inline errors, newest-first lists with delete, instant save/recalc.
  - Sleep: Date + Hours (0.5–24, decimals), average-hours summary card.
  - Period: simplified to a SINGLE date input ("Period start date") + optional note; optional end date removed; "days since last logged date" computed from start date only; legacy entries with end dates load fine but end date is not shown; fully private/local.
  - Mood: mood selector (Great/Good/Okay/Low/Stressed) required, optional anxiety 1–5, optional note.
  - Meals: Date, Meal type, description; "Today's meals" + recent history.
  - Yoga: 5 beginner poses with per-pose 30s/60s countdown timers; finish = chime + vibration (feature-detected) + clear "Done" visual, silent-safe fallbacks.
  - Doodle: HTML5 canvas, color swatches, brush sizes, Clear, Save-to-gallery (data URLs in localStorage, deletable).
- Doodle decoration layer: small lightweight playful flat-cartoon inline SVGs (smiling cloud, sparkles, potted plant, cheerful sneaker, water droplet, sleepy moon, dotted accents) placed in empty-state cards, dashboard margins, goal-met alert (trophy), and Hub headers. All use CSS theme variables/currentColor — never external image links. Positioned decor appears progressively on wider screens so mobile text is never crowded.
- Intro splash on load (1.5–2s auto-fade, always-available Skip button): bouncing/stretching cartoon SVG mascot with sparkles + FitStreak title + a randomly chosen short encouraging quote (five original student-friendly quotes). Respects prefers-reduced-motion (near-immediate fade, animations off).
- Five themes: Light, Dark, Ocean, Sunset, Forest — style the entire app including Hub, charts, history rows, doodles, and splash. Ocean/Sunset/Forest have light+dark variants auto-following prefers-color-scheme (no manual toggle yet).
- Theme backgrounds: fixed multi-glow gradient page background per theme; per-theme distinct card/header/input surfaces.
- Theme persisted and applied before first paint (no flash of wrong colors).

## Decisions, constraints & rationale

- Zero sample/seed data everywhere: initial arrays `[]` when localStorage empty; no hardcoded fallbacks; stale keys purged/ignored on load.
- Wellness Hub uses separate storage keys; existing activity/goal/theme keys untouched.
- Filters apply only to displayed history; dashboard/alerts compute from full dataset.
- History newest-first; delete on any entry; edit reuses same validation; instant recalc after every mutation.
- Everything persists in localStorage only; no secrets, tokens, or auth involved.
- Splash is built fresh (none existed before); doodles drawn inline to stay offline-safe (also suits GitHub Pages-style hosting).
- Dependencies stay limited to Tailwind + lucide-react per `.bolt/prompt` global instructions; splash/doodle animation done with CSS keyframes.

## Open questions & assumptions

- Assumed activity categories fixed: Walking, Cycling, Sports, Running, Yoga.
- Energy rating scale assumed 1–5; interpretation beyond logging undefined.
- Congratulatory alert wording when goal met not specified verbatim — may need confirmation.
- Open: whether user wants a manual per-theme light/dark toggle instead of auto-following prefers-color-scheme — offered, awaiting response.
- Considered (offered previously): 7-day mini bar chart of most active days — not requested/confirmed.
- Splash quote set is five originals chosen by us; user hasn't reviewed exact quotes — open to tweaks.
- Assumption: vibration/sound rely on browser/device support (Vibration API, Web Audio); no new dependencies needed.