# TechPath — design (approved 2026-12-09)

## How it works now (updated 2026-12-23)
The sections after this one are the original plan. These parts have changed since:
- Live at https://learn.surajks.com on GitHub Pages. A push to `main` publishes the site.
- 237 lessons, 18 languages and 18 paths. No step is "coming soon".
- Paths with a `group` in tracks.js ('core': computer science, networking, Linux; 'ops': security, cloud, DevOps; 'data': databases, data, testing; 'make': design, games, IoT, blockchain) have four levels: Beginner, Intermediate, Advanced, Master.
- Look (2026-12-23): one dark "star map" theme. Moving parts are in `js/space.js` (map, planets, ship toy, finish burst); they stop off screen and with reduced motion. The metro map is gone.
- `/a-z/` explains more than 400 IT words (`js/content/az.js`, one line each). `/paths/` lists every path.
- Linux tasks open WebVM, a free Linux in the browser. It has no `ps`, `top`, systemd or running cron.
- Security lessons teach defence and legal practice only. Cloud prices in examples are invented, and the lessons say so.
- Docker, Kubernetes and Terraform output is example output and was not run.
- Playwright and k6 files in the testing lessons are examples and were not run.
- Python lessons must also be checked in the browser: Pyodide lacks a few things, such as `hashlib.pbkdf2_hmac`.
- `tests/run-code.mjs` runs examples: JavaScript, Python and Bash here, compiled languages on godbolt.org, PHP and R on wandbox.org.
- Arduino, MicroPython, Godot and Solidity files in the lessons are examples and were not run.
- All five content batches are done: every path has the four levels.
- Every page has a real address (`/lessons/<id>/`, `/paths/<id>/`, `/languages/<id>/`). Old `#lesson-<id>` links still work.
- There is a build step: `tools/build.mjs` writes the pages, `sitemap.xml` and `robots.txt`. Do not edit those files by hand.
- SQL runs on Python's built-in sqlite3, not sql.js. C, C++ and Java open in Compiler Explorer.

### Changing the site
1. Edit lessons in `js/content/`, or the header and footer in `index.html`. A new lesson also needs its id in `js/content/tracks.js`.
2. If a CSS or JS file changed, raise the `?v=` number everywhere in `index.html`.
3. Run `node tools/build.mjs`, then `node --test tests`. The tests fail if the pages are out of date.
4. If example code changed, run `node tests/check-outputs.mjs` (needs Python and Bash), and `node tests/check-compiled.mjs` for C, C++, Java and Go (sends the code to godbolt.org).
5. Commit and push.

Keep the `CNAME` and `google*.html` files: they hold the web address and Google's ownership check.

## Intent
A completely free website where a total beginner can learn technology — web, mobile, AI and ML —
in a logical order, with the programming languages each path needs. Easy words, real-life examples,
hands-on code. No login, no paywall.

## Goals
- Clear step-by-step roadmaps for Web, Mobile, AI & ML; each step says why it comes next.
- A "Start Here" track: how computers, the internet and code work.
- A page per language: HTML, CSS, JavaScript, TypeScript, Python, SQL, Java, Kotlin, Swift, Dart, C, C++, Go.
- Every lesson uses one pattern: idea + real-life example → small code → Try it → 3-question quiz → What's next.
- Code runs in the browser for HTML, CSS, JavaScript, Python and SQL; other languages show code + output.
- Search, dark mode, "mark as done" progress saved in the browser.
- Works well on phones.

## Non-goals (v1)
- Accounts, server, database, certificates, payments.
- Translations into spoken languages.
- Every lesson written: v1 has ~30 full lessons; the rest of each roadmap shows "coming soon".

## Anti-goals
- Jargon without explanation; walls of text; anything that costs the learner money or a sign-up.

## Approaches considered
1. **Static site, no server (chosen)** — free hosting anywhere, fast, browser-run code, local progress.
2. Full app with accounts + database — cross-device progress, but login friction, server upkeep, slower to build.
3. Docs-site generator (Docusaurus) — quick for text, less hands-on, needs a build step.

## Decisions (builder's calls, marked)
- Single-page app with hash routes (`#/track/web`, `#/lesson/html-1`) so it works from any static host
  and from a single preview link. *(builder's call)*
- Plain HTML/CSS/JS, no build step, no framework. *(builder's call)*
- Content lives in `js/content/*.js` as data objects so new lessons are added by copying one block. *(builder's call)*
- Python runs via Pyodide and SQL via sql.js, loaded from a CDN only when a learner presses Run. *(builder's call)*
- HTML/CSS/JS run in a sandboxed iframe. *(builder's call)*
- Name "TechPath" is a placeholder.
