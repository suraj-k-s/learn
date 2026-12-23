// Pages, map, quizzes, progress and search. Every page has its own address (see TP.core.parsePath);
// tools/build.mjs writes the same views into HTML files, so run it after changing lessons or views.
(function () {
  'use strict';
  var TP = window.TP, C = TP.core, esc = C.esc;
  var main = document.getElementById('main');
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ---- Progress (this browser only; the site works without it) ----
  var KEY = 'techpath-v1';
  var state = (function () {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === 'object') return { done: s.done || {}, last: s.last || null };
    } catch (e) { /* storage blocked */ }
    return { done: {}, last: null };
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ } }
  function isDone(id) { return !!state.done[id]; }
  function setDone(id, v) { if (v) state.done[id] = Date.now(); else delete state.done[id]; save(); }

  var COLORS = { start: 'var(--start)', web: 'var(--web)', mob: 'var(--mob)', ai: 'var(--ai)', sys: 'var(--sys)', cs: 'var(--cs)', net: 'var(--net)', lin: 'var(--lin)', sec: 'var(--sec)', cloud: 'var(--cloud)', ops: 'var(--ops)', db: 'var(--db)', data: 'var(--data)', test: 'var(--test)', ux: 'var(--ux)', game: 'var(--game)', iot: 'var(--iot)', chain: 'var(--chain)' };
  var NAMES = { bash: 'Terminal', yaml: 'YAML', dockerfile: 'Dockerfile', hcl: 'Terraform', jsx: 'React (JSX)', node: 'Node.js', html: 'HTML', css: 'CSS', js: 'JavaScript', ts: 'TypeScript', typescript: 'TypeScript', python: 'Python', sql: 'SQL', dart: 'Dart', kotlin: 'Kotlin', swift: 'Swift', java: 'Java', c: 'C', cpp: 'C++', go: 'Go', csharp: 'C#', rust: 'Rust', php: 'PHP', ruby: 'Ruby', r: 'R' };
  var CHECK = '<svg class="tick" width="18" height="18" viewBox="0 0 24 24" aria-label="done"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHECK_PLAIN = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function col(t) { return COLORS[t.color]; }
  function bandOf(t) { return t ? 'var(--' + t.color + 'B)' : 'var(--sysB)'; }

  function stepState(s) {
    var ls = (s.lessons || []).filter(C.lesson);
    if (!ls.length) return 'soon';
    return ls.every(isDone) ? 'done' : 'open';
  }
  function anySoon() { return TP.tracks.some(function (t) { return t.steps.some(function (s) { return stepState(s) === 'soon'; }); }); }
  function stats(t) {
    var ls = C.trackLessons(t.id), done = ls.filter(isDone).length, next = null;
    for (var i = 0; i < ls.length; i++) if (!isDone(ls[i])) { next = ls[i]; break; }
    return { total: ls.length, done: done, next: next, first: ls[0] };
  }

  // ---- Shared pieces ----
  function codeBlock(s, label) {
    return '<div class="code"><div class="codebar"><span>' + esc(label || NAMES[s.lang] || s.lang) + '</span><button class="copy" type="button">Copy</button></div><pre><code>' + C.highlight(s.src, s.lang) + '</code></pre></div>';
  }
  function outBlock(text, label) { return '<div class="out"><span>' + esc(label || 'Output') + '</span><pre><code>' + esc(text) + '</code></pre></div>'; }
  function lessonLink(lid) {
    var L = C.lesson(lid);
    return '<li><a href="#lesson-' + lid + '"><span>' + esc(L.title) + '</span><span class="m">' + L.minutes + ' min' + (isDone(lid) ? CHECK : '') + '</span></a></li>';
  }
  var GROUPS = [['Websites', 'web'], ['Mobile apps', 'mob'], ['AI and data', 'ai'], ['Systems and speed', 'sys']];
  function groupsHtml() {
    return '<div class="groups">' + GROUPS.map(function (g) {
      return '<div class="group" style="--c:' + COLORS[g[1]] + '"><h3>' + g[0] + '</h3>' + TP.langs.filter(function (l) { return l.group === g[0]; }).map(function (l) {
        return '<a href="#lang-' + l.id + '"><strong>' + esc(l.name) + '</strong><span>' + esc(l.usedFor) + '</span></a>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }

  // ---- Home ----
  var HOW = [['The idea', 'Explained in plain words.'], ['Real-life example', 'Something you already know.'], ['The code', 'Short, with the key parts explained.'], ['Try it', 'Edit and run it in your browser.'], ['Quick check', 'Three questions to lock it in.']];

  function pathRow(t) {
    var s = stats(t);
    var strip = t.steps.map(function (st) { var k = stepState(st); return '<i class="' + (k === 'done' ? 'f' : k === 'soon' ? 's' : '') + '"></i><b></b>'; }).join('');
    return '<a class="prow" href="#track-' + t.id + '" style="--c:' + col(t) + '"><span class="badge' + (t.color === 'start' ? ' start' : '') + '" aria-hidden="true">' + t.badge + '</span>' +
      '<div><h3>' + esc(t.name) + '</h3><p>' + esc(t.short) + '</p><div class="strip" aria-hidden="true">' + strip + '</div></div>' +
      '<div class="pmeta"><strong>' + s.done + ' / ' + s.total + '</strong>lessons done</div></a>';
  }

  // Paths in groups: the main ones, then the skills that every IT job uses.
  function pathGroups() {
    function rows(core) { return '<div class="paths">' + TP.tracks.filter(function (t) { return t.group === core; }).map(pathRow).join('') + '</div>'; }
    return rows() + '<div class="sec-title" style="margin-top:36px"><h2>Core IT skills, zero to master</h2><p class="muted" style="margin:0">The base for cloud, security, DevOps and every other IT job.</p></div>' + rows('core') +
      '<div class="sec-title" style="margin-top:36px"><h2>Run and protect systems, zero to master</h2><p class="muted" style="margin:0">Do the core IT skills first, or go back to them when you need them.</p></div>' + rows('ops') +
      '<div class="sec-title" style="margin-top:36px"><h2>Data and quality, zero to master</h2><p class="muted" style="margin:0">Keep data safe, learn from it, and prove that software works.</p></div>' + rows('data') +
      '<div class="sec-title" style="margin-top:36px"><h2>Design, play and invent, zero to master</h2><p class="muted" style="margin:0">Screens, games, smart devices and new kinds of networks.</p></div>' + rows('make');
  }
  function pathsView() {
    return { title: 'All learning paths', nav: 'paths', html: '<section class="band hero"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / Paths</p><h1>All learning paths</h1><p class="lede">Each path is a line with stations in the right order. Pick one and follow it from the first stop.</p></div></section>' +
      '<section class="band"><div class="wrap"><div class="sec-title"><h2>Build something</h2><p class="muted" style="margin:0">New to tech? Begin with the first five short lessons of Start here.</p></div>' + pathGroups() + '</div></section>' };
  }

  // ---- A-Z of technologies ----
  function azView() {
    var list = TP.az.slice().sort(function (a, b) { var x = a.name.toLowerCase().replace(/^\./, ''), y = b.name.toLowerCase().replace(/^\./, ''); return x < y ? -1 : x > y ? 1 : 0; });
    var groups = {}, areas = {};
    list.forEach(function (e) {
      var ch = e.name.replace(/^\./, '').charAt(0).toUpperCase(), k = /[A-Z]/.test(ch) ? ch : '0-9';
      (groups[k] = groups[k] || []).push(e);
      areas[e.area] = 1;
    });
    var keys = Object.keys(groups).sort();
    return { title: 'A–Z of IT technologies', nav: 'az', after: bindAz, html:
      '<section class="band hero"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / A–Z</p><h1>A–Z of IT technologies</h1><p class="lede">' + list.length + ' words you will meet in IT, each explained in a sentence or two. Where we have a lesson, there is a link to it.</p>' +
      '<div class="azbar"><label><span>Find a word</span><input id="azq" type="search" placeholder="For example: cloud" autocomplete="off"></label><label><span>Area</span><select id="aza"><option value="">All areas</option>' +
      Object.keys(areas).sort().map(function (a) { return '<option>' + esc(a) + '</option>'; }).join('') + '</select></label><p id="azn" aria-live="polite"></p></div>' +
      '<nav class="letters" aria-label="Letters">' + keys.map(function (k) { return '<a href="#letter-' + k + '">' + k + '</a>'; }).join('') + '</nav></div></section>' +
      '<section class="band"><div class="wrap">' + keys.map(function (k) {
        return '<section class="azg" id="letter-' + k + '"><h2>' + k + '</h2><dl>' + groups[k].map(function (e) {
          return '<div class="term" id="' + C.azId(e.name) + '" data-area="' + esc(e.area) + '"><dt>' + esc(e.name) + ' <span>' + esc(e.area) + '</span></dt><dd>' + esc(e.text) + (e.link ? ' <a href="' + e.link + '">' + azLinkText(e.link) + '</a>' : '') + '</dd></div>';
        }).join('') + '</dl></section>';
      }).join('') + '<p id="azempty" hidden>No matches. Try a shorter word, or choose "All areas".</p></div></section>' };
  }
  function azLinkText(link) {
    var r = C.parseRoute(link);
    return r.view === 'lesson' ? 'Lesson: ' + esc(C.lesson(r.id).title) : r.view === 'lang' ? 'About ' + esc(C.lang(r.id).name) : 'Path: ' + esc(C.track(r.id).name);
  }
  function bindAz() {
    var q = $('#azq'), a = $('#aza');
    function filter() {
      var w = q.value.toLowerCase().trim(), n = 0;
      $$('.azg').forEach(function (g) {
        var any = false;
        $$('.term', g).forEach(function (t) {
          var ok = (!a.value || t.dataset.area === a.value) && (!w || t.textContent.toLowerCase().indexOf(w) >= 0);
          t.hidden = !ok;
          if (ok) { any = true; n++; }
        });
        g.hidden = !any;
      });
      $('#azn').textContent = w || a.value ? n + (n === 1 ? ' word' : ' words') : '';
      $('#azempty').hidden = n > 0;
      $('.letters').hidden = !!(w || a.value);
    }
    q.addEventListener('input', filter);
    a.addEventListener('change', filter);
  }

  function home() {
    var resume = '';
    if (state.last && C.lesson(state.last)) {
      var nb = C.neighbours(state.last);
      var nx = isDone(state.last) && nb.next ? nb.next : state.last;
      resume = '<div class="resume"><span>Welcome back.</span><a href="#lesson-' + nx + '">Continue: ' + esc(C.lesson(nx).title) + ' →</a></div>';
    }
    var html = '<section class="band hero"><div class="wrap">' +
      '<h1>Learn web, mobile, AI and more. Free, one step at a time.</h1>' +
      '<p class="lede">No sign-up and no fees. Plain words, real-life examples, and code you run right here in your browser.</p>' +
      '<div class="cta"><a class="btn" href="#track-start">Start from zero</a><a class="btn line" href="#languages">Browse languages</a></div>' + resume +
      '<div class="mapbox" id="map"><svg role="img" aria-label="Map of the learning paths. Start here leads to four lines: Web development, Mobile apps, AI and machine learning, and Systems and speed."></svg></div>' +
      '<div class="legend"><span><i></i>Ready</span><span><i class="f"></i>Done</span>' + (anySoon() ? '<span><i class="s"></i>Coming soon</span>' : '') + '<span>Tap a line to open its roadmap.</span></div>' +
      '</div></section>';
    html += '<section class="band"><div class="wrap"><div class="sec-title"><h2>Choose a path</h2><p class="muted" style="margin:0">New to tech? Begin with the first five short lessons of Start here.</p></div>' + pathGroups() + '</div></section>';
    html += '<section class="band azhome"><div class="wrap"><div><h2>What does that word mean?</h2><p class="muted" style="margin:0">From Agile to Zero trust: ' + TP.az.length + ' IT words, explained simply.</p></div><a class="btn" href="#az">Open the A–Z</a></div></section>';
    html += '<section class="band" style="background:var(--panel)"><div class="wrap"><h2>Every lesson works the same way</h2><p class="muted">So you always know what comes next.</p><ol class="how">' +
      HOW.map(function (h) { return '<li><b>' + h[0] + '</b><span>' + h[1] + '</span></li>'; }).join('') + '</ol></div></section>';
    html += '<section class="band"><div class="wrap"><div class="sec-title"><h2>' + TP.langs.length + ' programming languages</h2><a href="#languages">Which one should I learn first?</a></div>' + groupsHtml() + '</div></section>';
    return { title: '', html: html, after: mountMap };
  }

  // ---- Metro map (drawn at real pixel size; redrawn on resize) ----
  var mapObs = null, mapAnimated = false;
  function mountMap() {
    var box = $('#map');
    if (!box || !window.ResizeObserver) { if (box) drawMap(box); return; }
    mapObs = new ResizeObserver(function () { drawMap(box); });
    mapObs.observe(box);
  }
  function station(x, y, c, k) {
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="' + (k === 'soon' ? 5 : 7) + '" fill="' + (k === 'done' ? c : 'var(--bg)') + '" stroke="' + c + '" stroke-width="' + (k === 'soon' ? 3 : 4) + '"' + (k === 'soon' ? ' opacity=".5"' : '') + '/>';
  }
  function linePath(dd, c) { return '<path class="ln" pathLength="1" d="' + dd + '" stroke="' + c + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
  var SHORT = { web: 'Web', mobile: 'Mobile', ai: 'AI & ML', systems: 'Systems' };

  // Phones and small tablets: the same map drawn top to bottom, three lines side by side, labels to the right of each stop.
  // Systems runs beside the AI line, then turns in below the shorter Mobile line, so labels keep their room.
  function drawMapV(box, s) {
    var W = box.clientWidth, cw = Math.min((W - 8) / 3, 150), xl = 18 + (W - 8 - 3 * cw) / 2, xc = [xl, xl + cw, xl + 2 * cw], gap = 30, y0 = 34;
    var st = C.track('start'), n0 = st.steps.length, yI = y0 + n0 * gap, yB = yI + cw, yMax = 0, yMob = 0, lines = '', out = '', g0 = '';
    function lab(x, y, txt) { return '<text x="' + (x + 14).toFixed(1) + '" y="' + (y + 4.5).toFixed(1) + '">' + esc(txt) + '</text>'; }
    for (var i = 0; i < n0; i++) g0 += station(xc[1], y0 + i * gap, col(st), stepState(st.steps[i])) + lab(xc[1], y0 + i * gap, st.steps[i].short);
    out += '<a class="ml" href="#track-start" aria-label="Start here path">' + linePath('M' + xc[1].toFixed(1) + ' ' + (y0 - 14) + ' V' + yI.toFixed(1), col(st)) + g0 +
      '<text class="nm" text-anchor="end" x="' + (xc[1] - 14).toFixed(1) + '" y="' + (y0 + 5) + '">Start here</text></a>';
    ['web', 'mobile', 'ai', 'systems'].forEach(function (id, k) {
      var sys = id === 'systems', lane = xc[2] - 20, turn = yMob + 30, yTop = sys ? turn + lane - xc[1] : yB;
      var t = C.track(id), c = col(t), x = sys ? xc[1] : xc[k], n = t.steps.length, g = '', yEnd = yTop + (n + 1) * gap;
      if (id === 'mobile') yMob = yEnd;
      yMax = Math.max(yMax, yEnd);
      var dd = 'M' + xc[1].toFixed(1) + ' ' + yI.toFixed(1) + (k === 1 ? '' : ' L' + x.toFixed(1) + ' ' + yB.toFixed(1)) + ' V' + yEnd.toFixed(1);
      if (sys) dd = 'M' + x.toFixed(1) + ' ' + yI.toFixed(1) + ' v20 L' + lane.toFixed(1) + ' ' + yB.toFixed(1) + ' V' + turn.toFixed(1) + ' L' + x.toFixed(1) + ' ' + yTop.toFixed(1) + ' V' + yEnd.toFixed(1);
      for (var j = 0; j < n; j++) { var y = yTop + (j + 1) * gap; g += station(x, y, c, stepState(t.steps[j])) + lab(x, y, t.steps[j].short); }
      var words = t.end.split(' ');
      g += '<circle cx="' + x.toFixed(1) + '" cy="' + yEnd.toFixed(1) + '" r="11" fill="var(--bg)" stroke="' + c + '" stroke-width="5"/><circle cx="' + x.toFixed(1) + '" cy="' + yEnd.toFixed(1) + '" r="4" fill="' + c + '"/>' +
        '<text class="end" x="' + (x + 16).toFixed(1) + '" y="' + (yEnd + 2).toFixed(1) + '">' + esc(words[0]) + '<tspan x="' + (x + 16).toFixed(1) + '" dy="17">' + esc(words.slice(1).join(' ')) + '</tspan></text>';
      var link = '<a class="ml" href="#track-' + id + '" aria-label="' + esc(t.name) + ' path">' + linePath(dd, c) + g + '<text class="nm" x="' + (x + 14).toFixed(1) + '" y="' + (yTop + 5).toFixed(1) + '">' + esc(SHORT[id]) + '</text></a>';
      lines = sys ? link + lines : lines + link; // Systems goes underneath, so labels stay readable on small phones
    });
    out += lines;
    out += '<circle cx="' + xc[1].toFixed(1) + '" cy="' + yI.toFixed(1) + '" r="14" fill="var(--bg)" stroke="var(--start)" stroke-width="5"/>';
    var H = Math.ceil(yMax + 40);
    s.setAttribute('width', W);
    s.setAttribute('height', H);
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    s.innerHTML = C.linkify(out);
  }

  function drawMap(box) {
    var s = box.querySelector('svg');
    s.classList.toggle('anim', !mapAnimated);
    mapAnimated = true;
    if (box.clientWidth < 720) return drawMapV(box, s);
    var W = box.clientWidth, H = 540;
    s.setAttribute('width', W);
    s.setAttribute('height', H);
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var yM = 290, ys = [110, 230, 350, 470], xI = Math.round(W * 0.3), d = 120, x0 = 30, xa = xI + d + 24, xE = W - 118;
    function label(x, y, txt, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + (x + 5).toFixed(1) + ' ' + (y - 14) + ') rotate(-38)">' + esc(txt) + '</text>'; }
    var out = '', st = C.track('start'), n0 = st.steps.length, g0 = '';
    for (var i = 0; i < n0; i++) {
      var x = x0 + i * (xI - 46 - x0) / (n0 - 1);
      g0 += station(x, yM, col(st), stepState(st.steps[i])) + label(x, yM, st.steps[i].short);
    }
    out += '<a class="ml" href="#track-start" aria-label="Start here path">' + linePath('M' + x0 + ' ' + yM + ' H' + xI, col(st)) + g0 + '<text class="nm" x="' + x0 + '" y="' + (yM + 32) + '">Start here</text></a>';
    ['web', 'mobile', 'ai', 'systems'].forEach(function (id, k) {
      var t = C.track(id), c = col(t), y = ys[k], n = t.steps.length, g = '';
      var dd = 'M' + xI + ' ' + yM + ' L' + (xI + d) + ' ' + y + ' H' + xE;
      for (var j = 0; j < n; j++) {
        var sx = xa + j * (xE - xa) / n;
        g += station(sx, y, c, stepState(t.steps[j])) + label(sx, y, t.steps[j].short);
      }
      g += '<circle cx="' + xE + '" cy="' + y + '" r="11" fill="var(--bg)" stroke="' + c + '" stroke-width="5"/><circle cx="' + xE + '" cy="' + y + '" r="4" fill="' + c + '"/>' + label(xE + 2, y - 2, t.end, 'end');
      out += '<a class="ml" href="#track-' + id + '" aria-label="' + esc(t.name) + ' path">' + linePath(dd, c) + g + '<text class="nm" x="' + (xI + d + 8) + '" y="' + (y + 32) + '">' + esc(SHORT[id]) + '</text></a>';
    });
    out += '<circle cx="' + xI + '" cy="' + yM + '" r="14" fill="var(--bg)" stroke="var(--start)" stroke-width="5"/>';
    s.innerHTML = C.linkify(out);
  }

  // ---- Track page ----
  function trackView(id) {
    var t = C.track(id), s = stats(t), c = col(t);
    var cta = s.total ? '<a class="btn" href="#lesson-' + (s.next || s.first) + '">' + (s.done === 0 ? 'Start the first lesson' : s.next ? 'Continue' : 'Review the lessons') + '</a>' : '';
    var head = '<section class="band tband' + (t.color === 'start' ? ' start' : '') + '" style="--b:' + bandOf(t) + '"><div class="wrap thead"><div>' +
      '<p class="crumb"><a href="#home">Home</a> / Learning path</p><h1>' + esc(t.name) + '</h1><p class="lede">' + esc(t.goal) + '</p><p style="margin:0"><b>Who it is for:</b> ' + esc(t.forWho) + '</p></div>' +
      '<div class="tfacts"><div><strong>' + t.steps.length + '</strong>steps</div><div><strong>' + s.total + '</strong>lessons ready</div><div><strong>' + s.done + '</strong>done</div>' + cta + '</div></div></section>';
    var LEVELS = ['', 'Beginner', 'Intermediate', 'Advanced', 'Master'];
    var route = '<ol class="route" style="--c:' + c + '">' + t.steps.map(function (st, i) {
      var items = (st.lessons || []).filter(C.lesson).map(lessonLink).join('') +
        (st.soon || []).map(function (x) { return '<li><span class="soonitem"><span>' + esc(x) + '</span><span class="m">Coming soon</span></span></li>'; }).join('');
      var lv = st.level && (!i || t.steps[i - 1].level !== st.level) ? '<p class="level">Level ' + st.level + ': ' + LEVELS[st.level] + '</p>' : '';
      return '<li class="stop ' + stepState(st) + '"><span class="dot" aria-hidden="true"></span>' + lv + '<h2>' + (i + 1) + '. ' + esc(st.title) + '</h2><p class="why">' + esc(st.why) + '</p><ul class="les">' + items + '</ul></li>';
    }).join('') + '</ol>';
    var pct = s.total ? Math.round(100 * s.done / s.total) : 0;
    var side = '<aside class="side" style="--c:' + c + '">' +
      '<div class="box"><h3>Your progress</h3><p style="margin:0">' + s.done + ' of ' + s.total + ' lessons done</p><div class="bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="box"><h3>By the end you can build</h3><ul>' + t.build.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>' +
      (t.steps[0].level ? '<div class="box"><h3>How to reach master level</h3><p style="margin:0">Lessons teach the ideas. Mastery comes from doing: finish each "Try it" task, build the last project, then build your own version without looking.</p></div>' : '') +
      (!t.langs.length ? '' : '<div class="box"><h3>Languages on this path</h3><div class="chips">' + t.langs.map(function (l) { return '<a class="chip" href="#lang-' + l + '">' + esc(C.lang(l).name) + '</a>'; }).join('') + '</div></div>') +
      (id === 'start'
        ? '<div class="box"><h3>After this</h3><p style="margin:0">Pick a path: <a href="#track-web">Web</a>, <a href="#track-mobile">Mobile</a>, <a href="#track-ai">AI &amp; ML</a> or <a href="#track-systems">Systems</a>.</p></div>'
        : '<div class="box"><h3>New to tech?</h3><p style="margin:0">Do <a href="#track-start">Start here</a> first. It takes about an hour.</p></div>') +
      '</aside>';
    return { title: t.name, nav: id, html: head + '<section class="band"><div class="wrap tgrid">' + route + side + '</div></section>' };
  }

  // ---- Language pages ----
  function langView(id) {
    var l = C.lang(id), t = l.track ? C.track(l.track) : null, c = t ? col(t) : 'var(--start)';
    var levels = ['', 'Easy', 'Medium', 'Harder'];
    var shows = l.hello.lang === 'html' || l.hello.lang === 'css' ? 'What you see' : 'Output';
    var head = '<section class="band tband" style="--b:' + bandOf(t) + '"><div class="wrap lhead"><div>' +
      '<p class="crumb"><a href="#home">Home</a> / <a href="#languages">Languages</a></p><h1>' + esc(l.name) + '</h1><p class="lede">' + esc(l.what) + '</p>' +
      '<dl class="facts"><div><dt>Used for</dt><dd>' + esc(l.usedFor) + '</dd></div><div><dt>Difficulty</dt><dd>' + levels[l.level] + '</dd></div><div><dt>First released</dt><dd>' + l.since + '</dd></div></dl></div>' +
      '<div>' + codeBlock(l.hello, 'Hello, world in ' + l.name) + outBlock(l.hello.out, shows) + '</div></div></section>';
    var lessons = C.langLessons(id);
    var paths = TP.tracks.filter(function (x) { return x.langs.indexOf(id) >= 0; });
    var body = '<section class="band"><div class="wrap tgrid"><div class="lbody">' +
      '<section><h2>Why learn it</h2><p>' + esc(l.why) + '</p></section>' +
      '<section><h2>Where it runs</h2><p>' + esc(l.runs) + '</p></section>' +
      '<section><h2>Lessons</h2>' + (lessons.length
        ? '<ul class="les" style="--c:' + c + '">' + lessons.map(lessonLink).join('') + '</ul>'
        : '<p>Full ' + esc(l.name) + ' lessons are coming soon. Meanwhile, the free official guide is a good place to start.</p>') + '</section></div>' +
      '<aside class="side" style="--c:' + c + '"><div class="box"><h3>Free resources</h3><ul><li><a href="' + esc(l.docs.url) + '" target="_blank" rel="noopener">' + esc(l.docs.label) + '</a></li>' +
      (l.play ? '<li><a href="' + esc(l.play.url) + '" target="_blank" rel="noopener">' + esc(l.play.label) + '</a>: run code online</li>' : '') + '</ul></div>' +
      (paths.length ? '<div class="box"><h3>Paths that use it</h3><div class="chips">' + paths.map(function (x) { return '<a class="chip" href="#track-' + x.id + '">' + esc(x.name) + '</a>'; }).join('') + '</div></div>' : '') +
      '</aside></div></section>';
    return { title: 'Learn ' + l.name, nav: 'languages', html: head + body };
  }

  var CHOOSE = [
    ['I want to build websites', 'HTML, CSS, then JavaScript', '#lang-html'],
    ['I want to build phone apps', 'Dart with Flutter, or Kotlin and Swift', '#track-mobile'],
    ['I want to work in AI or data', 'Python, then SQL', '#lang-python'],
    ['I am not sure yet', 'Start here, then Python', '#track-start']
  ];
  function langsView() {
    var head = '<section class="band hero"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / Languages</p><h1>Which language should I learn first?</h1>' +
      '<p class="lede">Pick by what you want to build. Every language uses the same four building blocks, so your second language is always easier than your first.</p>' +
      '<div class="choose">' + CHOOSE.map(function (x) { return '<a href="' + x[2] + '"><b>' + x[0] + '</b><span>' + x[1] + ' →</span></a>'; }).join('') + '</div></div></section>';
    return { title: 'Programming languages', nav: 'languages', html: head + '<section class="band"><div class="wrap"><h2>All ' + TP.langs.length + ' languages</h2>' + groupsHtml() + '</div></section>' };
  }

  // ---- Lesson page ----
  // Compiler Explorer (godbolt.org) opens with the lesson's code loaded and runs it. Same compilers as tests/run-code.mjs.
  var GODBOLT = { c: ['c', 'cg162'], cpp: ['c++', 'g162', '-std=c++20'], java: ['java', 'java2502'], csharp: ['csharp', 'dotnet90csharpcoreclr'], rust: ['rust', 'r1960', '--edition=2021'], ruby: ['ruby', 'ruby347'] };
  function godboltUrl(lang, src) {
    var g = GODBOLT[lang];
    var state = { sessions: [{ id: 1, language: g[0], source: src + '\n', compilers: [], executors: [{
      arguments: '', argumentsVisible: false, stdin: '', stdinVisible: false,
      compiler: { id: g[1], libs: [], options: g[2] || '' }, compilerOutputVisible: true, wrap: true }] }] };
    var bytes = new TextEncoder().encode(JSON.stringify(state)), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return 'https://godbolt.org/clientstate/' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function trySnippet(L) { return L.code.filter(function (s) { return s.lang === L.tryit.external; })[0] || L.code[0]; }

  function tryHtml(L) {
    var t = L.tryit;
    if (t.external && GODBOLT[t.external]) {
      return '<section class="try"><h2>Try it yourself</h2><p class="task">' + esc(t.task) + '</p><p>' + esc(C.lang(t.external).name) +
        ' needs its own tools, so it cannot run on this page. The button opens the free Compiler Explorer with this lesson\'s code already loaded: the code is on the left and what it prints appears on the right. Change the code and the result updates.</p>' +
        '<div class="ext"><a class="btn" href="' + esc(godboltUrl(t.external, trySnippet(L).src)) + '" target="_blank" rel="noopener">Open the code in Compiler Explorer</a><button class="btn line copyall" type="button">Copy the code</button></div></section>';
    }
    if (t.link) {
      return '<section class="try"><h2>Try it yourself</h2><p class="task">' + esc(t.task) + '</p>' +
        (t.steps ? '<ol class="steps">' + t.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '') +
        '<div class="ext"><a class="btn" href="' + esc(t.link.url) + '" target="_blank" rel="noopener">Open ' + esc(t.link.label) + '</a><span class="muted">Free. Opens in a new tab.</span></div></section>';
    }
    if (t.external) {
      var lg = C.lang(t.external);
      return '<section class="try"><h2>Try it yourself</h2><p class="task">' + esc(t.task) + '</p><p>' + esc(lg.name) + ' needs its own tools, so it cannot run on this page. This playground is free and runs in your browser.</p>' +
        '<div class="ext"><button class="btn line copyall" type="button">Copy the code</button><a class="btn" href="' + esc(lg.play.url) + '" target="_blank" rel="noopener">Open ' + esc(lg.play.label) + '</a></div></section>';
    }
    var libs = t.lang === 'python' && /^\s*(?:import|from)\s+(?:numpy|pandas|sklearn)\b/m.test(t.starter);
    var hint = libs ? 'Python and these libraries download the first time you press Run. It can take a minute.'
      : t.lang === 'python' ? 'Python loads the first time you press Run (about 10 MB).'
      : t.lang === 'sql' ? 'Ready to use: ' + C.sqlTables(t.setup) + '. SQL runs on Python, which loads the first time (about 10 MB).'
        : 'Your result appears below. Ctrl + Enter also runs the code.';
    return '<section class="try"><h2>Try it yourself</h2><p class="task">' + esc(t.task) + '</p>' +
      '<label class="muted" for="ed" style="display:block;font-size:14px;margin-bottom:6px">Your code (' + NAMES[t.lang] + ')</label>' +
      '<textarea id="ed" class="ed" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>' +
      '<div class="row"><button class="btn run" type="button">Run</button><button class="btn line reset" type="button">Reset code</button><span class="status" aria-live="polite">' + esc(hint) + '</span></div>' +
      '<div class="result" id="result"></div></section>';
  }

  function lessonView(id) {
    var L = C.lesson(id), nb = C.neighbours(id), t = C.track(nb.track), c = col(t);
    var list = C.trackLessons(t.id), pos = list.indexOf(id), so = C.stepOf(id, t.id);
    state.last = id;
    save();
    var head = '<section class="band lessonhead" style="--c:' + c + '"><div class="wrap"><p class="crumb"><a href="#track-' + t.id + '">' + esc(t.name) + '</a> / Step ' + (so.index + 1) + ': ' + esc(so.step.title) + '</p>' +
      '<h1>' + esc(L.title) + '</h1><p class="lede">' + esc(L.summary) + '</p><p class="meta">' + L.minutes + ' min · Lesson ' + (pos + 1) + ' of ' + list.length + ' on this path</p></div></section>';
    var code = L.code.map(function (s) { return codeBlock(s, s.label) + (s.out ? outBlock(s.out, s.outLabel) : ''); }).join('');
    var quiz = '<section id="quiz"><h2>Quick check</h2>' + L.quiz.map(function (q, i) {
      return '<fieldset class="q" data-i="' + i + '"><legend>' + (i + 1) + '. ' + esc(q.q) + '</legend><div class="opts">' +
        q.options.map(function (o, j) { return '<button type="button" data-j="' + j + '">' + esc(o) + '</button>'; }).join('') + '</div><p class="qwhy" hidden></p></fieldset>';
    }).join('') + '<div class="row"><p class="score" aria-live="polite" style="margin:0"></p><button class="btn line small retry" type="button" hidden>Try the questions again</button></div></section>';
    var done = isDone(id);
    var finish = '<div class="finish"><button class="btn done' + (done ? ' isdone' : '') + '" type="button" aria-pressed="' + done + '">' + (done ? CHECK_PLAIN + ' Lesson done' : 'Mark lesson as done') + '</button>' +
      '<span class="muted">' + (nb.next ? 'Next up: ' + esc(C.lesson(nb.next).title) : 'This is the last lesson on this path for now.') + '</span></div>';
    var pn = '<nav class="pn" aria-label="Lesson navigation">' +
      (nb.prev ? '<a href="#lesson-' + nb.prev + '"><small>Previous</small>' + esc(C.lesson(nb.prev).title) + '</a>' : '') +
      (nb.next ? '<a class="nx" href="#lesson-' + nb.next + '"><small>Next</small>' + esc(C.lesson(nb.next).title) + '</a>'
        : '<a class="nx" href="#track-' + t.id + '"><small>Finished</small>Back to the roadmap</a>') + '</nav>';
    var toc = '<aside style="--c:' + c + '"><div class="box"><h3>' + esc(t.name) + '</h3><ol class="toc">' + list.map(function (lid) {
      return '<li class="' + (isDone(lid) ? 'd ' : '') + (lid === id ? 'cur' : '') + '"><a href="#lesson-' + lid + '"' + (lid === id ? ' aria-current="page"' : '') + '>' + esc(C.lesson(lid).title) + '</a></li>';
    }).join('') + '</ol></div></aside>';
    var body = '<article class="lbody" style="--c:' + c + '">' +
      '<section><h2>The idea</h2>' + L.intro + '</section>' +
      '<section class="analogy"><h2>Real-life example: ' + esc(L.example.title) + '</h2>' + L.example.html + '</section>' +
      '<section><h2>Remember</h2><ul class="keys">' + L.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></section>' +
      '<section><h2>The code</h2>' + code + '</section>' +
      '<section>' + tryHtml(L) + '</section>' + quiz + finish + pn + '</article>';
    var lg = C.lang(L.topic); // name the language in the page title when the lesson title does not
    return { title: L.title + (lg && L.title.indexOf(lg.name) < 0 ? ' (' + lg.name + ')' : ''), nav: t.id, html: head + '<div class="band"><div class="wrap lessongrid">' + body + toc + '</div></div>', after: function () { bindLesson(L); } };
  }

  function bindLesson(L) {
    var t = L.tryit, ed = $('#ed');
    if (ed) {
      var key = 'techpath-code-' + L.id, saved = null;
      try { saved = sessionStorage.getItem(key); } catch (e) { /* storage blocked */ }
      ed.value = saved || t.starter;
      ed.addEventListener('input', function () { try { sessionStorage.setItem(key, ed.value); } catch (e) { /* storage blocked */ } });
      var runBtn = $('.run'), ui = { result: $('#result'), status: $('.try .status') };
      var run = function () {
        if (runBtn.disabled) return;
        runBtn.disabled = true;
        Promise.resolve(TP.runner.run(t.lang, ed.value, ui, t.setup)).then(function () { runBtn.disabled = false; }, function () { runBtn.disabled = false; });
      };
      ed.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); } });
      runBtn.addEventListener('click', run);
      $('.reset').addEventListener('click', function () {
        ed.value = t.starter;
        try { sessionStorage.removeItem(key); } catch (e) { /* storage blocked */ }
        if (t.lang === 'html' || t.lang === 'js') run();
      });
      if (t.lang === 'html' || t.lang === 'js') run();
    }
    var ca = $('.copyall');
    if (ca) ca.addEventListener('click', function () {
      var snip = trySnippet(L);
      copyText(snip.src, ca);
    });

    var answered = 0, right = 0, score = $('.score'), retry = $('.retry');
    $$('.q').forEach(function (fs) {
      var q = L.quiz[+fs.dataset.i];
      $$('button', fs).forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = +b.dataset.j === q.answer;
          $$('button', fs).forEach(function (x) { x.disabled = true; if (+x.dataset.j === q.answer) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          var w = $('.qwhy', fs);
          w.hidden = false;
          w.innerHTML = (ok ? '<b class="y">Correct.</b> ' : '<b class="n">Not quite.</b> ') + esc(q.why);
          answered++;
          if (ok) right++;
          if (answered === L.quiz.length) {
            score.textContent = 'You got ' + right + ' of ' + L.quiz.length + (right === L.quiz.length ? '. Great work!' : '. Read the explanations, then try again.');
            retry.hidden = false;
          }
        });
      });
    });
    retry.addEventListener('click', function () {
      answered = 0; right = 0; score.textContent = ''; retry.hidden = true;
      $$('.q').forEach(function (fs) {
        $$('button', fs).forEach(function (x) { x.disabled = false; x.classList.remove('right', 'wrong'); });
        $('.qwhy', fs).hidden = true;
      });
      $('.q button').focus();
    });

    var db = $('.finish .done');
    db.addEventListener('click', function () {
      var v = !isDone(L.id);
      setDone(L.id, v);
      db.classList.toggle('isdone', v);
      db.setAttribute('aria-pressed', String(v));
      db.innerHTML = v ? CHECK_PLAIN + ' Lesson done' : 'Mark lesson as done';
      var li = $('.toc li.cur');
      if (li) li.classList.toggle('d', v);
    });
  }

  function copyText(text, btn) {
    var old = btn.textContent;
    function say(msg) { btn.textContent = msg; setTimeout(function () { btn.textContent = old; }, 1600); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var good = false;
      try { good = document.execCommand('copy'); } catch (e) { good = false; }
      ta.remove();
      say(good ? 'Copied' : 'Copy failed: select the code instead');
    }
    try { navigator.clipboard.writeText(text).then(function () { say('Copied'); }, fallback); } catch (e) { fallback(); }
  }
  function bindCopy() {
    $$('.copy', main).forEach(function (b) {
      b.addEventListener('click', function () { copyText(b.closest('.code').querySelector('pre').textContent, b); });
    });
  }

  function notFound(id) {
    return { title: 'Not found', html: '<section class="band"><div class="wrap"><h1>Page not found</h1><p>We could not find "' + esc(id) + '". It may have moved.</p><p><a class="btn" href="#home">Go to the home page</a></p></div></section>' };
  }

  // ---- Router ----
  function view(r) {
    return r.view === 'home' ? home() : r.view === 'track' ? trackView(r.id) : r.view === 'lang' ? langView(r.id)
        : r.view === 'lesson' ? lessonView(r.id) : r.view === 'languages' ? langsView() : r.view === 'paths' ? pathsView() : r.view === 'az' ? azView() : notFound(r.id);
  }
  function pageTitle(v) { return v.title ? v.title + ' · TechPath' : 'TechPath: learn web, mobile, AI and coding for free'; }
  if (TP.build) { TP.view = view; TP.pageTitle = pageTitle; return; } // used by tools/build.mjs

  var first = true, shown = null;
  // On the A-Z page, /a-z/#az-docker goes straight to that word.
  function toHash() {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    $$('.term.hit').forEach(function (t) { t.classList.remove('hit'); });
    if (el) { if (el.classList.contains('term')) el.classList.add('hit'); el.scrollIntoView(); }
  }
  function render() {
    if (mapObs) { mapObs.disconnect(); mapObs = null; }
    // Links from before the site had real addresses, such as /#lesson-py-basics, move to the new page.
    if (location.hash.length > 1 && C.parseRoute(location.hash).view !== 'notfound') history.replaceState(null, '', C.url(location.hash));
    var v;
    try {
      v = view(C.parsePath(location.pathname));
    } catch (e) {
      if (window.console) console.error(e);
      v = { title: 'Error', html: '<section class="band"><div class="wrap"><h1>Something went wrong</h1><p>Please go back to the <a href="#home">home page</a>.</p></div></section>' };
    }
    main.innerHTML = C.linkify(v.html);
    document.title = pageTitle(v);
    var canon = $('link[rel="canonical"]');
    if (canon) canon.href = new URL(location.pathname, canon.href).href;
    $$('.nav a').forEach(function (a) {
      var href = a.getAttribute('href');
      var on = v.nav && href === C.url(v.nav === 'start' ? '#track-start' : v.nav === 'languages' || v.nav === 'az' ? '#' + v.nav : '#paths');
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    bindCopy();
    if (v.after) v.after();
    window.scrollTo(0, 0);
    if (!first) main.focus({ preventScroll: true });
    first = false;
    shown = location.pathname;
    toHash();
  }
  function go(href) { history.pushState(null, '', href); render(); }
  window.addEventListener('popstate', function () {
    var oldLink = location.hash.length > 1 && C.parseRoute(location.hash).view !== 'notfound';
    if (location.pathname === shown && location.hash && !oldLink) toHash(); else render(); // a jump inside the page
  });
  // Open our own pages without a full reload, so Python stays loaded between lessons.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="/"]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.getAttribute('target')) return;
    if (C.parsePath(a.getAttribute('href')).view === 'notfound') return;
    e.preventDefault();
    go(a.getAttribute('href'));
  });

  // ---- Search ----
  var q = $('#q'), res = $('#results'), sel = -1;
  function closeSearch() { res.hidden = true; q.value = ''; sel = -1; }
  q.addEventListener('input', function () {
    sel = -1;
    if (!q.value.trim()) { res.hidden = true; return; }
    var items = C.search(q.value);
    res.innerHTML = items.length
      ? items.map(function (it) { return '<a href="' + C.url(it.href) + '"><span>' + esc(it.title) + '</span><span class="k">' + it.kind + '</span></a>'; }).join('')
      : '<p>No matches. Try a language like Python, or a topic like loops.</p>';
    res.hidden = false;
  });
  q.addEventListener('keydown', function (e) {
    var links = $$('a', res);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!links.length) return;
      e.preventDefault();
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach(function (a, i) { a.classList.toggle('sel', i === sel); });
    } else if (e.key === 'Enter') {
      var a = links[sel >= 0 ? sel : 0];
      if (a) { go(a.getAttribute('href')); closeSearch(); q.blur(); }
    } else if (e.key === 'Escape') { closeSearch(); }
  });
  res.addEventListener('click', function (e) { if (e.target.closest('a')) closeSearch(); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.find')) res.hidden = true; });

  render();
})();
