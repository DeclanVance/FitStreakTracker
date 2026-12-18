# Project memory

## Product intent & audience

- FitStreak: client-side-only fitness activity tracker; single user, no backend/accounts/auth — all data in browser localStorage.
- Core features: activity log (Date, Activity type, Minutes, Energy rating), weekly goal (default 300 min, editable, persisted), "Last 7 days" dashboard (total minutes, active days X/7, minutes-by-activity chart, progress bar), smart alerts, filterable history (category, date range, text search, reset).
- "This week" = today + 6 prior days (rolling), never a calendar week; metrics labeled "Last 7 days".
- Smart alerts recalc on every add/edit/delete/goal change; exact wording required: "No activity logged for 3 days. Time to move!" / "You're [X] minutes short of this week's goal." / congratulatory message when goal met.
- Collapsible "Wellness Hub" section (closed by default) below History, six tabbed self-care tools — Sleep, Period, Mood, Meals, Yoga, Doodle. Hub must leave existing F1–F6 features, dashboard, alerts, and existing localStorage keys untouched.
- User confirmed full scope ("everything"): all six Hub tools + yoga timer with sound/vibration finish + all five themes.

## Brand personality & voice

- Encouraging, task-first, direct; alert strings are fixed by spec — never paraphrase them.
- Motivational prompt tone when empty; friendly empty-state prompts for all Hub tools too.

## Visual design & UX direction

- Clean, modern, card-based dashboard stats; form, progress, alerts, and stats visible without scrolling.
- Inline validation errors next to each field; identical validation for create and edit; invalid saves blocked.
- Large touch targets, fully responsive desktop + small mobile, no horizontal scroll.
- Donut chart (minutes by activity) rendered client-side; empty states for history/chart when no entries.
- Wellness Hub tools follow same patterns: inline errors, newest-first lists with delete, instant recalc/save.
  - Sleep: Date + Hours (0.5–24, decimals allowed), average-hours summary card.
  - Period: start date (required), optional end date + note; "days since last start" only when ≥1 entry; fully private/local.
  - Mood: mood selector (Great/Good/Okay/Low/Stressed), optional anxiety 1–5, optional note; mood required.
  - Meals: Date, Meal type, description; "Today's meals" + recent history.
  - Yoga: 5 beginner poses guide (Child's Pose, Cat-Cow, Downward Dog, Cobra, Seated Forward Fold) with per-pose 30s/60s countdown timers.
  - Doodle: HTML5 canvas, color swatches, brush sizes, Clear, Save-to-gallery (data URLs in localStorage, gallery starts empty, doodles deletable).
- Yoga timer finish: chime + vibration (feature-detected) + clear "Done" visual; silent failure-safe fallbacks so visual signal always fires.
- Five themes: Light, Dark, Ocean, Sunset, Forest — all styling the entire app including Hub, donut chart, history rows.
- Theme background overhaul (user-requested "richer" backgrounds): each theme has a fixed multi-glow gradient page background tinted in its palette (Light: minty washes; Dark: deep navy with emerald glows; Ocean: seafoam blues; Sunset: peach/rose; Forest: layered greens). Cards, headers, and inputs have per-theme distinct surfaces so dark variants differ from each other.
- Ocean, Sunset, Forest each include light and dark variants that auto-follow the device's prefers-color-scheme; user can still switch themes from the header picker. No manual per-theme light/dark toggle yet.
- Theme persisted and applied before first paint (no flash of wrong colors).

## Decisions, constraints & rationale

- Zero sample/seed data everywhere: initial arrays must be `[]` when localStorage has no saved entries; never fall back to hardcoded data; stale keys from earlier preview runs purged/ignored on load.
- Wellness Hub uses its own separate storage keys so existing activity entries, goal, and theme keys are never touched.
- Filters apply only to displayed history; dashboard and alerts always compute from the full dataset.
- History newest-first; delete on any entry; edit reuses same validation; instant recalculation after every mutation.
- Everything persists in localStorage only; no secrets, tokens, or auth involved.
- Theme system extended in place (existing theme key kept intact) rather than replaced.
- Dependencies stay limited to Tailwind + lucide-react per `.bolt/prompt` global instructions.

## Open questions & assumptions

- Assumed activity categories are fixed: Walking, Cycling, Sports, Running, Yoga.
- Energy rating scale assumed 1–5; interpretation beyond logging undefined.
- Congratulatory alert wording when weekly goal is met was not specified verbatim — may need user confirmation.
- Considered (offered previously): 7-day mini bar chart of most active days — not yet requested/confirmed.
- Open: whether user wants a manual per-theme light/dark toggle instead of auto-following device prefers-color-scheme for Ocean/Sunset/Forest — offered, awaiting response.
- Assumption: vibration/sound rely on browser/device support (Vibration API, Web Audio); no new dependencies needed.