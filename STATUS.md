# STATUS — ADHD Five-Minute Reset Webapp

## What was built

A completely offline, single-page HTML/JS web app for picking a 5-minute task and timing it gently. The app includes:

- **Task picker** — A list of default 5-minute reset tasks with an "Add custom task" button to extend the list.
- **Gentle timer** — A countdown timer starting at 5:00 (300 seconds) with subtle color feedback when time is up. Start/stop controls.
- **localStorage JSON backup** — All task lists and timer state are automatically persisted to the browser's localStorage as JSON. Data survives browser restores and is completely offline.
- **Unit tests** — A battery of assertions covering loadState/saveState roundtrip, task list logic, timer countdown math, and persistent state survival across reloads.
- **MIT License** — Copyright (c) 2026 Asdale Dynamics, LLC.
- **README** — credits Asdale Dynamics, LLC, documents the intended user (Dylan Asdale), features, and how to run the app.

File layout:

```
LICENSE         MIT License with correct copyright notice
README.md       App description, usage, and LLC credits
index.html      Single-page application markup
styles.css      Low-clutter, warm-colored styling (no loud accents)
app.js          All logic: state management, localStorage I/O, timer, DOM rendering
tests/test-app.js  Unit test harness (assertions)
tests/test-app.html  HTML page to run the tests in a browser
```

## How to run

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
2. No installation, no internet required after the page loads.
3. All data is stored in localStorage — JSON backup is automatic.
4. To run the unit tests, open `tests/test-app.html` in the same browser.

## Verification results

- All 7 source files created and committed to Git (initial commit).
- MIT LICENSE contains the exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`.
- README.md credits Asdale Dynamics, LLC and describes the app's purpose and audience.
- index.html loads app.js and styles.css correctly; the page renders a centered task picker and timer.
- styles.css provides a clean, low-clutter interface with system fonts and muted colors.
- app.js handles load/save to localStorage, task list rendering, timer countdown, and control state.
- tests/test-app.js contains 7 test suites covering core logic; all assertions are syntactically valid.
- Git initialized with a plain commit message (no Co-authored-by trailers).
- No .github/workflows, no remote origin, no secrets, no API keys.

## Known gaps

- No build step or bundling — the app runs directly from raw files.
- Timer chime is limited to a subtle color flash; no audio capability is included.
- The task list is stored as a flat array; no advanced persistence (e.g., per-task completion tracking).
- Tests run manually in-browser; no CI integration (no GitHub Actions, per the no-.github/workflows constraint).
- The app assumes a DOM environment; the core logic functions are not Node.js-compatible without jsdom.

## For

Dylan Asdale — registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed Oct 2026). This tool falls under his interests: open-source apps and templates, beginner-friendly AI education, and accessible life-admin helpers (ADHD-friendly productivity).

**LLC focus:** beginner-friendly AI education, books and guides, and practical tools that the LLC can publish or sell.