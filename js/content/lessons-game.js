// Game development: 12 lessons, beginner to master. Browser games are live HTML; simulations are Python.
// The Godot script is an example and is not run by our checks.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  // With "out" the code is Python; without it, it is a live HTML page.
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), lang = o.out === undefined ? 'html' : 'python', code = [{ lang: lang, label: o.label, src: src }];
    if (o.out !== undefined) code[0].out = o.out;
    if (o.file) code.push({ lang: o.file[0], label: o.file[1], src: D(o.file[2]) });
    TP.lessons.push({
      id: id, topic: 'game', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: code,
      tryit: { lang: lang, task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('game-loop', 'The game loop: your first moving thing', 12, 'game loop delta time frame fps canvas update draw requestanimationframe', {
    summary: 'Every game does the same thing sixty times a second: read, move, draw.',
    intro: `<p>A game is a film that you can change while it runs. The <b>game loop</b> repeats three steps, usually 60 times a second:</p>
<ol><li><b>Input</b>: which keys are pressed?</li><li><b>Update</b>: move everything a little.</li><li><b>Draw</b>: paint the new picture.</li></ol>
<p>One round is a <b>frame</b>. Frames per second is <b>FPS</b>.</p>
<p>Not every computer is equally fast. If you move 5 pixels per frame, the game runs twice as fast on a 120 Hz screen. So measure the time since the last frame, <b>delta time</b> (dt), and move <code>speed × dt</code>. Then speed means "pixels per second" everywhere.</p>
<p>We use the browser's <b>canvas</b>, a drawing area. You need only basic <a href="#lesson-js-basics">JavaScript</a>.</p>`,
    ex: ['A flip book', '<p>Each page shows the ball a little further to the right. Flip fast enough, and it flies. A game is a flip book that draws each next page just in time, after checking what you want.</p>'],
    points: ['Keep updating and drawing in separate functions.', 'Always multiply movement by dt.', 'Limit dt, for example to 0.05. Otherwise things jump after the tab was in the background.', 'On a canvas, y grows downward: the top left corner is 0, 0.'],
    label: 'A bouncing ball',
    src: `
<style>body { margin: 12px; font: 15px system-ui; background: #fff; color: #222 } canvas { width: 100%; max-width: 480px; background: #10131a; border-radius: 10px }</style>
<canvas id="c" width="480" height="270"></canvas>
<p id="fps"></p>

<script>
  const canvas = document.getElementById('c'), pen = canvas.getContext('2d');
  const ball = { x: 60, y: 60, r: 14, vx: 180, vy: 140 };        // speed in pixels per second

  function update(dt) {
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    if (ball.x < ball.r || ball.x > canvas.width - ball.r)  { ball.vx = -ball.vx; ball.x = Math.max(ball.r, Math.min(canvas.width - ball.r, ball.x)); }
    if (ball.y < ball.r || ball.y > canvas.height - ball.r) { ball.vy = -ball.vy; ball.y = Math.max(ball.r, Math.min(canvas.height - ball.r, ball.y)); }
  }

  function draw() {
    pen.clearRect(0, 0, canvas.width, canvas.height);            // wipe the old picture
    pen.fillStyle = '#ffd166';
    pen.beginPath(); pen.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); pen.fill();
  }

  let last = performance.now(), frames = 0, since = last;
  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
    draw();
    frames++;
    if (now - since > 1000) { document.getElementById('fps').textContent = frames + ' frames per second'; frames = 0; since = now; }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
</script>`,
    task: 'Add a second ball with another colour and speed. (Tip: make a list of balls, and loop over it in update and draw.) Then remove clearRect and see what happens.',
    quiz: [['What are the three steps of a game loop?', ['Input, update, draw', 'Start, middle, end', 'Save, load, quit'], 0, 'They repeat until the game ends.'],
      ['Why multiply by delta time?', ['To make it look nicer', 'So that the speed is the same on every computer', 'To save memory'], 1, 'Speed then means pixels per second, not pixels per frame.'],
      ['What happens without clearing the canvas?', ['The game stops', 'The old pictures stay, and the ball leaves a trail', 'It gets faster'], 1, 'You paint on top of the last frame.']]
  });

  add('game-input-collision', 'Control and collision: a complete mini game', 15, 'input keyboard touch collision aabb circle score game state', {
    summary: 'Move a basket, catch the stars, avoid the bombs. Your first real game in about 60 lines.',
    intro: `<p>Do not move the player directly when a key is pressed. Remember <b>which keys are down</b>, and move in <code>update</code>. The movement is then smooth, and two keys work together.</p>
<p><b>Collision</b> means: do two things touch? The simplest test uses boxes without rotation (<b>AABB</b>). Two boxes overlap if each one starts before the other one ends, both across and down:</p>
<p><code>a.x &lt; b.x + b.w &amp;&amp; a.x + a.w &gt; b.x &amp;&amp; a.y &lt; b.y + b.h &amp;&amp; a.y + a.h &gt; b.y</code></p>
<p>For circles: is the distance between the centres smaller than both radii together?</p>
<p>A game also has a <b>state</b>: playing or over. Each state updates and draws in its own way.</p>`,
    ex: ['Two shadows on a wall', '<p>Shine a light from the front and one from the side. Two boxes touch only if their shadows overlap in both. If there is a gap in one of the two, they cannot be touching.</p>'],
    points: ['Give players a slightly smaller collision box than the picture. It feels fair.', 'Support touch as well as keys, because many people play on a phone.', 'Go through a list backwards, or filter it, when you remove things.', 'Get the smallest version playable first, and add things afterwards.'],
    label: 'Catch the stars (arrow keys, or touch left and right)',
    src: `
<style>body { margin: 12px; font: 15px system-ui; background: #fff; color: #222 } canvas { width: 100%; max-width: 420px; background: #10131a; border-radius: 10px; touch-action: none }</style>
<canvas id="c" width="420" height="300" tabindex="0"></canvas>
<p>Click the game first. Arrow keys, or hold the left or right side.</p>

<script>
  const canvas = document.getElementById('c'), pen = canvas.getContext('2d'), keys = {};
  let basket, things, score, lives, wait, over;
  function start() { basket = { x: 180, y: 270, w: 60, h: 14 }; things = []; score = 0; lives = 3; wait = 0; over = false; }

  addEventListener('keydown', e => { keys[e.key] = true; if (e.key.startsWith('Arrow')) e.preventDefault(); if (over && e.key === 'Enter') start(); });
  addEventListener('keyup', e => keys[e.key] = false);
  canvas.onpointerdown = e => { canvas.focus(); if (over) return start(); keys[e.offsetX < canvas.clientWidth / 2 ? 'ArrowLeft' : 'ArrowRight'] = true; };
  addEventListener('pointerup', () => { keys.ArrowLeft = keys.ArrowRight = false; });

  function touch(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }

  function update(dt) {
    if (over) return;
    basket.x += ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0)) * 320 * dt;
    basket.x = Math.max(0, Math.min(canvas.width - basket.w, basket.x));

    wait -= dt;
    if (wait < 0) {
      wait = Math.max(0.35, 0.9 - score * 0.02);                     // slowly harder
      things.push({ x: Math.random() * 400, y: -20, w: 18, h: 18, bomb: Math.random() < 0.25 });
    }
    for (const t of things) {
      t.y += (130 + score * 4) * dt;
      if (touch(t, basket)) { t.gone = true; if (t.bomb) lives--; else score++; }
      else if (t.y > canvas.height) { t.gone = true; if (!t.bomb) lives--; }
    }
    things = things.filter(t => !t.gone);
    if (lives <= 0) { over = true; console.log('Game over. Score: ' + score); }
  }

  function draw() {
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = '#7bdff2'; pen.fillRect(basket.x, basket.y, basket.w, basket.h);
    pen.font = '20px system-ui';
    for (const t of things) pen.fillText(t.bomb ? '💣' : '⭐', t.x - 3, t.y + 17);
    pen.fillStyle = '#fff'; pen.fillText('Score ' + score + '   Lives ' + Math.max(0, lives), 12, 28);
    if (over) pen.fillText('Game over. Tap or press Enter', 80, 150);
  }

  start();
  let last = performance.now();
  requestAnimationFrame(function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    update(dt); draw();
    requestAnimationFrame(loop);
  });
</script>`,
    task: 'Add a heart 💚 that falls rarely and gives one life back. Then make the basket smaller after every 10 points.',
    quiz: [['Why remember which keys are down?', ['The movement is smooth, and two keys work together', 'It saves power', 'Browsers require it'], 0, 'Single key events come in an uneven rhythm.'],
      ['Two boxes overlap across but not down. Do they touch?', ['Yes', 'No', 'Sometimes'], 1, 'Both directions must overlap.'],
      ['How do you make collisions feel fair?', ['A larger box for the player', 'A slightly smaller box for the player', 'No boxes'], 1, 'A near miss should count as a miss.']]
  });

  add('game-physics', 'Jumping: gravity and platforms', 15, 'physics gravity velocity acceleration platformer jump coyote time tilemap', {
    summary: 'Two lines of physics make a jump. Three small tricks make it feel good.',
    intro: `<p><b>Velocity</b> changes the position. <b>Acceleration</b>, such as gravity, changes the velocity:</p>
<p><code>vy += gravity * dt;</code><br><code>y += vy * dt;</code></p>
<p>To jump, set <code>vy</code> once to a negative value (up). Gravity does the rest, and the curve looks right by itself.</p>
<p>Levels are often built from <b>tiles</b>: a text map where <code>#</code> is ground. Move across first and check for walls, then move down and check for ground. With both at once, you get stuck on corners.</p>
<p>Good games cheat in your favour: <b>coyote time</b> lets you jump a moment after the edge, a <b>jump buffer</b> remembers a press just before landing, and letting go early makes a <b>shorter jump</b>.</p>`,
    ex: ['A thrown ball', '<p>You give it one push. From then on, gravity pulls a little more each moment: it slows down, stops at the top and falls faster and faster. You do not steer it, and yet the path is perfect.</p>'],
    points: ['Real gravity feels slow in games. Most games use much more.', 'Resolve across and down separately.', 'Very fast things can fly through thin walls. Move them in smaller steps.', 'Players judge a jump by how it feels, not by the formula. Tune it with real people.'],
    label: 'A tiny platform game (arrow keys, or tap left, right and top)',
    src: `
<style>body { margin: 12px; font: 15px system-ui; background: #fff; color: #222 } canvas { width: 100%; max-width: 480px; background: #8fd3f4; border-radius: 10px; touch-action: none }</style>
<canvas id="c" width="480" height="256" tabindex="0"></canvas>
<p>Click first. Arrows move, up or space jumps. On a phone: sides move, top half jumps.</p>

<script>
  const T = 32, map = [            // # ground, o coin
    '...............',
    '...............',
    '....o.......o..',
    '...###.....###.',
    '........o......',
    '.o....####.....',
    '..............o',
    '####..#####..##'];
  const canvas = document.getElementById('c'), pen = canvas.getContext('2d'), keys = {};
  const p = { x: 40, y: 150, w: 22, h: 28, vx: 0, vy: 0, ground: 0, buffer: 0 };
  let coins = [];
  map.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === 'o') coins.push({ x: c * T + 16, y: r * T + 16 }); }));

  const jumpKey = k => k === 'ArrowUp' || k === ' ';
  addEventListener('keydown', e => { if (jumpKey(e.key) && !e.repeat) p.buffer = 0.12; keys[e.key] = true; if (jumpKey(e.key) || e.key.startsWith('Arrow')) e.preventDefault(); });
  addEventListener('keyup', e => { keys[e.key] = false; if (jumpKey(e.key) && p.vy < 0) p.vy *= 0.45; });      // short jump
  canvas.onpointerdown = e => { canvas.focus(); if (e.offsetY < canvas.clientHeight / 2) p.buffer = 0.12; keys[e.offsetX < canvas.clientWidth / 2 ? 'ArrowLeft' : 'ArrowRight'] = true; };
  addEventListener('pointerup', () => { keys.ArrowLeft = keys.ArrowRight = false; });

  function solid(x, y) { const row = map[Math.floor(y / T)]; return !!row && row[Math.floor(x / T)] === '#'; }
  function hits() { return [[0, 0], [p.w - 1, 0], [0, p.h - 1], [p.w - 1, p.h - 1]].some(([dx, dy]) => solid(p.x + dx, p.y + dy)); }

  function update(dt) {
    p.vx = ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0)) * 170;
    p.vy = Math.min(p.vy + 1500 * dt, 700);                          // gravity
    p.ground -= dt; p.buffer -= dt;
    if (p.buffer > 0 && p.ground > 0) { p.vy = -560; p.ground = p.buffer = 0; }

    p.x += p.vx * dt;                                                // first across
    if (hits()) p.x -= p.vx * dt;
    p.x = Math.max(0, Math.min(canvas.width - p.w, p.x));
    p.y += p.vy * dt;                                                // then down
    if (hits()) {
      if (p.vy > 0) { p.y = Math.floor((p.y + p.h) / T) * T - p.h; p.ground = 0.1; }      // 0.1 s of coyote time
      else p.y -= p.vy * dt;
      p.vy = 0;
    }
    if (p.y > 320) { p.x = 40; p.y = 100; p.vy = 0; }                // fell down: start again

    const before = coins.length;
    coins = coins.filter(c => Math.hypot(c.x - p.x - p.w / 2, c.y - p.y - p.h / 2) > 24);
    if (before && !coins.length) console.log('All coins found!');
  }

  function draw() {
    pen.clearRect(0, 0, canvas.width, canvas.height);
    map.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '#') { pen.fillStyle = '#6b4f3a'; pen.fillRect(c * T, r * T, T, T); pen.fillStyle = '#4caf50'; pen.fillRect(c * T, r * T, T, 7); } }));
    pen.fillStyle = '#ffb703'; for (const c of coins) { pen.beginPath(); pen.arc(c.x, c.y, 8, 0, 7); pen.fill(); }
    pen.fillStyle = '#d62246'; pen.fillRect(p.x, p.y, p.w, p.h);
  }

  let last = performance.now();
  requestAnimationFrame(function loop(now) { const dt = Math.min((now - last) / 1000, 0.03); last = now; update(dt); draw(); requestAnimationFrame(loop); });
</script>`,
    task: 'Draw your own level by changing the text map. Then set gravity to 600 (the moon) and to 3000, and adjust the jump until it feels right again.',
    quiz: [['What does gravity change directly?', ['The position', 'The velocity', 'The picture'], 1, 'The velocity then changes the position. That makes the curve.'],
      ['What is coyote time?', ['A desert level', 'You can still jump a moment after leaving the edge', 'A slow-motion effect'], 1, 'Players press a little late, and the game forgives them.'],
      ['Why move across and down separately?', ['You know which side was hit, and do not get stuck on corners', 'It is faster', 'It looks better'], 0, 'Each direction then gets the right answer.']]
  });

  add('game-design', 'Game design: why is it fun?', 14, 'game design core loop flow difficulty balance reward economy playtest', {
    summary: 'Rules, goals and feedback. Balance a game with numbers before you ask people to play it.',
    intro: `<p>Every good game has a <b>core loop</b>: a small round that is fun again and again. Fight → collect → get stronger → fight something harder.</p>
<p>Players stay when the challenge fits their skill. Too easy is boring, and too hard is frustrating. The good zone in between is called <b>flow</b>.</p>
<p>Useful questions for each idea:</p>
<ul><li>What is the <b>goal</b>, and does the player know it?</li><li>What is the <b>interesting choice</b>? If one option is always best, there is no choice.</li><li>What is the <b>feedback</b>? Every action needs a reaction.</li></ul>
<p>You can test the <b>balance</b> with a simulation: let the computer play a thousand times. Then test the fun with real people, because a computer cannot feel it.</p>`,
    ex: ['Rock, paper, scissors', '<p>Three options, each beats one and loses to one. If rock also beat paper, everyone would play rock, and the game would be dead in a minute. Balance is what keeps it alive.</p>'],
    points: ['Build a paper version first. It costs one evening.', 'Teach by playing, not by a page of text.', 'Change one number at a time.', 'Watch people play, and do not explain anything.', 'Be fair with money: no gambling tricks, above all not with children.'],
    label: 'Balance three heroes with 2,000 fights', out: "First idea\n              Knight   Archer   Wizard   average\nKnight             -      47%      14%      30% <- too weak\nArcher           56%        -      42%      49% \nWizard           85%      58%        -      72% <- too strong\n\nAfter one change: the Wizard hits less hard\n              Knight   Archer   Wizard   average\nKnight             -      47%      43%      45% \nArcher           55%        -      39%      47% \nWizard           57%      59%        -      58%", src: String.raw`
import random

def fight(a, b, rng):
    """Each hero: health, damage, chance to hit, attacks per second."""
    health = [a["health"], b["health"]]
    ready = [rng.random() / a["speed"], rng.random() / b["speed"]]       # time of the next attack
    while True:
        i = 0 if ready[0] <= ready[1] else 1
        me = (a, b)[i]
        if rng.random() < me["hit"]:
            health[1 - i] -= me["damage"]
            if health[1 - i] <= 0:
                return i
        ready[i] += 1 / me["speed"]

def table(heroes):
    rng = random.Random(4)
    print("           " + "".join(f"{name:>9}" for name in heroes) + "   average")
    for name, a in heroes.items():
        wins = {other: sum(fight(a, b, rng) == 0 for _ in range(2000)) / 2000 for other, b in heroes.items() if other != name}
        cells = "".join(f"{wins[o]:>9.0%}" if o in wins else "        -" for o in heroes)
        average = sum(wins.values()) / len(wins)
        print(f"{name:<11}{cells}{average:>9.0%}", "<- too strong" if average > 0.6 else "<- too weak" if average < 0.4 else "")

heroes = {
    "Knight": {"health": 120, "damage": 12, "hit": 0.8, "speed": 1.0},
    "Archer": {"health": 80, "damage": 20, "hit": 0.7, "speed": 1.0},
    "Wizard": {"health": 60, "damage": 60, "hit": 0.6, "speed": 0.8},
}
print("First idea")
table(heroes)

heroes["Wizard"]["damage"] = 45
print("\nAfter one change: the Wizard hits less hard")
table(heroes)`,
    task: 'Add a fourth hero, the Thief: quick, weak and hard to hit. Find numbers so that all four win between 40% and 60% on average. Is a perfect 50% even fun?',
    quiz: [['What is a core loop?', ['A bug', 'The small round of actions that repeats', 'The background music'], 1, 'If this round is not fun, more levels will not help.'],
      ['One weapon is always the best. What is lost?', ['An interesting choice', 'Memory', 'The story'], 0, 'If there is only one right answer, players no longer decide.'],
      ['What can a simulation not tell you?', ['Who wins more often', 'Whether the game is fun', 'How long a fight takes'], 1, 'Only people can tell you that.']]
  });

  add('game-feel', 'Game feel: juice, particles and sound', 15, 'juice particles screen shake sound web audio tween easing feedback', {
    summary: 'The same rules, but suddenly it feels great. Small reactions make the difference.',
    intro: `<p>Press a button, a block disappears. Correct, but dead. Now let it crack, burst into pieces, shake the screen and go "plop". Nothing in the rules has changed, and everything feels better. Developers call this <b>juice</b>.</p>
<ul><li><b>Particles</b>: many tiny pieces that fly and fade.</li><li><b>Screen shake</b>: short and small.</li><li><b>Squash and stretch</b>: things change their shape when they hit.</li><li><b>Hit stop</b>: freeze for a few hundredths of a second.</li><li><b>Sound</b>: vary the pitch a little, or it gets annoying.</li></ul>
<p>The browser can make sounds itself with <b>Web Audio</b>. For pictures and sounds, use free collections such as ${A('https://kenney.nl/assets', 'Kenney')} and ${A('https://opengameart.org/', 'OpenGameArt')}. Always read the licence.</p>`,
    ex: ['A good light switch', '<p>A solid click, a small resistance, instant light. A cheap one wobbles and you wonder if it worked. Both turn on the lamp. You remember only the good one.</p>'],
    points: ['React to every input within a tenth of a second.', 'Big event, big effect. Small event, small effect.', 'Let players switch off shake and flashing. Fast flashing can trigger seizures.', 'Add the juice at the end. It cannot save a boring core loop.'],
    label: 'Click the blocks, with and without juice',
    src: `
<style>body { margin: 12px; font: 15px system-ui; background: #fff; color: #222 } canvas { width: 100%; max-width: 480px; background: #171226; border-radius: 10px; touch-action: manipulation }</style>
<label><input type="checkbox" id="juice" checked> Juice</label>
<label><input type="checkbox" id="sound"> Sound</label>
<canvas id="c" width="480" height="260"></canvas>

<script>
  const canvas = document.getElementById('c'), pen = canvas.getContext('2d'), on = id => document.getElementById(id).checked;
  const colours = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let blocks = [], bits = [], shake = 0, combo = 0, audio;
  function fill() { for (let i = 0; i < 24; i++) blocks.push({ x: 40 + i % 8 * 51, y: 50 + Math.floor(i / 8) * 55, s: 42, c: colours[(i * 7) % 4], grow: 0 }); }

  function plop(step) {
    audio = audio || new AudioContext();
    const tone = audio.createOscillator(), volume = audio.createGain(), t = audio.currentTime;
    tone.frequency.setValueAtTime(260 * 2 ** (step / 12), t);                      // each hit a little higher
    tone.frequency.exponentialRampToValueAtTime(90, t + 0.15);
    volume.gain.setValueAtTime(0.15, t); volume.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    tone.connect(volume).connect(audio.destination); tone.start(t); tone.stop(t + 0.2);
  }

  canvas.onpointerdown = e => {
    const k = canvas.width / canvas.clientWidth, x = e.offsetX * k, y = e.offsetY * k;
    const hit = blocks.find(b => x > b.x && x < b.x + b.s && y > b.y && y < b.y + b.s);
    if (!hit) { combo = 0; return; }
    blocks = blocks.filter(b => b !== hit);
    if (on('sound')) plop(combo);
    combo = Math.min(combo + 1, 12);
    if (on('juice')) {
      if (!calm) shake = 6;
      for (let i = 0; i < 26; i++) {
        const angle = Math.random() * 6.28, speed = 60 + Math.random() * 220;
        bits.push({ x: hit.x + 21, y: hit.y + 21, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 0.7, c: hit.c });
      }
    }
    if (!blocks.length) { console.log('Cleared!'); fill(); }
  };

  function update(dt) {
    shake = Math.max(0, shake - 30 * dt);
    for (const b of blocks) b.grow = Math.min(1, b.grow + dt * 4);
    for (const p of bits) { p.vy += 500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
    bits = bits.filter(p => p.life > 0);
  }
  function draw() {
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.save();
    pen.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    for (const b of blocks) {
      const g = on('juice') ? 1 - (1 - b.grow) ** 3 : 1, s = b.s * g;               // easing: fast, then slow
      pen.fillStyle = b.c; pen.fillRect(b.x + (b.s - s) / 2, b.y + (b.s - s) / 2, s, s);
    }
    for (const p of bits) { pen.globalAlpha = Math.max(0, p.life / 0.7); pen.fillStyle = p.c; pen.fillRect(p.x, p.y, 6, 6); }
    pen.restore();
  }

  fill();
  let last = performance.now();
  requestAnimationFrame(function loop(now) { const dt = Math.min((now - last) / 1000, 0.05); last = now; update(dt); draw(); requestAnimationFrame(loop); });
</script>`,
    task: 'Switch the juice off and on, and compare. Then make every fifth hit special: twice as many particles and white ones.',
    quiz: [['What does "juice" change?', ['The rules', 'How the game feels', 'The price'], 1, 'Rules and goal stay the same. The reactions get richer.'],
      ['Why offer a switch for shake and flashes?', ['They can make people ill', 'They cost money', 'They are old-fashioned'], 0, 'Dizziness is common, and flashing can trigger seizures.'],
      ['The core loop is boring. What helps?', ['More particles', 'Improve the loop first', 'Louder music'], 1, 'Effects make good things better, but not boring things good.']]
  });

  add('game-ai', 'Enemies that think: states and path finding', 16, 'game ai state machine a star pathfinding steering behaviour tree enemy', {
    summary: 'A guard that patrols, chases you around walls and gives up again. No machine learning needed.',
    intro: `<p>Enemies do not have to be clever. They have to be <b>fun</b> and easy to understand.</p>
<p>A <b>state machine</b> is the classic: the guard is always in exactly one state, <i>patrol</i>, <i>chase</i> or <i>search</i>, and clear rules move it to another state.</p>
<p>To walk around walls, games use <b>A*</b> (say "A star"). Like <a href="#lesson-cs-graphs">other graph searches</a>, it explores a map step by step. It always tries the field with the smallest sum of <b>steps so far + estimated rest</b>. So it goes roughly toward the goal and wastes little time.</p>
<p>Bigger games use <b>behaviour trees</b>, which order many small decisions. The interactive pages of ${A('https://www.redblobgames.com/', 'Red Blob Games')} explain these ideas wonderfully.</p>`,
    ex: ['A museum guard', '<p>He walks his round. He hears a noise and runs there. Nobody? He looks around for a minute, and then goes back to his round. Three states, a few rules, and you can already sneak past him.</p>'],
    points: ['Show the state: a "!" over the head, a new colour, a sound.', 'Enemies that never miss are no fun. Give them a reaction time.', 'Do not calculate a new path for every enemy in every frame. A few times a second is enough.', 'The estimate in A* must never be too large, or the path may not be the shortest.'],
    label: 'A guard with A* and three states', out: "Shortest way: 10 steps. A* looked at 23 fields, Dijkstra at 28\n  ............\n  ..######....\n  ..#....#....\n  G*#.P..#.##.\n  .*#.*..#....\n  .*##*###....\n  .****.......\nturn 4: patrol -> chase, guard at (11, 2)\nturn 5: chase -> search, guard at (11, 4)\nturn 8: search -> patrol, guard at (11, 3)\nAt the end: patrol", src: String.raw`
import heapq

MAP = ["............",
       "..######....",
       "..#....#....",
       "..#....#.##.",
       "..#....#....",
       "..##.###....",
       "............"]

def free(x, y):
    return 0 <= y < len(MAP) and 0 <= x < len(MAP[0]) and MAP[y][x] == "."

def path(start, goal, clever=True):
    """A*. Without the estimate it is Dijkstra: also correct, but it looks at more fields."""
    def rest(p):
        return abs(p[0] - goal[0]) + abs(p[1] - goal[1]) if clever else 0
    queue, came, cost, looked = [(rest(start), start)], {start: None}, {start: 0}, 0
    while queue:
        _, here = heapq.heappop(queue)
        looked += 1
        if here == goal:
            way = []
            while here:
                way.append(here)
                here = came[here]
            return way[::-1], looked
        for dx, dy in ((1, 0), (0, 1), (-1, 0), (0, -1)):
            there = (here[0] + dx, here[1] + dy)
            if free(*there) and cost[here] + 1 < cost.get(there, 999):
                cost[there], came[there] = cost[here] + 1, here
                heapq.heappush(queue, (cost[there] + rest(there), there))
    return [], looked

way, looked = path((0, 3), (4, 3))
_, slower = path((0, 3), (4, 3), clever=False)
print(f"Shortest way: {len(way) - 1} steps. A* looked at {looked} fields, Dijkstra at {slower}")
for y, row in enumerate(MAP):
    print("  " + "".join("G" if (x, y) == way[0] else "P" if (x, y) == way[-1] else "*" if (x, y) in way else c for x, c in enumerate(row)))

# The guard sees the player up to 5 fields away
guard, state, lost = (9, 0), "patrol", 0
player_walk = [(0, 6), (3, 6), (6, 6), (9, 6), (10, 4), (4, 4), (4, 3), (4, 2), (3, 2), (3, 2), (3, 2)]
for turn, player in enumerate(player_walk):
    sees = abs(guard[0] - player[0]) + abs(guard[1] - player[1]) <= 5
    old = state
    if sees:
        state, lost, target = "chase", 0, player
    elif state == "chase":
        state = "search"
    elif state == "search":
        lost += 1
        if lost >= 3:
            state = "patrol"
    if state == "patrol":
        target = (11, 0) if turn % 8 < 4 else (8, 0)
    way, _ = path(guard, target)
    guard = way[min(2, len(way) - 1)]                      # two steps each turn
    if state != old:
        print(f"turn {turn}: {old} -> {state}, guard at {guard}")
print("At the end:", state)`,
    task: 'Add a fourth state, "tired": after five turns of chasing, the guard must rest for two turns. Print the new changes of state.',
    quiz: [['What is a state machine?', ['The enemy is always in one of a few states, with rules for changing', 'A robot in a factory', 'A graphics card'], 0, 'It is easy to build, and easy for players to read.'],
      ['Why is A* faster than a blind search?', ['It uses an estimate of the rest of the way', 'It skips walls', 'It guesses the result'], 0, 'It first tries fields that lead toward the goal.'],
      ['What makes a good enemy?', ['It always wins', 'The player can understand it and learn to beat it', 'It is invisible'], 1, 'The aim is a good time for the player.']]
  });

  add('game-3d', 'The maths behind 3D', 17, '3d vector matrix projection rotation camera shader triangle gpu perspective', {
    summary: 'Turn eight points in space into a spinning cube, with nothing but a little school maths.',
    intro: `<p>Your screen is flat. A 3D engine turns points in space into points on the screen:</p>
<ol><li><b>Rotate and move</b> the object. For a rotation you need only sine and cosine.</li>
<li><b>Look</b> from the camera: calculate everything from its point of view.</li>
<li><b>Project</b>: divide x and y by the distance z. Far things become small. That is all of perspective.</li></ol>
<p>Objects are made of <b>triangles</b>, because three points always lie flat. A <b>normal</b> is an arrow that stands straight up on a surface. It shows whether you see the front, and how much light falls on it.</p>
<p>The <b>graphics card</b> (GPU) does this for millions of triangles at once. Small programs called <b>shaders</b> calculate the position of each point and the colour of each pixel. Continue with ${A('https://thebookofshaders.com/', 'The Book of Shaders')}.</p>`,
    ex: ['A railway line', '<p>The two rails are always the same distance apart, and yet they seem to meet at the horizon. Twice as far away looks half as wide. Dividing by the distance is exactly what your eye does.</p>'],
    points: ['Screen x = x / z × zoom. Remember this one line.', 'Surfaces that point away from the camera do not need to be drawn. This saves about half of the work.', 'Light is the angle between the normal and the direction of the light (the dot product).', 'Engines pack all these steps into matrices, so that one multiplication does everything.'],
    label: 'A spinning cube without any library',
    src: `
<style>body { margin: 12px; font: 15px system-ui; background: #fff; color: #222 } canvas { width: 100%; max-width: 420px; background: #0e1117; border-radius: 10px }</style>
<canvas id="c" width="420" height="280"></canvas><br>
<label>Distance <input id="far" type="range" min="2.6" max="9" step="0.1" value="4"></label>

<script>
  const pen = document.getElementById('c').getContext('2d');
  const points = [[-1,-1,-1], [1,-1,-1], [1,1,-1], [-1,1,-1], [-1,-1,1], [1,-1,1], [1,1,1], [-1,1,1]];
  const faces = [[0,3,2,1], [4,5,6,7], [0,1,5,4], [2,3,7,6], [1,2,6,5], [0,4,7,3]];     // corners of each side
  const light = [0.4, -0.7, -0.6];

  function rotate([x, y, z], a, b) {
    [x, z] = [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)];     // around the vertical axis
    [y, z] = [y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)];     // tilt
    return [x, y, z];
  }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  const minus = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);

  requestAnimationFrame(function loop(now) {
    const distance = +document.getElementById('far').value;
    const seen = points.map(p => rotate(p, now / 1400, 0.5)).map(([x, y, z]) => [x, y, z + distance]);      // move away from the camera
    const flat = seen.map(([x, y, z]) => [210 + x / z * 300, 140 + y / z * 300]);                           // perspective!

    pen.clearRect(0, 0, 420, 280);
    for (const f of faces) {
      const n = cross(minus(seen[f[1]], seen[f[0]]), minus(seen[f[2]], seen[f[0]])), length = Math.hypot(...n);
      if (dot(n, seen[f[0]]) >= 0) continue;                                     // it points away from us
      const bright = 0.25 + 0.75 * Math.max(0, dot(n, light) / length);
      pen.fillStyle = 'rgb(' + [255, 150, 60].map(v => Math.round(v * bright)) + ')';
      pen.beginPath(); f.forEach((i, k) => k ? pen.lineTo(...flat[i]) : pen.moveTo(...flat[i])); pen.closePath(); pen.fill();
    }
    requestAnimationFrame(loop);
  });
</script>`,
    task: 'Move the slider close to the cube and far away. How does the shape change? Then remove "/ z" twice and use a zoom of 60: what kind of picture is this, and where have you seen it in games?',
    quiz: [['How does perspective work?', ['x and y are divided by the distance', 'Colours become darker', 'The screen is bent'], 0, 'Twice as far away, half as large.'],
      ['Why are 3D models made of triangles?', ['They are pretty', 'Three points always form a flat surface', 'Squares are protected by law'], 1, 'This makes the calculation simple and fast.'],
      ['What is a shader?', ['A curtain', 'A small program on the graphics card', 'A 3D model'], 1, 'It calculates positions and colours for millions of points and pixels.']]
  });

  add('game-engines', 'Game engines: Godot, Unity and Unreal', 15, 'godot unity unreal engine scene node component entity ecs gdscript c# prefab', {
    summary: 'Do not build everything yourself. Choose an engine and understand the idea behind all of them.',
    intro: `<p>An <b>engine</b> gives you drawing, physics, sound, an editor, and export to phones, computers and consoles.</p>
<ul><li><b>Godot</b>: free and open source, small, friendly for beginners. Its language GDScript looks like Python.</li>
<li><b>Unity</b>: widely used, above all for mobile games, with a huge community. Uses C#. Free for small teams, so check the current conditions.</li>
<li><b>Unreal Engine</b>: impressive 3D graphics, for large projects. Uses C++ and visual "Blueprints". A share of the income is due above a limit.</li></ul>
<p>All of them share one idea: do not build a deep family tree of classes ("FlyingEnemy is an Enemy is a Character"). Build things from small <b>components</b>: something with a position, a picture and health is a character. Take away the picture, and it is a ghost.</p>`,
    ex: ['A toy box with parts', '<p>Wheels, wings and a motor, each in its own compartment. Wheels and motor make a car. Add wings, and it is a plane. You do not need a separate box for flying cars.</p>'],
    points: ['For a first game, choose Godot or whatever your friends use. The ideas carry over.', 'Make three tiny games before the big one.', 'Put values such as speed in the editor, so that you can tune them while playing.', 'Use Git from the first day. See <a href="#lesson-git-basics">the Git lesson</a>.', 'Learn free: ' + A('https://docs.godotengine.org/en/stable/', 'Godot documentation') + ', ' + A('https://learn.unity.com/', 'Unity Learn') + ' and ' + A('https://dev.epicgames.com/documentation/en-us/unreal-engine/', 'Unreal documentation') + '.'],
    label: 'The component idea in 40 lines', out: "Start: [('player', 0), ('tree', 8), ('zombie', 20)]\nAfter 1 s: [('player', 5), ('tree', 8), ('zombie', 17)]\n   zombie is gone\nAfter 2 s: [('player', 10), ('tree', 8)]\nMagic: [('player', 15), ('tree', 9)]", src: String.raw`
class World:
    """Entities are only numbers. Components are data. Systems do the work."""
    def __init__(self):
        self.parts, self.next = {}, 1
    def create(self, **components):
        entity, self.next = self.next, self.next + 1
        for name, value in components.items():
            self.parts.setdefault(name, {})[entity] = value
        return entity
    def remove(self, entity):
        for table in self.parts.values():
            table.pop(entity, None)
    def having(self, *names):
        first, *others = [self.parts.get(n, {}) for n in names]
        return [(e, first[e], *[o[e] for o in others]) for e in list(first) if all(e in o for o in others)]

def move(world, dt):
    for _, position, speed in world.having("position", "speed"):
        position[0] += speed * dt

def burn(world, dt):
    for entity, fire, health in world.having("fire", "health"):
        health[0] -= fire * dt
        if health[0] <= 0:
            print("  ", world.parts["name"][entity], "is gone")
            world.remove(entity)

def show(world, text):
    print(text, [(name, round(p[0], 1)) for _, name, p in world.having("name", "position")])

world = World()
world.create(name="player", position=[0], speed=5, health=[100])
world.create(name="tree", position=[8], health=[30])                    # no speed: it stays
zombie = world.create(name="zombie", position=[20], speed=-3, health=[50])
show(world, "Start:")

world.parts["fire"] = {zombie: 30}                                      # set it on fire: one new component
for second in range(2):
    move(world, 1)
    burn(world, 1)
    show(world, f"After {second + 1} s:")

world.parts["speed"][2] = 1                                             # a walking tree, no new class needed
move(world, 1)
show(world, "Magic:")`,
    file: ['python', 'player.gd: a player in Godot 4 (GDScript)', `
extends CharacterBody2D

@export var speed := 300.0          # can be changed in the editor
@export var jump := -420.0
var gravity: float = ProjectSettings.get_setting("physics/2d/default_gravity")

func _physics_process(delta):       # called 60 times a second
    if not is_on_floor():
        velocity.y += gravity * delta
    if Input.is_action_just_pressed("ui_accept") and is_on_floor():
        velocity.y = jump
    velocity.x = Input.get_axis("ui_left", "ui_right") * speed
    move_and_slide()                # the engine handles the collisions`],
    task: 'Add a "poison" system: everything with poison and health loses 5 health each second, and the poison gets weaker by 1. Give it to the player.',
    quiz: [['Which engine is free and open source?', ['Unreal', 'Godot', 'Unity'], 1, 'Its licence (MIT) lets you use it without fees or shares.'],
      ['How do you make a tree walk in a component system?', ['Write a class WalkingTree', 'Give it a speed component', 'Not possible'], 1, 'The move system finds it by itself.'],
      ['What should your first engine project be?', ['A huge online world', 'A tiny game that you finish', 'A new engine'], 1, 'Finishing teaches more than starting.']]
  });

  add('game-fixed-timestep', 'Fair physics and smooth speed', 16, 'fixed timestep determinism performance object pool spatial grid profiler broad phase', {
    summary: 'Why a jump can be higher on a faster computer, and how games check thousands of objects in time.',
    intro: `<p>Multiplying by dt is good, but not perfect. With large steps, the physics is calculated more roughly, so a jump gets a <b>different height</b> at 30 FPS than at 144 FPS. In a race or online, that is unfair.</p>
<p>The solution is the <b>fixed time step</b>: physics always runs in equal steps, such as 1/60 of a second. A counter saves up the real time and runs as many steps as fit. Drawing runs as fast as it likes. Read the famous article ${A('https://gafferongames.com/post/fix_your_timestep/', 'Fix Your Timestep')}.</p>
<p>At 60 FPS you have only <b>16.7 milliseconds</b> for everything. Typical savers of time:</p>
<ul><li><b>Grid</b>: check collisions only with neighbours, not with everyone.</li><li><b>Object pool</b>: use old bullets again instead of creating new ones.</li><li>Do not draw what the camera cannot see.</li></ul>`,
    ex: ['Paying by the hour', '<p>One worker reports each minute, another every four hours. If you round up each report, you pay very different sums for the same day. With one fixed rhythm for everyone, the pay is fair.</p>'],
    points: ['Fixed steps make a game repeatable: the same inputs give the same result. Replays need this.', 'Limit the number of steps per frame, or a slow computer falls further and further behind.', 'Measure with a profiler before you optimise.', 'Test on the weakest device that you want to support.'],
    label: 'Unfair jumps, and a grid that saves work', out: "FPS    changing step   fixed step\n 20          2.10 m       2.30 m\n 30          2.20 m       2.30 m\n 60          2.30 m       2.30 m\n144          2.36 m       2.30 m\n\nEveryone with everyone: 499,500 checks, 156 pairs\nOnly neighbours in a grid: 491 checks, 156 pairs", src: String.raw`
import random

def step(y, v, dt, gravity=-30):
    v += gravity * dt
    return y + v * dt, v

def jump_height(fps, fixed=None):
    y, v, best, saved = 0.0, 12.0, 0.0, 0.0
    for _ in range(fps):                                    # one second of play
        if fixed is None:
            y, v = step(y, v, 1 / fps)
            best = max(best, y)
        else:
            saved += 1 / fps                                # save up the real time ...
            while saved >= fixed - 1e-9:                    # ... and spend it in equal steps
                y, v = step(y, v, fixed)
                best = max(best, y)
                saved -= fixed
    return best

print("FPS    changing step   fixed step")
for fps in (20, 30, 60, 144):
    print(f"{fps:>3} {jump_height(fps):>13.2f} m {jump_height(fps, fixed=1 / 60):>10.2f} m")

# Which of 1,000 things touch each other?
random.seed(2)
things = [(random.uniform(0, 1000), random.uniform(0, 1000)) for _ in range(1000)]
R = 10
def near(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 < R * R

checks = pairs = 0
for i in range(len(things)):
    for j in range(i):
        checks += 1
        pairs += near(things[i], things[j])
print(f"\nEveryone with everyone: {checks:,} checks, {pairs} pairs")

grid = {}
for i, (x, y) in enumerate(things):
    grid.setdefault((int(x // R), int(y // R)), []).append(i)
checks = pairs = 0
for (cx, cy), here in grid.items():
    around = [j for dx in (-1, 0, 1) for dy in (-1, 0, 1) for j in grid.get((cx + dx, cy + dy), [])]
    for i in here:
        for j in around:
            if j < i:
                checks += 1
                pairs += near(things[i], things[j])
print(f"Only neighbours in a grid: {checks:,} checks, {pairs} pairs")`,
    task: 'Try 1,000 things in a smaller world of 200 by 200. How much does the grid still help? What happens if you make the cells 100 wide?',
    quiz: [['Why use a fixed time step?', ['Physics behaves the same at every frame rate', 'It looks brighter', 'It needs no maths'], 0, 'Everyone jumps equally high.'],
      ['How much time does one frame have at 60 FPS?', ['About 17 milliseconds', 'One second', '60 milliseconds'], 0, '1000 / 60 is 16.7 milliseconds.'],
      ['Why does a grid help with collisions?', ['Things far apart are never compared', 'It makes things smaller', 'It skips real collisions'], 0, 'The result is the same, with far fewer checks.']]
  });

  add('game-multiplayer', 'Multiplayer: everyone lives in the past', 17, 'multiplayer netcode server authoritative prediction reconciliation interpolation latency cheating', {
    summary: 'The network is slow and players cheat. Prediction and a strict server make online games possible.',
    intro: `<p>A message to the server and back takes perhaps 100 milliseconds. If your character waited for the answer, the game would feel like glue.</p>
<ul><li><b>Authoritative server</b>: the server alone decides what is true. Players send <b>inputs</b> ("I press right"), never results ("I have 999 gold").</li>
<li><b>Client prediction</b>: your own computer shows your move at once and hopes that the server agrees.</li>
<li><b>Reconciliation</b>: when the answer arrives, it takes the server's position and repeats the inputs that the server has not seen yet.</li>
<li><b>Interpolation</b>: you see the other players a little in the past, and therefore smoothly.</li></ul>
<p>Fast games usually use <b>UDP</b>, where an old lost message does not hold up the new ones. See <a href="#lesson-net-tcp-udp">TCP and UDP</a>. For turn-based games a normal web connection is enough.</p>`,
    ex: ['Chess by post', '<p>You send your move and already set up your own board. Days later the answer arrives. Usually everything fits. If the other player says "That move was not allowed", you go back and correct your board.</p>'],
    points: ['Never trust the client. Check every input on the server.', 'Send only what has changed.', 'Build multiplayer in from the start. Adding it later is very hard.', 'Test with artificial delay and lost messages.', 'If strangers can chat, you need reporting, blocking and protection for children.'],
    label: 'Prediction, correction and a cheater', out: "tick                  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]\nwaiting for the server [0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 5, 5, 5]\nwith prediction        [1, 2, 3, 4, 5, 6, 7, 7, 7, 7, 7, 6, 5, 5]\nserver says 5 - corrections: 2\n\nA cheater sends 50 fields per tick. Own screen: 200 - server: 5", src: String.raw`
SPEED, WALL, DELAY = 1, 6, 3                  # one field per tick, a wall at 6, answers need 3 ticks each way

def allowed(position, move):
    move = max(-SPEED, min(SPEED, move))      # nobody runs faster than allowed
    return min(position + move, WALL - 1)

class Server:
    def __init__(self):
        self.position, self.last = 0, -1
    def receive(self, number, move):
        self.position, self.last = allowed(self.position, move), number
        return self.last, self.position

class Client:
    def __init__(self, predict):
        self.position, self.waiting, self.predict, self.jumps = 0, [], predict, 0
    def press(self, number, move):
        if self.predict:
            self.position += move             # show it at once (this client does not know about the wall)
            self.waiting.append((number, move))
        return number, move
    def answer(self, last, position):
        self.waiting = [(n, m) for n, m in self.waiting if n > last]       # still unknown to the server
        corrected = position + sum(m for _, m in self.waiting)
        self.jumps += corrected != self.position and self.predict
        self.position = corrected

def play(predict, move=1, ticks=14):
    server, client, up, down, seen = Server(), Client(predict), [], [], []
    for tick in range(ticks):
        pressed = move if tick < 7 else 0
        up.append((tick + DELAY, client.press(tick, pressed)))
        for when, message in [m for m in up if m[0] == tick]:
            down.append((tick + DELAY, server.receive(*message)))
        for when, message in [m for m in down if m[0] == tick]:
            client.answer(*message)
        seen.append(client.position)
    return seen, server.position, client.jumps

print("tick                 ", list(range(14)))
print("waiting for the server", play(False)[0])
seen, truth, jumps = play(True)
print("with prediction       ", seen)
print("server says", truth, "- corrections:", jumps)

seen, truth, _ = play(True, move=50)
print("\nA cheater sends 50 fields per tick. Own screen:", seen[3], "- server:", truth)`,
    task: 'In the example, the client does not know about the wall, so it must be corrected. Use allowed() in press() as well. How many corrections are left?',
    quiz: [['Who decides what is true?', ['The fastest player', 'The server', 'Every client for itself'], 1, 'Otherwise anyone could give themselves gold.'],
      ['What should a client send?', ['Its inputs', 'Its new score', 'Its password in every message'], 0, 'The server calculates the result from them.'],
      ['Why use client prediction?', ['So that your own moves appear at once', 'To see the future', 'To save power'], 0, 'It hides the delay of the network.']]
  });

  add('game-publish', 'Finish it and publish it', 14, 'publish release itch steam store marketing scope playtest licence rating portfolio', {
    summary: 'Most games are never finished. Plan small, test early, and learn how a game reaches its players.',
    intro: `<p>The most common reason for failure is not bad code. It is a plan that is <b>too large</b>. Cut your idea in half, and then in half again.</p>
<ol><li><b>Prototype</b> (days): ugly shapes. Is the core loop fun? If not, throw it away.</li><li><b>Vertical slice</b>: one short level in final quality.</li><li><b>Production</b>: more levels. Now you know what one level costs.</li><li><b>Polish and test</b>: plan as much time for this as for everything before.</li><li><b>Release</b>, and updates.</li></ol>
<p>Places to publish: <b>itch.io</b> (free, quick, ideal for a first game), <b>Steam</b> (a fee for each game), and the app stores (see <a href="#lesson-mobile-publish">Publishing an app</a>).</p>
<p>Estimates are usually too low. With three values, best, likely and worst, you can simulate how long it will really take.</p>`,
    ex: ['A birthday cake', '<p>If you bake for the first time, choose a simple sponge and not a three-storey wedding cake. A small cake on the table on time beats a tower that is still in the oven when the guests leave.</p>'],
    points: ['Take part in a game jam: a complete game in one weekend.', 'Tell people about it from the first pretty picture, and not after the release.', 'Check the licence of every picture, font and sound, and keep a list.', 'Collect as little player data as possible, and take extra care with children.', 'For a job: two or three small finished games and short videos of them.'],
    label: 'How long will it really take?', out: "The big plan\n  Adding up the likely values: 71 days. Chance to make it: 2%\n  Half of the runs need more than 94 days\n  Safe promise (85%): 107 days\nThe small plan: 3 levels and free art\n  Adding up the likely values: 51 days. Chance to make it: 3%\n  Half of the runs need more than 66 days\n  Safe promise (85%): 76 days\nLargest risks: 10 levels, testing and polish", src: String.raw`
import random

# Days: best case, likely, worst case
tasks = {"prototype": (3, 5, 10), "player and enemies": (5, 8, 20), "10 levels": (10, 15, 40), "art and sound": (8, 15, 35),
         "menus and saving": (3, 5, 12), "testing and polish": (10, 20, 45), "store page": (2, 3, 8)}

def simulate(tasks, runs=10_000, seed=1):
    rng = random.Random(seed)
    return sorted(sum(rng.triangular(low, high, likely) for low, likely, high in tasks.values()) for _ in range(runs))

def report(title, tasks):
    results = simulate(tasks)
    likely = sum(t[1] for t in tasks.values())
    chance = sum(r <= likely for r in results) / len(results)
    print(title)
    print(f"  Adding up the likely values: {likely} days. Chance to make it: {chance:.0%}")
    print(f"  Half of the runs need more than {results[len(results) // 2]:.0f} days")
    print(f"  Safe promise (85%): {results[int(len(results) * 0.85)]:.0f} days")
    return results

report("The big plan", tasks)
small = dict(tasks, **{"10 levels": (3, 5, 12), "art and sound": (3, 5, 12)})
report("The small plan: 3 levels and free art", small)

worst = sorted(tasks, key=lambda name: tasks[name][1] - tasks[name][2])[:2]
print("Largest risks:", ", ".join(worst))`,
    task: 'Enter your own game idea with your own estimates. What can you leave out so that the safe promise is below 30 days?',
    quiz: [['What is the most common reason for unfinished games?', ['Bad graphics', 'A plan that is too large', 'The wrong language'], 1, 'A small finished game teaches you every step up to the release.'],
      ['When does the prototype need beautiful graphics?', ['Immediately', 'Not at all, it only shows if the idea is fun', 'On the second day'], 1, 'Otherwise you will not want to throw it away.'],
      ['You add up the likely times of all tasks. The result is usually…', ['too low', 'too high', 'exactly right'], 0, 'Things can go wrong by a lot, but go faster only by a little.']]
  });

  add('game-project-space', 'Master project: a complete arcade game', 30, 'project capstone space shooter object pool states waves highscore pause', {
    summary: 'Menu, waves, power-ups, particles, pause and a fixed time step: a whole game in one file.',
    intro: `<p>This game joins all parts of the path:</p>
<ul><li><b>Fixed time step</b> for fair physics</li><li><b>States</b>: menu, play, pause, over</li><li><b>Waves</b> that slowly get harder</li><li><b>Collision</b> with circles, and a kinder one for the player</li><li><b>Juice</b>: particles, a short shake, a flash after a hit</li><li><b>Keys and touch</b></li></ul>
<p>Read it from the bottom to the top: first the loop, then <code>update</code>, then <code>draw</code>. All important numbers are in one place, <code>RULES</code>, so that you can balance the game without searching.</p>
<p>Real projects would split this into files, one for each part. The structure stays the same.</p>`,
    ex: ['A small theatre', '<p>The stage manager (the loop) gives the beat. The director (the states) decides which scene is on. The actors (ships and rocks) only know their own part. If each keeps to their job, the evening works.</p>'],
    points: ['Keep all tuning values in one place.', 'Pause when the player leaves the window.', 'Give a moment of protection after a hit.', 'Learn how professionals structure code with the free book ' + A('https://gameprogrammingpatterns.com/', 'Game Programming Patterns') + '.', 'Ideas and guides for browser games: ' + A('https://developer.mozilla.org/en-US/docs/Games', 'MDN Games') + '.'],
    label: 'Rock Storm (arrows and space, or drag with a finger)',
    src: `
<style>body { margin: 12px; font: 15px system-ui; background: #fff; color: #222 } canvas { width: 100%; max-width: 420px; background: #0b0d17; border-radius: 10px; touch-action: none }</style>
<canvas id="c" width="420" height="360" tabindex="0"></canvas>
<p>Click to start. Arrows move, space shoots, P pauses. On a phone, drag: the ship shoots by itself.</p>

<script>
  const RULES = { speed: 260, reload: 0.22, bullet: 480, rockSpeed: 60, perWave: 4, lives: 3, safe: 1.5, power: 0.12 };
  const canvas = document.getElementById('c'), pen = canvas.getContext('2d'), W = canvas.width, H = canvas.height, keys = {};
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let state = 'menu', ship, rocks, bullets, bits, gifts, score, wave, shake = 0, best = 0, drag = null;

  // ---- Start and waves ----
  function start() { ship = { x: W / 2, y: H - 40, r: 13, reload: 0, safe: RULES.safe, lives: RULES.lives, triple: 0 }; rocks = []; bullets = []; bits = []; gifts = []; score = 0; wave = 0; state = 'play'; }
  function nextWave() { wave++; for (let i = 0; i < RULES.perWave + wave * 2; i++) addRock(Math.random() * W, -30 - Math.random() * 260, 26); }
  function addRock(x, y, r) { const s = RULES.rockSpeed + wave * 8; rocks.push({ x, y, r, vx: (Math.random() - 0.5) * 80, vy: s * (0.7 + Math.random() * 0.6), turn: Math.random() * 6 }); }

  // ---- Input ----
  addEventListener('keydown', e => {
    keys[e.key] = true;
    if (e.key === ' ' || e.key.startsWith('Arrow')) e.preventDefault();
    if (e.key === 'p' && (state === 'play' || state === 'pause')) state = state === 'play' ? 'pause' : 'play';
    if (e.key === 'Enter' && (state === 'menu' || state === 'over')) start();
  });
  addEventListener('keyup', e => keys[e.key] = false);
  addEventListener('blur', () => { if (state === 'play') state = 'pause'; });
  const spot = e => ({ x: e.offsetX * W / canvas.clientWidth, y: e.offsetY * H / canvas.clientHeight });
  canvas.onpointerdown = e => { canvas.focus(); if (state === 'pause') state = 'play'; else if (state !== 'play') start(); else drag = spot(e); };
  canvas.onpointermove = e => { if (!drag) return; const p = spot(e); ship.x += p.x - drag.x; ship.y += p.y - drag.y; drag = p; };
  addEventListener('pointerup', () => drag = null);

  // ---- Rules of the game ----
  const near = (a, b, kind) => Math.hypot(a.x - b.x, a.y - b.y) < (a.r + b.r) * (kind || 1);
  function burst(x, y, colour, count) { for (let i = 0; i < count; i++) { const a = Math.random() * 6.28, s = 40 + Math.random() * 180; bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.6, colour }); } }

  function update(dt) {
    if (state !== 'play') return;
    if (!rocks.length) nextWave();
    ship.x += ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0)) * RULES.speed * dt;
    ship.y += ((keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0)) * RULES.speed * dt;
    ship.x = Math.max(14, Math.min(W - 14, ship.x)); ship.y = Math.max(H / 3, Math.min(H - 16, ship.y));
    ship.reload -= dt; ship.safe -= dt; ship.triple -= dt; shake = Math.max(0, shake - 25 * dt);

    if ((keys[' '] || drag) && ship.reload <= 0) {
      ship.reload = RULES.reload;
      for (const vx of ship.triple > 0 ? [-90, 0, 90] : [0]) bullets.push({ x: ship.x, y: ship.y - 14, vx, r: 3 });
    }
    for (const b of bullets) { b.y -= RULES.bullet * dt; b.x += b.vx * dt; if (b.y < -5) b.gone = true; }
    for (const g of gifts) { g.y += 90 * dt; if (near(g, ship, 1.3)) { g.gone = true; ship.triple = 6; } if (g.y > H + 20) g.gone = true; }
    for (const p of bits) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }

    for (const r of [...rocks]) {
      r.x += r.vx * dt; r.y += r.vy * dt; r.turn += dt;
      if (r.x < r.r || r.x > W - r.r) { r.vx = -r.vx; r.x = Math.max(r.r, Math.min(W - r.r, r.x)); }
      if (r.y > H + r.r) r.y = -r.r;                                                    // comes back at the top
      const shot = bullets.find(b => !b.gone && near(b, r));
      if (shot) {
        shot.gone = r.gone = true; score += r.r > 20 ? 10 : 25; burst(r.x, r.y, '#c9a27e', 14);
        if (r.r > 20) { addRock(r.x, r.y, 14); addRock(r.x, r.y, 14); }
        else if (Math.random() < RULES.power) gifts.push({ x: r.x, y: r.y, r: 9 });
      } else if (ship.safe <= 0 && near(r, ship, 0.8)) {                                // 0.8: kind to the player
        ship.lives--; ship.safe = RULES.safe; burst(ship.x, ship.y, '#7bdff2', 30); if (!calm) shake = 8;
        if (ship.lives <= 0) { state = 'over'; best = Math.max(best, score); console.log('Score ' + score + ', wave ' + wave + ', best ' + best); }
      }
    }
    const alive = list => list.filter(x => !x.gone && (x.life === undefined || x.life > 0));
    rocks = alive(rocks); bullets = alive(bullets); gifts = alive(gifts); bits = alive(bits);
  }

  // ---- Picture ----
  function dot(o, colour) { pen.fillStyle = colour; pen.beginPath(); pen.arc(o.x, o.y, o.r, 0, 7); pen.fill(); }
  function words(text, y, size) { pen.fillStyle = '#fff'; pen.font = '600 ' + size + 'px system-ui'; pen.textAlign = 'center'; pen.fillText(text, W / 2, y); }
  function draw() {
    pen.clearRect(0, 0, W, H);
    pen.fillStyle = '#ffffff55'; for (let i = 0; i < 40; i++) pen.fillRect(i * 97 % W, (i * 53 + performance.now() / 40 * (1 + i % 3)) % H, 1.5, 1.5);
    if (state === 'menu') { words('ROCK STORM', 150, 34); words('Click or press Enter', 190, 16); return; }
    pen.save(); pen.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    for (const r of rocks) {
      pen.fillStyle = '#8d7462'; pen.beginPath();
      for (let i = 0; i < 9; i++) { const a = r.turn + i * 0.698, d = r.r * (i % 2 ? 0.85 : 1.05); pen.lineTo(r.x + Math.cos(a) * d, r.y + Math.sin(a) * d); }
      pen.fill();
    }
    for (const b of bullets) dot(b, '#ffd166');
    for (const g of gifts) dot(g, '#06d6a0');
    for (const p of bits) { pen.globalAlpha = Math.max(0, p.life / 0.6); pen.fillStyle = p.colour; pen.fillRect(p.x, p.y, 4, 4); } pen.globalAlpha = 1;
    if (state !== 'over' && (ship.safe <= 0 || Math.floor(ship.safe * 10) % 2)) { pen.fillStyle = '#7bdff2'; pen.beginPath(); pen.moveTo(ship.x, ship.y - 16); pen.lineTo(ship.x + 13, ship.y + 12); pen.lineTo(ship.x - 13, ship.y + 12); pen.fill(); }
    pen.restore();
    words('Score ' + score + '    Wave ' + wave + '    Lives ' + ship.lives, 24, 15);
    if (state === 'pause') words('Paused. Click or press P', H / 2, 20);
    if (state === 'over') { words('Game over', H / 2 - 10, 30); words('Best ' + best + '. Click or press Enter', H / 2 + 22, 16); }
  }

  // ---- Loop with a fixed time step ----
  const STEP = 1 / 120; let last = performance.now(), saved = 0;
  requestAnimationFrame(function loop(now) {
    saved += Math.min((now - last) / 1000, 0.1); last = now;
    while (saved >= STEP) { update(STEP); saved -= STEP; }
    draw(); requestAnimationFrame(loop);
  });
</script>`,
    task: 'Challenge 1: add a boss in every fifth wave that needs 20 hits. Challenge 2: add sounds with Web Audio, and a switch to turn them off. Challenge 3: watch three people play and change only RULES until each survives for two to three minutes. Master check: build a second small game with a different core loop, and publish it.',
    quiz: [['Why are the tuning values in RULES?', ['You can balance the game in one place', 'The game runs faster', 'JavaScript demands it'], 0, 'You change numbers often, and the code only rarely.'],
      ['Why does the ship blink after a hit?', ['A drawing mistake', 'It shows a short protection, so that one hit does not take three lives', 'It saves power'], 1, 'Without it, one mistake could end the game at once.'],
      ['What does the while loop at the end do?', ['It runs physics in equal steps, at any frame rate', 'It waits for input', 'It loads pictures'], 0, 'Drawing and physics are separate.']]
  });
})();
