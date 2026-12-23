// UI/UX design: 11 lessons, beginner to master. Most examples are live HTML screens.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  // With "out" the code is Python; without it, it is a live HTML page.
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), lang = o.out === undefined ? 'html' : 'python', code = { lang: lang, label: o.label, src: src };
    if (o.out !== undefined) code.out = o.out;
    TP.lessons.push({
      id: id, topic: 'ux', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: [code],
      tryit: { lang: lang, task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('ux-basics', 'What UX and UI design really mean', 12, 'user experience interface design process usability double diamond', {
    summary: 'Design is not decoration. It is making something that people can use without thinking hard.',
    intro: `<p><b>UX</b> (user experience) is the whole experience: can people do what they came for, and how does it feel? <b>UI</b> (user interface) is what they see and touch: text, buttons, colours, spacing.</p>
<p>A beautiful screen that solves the wrong problem is bad UX. A useful tool that nobody can read has bad UI. You need both.</p>
<p>Designers work in a loop:</p>
<ol><li><b>Understand</b> the people and their problem.</li><li><b>Define</b> the one thing to solve.</li><li><b>Sketch</b> several ideas.</li><li><b>Prototype</b> the best one.</li><li><b>Test</b> it with people, and go round again.</li></ol>
<p>You do not have to draw well. Boxes and words are enough to begin.</p>`,
    ex: ['A door you push, but should pull', '<p>If a door has a handle, you pull. If it only opens by pushing, people get it wrong all day, and somebody sticks up a sign. The sign is not the solution. A flat plate instead of a handle is.</p>'],
    points: ['You are not your user. Watch real people.', 'If many people make the same mistake, the design is wrong, not the people.', 'Every screen should have one main action.', 'Say things in the user\'s words, not in the company\'s words.'],
    label: 'The same task, designed twice',
    src: `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 16px; color: #1d2433; background: #fff }
  .bad { font-size: 12px; color: #999; border: 1px solid #ccc; padding: 6px }
  .good { max-width: 320px; border: 1px solid #d5dae3; border-radius: 12px; padding: 20px }
  .good h3 { margin: 0 0 4px }
  .good button { font: inherit; font-weight: 600; padding: 12px 20px; border: 0; border-radius: 8px; background: #1b56c4; color: #fff; width: 100% }
  .good a { display: block; text-align: center; margin-top: 12px; color: #1b56c4 }
</style>

<p><b>Before</b></p>
<div class="bad">
  Subscription entity #4431 status: EXPIRING. Process renewal transaction?
  <button>OK</button> <button>Cancel</button> <button>Abort</button>
</div>

<p><b>After</b></p>
<div class="good">
  <h3>Your plan ends on Friday</h3>
  <p>Keep your 24 saved recipes for ₹99 a month.</p>
  <button>Keep my plan</button>
  <a href="#">Let it end</a>
</div>`,
    task: 'Improve this message in the same way: "Error 0x80: Operation unsuccessful. Retry/Abort?" It appears when a photo could not be uploaded because there is no internet.',
    quiz: [['Which one is about UX?', ['The exact blue of a button', 'Whether people can finish paying', 'The name of the font'], 1, 'UX is about reaching the goal. The colour is a UI detail.'],
      ['Many visitors press the wrong button. What is the best first idea?', ['Change the design', 'Write a long manual', 'Blame the visitors'], 0, 'A common mistake is a message from your users about the design.'],
      ['When do you test with people?', ['Only after the launch', 'Early and often', 'Never'], 1, 'Changing a sketch costs minutes. Changing a finished product costs weeks.']]
  });

  add('ux-research', 'User research: find out what people need', 14, 'interview persona affinity journey observation jobs to be done research', {
    summary: 'Five good conversations teach you more than a month of guessing.',
    intro: `<p>Ask about the <b>past</b>, not about the future. "Would you use this app?" gets a polite yes. "Tell me about the last time you booked a doctor" gets the truth.</p>
<p>Useful methods:</p>
<ul><li><b>Interview</b>: one person, open questions, and a lot of silence from you.</li><li><b>Observation</b>: watch people do the task where they normally do it.</li><li><b>Survey</b>: many people, simple questions. Good for "how many", poor for "why".</li></ul>
<p>Afterwards, put each remark on its own note and group the notes by theme. This is <b>affinity mapping</b>. The largest groups show the real problems.</p>
<p>Sum it up as one clear statement: <i>"A busy parent needs a way to book in the evening, because the phone line closes at five."</i></p>`,
    ex: ['A new playground', '<p>The planners ask children what they want, and hear "a rocket!". Then they watch for an afternoon, and see that everybody plays with the water tap. What people do is often more useful than what they say.</p>'],
    points: ['Do not ask "Do you like it?" Ask "What did you do then?"', 'Do not explain or defend your idea. Listen.', 'Record only with permission, and keep names out of your notes.', 'A persona should come from research, not from imagination.', 'Talk to people who differ in age, ability and devices.'],
    label: 'Group interview notes by theme', out: "phone: 3 of 5 people, 4 remarks\n   e.g. 'I called three times, nobody answered'\nopening hours: 3 of 5 people, 3 remarks\n   e.g. 'The line closes at five, I work until six'\nreminder: 2 of 5 people, 2 remarks\n   e.g. 'I forgot the appointment'\nother: 1 of 5 people, 1 remarks\n   e.g. 'I like the colour green'\n\nWould you use a booking app?         asks about the future\nTell me about your last booking.     good\nDon't you hate the phone line?       pushes to an answer", src: String.raw`
notes = [
    ("P1", "I called three times, nobody answered", "phone"),
    ("P2", "The line closes at five, I work until six", "opening hours"),
    ("P3", "I waited 20 minutes on the phone", "phone"),
    ("P1", "I forgot the appointment", "reminder"),
    ("P4", "I can only book when the children sleep", "opening hours"),
    ("P5", "I hung up and tried the next day", "phone"),
    ("P2", "I wrote the date on my hand", "reminder"),
    ("P5", "Evening is the only quiet time", "opening hours"),
    ("P1", "The music on the phone is awful", "phone"),
    ("P3", "I like the colour green", "other"),
]

themes = {}
for person, quote, theme in notes:
    themes.setdefault(theme, []).append((person, quote))

# Count people, not remarks: one person who talks a lot must not win
ranked = sorted(themes.items(), key=lambda t: -len({person for person, _ in t[1]}))
for theme, found in ranked:
    people = sorted({person for person, _ in found})
    print(f"{theme}: {len(people)} of 5 people, {len(found)} remarks")
    print("   e.g.", repr(found[0][1]))

def question_check(question):
    risky = {"would you": "asks about the future", "don't you": "pushes to an answer", "do you like": "invites a polite yes"}
    return next((why for words, why in risky.items() if words in question.lower()), "good")

print()
for q in ["Would you use a booking app?", "Tell me about your last booking.", "Don't you hate the phone line?"]:
    print(f"{q:<36} {question_check(q)}")`,
    task: 'Interview two people about the last time they looked for a recipe. Replace the notes with theirs, and see which theme comes out on top. Then write one sentence: "[Who] needs [what], because [why]."',
    quiz: [['Which question is best?', ['Would you pay for this?', 'Tell me about the last time you did this', 'It is great, isn\'t it?'], 1, 'Real past behaviour is more reliable than promises.'],
      ['Which method answers "why" best?', ['An interview', 'A survey with 1,000 people', 'Counting visitors'], 0, 'You can ask further and hear the reasons.'],
      ['Why count people and not remarks?', ['It is quicker', 'One talkative person could distort the result', 'Remarks are secret'], 1, 'A theme matters when many different people have it.']]
  });

  add('ux-wireframes', 'User flows and wireframes', 14, 'wireframe user flow information architecture prototype figma penpot sketch', {
    summary: 'Plan the journey first and the screens second. Grey boxes are the fastest way to think.',
    intro: `<p>A <b>user flow</b> shows the steps from start to goal: <i>Search → Choose a time → Enter name → Done</i>. Each extra step loses people, so ask of every step: is it needed?</p>
<p><b>Information architecture</b> means: what belongs together, and what is it called? To test it, write topics on cards and let people sort them (<b>card sorting</b>).</p>
<p>A <b>wireframe</b> is a simple sketch of a screen: boxes, real words, no colours. Because it looks unfinished, people talk about the idea and not about the shade of blue.</p>
<p>A <b>prototype</b> connects the screens, so that someone can click through them. Start on paper. Then use a free tool such as ${A('https://penpot.app/', 'Penpot')} or the free plan of ${A('https://help.figma.com/hc/en-us', 'Figma')}.</p>`,
    ex: ['Moving into a new flat', '<p>First you draw the rooms and push paper furniture around. Nobody paints the walls before knowing where the door goes. A wireframe is the paper furniture.</p>'],
    points: ['Draw three different ideas before you choose one.', 'Use real text. "Lorem ipsum" hides problems.', 'Design the unhappy cases as well: empty, loading, error, no results.', 'Put the most important thing first, because many people never scroll far.'],
    label: 'A clickable wireframe',
    src: `
<style>
  body { font: 15px/1.5 system-ui, sans-serif; margin: 12px; background: #fff; color: #222 }
  .phone { width: 260px; min-height: 300px; border: 2px solid #444; border-radius: 18px; padding: 16px }
  .screen { display: none } .screen.on { display: block }
  .box { border: 1.5px solid #888; border-radius: 6px; padding: 10px; margin: 8px 0 }
  button { font: inherit; width: 100%; padding: 10px; margin: 5px 0; border: 1.5px solid #444; background: #eee; border-radius: 6px }
</style>

<div class="phone">
  <div class="screen on" id="s1"><b>Book a doctor</b>
    <div class="box">Next free times</div>
    <button onclick="go('s2', 'Tue 18:30')">Tue 18:30</button>
    <button onclick="go('s2', 'Wed 19:00')">Wed 19:00</button></div>

  <div class="screen" id="s2"><b>Is this right?</b>
    <div class="box">Dr Rao, <span id="time"></span></div>
    <button onclick="go('s3')">Book it</button>
    <button onclick="go('s1')">Choose another time</button></div>

  <div class="screen" id="s3"><b>Booked!</b>
    <div class="box">We will remind you one day before.</div>
    <button onclick="go('s1')">Start again</button></div>
</div>

<script>
  let steps = 0;
  function go(id, time) {
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
    if (time) document.getElementById('time').textContent = time;
    steps++;
    if (id === 's3') { console.log('Reached the goal in ' + steps + ' taps'); steps = 0; }
  }
</script>`,
    task: 'Add the unhappy case: a third time, "Thu 18:00", leads to a new screen "Sorry, someone just took this time", with a way back to the list.',
    quiz: [['Why are wireframes grey?', ['Colour is expensive', 'So that people discuss the idea and not the looks', 'Tools have no colours'], 1, 'Details come later, when the structure works.'],
      ['What comes first?', ['The user flow', 'The icons', 'The animation'], 0, 'If you know the steps, you know which screens you need.'],
      ['Which state is most often forgotten?', ['The home page', 'Empty and error states', 'The logo'], 1, 'New users often see the empty state first of all.']]
  });

  add('ux-layout', 'Layout: guide the eye', 14, 'visual hierarchy spacing grid alignment gestalt proximity whitespace', {
    summary: 'Size, space and alignment tell people what matters, before they read a single word.',
    intro: `<p>People do not read screens. They <b>scan</b> them. <b>Visual hierarchy</b> decides what they see first.</p>
<p>Four tools do most of the work:</p>
<ul><li><b>Size and weight</b>: the important thing is bigger or bolder.</li>
<li><b>Proximity</b>: things that belong together stand close together. This is the strongest tool of all.</li>
<li><b>Alignment</b>: use few invisible lines, and put everything on them.</li>
<li><b>White space</b>: empty space is not wasted. It makes things clear.</li></ul>
<p>Use a <b>spacing scale</b>, such as 4, 8, 16, 24, 32, 48 pixels, instead of random numbers. The result looks calm at once.</p>
<p>A simple check: squint, or step back three metres. What do you still see? That is your real hierarchy.</p>`,
    ex: ['A newspaper', '<p>A huge headline, a smaller subtitle, then small text in neat columns. You know within a second which story is the main one, even in a language that you cannot read.</p>'],
    points: ['A label must stand closer to its own field than to the one above it.', 'If everything is bold, nothing is bold.', 'Left-aligned text is easier to read than centred text.', 'Remove lines and boxes. Space often does the job better.', 'Keep lines of text at about 45 to 75 letters.'],
    label: 'The same words, with and without hierarchy',
    src: `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 16px; color: #1d2433; background: #fff }
  .flat { border: 1px solid #ccc; padding: 7px; text-align: center }
  .flat div { margin: 9px 0 }

  .clear { max-width: 340px; padding: 24px; border: 1px solid #dfe3ea; border-radius: 12px }
  .clear .kind  { font-size: 14px; color: #5b6475 }
  .clear .title { font-size: 26px; font-weight: 700; line-height: 1.2; margin: 4px 0 16px }
  .clear .row   { display: flex; gap: 32px; margin-bottom: 24px }
  .clear .label { font-size: 14px; color: #5b6475 }
  .clear .value { font-weight: 600 }
  .clear button { font: inherit; font-weight: 600; background: #0b7a53; color: #fff; border: 0; border-radius: 8px; padding: 12px 24px }
</style>

<p>Flat</p>
<div class="flat">
  <div>Workshop</div><div>Bake your first bread</div><div>Date</div><div>Sat 12 June</div>
  <div>Price</div><div>₹450</div><button>Book a place</button>
</div>

<p>Clear</p>
<div class="clear">
  <div class="kind">Workshop</div>
  <div class="title">Bake your first bread</div>
  <div class="row">
    <div><div class="label">Date</div><div class="value">Sat 12 June</div></div>
    <div><div class="label">Price</div><div class="value">₹450</div></div>
  </div>
  <button>Book a place</button>
</div>`,
    task: 'Add "Only 3 places left" to the clear card. Where does it help, and how strong should it be? Try it in two places and squint at both.',
    quiz: [['How do you show that two things belong together?', ['Put them close together', 'Make both red', 'Draw an arrow'], 0, 'Proximity works before anyone starts to read.'],
      ['Why use a spacing scale?', ['Browsers demand it', 'Repeated distances look calm and save decisions', 'It loads faster'], 1, 'You choose from six values instead of a hundred.'],
      ['Everything on the page is bold. What happens?', ['Everything is important', 'Nothing stands out', 'It is easier to read'], 1, 'Emphasis works only through contrast.']]
  });

  add('ux-color-type', 'Colour and typography', 15, 'color palette contrast typography font size line height scale dark mode hsl oklch', {
    summary: 'Build a small palette and a type scale, and check them so that everyone can read your work.',
    intro: `<p>Most good interfaces use very few colours: many <b>neutral</b> tones (nearly white to nearly black), <b>one main colour</b> for actions, and small signals for success, warning and error.</p>
<p>In CSS, <code>hsl(220 70% 45%)</code> is easy to think in: <b>hue</b> (the angle on the colour wheel), <b>saturation</b> and <b>lightness</b>. Keep the hue and change the lightness, and you get a family.</p>
<p>For type, one family is enough. Make a <b>scale</b> of a few sizes, for example 14, 16, 20, 25, 31. Body text needs at least 16 pixels and a line height of about 1.5. Large headings need less, around 1.2.</p>
<p>Text needs a contrast of at least 4.5 to 1. See <a href="#lesson-test-accessibility">Accessibility</a>.</p>`,
    ex: ['Clothes for a job interview', '<p>Calm basics, and one thing that stands out, perhaps a red scarf. With a red scarf, a green hat and yellow shoes, nobody remembers what you said.</p>'],
    points: ['Use the main colour only for things that people can press.', 'Never show meaning by colour alone. Add a word or a symbol.', 'Dark mode is not simply reversed. Use dark grey, and softer colours.', 'Check that a font has the letters you need, such as Malayalam, Hindi or Arabic.', 'Free fonts: ' + A('https://fonts.google.com/', 'Google Fonts') + '.'],
    label: 'A palette with a contrast check',
    src: `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 16px; background: #fff; color: #1d2433 }
  .row { display: flex; margin: 8px 0 16px } .sw { flex: 1; padding: 14px 4px; text-align: center; font-size: 13px; font-weight: 600 }
  h1 { font-size: 31px; line-height: 1.2; margin: 0 } h2 { font-size: 20px; line-height: 1.3; margin: 12px 0 0 } p { max-width: 60ch }
</style>

<label>Hue <input id="hue" type="range" min="0" max="360" value="220"></label>
<div class="row" id="row"></div>
<h1>Main heading, 31</h1>
<h2>Smaller heading, 20</h2>
<p>Body text at 16 pixels with a line height of 1.5. Short lines are easier to follow than long ones.</p>

<script>
  // Read a colour from the browser, then use the WCAG formula
  function rgb(css) { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = css; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); }
  function light(css) {
    const [r, g, b] = rgb(css).map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function contrast(a, b) { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }

  function draw() {
    const hue = document.getElementById('hue').value;
    document.getElementById('row').innerHTML = [95, 80, 60, 45, 30, 15].map(l => {
      const back = 'hsl(' + hue + ' 65% ' + l + '%)';
      const text = contrast('white', back) >= 4.5 ? 'white' : 'black';
      return '<div class="sw" style="background:' + back + ';color:' + text + '">' + l + '%<br>' + contrast(text, back).toFixed(1) + '</div>';
    }).join('');
  }
  document.getElementById('hue').oninput = draw;
  draw();
</script>`,
    task: 'Move the slider to yellow (60) and then to blue (240). At 45% lightness the text colour changes. Why? Then change the heading sizes to 40 and 25 and compare.',
    quiz: [['How many main colours does a simple interface need?', ['One', 'Seven', 'Twelve'], 0, 'Neutral tones do most of the work. One colour marks the actions.'],
      ['What line height suits body text?', ['1.0', 'About 1.5', '3'], 1, 'The eye finds the next line easily, and the text still holds together.'],
      ['An error is shown only by a red border. What is missing?', ['A stronger red', 'A message or symbol', 'An animation'], 1, 'Many people cannot tell red from green.']]
  });

  add('ux-forms', 'Forms and messages that help', 15, 'form validation label error message ux writing microcopy input autocomplete', {
    summary: 'Forms are where people give up. Ask for less, explain errors kindly, and never lose their work.',
    intro: `<p>Every field costs effort. Before you add one, ask: what happens if we leave it out?</p>
<ul><li>Put the <b>label above</b> the field, and keep it visible. Grey text inside the field is not a label, because it disappears while typing.</li>
<li>Use the right <b>type</b>: <code>type="email"</code> and <code>inputmode="numeric"</code> bring up the right phone keyboard. <code>autocomplete</code> lets the browser fill it in.</li>
<li>Check a field when the person <b>leaves</b> it, and not after the first letter.</li>
<li>A good error says <b>what is wrong and how to fix it</b>, next to the field.</li></ul>
<p>The words in an interface are design too (<b>UX writing</b>). A button should say what happens: "Send message" and not "Submit".</p>`,
    ex: ['A friendly clerk', '<p>A rude clerk pushes your form back: "Invalid!" A friendly one points at a line and says: "The year is missing here. Then we are done." The rule is the same, and the feeling is completely different.</p>'],
    points: ['Keep what people typed, always. An error must never empty the form.', 'Accept many formats: spaces in a phone number are the computer\'s problem.', 'Mark optional fields. Better still, remove them.', 'Do not blame. "We could not find that code" is better than "You entered a wrong code".', 'The server must check everything again. See <a href="#lesson-sec-web-attacks">Web attacks</a>.'],
    label: 'A form with kind errors',
    src: `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 16px; background: #fff; color: #1d2433 }
  form { max-width: 320px } label { display: block; font-weight: 600; margin-top: 16px }
  .hint { color: #5b6475; font-size: 14px }
  input { font: inherit; width: 100%; box-sizing: border-box; padding: 10px; border: 1.5px solid #8b93a3; border-radius: 8px }
  input[aria-invalid="true"] { border-color: #b42318 }
  .error { color: #b42318; font-size: 14px; min-height: 21px }
  button { font: inherit; font-weight: 600; margin-top: 8px; padding: 12px 20px; border: 0; border-radius: 8px; background: #1b56c4; color: #fff }
</style>

<form novalidate>
  <label for="mail">Email</label>
  <div class="hint">We send your ticket here.</div>
  <input id="mail" type="email" autocomplete="email" aria-describedby="mail-e">
  <div class="error" id="mail-e"></div>

  <label for="phone">Phone (10 digits)</label>
  <input id="phone" inputmode="numeric" autocomplete="tel-national" aria-describedby="phone-e">
  <div class="error" id="phone-e"></div>

  <button>Send my ticket</button>
  <p id="done" role="status"></p>
</form>

<script>
  const rules = {
    mail: v => !v ? 'Please enter your email.' : !v.includes('@') ? 'This email has no @. Example: anu@example.com' : '',
    phone: v => { const n = v.replace(/[ ()+-]/g, '').length; return n === 10 ? '' : 'We need 10 digits. This has ' + n + '.'; }
  };
  function check(id) {
    const field = document.getElementById(id), message = rules[id](field.value.trim());
    field.setAttribute('aria-invalid', message !== '');
    document.getElementById(id + '-e').textContent = message;
    return !message;
  }
  for (const id in rules) {
    const field = document.getElementById(id);
    field.onblur = () => { if (field.value) check(id); };                              // when leaving the field
    field.oninput = () => { if (field.getAttribute('aria-invalid') === 'true') check(id); };   // the error goes away at once
  }
  document.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const wrong = Object.keys(rules).filter(id => !check(id));
    if (wrong.length) document.getElementById(wrong[0]).focus();                        // go to the first problem
    else document.getElementById('done').textContent = 'Done! Your ticket is on its way.';
  };
</script>`,
    task: 'Type a phone number with spaces and one digit too few, then leave the field. After that, add a "Name" field with its own kind error message.',
    quiz: [['Where does the label belong?', ['Only inside the field', 'Above the field, always visible', 'In the manual'], 1, 'Text inside the field vanishes when you need it most.'],
      ['Which message is best?', ['"Invalid input"', '"We need 10 digits. This has 9."', '"Error 17"'], 1, 'It says what is wrong and how to fix it.'],
      ['When should a field be checked?', ['After the first letter', 'When the person leaves it', 'Only the next day'], 1, 'Nobody likes to be corrected in the middle of a word.']]
  });

  add('ux-design-systems', 'Components, states and design systems', 16, 'design system tokens component states hover focus disabled loading variables', {
    summary: 'Decide once, use it everywhere. Design tokens and complete components keep a big product consistent.',
    intro: `<p>Without rules, a growing product ends up with 14 kinds of blue and 9 kinds of buttons. A <b>design system</b> is the shared answer:</p>
<ul><li><b>Tokens</b>: named values for colour, space, size and corners. Named by their <b>job</b> (<code>--action</code>), not by their look (<code>--blue</code>).</li>
<li><b>Components</b>: buttons, fields, cards, each with all of its states.</li>
<li><b>Guidelines</b>: when to use what, and when not to.</li></ul>
<p>A button is not one picture. It has at least six states: normal, hover, focus (keyboard), pressed, loading and disabled. If you do not design them, a developer has to guess.</p>
<p>Learn from public systems: ${A('https://m3.material.io/', 'Material Design')} and ${A('https://developer.apple.com/design/human-interface-guidelines', 'Apple\'s guidelines')}.</p>`,
    ex: ['Toy bricks', '<p>Any brick fits any other, because all of them follow the same measurements. You can build a castle or a car without inventing a new brick each time.</p>'],
    points: ['Name tokens by their job. Then a new brand colour is a change in one line.', 'Never remove the focus ring without giving a better one.', 'Build a component when you need it for the third time, not before.', 'A design system is a product: it needs an owner, versions and documentation.', 'Dark mode is just a second set of token values.'],
    label: 'Tokens, six button states and dark mode',
    src: `
<style>
  :root { --page: #fff; --text: #1d2433; --action: #1b56c4; --action-strong: #143f91; --on-action: #fff; --quiet: #e4e8ef; --space: 8px; --round: 8px }
  .dark { --page: #14171d; --text: #e8ebf0; --action: #8db4ff; --action-strong: #b9d0ff; --on-action: #0d1b36; --quiet: #2a303b }

  body { margin: 0; font: 16px/1.5 system-ui, sans-serif }
  main { background: var(--page); color: var(--text); padding: calc(var(--space) * 3); min-height: 260px }
  .btn { font: inherit; font-weight: 600; border: 0; border-radius: var(--round); padding: 12px 20px; margin: 0 8px 12px 0;
         background: var(--action); color: var(--on-action); cursor: pointer }
  .btn:hover { background: var(--action-strong) }
  .btn:focus-visible { outline: 3px solid var(--action); outline-offset: 3px }
  .btn:active { transform: translateY(1px) }
  .btn:disabled { background: var(--quiet); color: var(--text); opacity: .6; cursor: not-allowed }
  .btn.second { background: var(--quiet); color: var(--text) }
</style>

<main>
  <p>Use Tab to see the focus ring.</p>
  <button class="btn" id="save">Save changes</button>
  <button class="btn second">Cancel</button>
  <button class="btn" disabled>Not possible yet</button>
  <p><button class="btn second" onclick="document.querySelector('main').classList.toggle('dark')">Light or dark</button></p>
  <p id="status" role="status"></p>
</main>

<script>
  const save = document.getElementById('save');
  save.onclick = () => {
    save.disabled = true; save.textContent = 'Saving…';            // loading: no double clicks
    setTimeout(() => {
      save.disabled = false; save.textContent = 'Save changes';
      document.getElementById('status').textContent = 'Saved.';
    }, 1200);
  };
</script>`,
    task: 'Rebrand the product: change only the --action tokens to a green, in light and in dark. Then add a .btn.danger for "Delete account" with its own token.',
    quiz: [['Which token name is better?', ['--blue-dark-2', '--action', '--nice'], 1, 'If the brand turns green, --action is still true.'],
      ['Why disable a button while saving?', ['To save power', 'To prevent a double order', 'It looks modern'], 1, 'The person also sees that something is happening.'],
      ['What is the focus ring for?', ['Decoration', 'It shows keyboard users where they are', 'It marks errors'], 1, 'Without it, they are lost on the page.']]
  });

  add('ux-usability-testing', 'Usability testing', 15, 'usability test think aloud heuristic nielsen sus score task success five users', {
    summary: 'Watch five people try your design. It hurts a little, and it is the best hour of the project.',
    intro: `<p>Give a person a realistic <b>task</b>: "You want to visit the doctor next week in the evening. Please book it." Do not say which button to press. Ask them to <b>think aloud</b>. Then be quiet, and watch.</p>
<p>Measure three things: did they succeed, how long did it take, and where did they hesitate?</p>
<p>How many people? If each person runs into a certain problem with a chance of 31% (a well-known average), five people find about 84% of such problems. So test with five, fix, and test again with five others.</p>
<p>Without users you can still do a <b>heuristic review</b>: check the design against known principles, such as ${A('https://www.nngroup.com/articles/ten-usability-heuristics/', 'Nielsen\'s ten heuristics')}. The <b>SUS</b> questionnaire gives a score from 0 to 100, and 68 is about average.</p>`,
    ex: ['Reading your own letter', '<p>You read it five times and find no mistake, because you know what it should say. A friend stops at the second line: "What do you mean here?" You need their eyes, not your own.</p>'],
    points: ['Say at the start: "We test the design, not you."', 'If they ask "Should I press this?", ask back: "What would you expect?"', 'Note what they do, not only what they say.', 'Rank problems by how often they occur and how much they hurt.', 'Do not fix everything. Fix the three worst, and test again.'],
    label: 'How many users, which problem first, and the SUS score', out: "People and share of problems found (chance 31% each)\n   1 █████████ 31%\n   3 ████████████████████ 67%\n   5 █████████████████████████ 84%\n  10 █████████████████████████████ 98%\n  15 ██████████████████████████████ 100%\n\nFix in this order\n  12  did not see the evening times (4 of 5)\n   6  unsure whether the booking worked (3 of 5)\n   4  wanted to change the date later (2 of 5)\n   1  found the logo ugly (1 of 5)\n\nSUS before: 52 (below the usual 68)\n\nSUS after: 86 (above the usual 68)", src: String.raw`
print("People and share of problems found (chance 31% each)")
for people in (1, 3, 5, 10, 15):
    found = 1 - (1 - 0.31) ** people
    print(f"  {people:>2} {'█' * round(found * 30)} {found:.0%}")

# What we saw: problem, how many of 5 people, how bad (1 small, 3 cannot continue)
seen = [("did not see the evening times", 4, 3), ("wanted to change the date later", 2, 2),
        ("found the logo ugly", 1, 1), ("unsure whether the booking worked", 3, 2)]
print("\nFix in this order")
for problem, people, harm in sorted(seen, key=lambda p: -p[1] * p[2]):
    print(f"  {people * harm:>2}  {problem} ({people} of 5)")

def sus(answers):
    """Ten answers from 1 (disagree) to 5 (agree). Odd questions are positive, even ones negative."""
    points = [a - 1 if i % 2 == 0 else 5 - a for i, a in enumerate(answers)]
    return sum(points) * 2.5

before = [sus(a) for a in ([3, 3, 3, 2, 3, 3, 3, 3, 3, 3], [2, 4, 3, 3, 3, 3, 2, 4, 2, 3], [4, 2, 4, 2, 3, 2, 4, 3, 3, 2])]
after = [sus(a) for a in ([4, 2, 5, 1, 4, 2, 5, 2, 4, 2], [4, 2, 4, 2, 4, 2, 4, 2, 4, 1], [5, 1, 5, 1, 4, 1, 5, 1, 5, 1])]
for label, scores in (("before", before), ("after", after)):
    average = sum(scores) / len(scores)
    print(f"\nSUS {label}: {average:.0f}", "(above the usual 68)" if average > 68 else "(below the usual 68)")`,
    task: 'A rare problem hits only 10% of people. How many testers do you need to find it with a chance of 85%? Then test an app of your choice with one friend, and write down three moments of hesitation.',
    quiz: [['Which task text is best?', ['"Press the green button at the top"', '"You want an evening appointment next week. Please book it."', '"Do you like the page?"'], 1, 'It gives a goal and does not reveal the way.'],
      ['A tester is stuck for a moment. What do you do?', ['Help immediately', 'Wait and watch', 'Laugh'], 1, 'The pause shows you where the design is unclear.'],
      ['Why several rounds with five people, and not one with fifteen?', ['You can fix problems in between', 'Fifteen is not allowed', 'It is a tradition'], 0, 'The next round tests the better version and finds new problems.']]
  });

  add('ux-mobile-motion', 'Touch, screens and motion', 15, 'mobile first touch target fitts law responsive animation reduced motion thumb', {
    summary: 'Design for a thumb on a moving bus, and use motion to explain and not to show off.',
    intro: `<p>Design for the <b>small screen first</b>. It forces you to decide what matters. Then use the extra space on larger screens.</p>
<p>A finger is not a mouse pointer. <b>Fitts's law</b> says: a target is quicker to hit when it is <b>bigger</b> and <b>closer</b>. Apple advises at least 44 points, and Google 48. The accessibility rules (WCAG 2.2, level AA) demand at least 24 pixels, or enough space around it.</p>
<p>Place the main actions where the thumb reaches easily: in the lower half of the phone.</p>
<p><b>Motion</b> should explain: where did this come from, what has changed? Around 150 to 300 milliseconds is enough. Some people get dizzy from movement, so respect their setting <code>prefers-reduced-motion</code>.</p>`,
    ex: ['A lift with tiny buttons', '<p>With heavy bags in both hands, you try to hit your floor with an elbow. Large, well-spaced buttons were made for exactly this moment. Phones are used in the same way: one hand, in a hurry, in the sun.</p>'],
    points: ['Hover does not exist on touch screens. Never hide something important behind it.', 'Do not place "Delete" right next to "Save".', 'Test on a real phone, outside, with one hand.', 'Animate transform and opacity, because they stay smooth.', 'If the animation is gone, the page must still make sense.'],
    label: 'Feel Fitts\'s law in your own hand',
    src: `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 12px; background: #fff; color: #1d2433 }
  #field { position: relative; height: 230px; border: 1px solid #c9cfda; border-radius: 12px; touch-action: manipulation }
  #dot { position: absolute; border: 0; border-radius: 50%; background: #b3305f; transition: transform .2s }
  #dot.hit { transform: scale(1.3) }
  @media (prefers-reduced-motion: reduce) { #dot { transition: none } }
</style>

<p>Press the dot 12 times, as fast as you can. <span id="count"></span></p>
<div id="field"><button id="dot" aria-label="target"></button></div>

<script>
  const field = document.getElementById('field'), dot = document.getElementById('dot'), sizes = [20, 44, 72];
  const times = { 20: [], 44: [], 72: [] };
  let n = 0, size, shown, misses = 0;

  function place() {
    size = sizes[n % 3];
    dot.className = '';
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = Math.random() * (field.clientWidth - size) + 'px';
    dot.style.top = Math.random() * (field.clientHeight - size) + 'px';
    shown = performance.now();
    document.getElementById('count').textContent = n + ' of 12';
  }
  dot.onclick = event => {
    event.stopPropagation();
    if (n >= 12) return;
    if (n > 0) times[size].push(performance.now() - shown);       // the first one is only practice
    n++;
    dot.className = 'hit';
    if (n < 12) return place();
    document.getElementById('count').textContent = 'Done!';
    for (const s of sizes) console.log(s + ' px: ' + Math.round(times[s].reduce((a, b) => a + b) / times[s].length) + ' ms on average');
    console.log('Missed: ' + misses);
  };
  field.onclick = () => { if (n < 12) misses++; };
  place();
</script>`,
    task: 'Do the test on a computer with a mouse and on a phone with your thumb. Which size suffers most? Then change 20 to 30 and try again.',
    quiz: [['What does Fitts\'s law say?', ['Small targets look better', 'Bigger and closer targets are hit faster', 'Every button must be round'], 1, 'That is why important buttons are large and near the thumb.'],
      ['Someone has switched on "reduce motion". What do you do?', ['Ignore it', 'Remove or soften the movement', 'Show a warning'], 1, 'Movement can cause dizziness and nausea.'],
      ['Information appears only on hover. What is the problem?', ['Nothing', 'Touch screens have no hover', 'It is too fast'], 1, 'Phone users would never see it.']]
  });

  add('ux-honest-design', 'Honest design: no dark patterns', 14, 'dark pattern deceptive ethics consent trust metrics cookie subscription', {
    summary: 'Tricks can raise a number this month and destroy trust for years. Learn to recognise and refuse them.',
    intro: `<p>A <b>dark pattern</b> is a design that pushes people into something they did not want. Common ones:</p>
<ul><li><b>Hard to leave</b>: joining takes one click, leaving needs a phone call.</li><li><b>Hidden costs</b> that appear on the last page.</li><li><b>Shaming</b>: "No thanks, I like wasting money."</li><li><b>Fake hurry</b>: a countdown that starts again when you reload.</li><li><b>Unequal buttons</b>: a big "Accept all" and a tiny grey "Settings".</li></ul>
<p>In many countries some of these are illegal. In the EU, for example, refusing cookies must be as easy as accepting them.</p>
<p>As a designer you are the user's voice in the room. A good argument for the boss: complaints, refunds and lost trust cost money too. Always measure the <b>harm</b> next to the gain.</p>`,
    ex: ['Two market sellers', '<p>One puts the bad tomatoes at the bottom of the bag. He earns more today, and you never come back. The other says "Take these, they are better". You buy from that one for twenty years.</p>'],
    points: ['Test: would you explain this design openly to the user, or to your grandmother?', 'Leaving should be as easy as joining.', 'Ask only for data you need, and say why.', 'Next to each success number, watch a warning number: refunds, complaints, cancellations.', 'A pre-ticked box is not consent.'],
    label: 'The same question, unfair and fair',
    src: `
<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 16px; background: #fff; color: #1d2433 }
  .card { max-width: 360px; border: 1px solid #d5dae3; border-radius: 12px; padding: 16px; margin-bottom: 20px }
  button { font: inherit; padding: 11px 16px; border-radius: 8px; border: 1.5px solid #1b56c4 }
  .big { width: 100%; background: #1b56c4; color: #fff; font-weight: 700; font-size: 18px }
  .tiny { border: 0; background: none; color: #b9bec8; font-size: 11px }
  .pair { display: flex; gap: 12px } .pair button { flex: 1; background: #fff; color: #1b56c4; font-weight: 600 }
</style>

<div class="card">
  <b>We value your privacy!</b>
  <p>Accept for the best experience.</p>
  <button class="big" data-kind="unfair">ACCEPT ALL</button>
  <button class="tiny" data-kind="unfair">no, I prefer a worse experience</button>
</div>

<div class="card">
  <b>May we count visits?</b>
  <p>It shows us which lessons help. We do not sell anything. The site works either way.</p>
  <div class="pair"><button data-kind="fair">No, thanks</button><button data-kind="fair">Yes, count me</button></div>
</div>

<script>
  document.querySelectorAll('button').forEach(b => b.onclick = () => console.log(b.dataset.kind + ' card: "' + b.textContent + '"'));

  // Would the two choices be equally easy to see and to press?
  for (const kind of ['unfair', 'fair']) {
    const [a, b] = [...document.querySelectorAll('[data-kind="' + kind + '"]')].map(x => x.offsetWidth * x.offsetHeight);
    const ratio = Math.max(a, b) / Math.min(a, b);
    console.log(kind + ': one button is ' + ratio.toFixed(1) + ' times as large' + (ratio > 1.5 ? '  <- pushes you' : ''));
  }
</script>`,
    task: 'Rewrite the first card honestly, until the check shows a value near 1. Then find one dark pattern in an app on your phone, and sketch a fair version.',
    quiz: [['Which one is a dark pattern?', ['A clear price from the start', 'Cancelling is possible only by phone', 'Two buttons of the same size'], 1, 'Leaving is made harder than joining, on purpose.'],
      ['A trick raises sign-ups by 10%. What do you check as well?', ['Refunds, complaints and cancellations', 'The colour', 'Nothing'], 0, 'The gain may be smaller than the damage.'],
      ['Is a pre-ticked newsletter box real consent?', ['Yes', 'No, the person did not choose', 'Only at night'], 1, 'Consent means an active, free choice.']]
  });

  add('ux-project-booking', 'Master project: design, build and test a booking screen', 25, 'project capstone portfolio case study prototype usability accessibility', {
    summary: 'Bring it all together in a working prototype that measures itself, and turn it into a portfolio case.',
    intro: `<p>Your research said: <i>"A busy parent needs a way to book in the evening, because the phone line closes at five."</i> Now design the answer:</p>
<ol><li><b>Flow</b>: choose a time, confirm, done. Three steps.</li><li><b>Layout</b>: evening times first, because that is the real need.</li><li><b>States</b>: chosen, taken, error, success, undo.</li><li><b>Access</b>: keyboard, labels, contrast, large targets.</li><li><b>Measure</b>: time, presses and changes of mind.</li></ol>
<p>A <b>portfolio case</b> tells this story: the problem, what you learned, what you tried, what failed, what changed after testing, and the result. Employers want to see your thinking, not only the final picture.</p>`,
    ex: ['A chef\'s tasting', '<p>The dish on the plate looks simple. Behind it are the market, five failed sauces and the guest who said "too salty". In an interview, tell the story of the sauces.</p>'],
    points: ['Show the ideas that you rejected, and why.', 'One honest number from a test is better than ten adjectives.', 'Offer "undo" instead of "Are you sure?" where you can.', 'Check the result against ' + A('https://www.w3.org/WAI/WCAG22/quickref/', 'the WCAG quick reference') + ' and ' + A('https://lawsofux.com/', 'the Laws of UX') + '.', 'Three good cases are enough for a first portfolio.'],
    label: 'A prototype that measures itself',
    src: `
<style>
  :root { --text: #1d2433; --soft: #5b6475; --line: #c9cfda; --action: #0b6b4a; --tint: #e3f4ec }
  body { font: 16px/1.5 system-ui, sans-serif; margin: 16px; color: var(--text); background: #fff }
  main { max-width: 360px } h1 { font-size: 24px; line-height: 1.2; margin: 0 0 4px } .soft { color: var(--soft); margin: 0 0 16px }
  fieldset { border: 0; padding: 0; margin: 0 0 16px } legend { font-weight: 600; margin-bottom: 8px }
  .times { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px }
  .times button { font: inherit; min-height: 48px; border: 1.5px solid var(--line); border-radius: 8px; background: #fff; color: inherit }
  .times button[aria-pressed="true"] { border-color: var(--action); background: var(--tint); font-weight: 700 }
  .times button:disabled { text-decoration: line-through; color: var(--soft); background: #f1f3f6 }
  button:focus-visible { outline: 3px solid var(--action); outline-offset: 2px }
  .main { font: inherit; font-weight: 600; width: 100%; min-height: 48px; border: 0; border-radius: 8px; background: var(--action); color: #fff }
  #say { min-height: 48px; margin: 12px 0 }
</style>

<main>
  <h1>Book Dr Rao</h1>
  <p class="soft">Tuesday, 14 July. You can cancel for free.</p>
  <div id="groups"></div>
  <button class="main" id="book">Book this time</button>
  <div id="say" role="status"></div>
</main>

<script>
  const slots = { 'Evening': { '18:00': 1, '18:30': 1, '19:00': 0 }, 'Daytime': { '09:00': 1, '11:30': 1, '15:00': 1 } };
  const log = { start: performance.now(), presses: 0, changes: 0 };
  const say = document.getElementById('say'), book = document.getElementById('book');
  let chosen = null, booked = false;

  for (const [part, times] of Object.entries(slots)) {
    const set = document.createElement('fieldset');
    set.innerHTML = '<legend>' + part + '</legend><div class="times"></div>';
    for (const [time, free] of Object.entries(times)) {
      const b = document.createElement('button');
      b.textContent = time; b.disabled = !free; b.setAttribute('aria-pressed', 'false');
      if (!free) b.setAttribute('aria-label', time + ', taken');
      b.onclick = () => {
        if (booked) return;
        if (chosen && chosen !== time) log.changes++;
        chosen = time; say.textContent = '';
        document.querySelectorAll('.times button').forEach(x => x.setAttribute('aria-pressed', x === b));
        book.textContent = 'Book ' + time;                          // the button says what will happen
      };
      set.lastChild.append(b);
    }
    document.getElementById('groups').append(set);
  }

  book.onclick = () => {
    if (!chosen) { say.textContent = 'Please choose a time first.'; return; }
    booked = !booked;
    book.textContent = booked ? 'Undo' : 'Book ' + chosen;
    say.textContent = booked ? 'Booked for ' + chosen + '. We will remind you one day before.' : 'Cancelled. Nothing was booked.';
    if (booked) console.log('Seconds: ' + ((performance.now() - log.start) / 1000).toFixed(1) + ', presses: ' + log.presses + ', changes: ' + log.changes);
  };
  document.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') log.presses++; }, true);
</script>`,
    task: 'Challenge 1: let three people book a time, and write down seconds, presses and one comment each. Challenge 2: add a field for a short note to the doctor, with a label and a limit of 100 letters. Challenge 3: add dark mode with tokens. Master check: write the case on one page: problem, research, three ideas, test result, what you changed.',
    quiz: [['Why are the evening times at the top?', ['The alphabet', 'Research showed that this is what people need', 'They are shorter'], 1, 'The layout follows the need, not the clock.'],
      ['Why does the button say "Book 18:30"?', ['It is longer', 'It tells people exactly what will happen', 'It is a legal rule'], 1, 'That removes doubt just before the decision.'],
      ['What do employers want to see most in a portfolio?', ['Only final screens', 'How you think and what you learned', 'A long list of tools'], 1, 'The story from problem to result shows how you would work with them.']]
  });
})();
