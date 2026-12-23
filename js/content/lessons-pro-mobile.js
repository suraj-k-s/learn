// Advanced and Master lessons for the Mobile path (6). The ideas run here in JavaScript or HTML,
// and the Kotlin and Swift versions are compiled and run by tests/check-compiled.mjs.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function add(topic, id, title, minutes, tags, o) {
    var code = o.code.map(function (c, i) {
      var r = { lang: c[0], label: c[1], src: D(c[2]) };
      if (o.outs && o.outs[i] != null) r.out = o.outs[i];
      return r;
    });
    TP.lessons.push({
      id: id, topic: topic, title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: code,
      tryit: { lang: code[0].lang, task: o.task, starter: code[0].src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('mobile', 'mobile-architecture', 'App architecture: layers and state', 16, 'architecture mvvm viewmodel repository unidirectional data flow state lifecycle kotlin compose swiftui', {
    summary: 'Rotate the phone and everything is gone? Give each part one job, and your app stays calm.',
    intro: `<p>A small app can have all its code in the screen. With ten screens, that becomes a knot. Good apps are built in <b>layers</b>:</p>
<ul><li><b>Screen (UI)</b>: shows the state and reports what was tapped. It decides nothing.</li>
<li><b>ViewModel</b>: holds the state of a screen, and reacts to events.</li>
<li><b>Repository</b>: gets the data. Only it knows whether they come from the network or from the phone.</li></ul>
<p>Data flows <b>down</b>, events flow <b>up</b>. Jetpack Compose, SwiftUI and Flutter all work this way.</p>
<p>Why does it matter on a phone? The system may <b>destroy</b> your screen at any time: when you rotate the phone, or when another app needs memory. What is only on the screen is then lost.</p>`,
    ex: ['A restaurant', '<p>The waiter takes the order and brings the food (screen). The chef decides what is cooked (ViewModel). The buyer gets the goods, from the market or from the cellar (repository). If the waiter goes home, the next one continues, because the order hangs in the kitchen.</p>'],
    points: ['Describe a screen as one state: loading, content or error. Then "loading and error at once" is impossible.', 'The ViewModel must not know about buttons and colours. Then you can test it without a phone.', 'Save the little that the user typed separately, so that it survives when the system ends the app.', 'Do not overdo it. A small app does not need ten layers.', 'Google describes this in its ' + A('https://developer.android.com/topic/architecture', 'guide to app architecture') + '.'],
    code: [['js', 'Three layers and a destroyed screen', `
// Repository: knows where the data comes from
class NewsRepository {
  constructor(network) { this.network = network; this.saved = null; }
  load() {
    try { this.saved = this.network(); return { items: this.saved, old: false }; }
    catch (e) { if (this.saved) return { items: this.saved, old: true }; throw e; }
  }
}

// ViewModel: holds the state, and tells the screen about each change
class NewsViewModel {
  constructor(repository) { this.repository = repository; this.state = { kind: 'loading' }; this.screen = null; }
  attach(screen) { this.screen = screen; screen.show(this.state); }
  set(state) { this.state = state; if (this.screen) this.screen.show(state); }
  refresh() {
    this.set({ kind: 'loading' });
    try { this.set({ kind: 'content', ...this.repository.load() }); }
    catch (e) { this.set({ kind: 'error', text: 'No connection. Try again?' }); }
  }
}

// Screen: only shows
class Screen {
  constructor(name) { this.name = name; }
  show(s) {
    const text = s.kind === 'content' ? s.items.join(', ') + (s.old ? ' (saved copy)' : '') : s.kind === 'error' ? s.text : '...';
    console.log(this.name + ': [' + s.kind + '] ' + text);
  }
}

let online = false;
const model = new NewsViewModel(new NewsRepository(() => { if (!online) throw new Error('offline'); return ['Rain', 'Football']; }));
model.attach(new Screen('upright '));
model.refresh();
online = true;
model.refresh();

console.log('-- the phone is rotated: the screen is destroyed and made again --');
model.attach(new Screen('sideways'));
online = false;
model.refresh();`], ['kotlin', 'The state in Kotlin: impossible combinations cannot exist', `
sealed interface NewsState {
    data object Loading : NewsState
    data class Content(val items: List<String>, val old: Boolean = false) : NewsState
    data class Error(val text: String) : NewsState
}

fun describe(state: NewsState): String = when (state) {      // the compiler checks that no case is missing
    NewsState.Loading -> "..."
    is NewsState.Content -> state.items.joinToString() + if (state.old) " (saved copy)" else ""
    is NewsState.Error -> state.text
}

fun main() {
    val states = listOf(NewsState.Loading, NewsState.Content(listOf("Rain", "Football")), NewsState.Error("No connection"))
    states.forEach { println(describe(it)) }
    val content = NewsState.Content(listOf("Rain"))
    println(content.copy(old = true))                        // a new state, the old one stays as it was
}`]],
    outs: ["upright : [loading] ...\nupright : [loading] ...\nupright : [error] No connection. Try again?\nupright : [loading] ...\nupright : [content] Rain, Football\n-- the phone is rotated: the screen is destroyed and made again --\nsideways: [content] Rain, Football\nsideways: [loading] ...\nsideways: [content] Rain, Football (saved copy)", "...\nRain, Football\nNo connection\nContent(items=[Rain], old=true)"],
    task: 'Add a favourite: the user taps a star, and the model remembers it. It must survive when the phone is rotated. In which layer does it belong?',
    quiz: [['Who decides what happens after a tap?', ['The screen', 'The ViewModel', 'The app store'], 1, 'The screen only reports the event.'],
      ['The phone is rotated and the text is gone. Why?', ['The state lived only in the screen', 'The battery is weak', 'The network is slow'], 0, 'The system made a new screen. State belongs one layer higher.'],
      ['Why is one state better than five true/false values?', ['It is shorter', 'Impossible mixtures such as "loading and error" cannot happen', 'It uses more colours'], 1, 'With five switches there are 32 combinations, and most make no sense.']]
  });

  add('mobile', 'mobile-offline-sync', 'Offline first: save now, send later', 17, 'offline first sync conflict merge queue database room core data last write wins', {
    summary: 'In a lift or on a plane, your app keeps working. Later two devices agree on one truth.',
    intro: `<p>Phones lose the network all the time. An <b>offline-first</b> app therefore always works with its <b>own database</b> (Room on Android, SwiftData or Core Data on iPhone, or SQLite). The network only synchronises in the background. So the app reacts at once.</p>
<p>The hard part is the <b>conflict</b>: you change a note on the phone, and the same note on the tablet, both offline. Who wins?</p>
<ul><li><b>The last one wins</b>: simple, but someone's work is lost without a word.</li>
<li><b>Merge field by field</b>: title from one, text from the other. Conflict only if both changed the same field.</li>
<li><b>Ask the user</b>, or keep both versions.</li></ul>
<p>For merging you need the <b>common ancestor</b>: the last version that both knew. <a href="#lesson-devops-git-teamwork">Git</a> works in the same way.</p>`,
    ex: ['Two people with one shopping list', '<p>Both took a photo of the list in the morning. He crosses out milk, she adds bread. In the evening they compare with the photo: milk is gone, bread is new. No quarrel. But if both changed "2 apples", one to 4 and one to 0, they must talk.</p>'],
    points: ['Do not trust the clock of a phone. It can be wrong by hours. A version number from the server is safer.', 'Mark deleted things as deleted at first. If you remove them at once, other devices bring them back.', 'Each change has its own id, so that sending it twice does no harm.', 'Show honestly what is not synchronised yet.', 'Synchronise in the background with the tools of the system (WorkManager, BGTaskScheduler). They save battery.'],
    code: [['js', 'Two devices, one server, and a real conflict', `
const server = { version: 1, note: { title: 'Trip', text: 'Pack bags', done: false } };

class Device {
  constructor(name) { this.name = name; this.pull(); }
  pull() { this.base = { ...server.note }; this.version = server.version; this.note = { ...server.note }; }
  edit(change) { Object.assign(this.note, change); }                      // works offline, at once
  sync() {
    if (this.version === server.version) return this.push(this.note, 'sent');
    const conflicts = [], merged = { ...server.note };                    // someone else was faster
    for (const key in merged) {
      const mine = this.note[key], theirs = server.note[key], before = this.base[key];
      if (mine === before || mine === theirs) continue;                   // I did not change it: theirs is right
      if (theirs === before) merged[key] = mine;                          // only I changed it
      else { conflicts.push(key); merged[key] = theirs + ' / ' + mine; }  // both changed it: lose nothing
    }
    return this.push(merged, conflicts.length ? 'merged, please check: ' + conflicts : 'merged without conflict');
  }
  push(note, message) {
    server.note = { ...note }; server.version++;
    this.pull();
    console.log(this.name.padEnd(7), message.padEnd(32), JSON.stringify(server.note));
  }
}

const phone = new Device('phone'), tablet = new Device('tablet');
console.log('1. Different fields, both offline');
phone.edit({ title: 'Trip to Goa' });
tablet.edit({ done: true });
phone.sync(); tablet.sync();

console.log('2. The same field');
phone.pull();
phone.edit({ text: 'Pack bags and tent' });
tablet.edit({ text: 'Pack light' });
phone.sync(); tablet.sync();

console.log('3. "The last one wins" would have done this:');
const before = { title: 'Trip', done: false };
const a = { ...before, title: 'Trip to Goa' }, b = { ...before, done: true };
console.log('   ', JSON.stringify({ ...a, ...b }), '<- the new title is lost');`]],
    outs: ["1. Different fields, both offline\nphone   sent                             {\"title\":\"Trip to Goa\",\"text\":\"Pack bags\",\"done\":false}\ntablet  merged without conflict          {\"title\":\"Trip to Goa\",\"text\":\"Pack bags\",\"done\":true}\n2. The same field\nphone   sent                             {\"title\":\"Trip to Goa\",\"text\":\"Pack bags and tent\",\"done\":true}\ntablet  merged, please check: text       {\"title\":\"Trip to Goa\",\"text\":\"Pack bags and tent / Pack light\",\"done\":true}\n3. \"The last one wins\" would have done this:\n    {\"title\":\"Trip\",\"done\":true} <- the new title is lost"],
    task: 'Add a third device that deletes the note while the phone changes it offline. What should happen? Build a "deleted" field and decide with a rule that you can defend.',
    quiz: [['Where does an offline-first app read its data?', ['From its own database', 'Always from the server', 'From the clipboard'], 0, 'Then it is fast, and works without a network.'],
      ['What is needed to merge two changes well?', ['The last common version', 'The colour of the app', 'A faster phone'], 0, 'Only by comparing with it do you see who changed what.'],
      ['Why is the phone clock a bad judge?', ['It can be wrong or be changed', 'It is too exact', 'It uses battery'], 0, 'A version number from the server is reliable.']]
  });

  add('mobile', 'mobile-device-features', 'Camera, location and notifications: ask politely', 15, 'permission location gps camera push notification background battery privacy swift geofence', {
    summary: 'Use the senses of the phone, get permission, and respect battery and privacy.',
    intro: `<p>A phone can do what no website of the early days could: it sees, hears, knows where it is, and can get your attention. Users are rightly careful with this.</p>
<p><b>Permissions</b>: ask <b>at the moment it is needed</b>, and say why. "To show shops near you" at the tap on "Near me" is understandable. Five questions at the first start are not. If someone says no for good, you may usually not ask again. Then only the settings help.</p>
<p><b>Location</b>: GPS is exact and costs a lot of battery. Often the rough position is enough.</p>
<p><b>Push notifications</b>: your server sends to Google (FCM) or Apple (APNs), and they send to the phone. They may arrive late or not at all. So the message is only a <b>knock on the door</b>. The app gets the real data itself.</p>`,
    ex: ['A guest in your home', '<p>A good guest asks "May I use your bathroom?" when they need it. A strange guest asks at the door for the key to every room. You would not let them in, and you would not let such an app in either.</p>'],
    points: ['The app must also be useful after a "no". For example: let people type in the town.', 'Take the smallest right: one photo instead of the whole gallery, rough instead of exact location.', 'Both stores require you to say honestly which data you collect.', 'Do not send adverts at night. Whoever switches off your notifications will not come back.', 'Never put secrets into a push message. It appears on the locked screen.'],
    code: [['js', 'Permission, distance and quiet hours', `
// How often may you ask? This follows the behaviour on real phones in a simplified way
class Permission {
  constructor(answers) { this.answers = answers; this.state = 'not asked'; this.asked = 0; }
  request(reason) {
    if (this.state === 'granted') return 'granted';
    if (this.state === 'blocked') return 'blocked: show how to open the settings, and offer another way';
    this.asked++;
    const yes = this.answers.shift();
    this.state = yes ? 'granted' : this.asked >= 2 ? 'blocked' : 'denied';
    return this.state + ' (reason shown: ' + reason + ')';
  }
}
const nearMe = new Permission([false, false]);
for (let i = 1; i <= 3; i++) console.log('Tap', i + ':', nearMe.request('to show shops near you'));

// Distance between two places on the globe (haversine formula), in metres
function distance([lat1, lon1], [lat2, lon2]) {
  const r = (d) => d * Math.PI / 180, dLat = r(lat2 - lat1), dLon = r(lon2 - lon1);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}
console.log('\\nKochi to Bengaluru:', Math.round(distance([9.93, 76.27], [12.97, 77.59]) / 1000), 'km');

// "You are at the shop": two borders, so that it does not switch on and off all the time
const shop = [12.9716, 77.5946];
let inside = false;
for (const [time, lat] of [['10:00', 12.9760], ['10:05', 12.9723], ['10:06', 12.9727], ['10:07', 12.9722], ['10:30', 12.9745]]) {
  const metres = Math.round(distance([lat, 77.5946], shop)), before = inside;
  inside = inside ? metres < 150 : metres < 100;
  console.log(time, String(metres).padStart(4), 'm', inside === before ? '' : inside ? '<- arrived: show the shopping list' : '<- left');
}

// Notifications: not at night, and not too many
function deliver(hour, sentToday, urgent) {
  if (urgent) return 'send now';
  if (hour >= 22 || hour < 8) return 'wait until 8:00';
  return sentToday >= 2 ? 'collect for the daily summary' : 'send now';
}
console.log('\\n23:00 advert:', deliver(23, 0, false), '| 23:00 login code:', deliver(23, 5, true), '| third message at 15:00:', deliver(15, 2, false));`], ['swift', 'The permission as a state in Swift', `
enum Permission {
    case notAsked, granted, denied, blocked
}

func nextStep(_ state: Permission) -> String {
    switch state {                              // Swift demands an answer for every case
    case .notAsked: return "explain why, then ask"
    case .granted:  return "show shops nearby"
    case .denied:   return "let the user type a town, ask again later"
    case .blocked:  return "let the user type a town, link to Settings"
    }
}

for state in [Permission.notAsked, .granted, .denied, .blocked] {
    print("\\(state): \\(nextStep(state))")
}`]],
    outs: ["Tap 1: denied (reason shown: to show shops near you)\nTap 2: blocked (reason shown: to show shops near you)\nTap 3: blocked: show how to open the settings, and offer another way\n\nKochi to Bengaluru: 367 km\n10:00  489 m \n10:05   78 m <- arrived: show the shopping list\n10:06  122 m \n10:07   67 m \n10:30  322 m <- left\n\n23:00 advert: wait until 8:00 | 23:00 login code: send now | third message at 15:00: collect for the daily summary", "notAsked: explain why, then ask\ngranted: show shops nearby\ndenied: let the user type a town, ask again later\nblocked: let the user type a town, link to Settings"],
    task: 'Change the borders so that both are 100 metres. What happens between 10:05 and 10:07 if the position jumps by 10 metres? Then add a rule: no more than one location check in 5 minutes.',
    quiz: [['When should an app ask for the location?', ['At the first start', 'When the user taps something that needs it', 'Never'], 1, 'Then the reason is obvious.'],
      ['Someone says no. What does a good app do?', ['It closes', 'It offers another way', 'It asks every ten seconds'], 1, 'For example, typing the name of the town.'],
      ['A push message may be lost. So what should be in it?', ['All of the data', 'Only a hint. The app fetches the data itself', 'The password'], 1, 'Delivery is not guaranteed.']]
  });

  add('mobile', 'mobile-performance', 'Smooth apps: 16 milliseconds per picture', 15, 'performance jank frame virtual list recyclerview lazycolumn listview memory startup profiling', {
    summary: 'Scroll through 100,000 rows without a stutter, and find out what makes an app slow.',
    intro: `<p>A phone draws 60 pictures a second, and many draw 120. For each one you have <b>16</b> or <b>8 milliseconds</b>. If your code takes longer, a picture is missing. The user sees a stutter, called <b>jank</b>.</p>
<p>The four most common causes:</p>
<ul><li><b>Work on the main thread</b>: reading files, network, large calculations. Move them to the background.</li>
<li><b>Too many views</b>: build only what is visible. That is what LazyColumn, List and ListView.builder do.</li>
<li><b>Pictures that are too large</b>: a photo with 4000 × 3000 points needs about 48 MB in memory, even in a tiny preview.</li>
<li><b>Drawing too much again</b>, although only one number changed.</li></ul>
<p>The example shows the trick behind every long list: about 20 rows are <b>reused</b>, again and again.</p>`,
    ex: ['Scenery on a stage', '<p>A film seems to show a long street. On the stage there are only three houses. As soon as one is out of the picture, helpers carry it to the front and paint a new number on it. The audience sees a street with a thousand houses.</p>'],
    points: ['Measure on a cheap, older phone, and with the release version.', 'Use the tools: Android Studio Profiler, Instruments in Xcode, Flutter DevTools.', 'Show something within a second after the start. Load the rest later.', 'Memory leaks often come from listeners that nobody removed.', 'Tips for Flutter: ' + A('https://docs.flutter.dev/perf/best-practices', 'performance best practices') + '.'],
    code: [['html', 'A list with 100,000 rows', `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 12px; color: #1c2430; background: #fff }
  #list { height: 230px; overflow-y: auto; border: 1px solid #8a94a6; border-radius: 10px; position: relative; max-width: 340px }
  .row { position: absolute; left: 0; right: 0; height: 44px; padding: 9px 14px; border-bottom: 1px solid #e3e7ee; background: #fff }
  button { font: inherit; min-height: 40px; padding: 4px 12px; margin: 8px 6px 0 0; border: 1px solid #8a94a6; border-radius: 8px; background: #fff; cursor: pointer }
</style>
<div id="list" tabindex="0" role="region" aria-label="Contacts"><div id="space"></div></div>
<p id="info" role="status"></p>
<button id="jump">Jump to row 77,777</button><button id="all">Build 10,000 real rows</button>

<script>
  const COUNT = 100000, ROW = 44, EXTRA = 3;
  const list = document.getElementById('list'), space = document.getElementById('space'), info = document.getElementById('info');
  space.style.height = COUNT * ROW + 'px';                       // so that the scroll bar has the right length

  const need = Math.ceil(230 / ROW) + 2 * EXTRA, pool = [];
  for (let i = 0; i < need; i++) {
    const row = document.createElement('div');
    row.className = 'row';
    space.append(row); pool.push(row);
  }
  let changed = 0;
  function draw() {
    const first = Math.max(0, Math.min(COUNT - need, Math.floor(list.scrollTop / ROW) - EXTRA));
    for (let n = first; n < first + need; n++) {
      const row = pool[n % need];                                // the same few rows, used again
      if (row.number === n) continue;
      row.number = n; changed++;
      row.style.top = n * ROW + 'px';
      row.textContent = 'Contact ' + (n + 1).toLocaleString('en');
    }
    info.textContent = 'Rows in memory: ' + need + ' of ' + COUNT.toLocaleString('en') + '. Reused so far: ' + (changed - need) + ' times.';
  }
  list.addEventListener('scroll', draw, { passive: true });
  draw();
  console.log('First row:', pool[0].textContent);

  document.getElementById('jump').onclick = () => { list.scrollTop = 77776 * ROW; };
  document.getElementById('all').onclick = () => {
    const time = (work) => { const t = performance.now(); work(); return performance.now() - t; };
    const box = document.createElement('div');
    box.style.cssText = 'position:absolute;visibility:hidden;width:300px';
    const slow = time(() => {
      for (let i = 0; i < 10000; i++) { const d = document.createElement('div'); d.textContent = 'Contact ' + i; box.append(d); }
      document.body.append(box); box.offsetHeight;               // forces the browser to calculate the layout
    });
    box.remove();
    const fast = time(() => { pool.forEach((r) => { r.number = -1; }); draw(); space.offsetHeight; });
    info.textContent = '10,000 real rows: ' + slow.toFixed(1) + ' ms. Only the visible ones: ' + fast.toFixed(1) + ' ms.';
  };
</script>`]],
    task: 'Change EXTRA to 0 and scroll quickly. What do you see? Then add a search field that filters the contacts. What must happen to the height of the space?',
    quiz: [['How much time is there for one picture at 60 pictures a second?', ['About 16 ms', 'About 160 ms', '1 second'], 0, '1000 / 60 = 16.7 ms.'],
      ['How does a long list stay fast?', ['It builds only the visible rows and reuses them', 'It uses small letters', 'It loads everything first'], 0, 'LazyColumn, List and ListView.builder do this for you.'],
      ['Where does reading a large file belong?', ['On the main thread', 'In the background', 'In the picture'], 1, 'The main thread must be free to draw and to react.']]
  });

  add('mobile', 'mobile-quality-release', 'Tests, crashes and careful releases', 16, 'testing crash free rollout staged release ci fastlane version migration feature flag kotlin accessibility', {
    summary: 'You cannot take an app back from a million phones. So test in layers, and release in steps.',
    intro: `<p>You repair a website in five minutes. An app is different: the store checks each version, and some people never update. So <b>old versions live for years</b>, and your server must understand them.</p>
<p><b>Before the release</b>: many fast tests for the logic, some for the screens, and a few on real phones. Test with large letters, with the screen reader (TalkBack, VoiceOver), in the dark, and without a network.</p>
<p><b>The release</b> in steps: first your team, then testers, then 1%, 10%, 50%, and all. Both stores can do this.</p>
<p><b>After the release</b>: watch the share of <b>crash-free users</b>. If it drops, stop. A <b>feature flag</b> lets you switch off a new part from the server, without an update.</p>`,
    ex: ['A new dish on the menu', '<p>First the kitchen team tastes it. Then a few regular guests get a small plate. If they like it, it goes on the menu. If someone feels ill, you take it off at once, and not only after a thousand portions.</p>'],
    points: ['Change the database of the app step by step (migration), and test the jump from very old versions as well.', 'Give the server a way to say "this version is too old, please update". Build it in from the first day.', 'Keep the signing key safe. On Android, Play App Signing protects you against losing it.', 'Automate building and uploading, for example with fastlane or a CI service.', 'Answer reviews in a friendly way. Many bad ones become good after a repair.'],
    code: [['js', 'A staged release, and old databases', `
// Watch the crash-free users at each step
function release(name, crashRate, limit = 0.995) {
  let line = name + ': ';
  for (const share of [0.01, 0.1, 0.5, 1]) {
    const users = 1000000 * share, crashed = Math.round(users * crashRate), free = 1 - crashed / users;
    line += (share * 100) + '% ' + (free * 100).toFixed(2) + '% ';
    if (free < limit) return line + '-> STOPPED, ' + crashed.toLocaleString('en') + ' people hit instead of ' + Math.round(1000000 * crashRate).toLocaleString('en');
    line += '| ';
  }
  return line + 'done';
}
console.log(release('Version 8', 0.001));
console.log(release('Version 9', 0.03));

// The same user always gets the same answer, and a larger share only adds people
function bucket(user) { let h = 7; for (const c of user) h = (h * 31 + c.charCodeAt(0)) % 100; return h; }
const users = Array.from({ length: 1000 }, (_, i) => 'user' + i);
const on = (share) => users.filter((u) => bucket(u) < share);
console.log('\\nFlag at 10%:', on(10).length, 'of 1000. At 50%:', on(50).length, '- all of the first group still in:', on(10).every((u) => on(50).includes(u)));

// Migrations: from any old version, step by step
const steps = {
  1: (d) => ({ ...d, tasks: d.tasks.map((t) => ({ text: t })) }),              // text became an object
  2: (d) => ({ ...d, tasks: d.tasks.map((t) => ({ ...t, done: false })) }),    // new field
  3: (d) => { const { user, ...rest } = d; return { ...rest, name: user }; }   // renamed
};
function migrate(data) {
  while (steps[data.version]) data = { ...steps[data.version](data), version: data.version + 1 };
  return data;
}
console.log('\\nFrom version 1:', JSON.stringify(migrate({ version: 1, user: 'Anu', tasks: ['tea'] })));
console.log('From version 3:', JSON.stringify(migrate({ version: 3, user: 'Ben', tasks: [{ text: 'run', done: true }] })));`], ['kotlin', 'Fast tests for the logic, without a phone', `
data class Price(val cents: Int)

fun parsePrice(text: String): Price? {
    val clean = text.trim().replace(',', '.')
    val number = clean.toBigDecimalOrNull() ?: return null
    if (number.signum() < 0 || number.scale() > 2) return null
    return Price(number.movePointRight(2).toInt())
}

fun check(name: String, actual: Any?, expected: Any?) =
    println((if (actual == expected) "ok     " else "FAILED ") + name)

fun main() {
    check("a normal price", parsePrice("12.50"), Price(1250))
    check("a comma, as in many countries", parsePrice("12,5"), Price(1250))
    check("spaces around it", parsePrice(" 7 "), Price(700))
    check("letters are refused", parsePrice("12 euro"), null)
    check("a negative price is refused", parsePrice("-1"), null)
    check("three decimals are refused", parsePrice("1.999"), null)
}`]],
    outs: ["Version 8: 1% 99.90% | 10% 99.90% | 50% 99.90% | 100% 99.90% | done\nVersion 9: 1% 97.00% -> STOPPED, 300 people hit instead of 30,000\n\nFlag at 10%: 96 of 1000. At 50%: 492 - all of the first group still in: true\n\nFrom version 1: {\"version\":4,\"tasks\":[{\"text\":\"tea\",\"done\":false}],\"name\":\"Anu\"}\nFrom version 3: {\"version\":4,\"tasks\":[{\"text\":\"run\",\"done\":true}],\"name\":\"Ben\"}", "ok     a normal price\nok     a comma, as in many countries\nok     spaces around it\nok     letters are refused\nok     a negative price is refused\nok     three decimals are refused"],
    task: 'Add a migration to version 5: each task gets an id. What if the app is closed in the middle of a migration? Then change the limit to 0.98. Is version 9 still stopped?',
    quiz: [['Why release to 1% first?', ['The store demands it', 'If something is wrong, only a few people are affected', 'It is cheaper'], 1, 'You see crashes early, and can stop.'],
      ['What is a feature flag good for?', ['Switching a new part off without an update', 'Showing the country', 'Making the app smaller'], 0, 'The server decides, and it works within minutes.'],
      ['Someone updates from version 1 to version 4. What must the app do?', ['Delete all data', 'Carry out each migration, one after the other', 'Nothing'], 1, 'Many people skip several versions.']]
  });

  add('mobile', 'mobile-project-expenses', 'Master project: an expense app', 35, 'project capstone expense tracker app offline accessible chart portfolio', {
    summary: 'A complete phone app with input, categories, a chart, undo and saved data. Then rebuild it in Flutter, Kotlin or Swift.',
    intro: `<p>An expense tracker is a perfect exercise. It is small, really useful, and contains everything: input, checks, storage, lists, a chart and settings.</p>
<p>Here it runs as a web app inside your browser, so that you can try it at once. The <b>structure</b> is the one from the architecture lesson: state, actions, and a screen that only shows.</p>
<p>Your way to a store app:</p>
<ol><li>Understand this version completely.</li>
<li>Draw it on paper with a phone in your hand: what must the thumb reach?</li>
<li>Rebuild it in Flutter, Kotlin or Swift. The logic can be carried over nearly line by line.</li>
<li>Add a real database, tests and an export.</li>
<li>Give it to five people for a week. Then improve it.</li></ol>`,
    ex: ['Learning to cook a family recipe', '<p>First you eat it, so that you know how it should taste. Then you cook it with the recipe beside you. Only when it works do you change the spices. The third time, it is your own dish.</p>'],
    points: ['Calculate money in whole cents, never with decimals. 0.1 + 0.2 is not exactly 0.3.', 'Large buttons at the bottom are easy to reach with the thumb.', 'Colours alone are not enough. Write the number next to each bar.', 'Money is private: keep the data on the phone, and say so.', 'A finished app in the store, even a small one, opens doors. Tell its story: problem, decisions, result.'],
    code: [['html', 'The complete app', `
<style>
  * { box-sizing: border-box }
  body { font: 16px/1.45 system-ui, sans-serif; margin: 0; background: #dfe4ec; color: #17202c }
  .phone { max-width: 360px; margin: 10px auto; background: #fff; border-radius: 22px; padding: 16px; box-shadow: 0 4px 18px #0002 }
  h1 { font-size: 17px; margin: 0 } .sum { font-size: 34px; font-weight: 700; margin: 0 0 8px }
  .bar { display: grid; grid-template-columns: 74px 1fr 62px; gap: 8px; align-items: center; font-size: 14px; margin: 4px 0 }
  .bar i { display: block; height: 12px; border-radius: 6px; background: #0f766e; min-width: 3px } .bar b { text-align: right; font-weight: 500 }
  ul { list-style: none; padding: 0; margin: 10px 0; max-height: 150px; overflow-y: auto }
  li { display: flex; gap: 8px; align-items: center; border-top: 1px solid #e3e7ee; padding: 4px 0 } li span { flex: 1; overflow-wrap: anywhere }
  form { display: grid; grid-template-columns: 1fr 1fr; gap: 8px }
  input, select, button { font: inherit; min-height: 46px; padding: 4px 10px; border: 1px solid #7b8698; border-radius: 10px; background: #fff; color: inherit; min-width: 0; width: 100% }
  button { cursor: pointer } .main { background: #0f766e; color: #fff; border-color: #0f766e; grid-column: 1 / -1 }
  li button { width: 44px; min-height: 40px } #say { min-height: 1.5em; margin: 6px 0; font-size: 14px }
  :focus-visible { outline: 3px solid #f59e0b; outline-offset: 1px }
</style>
<main class="phone">
  <h1>Spent this month</h1><p class="sum" id="sum"></p>
  <div id="chart"></div>
  <ul id="list" aria-label="Expenses"></ul>
  <p id="say" role="status"></p>
  <form id="form">
    <input id="amount" inputmode="decimal" placeholder="Amount" aria-label="Amount" autocomplete="off">
    <select id="kind" aria-label="Category"><option>Food</option><option>Travel</option><option>Home</option><option>Fun</option></select>
    <input id="what" placeholder="What for?" aria-label="What for" maxlength="60" style="grid-column:1/-1">
    <button class="main">Add</button>
  </form>
</main>

<script>
  // ---- Logic: money in whole cents ----
  function toCents(text) {
    const m = /^([0-9]{1,7})(?:[.,]([0-9]{1,2}))?$/.exec(text.trim());
    return m ? Number(m[1]) * 100 + Number((m[2] || '').padEnd(2, '0')) : null;
  }
  const money = (cents) => (cents / 100).toFixed(2);
  function totals(items) {
    const sums = {};
    for (const x of items) sums[x.kind] = (sums[x.kind] || 0) + x.cents;
    return Object.entries(sums).sort((a, b) => b[1] - a[1]);
  }

  // ---- State. Saving may be forbidden on this practice page ----
  const store = {
    load() { try { return JSON.parse(localStorage.getItem('expenses')); } catch (e) { return null; } },
    save() { try { localStorage.setItem('expenses', JSON.stringify(items)); } catch (e) { /* works without */ } }
  };
  let items = store.load() || [{ id: 1, cents: 1250, kind: 'Food', what: 'Lunch' }, { id: 2, cents: 3400, kind: 'Travel', what: 'Train' }, { id: 3, cents: 820, kind: 'Food', what: 'Vegetables' }];
  let nextId = Math.max(0, ...items.map((x) => x.id)) + 1;

  // ---- Screen ----
  const $ = (id) => document.getElementById(id);
  function el(tag, props, ...children) { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; }
  function draw() {
    const sums = totals(items), max = Math.max(1, ...sums.map((s) => s[1]));
    $('sum').textContent = money(items.reduce((n, x) => n + x.cents, 0));
    $('chart').replaceChildren(...sums.map(([kind, cents]) => {
      const bar = el('i', {});
      bar.style.width = cents / max * 100 + '%';
      return el('div', { className: 'bar' }, el('span', { textContent: kind }), bar, el('b', { textContent: money(cents) }));
    }));
    $('list').replaceChildren(...[...items].reverse().map((x) => {
      const b = el('button', { type: 'button', textContent: '✕', onclick: () => remove(x) });
      b.setAttribute('aria-label', 'Delete ' + x.what);
      return el('li', {}, el('span', { textContent: x.what }), money(x.cents), b);
    }));
  }
  function remove(x) {
    const before = items;
    items = items.filter((y) => y.id !== x.id);
    store.save(); draw();
    const undo = el('button', { type: 'button', textContent: 'Undo', onclick: () => { items = before; store.save(); draw(); $('say').textContent = 'It is back.'; $('amount').focus(); } });
    undo.style.cssText = 'width:auto;min-height:36px;margin-left:8px';
    $('say').replaceChildren('Deleted.', undo);
    undo.focus();
  }

  // ---- Events ----
  $('form').onsubmit = (e) => {
    e.preventDefault();
    const cents = toCents($('amount').value);
    if (!cents) { $('say').textContent = 'Please enter an amount such as 12.50'; return $('amount').focus(); }
    items = [...items, { id: nextId++, cents, kind: $('kind').value, what: $('what').value.trim() || $('kind').value }];
    store.save(); draw();
    $('say').textContent = money(cents) + ' added';
    $('amount').value = $('what').value = '';
    $('amount').focus();
  };
  draw();

  const test = (name, ok) => console.log((ok ? 'ok      ' : 'BROKEN  ') + name);
  test('12,5 means 12.50', toCents('12,5') === 1250);
  test('letters are refused', toCents('12a') === null);
  test('categories are sorted', totals([{ kind: 'A', cents: 1 }, { kind: 'B', cents: 5 }])[0][0] === 'B');
</script>`]],
    task: 'Challenge 1: a budget for each month, with a warning at 80%. Challenge 2: a date for each expense, and a switch between months. Challenge 3: export as CSV. Master check: rebuild it in Flutter, Kotlin or Swift, and run it on a real phone for a week.',
    quiz: [['Why whole cents instead of 12.5?', ['It is shorter', 'Decimal numbers in computers are not exact', 'Banks demand it'], 1, '0.1 + 0.2 gives 0.30000000000000004.'],
      ['Which part can you carry over to Flutter or Kotlin most easily?', ['The CSS', 'The logic without the screen', 'The HTML'], 1, 'Pure functions are nearly the same in every language.'],
      ['Where should expense data be kept?', ['On the phone, unless the user wants something else', 'In a public list', 'In the app name'], 0, 'Money is private. Collect only what you need.']]
  });
})();
