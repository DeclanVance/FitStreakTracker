FitStreak — Student Fitness & Wellness Tracker

FitStreak is a vibrant, mobile-friendly, browser-based fitness and activity tracker built for students. It runs 100% locally in the browser using localStorage—with no login, no account, and no backend—so every user gets a fast, private, single-user tracker that remembers their progress across refreshes and reopens.

Built for IAIB 2026, FitStreak starts from a strict zero-initial-data state (no pre-seeded or randomized sample entries), prompting you to log your very first activity in seconds and immediately showing how each session shapes your week.

Live Demo & Video

Live App: [Add your public GitHub Pages / deployed URL here]

Demo Video (2–3 min): [Add your Unlisted YouTube or public Google Drive link here]

Core Features (F1–F6)

Quick Activity Logging & Strict Validation (F1)

Log entries with Date, Activity (Walking, Cycling, Sports, Running, Yoga), Minutes, and Energy after (1–5).

Clear inline errors block blank fields, impossible calendar dates (e.g., Feb 30, Apr 31), future dates, non-positive/non-numeric minutes, and out-of-range energy ratings.

Zero-Initial-Data Persistence (F2)

Starts completely empty (0 active minutes, 0/7 active days) with a clean prompt to log your first activity.

All entries, goals, theme preferences, and wellness logs persist strictly in browser localStorage with zero external database or authentication.

Edit, Delete & Empty States (F3)

Edit any saved activity using the exact same strict validation rules, or delete any entry.

Totals, charts, progress bars, and smart alerts recalculate immediately after every change.

History, Filters & Search (F4)

Displays all saved entries newest first.

Includes a category filter, start/end date range filter, text search bar, and clear/reset button.

Filters only narrow the history list—dashboard stats and smart alerts always calculate from the full dataset.

Weekly Goal & "Last 7 Days" Dashboard (F5)

Customizable weekly active-minutes goal (default: 300 minutes), saved in localStorage.

Clearly labeled "Last 7 days" (today plus the 6 prior days), showing total active minutes, active days count, a minutes-by-activity-type chart, and a goal progress bar.

Smart Alerts (F6)

Automatically recalculated on load and after every add, edit, delete, or goal change:

If no activity is logged in the last 3 days: "No activity logged for 3 days. Time to move!"

Otherwise: "You're [X] minutes short of this week's goal." (or a celebratory message once the 7-day goal is reached).

Bonus & Wellness Features

5 Selectable Themes: Switch between Light, Dark, Ocean, Sunset, and Forest palettes (persisted in localStorage) with strong text contrast on mobile and desktop.

Optional Distance Tracking: Add distance (km) when logging or editing Running and Cycling sessions.

Daily Hydration Counter: Track daily water intake in glasses against a daily target, resetting automatically on each new day.

Playful Animations & Illustrations: Includes a brief, skippable cartoonish welcome animation, hand-drawn style inline SVG icons/drawings, and subtle micro-animations.

Collapsible Wellness Hub (100% Local & Optional):

Sleep Tracker: Log date and hours slept with a running average.

Period Tracker: Private local cycle start/end date log with days-since counter.

Mood & Anxiety Check-In: Quick daily mood selector, anxiety rating (1–5), and short note.

Diet / Meal Log: Lightweight meal notes grouped by meal type.

Yoga Exercises: 5 preset beginner poses with instructions and built-in countdown timers.

Quick Doodle Pad: Compact HTML5 canvas drawing pad for quick brain breaks (saved locally).

Privacy & Data Storage

No backend, no accounts, no tracking.

All data stays inside your browser's localStorage on your device.

No API keys, tokens, or passwords are used or committed in this repository.

Tools, AI & Libraries Used

In accordance with IAIB 2026 submission guidelines:

App Builders / Prototyping: Base44, Bolt

AI Assistants: Gemini

Frontend Stack: HTML, CSS, JavaScript / React (with inline SVGs and CSS variables for theming)

Hosting: GitHub Pages

How to Run Locally

Clone or download this repository:

git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git


Open the project folder:

If it is a static build (index.html), open index.html directly in your browser or serve it with a local static server.

If it is a Vite/React source build, run:

npm install
npm run dev


Open the app in a fresh/incognito window to test the clean zero-initial-data experience.
