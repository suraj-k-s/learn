// Pure logic (no DOM). Loaded after the content files. Tested in tests/content.test.mjs.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function track(id) { return find(TP.tracks, id); }
  function lang(id) { return find(TP.langs, id); }
  function lesson(id) { return find(TP.lessons, id); }

  // Lesson ids of a track in roadmap order (existing lessons only, no repeats).
  function trackLessons(id) {
    var t = track(id), out = [];
    if (!t) return out;
    t.steps.forEach(function (s) {
      (s.lessons || []).forEach(function (l) { if (lesson(l) && out.indexOf(l) < 0) out.push(l); });
    });
    return out;
  }
  // The first track (in site order) that contains the lesson.
  function primaryTrack(id) {
    for (var i = 0; i < TP.tracks.length; i++) if (trackLessons(TP.tracks[i].id).indexOf(id) >= 0) return TP.tracks[i].id;
    return null;
  }
  function stepOf(lessonId, trackId) {
    var t = track(trackId);
    if (!t) return null;
    for (var i = 0; i < t.steps.length; i++) if ((t.steps[i].lessons || []).indexOf(lessonId) >= 0) return { step: t.steps[i], index: i };
    return null;
  }
  function neighbours(id) {
    var t = primaryTrack(id);
    if (!t) return { prev: null, next: null, track: null };
    var list = trackLessons(t), i = list.indexOf(id);
    return { prev: i > 0 ? list[i - 1] : null, next: i < list.length - 1 ? list[i + 1] : null, track: t };
  }
  function langLessons(id) { return TP.lessons.filter(function (l) { return l.topic === id || (l.langs || []).indexOf(id) >= 0; }).map(function (l) { return l.id; }); }

  var PAGES = { languages: '/languages/', paths: '/paths/', az: '/a-z/' }; // single pages
  function parseRoute(hash) {
    var h = String(hash || '').replace(/^#/, '').trim();
    if (!h || h === 'home') return { view: 'home' };
    if (PAGES[h]) return { view: h };
    var m = h.match(/^(track|lang|lesson)-([a-z0-9-]+)$/);
    if (m) {
      var finder = { track: track, lang: lang, lesson: lesson }[m[1]];
      if (finder(m[2])) return { view: m[1], id: m[2] };
    }
    return { view: 'notfound', id: h };
  }

  // Real addresses. Views write links in the short form (#lesson-x); linkify turns them into /lessons/x/.
  var DIRS = { lesson: 'lessons', track: 'paths', lang: 'languages' };
  function url(hash) {
    var h = String(hash).replace(/^#/, ''), m = h.match(/^(track|lang|lesson)-([a-z0-9-]+)$/);
    return m ? '/' + DIRS[m[1]] + '/' + m[2] + '/' : PAGES[h] || (h.indexOf('az-') === 0 ? '/a-z/#' + h : '/');
  }
  function linkify(html) {
    return html.replace(/href="#(home|languages|paths|az|(?:track|lang|lesson)-[a-z0-9-]+)"/g, function (_, h) { return 'href="' + url(h) + '"'; });
  }
  function parsePath(path) {
    var p = String(path || '/').replace(/[?#].*$/, '').replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '');
    if (!p) return { view: 'home' };
    for (var g in PAGES) if (PAGES[g] === '/' + p + '/') return { view: g };
    for (var k in DIRS) if (p.indexOf(DIRS[k] + '/') === 0) return parseRoute(k + '-' + p.slice(DIRS[k].length + 1));
    return { view: 'notfound', id: p };
  }

  // ---- Syntax highlighting (small and safe: every piece is escaped) ----
  var KW = {
    js: 'const let var function return if else for while do break continue new class extends import export from of in typeof instanceof try catch finally throw switch case default true false null undefined this async await',
    ts: 'const let var function return if else for while new class interface type implements extends import export from of in true false null undefined number string boolean void',
    python: 'def return if elif else for while in not and or is None True False import from as class try except finally raise with lambda pass break continue print len range',
    sql: 'select from where and or not order by group having insert into values update set delete create table primary key integer text real join on as limit count sum avg min max asc desc distinct inner left null with over partition rank lag row_number case when then else end references check unique between in is like using round coalesce',
    dart: 'void main var final const int double String bool List if else for in while return class extends import true false null new print override super',
    kotlin: 'fun val var if else for while in return class import true false null when println listOf',
    swift: 'func let var if else for while in return class struct import true false nil print',
    java: 'public private static void class int double String boolean if else for while return new import true false null',
    c: 'int char float double void return if else for while include struct std cout using namespace',
    go: 'package import func var const if else for return range true false nil',
    csharp: 'using namespace class record interface struct enum static public private readonly void int decimal double string bool var new return if else for foreach in while switch async await try catch throw out lock with true false null get set',
    php: 'php echo declare function fn return if else elseif for foreach as while match default class final private public new array string int bool float true false null use namespace const endforeach',
    rust: 'fn let mut const if else for in while loop match return struct enum impl trait use mod pub move ref self Self true false Some None Ok Err dyn where as',
    ruby: 'def end class module if elsif else unless case when then while do return include attr_reader puts print p nil true false self rescue begin and or not yield',
    r: 'function if else for in while return TRUE FALSE NA NULL library',
    bash: 'git cd npm npx node flutter pip python if then else fi for in do done while echo exit set sudo ls cat grep mkdir cp mv rm find awk sed sort uniq cut head tail wc ssh chmod chown kill ps df free systemctl apt curl ping nslookup',
    yaml: 'true false'
  };
  var ALIAS = { javascript: 'js', typescript: 'ts', cpp: 'c', py: 'python', jsx: 'js', node: 'js', shell: 'bash' };
  var STR = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/.source;
  var NUM = /\b\d+(?:\.\d+)?\b/.source;
  var WORD = /[A-Za-z_]\w*/.source;
  var COM = { hash: /#[^\n]*/.source, dash: /--[^\n]*/.source, slash: /\/\/[^\n]*|\/\*[\s\S]*?\*\//.source };

  function wrap(cls, raw) { return '<i class="' + cls + '">' + esc(raw) + '</i>'; }

  function hlCode(src, l) {
    var set = {}, ci = l === 'sql';
    KW[l].split(' ').forEach(function (w) { set[w] = 1; });
    var com = l === 'python' || l === 'bash' || l === 'yaml' || l === 'ruby' || l === 'r' ? COM.hash : l === 'sql' ? COM.dash : COM.slash;
    var re = new RegExp('(' + com + ')|(' + STR + ')|(' + NUM + ')|(' + WORD + ')', 'g');
    var out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += wrap('c', m[0]);
      else if (m[2]) out += wrap('s', m[0]);
      else if (m[3]) out += wrap('n', m[0]);
      else if (set[ci ? m[0].toLowerCase() : m[0]]) out += wrap('k', m[0]);
      else out += esc(m[0]);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  function hlAttrs(raw) {
    return esc(raw)
      .replace(/([\w-]+)=/g, '<i class="a">$1</i>=')
      .replace(/(&quot;[\s\S]*?&quot;)/g, '<i class="s">$1</i>');
  }
  function hlHtml(src) {
    var re = /(<!--[\s\S]*?-->)|(<\/?)([a-zA-Z!][\w-]*)([^<>]*)(>)/g, out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += wrap('c', m[1]);
      else out += esc(m[2]) + wrap('k', m[3]) + hlAttrs(m[4]) + esc(m[5]);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  function hlCss(src) {
    var re = /(\/\*[\s\S]*?\*\/)|([^{}\n;]+)(?=\s*\{)|([\w-]+)(?=\s*:)|("[^"\n]*"|'[^'\n]*')|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|s|fr)?)/g;
    var out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      out += wrap(m[1] ? 'c' : m[2] ? 'k' : m[3] ? 'a' : m[4] ? 's' : 'n', m[0]);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  function highlight(src, l) {
    l = ALIAS[l] || l;
    if (l === 'html') return hlHtml(src);
    if (l === 'css') return hlCss(src);
    if (KW[l]) return hlCode(src, l);
    return esc(src);
  }

  // ---- Search ----
  var index = null;
  // Address part for an A-Z entry: "C++" -> az-c-plus-plus, ".NET" -> az-dot-net
  function azId(name) {
    return 'az-' + name.toLowerCase().replace(/\+/g, '-plus').replace(/#/g, '-sharp').replace(/^\./, 'dot-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function searchIndex() {
    if (index) return index;
    index = [];
    TP.tracks.forEach(function (t) { index.push({ kind: 'Path', title: t.name, text: (t.short + ' ' + t.goal).toLowerCase(), href: '#track-' + t.id }); });
    TP.langs.forEach(function (l) { index.push({ kind: 'Language', title: l.name, text: (l.usedFor + ' ' + l.what + ' ' + (l.alias || '')).toLowerCase(), href: '#lang-' + l.id }); });
    TP.lessons.forEach(function (l) {
      var topic = lang(l.topic) ? lang(l.topic).name : l.topic;
      index.push({ kind: 'Lesson', title: l.title, text: (l.summary + ' ' + topic + ' ' + (l.tags || '')).toLowerCase(), href: '#lesson-' + l.id });
    });
    (TP.az || []).forEach(function (e) { if (!lang(e.link.replace('#lang-', ''))) index.push({ kind: 'A–Z', title: e.name, text: e.text.toLowerCase(), href: '#' + azId(e.name) }); });
    return index;
  }
  function search(q, max) {
    q = String(q || '').toLowerCase().trim();
    if (!q) return [];
    var words = q.split(/\s+/);
    return searchIndex().map(function (e) {
      var t = e.title.toLowerCase(), s = 0;
      if (t === q) s += 100; else if (t.indexOf(q) === 0) s += 50; else if (t.indexOf(q) >= 0) s += 30;
      words.forEach(function (w) { if (t.indexOf(w) >= 0) s += 10; else if (e.text.indexOf(w) >= 0) s += e.kind === 'A–Z' ? 1 : 4; else s -= 1000; });
      return { e: e, s: s };
    }).filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, max || 8)
      .map(function (x) { return x.e; });
  }

  // "members (id, name, city); books (id, title)" from the CREATE TABLE lines of a lesson's setup script
  function sqlTables(setup) {
    var re = /create\s+table\s+(\w+)\s*\(([^;]*)\)\s*;/gi, out = [], m;
    while ((m = re.exec(setup || ''))) {
      var cols = m[2].replace(/\([^()]*\)/g, '').split(',').map(function (c) { return c.trim().split(/\s+/)[0]; })
        .filter(function (c) { return c && !/^(primary|unique|foreign|check|constraint)$/i.test(c); });
      out.push(m[1] + ' (' + cols.join(', ') + ')');
    }
    return out.join('; ');
  }

  TP.core = {
    esc: esc, track: track, lang: lang, lesson: lesson, trackLessons: trackLessons, primaryTrack: primaryTrack,
    stepOf: stepOf, neighbours: neighbours, langLessons: langLessons, parseRoute: parseRoute, parsePath: parsePath, url: url, azId: azId, linkify: linkify, highlight: highlight, search: search, sqlTables: sqlTables
  };
})();
