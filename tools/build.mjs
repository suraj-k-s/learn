// Writes one HTML page per lesson, path and language, plus sitemap.xml and robots.txt.
// Run after changing lessons, views or index.html:  node tools/build.mjs
// index.html is the home page and also the template: edit its head, header and footer there.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://learn.surajks.com';
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

export function pages() {
  const template = read('index.html');
  const noop = () => {};
  const ctx = vm.createContext({ console, TextEncoder, btoa, addEventListener: noop, document: { getElementById: () => null } });
  ctx.window = ctx;
  ctx.TP = { tracks: [], langs: [], lessons: [], build: true };
  for (const [, src] of template.matchAll(/<script src="\/([^"?]+)/g)) vm.runInContext(read(src), ctx, { filename: src });
  const { TP } = ctx, C = TP.core;
  const homeDesc = template.match(/<meta name="description" content="([^"]*)"/)[1];

  function page(hash, desc) {
    const v = TP.view(C.parseRoute(hash)), url = SITE + C.url(hash), title = C.esc(TP.pageTitle(v));
    const set = (html, re, value) => {
      if (!re.test(html)) throw new Error(`index.html is missing ${re}`);
      return html.replace(re, (_, a, b) => a + value + b);
    };
    let h = template;
    h = set(h, /(<title>)[^<]*(<\/title>)/, title);
    h = set(h, /(<meta name="description" content=")[^"]*(")/, desc);
    h = set(h, /(<link rel="canonical" href=")[^"]*(")/, url);
    h = set(h, /(<meta property="og:title" content=")[^"]*(")/, title);
    h = set(h, /(<meta property="og:description" content=")[^"]*(")/, desc);
    h = set(h, /(<meta property="og:url" content=")[^"]*(")/, url);
    return set(h, /(<main id="main" tabindex="-1">)[\s\S]*?(<\/main>\n<footer)/, C.linkify(v.html));
  }

  const list = [['#home', homeDesc], ['#languages', 'Which programming language should you learn first? Compare 18 languages by what you want to build, in plain words.'],
    ['#paths', `All ${TP.tracks.length} free learning paths, from your first lesson to building real projects: web, mobile, AI, networking, Linux, cybersecurity, cloud, DevOps, databases, data, testing, design, games, IoT and blockchain.`],
    ['#az', `${TP.az.length} IT words from A to Z, each explained in simple English, with links to free lessons.`],
    ...TP.tracks.map((t) => ['#track-' + t.id, C.esc(t.goal)]),
    ...TP.langs.map((l) => ['#lang-' + l.id, C.esc(l.what)]),
    ...TP.lessons.map((l) => ['#lesson-' + l.id, C.esc(l.summary)])];
  const out = new Map();
  for (const [hash, desc] of list) out.set(C.url(hash).slice(1) + 'index.html', page(hash, desc));
  out.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    list.map(([hash]) => `<url><loc>${SITE}${C.url(hash)}</loc></url>`).join('\n') + '\n</urlset>\n');
  out.set('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = pages();
  // These four folders hold only generated pages.
  for (const d of ['lessons', 'paths', 'languages', 'a-z']) fs.rmSync(path.join(root, d), { recursive: true, force: true });
  for (const [f, html] of files) {
    fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
    fs.writeFileSync(path.join(root, f), html);
  }
  console.log(`Wrote ${files.size} files`);
}
