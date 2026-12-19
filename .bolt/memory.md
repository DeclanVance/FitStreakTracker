# Project memory

## Product intent & audience

- FitStreak: client-side-only fitness activity tracker; single user, no backend/accounts/auth — all data in browser localStorage.
- Core features: activity log (Date, Activity type, Minutes, Energy rating), weekly goal (default 300 min, editable, persisted), "Last 7 days" dashboard (total minutes, active days X/7, minutes-by-activity donut chart, progress bar), smart alerts, filterable history (category, date range, text search, reset).
- "This week" = today + 6 prior days (rolling), never a calendar week; metrics labeled "Last 7 days".
- Smart alerts recalc on every add/edit/delete/goal change; exact wording required: "No activity logged for 3 days. Time to move!" / "You're [X] minutes short of this week's goal." / congratulatory message when goal met.
- Collapsible "Wellness Hub" (closed by default) below History, six tabbed self-care tools — Sleep, Period, Mood, Meals, Yoga, Doodle. Hub leaves existing features, dashboard, alerts, and existing localStorage keys untouched.

## Brand personality & voice

- Encouraging, task-first, direct; alert strings are fixed by spec — never paraphrase them.
- Motivational empty-state tone; layered playful, cute flat-cartoon charm (mascot sneaker, doodles, upbeat student-friendly quotes) without undermining the direct voice.

## Visual design & UX direction

- Clean, modern, card-based dashboard; form, progress, alerts, stats visible without scrolling; large touch targets; fully responsive, no horizontal scroll.
- Inline validation errors next to each field; identical validation for create and edit; invalid saves blocked.
- Hub tools follow same patterns: inline errors, newest-first lists with delete, instant save/recalc.
  - Sleep: Date + Hours (0.5–24), average-hours summary card.
  - Period: single date input ("Period start date") + optional note; "days since last logged date" from start date only; legacy end dates load but are not shown; private/local.
  - Mood: mood selector (Great/Good/Okay/Low/Stressed) required, optional anxiety 1–5, optional note.
  - Meals: Date, Meal type, description; "Today's meals" + recent history.
  - Yoga: 5 beginner poses, per-pose 30s/60s timers; finish = chime + vibration (feature-detected) + "Done" visual, silent-safe fallbacks.
  - Doodle: canvas, color swatches, brush sizes, Clear, Save-to-gallery (data URLs in localStorage, deletable).
- Cartoon doodle layer (flat-cartoon inline SVGs — sneaker, sparkles, plant, moon, droplet, cloud, dotted accents):
  - Decorations now always visible, not just in empty states: floating sneaker/sparkle/plant in wide dashboard margins on desktop; dotted accent next to History heading; Hub header doodles (moon, droplet, plant) visible on mobile too, sized down to avoid crowding.
  - Sneaker mascot redesigned: sole with tread marks, laces, heel tab, motion sparks, smiley face; used in splash and dashboard margin.
  - All use CSS theme variables/currentColor, no external images; float keyframe animation; progressive on wider screens.
- Splash: ~2s auto-fade, no Skip button (removed per user); bouncing sneaker mascot + sparkles + FitStreak title + random quote from five originals; reduced-motion gets near-instant fade, animations off.
- Five themes: Light, Dark, Ocean, Sunset, Forest — style entire app incl. Hub, charts, history, doodles, splash. Ocean/Sunset/Forest have light+dark variants auto-following prefers-color-scheme (no manual toggle yet). Fixed multi-glow gradient page backgrounds; per-theme surfaces. Theme persisted and applied before first paint (no flash).

## Decisions, constraints & rationale

- Zero sample/seed data: initial arrays `[]` when localStorage empty; no hardcoded fallbacks; stale keys purged/ignored on load.
- Wellness Hub uses separate storage keys; existing activity/goal/theme keys untouched.
- Filters apply only to displayed history; dashboard/alerts compute from full dataset. History newest-first; delete on any entry; edit reuses same validation; instant recalc after mutations.
- All persistence is localStorage only; no secrets, tokens, or auth involved.
- Doodles drawn inline (offline-safe, suits GitHub Pages-style hosting); animations via CSS keyframes.
- Dependencies limited to Tailwind + lucide-react per `.bolt/prompt` global instructions.
- User explicitly chose: always-visible doodles, redesigned sneaker, no splash Skip button — implemented as pure visual-layer changes, no features/data/themes touched.

## Open questions & assumptions

- Assumed activity categories fixed: Walking, Cycling, Sports, Running, Yoga.
- Energy rating scale assumed 1–5; interpretation beyond logging undefined.
- Congratulatory alert wording when goal met not specified verbatim — may need confirmation.
- Open: manual per-theme light/dark toggle vs auto prefers-color-scheme — offered, awaiting response.
- Considered (offered): 7-day mini bar chart of most active days — not requested/confirmed.
- Splash quote set (five originals) not yet reviewed by user — open to tweaks.
- Assumption: vibration/sound rely on browser/device support (Vibration API, Web Audio); no new dependencies.
- Unverified by implementer: doodle/text overlap on user's specific screen sizes — user asked to report any overlap for adjustment.