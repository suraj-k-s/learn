// CSS: 4 lessons. Practice code is a full HTML snippet with a style tag.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var basics = D(`
<style>
  body {
    font-family: Arial, sans-serif;
    background: #f4f8ff;
  }
  h1 {
    color: #1a3d8f;
  }
  .note {
    background: #fff3c4;
    padding: 10px;
    border-radius: 8px;
  }
</style>

<h1>My study notes</h1>
<p>CSS changes how things look.</p>
<p class="note">Remember: classes start with a dot in CSS.</p>
<p class="note">You can reuse a class many times.</p>`);

  var box = D(`
<style>
  * { box-sizing: border-box; }
  .card {
    width: 260px;
    padding: 20px;
    border: 4px solid #2b6cf0;
    margin: 20px;
    background: #eef3ff;
  }
</style>

<div class="card">I have padding inside and margin outside.</div>
<div class="card">Me too. The margin keeps us apart.</div>`);

  var flex = D(`
<style>
  .menu {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 12px;
    background: #111;
  }
  .menu a {
    color: white;
    text-decoration: none;
    padding: 8px 12px;
    background: #333;
    border-radius: 6px;
  }
</style>

<nav class="menu">
  <a href="#">Home</a>
  <a href="#">Lessons</a>
  <a href="#">About</a>
</nav>`);

  var responsive = D(`
<style>
  .cards {
    display: flex;
    gap: 12px;
  }
  .card {
    flex: 1;
    padding: 16px;
    background: #e8f7ee;
    border-radius: 8px;
  }
  /* On small screens: one card per line */
  @media (max-width: 500px) {
    .cards {
      flex-direction: column;
    }
  }
</style>

<div class="cards">
  <div class="card">HTML</div>
  <div class="card">CSS</div>
  <div class="card">JavaScript</div>
</div>`);

  TP.lessons.push(
    {
      id: 'css-basics', topic: 'css', title: 'CSS: making it look good', minutes: 10, tags: 'selector class id color font style',
      summary: 'CSS controls how HTML looks: colours, fonts and sizes. You pick elements with selectors and give them rules.',
      intro: `<p><b>CSS</b> (Cascading Style Sheets) is the design layer of the web. A CSS <b>rule</b> has a <b>selector</b> (which elements) and <b>declarations</b> (what to change). <code>h1 { color: navy; }</code> means: find every h1 and make its text navy.</p>
<p>Three common selectors:</p>
<ul><li><code>p</code> selects every paragraph (element selector).</li>
<li><code>.note</code> selects every element with <code>class="note"</code> (class selector, reusable).</li>
<li><code>#top</code> selects the one element with <code>id="top"</code>.</li></ul>
<p>You can put CSS in a <code>&lt;style&gt;</code> tag, as here, or in a separate <code>.css</code> file, which is best for real websites.</p>`,
      example: { title: 'Clothes for a page', html: `<p>HTML is the body; CSS is the clothes. Same person, different outfit: same HTML, different CSS. A class is like a school uniform: everyone wearing the class "note" looks the same.</p>` },
      points: [
        'A rule is <code>selector { property: value; }</code>.',
        'Class selectors start with a dot: <code>.note</code>. ID selectors start with <code>#</code>.',
        'Colours can be words (<code>green</code>) or codes (<code>#1f7a4d</code>).',
        'Use a separate .css file for real sites so every page shares one style.'
      ],
      code: [{ lang: 'html', label: 'HTML and CSS', src: basics }],
      tryit: { lang: 'html', task: 'Change the h1 colour to green (try the word green, or #1f7a4d). Then make .note text bold with font-weight: bold;', starter: basics },
      quiz: [
        { q: 'How do you select elements with class="card" in CSS?', options: ['card', '#card', '.card', '<card>'], answer: 2, why: 'A dot means class. # means id.' },
        { q: 'What does color: red; change?', options: ['The background', 'The text colour', 'The border', 'The font'], answer: 1, why: 'color is the text colour. background changes the background.' },
        { q: 'Where is the best place for CSS on a big website?', options: ['In a separate .css file', 'In the URL', 'Inside every tag', 'In the database'], answer: 0, why: 'One shared file keeps the design consistent and easy to change.' }
      ]
    },
    {
      id: 'css-box-model', topic: 'css', title: 'The box model: spacing', minutes: 10, tags: 'padding margin border box-sizing width',
      summary: 'Every element is a box with content, padding, border and margin. Master these four and layouts get easy.',
      intro: `<p>To the browser, everything is a rectangular box. From the inside out:</p>
<ol><li><b>Content</b>: the text or image.</li>
<li><b>Padding</b>: space inside the box, around the content.</li>
<li><b>Border</b>: the line around the padding.</li>
<li><b>Margin</b>: space outside the box that pushes other boxes away.</li></ol>
<p>Add <code>box-sizing: border-box;</code> so the width you set includes the padding and border. Sizes become predictable, which is why most developers use it everywhere.</p>`,
      example: { title: 'A framed photo', html: `<p>The photo is the content. The white card around it inside the frame is the padding. The wooden frame is the border. The gap between this frame and the next one on the wall is the margin.</p>` },
      points: [
        'Inside to outside: content, padding, border, margin.',
        'Padding is inside the border; margin is outside it.',
        '<code>box-sizing: border-box</code> makes width include padding and border.'
      ],
      code: [{ lang: 'html', label: 'HTML and CSS', src: box }],
      tryit: { lang: 'html', task: 'Change the padding to 40px and watch the text move inward. Then set margin to 0 and see the boxes touch.', starter: box },
      quiz: [
        { q: 'Space inside the border, around the content, is...', options: ['margin', 'padding', 'border', 'content'], answer: 1, why: 'Padding sits between the content and the border.' },
        { q: 'Space outside the box that pushes other boxes away is...', options: ['margin', 'padding', 'width', 'color'], answer: 0, why: 'Margin is the outside gap.' },
        { q: 'What does box-sizing: border-box do?', options: ['Removes borders', 'Makes width include padding and border', 'Adds a shadow', 'Centres the box'], answer: 1, why: 'A 260px box stays 260px wide, however much padding you add.' }
      ]
    },
    {
      id: 'css-flexbox', topic: 'css', title: 'Flexbox: things side by side', minutes: 12, tags: 'flex layout justify-content align-items gap row column',
      summary: 'Flexbox lines up boxes in a row or a column, spaces them out and centres them with a few lines of CSS.',
      intro: `<p>Put <code>display: flex;</code> on a parent element and its children line up in a row. Then:</p>
<ul><li><code>justify-content</code> spreads them along the row: <code>flex-start</code>, <code>center</code>, <code>space-between</code>.</li>
<li><code>align-items</code> lines them up across: <code>center</code> centres them vertically.</li>
<li><code>gap</code> adds space between them.</li>
<li><code>flex-direction: column;</code> stacks them instead.</li>
<li><code>flex-wrap: wrap;</code> lets them move to a new line on small screens.</li></ul>
<p>Menus, rows of cards and centring something in a box are all flexbox jobs.</p>`,
      example: { title: 'Books on a shelf', html: `<p>The shelf is the flex parent and the books are its children. You can push them all to the left, centre them, or spread them out with equal gaps. Turn the shelf on its side and they stack: that is <code>flex-direction: column</code>.</p>` },
      points: [
        '<code>display: flex</code> goes on the parent, not the children.',
        '<code>justify-content</code> works along the main direction; <code>align-items</code> works across it.',
        '<code>gap</code> is the easiest way to space items.'
      ],
      code: [{ lang: 'html', label: 'HTML and CSS', src: flex }],
      tryit: { lang: 'html', task: 'Change justify-content to center, then to flex-end. Then add flex-direction: column; to .menu and watch the links stack.', starter: flex },
      quiz: [
        { q: 'Which line turns on flexbox?', options: ['display: flex;', 'flex: on;', 'position: flex;', 'layout: row;'], answer: 0, why: 'display: flex makes an element a flex container.' },
        { q: 'To spread items with equal space between them, use...', options: ['justify-content: space-between;', 'align-items: start;', 'gap: none;', 'flex-wrap: nowrap;'], answer: 0, why: 'space-between puts the first item at the start, the last at the end and equal gaps between.' },
        { q: 'How do you stack flex items vertically?', options: ['flex-direction: column;', 'justify-content: column;', 'display: block-flex;', 'align-items: stack;'], answer: 0, why: 'flex-direction changes the main direction from row to column.' }
      ]
    },
    {
      id: 'css-responsive', topic: 'css', title: 'Responsive design: phones and laptops', minutes: 12, tags: 'media query mobile responsive viewport',
      summary: 'One website should look good on every screen. Media queries change the CSS when the screen is small.',
      intro: `<p>Most people visit websites on phones. A <b>responsive</b> site changes its layout to fit the screen.</p>
<ol><li>Add the viewport tag in the head: <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code>. Without it, phones show a tiny, zoomed-out page.</li>
<li>Use flexible sizes: <code>max-width: 100%</code>, percentages and <code>flex-wrap</code>.</li>
<li>Use <b>media queries</b> to change rules at a certain width. <code>@media (max-width: 600px) { ... }</code> applies only on screens 600px wide or less.</li></ol>`,
      example: { title: 'Water in a glass', html: `<p>Water takes the shape of any glass. A responsive page takes the shape of any screen: three columns on a laptop, one column on a phone.</p>` },
      points: [
        'Always add the viewport meta tag.',
        '<code>@media (max-width: 600px)</code> means "only on screens up to 600px wide".',
        'On phones, stack things in one column instead of shrinking them.',
        'In the practice box, change 500px to 2000px to see the phone layout on a big screen.'
      ],
      code: [{ lang: 'html', label: 'HTML and CSS', src: responsive }],
      tryit: { lang: 'html', task: 'Change max-width: 500px to max-width: 2000px and press Run: now the phone layout shows even on a big screen.', starter: responsive },
      quiz: [
        { q: 'What does @media (max-width: 600px) mean?', options: ['Only on screens 600px wide or less', 'Only on screens wider than 600px', 'Make the page 600px wide', 'Hide the page'], answer: 0, why: 'max-width means "up to this width".' },
        { q: 'Why add the viewport meta tag?', options: ['For colours', 'So phones show the page at the right size instead of zoomed out', 'For adverts', 'To load faster'], answer: 1, why: 'Without it, phones pretend to be a wide desktop screen.' },
        { q: 'A good phone layout for three cards side by side is usually to...', options: ['make the cards tiny', 'stack them in one column', 'hide two cards', 'make the text smaller'], answer: 1, why: 'Stacking keeps text readable and buttons big enough to tap.' }
      ]
    }
  );
})();
