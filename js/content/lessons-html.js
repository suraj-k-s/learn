// HTML: 4 lessons.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var firstPage = D(`
<!DOCTYPE html>
<html>
  <head>
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
    <p>This is my first web page.</p>
    <p>I am learning HTML on TechPath.</p>
  </body>
</html>`);

  var textLinks = D(`
<h1>My favourite places</h1>
<p>I <strong>love</strong> visiting the <em>mountains</em>.</p>
<p>Read more on <a href="https://en.wikipedia.org/wiki/Munnar">Wikipedia</a>.</p>

<img src="munnar.jpg" alt="Tea gardens on green hills in Munnar">`);

  var listsTables = D(`
<h2>Shopping list</h2>
<ul>
  <li>Rice</li>
  <li>Milk</li>
  <li>Bananas</li>
</ul>

<h2>Steps to cook rice</h2>
<ol>
  <li>Wash the rice</li>
  <li>Add two cups of water</li>
  <li>Cook for 15 minutes</li>
</ol>

<h2>My marks</h2>
<table border="1">
  <tr><th>Subject</th><th>Marks</th></tr>
  <tr><td>Maths</td><td>88</td></tr>
  <tr><td>Science</td><td>92</td></tr>
</table>`);

  var forms = D(`
<h2>Join the coding club</h2>
<form onsubmit="event.preventDefault(); document.getElementById('msg').textContent = 'Thanks, ' + document.getElementById('name').value + '!';">
  <p>
    <label for="name">Your name</label><br>
    <input id="name" type="text" required>
  </p>
  <p>
    <label for="email">Email</label><br>
    <input id="email" type="email" required>
  </p>
  <p>
    <label for="level">Your level</label><br>
    <select id="level">
      <option>Beginner</option>
      <option>Some experience</option>
    </select>
  </p>
  <p>
    <input id="agree" type="checkbox">
    <label for="agree">Send me the weekly tips</label>
  </p>
  <button>Join</button>
</form>
<p id="msg"></p>`);

  TP.lessons.push(
    {
      id: 'html-first-page', topic: 'html', title: 'Your first web page', minutes: 10, tags: 'tags elements head body structure',
      summary: 'HTML is the structure of every web page. You write tags like h1 and p to say what each piece of content is.',
      intro: `<p><b>HTML</b> (HyperText Markup Language) tells the browser <i>what</i> is on a page: this is a heading, this is a paragraph, this is a link. It does not calculate or decide; it describes content.</p>
<p>You write HTML with <b>tags</b>. Most come in pairs: an opening tag <code>&lt;p&gt;</code> and a closing tag <code>&lt;/p&gt;</code>. Everything from the opening to the closing tag is one <b>element</b>.</p>
<p>Every page has the same skeleton. <code>&lt;html&gt;</code> wraps everything, <code>&lt;head&gt;</code> holds information about the page such as its title, and <code>&lt;body&gt;</code> holds what people see.</p>`,
      example: { title: 'A letter', html: `<p>A letter has parts: the address at the top, a greeting, paragraphs and a signature. HTML labels the parts of a page the same way, so browsers, search engines and screen readers for blind users all know what each part is.</p>` },
      points: [
        'Tags come in pairs: <code>&lt;p&gt;</code> ... <code>&lt;/p&gt;</code>.',
        '<code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code> are headings, from biggest to smallest.',
        '<code>&lt;head&gt;</code> is information about the page; <code>&lt;body&gt;</code> is what people see.',
        'Save a file as <code>index.html</code> and open it in any browser to see it.'
      ],
      code: [{ lang: 'html', label: 'HTML', src: firstPage }],
      tryit: { lang: 'html', task: 'Change the heading to your name. Add an h2 that says "My hobbies" and a paragraph about one hobby.', starter: firstPage },
      quiz: [
        { q: 'What does HTML describe?', options: ['The colours of a page', 'The structure and content of a page', 'The server\'s address', 'Database tables'], answer: 1, why: 'HTML says what things are. CSS, the next step, controls how they look.' },
        { q: 'Which one is a closing tag?', options: ['<p>', '</p>', '<p/>', '(p)'], answer: 1, why: 'A closing tag has a slash after the <.' },
        { q: 'Where does the visible content go?', options: ['Inside <head>', 'Inside <body>', 'Inside <title>', 'Before <html>'], answer: 1, why: 'The body holds everything people see on the page.' }
      ]
    },
    {
      id: 'html-text-links', topic: 'html', title: 'Text, links and images', minutes: 10, tags: 'a href img alt strong em attributes',
      summary: 'Mark important words, link pages together with the a tag, and show pictures with the img tag.',
      intro: `<p>The web is a <i>web</i> because pages <b>link</b> to each other. The link tag is <code>&lt;a&gt;</code>, and its <code>href</code> <b>attribute</b> holds the address it goes to.</p>
<p>Attributes are extra details written inside the opening tag as <code>name="value"</code>.</p>
<p>Images use <code>&lt;img&gt;</code>, which has no closing tag. It needs <code>src</code> (where the picture file is) and <code>alt</code> (a description for people who cannot see it, and for when it fails to load).</p>
<p>For text, <code>&lt;strong&gt;</code> marks important words (shown bold) and <code>&lt;em&gt;</code> adds emphasis (shown italic).</p>`,
      example: { title: 'Doors between rooms', html: `<p>Each page is a room. Links are doors with a sign on them (the link text) and a room number behind them (the <code>href</code>). Alt text is like describing a painting to a friend over the phone.</p>` },
      points: [
        '<code>&lt;a href="..."&gt;</code> makes a link.',
        'Attributes add details to a tag: <code>name="value"</code>.',
        '<code>&lt;img src="..." alt="..."&gt;</code> shows a picture. Always write alt text.',
        'In the practice box the picture file does not exist, so the browser shows the alt text instead. That is exactly why alt text matters.'
      ],
      code: [{ lang: 'html', label: 'HTML', src: textLinks }],
      tryit: { lang: 'html', task: 'Add a link to your favourite website. Then change the image\'s alt text to describe a place you love.', starter: textLinks },
      quiz: [
        { q: 'Which attribute holds a link\'s address?', options: ['src', 'href', 'alt', 'link'], answer: 1, why: 'href means "hypertext reference": where the link goes.' },
        { q: 'Why write alt text on images?', options: ['It makes images load faster', 'It describes the image for blind users and when the image fails to load', 'It changes the image size', 'It is needed to make links work'], answer: 1, why: 'Screen readers read alt text aloud, and browsers show it when the image is missing.' },
        { q: 'How do you mark words as important?', options: ['<strong>', '<important>', '<big>', '<bold-text>'], answer: 0, why: 'strong means important; browsers show it in bold.' }
      ]
    },
    {
      id: 'html-lists-tables', topic: 'html', title: 'Lists and tables', minutes: 10, tags: 'ul ol li table tr td th',
      summary: 'Use lists for groups of items and tables for data in rows and columns.',
      intro: `<p>There are two kinds of lists. <code>&lt;ul&gt;</code> (unordered, with bullets) is for items in any order. <code>&lt;ol&gt;</code> (ordered, numbered) is for when order matters, like steps. Each item is an <code>&lt;li&gt;</code>.</p>
<p>Tables show data in rows and columns. <code>&lt;table&gt;</code> wraps it, <code>&lt;tr&gt;</code> is a row, <code>&lt;th&gt;</code> is a heading cell and <code>&lt;td&gt;</code> is a normal cell.</p>
<p>Use tables only for real data such as timetables, prices or marks, never to arrange a page. CSS does layout.</p>`,
      example: { title: 'A shopping list and a timetable', html: `<p>A shopping list is a <b>ul</b>: milk, eggs, rice in any order. A recipe's steps are an <b>ol</b>: order matters. A school timetable, with days across the top and periods down the side, is a <b>table</b>.</p>` },
      points: [
        '<code>&lt;ul&gt;</code> for bullets, <code>&lt;ol&gt;</code> for numbered steps, <code>&lt;li&gt;</code> for each item.',
        '<code>&lt;tr&gt;</code> is a row; <code>&lt;th&gt;</code> a heading cell; <code>&lt;td&gt;</code> a data cell.',
        'Tables are for data, not for page layout.'
      ],
      code: [{ lang: 'html', label: 'HTML', src: listsTables }],
      tryit: { lang: 'html', task: 'Add one more item to the shopping list, and add an English row with your own marks to the table.', starter: listsTables },
      quiz: [
        { q: 'The steps of a recipe should use...', options: ['<ul>', '<ol>', '<table>', '<img>'], answer: 1, why: 'Steps happen in order, so a numbered list fits.' },
        { q: 'What is <td>?', options: ['A table row', 'A normal table cell', 'A table heading', 'A list item'], answer: 1, why: 'td means table data: one cell.' },
        { q: 'Should you use a table to put a menu beside your content?', options: ['Yes, always', 'No: tables are for data, CSS is for layout', 'Only on phones', 'Only with images'], answer: 1, why: 'Layout tables break on phones and confuse screen readers.' }
      ]
    },
    {
      id: 'html-forms', topic: 'html', title: 'Forms and inputs', minutes: 12, tags: 'form input label button select checkbox',
      summary: 'Forms collect information from people: text boxes, checkboxes, dropdowns and buttons.',
      intro: `<p>Login boxes, search bars and sign-up pages are all <b>forms</b>. A <code>&lt;form&gt;</code> holds <b>inputs</b>:</p>
<ul><li><code>&lt;input type="text"&gt;</code> for words, <code>type="email"</code> for emails, <code>type="number"</code> for numbers, <code>type="checkbox"</code> for yes or no.</li>
<li><code>&lt;select&gt;</code> with <code>&lt;option&gt;</code> items for a dropdown.</li>
<li><code>&lt;button&gt;</code> to send the form.</li></ul>
<p>Every input needs a <code>&lt;label&gt;</code>. The label's <code>for</code> matches the input's <code>id</code>, so clicking the label selects the box and screen readers can read it.</p>
<p>The short <code>onsubmit="..."</code> part is JavaScript. It shows a thank-you message instead of sending the form anywhere. You will learn JavaScript soon.</p>`,
      example: { title: 'A paper form', html: `<p>A bank form has boxes with labels: name, phone, a tick box for "I agree", and a place to sign. HTML forms are the same, but the browser can also check them: an email box will not accept "hello" as an email address.</p>` },
      points: [
        'Pick the right <code>type</code>: text, email, number, checkbox, password.',
        'Connect each <code>&lt;label for="x"&gt;</code> to an input with <code>id="x"</code>.',
        '<code>required</code> stops the form until the box is filled.',
        'JavaScript or a server decides what happens with the answers.'
      ],
      code: [{ lang: 'html', label: 'HTML', src: forms }],
      tryit: { lang: 'html', task: 'Fill in the form and press Join. Then add an input for age with type="number" and its own label.', starter: forms },
      quiz: [
        { q: 'Which input type checks that the text looks like an email?', options: ['text', 'email', 'number', 'checkbox'], answer: 1, why: 'type="email" makes the browser check for an @ and a domain.' },
        { q: 'Why connect a <label> to an input?', options: ['It makes the input bigger', 'Clicking the label selects the input, and screen readers can read it', 'It sends the form', 'It is only decoration'], answer: 1, why: 'Labels make forms easier for everyone, especially on phones and with screen readers.' },
        { q: 'Which element makes a dropdown?', options: ['<select>', '<input type="drop">', '<list>', '<menu-box>'], answer: 0, why: 'select with option items makes a dropdown list.' }
      ]
    }
  );
})();
