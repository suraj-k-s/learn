// Programming languages. level: 1 easy, 2 medium, 3 harder. group drives the languages page.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
TP.langs.push(
  {
    id: 'html', name: 'HTML', group: 'Websites', track: 'web', level: 1, since: 1993,
    usedFor: 'The structure of every web page',
    what: 'The language that gives every web page its structure: headings, paragraphs, links, images and forms.',
    why: 'It is the first step for anything on the web, and you can learn the basics in a weekend. Strictly, it is a markup language: it describes content but does not calculate.',
    runs: 'In any web browser. Write it in a free editor like VS Code and open the file in your browser.',
    hello: { lang: 'html', src: '<h1>Hello, world!</h1>\n<p>My first page.</p>', out: 'A big heading "Hello, world!" with a line of text under it.' },
    docs: { label: 'MDN: HTML guide', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' }
  },
  {
    id: 'css', name: 'CSS', group: 'Websites', track: 'web', level: 1, since: 1996,
    usedFor: 'Colours, fonts and layout of web pages',
    what: 'The style language of the web. It controls how HTML looks: colours, sizes, spacing, layout and animation.',
    why: 'Good design makes people trust and use a site. CSS also makes one page fit every screen, from phone to TV.',
    runs: 'In any web browser, together with HTML.',
    hello: { lang: 'css', src: 'h1 {\n  color: crimson;\n  font-size: 48px;\n}', out: 'Every h1 heading turns crimson and large.' },
    docs: { label: 'MDN: CSS guide', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' }
  },
  {
    id: 'javascript', name: 'JavaScript', group: 'Websites', track: 'web', level: 1, since: 1995, alias: 'js node',
    usedFor: 'Interactive websites, servers and apps',
    what: 'The programming language of the web. Every browser runs it, and with Node.js it also runs servers.',
    why: 'It is the only language that runs in every browser, so every web developer needs it. You can also build mobile apps (React Native) and servers with it.',
    runs: 'In every browser (no install), and on computers and servers with Node.js (free).',
    hello: { lang: 'js', src: 'console.log("Hello, world!");', out: 'Hello, world!' },
    docs: { label: 'MDN: JavaScript guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' }
  },
  {
    id: 'typescript', name: 'TypeScript', group: 'Websites', track: 'web', level: 2, since: 2012, alias: 'ts',
    usedFor: 'Large, reliable JavaScript apps',
    what: 'JavaScript with types. You say what kind of value each variable holds, and mistakes are caught before the code runs.',
    why: 'Most big web teams use it because it prevents whole groups of bugs. Learn JavaScript first, then add TypeScript.',
    runs: 'It is turned into JavaScript before running, so it runs anywhere JavaScript runs.',
    hello: { lang: 'ts', src: 'function greet(name: string): string {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet("world"));\n// greet(42);  <- TypeScript stops this: 42 is not a string', out: 'Hello, world!' },
    docs: { label: 'TypeScript handbook', url: 'https://www.typescriptlang.org/docs/' },
    play: { label: 'TypeScript Playground', url: 'https://www.typescriptlang.org/play' }
  },
  {
    id: 'python', name: 'Python', group: 'AI and data', track: 'ai', level: 1, since: 1991, alias: 'py',
    usedFor: 'AI, data science, automation and web backends',
    what: 'A general-purpose language that reads almost like English. It is the main language of AI and data science.',
    why: 'It is the easiest popular language to start with, and the same skills lead to AI, data analysis, automation scripts and web servers.',
    runs: 'On any computer (free from python.org), and right here in your browser in our lessons.',
    hello: { lang: 'python', src: 'print("Hello, world!")', out: 'Hello, world!' },
    docs: { label: 'The official Python tutorial', url: 'https://docs.python.org/3/tutorial/' }
  },
  {
    id: 'sql', name: 'SQL', group: 'AI and data', track: 'ai', level: 1, since: 1974, alias: 'database',
    usedFor: 'Asking questions of databases',
    what: 'The language for working with databases: storing data in tables and asking questions like "top 10 customers this month".',
    why: 'Almost every app keeps its data in a database, and data and AI jobs use SQL every day. It is small and quick to learn.',
    runs: 'Inside a database such as SQLite, PostgreSQL or MySQL (all free), and here in our lessons.',
    hello: { lang: 'sql', src: "SELECT 'Hello, world!' AS greeting;", out: 'greeting\nHello, world!' },
    docs: { label: 'PostgreSQL tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html' }
  },
  {
    id: 'java', name: 'Java', group: 'Mobile apps', track: 'mobile', level: 2, since: 1995,
    usedFor: 'Big company systems, banking and older Android apps',
    what: 'A long-standing, strict language that runs on almost any machine. It powers many bank, government and company systems.',
    why: 'There are many Java jobs in large companies. It teaches you object-oriented programming, which Kotlin and others build on.',
    runs: 'On any computer with the free Java Development Kit (JDK).',
    hello: { lang: 'java', src: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}', out: 'Hello, world!' },
    docs: { label: 'dev.java: Learn Java', url: 'https://dev.java/learn/' },
    play: { label: 'Java Playground', url: 'https://dev.java/playground/' }
  },
  {
    id: 'kotlin', name: 'Kotlin', group: 'Mobile apps', track: 'mobile', level: 2, since: 2011,
    usedFor: 'Native Android apps',
    what: 'A modern, concise language that Google recommends for Android apps. It works with all existing Java code.',
    why: 'If you want to build Android apps the official way, this is the language. It is also used for servers.',
    runs: 'In Android Studio (free, Windows, Mac or Linux), or in the browser in the Kotlin Playground.',
    hello: { lang: 'kotlin', src: 'fun main() {\n    println("Hello, world!")\n}', out: 'Hello, world!' },
    docs: { label: 'Kotlin: get started', url: 'https://kotlinlang.org/docs/getting-started.html' },
    play: { label: 'Kotlin Playground', url: 'https://play.kotlinlang.org/' }
  },
  {
    id: 'swift', name: 'Swift', group: 'Mobile apps', track: 'mobile', level: 2, since: 2014,
    usedFor: 'iPhone, iPad and Mac apps',
    what: 'Apple\'s modern language for building apps on iPhone, iPad, Mac and Apple Watch.',
    why: 'It is the official way to build native Apple apps, and it is clean and safe to write.',
    runs: 'In Xcode on a Mac (free). The free Swift Playgrounds app also runs on iPad.',
    hello: { lang: 'swift', src: 'print("Hello, world!")', out: 'Hello, world!' },
    docs: { label: 'Swift: getting started', url: 'https://www.swift.org/getting-started/' }
  },
  {
    id: 'dart', name: 'Dart', group: 'Mobile apps', track: 'mobile', level: 2, since: 2011,
    usedFor: 'Flutter apps for Android, iPhone, web and desktop',
    what: 'A language made by Google. It powers Flutter, which builds apps for several platforms from one codebase.',
    why: 'With Flutter, one codebase gives you an Android app and an iPhone app. If you know JavaScript basics, Dart feels familiar.',
    runs: 'In the browser in DartPad, or on your computer with the free Flutter SDK.',
    hello: { lang: 'dart', src: "void main() {\n  print('Hello, world!');\n}", out: 'Hello, world!' },
    docs: { label: 'Dart language tour', url: 'https://dart.dev/language' },
    play: { label: 'DartPad', url: 'https://dartpad.dev/' }
  },
  {
    id: 'c', name: 'C', group: 'Systems and speed', track: 'systems', level: 3, since: 1972,
    usedFor: 'Operating systems, devices and microcontrollers',
    what: 'A small, fast, low-level language. Operating systems like Linux and the chips inside washing machines run C.',
    why: 'It shows you how computers really manage memory. Engineering students often start here, and embedded jobs need it.',
    runs: 'Compiled with a free compiler such as GCC or Clang, or online in Compiler Explorer.',
    hello: { lang: 'c', src: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, world!\\n");\n    return 0;\n}', out: 'Hello, world!' },
    docs: { label: 'C reference', url: 'https://en.cppreference.com/w/c' },
    play: { label: 'Compiler Explorer', url: 'https://godbolt.org/' }
  },
  {
    id: 'cpp', name: 'C++', group: 'Systems and speed', track: 'systems', level: 3, since: 1985, alias: 'cpp c plus plus',
    usedFor: 'Games, browsers and high-speed software',
    what: 'C with many more features. It powers game engines, web browsers, trading systems and the fast core of AI libraries.',
    why: 'When software must be as fast as possible, teams pick C++. It is popular in competitive programming too.',
    runs: 'Compiled with a free compiler such as GCC, Clang or Visual Studio Community.',
    hello: { lang: 'cpp', src: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, world!\\n";\n    return 0;\n}', out: 'Hello, world!' },
    docs: { label: 'LearnCpp (free course)', url: 'https://www.learncpp.com/' },
    play: { label: 'Compiler Explorer', url: 'https://godbolt.org/' }
  },
  {
    id: 'go', name: 'Go', group: 'Systems and speed', track: 'systems', level: 2, since: 2009, alias: 'golang',
    usedFor: 'Cloud servers and developer tools',
    what: 'A simple, fast language from Google, built for servers. Tools like Docker and Kubernetes are written in Go.',
    why: 'It is easy to read, fast to run and great for backend and cloud jobs.',
    runs: 'On any computer with the free Go toolchain, or in the browser in the Go Playground.',
    hello: { lang: 'go', src: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, world!")\n}', out: 'Hello, world!' },
    docs: { label: 'A Tour of Go', url: 'https://go.dev/tour/' },
    play: { label: 'Go Playground', url: 'https://go.dev/play/' }
  },
  {
    id: "php", name: "PHP", group: "Websites", track: "web", level: 1, since: 1995,
    usedFor: "Websites on the server, WordPress",
    what: "A language that makes web pages on the server. WordPress and a large part of the web run on it.",
    why: "Cheap hosting everywhere, many jobs, and quick results. Modern PHP is fast and has types.",
    runs: "On a web server, or on your computer with the free PHP package.",
    hello: { lang: "php", src: "<?php\necho 'Hello, world!';", out: 'Hello, world!' },
    docs: { label: "PHP: getting started", url: "https://www.php.net/manual/en/getting-started.php" },
    play: { label: "3v4l.org", url: "https://3v4l.org/" }
  },
  {
    id: "ruby", name: "Ruby", group: "Websites", track: "web", level: 1, since: 1995,
    usedFor: "Web apps with Ruby on Rails",
    what: "A friendly language from Japan, made so that code reads almost like a sentence.",
    why: "With Ruby on Rails, small teams build complete web apps quickly.",
    runs: "On any computer with the free Ruby package.",
    hello: { lang: "ruby", src: "puts \"Hello, world!\"", out: 'Hello, world!' },
    docs: { label: "Ruby in twenty minutes", url: "https://www.ruby-lang.org/en/documentation/quickstart/" },
    play: { label: "Try Ruby", url: "https://try.ruby-lang.org/" }
  },
  {
    id: "r", name: "R", group: "AI and data", track: "data", level: 2, since: 1993, alias: "rlang",
    usedFor: "Statistics, research and charts",
    what: "A language made by statisticians, for statistics. It calculates with whole columns of data at once.",
    why: "It is strong in science, medicine and data analysis, and its charts are excellent.",
    runs: "On any computer with R and the free editor RStudio, or in the browser with webR.",
    hello: { lang: "r", src: "cat(\"Hello, world!\\n\")", out: 'Hello, world!' },
    docs: { label: "R for Data Science", url: "https://r4ds.hadley.nz/" },
    play: { label: "webR", url: "https://webr.r-wasm.org/latest/" }
  },
  {
    id: "csharp", name: "C#", group: "Systems and speed", track: "systems", level: 2, since: 2000, alias: "c sharp dotnet .net",
    usedFor: "Business software, web servers, Unity games",
    what: "Microsoft's modern language, free and open source. It runs on Windows, Mac and Linux.",
    why: "One language for company software, web servers and games, with very good tools.",
    runs: "With the free .NET SDK on any computer, and inside the Unity game engine.",
    hello: { lang: "csharp", src: "using System;\n\nConsole.WriteLine(\"Hello, world!\");", out: 'Hello, world!' },
    docs: { label: "A tour of C#", url: "https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/" },
    play: { label: ".NET Fiddle", url: "https://dotnetfiddle.net/" }
  },
  {
    id: "rust", name: "Rust", group: "Systems and speed", track: "systems", level: 3, since: 2015,
    usedFor: "Fast and safe systems, tools and servers",
    what: "As fast as C++, but its strict compiler prevents most memory mistakes before the program starts.",
    why: "Operating systems, browsers and cloud tools use it more and more.",
    runs: "On any computer with the free tools rustup and cargo.",
    hello: { lang: "rust", src: "fn main() {\n    println!(\"Hello, world!\");\n}", out: 'Hello, world!' },
    docs: { label: "The Rust Book", url: "https://doc.rust-lang.org/book/" },
    play: { label: "Rust Playground", url: "https://play.rust-lang.org/" }
  }
);
