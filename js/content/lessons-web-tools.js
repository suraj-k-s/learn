// Web path, steps 4 to 9: Git, TypeScript, React, Backend and Deploy (5 lessons).
// Git output comes from a real run (only the folder path and commit codes differ per computer).
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  // ---------- Git ----------
  var gitFirst = D(`
# One-time setup on a new computer
git config --global user.name "Riya Menon"
git config --global user.email "riya@example.com"
git config --global init.defaultBranch main

# Start tracking your project folder
cd portfolio
git init

# Save a snapshot (a commit) with a message
git add index.html
git commit -m "Add home page"`);

  var gitFirstOut = D(`
Initialized empty Git repository in /home/riya/portfolio/.git/
[main (root-commit) 03e1600] Add home page
 1 file changed, 11 insertions(+)
 create mode 100644 index.html`);

  var gitDaily = D(`
# You edited index.html and made style.css. What changed?
git status

# Pick everything, save it, then look at the history
git add .
git commit -m "Add styles and an email link"
git log --oneline`);

  var gitDailyOut = D(`
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   index.html

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	style.css

no changes added to commit (use "git add" and/or "git commit -a")

[main c71bd43] Add styles and an email link
 2 files changed, 2 insertions(+), 1 deletion(-)
 create mode 100644 style.css

c71bd43 (HEAD -> main) Add styles and an email link
03e1600 Add home page`);

  var gitBranch = D(`
# Try an idea on its own branch
git switch -c dark-mode

# ...edit style.css, then save it on this branch
git commit -am "Add dark mode"

# Happy with it? Go back to main and bring the idea in
git switch main
git merge dark-mode`);

  var gitBranchOut = D(`
Switched to a new branch 'dark-mode'
[dark-mode d8a3b3f] Add dark mode
 1 file changed, 1 insertion(+)
Switched to branch 'main'
Updating c71bd43..d8a3b3f
Fast-forward
 style.css | 1 +
 1 file changed, 1 insertion(+)`);

  var gitHub = D(`
# Once: connect your folder to an empty repository on GitHub
git remote add origin https://github.com/riya/portfolio.git
git push -u origin main

# After that, every time you commit
git push`);

  // ---------- TypeScript ----------
  var tsTypes = D(`
type Student = {
  name: string;
  marks: number;
  city?: string; // ? means optional
};

function grade(s: Student): string {
  return s.marks >= 50 ? s.name + " passed" : s.name + " needs help";
}

const anu: Student = { name: "Anu", marks: 88 };
console.log(grade(anu));

console.log(grade({ name: "Ravi", marks: "seventy" }));`);

  var tsInfer = D(`
let city = "Kochi";     // TypeScript works out the type: string
city = 42;              // mistake!

type Size = "small" | "medium" | "large";
let tea: Size = "medium";
tea = "huge";           // mistake!`);

  // ---------- React ----------
  var reactJsx = D(`
import { useState } from "react";

// A component: a function that returns a piece of the screen
function Course({ name, minutes }) {
  return <li>{name}: {minutes} min</li>;
}

export default function App() {
  const [likes, setLikes] = useState(0); // state: data that changes

  return (
    <div>
      <h1>My courses</h1>
      <ul>
        <Course name="HTML" minutes={40} />
        <Course name="CSS" minutes={45} />
      </ul>
      <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>
    </div>
  );
}`);

  var reactPlain = D(`
<div id="app"></div>

<script>
  // State: the data that can change
  let likes = 0;
  const courses = [
    { name: "HTML", minutes: 40 },
    { name: "CSS", minutes: 45 }
  ];

  // A component: a function that turns data (props) into HTML
  function Course(props) {
    return \`<li>\${props.name}: \${props.minutes} min</li>\`;
  }

  // The App component is built from smaller components
  function App() {
    return \`
      <h1>My courses</h1>
      <ul>\${courses.map(Course).join("")}</ul>
      <button id="like">Like (\${likes})</button>\`;
  }

  // Draw the screen from the current state
  function render() {
    document.getElementById("app").innerHTML = App();
    document.getElementById("like").onclick = function () {
      likes = likes + 1; // 1. change the state
      render();          // 2. draw again (React's setLikes does both)
    };
  }

  render();
</script>`);

  // ---------- Backend ----------
  var express = D(`
const express = require("express");
const app = express();
app.use(express.json()); // read JSON sent by the browser

const courses = [
  { id: 1, name: "HTML" },
  { id: 2, name: "CSS" }
];

// GET /api/courses: send the list
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// POST /api/courses: check the data, then add a course
app.post("/api/courses", (req, res) => {
  const name = req.body.name;
  if (!name) {
    return res.status(400).json({ error: "name is required" });
  }
  const course = { id: courses.length + 1, name: name };
  courses.push(course);
  res.status(201).json(course);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));`);

  var fakeServer = D(`
// A tiny pretend server: the same idea as Express, without the network.
const courses = [
  { id: 1, name: "HTML" },
  { id: 2, name: "CSS" }
];

function handle(req) {
  if (req.method === "GET" && req.path === "/api/courses") {
    return { status: 200, body: courses };
  }
  if (req.method === "POST" && req.path === "/api/courses") {
    if (!req.body || !req.body.name) {
      return { status: 400, body: { error: "name is required" } };
    }
    const course = { id: courses.length + 1, name: req.body.name };
    courses.push(course);
    return { status: 201, body: course };
  }
  return { status: 404, body: { error: "Not found" } };
}

// Send requests, like a browser or an app would
function send(req) {
  const res = handle(req);
  console.log(req.method, req.path, "->", res.status, JSON.stringify(res.body));
}

send({ method: "GET", path: "/api/courses" });
send({ method: "POST", path: "/api/courses", body: { name: "JavaScript" } });
send({ method: "POST", path: "/api/courses", body: {} });
send({ method: "GET", path: "/api/teachers" });
send({ method: "GET", path: "/api/courses" });`);

  var fakeServerOut = D(`
GET /api/courses -> 200 [{"id":1,"name":"HTML"},{"id":2,"name":"CSS"}]
POST /api/courses -> 201 {"id":3,"name":"JavaScript"}
POST /api/courses -> 400 {"error":"name is required"}
GET /api/teachers -> 404 {"error":"Not found"}
GET /api/courses -> 200 [{"id":1,"name":"HTML"},{"id":2,"name":"CSS"},{"id":3,"name":"JavaScript"}]`);

  // ---------- Deploy ----------
  var pages = D(`
# 1. Your folder needs index.html: it becomes the home page
# 2. Save and upload it with Git (see the Git lesson)
git add .
git commit -m "Ready to publish"
git push

# 3. On GitHub: Settings > Pages > Deploy from a branch > main > Save
# 4. A minute later the site is live at:
#    https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`);

  var ready = D(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <!-- Makes the page fit phone screens -->
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Shown in the browser tab and in search results -->
  <title>Riya Menon · Web developer</title>
  <meta name="description" content="Portfolio of Riya, a web developer in Kochi.">
</head>
<body>
  <h1>Hi, I am Riya</h1>
  <p>I build websites. <a href="mailto:riya@example.com">Email me</a></p>
</body>
</html>`);

  TP.lessons.push(
    {
      id: 'git-basics', topic: 'web', title: 'Git: saving versions of your code', minutes: 15, tags: 'git github commit branch merge push version control repository',
      summary: 'Git takes snapshots of your project, so you can go back in time, try ideas safely and work with others. GitHub keeps those snapshots online.',
      intro: `<p>Without Git, projects end up full of files like <i>final.html</i>, <i>final-2.html</i> and <i>final-REALLY.html</i>. <b>Git</b> fixes this: it keeps the full history of your project in a hidden <code>.git</code> folder.</p>
<p>Five words to know:</p>
<ul><li><b>Repository</b> (repo): a project folder that Git is tracking.</li>
<li><b>Commit</b>: a saved snapshot of the project, with a message saying what changed.</li>
<li><b>Staging</b>: choosing which changes go into the next commit, with <code>git add</code>.</li>
<li><b>Branch</b>: a separate line of work for trying an idea without touching the working version.</li>
<li><b>GitHub</b>: a website that stores repos online (free). <code>git push</code> uploads your commits; <code>git clone</code> copies a repo to your computer.</li></ul>
<p>Your daily loop: edit files → <code>git status</code> → <code>git add</code> → <code>git commit</code> → <code>git push</code>. You type these commands in a <b>terminal</b>, the text window where you give your computer commands.</p>`,
      example: { title: 'Save points in a game', html: `<p>Before a hard level, you save the game. If it goes badly, you load the save and try again. A commit is a save point for your code. A branch is a second save slot where you try a risky route; if it works, you keep it (merge).</p>` },
      points: [
        'A <b>commit</b> is a snapshot plus a message. Commit small and often.',
        '<code>git add</code> picks changes, <code>git commit</code> saves them, <code>git push</code> uploads them.',
        'Use a <b>branch</b> to try an idea; <b>merge</b> it when it works.',
        'Good messages say what changed: "Add contact form", not "stuff".'
      ],
      code: [
        { lang: 'bash', label: 'Terminal: your first commit', src: gitFirst, outLabel: 'Output (your folder and commit code will differ)', out: gitFirstOut },
        { lang: 'bash', label: 'Terminal: the daily loop', src: gitDaily, out: gitDailyOut },
        { lang: 'bash', label: 'Terminal: trying an idea on a branch', src: gitBranch, out: gitBranchOut },
        { lang: 'bash', label: 'Terminal: putting it on GitHub', src: gitHub, outLabel: 'What happens', out: 'Your commits are uploaded. Open the repository page on GitHub and you will see your files and every commit message.' }
      ],
      tryit: {
        link: { label: 'Learn Git Branching', url: 'https://learngitbranching.js.org/' },
        task: 'Practise Git right in your browser, with no install and no sign-up.',
        steps: [
          'Open Learn Git Branching with the button below.',
          'Type <code>git commit</code> and watch a new snapshot appear in the picture.',
          'Finish the first two levels: "Introduction to Git Commits" and "Branching in Git".',
          'Later, on your computer: install Git from <b>git-scm.com</b>, open a terminal in your project folder and run the commands from this lesson.'
        ]
      },
      quiz: [
        { q: 'What is a commit?', options: ['A saved snapshot of your project with a message', 'A website', 'A type of file', 'A deleted change'], answer: 0, why: 'Each commit records the whole project at that moment, so you can return to it.' },
        { q: 'Which command uploads your commits to GitHub?', options: ['git add', 'git init', 'git push', 'git log'], answer: 2, why: 'push sends your local commits to the online repository.' },
        { q: 'Why make a branch?', options: ['To delete old code', 'To try an idea without breaking the working version', 'To make the site faster', 'Git needs one per file'], answer: 1, why: 'Branches keep experiments apart until you decide to merge them.' }
      ]
    },
    {
      id: 'ts-basics', topic: 'typescript', title: 'TypeScript: catching mistakes early', minutes: 12, tags: 'typescript types interface type annotation compiler tsc errors',
      summary: 'TypeScript is JavaScript plus types. It points out mistakes while you type, before anyone runs your code.',
      intro: `<p>In JavaScript, many mistakes only appear when a user clicks the wrong button: a number that is really text, a missing field, a typo in a name.</p>
<p><b>TypeScript</b> adds <b>types</b>: labels that say what kind of value something holds.</p>
<ul><li>Write the type after a colon: <code>let age: number = 22;</code></li>
<li>Basic types: <code>string</code>, <code>number</code>, <code>boolean</code>, and arrays like <code>string[]</code>.</li>
<li>Describe the <b>shape</b> of an object once with <code>type</code> (or <code>interface</code>), then every use is checked.</li>
<li><code>?</code> marks an optional field. <code>"small" | "large"</code> means "only one of these values".</li>
<li>You often skip the label: in <code>let city = "Kochi"</code>, TypeScript works out that city is a string. This is called <b>inference</b>.</li></ul>
<p>Browsers only run JavaScript, so a tool called the <b>compiler</b> (<code>tsc</code>) checks your TypeScript and turns it into plain JavaScript. Editors like VS Code show the red underlines as you type.</p>`,
      example: { title: 'Plugs and sockets', html: `<p>A three-pin plug only fits a three-pin socket. You find out the moment you try to plug it in, not when the fuse blows. Types work the same way: wrong shapes are caught at once, not after the app is in users' hands.</p>` },
      points: [
        'Add types after a colon: <code>let price: number = 499;</code>',
        'Describe an object once with <code>type</code>; TypeScript checks every use.',
        'TypeScript becomes plain JavaScript before it runs. Types are only for checking.'
      ],
      code: [
        { lang: 'typescript', label: 'TypeScript: an object type', src: tsTypes, outLabel: 'What TypeScript says', out: "Line 14: Type 'string' is not assignable to type 'number'.\n\nAfter fixing it (marks: 70), the output is:\nAnu passed\nRavi passed" },
        { lang: 'typescript', label: 'TypeScript: inference and allowed values', src: tsInfer, outLabel: 'What TypeScript says', out: "Line 2: Type 'number' is not assignable to type 'string'.\nLine 6: Type '\"huge\"' is not assignable to type 'Size'." }
      ],
      tryit: { external: 'typescript', task: 'Copy the first example into the TypeScript Playground. Point at the red underline to read the error, then fix it. Next, give Anu a city and make grade() add the city to its answer when there is one.' },
      quiz: [
        { q: 'What does TypeScript add to JavaScript?', options: ['Types that catch mistakes before the code runs', 'Colours and fonts', 'A database', 'Faster internet'], answer: 0, why: 'Types let the editor spot wrong values early.' },
        { q: 'Can a browser run TypeScript directly?', options: ['Yes, all browsers can', 'No, it is turned into JavaScript first', 'Only on phones', 'Only Chrome'], answer: 1, why: 'The compiler removes the types and outputs plain JavaScript.' },
        { q: 'In a type, what does city?: string mean?', options: ['city must be a number', 'city is optional', 'city is a question', 'city cannot change'], answer: 1, why: 'The ? means the field may be left out.' }
      ]
    },
    {
      id: 'react-components', topic: 'javascript', title: 'React: building with components', minutes: 15, tags: 'react components props state usestate jsx framework vite',
      summary: 'React builds pages from small reusable pieces called components. You describe the screen for the current data, and React keeps the page up to date.',
      intro: `<p>In the lesson on changing the page with JavaScript, you updated elements by hand. In a big app with hundreds of buttons and lists, that gets messy fast. <b>React</b>, a free library from Meta, organises it with three ideas:</p>
<ol><li><b>Components</b>: a component is a function that returns a piece of the screen, such as a course card, a menu or a whole page. Big screens are made from small components.</li>
<li><b>Props</b>: the inputs you give a component, like arguments to a function: <code>&lt;Course name="HTML" /&gt;</code>.</li>
<li><b>State</b>: data that changes, such as a like count or a shopping cart. You change it with a setter, like <code>setLikes(likes + 1)</code>, and React redraws only the parts of the page that changed.</li></ol>
<p>React code uses <b>JSX</b>, HTML-like tags written inside JavaScript. A build tool turns it into plain JavaScript. To start a real project on your computer, install Node.js and run <code>npm create vite@latest</code>.</p>
<p>The Try it box below builds the same ideas with plain JavaScript, so you can see what React does for you.</p>`,
      example: { title: 'A menu card template', html: `<p>A restaurant designs one menu card and fills it in for each dish: name, price, photo. That design is a component, and the dish details are its props. When the kitchen changes a price (state), every card showing that dish updates by itself.</p>` },
      points: [
        'A <b>component</b> is a function that returns UI. Build big screens from small ones.',
        '<b>Props</b> go in from outside, like arguments. <b>State</b> is data that changes inside.',
        'Change state with its setter and React redraws the screen for you.'
      ],
      code: [
        { lang: 'jsx', label: 'React (JSX)', src: reactJsx, outLabel: 'What you see', out: 'A heading "My courses", a list with "HTML: 40 min" and "CSS: 45 min", and a "Like (0)" button. Each click adds 1 to the number.' },
        { lang: 'html', label: 'The same idea in plain JavaScript', src: reactPlain }
      ],
      tryit: { lang: 'html', task: 'Add a third course (JavaScript, 60 min). Then add a "Reset" button that sets likes back to 0 and calls render().', starter: reactPlain },
      quiz: [
        { q: 'What is a React component?', options: ['A database table', 'A function that returns a piece of the screen', 'A CSS colour', 'A web server'], answer: 1, why: 'Components are functions that turn data into UI.' },
        { q: 'What are props?', options: ['Inputs passed into a component, like function arguments', 'Errors', 'Images', 'Server logs'], answer: 0, why: 'Props let one component show different data each time it is used.' },
        { q: 'What happens when state changes in React?', options: ['Nothing until you reload', 'React redraws the parts of the screen that use it', 'The app closes', 'The data is deleted'], answer: 1, why: 'Calling the setter tells React to update the screen.' }
      ]
    },
    {
      id: 'backend-apis', topic: 'javascript', title: 'Backend: servers and APIs', minutes: 15, tags: 'backend server api node express rest json http get post status code',
      summary: 'A backend is a program on a server. It receives requests, checks them, reads or saves data, and sends back an answer, usually as JSON.',
      intro: `<p>Remember from Start here: a <b>client</b> (browser or app) sends a request and a <b>server</b> answers. The <b>frontend</b> is the part that runs in the browser. The <b>backend</b> runs on the server: it checks logins, saves orders and talks to the database. Secrets such as passwords and payment keys stay on the backend, never in the browser.</p>
<p>Every request has:</p>
<ul><li>A <b>method</b>: <code>GET</code> reads, <code>POST</code> creates, <code>PUT</code> updates, <code>DELETE</code> removes.</li>
<li>A <b>path</b>, like <code>/api/courses</code>, and sometimes data in the body.</li></ul>
<p>Every response has a <b>status code</b> and a <b>body</b>: <code>200</code> OK, <code>201</code> created, <code>400</code> bad request, <code>404</code> not found, <code>500</code> server error. The body is usually <b>JSON</b>.</p>
<p>An <b>API</b> is the list of requests a server understands. <b>Node.js</b> runs JavaScript on servers, and <b>Express</b> is a popular small library for writing routes. Python (Django, FastAPI), Java (Spring) and Go are common backend choices too.</p>`,
      example: { title: 'A restaurant', html: `<p>You (the client) never walk into the kitchen (the database). You order from the waiter (the API) using the menu (the API documentation). The kitchen (the backend) cooks and the waiter brings your dish (200 OK). Order something not on the menu and the waiter says "sorry, we don't have that" (404).</p>` },
      points: [
        'Request = method + path (+ data). Response = status code + body.',
        '<code>GET</code> reads, <code>POST</code> creates, <code>PUT</code> updates, <code>DELETE</code> removes.',
        'Always check incoming data on the server. Never trust what the browser sends.',
        'JSON is the shared language between frontend and backend.'
      ],
      code: [
        { lang: 'node', label: 'A real server: Node.js with Express', src: express, outLabel: 'What a browser gets from GET /api/courses', out: '[{"id":1,"name":"HTML"},{"id":2,"name":"CSS"}]' },
        { lang: 'js', label: 'The same idea, as a pretend server you can run here', src: fakeServer, out: fakeServerOut }
      ],
      tryit: { lang: 'js', task: 'Add a route for GET /api/courses/count that answers { count: 3 } (use courses.length). Then make POST refuse names shorter than 2 letters with status 400.', starter: fakeServer },
      quiz: [
        { q: 'Which method is used to read data?', options: ['POST', 'GET', 'DELETE', 'PUT'], answer: 1, why: 'GET asks for data without changing anything.' },
        { q: 'A server answers with status 404. What does it mean?', options: ['Everything worked', 'What you asked for was not found', 'You were logged in', 'The data was saved'], answer: 1, why: '404 means the server has nothing at that path.' },
        { q: 'Your form already checks the data. Why check it again on the server?', options: ['Servers are bored', 'Anyone can send requests directly and skip your form', 'It makes the page prettier', 'There is no reason'], answer: 1, why: 'The browser is in the user\'s hands, so the server must check everything it receives.' }
      ]
    },
    {
      id: 'deploy-site', topic: 'web', title: 'Put your website online for free', minutes: 12, tags: 'deploy hosting github pages netlify domain dns https publish',
      summary: 'Hosting puts your files on a computer that is always on and online. For a simple website it can cost nothing.',
      intro: `<p>Right now your site lives on your computer, so only you can see it. To share it, the files must sit on a <b>web server</b> that is always on.</p>
<ul><li><b>Static sites</b>, made only of HTML, CSS and JavaScript files like everything so far on this path, can be hosted <b>free</b> on GitHub Pages, Netlify or Cloudflare Pages.</li>
<li>Sites with a <b>backend</b> need a server that runs your code. Some services have small free plans; a server of your own costs a monthly fee.</li></ul>
<p>Three more words:</p>
<ul><li><b>Domain</b>: your address, like <i>riya.dev</i>. Free hosts give you one like <i>riya.github.io</i>; your own domain costs a small yearly fee.</li>
<li><b>DNS</b>: the internet's address book, which points your domain to the server (you met it in How the internet works).</li>
<li><b>HTTPS</b>: the padlock in the address bar. It encrypts the connection. Free hosts switch it on for you.</li></ul>
<p>Before you publish: test on a phone, click every link, give each page a title and description, and shrink large images.</p>`,
      example: { title: 'Opening a shop', html: `<p>Goods in your house are your site on your laptop: nobody can buy them. Hosting is renting a shop that is always open. The domain is the shop's name board and address, DNS is the map that leads people there, and HTTPS is a sealed envelope so nobody reads the orders on the way.</p>` },
      points: [
        'Hosting = a computer that is always on and sends your files to anyone who asks.',
        'Static sites can be hosted free on GitHub Pages, Netlify or Cloudflare Pages.',
        'A domain is your address, DNS points it to your host, HTTPS keeps the connection private.'
      ],
      code: [
        { lang: 'bash', label: 'Publishing with GitHub Pages', src: pages, outLabel: 'What happens', out: 'Anyone can open https://riya.github.io/portfolio/ on any phone or laptop. Each time you push, the site updates within a minute or two.' },
        { lang: 'html', label: 'Ready to publish: the lines every page needs', src: ready }
      ],
      tryit: {
        link: { label: 'GitHub Pages quickstart', url: 'https://docs.github.com/en/pages/quickstart' },
        task: 'Publish a real page and open it on your phone. It is free.',
        steps: [
          'Make a free account at <b>github.com</b> if you do not have one.',
          'Create a new <b>public</b> repository called <code>portfolio</code>.',
          'Click <b>Add file</b> → <b>Upload files</b> and drop in your <code>index.html</code> (use the example above if you have none).',
          'Open <b>Settings</b> → <b>Pages</b>, choose <b>Deploy from a branch</b>, pick <code>main</code> and press <b>Save</b>.',
          'After a minute, open <code>https://YOUR-USERNAME.github.io/portfolio/</code> on your phone.'
        ]
      },
      quiz: [
        { q: 'Which of these can host a plain HTML, CSS and JavaScript site for free?', options: ['GitHub Pages', 'A USB drive', 'Microsoft Word', 'Your browser history'], answer: 0, why: 'GitHub Pages, Netlify and Cloudflare Pages host static sites free.' },
        { q: 'What does DNS do?', options: ['Draws the page', 'Turns a domain name into the server\'s address', 'Stores passwords', 'Compresses images'], answer: 1, why: 'DNS is the address book that maps names to server addresses.' },
        { q: 'What does HTTPS give your visitors?', options: ['Faster typing', 'A private, encrypted connection (the padlock)', 'Free domains', 'More colours'], answer: 1, why: 'HTTPS encrypts data between the browser and the server.' }
      ]
    }
  );
})();
