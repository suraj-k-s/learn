# TechPath Implementation Plan

> The plan for the first version, finished in December 2026. See `docs/design.md` for how the site works now.

**Goal:** A free static learning site with Web, Mobile, AI & ML roadmaps, 13 language pages and ~30 full lessons.
**Architecture:** One `index.html` shell; hash routes (`#track-web`, `#lang-python`, `#lesson-html-first-page`);
content as data files; DOM-free logic in `js/core.js` (tested in Node); rendering in `js/app.js`; code running in `js/runner.js`.
**Tech stack:** Plain HTML/CSS/JS. Pyodide v0.26.4 (CDN, loaded on first Run) for Python and SQL (sqlite3). Sandboxed iframe for HTML/JS.
**Spec:** `docs/design.md`

## Global constraints
- Free, no login, no build step. Works at 360px wide. Dark mode follows the device.
- Hash names are ASCII letters, digits, hyphens only (artifact host passes only plain `#name`).
- Every lesson: idea → real-life example → key points → code → try it → 3-question quiz → next.

## Review focus
1. A roadmap step pointing at a lesson id that doesn't exist → test fails (content test).
2. Quiz answer index out of range → test fails.
3. Unknown hash (`#lesson-nope`) → friendly "not found" page, not a blank screen.
4. Python fails to load (offline) → clear message, Run works again later.
5. localStorage missing/throwing → site still works, progress just isn't kept.

## Files
- `index.html` — shell, header/nav/search, footer, script tags
- `css/style.css` — all styles
- `js/content/tracks.js` — 4 tracks (start, web, mobile, ai) with steps
- `js/content/languages.js` — 13 languages
- `js/content/lessons-*.js` — start, html, css, js, python, sql, mobile, ai
- `js/core.js` — `parseRoute(hash)`, `trackLessons(track)`, `primaryTrack(id)`, `neighbours(id)`, `highlight(src, lang)`, `esc(s)`, `searchIndex()`, `search(q)`
- `js/runner.js` — `TP.runCode(lang, code, ui, setup)`
- `js/app.js` — views + behaviours
- `tests/content.test.mjs` — content integrity + core functions

## Tasks
- [x] 1. Core + content test (`node --test tests`) — write test first, then `core.js`, then content.
- [x] 2. Content: tracks, languages, lessons; test passes.
- [x] 3. Shell, styles, views (home with metro map, track, language, lesson, languages, not found).
- [x] 4. Runner: HTML/JS iframe with console capture; Python and SQL through Pyodide.
- [x] 5. Browser check at 1280px and 375px; fix; publish preview artifact.
