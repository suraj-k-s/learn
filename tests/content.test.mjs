// Content integrity and core logic tests. Run: node --test tests
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

export function loadTP() {
  const ctx = vm.createContext({ console });
  ctx.window = ctx;
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const srcs = [...html.matchAll(/<script src="\/(js\/[^"?]+)[^"]*"/g)] // ignore ?v= version numbers
    .map((m) => m[1])
    .filter((s) => !s.endsWith('app.js') && !s.endsWith('runner.js'));
  for (const s of srcs) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s });
  return ctx.TP;
}

const TP = loadTP();
const plain = (x) => JSON.parse(JSON.stringify(x)); // objects come from another realm (vm)
const C = TP.core;
const RUNNABLE = ['html', 'js', 'python', 'sql'];
const ID = /^[a-z0-9-]+$/;

test('every content file is loaded and core exists', () => {
  assert.ok(C, 'TP.core missing');
  assert.equal(TP.tracks.length, 18);
  assert.deepEqual(plain(TP.tracks.map((t) => t.id)), ['start', 'web', 'mobile', 'ai', 'systems', 'cs', 'net', 'linux', 'security', 'cloud', 'devops', 'databases', 'data', 'testing', 'design', 'games', 'iot', 'blockchain']);
});

test('there are at least 30 lessons with unique, hash-safe ids', () => {
  assert.ok(TP.lessons.length >= 30, `only ${TP.lessons.length} lessons`);
  const ids = TP.lessons.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate lesson id');
  for (const id of ids) assert.match(id, ID);
});

test('every lesson follows the lesson pattern', () => {
  for (const l of TP.lessons) {
    const where = `lesson ${l.id}`;
    for (const k of ['title', 'summary', 'intro', 'topic']) assert.ok(l[k], `${where}: missing ${k}`);
    assert.ok(l.minutes > 0, `${where}: minutes`);
    assert.ok(l.example && l.example.title && l.example.html, `${where}: example`);
    assert.ok(Array.isArray(l.points) && l.points.length >= 3, `${where}: points`);
    assert.ok(Array.isArray(l.code) && l.code.length >= 1, `${where}: code`);
    for (const c of l.code) assert.ok(c.lang && c.src, `${where}: code snippet`);
    assert.ok(l.tryit && l.tryit.task, `${where}: tryit`);
    if (l.tryit.external) {
      assert.ok(C.lang(l.tryit.external)?.play, `${where}: external playground for ${l.tryit.external}`);
      assert.ok(l.code.every((c) => c.out), `${where}: non-runnable code needs out`);
    } else if (l.tryit.link) {
      assert.ok(l.tryit.link.label && /^https:\/\//.test(l.tryit.link.url), `${where}: tryit link`);
      assert.ok(l.code.every((c) => c.out || ['html', 'css'].includes(c.lang)), `${where}: code that cannot run here needs out`);
    } else {
      assert.ok(RUNNABLE.includes(l.tryit.lang), `${where}: tryit lang ${l.tryit.lang}`);
      assert.ok(l.tryit.starter, `${where}: starter`);
      if (l.tryit.lang === 'sql') assert.ok(l.tryit.setup, `${where}: sql setup`);
    }
    assert.equal(l.quiz.length, 3, `${where}: quiz needs 3 questions`);
    for (const q of l.quiz) {
      assert.ok(q.q && q.why, `${where}: question text/why`);
      assert.ok(q.options.length >= 2, `${where}: options`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${where}: answer index for "${q.q}"`);
    }
  }
});

test('tracks only point at real lessons, and every lesson is on a track', () => {
  const onTrack = new Set();
  for (const t of TP.tracks) {
    assert.match(t.id, ID);
    for (const k of ['name', 'short', 'goal', 'forWho', 'badge']) assert.ok(t[k], `track ${t.id}: ${k}`);
    for (const s of t.steps) {
      assert.ok(s.short && s.title && s.why, `track ${t.id}: step fields`);
      assert.ok((s.lessons || []).length || (s.soon || []).length, `track ${t.id} step ${s.title}: empty`);
      for (const id of s.lessons || []) {
        assert.ok(C.lesson(id), `track ${t.id} points at missing lesson ${id}`);
        onTrack.add(id);
      }
    }
    for (const lid of t.langs || []) assert.ok(C.lang(lid), `track ${t.id}: unknown language ${lid}`);
  }
  for (const l of TP.lessons) assert.ok(onTrack.has(l.id), `lesson ${l.id} is on no track`);
});

test('the 18 languages are all there and complete', () => {
  const want = ['html', 'css', 'javascript', 'typescript', 'python', 'sql', 'java', 'kotlin', 'swift', 'dart', 'c', 'cpp', 'go', 'csharp', 'php', 'rust', 'ruby', 'r'];
  assert.deepEqual(plain(TP.langs.map((l) => l.id).sort()), [...want].sort());
  for (const l of TP.langs) {
    for (const k of ['name', 'what', 'why', 'usedFor', 'runs', 'group']) assert.ok(l[k], `lang ${l.id}: ${k}`);
    assert.ok(l.hello && l.hello.src && l.hello.out, `lang ${l.id}: hello`);
    assert.ok(l.docs && /^https:\/\//.test(l.docs.url), `lang ${l.id}: docs link`);
    assert.ok([1, 2, 3].includes(l.level), `lang ${l.id}: level`);
  }
  for (const les of TP.lessons) {
    assert.ok(['start', 'web', 'mobile', 'ai', 'cs', 'net', 'linux', 'sec', 'cloud', 'devops', 'db', 'data', 'test', 'ux', 'game', 'iot', 'chain'].includes(les.topic) || C.lang(les.topic), `lesson ${les.id}: topic ${les.topic}`);
  }
});

test('parseRoute maps hashes to views and rejects unknown ids', () => {
  assert.deepEqual(plain(C.parseRoute('')), { view: 'home' });
  assert.deepEqual(plain(C.parseRoute('#home')), { view: 'home' });
  assert.deepEqual(plain(C.parseRoute('#languages')), { view: 'languages' });
  assert.deepEqual(plain(C.parseRoute('#track-web')), { view: 'track', id: 'web' });
  assert.deepEqual(plain(C.parseRoute('#lang-python')), { view: 'lang', id: 'python' });
  assert.deepEqual(plain(C.parseRoute('#lesson-html-first-page')), { view: 'lesson', id: 'html-first-page' });
  assert.equal(C.parseRoute('#lesson-nope').view, 'notfound');
  assert.equal(C.parseRoute('#track-').view, 'notfound');
  assert.equal(C.parseRoute('#/weird/path').view, 'notfound');
});

test('every step of every path has a ready lesson', () => {
  for (const { id } of TP.tracks) {
    for (const s of C.track(id).steps) assert.ok((s.lessons || []).some((l) => C.lesson(l)), `${id} step ${s.title} has no lesson`);
  }
});

test('neighbours follow the primary track order', () => {
  const start = C.trackLessons('start');
  assert.equal(start.length, 9);
  assert.deepEqual(plain(C.neighbours(start[0])), { prev: null, next: start[1], track: 'start' });
  const web = C.trackLessons('web');
  assert.equal(C.neighbours(web[web.length - 1]).next, null);
  assert.equal(C.primaryTrack('sql-select'), 'web');
  assert.equal(C.primaryTrack('py-basics'), 'ai');
  assert.equal(C.primaryTrack('js-basics'), 'web');
});

test('highlight escapes markup and marks keywords', () => {
  const h = C.highlight('if (a < b) { return "x"; } // done', 'js');
  assert.ok(!h.includes('< b'), 'raw < leaked');
  assert.ok(h.includes('&lt;'));
  assert.ok(h.includes('<i class="k">if</i>'));
  assert.ok(h.includes('<i class="s">&quot;x&quot;</i>'));
  assert.ok(h.includes('<i class="c">// done</i>'));
  const p = C.highlight('# note\nprint("hi")', 'python');
  assert.ok(p.includes('<i class="c"># note</i>'));
  const t = C.highlight('<p class="a">Hi & bye</p>', 'html');
  assert.ok(t.includes('&amp;') && !t.includes('Hi & bye'));
  assert.equal(C.highlight('<b>', 'unknown-lang'), '&lt;b&gt;');
});

test('search finds the language page first and ignores empty queries', () => {
  assert.deepEqual(plain(C.search('   ')), []);
  const r = C.search('python');
  assert.equal(r[0].href, '#lang-python');
  assert.ok(r.length <= 8);
  assert.ok(C.search('flexbox').some((x) => x.href === '#lesson-css-flexbox'));
  assert.deepEqual(plain(C.search('zzzqqq')), []);
});

test('every page has its own address, and the address leads back to it', () => {
  const all = ['#home', '#languages', '#paths', '#az', ...TP.tracks.map((t) => '#track-' + t.id), ...TP.langs.map((l) => '#lang-' + l.id), ...TP.lessons.map((l) => '#lesson-' + l.id)];
  assert.equal(new Set(all.map(C.url)).size, all.length);
  for (const h of all) assert.deepEqual(plain(C.parsePath(C.url(h))), plain(C.parseRoute(h)), h);
  assert.equal(C.url('#lesson-py-basics'), '/lessons/py-basics/');
  assert.equal(C.parsePath('/lessons/nope/').view, 'notfound');
  assert.equal(C.linkify('<a href="#lang-go">x</a> <a href="#">y</a>'), '<a href="/languages/go/">x</a> <a href="#">y</a>');
});

test('generated pages are up to date, unique, and link only to pages that exist', async () => {
  const { pages } = await import('../tools/build.mjs');
  const files = pages();
  const titles = new Set(), descs = new Set();
  for (const [f, html] of files) {
    assert.equal(fs.readFileSync(path.join(root, f), 'utf8'), html, `${f} is old: run node tools/build.mjs`);
    if (!f.endsWith('.html')) continue;
    titles.add(html.match(/<title>([^<]*)/)[1]);
    descs.add(html.match(/name="description" content="([^"]*)/)[1]);
    assert.equal((html.match(/<h1/g) || []).length, 1, `${f}: one h1`);
    for (const [, h] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) assert.ok(files.has((h.slice(1) || '') + 'index.html'), `${f} links to ${h}`);
    assert.ok(!/<a [^>]*href="#(?!letter-)[a-z]/.test(html.replace(/<pre>[\s\S]*?<\/pre>/g, '')), `${f}: old-style link`);
  }
  const n = 4 + TP.tracks.length + TP.langs.length + TP.lessons.length;
  assert.equal(titles.size, n);
  assert.equal(descs.size, n);
  assert.equal((files.get('sitemap.xml').match(/<loc>/g) || []).length, n);
});

test('all paths go from beginner to master in order', () => {
  for (const t of TP.tracks) {
    const levels = plain(t.steps.map((s) => s.level));
    assert.deepEqual([...levels].sort(), levels, t.id);
    assert.deepEqual([...new Set(levels)], [1, 2, 3, 4], t.id);
  }
});

test('A-Z covers every letter, with unique words and working links', () => {
  assert.ok(TP.az.length >= 300);
  const ids = TP.az.map((e) => C.azId(e.name));
  assert.equal(new Set(ids).size, ids.length, 'duplicate word');
  for (const ch of 'abcdefghijklmnopqrstuvwxyz') assert.ok(TP.az.some((e) => e.name.toLowerCase().startsWith(ch)), `no word for ${ch}`);
  for (const e of TP.az) {
    assert.ok(e.name && e.area && e.text.length > 15, e.name);
    if (e.link) assert.notEqual(C.parseRoute(e.link).view, 'notfound', `${e.name}: ${e.link}`);
  }
  assert.equal(C.url(C.search('kubernetes')[0].href), '/a-z/#az-kubernetes');
});

test('SQL lessons name the tables that are ready to use', () => {
  assert.equal(C.sqlTables('CREATE TABLE a (id INTEGER PRIMARY KEY, b_id INTEGER REFERENCES b(id), n TEXT, UNIQUE (b_id, n));'), 'a (id, b_id, n)');
  for (const l of TP.lessons) if (l.tryit && l.tryit.lang === 'sql') assert.match(C.sqlTables(l.tryit.setup), /^\w+ \(\w+/, l.id);
});
