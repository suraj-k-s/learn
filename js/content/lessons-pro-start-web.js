// Advanced and Master lessons for two older paths: Start here (4) and Web development (6).
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  // code: list of [lang, label, src]; outs: what each one prints (null when it is only shown)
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

  // ---------- Start here ----------
  add('start', 'start-debugging', 'Finding mistakes like a detective', 12, 'debugging error traceback bug bisect print reproduce', {
    summary: 'Every programmer makes mistakes all day. The good ones have a calm method for finding them.',
    intro: `<p>A mistake in a program is called a <b>bug</b>. Finding it is called <b>debugging</b>. Do not guess and change things at random. Follow five steps:</p>
<ol><li><b>Repeat it.</b> Find the smallest input that always shows the problem.</li>
<li><b>Read the message.</b> In Python, the last line says <i>what</i> went wrong, and the lines above say <i>where</i>.</li>
<li><b>Halve the search.</b> Print a value in the middle. Is it still right there? Then the bug is in the second half.</li>
<li><b>Fix one thing</b>, and run it again.</li>
<li><b>Keep a check</b>, so that the same bug cannot come back quietly.</li></ol>
<p>There are three kinds of mistakes: the program <b>does not start</b> (a typing mistake), it <b>stops in the middle</b> (an error), or it <b>runs but gives a wrong answer</b>. The last kind is the hardest, because nobody warns you.</p>`,
    ex: ['A lamp that does not work', '<p>You do not rebuild the house. You test: does another lamp work in this socket? Yes, so the socket is fine. Does this lamp work with a new bulb? Yes, so it was the bulb. Every test cuts the possible causes in half.</p>'],
    points: ['The error message is help, not a punishment. Read it slowly, from the bottom up.', 'Change only one thing at a time. Otherwise you do not know what helped.', 'Explain the code aloud, line by line, to a friend or a rubber duck. You often hear the mistake yourself.', 'If you are stuck for 30 minutes, take a break. It really works.'],
    code: [['python', 'Three bugs, and how to find them', `
import traceback

# 1. A wrong answer, without any message
def average(marks):
    total = 0
    for mark in marks:
        total = mark              # the bug: it should be total += mark
    return total / len(marks)

print("average([80, 90, 100]) =", average([80, 90, 100]), "but we expect 90")
print("Look inside:")
total = 0
for mark in [80, 90, 100]:
    total = mark
    print("  after", mark, "the total is", total)      # 80, 90, 100: it never adds up!

# 2. A program that stops: read the last line first
def price_after_discount(text):
    return int(text) * 0.9
try:
    price_after_discount("12 euro")
except ValueError:
    print("\\nThe message:", traceback.format_exc().strip().splitlines()[-1])

# 3. Halve the search: 1,000 versions, and one of them broke the program
def works(version):
    return version < 618          # we pretend not to know this
low, high, tests = 1, 1000, 0
while low < high:
    middle = (low + high) // 2
    tests += 1
    if works(middle):
        low = middle + 1
    else:
        high = middle
print("\\nThe first broken version is", low, "- found with", tests, "tests")`]],
    outs: ["average([80, 90, 100]) = 33.333333333333336 but we expect 90\nLook inside:\n  after 80 the total is 80\n  after 90 the total is 90\n  after 100 the total is 100\n\nThe message: ValueError: invalid literal for int() with base 10: '12 euro'\n\nThe first broken version is 618 - found with 10 tests"],
    task: 'Repair average() and add a check for an empty list. What should it return then? Write three print lines that would show you at once if someone breaks the function again.',
    quiz: [['Which line of a Python error should you read first?', ['The first', 'The last', 'None'], 1, 'The last line says what went wrong. The lines above it say where.'],
      ['A program runs, but the total is wrong. What helps?', ['Printing values in the middle', 'Restarting the computer', 'Changing five lines at once'], 0, 'You see the exact moment when a value goes wrong.'],
      ['How many tests do you need to find one bad version among 1,000 by halving?', ['About 10', 'About 500', '1,000'], 0, 'Each test removes half: 1000, 500, 250 ... 1.']]
  });

  add('start', 'start-getting-unstuck', 'Getting unstuck: documentation, questions and AI helpers', 12, 'documentation help question stack overflow ai assistant chatgpt claude verify', {
    summary: 'Nobody knows everything by heart. Learn to look things up, to ask well, and to check what an AI tells you.',
    intro: `<p>Professionals look things up many times a day. The skill is to do it <b>well</b>.</p>
<ul><li><b>Documentation</b>: the official description. Read the first example, try it, and then change it.</li>
<li><b>Searching</b>: use the exact error message, plus the name of the language. Leave out your own file names.</li>
<li><b>Asking people</b>: say what you want to do, what you tried, what happened, and what you expected. Add the shortest code that shows the problem.</li>
<li><b>AI helpers</b>: they explain patiently and at any hour. But they can be <b>wrong and sound sure</b>. Treat an answer like a tip from a stranger: useful, but check it.</li></ul>
<p>To learn, first try for ten minutes yourself. Then ask the AI for a <b>hint</b>, not for the solution. Otherwise only the AI gets better at it.</p>`,
    ex: ['Asking for directions', '<p>"I am lost" helps nobody. "I am at the post office, I want to go to the station, and the map shows a street that is closed" gets a good answer in ten seconds. A good question already contains half of the answer.</p>'],
    points: ['Never paste passwords, keys or other people\'s data into a question or an AI tool.', 'Do not use code that you cannot explain. Ask until you can.', 'Test an answer with easy cases, and then with strange ones: zero, empty, very large, negative.', 'Look at the date. An answer from ten years ago may be outdated.', 'Stack Overflow explains how to make ' + A('https://stackoverflow.com/help/minimal-reproducible-example', 'a small example that others can run') + '.'],
    code: [['python', 'Check an answer before you trust it', `
# You asked: "How do I find out if a year is a leap year?"
def answer_from_a_helper(year):
    return year % 4 == 0                      # sounds right, looks right ...

# The official rule: every 4 years, but not every 100, but again every 400
def by_the_rule(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

def check(function, cases):
    wrong = [(value, expected) for value, expected in cases if function(value) != expected]
    return "all fine" if not wrong else f"WRONG for {[v for v, _ in wrong]}"

easy = [(2023, False), (2024, True)]
strange = [(1900, False), (2000, True), (2100, False)]
print("Easy cases:   ", check(answer_from_a_helper, easy))
print("Strange cases:", check(answer_from_a_helper, strange))
print("By the rule:  ", check(by_the_rule, easy + strange))

def rate_question(text):
    text = text.lower()
    parts = {"the goal": "i want", "what you tried": "i tried", "what happened": "but", "what you expected": "expected"}
    missing = [name for name, words in parts.items() if words not in text]
    return "good question" if not missing else "please add: " + ", ".join(missing)

print("\\n'My code is broken, help!' ->", rate_question("My code is broken, help!"))
print("Second try ->", rate_question("I want to add two prices. I tried '5' + '7', but I got 57. I expected 12."))`]],
    outs: ["Easy cases:    all fine\nStrange cases: WRONG for [1900, 2100]\nBy the rule:   all fine\n\n'My code is broken, help!' -> please add: the goal, what you tried, what happened, what you expected\nSecond try -> good question"],
    task: 'A helper says: "To find the largest number in a list, start with largest = 0 and compare." Write that function and find a list for which it is wrong. (Tip: temperatures in winter.)',
    quiz: [['An AI gives you code that looks perfect. What next?', ['Use it at once', 'Read it, and test it with easy and strange cases', 'Delete it'], 1, 'It can be wrong and still sound certain.'],
      ['What belongs in a good question?', ['Only "it does not work"', 'Goal, attempt, result and expectation', 'Your password'], 1, 'Then others can help without asking back.'],
      ['You want to learn, not only to finish. What do you ask the AI for?', ['The complete solution', 'A hint', 'Nothing, ever'], 1, 'The effort of finding it yourself is what makes you better.']]
  });

  add('start', 'start-choose-path', 'Choose your path, and keep going', 12, 'career plan learning spaced repetition portfolio habit motivation jobs', {
    summary: 'Pick one direction, plan small steps, and use what science knows about remembering.',
    intro: `<p>There are 18 paths here. You do not need them all. Nobody knows them all. Good people know <b>one thing deeply</b> and <b>many things a little</b>.</p>
<p>Which direction? Ask yourself what you enjoy:</p>
<ul><li>You like to <b>see</b> results: <a href="#track-web">Web</a>, <a href="#track-mobile">Mobile</a>, <a href="#track-design">Design</a>, <a href="#track-games">Games</a>.</li>
<li>You like <b>numbers and questions</b>: <a href="#track-data">Data</a>, <a href="#track-ai">AI</a>, <a href="#track-databases">Databases</a>.</li>
<li>You like to know <b>how things work inside</b>: <a href="#track-systems">Systems</a>, <a href="#track-linux">Linux</a>, <a href="#track-net">Networking</a>, <a href="#track-iot">IoT</a>.</li>
<li>You like to <b>protect and keep things running</b>: <a href="#track-security">Security</a>, <a href="#track-cloud">Cloud</a>, <a href="#track-devops">DevOps</a>, <a href="#track-testing">Testing</a>.</li></ul>
<p>Two facts about learning: <b>remembering without looking</b> works better than reading again. And <b>short repeats with growing pauses</b> beat one long night.</p>`,
    ex: ['Learning to swim', '<p>Nobody learns it from ten videos. You go into the water, swallow some, and come back two days later. Thirty minutes three times a week make a swimmer. One session of eight hours only makes you tired.</p>'],
    points: ['Three projects that you built yourself say more than twenty certificates.', 'Choose one path and stay with it for three months before you judge it.', 'Compare yourself with yourself from last month, not with others on the internet.', 'Publish early. Small and finished is better than huge and never seen.', 'Being confused is normal. It means that you are learning something new.'],
    code: [['python', 'A learning plan with growing pauses', `
from datetime import date, timedelta

START = date(2027, 1, 4)
PAUSES = [1, 3, 7, 16, 35]                     # days until you repeat it

def plan(lessons, every=2):
    """A new lesson every second day, and each one comes back with growing pauses."""
    days = {}
    for number, lesson in enumerate(lessons):
        day = START + timedelta(days=number * every)
        days.setdefault(day, []).append("NEW " + lesson)
        for pause in PAUSES:
            day += timedelta(days=pause)
            days.setdefault(day, []).append("repeat " + lesson)
    return dict(sorted(days.items()))

calendar = plan(["variables", "loops", "functions", "lists"])
for day in list(calendar)[:9]:
    print(day.strftime("%a %d %b"), "|", ", ".join(calendar[day]))
print("...")
busiest = max(calendar.values(), key=len)
print("The busiest day has", len(busiest), "small tasks")

# A simple model: how much is left without and with repeats?
def remembered(days, repeats):
    strength, last = 2.0, 0
    for day in repeats:
        strength, last = strength * 2.2, day   # each repeat makes the memory last longer
    return 2 ** (-(days - last) / strength)
print(f"\\nAfter 30 days, never repeated: {remembered(30, []):.0%}")
print(f"After 30 days, 4 repeats:      {remembered(30, [1, 4, 11, 27]):.0%}")
print("(A model to show the idea. Real memory differs from person to person.)")`]],
    outs: ["Mon 04 Jan | NEW variables\nTue 05 Jan | repeat variables\nWed 06 Jan | NEW loops\nThu 07 Jan | repeat loops\nFri 08 Jan | repeat variables, NEW functions\nSat 09 Jan | repeat functions\nSun 10 Jan | repeat loops, NEW lists\nMon 11 Jan | repeat lists\nTue 12 Jan | repeat functions\n...\nThe busiest day has 2 small tasks\n\nAfter 30 days, never repeated: 0%\nAfter 30 days, 4 repeats:      96%\n(A model to show the idea. Real memory differs from person to person.)"],
    task: 'Put in the first six lessons of the path that you choose. Change the plan so that Sundays stay free: move everything from a Sunday to Monday.',
    quiz: [['What helps you remember best?', ['Reading the page five times', 'Trying to recall it without looking, with pauses', 'Underlining everything'], 1, 'The effort of remembering makes it stick.'],
      ['How many paths should you begin with?', ['One', 'All 18', 'None'], 0, 'Depth in one area first. Others are easier afterwards.'],
      ['What impresses in an application?', ['Projects that you can show and explain', 'A long list of languages', 'A dark background'], 0, 'They prove what you can do.']]
  });

  add('start', 'start-project-habits', 'Master project: your first real program', 25, 'project capstone habit tracker json file functions beginner', {
    summary: 'Plan, build, test and improve a complete habit tracker. Everything from this path in one program.',
    intro: `<p>Now you put the building blocks together. A real program needs more than code. Go through the steps in this order:</p>
<ol><li><b>Say what it does</b> in one sentence: "It counts how many days in a row I did something."</li>
<li><b>Break it down</b>: add a habit, tick off a day, count the streak, show an overview, save.</li>
<li><b>Choose the data</b>: a dictionary, habit → list of days.</li>
<li><b>Write small functions</b>, one for each task, and test each one at once.</li>
<li><b>Think about strange cases</b>: the same day twice, an unknown name, no days yet.</li></ol>
<p>The program saves as <b>JSON</b>, a text format that nearly every language can read. On your own computer you write that text into a file. On this page it stays in memory.</p>`,
    ex: ['Cooking for guests', '<p>You do not start with the oven. First comes the menu, then the shopping list, then the preparation, and then the cooking. Before you serve, you taste. A program is made in the same way.</p>'],
    points: ['First make it work, then make it right, and only then make it pretty.', 'Test the smallest piece before you build the next one.', 'Give everything a clear name. In three months, you are a stranger to your own code.', 'Save a copy of every version that works. Later, <a href="#lesson-git-basics">Git</a> does this for you.'],
    code: [['python', 'A habit tracker', `
import json
from datetime import date, timedelta

habits = {}                                       # name -> list of days as text

def add_habit(name):
    if name in habits:
        return f"'{name}' already exists"
    habits[name] = []
    return f"'{name}' added"

def tick(name, day):
    if name not in habits:
        return f"I do not know '{name}'"
    if str(day) in habits[name]:
        return "already ticked today"
    habits[name].append(str(day))
    return "well done!"

def streak(name, today):
    """Days in a row up to today. Yesterday still counts, because today is not over yet."""
    days = set(habits[name])
    day = today if str(today) in days else today - timedelta(days=1)
    count = 0
    while str(day) in days:
        count += 1
        day -= timedelta(days=1)
    return count

def overview(today, width=14):
    print(f"{'':<10}" + "last 14 days".ljust(width + 2) + "streak")
    for name, days in habits.items():
        line = "".join("#" if str(today - timedelta(days=i)) in days else "." for i in range(width - 1, -1, -1))
        print(f"{name:<10}{line}  {streak(name, today)}")

today = date(2027, 3, 14)
print(add_habit("code"), "|", add_habit("walk"), "|", add_habit("code"))
for back in range(9, -1, -1):
    tick("code", today - timedelta(days=back))
for back in (12, 11, 9, 6, 5, 2, 1):
    tick("walk", today - timedelta(days=back))
print("Tick again:", tick("code", today), "| Unknown:", tick("swim", today), "\\n")
overview(today)

# Save and load
text = json.dumps(habits)
habits = json.loads(text)
print("\\nSaved and loaded:", len(text), "letters, streak still", streak("code", today))

# Small tests that shout only when something is wrong
habits = {"test": []}
assert streak("test", today) == 0
tick("test", today - timedelta(days=2))
assert streak("test", today) == 0, "a gap ends the streak"
tick("test", today - timedelta(days=1))
assert streak("test", today) == 2
print("All tests passed")`]],
    outs: ["'code' added | 'walk' added | 'code' already exists\nTick again: already ticked today | Unknown: I do not know 'swim' \n\n          last 14 days    streak\ncode      ....##########  10\nwalk      .##.#..##..##.  2\n\nSaved and loaded: 258 letters, streak still 10\nAll tests passed"],
    task: 'Challenge 1: add the longest streak ever. Challenge 2: allow one free day per week without ending the streak. Challenge 3: install Python on your computer and save the text in a file. Master check: explain every line to someone who does not program.',
    quiz: [['What comes first?', ['The colours', 'One sentence that says what the program does', 'The file on the disk'], 1, 'If you cannot say it, you cannot build it.'],
      ['Why does yesterday still count for the streak?', ['A mistake', 'Today is not over yet', 'Because of the time zone'], 1, 'Otherwise every streak would show zero each morning.'],
      ['What is JSON good for?', ['Saving data as text that many languages can read', 'Drawing pictures', 'Making programs faster'], 0, 'So the data survives after the program ends.']]
  });

  // ---------- Web ----------
  add('javascript', 'web-async', 'Waiting without freezing: promises and fetch', 16, 'async await promise fetch race condition timeout retry abort debounce', {
    summary: 'Load data while the page stays alive, and handle slow, failed and overtaking answers.',
    intro: `<p>JavaScript in the browser does <b>one thing at a time</b>. If it waited for the network, the whole page would freeze. So it says: "Tell me when it is ready", and carries on.</p>
<ul><li>A <b>promise</b> is a receipt for a value that comes later. It ends <i>fulfilled</i> or <i>rejected</i>.</li>
<li><code>await</code> pauses only <b>this function</b>, not the page. It works inside <code>async</code> functions.</li>
<li><code>Promise.all</code> waits for several jobs that run <b>side by side</b>.</li></ul>
<p>Real networks are rude: they are slow, fail, or deliver the answers in the <b>wrong order</b>. If you type "ca" and then "cat", the answer for "ca" may arrive last and replace the right one. This is a <b>race condition</b>.</p>`,
    ex: ['A pager in a restaurant', '<p>You order, get a pager, and sit down to talk. Nobody stands frozen at the counter. When it buzzes, you fetch the food. The pager is the promise. And if you change your order, you give back the old pager, so that the wrong dish does not land on your table.</p>'],
    points: ['fetch() does not reject on a 404 or 500. Check response.ok yourself.', 'Jobs that do not depend on each other belong in Promise.all, not one after the other.', 'Always show three states: loading, error with a "Try again" button, and the result. Do not forget "nothing found".', 'Retry only things that are safe to repeat, and wait a bit longer each time.', 'Cancel old requests with an AbortController.'],
    code: [['js', 'Side by side, retry, timeout and the race', `
// A pretended server, so that this lesson works without a network
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
async function server(what, ms) {
  await wait(ms);
  return what;
}

async function sideBySide() {
  let start = Date.now();
  await server('user', 100);
  await server('orders', 100);
  const slow = Date.now() - start;
  start = Date.now();
  await Promise.all([server('user', 100), server('orders', 100)]);
  const fast = Date.now() - start;
  console.log('One after the other takes about twice as long:', slow > fast * 1.5);
}

// Try again with growing pauses
async function retry(job, times) {
  for (let n = 1; ; n++) {
    try { return await job(n); } catch (error) {
      console.log('  try', n, 'failed:', error.message);
      if (n === times) throw error;
      await wait(20 * 2 ** n);
    }
  }
}

function timeout(promise, ms) {
  const alarm = wait(ms).then(() => { throw new Error('took too long'); });
  return Promise.race([promise, alarm]);
}

// The race: the answer to the older question arrives last
let shown = '', newest = 0;
async function search(text, ms, careful) {
  const mine = ++newest;
  const answer = await server('results for ' + text, ms);
  if (careful && mine !== newest) return;      // someone has typed since then
  shown = answer;
}

async function main() {
  console.log('Asking the server ...');
  await sideBySide();

  console.log('Retry:');
  const data = await retry(async (n) => { if (n < 3) throw new Error('server busy'); return 'data'; }, 4);
  console.log('  got', data);

  await timeout(server('late', 200), 50).catch((e) => console.log('Timeout:', e.message));

  for (const careful of [false, true]) {
    await Promise.all([search('ca', 80, careful), search('cat', 20, careful)]);
    console.log(careful ? 'Careful:' : 'Careless:', shown);
  }
}
main();`], ['js', 'The same with a real server', `
let controller;

async function search(text) {
  if (controller) controller.abort();          // cancel the older request
  controller = new AbortController();
  try {
    const res = await fetch('/api/search?q=' + encodeURIComponent(text), { signal: controller.signal });
    if (!res.ok) throw new Error('Server answered ' + res.status);
    show(await res.json());
  } catch (error) {
    if (error.name !== 'AbortError') showError('Please try again.');
  }
}`]],
    outs: ["Asking the server ...\nOne after the other takes about twice as long: true\nRetry:\n  try 1 failed: server busy\n  try 2 failed: server busy\n  got data\nTimeout: took too long\nCareless: results for ca\nCareful: results for cat", null],
    task: 'Load four things with 100 ms each, but never more than two at the same time. How long does it take? (Tip: start with two groups. Then try a real queue.)',
    quiz: [['What does await stop?', ['The whole page', 'Only the function it is in', 'The server'], 1, 'Clicks and animations continue.'],
      ['The server answers with status 500. What does fetch() do?', ['It throws an error', 'It fulfils, and you must check res.ok', 'It tries again'], 1, 'It rejects only if there was no answer at all.'],
      ['Old search results replace the new ones. What is it?', ['A race condition', 'A memory leak', 'A virus'], 0, 'Ignore or cancel all requests except the newest one.']]
  });

  add('web', 'web-state', 'State: the single source of truth', 16, 'state management store reducer react redux immutable undo architecture component', {
    summary: 'Why large pages get confused, and how one place for the data keeps everything in step.',
    intro: `<p>A shop shows the number of items at the top, in the cart and at the checkout. If each place keeps its <b>own</b> number, they will disagree sooner or later.</p>
<p>The cure is an idea behind React, Vue, Svelte and many others:</p>
<ol><li>All data is in <b>one</b> place: the <b>state</b>.</li><li>The page is <b>calculated</b> from it: <code>view = f(state)</code>.</li><li>A click does not change the page. It sends an <b>action</b>, which makes a <b>new state</b>. Then the page is drawn again.</li></ol>
<p>Because each action makes a new state and does not touch the old one, <b>undo</b> is nearly free: keep the old ones.</p>
<p>Not all state is the same: what you typed (local), what the server knows (a <i>copy</i> that can be outdated), and what is in the address bar (so that a link can be shared).</p>`,
    ex: ['A whiteboard in the kitchen', '<p>If everyone in the family writes the appointments in their own notebook, someone will wait in vain. With one whiteboard, all look at the same place. If something changes, it changes there, and only there.</p>'],
    points: ['Do not store what you can calculate. The sum follows from the items.', 'Keep state as close as possible to where it is needed. Not everything belongs in the global store.', 'A pure function for changes is easy to test, without a browser.', 'Put the page number, filters and search into the address. Then "back" and sharing work.', 'Never insert text from users as HTML. Use textContent, or a framework that escapes it.'],
    code: [['html', 'A small store with undo', `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 14px; color: #1c2430; background: #fff }
  button { font: inherit; min-height: 40px; padding: 4px 12px; border: 1px solid #8a94a6; border-radius: 8px; background: #fff; cursor: pointer }
  button:disabled { opacity: .45; cursor: default }
  li { display: flex; gap: 8px; align-items: center; margin: 6px 0 } ul { padding: 0 } li span { flex: 1 }
  header { display: flex; justify-content: space-between; align-items: center }
</style>
<header><b id="badge"></b><button id="undo">Undo</button></header>
<p id="shop"></p>
<ul id="cart"></ul>
<p id="total" role="status"></p>

<script>
  const PRICES = { Tea: 4, Cup: 9, Honey: 6 };

  // 1. The only function that makes a new state. It never changes the old one.
  function reduce(cart, action) {
    const now = cart[action.item] || 0;
    if (action.type === 'add') return { ...cart, [action.item]: now + 1 };
    if (action.type === 'remove') {
      const next = { ...cart, [action.item]: now - 1 };
      if (next[action.item] <= 0) delete next[action.item];
      return next;
    }
    return cart;
  }

  // 2. The store: the state, its history, and who wants to know about changes
  const store = {
    past: [], state: {},
    send(action) { this.past.push(this.state); this.state = reduce(this.state, action); draw(); },
    undo() { if (this.past.length) this.state = this.past.pop(); draw(); }
  };

  // 3. The page is calculated from the state. Nothing else changes it.
  const $ = (id) => document.getElementById(id);
  function button(text, label, action) {
    const b = document.createElement('button');
    b.textContent = text; b.setAttribute('aria-label', label); b.onclick = () => store.send(action);
    return b;
  }
  function draw() {
    const entries = Object.entries(store.state);
    const count = entries.reduce((sum, [, n]) => sum + n, 0);                 // calculated, not stored
    const total = entries.reduce((sum, [item, n]) => sum + n * PRICES[item], 0);
    $('badge').textContent = 'Cart (' + count + ')';
    $('total').textContent = count ? 'Total: ' + total : 'Your cart is empty.';
    $('undo').disabled = !store.past.length;
    $('cart').replaceChildren(...entries.map(([item, n]) => {
      const li = document.createElement('li'), text = document.createElement('span');
      text.textContent = n + ' x ' + item;
      li.append(text, button('-', 'One ' + item + ' less', { type: 'remove', item }), button('+', 'One more ' + item, { type: 'add', item }));
      return li;
    }));
  }
  for (const item in PRICES) $('shop').append(button(item + ' ' + PRICES[item], 'Add ' + item, { type: 'add', item }), ' ');
  $('undo').onclick = () => store.undo();
  draw();

  // The logic can be tested without the page
  console.log('Test:', JSON.stringify(reduce({ Tea: 1 }, { type: 'remove', item: 'Tea' })) === '{}' ? 'ok' : 'BROKEN');
</script>`]],
    task: 'Add a "Clear cart" action and a "Redo" button. Then add a voucher that takes off 10%. Which values do you store, and which do you calculate?',
    quiz: [['The cart shows 3 items, the badge shows 2. What is the usual cause?', ['Two places keep their own number', 'A slow server', 'The wrong font'], 0, 'With one source for both, they cannot disagree.'],
      ['Should you store the total?', ['Yes, always', 'No, calculate it from the items', 'Only on phones'], 1, 'A stored total can become wrong. A calculated one cannot.'],
      ['Why is undo so easy here?', ['The browser does it', 'Old states are kept and never changed', 'It is not really undone'], 1, 'You simply go back to an older state.']]
  });

  add('web', 'web-performance', 'Fast pages: what users feel', 15, 'performance core web vitals lcp inp cls long task lazy loading image cache bundle', {
    summary: 'Three numbers describe how fast a page feels. See a frozen page, and repair it.',
    intro: `<p>Slow pages lose visitors. Google describes the feeling with three <b>Core Web Vitals</b>:</p>
<ul><li><b>LCP</b>: when is the largest thing visible? Good: 2.5 seconds or less.</li>
<li><b>INP</b>: how quickly does the page react to a click or a key? Good: 200 milliseconds or less.</li>
<li><b>CLS</b>: does the content jump around? Good: 0.1 or less.</li></ul>
<p>The usual causes, and the cures:</p>
<ul><li>Pictures that are too large → the right size, modern formats such as WebP or AVIF, and <code>loading="lazy"</code> for those further down (never for the main picture at the top).</li>
<li>Too much JavaScript → send less, and load parts only when they are needed.</li>
<li>Long calculations → split them, or move them into a <b>Web Worker</b>.</li>
<li>Jumping → give pictures <code>width</code> and <code>height</code>.</li></ul>
<p>More: ${A('https://web.dev/articles/vitals', 'web.dev on Web Vitals')}.</p>`,
    ex: ['A cashier who counts coins', '<p>If she counts the whole day\'s money without looking up, the queue stands still, and nobody even gets a "hello". If she counts a handful between two customers, it takes a little longer, but everyone is served. That is how you split a long task.</p>'],
    points: ['Measure first. Lighthouse is built into Chrome (developer tools).', 'Test on a cheap phone and a slow network, not on your fast laptop.', 'A browser draws up to 60 or more pictures a second. A task over 50 ms counts as "long".', 'Files with a version in their name can be cached for a year.', 'The fastest code is the code that you do not send.'],
    code: [['html', 'Freeze the page, and then do it right', `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 14px; color: #1c2430; background: #fff }
  button { font: inherit; min-height: 44px; padding: 4px 14px; margin: 0 6px 8px 0; border: 1px solid #8a94a6; border-radius: 8px; background: #fff; cursor: pointer }
  #ball { width: 26px; height: 26px; border-radius: 50%; background: #c2410c }
  output { display: block; min-height: 3em }
</style>
<div id="ball"></div>
<p>The ball moves with JavaScript. Watch it while you press:</p>
<button id="bad">All at once</button><button id="good">In small pieces</button>
<output id="result">Longest pause between two pictures: -</output>

<script>
  const ball = document.getElementById('ball'), result = document.getElementById('result');
  let last = 0, longest = 0;
  function frame(time) {
    if (last) longest = Math.max(longest, time - last);
    last = time;
    ball.style.transform = 'translateX(' + (120 + 120 * Math.sin(time / 400)) + 'px)';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  const PIECES = 200;
  function piece() {                                   // about 5 ms of work
    const end = performance.now() + 5;
    let x = 0;
    while (performance.now() < end) x += Math.sqrt(x + 1);
    return x;
  }
  const breathe = () => new Promise((done) => setTimeout(done));

  async function run(polite) {
    longest = 0;
    const start = performance.now();
    let sinceBreak = start;
    for (let i = 0; i < PIECES; i++) {
      piece();
      if (polite && performance.now() - sinceBreak > 12) {
        await breathe();                               // let the browser draw and listen
        sinceBreak = performance.now();
      }
    }
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    result.textContent = (polite ? 'In pieces: ' : 'All at once: ') + 'finished after ' + Math.round(performance.now() - start) +
      ' ms, longest pause between two pictures ' + Math.round(longest) + ' ms' + (longest > 200 ? '. The page was frozen!' : '. The page stayed alive.');
  }
  document.getElementById('bad').onclick = () => run(false);
  document.getElementById('good').onclick = () => run(true);
</script>`]],
    task: 'Add a text field, and type in it while the work runs. What is the difference? Then show the progress in percent during "In small pieces".',
    quiz: [['What does INP measure?', ['The size of the pictures', 'How quickly the page reacts to input', 'The number of visitors'], 1, 'Good is 200 ms or less.'],
      ['The text jumps down when a picture loads. What helps?', ['A smaller font', 'width and height on the picture', 'More JavaScript'], 1, 'The browser then keeps the space free from the beginning.'],
      ['Which picture should NOT load lazily?', ['The large one at the top', 'One at the bottom', 'One in the footer'], 0, 'It is usually the LCP element, so it should come as early as possible.']]
  });

  add('web', 'web-sessions', 'Login done right: sessions, cookies and rights', 17, 'authentication authorization session cookie httponly samesite csrf jwt logout idor', {
    summary: 'How a server recognises you after login, and the four mistakes that let strangers in.',
    intro: `<p>HTTP has no memory. After you log in, the server must recognise your <b>next</b> request. The proven way:</p>
<ol><li>You send the password once. The server compares it with a <b>slow, salted hash</b> (see <a href="#lesson-sec-passwords-mfa">Passwords</a>).</li>
<li>It creates a long random number, the <b>session id</b>, and stores: id → user.</li>
<li>The browser gets it as a <b>cookie</b> and sends it along each time.</li></ol>
<p>Important labels on the cookie: <code>HttpOnly</code> (JavaScript cannot read it), <code>Secure</code> (only over HTTPS) and <code>SameSite=Lax</code> (not sent with hidden requests from other sites).</p>
<p><b>Authentication</b> asks "Who are you?" <b>Authorisation</b> asks "May you do this?" You need both, for <b>each</b> request. The most common mistake is to change <code>/orders/17</code> to <code>/orders/18</code> and see a stranger's order.</p>`,
    ex: ['The wardrobe at the theatre', '<p>You hand in your coat and get a number. The number says nothing about you, but the wardrobe knows which coat belongs to it. If you lose the number, someone else can take the coat. After the show, the number is worthless.</p>'],
    points: ['For real products, use the tested login of your framework, or a login provider. Do not build it yourself.', 'Create a new session id at login. Delete it on the server at logout.', 'Give the same message for a wrong name and a wrong password.', 'A signed token (JWT) is hard to take back before it expires. For normal websites, sessions are simpler.', 'Offer passkeys or a second factor. More in the ' + A('https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html', 'OWASP guide to sessions') + '.'],
    code: [['python', 'A login server as a model', `
import hashlib, hmac, secrets

def slow_hash(password, salt, rounds=20_000):      # a teaching model. Real servers use Argon2, scrypt or bcrypt
    value = salt + password.encode()
    for _ in range(rounds):
        value = hashlib.sha256(value).digest()
    return value

class Server:
    LIFE = 30 * 60                                 # a session ends after 30 minutes without a request
    def __init__(self):
        self.now, self.users, self.sessions, self.failed = 0, {}, {}, {}
        self.orders = {17: ("anu", "Tea"), 18: ("ben", "Guitar")}
    def register(self, name, password):
        salt = secrets.token_bytes(16)
        self.users[name] = (salt, slow_hash(password, salt))
    def login(self, name, password):
        if self.failed.get(name, 0) >= 5:
            return 429, "too many attempts, please wait"
        salt, stored = self.users.get(name, (b"x" * 16, b""))     # the same work for unknown names
        if not hmac.compare_digest(slow_hash(password, salt), stored):
            self.failed[name] = self.failed.get(name, 0) + 1
            return 401, "name or password is wrong"
        self.failed.pop(name, None)
        cookie = secrets.token_urlsafe(32)
        self.sessions[cookie] = {"user": name, "seen": self.now, "form": secrets.token_urlsafe(16)}
        return 200, cookie
    def who(self, cookie):
        session = self.sessions.get(cookie)
        if not session or self.now - session["seen"] > self.LIFE:
            self.sessions.pop(cookie, None)
            return None
        session["seen"] = self.now
        return session
    def order(self, cookie, number):
        session = self.who(cookie)
        if not session:
            return 401, "please log in"
        owner, item = self.orders.get(number, (None, None))
        if owner != session["user"]:
            return 404, "not found"                               # do not reveal that it exists
        return 200, item
    def delete_account(self, cookie, form_code=""):
        session = self.who(cookie)
        if not session:
            return 401, "please log in"
        if not hmac.compare_digest(session["form"], form_code):   # another site does not know this code
            return 403, "this request did not come from our page"
        return 200, "deleted"
    def logout(self, cookie):
        self.sessions.pop(cookie, None)

server = Server()
server.register("anu", "correct horse battery")
print("Wrong password:   ", server.login("anu", "123456"))
print("Unknown name:     ", server.login("zed", "123456"))
status, cookie = server.login("anu", "correct horse battery")
print("Login:            ", status, "- the cookie has", len(cookie), "random characters")
print("Own order:        ", server.order(cookie, 17))
print("Order of Ben:     ", server.order(cookie, 18))
print("Guessed cookie:   ", server.order("anu", 17))
print("Hidden request:   ", server.delete_account(cookie))
server.now += 31 * 60
print("31 minutes later: ", server.order(cookie, 17))
status, cookie = server.login("anu", "correct horse battery")
server.logout(cookie)
print("After logout:     ", server.order(cookie, 17))
for _ in range(6):
    answer = server.login("anu", "guess")
print("Sixth attempt:    ", answer)`]],
    outs: ["Wrong password:    (401, 'name or password is wrong')\nUnknown name:      (401, 'name or password is wrong')\nLogin:             200 - the cookie has 43 random characters\nOwn order:         (200, 'Tea')\nOrder of Ben:      (404, 'not found')\nGuessed cookie:    (401, 'please log in')\nHidden request:    (403, 'this request did not come from our page')\n31 minutes later:  (401, 'please log in')\nAfter logout:      (401, 'please log in')\nSixth attempt:     (429, 'too many attempts, please wait')"],
    task: 'Add an administrator who may see all orders. Then add "log out on all devices". There is also a weak point: a stranger can lock Anu out with five wrong attempts. How would you solve that?',
    quiz: [['What does HttpOnly do?', ['It makes the cookie smaller', 'JavaScript cannot read the cookie', 'It encrypts the page'], 1, 'Injected scripts then cannot steal the session.'],
      ['Someone changes the number in the address and sees a stranger\'s order. What is missing?', ['Encryption', 'A check of the rights for each request', 'A longer password'], 1, 'Being logged in is not enough. The order must belong to you.'],
      ['Why the same message for a wrong name and a wrong password?', ['It is shorter', 'Attackers cannot find out which names exist', 'It is the law'], 1, 'Otherwise they could collect valid names first.']]
  });

  add('web', 'web-rendering', 'Where is the page made? SSR, static and hydration', 16, 'ssr ssg csr hydration nextjs cache cdn rendering seo stale while revalidate', {
    summary: 'On the server, in the browser, or in advance? Choose per page, and use caches without showing old data.',
    intro: `<p>The HTML of a page can be made in three places:</p>
<ul><li><b>In advance (static, SSG)</b>: once, when you publish. Extremely fast and cheap. For blogs, help pages, and this website.</li>
<li><b>On the server for each request (SSR)</b>: always fresh and personal. For shops and news.</li>
<li><b>In the browser (CSR)</b>: the server sends an almost empty page and JavaScript. For tools behind a login.</li></ul>
<p>Frameworks such as Next.js, Nuxt, SvelteKit and Astro mix them. With SSR the page is visible early, but buttons work only after the JavaScript has been loaded and connected. This is called <b>hydration</b>.</p>
<p>A <b>cache</b> keeps finished pages. The clever compromise is <b>stale-while-revalidate</b>: show the old copy at once, and fetch a new one in the background.</p>`,
    ex: ['Three kinds of lunch', '<p>A sandwich from the fridge is ready at once, but the same for everyone (static). The cook makes a dish just for you, and you wait a bit (server). A box with ingredients comes home quickly, but you must cook it yourself (browser).</p>'],
    points: ['Begin with static. Use more only where a page needs it.', 'Search engines and link previews like finished HTML.', 'Never put personal pages into a shared cache. Otherwise strangers see each other\'s data.', 'Server and browser must produce the same HTML at first. A clock or a random number breaks hydration.', 'Two hard things in computing, says an old joke: names, and knowing when a cache is outdated.'],
    code: [['js', 'Compare the three ways, and build a cache', `
// Milliseconds. A simple model, not a measurement
const NET = { trip: 80, perKB: 0.8 }, JS_WORK = 1.5;           // JS_WORK: ms per KB to run it on the phone
function timeline(kind) {
  const html = { static: 20, server: 20, browser: 2 }[kind];   // KB of HTML
  const js = { static: 15, server: 150, browser: 220 }[kind];  // KB of JavaScript
  const making = { static: 0, server: 120, browser: 0 }[kind]; // the server makes the page
  const htmlHere = NET.trip + making + html * NET.perKB;
  const jsReady = htmlHere + NET.trip + js * NET.perKB + js * JS_WORK;
  const visible = kind === 'browser' ? jsReady + NET.trip + 60 : htmlHere;   // it still has to ask for the data
  return { visible: Math.round(visible), usable: Math.round(Math.max(jsReady, visible)) };
}
for (const kind of ['static', 'server', 'browser']) {
  const t = timeline(kind);
  console.log(kind.padEnd(8), 'visible', String(t.visible).padStart(4), 'ms   buttons work', String(t.usable).padStart(4), 'ms');
}

// One function makes the HTML, on the server and in the browser
const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const page = (data) => '<h1>' + escape(data.name) + '</h1><button>Likes: ' + data.likes + '</button>';
const fromServer = page({ name: 'Tea <3', likes: 4 });
console.log('\\nHTML:', fromServer);
console.log('Hydration fits:', page({ name: 'Tea <3', likes: 4 }) === fromServer);

// Cache with stale-while-revalidate: fresh for 60 s, and usable for 600 s more
function makeCache(load, fresh, stale) {
  const box = {};
  return function (key, now) {
    const c = box[key], age = c ? now - c.time : Infinity;
    if (age <= fresh) return 'HIT     ' + c.value;
    if (age <= fresh + stale) {
      const old = c.value;
      box[key] = { value: load(key, now), time: now };       // really: in the background
      return 'STALE   ' + old + ' (new copy is being fetched)';
    }
    box[key] = { value: load(key, now), time: now };
    return 'MISS    ' + box[key].value;
  };
}
let work = 0;
const get = makeCache((key, now) => { work++; return key + ' made at ' + now + ' s'; }, 60, 600);
console.log('');
for (const t of [0, 30, 100, 110, 2000]) console.log('at', String(t).padStart(4), 's:', get('/news', t));
console.log('5 visits, the server worked', work, 'times');`]],
    outs: ["static   visible   96 ms   buttons work  211 ms\nserver   visible  216 ms   buttons work  641 ms\nbrowser  visible  808 ms   buttons work  808 ms\n\nHTML: <h1>Tea &lt;3</h1><button>Likes: 4</button>\nHydration fits: true\n\nat    0 s: MISS    /news made at 0 s\nat   30 s: HIT     /news made at 0 s\nat  100 s: STALE   /news made at 0 s (new copy is being fetched)\nat  110 s: HIT     /news made at 100 s\nat 2000 s: MISS    /news made at 2000 s\n5 visits, the server worked 3 times"],
    task: 'Decide for five pages of a shop (home, product, search, cart, imprint): which way fits, and how long may the cache keep it? Then change NET to a slow connection (trip 300) and compare again.',
    quiz: [['A help page is the same for all and changes once a month. What fits?', ['Static', 'Made in the browser', 'Made for each request'], 0, 'Made once, delivered quickly from everywhere.'],
      ['What is hydration?', ['A cooling system', 'JavaScript connects itself to HTML that is already visible', 'Deleting the cache'], 1, 'Before that, you see the buttons, but they do nothing yet.'],
      ['What must never be in a shared cache?', ['The logo', 'A page with personal data', 'The style sheet'], 1, 'The next visitor could get it.']]
  });

  add('web', 'web-offline', 'Offline and live: service workers and WebSockets', 16, 'service worker pwa offline cache websocket server sent events queue installable realtime', {
    summary: 'A website that works in a tunnel, and one that updates by itself.',
    intro: `<p>A <b>service worker</b> is a small script that sits between your page and the network. It can answer requests from a cache, even without internet. With it and a small <b>manifest</b> file, a website can be installed like an app: a <b>PWA</b> (progressive web app).</p>
<p>For each kind of file you choose a strategy:</p>
<ul><li><b>Cache first</b>: for files that never change, such as <code>app.v12.js</code>.</li><li><b>Network first</b>: for data. The cache is the emergency plan.</li></ul>
<p>What the user does offline goes into a <b>queue</b> and is sent later.</p>
<p>For <b>live</b> updates there are three ways: ask again and again (<b>polling</b>), <b>server-sent events</b> (the server sends, one direction), and <b>WebSockets</b> (both directions, for chats and games).</p>`,
    ex: ['A pantry at home', '<p>Rice and salt always come from the pantry (cache first). For fresh bread you go to the baker, and only if he is closed do you take the frozen one (network first). And letters that you write on Sunday wait in the hall until the post office opens (queue).</p>'],
    points: ['A service worker needs HTTPS. On localhost it works without.', 'Plan how to remove old caches. Otherwise users keep an old version for months.', 'Give each queued action its own id, so that the server does not carry it out twice.', 'Show clearly: "Saved on this device, not sent yet".', 'A WebSocket breaks now and then. Reconnect with growing pauses, and then ask what you missed.', 'More at ' + A('https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API', 'MDN') + '.'],
    code: [['js', 'Strategies and a queue as a model', `
let online = true, version = 1;
const cache = {};
function network(url) {
  if (!online) throw new Error('offline');
  return url + ' (version ' + version + ')';
}

const cacheFirst = (url) => cache[url] ? cache[url] + ' from the cache' : (cache[url] = network(url));
function networkFirst(url) {
  try { return cache[url] = network(url); }
  catch (e) { return cache[url] ? cache[url] + ' from the cache, maybe old' : 'Sorry, you are offline'; }
}
const answer = (url) => /\\.(css|js|png)$/.test(url) ? cacheFirst(url) : networkFirst(url);

console.log('Online: ', answer('/app.v1.js'), '|', answer('/news'));
version = 2;
console.log('Later:  ', answer('/app.v1.js'), '|', answer('/news'));
online = false;
console.log('Tunnel: ', answer('/news'), '|', answer('/profile'));

// A queue for actions. The server remembers the ids and ignores repeats
const server = { seen: new Set(), notes: [] };
function send(action, answerLost) {
  if (!online) throw new Error('offline');
  if (!server.seen.has(action.id)) { server.seen.add(action.id); server.notes.push(action.text); }
  if (answerLost) throw new Error('no answer');
}
const queue = [];
let nextId = 1;
function write(text) { queue.push({ id: 'phone-' + nextId++, text: text }); flush(); }
function flush(answerLost) {
  while (queue.length) {
    try { send(queue[0], answerLost); queue.shift(); }
    catch (e) { return console.log('  still waiting:', queue.length, '(' + e.message + ')'); }
  }
  console.log('  everything is sent');
}
console.log('\\nTwo notes in the tunnel:');
write('buy tea'); write('call Ben');
online = true;
console.log('Back online, but the first answer gets lost:');
flush(true);
console.log('Once more:');
flush();
console.log('On the server:', server.notes);`], ['js', 'sw.js: a small real service worker', `
const CACHE = 'my-site-v12';
const FILES = ['/', '/offline.html', '/css/style.css'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));

self.addEventListener('activate', (e) => e.waitUntil(          // remove old versions
  caches.keys().then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/offline.html')));
  } else {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
  }
});`]],
    outs: ["Online:  /app.v1.js (version 1) | /news (version 1)\nLater:   /app.v1.js (version 1) from the cache | /news (version 2)\nTunnel:  /news (version 2) from the cache, maybe old | Sorry, you are offline\n\nTwo notes in the tunnel:\n  still waiting: 1 (offline)\n  still waiting: 2 (offline)\nBack online, but the first answer gets lost:\n  still waiting: 2 (no answer)\nOnce more:\n  everything is sent\nOn the server: [\"buy tea\",\"call Ben\"]", null],
    task: 'Add a third strategy: show the cache at once and refresh it afterwards. For which pages would you use it? Then limit the queue to 50 actions. What do you tell the user when it is full?',
    quiz: [['Which strategy fits news?', ['Cache first', 'Network first', 'No network'], 1, 'Fresh if possible, and the last copy in an emergency.'],
      ['Why does each queued action have an id?', ['For the design', 'If it is sent twice, the server does it only once', 'To encrypt it'], 1, 'An answer can get lost although the action arrived.'],
      ['Which technology suits a chat?', ['WebSocket', 'A PDF', 'Cache first'], 0, 'Both sides can send at any moment.']]
  });

  add('web', 'web-project-board', 'Master project: a task board like the professionals build', 35, 'project capstone kanban board accessibility keyboard undo search state portfolio', {
    summary: 'State, undo, search, keyboard, safe text and saving in one app, without any library.',
    intro: `<p>This project uses everything from the path. The requirements, as you would find them in a job:</p>
<ol><li>Three columns: To do, Doing, Done. Cards can be added, moved and deleted.</li>
<li>It works <b>completely with the keyboard</b> and with a screen reader.</li>
<li><b>Undo</b> for everything. That is better than "Are you sure?"</li>
<li>A search that filters at once.</li>
<li>Text from users is <b>never</b> treated as HTML.</li>
<li>It saves in the browser, and survives if saving is not allowed.</li></ol>
<p>Look at the structure: <b>pure logic</b> at the top (easy to test), <b>drawing</b> in the middle, <b>events</b> at the bottom. A framework gives you the middle part. The thinking remains yours.</p>`,
    ex: ['A model flat', '<p>Before a company builds a hundred flats, it builds one completely, with door handles and light switches. There you see every weak point. A small app that is really finished shows more skill than ten that are half finished.</p>'],
    points: ['After each action, the keyboard focus must be in a sensible place. Otherwise keyboard users start again at the top.', 'Announce changes with role="status", so that screen readers say them.', 'Tests for the logic run in milliseconds. Write them first.', 'Put it online (see <a href="#lesson-deploy-site">Put your website online</a>), with a short text: what, why, and what you would do next.'],
    code: [['html', 'The complete task board', `
<style>
  * { box-sizing: border-box }
  body { font: 15px/1.45 system-ui, sans-serif; margin: 0; padding: 12px; color: #1c2430; background: #f3f5f9 }
  form, .bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px }
  input { font: inherit; flex: 1 1 130px; min-width: 0; min-height: 40px; padding: 4px 10px; border: 1px solid #8a94a6; border-radius: 8px }
  button { font: inherit; min-height: 36px; padding: 2px 10px; border: 1px solid #8a94a6; border-radius: 8px; background: #fff; cursor: pointer }
  button:disabled { opacity: .4; cursor: default } button.main { background: #1d4ed8; color: #fff; border-color: #1d4ed8 }
  :focus-visible { outline: 3px solid #f59e0b; outline-offset: 1px }
  .board { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px }
  section { background: #e6eaf2; border-radius: 10px; padding: 8px } h2 { font-size: 15px; margin: 2px 4px 8px }
  ul { list-style: none; margin: 0; padding: 0 } li { background: #fff; border-radius: 8px; padding: 8px; margin-bottom: 8px }
  li p { margin: 0 0 6px; overflow-wrap: anywhere } li div { display: flex; gap: 6px } li div :last-child { margin-left: auto }
  #say { min-height: 1.5em; margin: 6px 2px }
</style>
<form id="form"><input id="text" aria-label="New task" placeholder="New task" maxlength="120"><button class="main">Add</button></form>
<div class="bar"><input id="find" type="search" aria-label="Search tasks" placeholder="Search"><button id="undo">Undo</button></div>
<div class="board" id="board"></div>
<p id="say" role="status"></p>

<script>
  // ---- 1. Logic: pure functions, no page needed ----
  const COLUMNS = ['To do', 'Doing', 'Done'];
  function reduce(tasks, a) {
    if (a.type === 'add') return [...tasks, { id: Math.max(0, ...tasks.map((t) => t.id)) + 1, text: a.text, col: 0 }];
    if (a.type === 'move') return tasks.map((t) => t.id === a.id ? { ...t, col: Math.min(2, Math.max(0, t.col + a.by)) } : t);
    if (a.type === 'delete') return tasks.filter((t) => t.id !== a.id);
    return tasks;
  }
  const visible = (tasks, find) => tasks.filter((t) => t.text.toLowerCase().includes(find.trim().toLowerCase()));

  // ---- 2. Saving. This practice page may not allow it, so it must not break the app ----
  const disk = {
    load() { try { return JSON.parse(localStorage.getItem('board')); } catch (e) { return null; } },
    save(tasks) { try { localStorage.setItem('board', JSON.stringify(tasks)); } catch (e) { /* works without */ } }
  };
  let tasks = disk.load() || [{ id: 1, text: 'Plan the page', col: 2 }, { id: 2, text: 'Write the logic', col: 1 }, { id: 3, text: 'Test with the keyboard <b>only</b>', col: 0 }];
  const past = [];
  const $ = (id) => document.getElementById(id);

  function send(action, message, focus) {
    past.push(tasks);
    tasks = reduce(tasks, action);
    disk.save(tasks); draw(); say(message);
    const el = focus && document.querySelector(focus + ':not(:disabled)');
    (el || $('text')).focus();
  }
  function say(message) { $('say').textContent = message; }

  // ---- 3. Drawing: the page follows from the tasks ----
  function el(tag, props, ...children) { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; }
  function button(text, label, key, disabled, onclick) {
    const b = el('button', { type: 'button', textContent: text, disabled, onclick });
    b.setAttribute('aria-label', label); b.dataset.key = key;
    return b;
  }
  function card(t) {
    const move = (by) => () => send({ type: 'move', id: t.id, by }, '"' + t.text + '" is now in ' + COLUMNS[t.col + by], '[data-key="' + t.id + (by > 0 ? 'r' : 'l') + '"]');
    return el('li', {}, el('p', { textContent: t.text }),            // textContent: never HTML
      el('div', {}, button('←', 'Move ' + t.text + ' to the left', t.id + 'l', t.col === 0, move(-1)),
        button('→', 'Move ' + t.text + ' to the right', t.id + 'r', t.col === 2, move(1)),
        button('✕', 'Delete ' + t.text, t.id + 'x', false, () => send({ type: 'delete', id: t.id }, 'Deleted. Press Undo to bring it back.', '#undo'))));
  }
  function draw() {
    const list = visible(tasks, $('find').value);
    $('undo').disabled = !past.length;
    $('board').replaceChildren(...COLUMNS.map((name, col) => {
      const cards = list.filter((t) => t.col === col);
      return el('section', {}, el('h2', { textContent: name + ' (' + cards.length + ')' }), el('ul', {}, ...cards.map(card)));
    }));
  }

  // ---- 4. Events ----
  $('form').onsubmit = (e) => {
    e.preventDefault();
    const text = $('text').value.trim();
    if (!text) return say('Please write a task first.');
    $('text').value = '';
    send({ type: 'add', text }, '"' + text + '" added');
  };
  $('find').oninput = () => { draw(); say(visible(tasks, $('find').value).length + ' of ' + tasks.length + ' tasks'); };
  $('undo').onclick = () => { if (past.length) { tasks = past.pop(); disk.save(tasks); draw(); say('Undone'); if (!past.length) $('text').focus(); } };
  draw();

  // ---- 5. Tests for the logic ----
  const check = (name, ok) => console.log((ok ? 'ok      ' : 'BROKEN  ') + name);
  const one = reduce([], { type: 'add', text: 'x' });
  check('add gives an id', one[0].id === 1 && one[0].col === 0);
  check('cannot move past the end', reduce([{ id: 1, col: 2 }], { type: 'move', id: 1, by: 1 })[0].col === 2);
  check('the old state is untouched', reduce(one, { type: 'delete', id: 1 }).length === 0 && one.length === 1);
  check('search ignores upper case', visible([{ text: 'Buy TEA' }], 'tea').length === 1);
</script>`]],
    task: 'Challenge 1: edit a card by double click and with a button. Challenge 2: drag and drop as an addition, not as the only way. Challenge 3: rebuild the server side with an API and a database. Master check: give the board to someone and watch silently where they hesitate.',
    quiz: [['Why is there an undo instead of "Are you sure?"', ['It is shorter', 'People click such questions away without reading, but undo really repairs mistakes', 'Browsers forbid questions'], 1, 'It is also faster for everyone who was sure.'],
      ['Someone enters <b>text</b> as a task. What does the board show?', ['Bold text', 'Exactly these characters', 'An error'], 1, 'textContent treats it as text. That protects against injected scripts.'],
      ['Why does the code set the focus after each action?', ['For the colours', 'The page is drawn again, and keyboard users would lose their place', 'To save faster'], 1, 'The button that you pressed no longer exists after drawing.']]
  });
})();
