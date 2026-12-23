// The moving parts of the look: the star map on the home page, planets, the ship toy and the finish burst.
// Only defines functions, so tools/build.mjs can load it without a browser. Everything works without motion too.
(function () {
  'use strict';
  var TP = window.TP, TAU = Math.PI * 2;
  function still() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function colour(name) { return getComputedStyle(document.documentElement).getPropertyValue('--' + name).trim() || '#fff'; }
  function rgb(hex) { var n = parseInt(hex.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function mix(hex, to, k) { var a = rgb(hex), b = rgb(to); return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  function fit(cv) {
    var d = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight, g = cv.getContext('2d');
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, w, h);
    return { g: g, w: w, h: h };
  }
  function dice(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

  // One planet. lx, ly point to the light. Each kind has its own surface, so paths are easy to tell apart.
  function planet(g, x, y, r, hex, kind, lx, ly) {
    var rnd = dice(kind * 97 + 11), dark = mix(hex, '#050817', 0.5), pale = mix(hex, '#ffffff', 0.45), i;
    var ring = kind % 4 === 1;
    function half(from, to) {
      g.save(); g.translate(x, y); g.rotate(-0.35); g.lineWidth = r * 0.17; g.strokeStyle = pale;
      g.beginPath(); g.ellipse(0, 0, r * 1.62, r * 0.42, 0, from, to); g.stroke(); g.restore();
    }
    if (ring) half(Math.PI, TAU);
    g.save();
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = hex; g.fill(); g.clip();
    g.translate(x, y); g.rotate(-0.35);
    if (kind % 4 < 2) {
      for (i = 0; i < 5; i++) { g.fillStyle = i % 2 ? pale : dark; g.globalAlpha = 0.3 + rnd() * 0.25; g.beginPath(); g.ellipse(0, r * (-0.75 + i * 0.36 + rnd() * 0.1), r * 1.1, r * (0.05 + rnd() * 0.1), 0, 0, TAU); g.fill(); }
    } else if (kind % 4 === 2) {
      for (i = 0; i < 8; i++) { g.globalAlpha = 0.55; g.fillStyle = dark; g.beginPath(); g.arc((rnd() * 2 - 1) * r * 0.8, (rnd() * 2 - 1) * r * 0.8, r * (0.07 + rnd() * 0.17), 0, TAU); g.fill(); }
    } else {
      for (i = 0; i < 5; i++) {
        var a = (rnd() * 2 - 1) * r * 0.7, b = (rnd() * 2 - 1) * r * 0.7, s = r * (0.25 + rnd() * 0.3);
        g.globalAlpha = 0.6; g.fillStyle = i % 2 ? pale : dark;
        g.beginPath(); g.moveTo(a - s, b); g.bezierCurveTo(a - s, b - s, a + s * 0.4, b - s * 0.7, a + s, b - s * 0.1); g.bezierCurveTo(a + s * 0.7, b + s * 0.7, a - s * 0.4, b + s * 0.3, a - s, b); g.fill();
      }
    }
    g.restore();
    var sh = g.createRadialGradient(x + lx * r * 0.55, y + ly * r * 0.55, r * 0.1, x + lx * r * 0.2, y + ly * r * 0.2, r * 1.35);
    sh.addColorStop(0, 'rgba(255,255,255,.38)'); sh.addColorStop(0.35, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(3,6,20,.9)');
    g.beginPath(); g.arc(x, y, r + 0.5, 0, TAU); g.fillStyle = sh; g.fill();
    if (ring) half(0, Math.PI);
  }
  function sun(g, x, y, r) {
    var c = colour('start'), glow = g.createRadialGradient(x, y, r * 0.6, x, y, r * 3.6);
    glow.addColorStop(0, 'rgba(255,196,92,.55)'); glow.addColorStop(0.35, 'rgba(255,150,70,.16)'); glow.addColorStop(1, 'rgba(255,150,70,0)');
    g.fillStyle = glow; g.beginPath(); g.arc(x, y, r * 3.6, 0, TAU); g.fill();
    var b = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    b.addColorStop(0, '#fff6dc'); b.addColorStop(0.55, c); b.addColorStop(1, '#f58a3c');
    g.fillStyle = b; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }
  function kindOf(id) { return TP.tracks.map(function (t) { return t.id; }).indexOf(id); }

  // ---- Star map. o: { selected, info(id) -> {total, done}, onSelect(id) } ----
  function starMap(stage, o) {
    var cv = stage.querySelector('canvas'), rings = [[], [], []], sel = o.selected, rot = 0.5, goal = null, vel = 0;
    var hover = null, paused = false, seen = true, raf = 0, quietUntil = 0, t = 0, dead = false, size = { w: 0, h: 0 };
    var stars = [], rnd = dice(4242);
    for (var i = 0; i < 170; i++) stars.push([rnd(), rnd(), 0.4 + rnd() * 1.1, 0.25 + rnd() * 0.6]);
    TP.tracks.forEach(function (tr) { if (tr.color !== 'start') rings[!tr.group ? 0 : tr.group === 'core' || tr.group === 'ops' ? 1 : 2].push(tr.id); });
    var nodes = Array.prototype.map.call(stage.querySelectorAll('.pl'), function (el) {
      var id = el.dataset.id, tr = TP.core.track(id), k = -1, a = 0;
      rings.forEach(function (r, j) { var n = r.indexOf(id); if (n >= 0) { k = j; a = n * TAU / r.length + j * 0.55; } });
      return { el: el, id: id, ring: k, a: a, hex: colour(tr.color), kind: kindOf(id), info: o.info(id) };
    });
    function node(id) { return nodes.filter(function (n) { return n.id === id; })[0]; }

    function draw() {
      var f = fit(cv), g = f.g, W = f.w, H = f.h;
      if (!W) return;
      size = { w: W, h: H };
      var small = W < 520, cx = W / 2, cy = H / 2 - (small ? 0 : 6), RX = W / 2 - (small ? 26 : 58), RY = H / 2 - (small ? 40 : 58), K = [0.42, 0.7, 1];
      stars.forEach(function (s) {
        g.globalAlpha = s[3]; g.fillStyle = '#dfe8ff';
        g.fillRect(((s[0] - rot * 0.02 * s[2]) % 1 + 1) % 1 * W, s[1] * H, s[2], s[2]);
      });
      g.globalAlpha = 1;
      K.forEach(function (k, j) {
        g.beginPath(); g.ellipse(cx, cy, RX * k, RY * k, 0, 0, TAU);
        var cur = node(sel);
        g.strokeStyle = cur && cur.ring === j ? 'rgba(160,190,255,.5)' : 'rgba(150,170,230,.2)'; g.lineWidth = 1.2; g.stroke();
      });
      nodes.forEach(function (n) {
        if (n.ring < 0) { n.x = cx; n.y = cy; n.z = 0; n.r = small ? 20 : 30; return; }
        var a = n.a + rot; n.z = Math.sin(a);
        n.x = cx + Math.cos(a) * RX * K[n.ring]; n.y = cy + n.z * RY * K[n.ring];
        n.r = (small ? 9 : 13) + Math.sqrt(n.info.total) * (small ? 1.1 : 1.9);
        n.r *= 0.86 + n.z * 0.18; if (n.id === sel) n.r *= 1.3; else if (n.id === hover) n.r *= 1.12;
      });
      var c = node(sel);
      if (c && c.ring >= 0) { // the course from the sun to the chosen planet
        g.setLineDash([3, 8]); g.lineDashOffset = -t * 0.35; g.lineCap = 'round'; g.lineWidth = 2.5; g.strokeStyle = c.hex;
        g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo((cx + c.x) / 2 + (c.y - cy) * 0.35, (cy + c.y) / 2 - (c.x - cx) * 0.2, c.x, c.y); g.stroke(); g.setLineDash([]);
      }
      nodes.slice().sort(function (a, b) { return a.z - b.z; }).forEach(function (n) {
        if (n.ring < 0) sun(g, n.x, n.y, n.r);
        else { var dx = cx - n.x, dy = cy - n.y, d = Math.hypot(dx, dy) || 1; planet(g, n.x, n.y, n.r, n.hex, n.kind, dx / d, dy / d); }
        if (n.id === sel) { // one moon for every lesson; finished lessons shine
          var R = n.r * (n.kind % 4 === 1 && n.ring >= 0 ? 1.75 : 1) + (small ? 9 : 13), T = n.info.total;
          for (var i = 0; i < T; i++) {
            var m = i * TAU / T + t * 0.004, mx = n.x + Math.cos(m) * R, my = n.y + Math.sin(m) * R;
            g.beginPath(); g.arc(mx, my, small ? 2 : 2.8, 0, TAU);
            if (i < n.info.done) { g.fillStyle = '#fff'; g.fill(); } else { g.fillStyle = '#0a1024'; g.fill(); g.strokeStyle = n.hex; g.lineWidth = 1.3; g.stroke(); }
          }
        }
        n.el.style.transform = 'translate(' + (n.x - 24).toFixed(1) + 'px,' + (n.y - 24).toFixed(1) + 'px)';
        n.el.style.setProperty('--drop', (n.r + (n.id === sel ? 17 : 3) - 24 + (n.kind % 4 === 1 && n.id === sel ? 10 : 0)).toFixed(1) + 'px');
        n.el.style.zIndex = 10 + Math.round(n.z * 5);
        n.el.classList.toggle('far', n.z < -0.35 && n.id !== sel);
      });
    }
    function moving() { return !paused && !still(); }
    function step() {
      raf = 0;
      if (dead) return;
      if (goal !== null) { var d = goal - rot; rot += d * 0.09; if (Math.abs(d) < 0.002) { rot = goal; goal = null; } }
      else if (Math.abs(vel) > 0.0004) { rot += vel; vel *= 0.94; }
      else if (moving() && !hover && performance.now() > quietUntil) rot += 0.0011;
      if (moving()) t++;
      draw();
      wake();
    }
    function wake() { if (!raf && seen && !dead && (moving() || goal !== null || Math.abs(vel) > 0.0004)) raf = requestAnimationFrame(step); }
    function select(id, tell) {
      sel = id;
      var n = node(id);
      nodes.forEach(function (x) { x.el.setAttribute('aria-pressed', String(x.id === id)); });
      if (n.ring >= 0) {
        var want = Math.PI / 2 - n.a, turn = Math.round((rot - want) / TAU); // the nearest way round to the front
        goal = want + turn * TAU; vel = 0;
        if (still() || document.hidden) { rot = goal; goal = null; }
      }
      quietUntil = performance.now() + 9000;
      if (tell) o.onSelect(id);
      draw(); wake();
    }

    var drag = null, moved = false;
    function down(e) { if (e.button) return; drag = { x: e.clientX, id: e.pointerId }; moved = false; }
    function move(e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; try { stage.setPointerCapture(drag.id); } catch (x) { /* pointer already gone */ } stage.classList.add('drag'); }
      drag.x = e.clientX; goal = null; vel = -dx / size.w * 3.4; rot += vel; quietUntil = performance.now() + 2500; draw();
    }
    function up() { if (!drag) return; drag = null; stage.classList.remove('drag'); wake(); }
    stage.addEventListener('pointerdown', down); stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    stage.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    nodes.forEach(function (n) {
      n.el.addEventListener('click', function () { select(n.id, true); });
      n.el.addEventListener('pointerenter', function () { hover = n.id; draw(); });
      n.el.addEventListener('pointerleave', function () { hover = null; draw(); wake(); });
    });
    var ps = stage.querySelector('.pause');
    if (still()) ps.hidden = true;
    ps.addEventListener('click', function () { paused = !paused; ps.textContent = paused ? 'Play motion' : 'Pause motion'; wake(); });
    var ro = window.ResizeObserver && new ResizeObserver(draw), io = window.IntersectionObserver && new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; wake(); });
    if (ro) ro.observe(stage);
    if (io) io.observe(stage);
    stage.classList.add('live');
    select(sel, false); if (goal !== null) { rot = goal; goal = null; }
    draw(); wake();
    return { select: function (id) { select(id, true); }, stop: function () { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); } };
  }

  // A single large planet for the top of a path page.
  function portrait(cv, id) {
    function draw() {
      var f = fit(cv), r = Math.min(f.w, f.h) * 0.31, tr = TP.core.track(id);
      if (!f.w) return;
      if (tr.color === 'start') sun(f.g, f.w / 2, f.h / 2, r * 0.8); else planet(f.g, f.w / 2, f.h / 2, r, colour(tr.color), kindOf(id), -0.75, -0.6);
    }
    var ro = window.ResizeObserver && new ResizeObserver(draw);
    if (ro) ro.observe(cv);
    draw();
    return { stop: function () { if (ro) ro.disconnect(); } };
  }

  // ---- The ship: change a value in the code and see it at once ----
  function toy(box) {
    var cv = box.querySelector('canvas'), form = box.querySelector('form'), a = 0.6, raf = 0, seen = true, dead = false, old = [];
    function val(n) { return form.elements[n].value; }
    function draw() {
      var f = fit(cv), g = f.g, size = +val('size'), hex = val('color'), rx = f.w * 0.34, ry = f.h * 0.3;
      if (!f.w) return;
      function at(q) { return [f.w / 2 + Math.cos(q) * rx, f.h / 2 + Math.sin(2 * q) * ry]; }
      g.strokeStyle = 'rgba(150,170,230,.22)'; g.lineWidth = 1.2; g.beginPath();
      for (var i = 0; i <= 80; i++) { var p = at(i / 80 * TAU); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }
      g.stroke();
      if (form.elements.trail.checked) for (i = 1; i < 26; i++) { var b = at(a - i * 0.022 * (1 + val('speed') / 5)); g.globalAlpha = 0.5 * (1 - i / 26); g.fillStyle = hex; g.beginPath(); g.arc(b[0], b[1], size * 0.2 * (1 - i / 34), 0, TAU); g.fill(); }
      g.globalAlpha = 1;
      var c = at(a), d = at(a + 0.02);
      g.save(); g.translate(c[0], c[1]); g.rotate(Math.atan2(d[1] - c[1], d[0] - c[0])); g.scale(size / 40, size / 40);
      g.fillStyle = mix(hex, '#050817', 0.45); g.beginPath(); g.moveTo(-8, -8); g.lineTo(-26, -24); g.lineTo(-20, 0); g.lineTo(-26, 24); g.lineTo(-8, 8); g.fill();
      g.fillStyle = hex; g.beginPath(); g.moveTo(30, 0); g.quadraticCurveTo(8, -17, -20, -10); g.lineTo(-20, 10); g.quadraticCurveTo(8, 17, 30, 0); g.fill();
      g.fillStyle = 'rgba(3,6,20,.28)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(-20, 0); g.lineTo(-20, 10); g.quadraticCurveTo(8, 17, 30, 0); g.fill();
      g.fillStyle = '#eaf6ff'; g.beginPath(); g.ellipse(8, -2, 8, 4, 0, 0, TAU); g.fill();
      g.restore();
    }
    function step() { raf = 0; if (dead) return; a += val('speed') * 0.0042; draw(); wake(); }
    function wake() { if (!raf && seen && !dead && !still()) raf = requestAnimationFrame(step); }
    function say() {
      form.querySelector('[data-of=speed]').textContent = val('speed'); form.querySelector('[data-of=size]').textContent = val('size'); form.querySelector('[data-of=trail]').textContent = form.elements.trail.checked;
      var now = ['speed', 'size', 'color'].map(val).concat(form.elements.trail.checked).join(), msg = box.querySelector('.toysay');
      if (old.length && old[0] !== now) msg.hidden = false;
      old = [now]; draw();
    }
    form.addEventListener('input', say); form.addEventListener('submit', function (e) { e.preventDefault(); });
    var ro = window.ResizeObserver && new ResizeObserver(draw), io = window.IntersectionObserver && new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; wake(); });
    if (ro) ro.observe(cv);
    if (io) io.observe(cv);
    say(); wake();
    return { stop: function () { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); } };
  }

  // A short burst of light when something is finished.
  function burst(el, hex) {
    if (still() || document.hidden) return;
    var b = el.getBoundingClientRect(), cv = document.createElement('canvas'), x = b.left + b.width / 2, y = b.top + b.height / 2, bits = [], n = 0;
    cv.className = 'burst'; document.body.appendChild(cv);
    for (var i = 0; i < 70; i++) { var a = Math.random() * TAU, v = 2 + Math.random() * 8; bits.push([x, y, Math.cos(a) * v, Math.sin(a) * v - 2, 1.5 + Math.random() * 3, i % 3 ? hex : '#ffffff']); }
    setTimeout(function () { cv.remove(); }, 2500);
    (function go() {
      var g = fit(cv).g; n++;
      bits.forEach(function (p) { p[0] += p[2]; p[1] += p[3]; p[2] *= 0.96; p[3] = p[3] * 0.96 + 0.09; g.globalAlpha = Math.max(0, 1 - n / 60); g.fillStyle = p[5]; g.beginPath(); g.arc(p[0], p[1], p[4], 0, TAU); g.fill(); });
      if (n < 60) requestAnimationFrame(go); else cv.remove();
    })();
  }

  TP.space = { starMap: starMap, portrait: portrait, toy: toy, burst: burst, still: still, colour: colour };
})();
