// JavaScript: 5 lessons. Code inside template literals escapes backticks (\`) and \${ for JS template strings.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var basics = D(`
const name = "Meera";
let age = 20;
const isStudent = true;

console.log(name);
console.log(age + 1);          // maths works on numbers
console.log(\`\${name} is \${age} years old.\`);

age = age + 1;                  // let can change
console.log("Next year:", age);
console.log("Student?", isStudent);`);

  var decisions = D(`
const temperature = 34;

if (temperature > 30) {
  console.log("Hot day: drink water!");
} else if (temperature > 20) {
  console.log("Nice weather.");
} else {
  console.log("Take a jacket.");
}

// Times table of 7
for (let i = 1; i <= 5; i++) {
  console.log(\`7 x \${i} = \${7 * i}\`);
}`);

  var functions = D(`
function greet(name) {
  return \`Hello, \${name}!\`;
}

function priceWithTax(price, taxPercent) {
  const tax = price * taxPercent / 100;
  return price + tax;
}

const isAdult = (age) => age >= 18;

console.log(greet("Ravi"));
console.log(greet("Anu"));
console.log(priceWithTax(500, 18));
console.log(isAdult(16), isAdult(30));`);

  var arrays = D(`
const products = [
  { name: "Pen", price: 10 },
  { name: "Notebook", price: 60 },
  { name: "Bag", price: 750 },
];

console.log("First product:", products[0].name);
console.log("How many:", products.length);

products.forEach((p) => {
  console.log(\`\${p.name} costs Rs \${p.price}\`);
});

const cheap = products.filter((p) => p.price < 100);
console.log("Cheap items:", cheap.map((p) => p.name));`);

  var dom = D(`
<h2>Water tracker</h2>
<p>Glasses today: <strong id="count">0</strong></p>
<button id="add">+ 1 glass</button>
<button id="reset">Reset</button>
<p id="msg"></p>

<script>
  let glasses = 0;
  const count = document.querySelector("#count");
  const msg = document.querySelector("#msg");

  document.querySelector("#add").addEventListener("click", () => {
    glasses = glasses + 1;
    count.textContent = glasses;
    if (glasses >= 8) {
      msg.textContent = "Goal reached. Well done!";
    }
  });

  document.querySelector("#reset").addEventListener("click", () => {
    glasses = 0;
    count.textContent = glasses;
    msg.textContent = "";
  });
</script>`);

  TP.lessons.push(
    {
      id: 'js-basics', topic: 'javascript', title: 'JavaScript basics: values and variables', minutes: 12, tags: 'let const string number boolean console.log template',
      summary: 'JavaScript makes pages interactive. Start with values (numbers, text, true or false), variables and console.log.',
      intro: `<p><b>JavaScript</b> is the programming language of the web. Every browser runs it, and it also runs servers (Node.js) and mobile apps.</p>
<p>Store values in variables with <code>let</code> (can change) or <code>const</code> (will not change):</p>
<ul><li><b>Numbers</b>: <code>let age = 21;</code></li>
<li><b>Strings</b> (text) in quotes: <code>const city = "Kochi";</code></li>
<li><b>Booleans</b>: <code>true</code> or <code>false</code>.</li></ul>
<p><code>console.log()</code> prints a value so you can see it. Programmers use it all the time to check what their code is doing.</p>
<p>Template strings use backticks and let you mix text and values: <code>&#96;I am &#36;{age}&#96;</code>.</p>`,
      example: { title: 'Labelled jars', html: `<p>A kitchen has jars labelled Sugar, Salt and Rice. The label is the variable name and what is inside is the value. <code>const</code> is a jar glued shut; <code>let</code> is a jar you can refill.</p>` },
      points: [
        'Use <code>const</code> by default, and <code>let</code> when the value must change.',
        'Text goes in quotes; numbers do not.',
        '<code>console.log()</code> is your window into what the code is doing.',
        'Lines starting with <code>//</code> are comments for humans.'
      ],
      code: [{ lang: 'js', label: 'JavaScript', src: basics, out: 'Meera\n21\nMeera is 20 years old.\nNext year: 21\nStudent? true' }],
      tryit: { lang: 'js', task: 'Make a variable for your favourite food and print a sentence like "Meera loves dosa" with a template string. Then try changing a const and read the error.', starter: basics },
      quiz: [
        { q: 'Which keyword makes a variable you can change later?', options: ['const', 'let', 'print', 'fixed'], answer: 1, why: 'let can be reassigned; const cannot.' },
        { q: 'What does console.log("5" + 5) print?', options: ['10', '55', 'An error', '5 + 5'], answer: 1, why: 'When one side is text, + joins them as text. This surprises many beginners.' },
        { q: 'What is true in JavaScript?', options: ['A string', 'A boolean value', 'A number', 'A function'], answer: 1, why: 'Booleans are just true or false.' }
      ]
    },
    {
      id: 'js-decisions-loops', topic: 'javascript', title: 'Decisions and loops', minutes: 12, tags: 'if else for while comparison',
      summary: 'Use if and else to choose, and for loops to repeat. Together they give your programs real logic.',
      intro: `<p><b>if / else</b> runs code only when a condition is true. Compare values with <code>===</code> (equal), <code>!==</code> (not equal), <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code> and <code>&lt;=</code>. Combine conditions with <code>&amp;&amp;</code> (and) and <code>||</code> (or).</p>
<p>A <b>for loop</b> repeats. <code>for (let i = 1; i &lt;= 5; i++)</code> means: start i at 1, keep going while i is at most 5, and add 1 to i after each round.</p>
<p>A <b>while loop</b> repeats as long as a condition stays true. Make sure it becomes false at some point, or it runs forever.</p>`,
      example: { title: 'Traffic lights and roll call', html: `<p>If the light is red, stop. Else if it is yellow, slow down. Else, go. That is a decision. A loop is a teacher calling the roll: for each student in the register, say their name.</p>` },
      points: [
        'Use <code>===</code> to compare. A single <code>=</code> stores a value.',
        '<code>else if</code> lets you check several conditions in order.',
        'A for loop has three parts: start, condition, step.'
      ],
      code: [{ lang: 'js', label: 'JavaScript', src: decisions, out: 'Hot day: drink water!\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35' }],
      tryit: { lang: 'js', task: 'Change temperature to 15, then to 25, running each time. Then make the loop print the 9 times table up to 10.', starter: decisions },
      quiz: [
        { q: 'Which checks if two values are equal in JavaScript?', options: ['=', '===', '=>', '!='], answer: 1, why: 'One = stores a value. Three === compare.' },
        { q: 'How many times does for (let i = 0; i < 3; i++) run?', options: ['2', '3', '4', 'Forever'], answer: 1, why: 'i is 0, 1 and 2. Then 3 < 3 is false, so it stops.' },
        { q: 'What happens if a while loop\'s condition never becomes false?', options: ['It stops after 10 rounds', 'It runs forever and freezes the page', 'It is skipped', 'It prints a warning and stops'], answer: 1, why: 'This is called an infinite loop. Always make sure the condition can change.' }
      ]
    },
    {
      id: 'js-functions', topic: 'javascript', title: 'Functions: reusable code', minutes: 12, tags: 'function return parameter arrow',
      summary: 'A function is a named block of code. Give it inputs (parameters), it does its job and can return a result.',
      intro: `<p>Instead of writing the same code again and again, put it in a <b>function</b> and call it by name.</p>
<p>A function can take <b>parameters</b> (inputs) and <b>return</b> a result. <code>return</code> sends a value back and ends the function.</p>
<p>There is also a short form called an <b>arrow function</b>: <code>const double = (n) =&gt; n * 2;</code>. You will see both styles in real code.</p>
<p>Good functions do <b>one job</b> and have a clear name, like <code>calculateTotal</code> or <code>isAdult</code>.</p>`,
      example: { title: 'A juice machine', html: `<p>Put in fruit (the parameter), press the button (call the function), get juice (the return value). You do not need to know what happens inside each time. The same machine works for mango, orange or apple.</p>` },
      points: [
        'Define once, call many times.',
        'Parameters are the inputs; <code>return</code> gives back the output.',
        'Arrow functions are a shorter way to write small functions.'
      ],
      code: [{ lang: 'js', label: 'JavaScript', src: functions, out: 'Hello, Ravi!\nHello, Anu!\n590\nfalse true' }],
      tryit: { lang: 'js', task: 'Write a function area(width, height) that returns width * height, and print area(5, 3).', starter: functions },
      quiz: [
        { q: 'What does return do?', options: ['Prints a value', 'Sends a value back from the function and ends it', 'Restarts the function', 'Deletes the function'], answer: 1, why: 'Use console.log to print; use return to give a result back to the caller.' },
        { q: 'In function add(a, b), what are a and b?', options: ['Return values', 'Parameters (inputs)', 'Loops', 'Strings only'], answer: 1, why: 'Parameters are placeholders for the values you pass in.' },
        { q: 'What does priceWithTax(100, 10) return?', options: ['10', '100', '110', '1000'], answer: 2, why: 'Tax is 100 x 10 / 100 = 10, and 100 + 10 = 110.' }
      ]
    },
    {
      id: 'js-arrays-objects', topic: 'javascript', title: 'Arrays and objects', minutes: 14, tags: 'array object forEach filter map list',
      summary: 'Arrays hold lists of values. Objects hold related details with names. Together they describe almost any data.',
      intro: `<p>An <b>array</b> is an ordered list in square brackets: <code>const fruits = ["mango", "banana"];</code>. Items are numbered from <b>0</b>, so <code>fruits[0]</code> is "mango". <code>fruits.length</code> tells how many there are, and <code>fruits.push("apple")</code> adds one at the end.</p>
<p>An <b>object</b> groups details about one thing, each with a name called a <b>key</b>: <code>const user = { name: "Ravi", age: 22 };</code>. Read a detail with <code>user.name</code>.</p>
<p>Real apps use arrays of objects everywhere, like a list of products, each with a name and a price. Arrays have handy methods: <code>forEach</code> runs code for each item, <code>filter</code> keeps the items that pass a test, and <code>map</code> makes a new array from each item.</p>`,
      example: { title: 'A class register', html: `<p>The register is an array: student 1, student 2, student 3, in order. Each student's ID card is an object: name, roll number, blood group. The whole register is an array of objects.</p>` },
      points: [
        'Arrays start counting at 0.',
        'Objects use <code>key: value</code> pairs; read them with a dot.',
        '<code>forEach</code> loops, <code>filter</code> picks, <code>map</code> transforms.'
      ],
      code: [{ lang: 'js', label: 'JavaScript', src: arrays, out: 'First product: Pen\nHow many: 3\nPen costs Rs 10\nNotebook costs Rs 60\nBag costs Rs 750\nCheap items: ["Pen","Notebook"]' }],
      tryit: { lang: 'js', task: 'Add a new product { name: "Water bottle", price: 150 }. Then change the filter to find items that cost more than 50.', starter: arrays },
      quiz: [
        { q: 'What is fruits[0] when fruits = ["mango", "banana"]?', options: ['banana', 'mango', 'undefined', '0'], answer: 1, why: 'Counting starts at 0, so index 0 is the first item.' },
        { q: 'How do you read the age from const user = { name: "Ravi", age: 22 }?', options: ['user[age]', 'user.age', 'age.user', 'user->age'], answer: 1, why: 'Use a dot and the key name.' },
        { q: 'Which method keeps only the items that pass a test?', options: ['map', 'filter', 'push', 'length'], answer: 1, why: 'filter returns a new array with only the matching items.' }
      ]
    },
    {
      id: 'js-dom', topic: 'javascript', title: 'Changing the page with JavaScript', minutes: 14, tags: 'dom document querySelector event click addEventListener textContent',
      summary: 'The DOM is the browser\'s live model of the page. JavaScript can find elements, change them and react to clicks.',
      intro: `<p>When the browser reads HTML, it builds the <b>DOM</b> (Document Object Model): a tree of objects, one for each element. JavaScript can change that tree, and the page updates instantly.</p>
<ul><li>Find an element: <code>document.querySelector("#count")</code> (it uses CSS selectors).</li>
<li>Change its text: <code>el.textContent = "Hi"</code>.</li>
<li>Change its style or class: <code>el.classList.add("done")</code>.</li>
<li>React to the user: <code>button.addEventListener("click", () =&gt; { ... })</code>.</li></ul>
<p>This is how every interactive page works: likes, carts, menus and games.</p>`,
      example: { title: 'A TV remote', html: `<p>The page is a TV and JavaScript is the remote. Press a button (an event) and the channel or volume (the content) changes while you watch.</p>` },
      points: [
        '<code>querySelector</code> finds elements with CSS selectors.',
        'Change <code>textContent</code> to update what people see.',
        '<code>addEventListener("click", ...)</code> runs code when something is clicked.'
      ],
      code: [{ lang: 'html', label: 'HTML and JavaScript', src: dom }],
      tryit: { lang: 'html', task: 'Click the buttons. Then add a "- 1 glass" button that lowers the count, but never below 0.', starter: dom },
      quiz: [
        { q: 'What is the DOM?', options: ['A database', 'The browser\'s live model of the page, which JavaScript can change', 'A CSS file', 'A type of server'], answer: 1, why: 'Change the DOM and the page on screen changes with it.' },
        { q: 'Which line runs code when a button is clicked?', options: ['button.addEventListener("click", ...)', 'button.onhover()', 'click(button)', 'button.style = click'], answer: 0, why: 'addEventListener connects an event, like a click, to your function.' },
        { q: 'What does el.textContent = "Hi" do?', options: ['Deletes el', 'Changes the text inside el to Hi', 'Prints Hi in the console', 'Changes the colour'], answer: 1, why: 'textContent is the text inside an element.' }
      ]
    }
  );
})();
