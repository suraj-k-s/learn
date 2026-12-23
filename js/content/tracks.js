// Learning paths. Each step lists ready lessons (ids) and, optionally, planned ones (soon).
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
TP.tracks.push(
  {
    id: 'start', name: 'Start here', badge: 'S', color: 'start', end: '',
    short: 'How computers, the internet and code work',
    goal: 'Understand the ideas every programmer uses, before you choose a path.',
    forWho: 'Anyone. If you can use a phone, you can do this.',
    build: ['Explain how a website reaches your screen', 'Read simple code and guess what it does', 'Break any problem into small, clear steps'],
    langs: ['python', 'javascript'],
    steps: [
      { short: 'Computers', title: 'What a computer really does', why: 'Everything else sits on top of this: input, processing, memory and output.', lessons: ['start-computer'] },
      { short: 'Internet', title: 'How the internet works', why: 'Websites and apps talk to servers. Knowing the trip a request takes makes later lessons click.', lessons: ['start-internet'] },
      { short: 'Code', title: 'What code is', why: 'Now that you know what the machine does, see how people give it instructions.', lessons: ['start-code'] },
      { short: 'Thinking', title: 'Thinking like a programmer', why: 'Before writing code, programmers break problems into tiny, exact steps.', lessons: ['start-thinking'] },
      { short: 'Logic', title: 'The four building blocks', why: 'Variables, decisions, loops and functions exist in every language. Learn them once, use them everywhere.', lessons: ['start-logic'] }
    ]
  },
  {
    id: 'web', name: 'Web development', badge: 'W', color: 'web', end: 'Web developer',
    short: 'Build websites and web apps',
    goal: 'Build and publish your own websites, then add logic and data to make real web apps.',
    forWho: 'People who want to make websites, online shops or dashboards, or work as a web developer.',
    build: ['A personal portfolio website', 'An interactive tracker that reacts to clicks', 'Reports pulled from a database with SQL', 'A small API server, and your site live online'],
    langs: ['html', 'css', 'javascript', 'typescript', 'sql'],
    steps: [
      { short: 'HTML', title: 'HTML: the structure', why: 'Every web page starts as HTML. It says what is on the page: headings, text, links, images.', lessons: ['html-first-page', 'html-text-links', 'html-lists-tables', 'html-forms'] },
      { short: 'CSS', title: 'CSS: the look', why: 'Once you have content, CSS gives it colour, spacing and layout, and makes it fit phones.', lessons: ['css-basics', 'css-box-model', 'css-flexbox', 'css-responsive'] },
      { short: 'JavaScript', title: 'JavaScript: the behaviour', why: 'With structure and style done, JavaScript makes the page react to clicks, typing and data.', lessons: ['js-basics', 'js-decisions-loops', 'js-functions', 'js-arrays-objects', 'js-dom'] },
      { short: 'Git', title: 'Git and GitHub', why: 'Real projects need saved history and teamwork. Git keeps every version of your code.', lessons: ['git-basics'] },
      { short: 'TypeScript', title: 'TypeScript', why: 'JavaScript with types catches mistakes before your users find them. Most big teams use it.', lessons: ['ts-basics'] },
      { short: 'React', title: 'A framework: React', why: 'Frameworks help you build big apps from small reusable pieces called components.', lessons: ['react-components'] },
      { short: 'SQL', title: 'Databases and SQL', why: 'Apps remember users, orders and posts in databases. SQL is how you ask them questions.', lessons: ['sql-select', 'sql-filter-group'] },
      { short: 'Backend', title: 'Backend with Node.js', why: 'The server side: receive requests, check data, talk to the database, send answers back.', lessons: ['backend-apis'] },
      { short: 'Deploy', title: 'Put it online', why: 'Finally, share your work with the world on free hosting.', lessons: ['deploy-site'] }
    ]
  },
  {
    id: 'mobile', name: 'Mobile apps', badge: 'M', color: 'mob', end: 'App developer',
    short: 'Build apps for Android and iPhone',
    goal: 'Understand how apps work and build your first app that runs on both Android and iPhone.',
    forWho: 'People who want to build phone apps for an idea, a business or a job.',
    build: ['An app screen laid out like a real product', 'A counter app in Flutter', 'Small programs in Kotlin and Swift', 'An app that loads data from an API and is ready for the stores'],
    langs: ['dart', 'kotlin', 'swift', 'java', 'javascript'],
    steps: [
      { short: 'Apps', title: 'How apps work', why: 'First see the big picture: native, cross-platform and web apps, and how to choose.', lessons: ['mobile-how-apps-work'] },
      { short: 'Basics', title: 'Programming basics', why: 'Every app is built on variables, decisions, loops and functions. JavaScript is a quick way to practise them.', lessons: ['js-basics', 'js-decisions-loops', 'js-functions'] },
      { short: 'Dart', title: 'The Dart language', why: 'Dart is the language of Flutter. It looks a lot like JavaScript, so your basics carry over.', lessons: ['mobile-dart-basics'] },
      { short: 'Flutter', title: 'Flutter: one app, two phones', why: 'Flutter runs one codebase on Android and iPhone: the fastest road to a real app.', lessons: ['mobile-flutter-first-app'] },
      { short: 'Native', title: 'Kotlin and Swift', why: 'For apps that need every phone feature, Android uses Kotlin and iPhone uses Swift.', lessons: ['mobile-kotlin-swift'] },
      { short: 'Data', title: 'Saving data and calling APIs', why: 'Real apps load data from the internet and remember things when offline.', lessons: ['mobile-data'] },
      { short: 'Publish', title: 'Publish your app', why: 'Test on a real phone, then put your app on Google Play or the App Store.', lessons: ['mobile-publish'] }
    ]
  },
  {
    id: 'ai', name: 'AI and machine learning', badge: 'A', color: 'ai', end: 'AI engineer',
    short: 'Teach computers to learn from data',
    goal: 'Understand how AI really works and build small models yourself, in plain Python.',
    forWho: 'Curious people, students and developers who want to understand or work in AI and data.',
    build: ['A spam detector that learns from examples', 'A fruit classifier and a neuron that learns', 'A tiny text predictor, like a baby chatbot', 'Data analysis with pandas and a scikit-learn model'],
    langs: ['python', 'sql'],
    steps: [
      { short: 'Python', title: 'Python basics', why: 'Python is the main language of AI, and it reads almost like English.', lessons: ['py-basics', 'py-decisions-loops', 'py-functions', 'py-lists-dicts', 'py-project'] },
      { short: 'What is AI', title: 'What AI really is', why: 'Before building, know the difference between AI, machine learning and deep learning.', lessons: ['ai-what-is-ai'] },
      { short: 'Data', title: 'Working with data', why: 'AI learns from data, and most data lives in databases. SQL is how you pull it out.', lessons: ['sql-select', 'sql-filter-group'] },
      { short: 'Math', title: 'The math behind ML', why: 'Averages, probability and a little algebra explain why models work. You need less than you think.', lessons: ['ai-math'] },
      { short: 'Learning', title: 'How machines learn', why: 'Watch learning happen: a program finds the best line through data by itself.', lessons: ['ml-how-machines-learn'] },
      { short: 'Model', title: 'Your first model', why: 'Build a real classifier that predicts by looking at the most similar examples.', lessons: ['ml-first-model'] },
      { short: 'Neurons', title: 'Neural networks', why: 'The building block of deep learning: a neuron that corrects itself from mistakes.', lessons: ['ml-neural-network'] },
      { short: 'LLMs', title: 'Language models and prompts', why: 'Chatbots like ChatGPT and Claude predict the next word. See how, and learn to prompt well.', lessons: ['ai-language-models'] },
      { short: 'Libraries', title: 'Real ML tools', why: 'Professionals use NumPy, pandas and scikit-learn to do all of this at scale.', lessons: ['ai-libraries'] }
    ]
  },
  {
    id: 'systems', name: 'Systems and speed', badge: 'C', color: 'sys', end: 'Systems developer',
    short: 'C, C++, Java and Go: fast, compiled languages',
    goal: 'Learn the compiled languages behind operating systems, games, banks and cloud servers, starting close to the machine and ending with modern cloud code.',
    forWho: 'Engineering students, people preparing for coding interviews, and anyone curious about how fast software really works.',
    build: ['C programs that work directly with memory', 'A C++ program with classes and the standard library', 'Bank accounts as Java objects, with inheritance', 'A Go program that runs several jobs at once'],
    langs: ['c', 'cpp', 'java', 'go'],
    steps: [
      { short: 'C', title: 'C: close to the machine', why: 'C shows what the computer really does with memory. Every language after it makes more sense.', lessons: ['c-basics', 'c-pointers'] },
      { short: 'C++', title: 'C++: speed with structure', why: 'C++ keeps the speed of C and adds classes and a big toolbox, so large programs stay organised.', lessons: ['cpp-basics', 'cpp-classes-stl'] },
      { short: 'Java', title: 'Java: run anywhere', why: 'Java looks like C++ but cleans up memory for you and runs on any machine. Banks and big companies rely on it.', lessons: ['java-basics', 'java-oop'] },
      { short: 'Go', title: 'Go: simple cloud code', why: 'Go takes lessons from all three: easy to read, fast, and made for servers that serve many users at once.', lessons: ['go-basics', 'go-concurrency'] }
    ]
  }
);
