// Start here: 5 lessons. Quiz text is plain text (escaped when shown); intro/example/points are HTML.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  TP.lessons.push(
    {
      id: 'start-computer', topic: 'start', title: 'What a computer really does', minutes: 8, tags: 'cpu ram memory storage input output hardware',
      summary: 'A computer takes input, follows instructions, remembers things and gives output. That is all, done very fast.',
      intro: `<p>Every computer, whether a phone, a laptop or a smart TV, does the same four jobs. It <b>takes input</b> (taps, keys, sound), <b>processes</b> it by following instructions, <b>stores</b> things in memory, and <b>gives output</b> (screen, sound, vibration).</p>
<p>The part that follows instructions is the <b>CPU</b>, or processor. It can only do tiny, simple things: add two numbers, compare two numbers, move a number. But it does billions of them every second, and that speed is what makes it look smart.</p>
<p>A <b>program</b> is a list of those instructions. When you write code, you are writing that list.</p>`,
      example: { title: 'A kitchen', html: `<p>The <b>recipe</b> is the program. The <b>cook</b> is the CPU, following each line in order. The <b>counter</b> is RAM: fast and close, but cleared when the kitchen closes. The <b>fridge</b> is storage: slower to reach, but food stays there overnight. Ingredients going in are input; the finished dish is output.</p>` },
      points: [
        'Input → process → output, with memory in between.',
        '<b>RAM</b> is short-term memory: fast, and emptied when the power goes off.',
        '<b>Storage</b> (SSD or disk) is long-term memory: your files and apps.',
        'A program is a list of very small, exact instructions.'
      ],
      code: [{ lang: 'python', label: 'Python', src: D(`
# Input: two numbers
price = 120
quantity = 3

# Process: the CPU multiplies them
total = price * quantity

# Output: show the result
print("Total to pay:", total)`), out: 'Total to pay: 360' }],
      tryit: { lang: 'python', task: 'Change the price and the quantity, then press Run. Then add a line that prints the total after a 10% discount (total * 0.9).', starter: D(`
price = 120
quantity = 3
total = price * quantity
print("Total to pay:", total)`) },
      quiz: [
        { q: 'Which part of a computer follows the instructions?', options: ['The screen', 'The CPU (processor)', 'The keyboard', 'The charger'], answer: 1, why: 'The CPU reads each instruction and carries it out, billions of times per second.' },
        { q: 'You switch off your laptop. What is lost?', options: ['Files saved on the disk', 'Things that were only in RAM', 'Installed apps', 'Your photos'], answer: 1, why: 'RAM is short-term memory and is cleared when power goes off. Storage keeps your files.' },
        { q: 'In the kitchen example, what is the recipe?', options: ['The program', 'The CPU', 'The output', 'The storage'], answer: 0, why: 'A recipe is a list of steps to follow, exactly like a program.' }
      ]
    },
    {
      id: 'start-internet', topic: 'start', title: 'How the internet works', minutes: 10, tags: 'dns ip server client http https url request response',
      summary: 'When you open a website, your device sends a request to another computer, a server, and the server sends the page back.',
      intro: `<p>The internet is millions of computers joined by cables, Wi-Fi and mobile towers, all following the same rules, called <b>protocols</b>, so they can talk to each other.</p>
<p>When you type <code>https://example.com</code>:</p>
<ol><li>Your device asks <b>DNS</b>, the internet's phone book, for the server's number: its <b>IP address</b>, such as 93.184.215.14.</li>
<li>Your browser sends a <b>request</b> to that server: "please send me the home page".</li>
<li>The server sends back a <b>response</b>: HTML, CSS, JavaScript and images.</li>
<li>Your browser reads them and draws the page.</li></ol>
<p>The device asking is the <b>client</b>. The computer answering is the <b>server</b>. Mobile apps work the same way: the app is the client.</p>`,
      example: { title: 'Posting a letter', html: `<p>You want a book from a library in another city. You look up the library's address (DNS), write a letter asking for the book (request), post it, and the library posts the book back (response). <b>HTTPS</b> is a sealed envelope: nobody on the way can read what is inside.</p>` },
      points: [
        'The client asks; the server answers.',
        'DNS turns names like <code>example.com</code> into IP addresses.',
        'A URL has parts: protocol, domain, path and sometimes a query.',
        'HTTPS means the trip is encrypted.'
      ],
      code: [{ lang: 'js', label: 'JavaScript', src: D(`
// A URL has parts. JavaScript can split it for us.
const address = new URL("https://shop.example.com/products/shoes?size=9");

console.log("Protocol:", address.protocol);
console.log("Domain:", address.hostname);
console.log("Path:", address.pathname);
console.log("Size asked for:", address.searchParams.get("size"));`), out: 'Protocol: https:\nDomain: shop.example.com\nPath: /products/shoes\nSize asked for: 9' }],
      tryit: { lang: 'js', task: 'Change the URL to a website you know, with a different path and query, and run it again.', starter: D(`
const address = new URL("https://shop.example.com/products/shoes?size=9");

console.log("Protocol:", address.protocol);
console.log("Domain:", address.hostname);
console.log("Path:", address.pathname);
console.log("Size asked for:", address.searchParams.get("size"));`) },
      quiz: [
        { q: 'What does DNS do?', options: ['Makes the internet faster', 'Turns a name like example.com into an IP address', 'Stores your passwords', 'Draws the web page'], answer: 1, why: 'DNS is like a phone book: you know the name, it finds the number.' },
        { q: 'You open a weather app and it shows today\'s forecast. The app is the...', options: ['Server', 'Client', 'DNS', 'Router'], answer: 1, why: 'The app asks for data, so it is the client. The weather company\'s computer is the server.' },
        { q: 'In https://site.com/about, what is /about?', options: ['The protocol', 'The domain', 'The path', 'The query'], answer: 2, why: 'The path says which page on that website you want.' }
      ]
    },
    {
      id: 'start-code', topic: 'start', title: 'What code is', minutes: 8, tags: 'programming language compiled interpreted machine code',
      summary: 'Code is instructions written in a language that both people and computers can understand. The big ideas are the same in every language.',
      intro: `<p>The CPU only understands <b>machine code</b>: long patterns of 1s and 0s. Writing that by hand is almost impossible, so people invented <b>programming languages</b>. They look a bit like English and maths, and a tool turns them into machine code.</p>
<p>There are two main ways that happens:</p>
<ul><li><b>Compiled</b> languages (C, Go, Swift) are translated all at once before running, like translating a whole book.</li>
<li><b>Interpreted</b> languages (Python, JavaScript) are translated while running, like a live interpreter at a meeting.</li></ul>
<p>Below, the same program is written in Python and in JavaScript. Look how similar they are.</p>`,
      example: { title: 'One recipe, many languages', html: `<p>A recipe for tea can be written in English, Hindi or Malayalam. The steps stay the same: boil water, add tea, add milk. Programming languages are like that. The ideas (steps, choices, repeats) stay the same; only the words change.</p>` },
      points: [
        'Computers run machine code: 1s and 0s.',
        'Programming languages are made for people to read and write.',
        '<b>Compiled</b>: translated before running. <b>Interpreted</b>: translated while running.',
        'Learn the ideas once, and switching languages gets easy.'
      ],
      code: [
        { lang: 'python', label: 'Python', src: D(`
name = "Asha"
print("Hello, " + name + "!")`), out: 'Hello, Asha!' },
        { lang: 'js', label: 'JavaScript', src: D(`
const name = "Asha";
console.log("Hello, " + name + "!");`), out: 'Hello, Asha!' }
      ],
      tryit: { lang: 'python', task: 'Change the name to yours. Then add a second line that prints the city you live in.', starter: D(`
name = "Asha"
print("Hello, " + name + "!")`) },
      quiz: [
        { q: 'Which language does the CPU understand directly?', options: ['Python', 'English', 'Machine code (1s and 0s)', 'JavaScript'], answer: 2, why: 'Every language is turned into machine code before the CPU can run it.' },
        { q: 'Python translates and runs your code while it runs. So Python is...', options: ['Compiled', 'Interpreted', 'Machine code', 'A database'], answer: 1, why: 'Interpreted languages are translated while they run.' },
        { q: 'Why does someone who knows Python learn JavaScript faster?', options: ['They are the same language', 'The big ideas are the same in every language', 'JavaScript is only for experts', 'They do not'], answer: 1, why: 'Steps, choices and repeats exist in every language. Only the words change.' }
      ]
    },
    {
      id: 'start-thinking', topic: 'start', title: 'Thinking like a programmer', minutes: 10, tags: 'algorithm pseudocode problem solving steps',
      summary: 'Programmers solve problems by breaking them into small, exact steps. That list of steps is called an algorithm.',
      intro: `<p>A computer does exactly what you say, nothing more. "Make tea" is too vague; you must say every step, in order. A clear list of steps that solves a problem is called an <b>algorithm</b>.</p>
<p>Programmers use three habits:</p>
<ol><li><b>Break it down.</b> Split a big problem into small pieces.</li>
<li><b>Find patterns.</b> If you do something many times, it is a repeat: a <b>loop</b>.</li>
<li><b>Be exact.</b> Decide what happens in every case, like "what if there is no milk?"</li></ol>
<p>Writing the steps in plain words first is called <b>pseudocode</b>. Good programmers do this before typing any code.</p>`,
      example: { title: 'Making tea', html: `<p>1. Fill the kettle. 2. Boil the water. 3. Put a tea bag in a cup. 4. Pour the water. 5. Wait 3 minutes. 6. If the person likes milk, add milk. 7. Remove the tea bag.</p><p>Step 6 is a <b>decision</b>. Making tea for three friends means repeating steps 3 to 7 three times: a <b>loop</b>.</p>` },
      points: [
        'An <b>algorithm</b> is an exact list of steps.',
        'Break big problems into small ones.',
        'Repeated steps become loops; choices become if-statements.',
        'Write pseudocode first, code second.'
      ],
      code: [{ lang: 'python', label: 'Python', src: D(`
# Algorithm: make tea for each friend
friends = ["Ravi", "Meera", "John"]
likes_milk = ["Meera"]

for friend in friends:
    print("Pour hot water for", friend)
    if friend in likes_milk:
        print("  Add milk for", friend)
    print("  Tea ready for", friend)`), out: 'Pour hot water for Ravi\n  Tea ready for Ravi\nPour hot water for Meera\n  Add milk for Meera\n  Tea ready for Meera\nPour hot water for John\n  Tea ready for John' }],
      tryit: { lang: 'python', task: 'Add your own name to friends, and add someone to likes_milk. Run it and check that the output follows your steps.', starter: D(`
friends = ["Ravi", "Meera", "John"]
likes_milk = ["Meera"]

for friend in friends:
    print("Pour hot water for", friend)
    if friend in likes_milk:
        print("  Add milk for", friend)
    print("  Tea ready for", friend)`) },
      quiz: [
        { q: 'What is an algorithm?', options: ['A type of computer', 'An exact list of steps that solves a problem', 'A programming language', 'A mistake in code'], answer: 1, why: 'Algorithms are step-by-step plans. Code is how we write them for a computer.' },
        { q: 'Making 5 cups of tea, you repeat the same steps. In code, a repeat is called a...', options: ['loop', 'variable', 'server', 'comment'], answer: 0, why: 'Loops repeat steps for each item or while something is true.' },
        { q: 'Why write pseudocode first?', options: ['Computers run pseudocode', 'You plan the steps in plain words before worrying about code', 'It is required by law', 'It makes code slower'], answer: 1, why: 'Planning in plain words lets you get the logic right before the details of a language.' }
      ]
    },
    {
      id: 'start-logic', topic: 'start', title: 'The four building blocks', minutes: 12, tags: 'variables conditions if else loops functions logic',
      summary: 'Variables, decisions, loops and functions. Every program in every language is built from these four ideas.',
      intro: `<p>These four blocks appear in every language you will ever learn:</p>
<ul><li><b>Variables</b> store a value with a name: <code>age = 20</code>. Think of a labelled box.</li>
<li><b>Decisions</b> (if / else) choose what to do: <i>if</i> it rains, take an umbrella, <i>else</i> wear sunglasses.</li>
<li><b>Loops</b> repeat: do this for every item, or while something is true.</li>
<li><b>Functions</b> are named mini-programs you can reuse: write once, use many times.</li></ul>
<p>Find each block in the code below, then change it and see what happens. After this lesson you are ready to pick a path.</p>`,
      example: { title: 'A school morning', html: `<p>Your bag holds things with labels: lunchbox, books (<b>variables</b>). If it is Monday, pack sports shoes (<b>decision</b>). For every class today, pack the right book (<b>loop</b>). "Get ready for school" is one name for all those steps, done every morning (<b>function</b>).</p>` },
      points: [
        '<b>Variable</b>: a name for a value.',
        '<b>Decision</b>: run code only if a condition is true.',
        '<b>Loop</b>: repeat code for each item or while a condition holds.',
        '<b>Function</b>: a named, reusable group of steps.'
      ],
      code: [{ lang: 'python', label: 'Python', src: D(`
# 1. Variables
name = "Kiran"
marks = [72, 45, 88, 91]

# 4. A function: a reusable mini-program
def grade(mark):
    # 2. Decisions
    if mark >= 80:
        return "Excellent"
    elif mark >= 50:
        return "Pass"
    else:
        return "Try again"

# 3. A loop: repeat for every mark
print("Report for", name)
for mark in marks:
    print(mark, "->", grade(mark))`), out: 'Report for Kiran\n72 -> Pass\n45 -> Try again\n88 -> Excellent\n91 -> Excellent' }],
      tryit: { lang: 'python', task: 'Add a new grade: marks of 90 or more should print "Topper". Hint: put the new check first, before the 80 check.', starter: D(`
name = "Kiran"
marks = [72, 45, 88, 91]

def grade(mark):
    if mark >= 80:
        return "Excellent"
    elif mark >= 50:
        return "Pass"
    else:
        return "Try again"

print("Report for", name)
for mark in marks:
    print(mark, "->", grade(mark))`) },
      quiz: [
        { q: 'In age = 20, what is age?', options: ['A loop', 'A variable', 'A function', 'A decision'], answer: 1, why: 'age is a name that holds the value 20.' },
        { q: 'You need to print every name in a list of 100 names. Which block do you use?', options: ['A loop', 'A decision', 'Only a variable', 'Nothing'], answer: 0, why: 'A loop repeats the print for every name, so you write it once.' },
        { q: 'Why do programmers use functions?', options: ['To make code slower', 'To name a group of steps and reuse it', 'To store one number', 'To connect to the internet'], answer: 1, why: 'Functions avoid repeating code and give each job a clear name.' }
      ]
    }
  );
})();
