// Learning paths. Each step lists ready lessons (ids) and, optionally, planned ones (soon).
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
TP.tracks.push(
  {
    id: 'start', name: 'Start here', badge: 'S', color: 'start', end: '',
    short: 'How computers, the internet and code work',
    goal: 'Understand the ideas every programmer uses, before you choose a path.',
    forWho: 'Anyone. If you can use a phone, you can do this.',
    build: ['Explain how a website reaches your screen', 'Read simple code and guess what it does', 'Break any problem into small, clear steps', 'A habit tracker, planned and tested by you'],
    langs: ['python', 'javascript'],
    steps: [
      { level: 1, short: 'Computers', title: 'What a computer really does', why: 'Everything else sits on top of this: input, processing, memory and output.', lessons: ['start-computer'] },
      { level: 1, short: 'Internet', title: 'How the internet works', why: 'Websites and apps talk to servers. Knowing the trip a request takes makes later lessons click.', lessons: ['start-internet'] },
      { level: 1, short: 'Code', title: 'What code is', why: 'Now that you know what the machine does, see how people give it instructions.', lessons: ['start-code'] },
      { level: 2, short: 'Thinking', title: 'Thinking like a programmer', why: 'Before writing code, programmers break problems into tiny, exact steps.', lessons: ['start-thinking'] },
      { level: 2, short: 'Logic', title: 'The four building blocks', why: 'Variables, decisions, loops and functions exist in every language. Learn them once, use them everywhere.', lessons: ['start-logic'] },
      { level: 3, short: 'Fix', title: 'Find mistakes', why: 'Everyone makes them. A calm method finds them quickly.', lessons: ['start-debugging'] },
      { level: 3, short: 'Help', title: 'Get unstuck', why: 'Look things up, ask well, and check what an AI tells you.', lessons: ['start-getting-unstuck'] },
      { level: 4, short: 'Path', title: 'Choose your direction', why: 'One path, small steps, and repeats at the right time.', lessons: ['start-choose-path'] },
      { level: 4, short: 'Master', title: 'Your first real program', why: 'Plan, build, test and improve a complete tool.', lessons: ['start-project-habits'] }
    ]
  },
  {
    id: 'web', name: 'Web development', badge: 'W', color: 'web', end: 'Web developer',
    short: 'Build websites and web apps',
    goal: 'Build and publish your own websites, then add logic and data to make real web apps.',
    forWho: 'People who want to make websites, online shops or dashboards, or work as a web developer.',
    build: ['A personal portfolio website', 'An interactive tracker that reacts to clicks', 'Reports pulled from a database with SQL', 'A small API server, and your site live online', 'A complete task board app'],
    langs: ['html', 'css', 'javascript', 'typescript', 'sql', 'php', 'ruby'],
    steps: [
      { level: 1, short: 'HTML', title: 'HTML: the structure', why: 'Every web page starts as HTML. It says what is on the page: headings, text, links, images.', lessons: ['html-first-page', 'html-text-links', 'html-lists-tables', 'html-forms'] },
      { level: 1, short: 'CSS', title: 'CSS: the look', why: 'Once you have content, CSS gives it colour, spacing and layout, and makes it fit phones.', lessons: ['css-basics', 'css-box-model', 'css-flexbox', 'css-responsive'] },
      { level: 1, short: 'JavaScript', title: 'JavaScript: the behaviour', why: 'With structure and style done, JavaScript makes the page react to clicks, typing and data.', lessons: ['js-basics', 'js-decisions-loops', 'js-functions', 'js-arrays-objects', 'js-dom'] },
      { level: 2, short: 'Git', title: 'Git and GitHub', why: 'Real projects need saved history and teamwork. Git keeps every version of your code.', lessons: ['git-basics'] },
      { level: 2, short: 'TypeScript', title: 'TypeScript', why: 'JavaScript with types catches mistakes before your users find them. Most big teams use it.', lessons: ['ts-basics'] },
      { level: 2, short: 'React', title: 'A framework: React', why: 'Frameworks help you build big apps from small reusable pieces called components.', lessons: ['react-components'] },
      { level: 2, short: 'SQL', title: 'Databases and SQL', why: 'Apps remember users, orders and posts in databases. SQL is how you ask them questions.', lessons: ['sql-select', 'sql-filter-group'] },
      { level: 2, short: 'Backend', title: 'Backend with Node.js', why: 'The server side: receive requests, check data, talk to the database, send answers back.', lessons: ['backend-apis'] },
      { level: 2, short: 'Deploy', title: 'Put it online', why: 'Finally, share your work with the world on free hosting.', lessons: ['deploy-site'] },
      { level: 3, short: 'Waiting', title: 'Data that arrives later', why: 'Networks are slow, fail and overtake each other. Stay in control.', lessons: ['web-async'] },
      { level: 3, short: 'State', title: 'State and speed', why: 'Two things decide if a large page feels right: one source of truth, and quick reactions.', lessons: ['web-state', 'web-performance'] },
      { level: 3, short: 'Login', title: 'Login and rights', why: 'Know who is there, and what they may do.', lessons: ['web-sessions'] },
      { level: 3, short: 'Delivery', title: 'Where pages are made', why: 'Choose between server, browser and in advance. Then make it work offline.', lessons: ['web-rendering', 'web-offline'] },
      { level: 3, short: 'PHP, Ruby', title: 'More server languages', why: 'Many companies use PHP or Ruby. With your basics, you learn them quickly.', lessons: ['php-basics', 'php-web-apps', 'ruby-basics', 'ruby-oop-web'] },
      { level: 4, short: 'Master', title: 'A complete web app', why: 'A task board with undo, search, keyboard and tests.', lessons: ['web-project-board'] }
    ]
  },
  {
    id: 'mobile', name: 'Mobile apps', badge: 'M', color: 'mob', end: 'App developer',
    short: 'Build apps for Android and iPhone',
    goal: 'Understand how apps work and build your first app that runs on both Android and iPhone.',
    forWho: 'People who want to build phone apps for an idea, a business or a job.',
    build: ['An app screen laid out like a real product', 'A counter app in Flutter', 'Small programs in Kotlin and Swift', 'An app that loads data from an API and is ready for the stores', 'A complete expense app'],
    langs: ['dart', 'kotlin', 'swift', 'java', 'javascript'],
    steps: [
      { level: 1, short: 'Apps', title: 'How apps work', why: 'First see the big picture: native, cross-platform and web apps, and how to choose.', lessons: ['mobile-how-apps-work'] },
      { level: 1, short: 'Basics', title: 'Programming basics', why: 'Every app is built on variables, decisions, loops and functions. JavaScript is a quick way to practise them.', lessons: ['js-basics', 'js-decisions-loops', 'js-functions'] },
      { level: 1, short: 'Dart', title: 'The Dart language', why: 'Dart is the language of Flutter. It looks a lot like JavaScript, so your basics carry over.', lessons: ['mobile-dart-basics'] },
      { level: 2, short: 'Flutter', title: 'Flutter: one app, two phones', why: 'Flutter runs one codebase on Android and iPhone: the fastest road to a real app.', lessons: ['mobile-flutter-first-app'] },
      { level: 2, short: 'Native', title: 'Kotlin and Swift', why: 'For apps that need every phone feature, Android uses Kotlin and iPhone uses Swift.', lessons: ['mobile-kotlin-swift'] },
      { level: 2, short: 'Data', title: 'Saving data and calling APIs', why: 'Real apps load data from the internet and remember things when offline.', lessons: ['mobile-data'] },
      { level: 2, short: 'Publish', title: 'Publish your app', why: 'Test on a real phone, then put your app on Google Play or the App Store.', lessons: ['mobile-publish'] },
      { level: 3, short: 'Structure', title: 'Architecture and offline', why: 'Give each part one job, and keep working without a network.', lessons: ['mobile-architecture', 'mobile-offline-sync'] },
      { level: 3, short: 'Senses', title: 'Phone features and speed', why: 'Camera, location and messages, with respect for people and battery. And smooth lists.', lessons: ['mobile-device-features', 'mobile-performance'] },
      { level: 3, short: 'Quality', title: 'Tests and careful releases', why: 'You cannot take an app back, so release it in small steps.', lessons: ['mobile-quality-release'] },
      { level: 4, short: 'Master', title: 'A complete app', why: 'An expense app that you then rebuild for the store.', lessons: ['mobile-project-expenses'] }
    ]
  },
  {
    id: 'ai', name: 'AI and machine learning', badge: 'A', color: 'ai', end: 'AI engineer',
    short: 'Teach computers to learn from data',
    goal: 'Understand how AI really works and build small models yourself, in plain Python.',
    forWho: 'Curious people, students and developers who want to understand or work in AI and data.',
    build: ['A spam detector that learns from examples', 'A fruit classifier and a neuron that learns', 'A tiny text predictor, like a baby chatbot', 'Data analysis with pandas and a scikit-learn model', 'A help desk that knows when to ask a person'],
    langs: ['python', 'sql'],
    steps: [
      { level: 1, short: 'Python', title: 'Python basics', why: 'Python is the main language of AI, and it reads almost like English.', lessons: ['py-basics', 'py-decisions-loops', 'py-functions', 'py-lists-dicts', 'py-project'] },
      { level: 1, short: 'What is AI', title: 'What AI really is', why: 'Before building, know the difference between AI, machine learning and deep learning.', lessons: ['ai-what-is-ai'] },
      { level: 1, short: 'Data', title: 'Working with data', why: 'AI learns from data, and most data lives in databases. SQL is how you pull it out.', lessons: ['sql-select', 'sql-filter-group'] },
      { level: 2, short: 'Math', title: 'The math behind ML', why: 'Averages, probability and a little algebra explain why models work. You need less than you think.', lessons: ['ai-math'] },
      { level: 2, short: 'Learning', title: 'How machines learn', why: 'Watch learning happen: a program finds the best line through data by itself.', lessons: ['ml-how-machines-learn'] },
      { level: 2, short: 'Model', title: 'Your first model', why: 'Build a real classifier that predicts by looking at the most similar examples.', lessons: ['ml-first-model'] },
      { level: 2, short: 'Neurons', title: 'Neural networks', why: 'The building block of deep learning: a neuron that corrects itself from mistakes.', lessons: ['ml-neural-network'] },
      { level: 2, short: 'LLMs', title: 'Language models and prompts', why: 'Chatbots like ChatGPT and Claude predict the next word. See how, and learn to prompt well.', lessons: ['ai-language-models'] },
      { level: 2, short: 'Libraries', title: 'Real ML tools', why: 'Professionals use NumPy, pandas and scikit-learn to do all of this at scale.', lessons: ['ai-libraries'] },
      { level: 3, short: 'Testing', title: 'Honest testing and forests', why: 'Learn whether a model is really good, and meet the best models for tables.', lessons: ['ml-evaluation', 'ml-trees-forests'] },
      { level: 3, short: 'Deep', title: 'Deep learning and transformers', why: 'Look inside: how networks correct themselves, and how attention works.', lessons: ['ai-deep-learning', 'ai-transformers'] },
      { level: 3, short: 'Apps', title: 'AI with documents and tools', why: 'Let a model look things up and act, within limits.', lessons: ['ai-rag-agents'] },
      { level: 3, short: 'Care', title: 'Responsible and reliable', why: 'Measure fairness, protect data, and keep a model good for years.', lessons: ['ai-responsible', 'ai-mlops'] },
      { level: 4, short: 'Master', title: 'An honest help desk', why: 'A complete AI product that knows its limits.', lessons: ['ai-project-helpdesk'] }
    ]
  },
  {
    id: 'systems', name: 'Systems and speed', badge: 'C', color: 'sys', end: 'Systems developer',
    short: 'C, C++, Java, Go, C# and Rust: fast, compiled languages',
    goal: 'Learn the compiled languages behind operating systems, games, banks and cloud servers, starting close to the machine and ending with modern cloud code.',
    forWho: 'Engineering students, people preparing for coding interviews, and anyone curious about how fast software really works.',
    build: ['C programs that work directly with memory', 'A C++ program with classes and the standard library', 'Bank accounts as Java objects, with inheritance', 'A Go program that runs several jobs at once', 'A small database that survives a crash'],
    langs: ['c', 'cpp', 'java', 'go', 'csharp', 'rust'],
    steps: [
      { level: 1, short: 'C', title: 'C: close to the machine', why: 'C shows what the computer really does with memory. Every language after it makes more sense.', lessons: ['c-basics', 'c-pointers'] },
      { level: 2, short: 'C++', title: 'C++: speed with structure', why: 'C++ keeps the speed of C and adds classes and a big toolbox, so large programs stay organised.', lessons: ['cpp-basics', 'cpp-classes-stl'] },
      { level: 2, short: 'Java', title: 'Java: run anywhere', why: 'Java looks like C++ but cleans up memory for you and runs on any machine. Banks and big companies rely on it.', lessons: ['java-basics', 'java-oop'] },
      { level: 2, short: 'Go', title: 'Go: simple cloud code', why: 'Go takes lessons from all three: easy to read, fast, and made for servers that serve many users at once.', lessons: ['go-basics', 'go-concurrency'] },
      { level: 2, short: 'C#', title: 'C#: business, web and games', why: 'A friendly language with a large toolbox, also used in Unity.', lessons: ['csharp-basics', 'csharp-oop-linq'] },
      { level: 3, short: 'Rust', title: 'Rust: fast and safe', why: 'The compiler finds whole classes of mistakes before the program starts.', lessons: ['rust-basics', 'rust-ownership'] },
      { level: 3, short: 'Modern', title: 'Modern C++ and Java', why: 'Write short, safe code with the tools of today.', lessons: ['cpp-modern-memory', 'java-modern'] },
      { level: 3, short: 'Threads', title: 'Many things at once', why: 'Threads, locks, time limits and workers: the heart of every server.', lessons: ['cpp-threads', 'go-services'] },
      { level: 3, short: 'Speed', title: 'Why is it slow?', why: 'Look into the memory, and measure instead of guessing.', lessons: ['c-performance'] },
      { level: 4, short: 'Master', title: 'A small database', why: 'It survives a crash, because it writes everything down first.', lessons: ['go-project-store'] }
    ]
  },
  {
    id: 'cs', name: 'Computer science basics', badge: '01', color: 'cs', group: 'core', end: 'Strong problem solver',
    short: 'Data structures, algorithms and problem solving, from zero to master',
    goal: 'Understand how computers store data and solve problems quickly, from binary numbers to your own search engine.',
    forWho: 'Students, people preparing for coding interviews, and developers who want to know why some code is fast. Do Python basics first if you have never written code.',
    build: ['Linked lists, trees and hash tables from scratch', 'A shortest-route finder for a map', 'A small search engine with autocomplete'],
    langs: ['python'],
    steps: [
      { level: 1, short: 'Binary', title: 'How data is stored', why: 'Everything in a computer is made of bits, so we start there.', lessons: ['cs-binary'] },
      { level: 1, short: 'Speed', title: 'Measuring speed', why: 'Big O is the language for comparing solutions. You will use it in every step that follows.', lessons: ['cs-big-o'] },
      { level: 1, short: 'Lists', title: 'Keeping things in order', why: 'Arrays and linked lists are the base that other structures are built on.', lessons: ['cs-arrays-linked-lists'] },
      { level: 2, short: 'Stacks', title: 'Stacks, queues and hash tables', why: 'With lists understood, these three solve a huge number of everyday problems.', lessons: ['cs-stacks-queues', 'cs-hash-tables'] },
      { level: 2, short: 'Algorithms', title: 'Recursion, searching and sorting', why: 'Now use the structures: the classic methods that every programmer should know.', lessons: ['cs-recursion', 'cs-search-sort'] },
      { level: 3, short: 'Trees', title: 'Trees and graphs', why: 'Real data branches and connects. Recursion and queues from the last steps let you walk through it.', lessons: ['cs-trees', 'cs-graphs'] },
      { level: 3, short: 'DP', title: 'Dynamic programming', why: 'Recursion plus a memory: the technique that makes impossible problems quick.', lessons: ['cs-dynamic-programming'] },
      { level: 4, short: 'Master', title: 'Solve and build', why: 'Recognise patterns in new problems, then join everything in one project.', lessons: ['cs-problem-patterns', 'cs-project-search'] }
    ]
  },
  {
    id: 'net', name: 'Networking', badge: 'IP', color: 'net', group: 'core', end: 'Network engineer',
    short: 'How devices talk, from your Wi-Fi to the whole internet, from zero to master',
    goal: 'Understand, design and repair networks: addresses, DNS, routing, firewalls and the tools professionals use.',
    forWho: 'People aiming at IT support, networking, cloud or security jobs, and developers who want to know what happens behind a web request.',
    build: ['A subnet plan for a real office', 'A working model of routing, DNS and a firewall', 'A step-by-step method for finding network faults'],
    langs: ['python'],
    steps: [
      { level: 1, short: 'Packets', title: 'What a network is', why: 'Packets and layers explain everything that comes later.', lessons: ['net-basics'] },
      { level: 1, short: 'Addresses', title: 'Addresses and names', why: 'A packet needs an address, and people need names. See how both work.', lessons: ['net-ip-ports', 'net-dns'] },
      { level: 2, short: 'Subnets', title: 'Dividing networks', why: 'Once you can read an address, you can split a network into safe, tidy parts.', lessons: ['net-subnets'] },
      { level: 2, short: 'Protocols', title: 'TCP, UDP and HTTP', why: 'Addresses find the computer. Protocols decide how the two sides talk.', lessons: ['net-tcp-udp', 'net-http-tls'] },
      { level: 3, short: 'Routing', title: 'Routers and firewalls', why: 'Connect many networks together, and decide what may pass.', lessons: ['net-routing-nat'] },
      { level: 3, short: 'Scale', title: 'Networks for millions of users', why: 'The same ideas, used to keep big websites fast and always online.', lessons: ['net-load-balancing'] },
      { level: 4, short: 'Master', title: 'Repair and design', why: 'Find faults with a method, then design a complete network yourself.', lessons: ['net-troubleshooting', 'net-project-office'] }
    ]
  },
  {
    id: 'linux', name: 'Linux and operating systems', badge: '$_', color: 'lin', group: 'core', end: 'Linux administrator',
    short: 'The system behind most servers, from first command to master',
    goal: 'Use the terminal with confidence, run and protect servers, and automate the boring work.',
    forWho: 'Anyone who wants to work with servers, cloud, DevOps or security, and developers who want to feel at home in a terminal.',
    build: ['Scripts that make backups and reports', 'A server with safe logins and a firewall', 'A health monitor that runs by itself'],
    langs: [],
    steps: [
      { level: 1, short: 'Terminal', title: 'Meet Linux and the terminal', why: 'The terminal is the tool for everything else on this path.', lessons: ['linux-basics'] },
      { level: 1, short: 'Files', title: 'Files, searching and pipes', why: 'In Linux nearly everything is a file, so moving, reading and searching files comes first.', lessons: ['linux-files', 'linux-reading-searching'] },
      { level: 2, short: 'Users', title: 'Permissions and processes', why: 'Now control who may do what, and what is running.', lessons: ['linux-permissions', 'linux-processes'] },
      { level: 2, short: 'Services', title: 'Software and services', why: 'Install programs properly and keep them running after a restart.', lessons: ['linux-packages-services'] },
      { level: 3, short: 'Scripts', title: 'Scripts and text tools', why: 'You know the commands. Join them and let the computer repeat the work.', lessons: ['linux-shell-scripts', 'linux-text-tools'] },
      { level: 3, short: 'Inside', title: 'Inside the system, and out to servers', why: 'See how the system really works, then log in to remote machines safely.', lessons: ['linux-os-inside', 'linux-servers-ssh'] },
      { level: 4, short: 'Master', title: 'Build a health monitor', why: 'One project that uses every step of this path.', lessons: ['linux-project-monitor'] }
    ]
  },
  {
    id: 'security', name: 'Cybersecurity', badge: '**', color: 'sec', group: 'ops', end: 'Security analyst',
    short: 'Protect people, apps and networks, from zero to master',
    goal: 'Understand how attacks work so that you can stop them: safe logins, safe code, threat models, detection and incident response.',
    forWho: 'People who want a job in security, and everyone who builds software. It teaches defence and legal practice only. Python basics, Networking and Linux help a lot.',
    build: ['A login system that stores passwords safely', 'A detector that finds password attacks in a log', 'A settings auditor that writes a clear report'],
    langs: ['python'],
    steps: [
      { level: 1, short: 'Ideas', title: 'What security protects', why: 'Three goals and a few key words that every later step uses.', lessons: ['sec-basics'] },
      { level: 1, short: 'People', title: 'Passwords, phishing and malware', why: 'Most attacks begin here, and you can protect yourself today.', lessons: ['sec-passwords-mfa', 'sec-phishing-malware'] },
      { level: 2, short: 'Crypto', title: 'Cryptography', why: 'Hashes and keys are the building blocks for safe logins and HTTPS.', lessons: ['sec-cryptography'] },
      { level: 2, short: 'Apps', title: 'Safe logins and safe web apps', why: 'Use those blocks to build a login, then see why user input must never be trusted.', lessons: ['sec-login-systems', 'sec-web-attacks'] },
      { level: 3, short: 'Design', title: 'Threat models and weaknesses', why: 'Move from single bugs to whole systems: what can go wrong, and what to fix first.', lessons: ['sec-threat-modeling', 'sec-vulnerabilities'] },
      { level: 3, short: 'Detect', title: 'Detect and respond', why: 'No wall is perfect. Notice an attack early and handle it calmly.', lessons: ['sec-logs-detection', 'sec-incident-response'] },
      { level: 4, short: 'Master', title: 'Audit an application', why: 'Bring everything together in a report that people can act on.', lessons: ['sec-project-audit'] }
    ]
  },
  {
    id: 'cloud', name: 'Cloud computing', badge: '::', color: 'cloud', group: 'ops', end: 'Cloud architect',
    short: 'AWS, Azure and Google Cloud ideas, from zero to master',
    goal: 'Choose, secure, scale and price cloud systems, with ideas that work at every provider.',
    forWho: 'Developers and administrators who want to run things in the cloud. You need no cloud account and no credit card. Networking and Linux basics help.',
    build: ['A cost estimate and a private network plan', 'An access policy checker and an auto scaler', 'A complete, reviewed design for a ticket shop'],
    langs: ['python'],
    steps: [
      { level: 1, short: 'Cloud', title: 'What the cloud is', why: 'Know what you rent, and which part of the work stays yours.', lessons: ['cloud-basics'] },
      { level: 1, short: 'Cost', title: 'Places and prices', why: 'Understand the bill before you start anything.', lessons: ['cloud-regions-cost'] },
      { level: 2, short: 'Run', title: 'Compute and storage', why: 'The two things that every system needs: somewhere to run and somewhere to keep data.', lessons: ['cloud-compute', 'cloud-storage-databases'] },
      { level: 2, short: 'Protect', title: 'Access and networks', why: 'Now decide who may use those things, and from where.', lessons: ['cloud-iam', 'cloud-networking'] },
      { level: 3, short: 'Scale', title: 'Scaling, events and queues', why: 'Handle a crowd, and keep working when one part fails.', lessons: ['cloud-scaling', 'cloud-events-queues'] },
      { level: 4, short: 'Master', title: 'Think like an architect', why: 'Weigh cost, risk and speed, then design a full system and defend it.', lessons: ['cloud-architecture', 'cloud-project-design'] }
    ]
  },
  {
    id: 'devops', name: 'DevOps', badge: '>>', color: 'ops', group: 'ops', end: 'DevOps engineer',
    short: 'From code to live service, automatically, from zero to master',
    goal: 'Deliver small changes quickly and safely with containers, pipelines, infrastructure as code and monitoring.',
    forWho: 'Developers and administrators who want to automate the way to production. Do Git, Linux and a little Python first.',
    build: ['A container and a test pipeline', 'Models of Terraform and Kubernetes that show how they think', 'A release tool that goes back by itself'],
    langs: ['python'],
    steps: [
      { level: 1, short: 'Ideas', title: 'What DevOps means', why: 'The goal comes before the tools.', lessons: ['devops-basics'] },
      { level: 1, short: 'Teams', title: 'Git for teams', why: 'Every pipeline starts with a change in Git.', lessons: ['devops-git-teamwork'] },
      { level: 2, short: 'Docker', title: 'Containers', why: 'Pack the app so that it runs the same everywhere.', lessons: ['devops-containers', 'devops-compose'] },
      { level: 2, short: 'CI/CD', title: 'Test and publish automatically', why: 'With code in Git and a container to ship, a machine can do the rest.', lessons: ['devops-ci-cd'] },
      { level: 3, short: 'Scale', title: 'Infrastructure as code and Kubernetes', why: 'Describe servers and containers in files, and let tools keep them that way.', lessons: ['devops-iac', 'devops-kubernetes'] },
      { level: 3, short: 'Release', title: 'Release and watch', why: 'Release to a few users first, and use numbers to decide what is next.', lessons: ['devops-release-strategies', 'devops-monitoring'] },
      { level: 4, short: 'Master', title: 'Secure it and build it all', why: 'Protect the pipeline itself, then build a complete one.', lessons: ['devops-security', 'devops-project-pipeline'] }
    ]
  },
  {
    id: 'databases', name: 'Databases', badge: 'DB', color: 'db', group: 'data', end: 'Database expert',
    short: 'Store data safely and find it fast, from zero to master',
    goal: 'Design clean tables, write powerful SQL, make slow queries fast and keep data safe as it grows.',
    forWho: 'Every developer, future data analysts and data engineers. You can start without any SQL. Python basics help from the Advanced level on.',
    build: ['A complete, protected shop database', 'A tiny database that survives a crash', 'Models of caching, replication and sharding'],
    langs: ['sql', 'python'],
    steps: [
      { level: 1, short: 'SQL', title: 'Ask questions with SQL', why: 'Reading data comes first. You see results within a minute.', lessons: ['sql-select', 'sql-filter-group'] },
      { level: 1, short: 'Tables', title: 'Keys and joins', why: 'Real data lives in several tables. Learn to connect them.', lessons: ['db-tables-keys', 'db-joins'] },
      { level: 2, short: 'Design', title: 'Good design and powerful queries', why: 'Clean tables make every later query simpler.', lessons: ['db-normal-forms', 'db-advanced-queries'] },
      { level: 2, short: 'Safety', title: 'Transactions', why: 'Many people use the data at once. Keep it correct, even in a crash.', lessons: ['db-transactions'] },
      { level: 3, short: 'Speed', title: 'Indexes, and what happens inside', why: 'Understand why a query is slow, and how the database works underneath.', lessons: ['db-indexes', 'db-inside'] },
      { level: 3, short: 'Growth', title: 'NoSQL, operations and scaling', why: 'Choose the right kind of database, look after it, and prepare it for more users.', lessons: ['db-nosql', 'db-operations', 'db-scaling'] },
      { level: 4, short: 'Master', title: 'Build a shop database', why: 'Every idea of this path in one project.', lessons: ['db-project-shop'] }
    ]
  },
  {
    id: 'data', name: 'Data engineering and analytics', badge: '%', color: 'data', group: 'data', end: 'Data engineer or analyst',
    short: 'Turn raw data into good decisions, from zero to master',
    goal: 'Clean data, find honest answers, build pipelines that run every night, and explain the result to anyone.',
    forWho: 'Future data analysts and data engineers, and people who work with numbers. Do Python basics first, and the Databases path up to Intermediate.',
    build: ['A cleaning tool that explains every loss', 'A pipeline that can crash and continue', 'A full report with a recommendation'],
    langs: ['python', 'sql', 'r'],
    steps: [
      { level: 1, short: 'Question', title: 'Ask well, clean well', why: 'A clear question and clean data decide whether the answer is worth anything.', lessons: ['data-basics', 'data-cleaning'] },
      { level: 1, short: 'Charts', title: 'Numbers and charts', why: 'Learn what averages hide, and how to show the truth.', lessons: ['data-statistics', 'data-charts'] },
      { level: 2, short: 'SQL', title: 'Business questions in SQL', why: 'Companies keep their data in databases, so analysts live in SQL.', lessons: ['data-sql-analysis'] },
      { level: 2, short: 'Pipelines', title: 'Pipelines and warehouses', why: 'Answers are needed every day, so automate the way there.', lessons: ['data-pipelines', 'data-warehouse'] },
      { level: 2, short: 'R', title: 'R: the language of statistics', why: 'Universities and research use R. Whole columns at once, and tests built in.', lessons: ['r-basics', 'r-analysis'] },
      { level: 3, short: 'Trust', title: 'Data quality and experiments', why: 'Catch bad data early, and prove that an idea really works.', lessons: ['data-quality', 'data-experiments'] },
      { level: 3, short: 'Scale', title: 'Big data and streaming', why: 'When one computer or one night is not enough.', lessons: ['data-big-data', 'data-streaming'] },
      { level: 4, short: 'Master', title: 'From raw files to a decision', why: 'Build a small data platform and advise a real person.', lessons: ['data-project-report'] }
    ]
  },
  {
    id: 'testing', name: 'Software testing', badge: 'OK', color: 'test', group: 'data', end: 'Test engineer',
    short: 'Find bugs before users do, from zero to master',
    goal: 'Choose good test cases, automate them at every level, and help a team decide when software is ready.',
    forWho: 'People who want a first job in IT, future test engineers, and developers who want to sleep well. The first three lessons need very little code.',
    build: ['A unit test suite and a tiny test runner', 'Checkers for APIs, speed and accessibility', 'A quality gate that decides on a release'],
    langs: ['python', 'javascript'],
    steps: [
      { level: 1, short: 'Ideas', title: 'Why and what we test', why: 'Know the kinds of tests before you write one.', lessons: ['test-basics'] },
      { level: 1, short: 'Cases', title: 'Good cases and good reports', why: 'You can do this without automation, and it is the heart of the job.', lessons: ['test-cases', 'test-bug-reports'] },
      { level: 2, short: 'Unit', title: 'Unit tests, fakes and TDD', why: 'Now let the computer repeat your checks in a second.', lessons: ['test-unit', 'test-doubles', 'test-tdd'] },
      { level: 3, short: 'System', title: 'APIs and browsers', why: 'Parts that work alone must also work together.', lessons: ['test-integration-api', 'test-ui'] },
      { level: 3, short: 'Quality', title: 'Speed, access and hidden bugs', why: 'Correct is not enough: it must be fast, usable for everyone, and strong against strange input.', lessons: ['test-performance', 'test-accessibility', 'test-advanced'] },
      { level: 4, short: 'Master', title: 'A test strategy', why: 'Decide what matters most, and when it is safe to release.', lessons: ['test-project-strategy'] }
    ]
  },
  {
    id: 'design', name: 'UI and UX design', badge: 'UX', color: 'ux', group: 'make', end: 'Product designer',
    short: 'Design things people love to use, from zero to master',
    goal: 'Find out what people need, design clear screens, test them with real users, and defend honest design.',
    forWho: 'Future designers, developers who want better screens, and founders. You do not need to draw. HTML and CSS basics help you to change the examples.',
    build: ['A clickable wireframe', 'A small design system with dark mode', 'A tested booking screen for your portfolio'],
    langs: ['html', 'css', 'javascript'],
    steps: [
      { level: 1, short: 'People', title: 'Understand people first', why: 'Good design starts with a real need, not with a colour.', lessons: ['ux-basics', 'ux-research'] },
      { level: 1, short: 'Sketch', title: 'Plan the way', why: 'Grey boxes let you try five ideas in an hour.', lessons: ['ux-wireframes'] },
      { level: 2, short: 'Look', title: 'Layout, colour and type', why: 'These basics make every screen clear and calm.', lessons: ['ux-layout', 'ux-color-type'] },
      { level: 2, short: 'Forms', title: 'Forms that help', why: 'This is where people give up, so this is where you can help most.', lessons: ['ux-forms'] },
      { level: 3, short: 'System', title: 'Design systems and touch', why: 'Keep a large product consistent, on every screen.', lessons: ['ux-design-systems', 'ux-mobile-motion'] },
      { level: 3, short: 'Test', title: 'Test it, and stay honest', why: 'See with your own eyes what works, and refuse the tricks.', lessons: ['ux-usability-testing', 'ux-honest-design'] },
      { level: 4, short: 'Master', title: 'A complete design project', why: 'From the need to a tested prototype, told as a portfolio case.', lessons: ['ux-project-booking'] }
    ]
  },
  {
    id: 'games', name: 'Game development', badge: 'XP', color: 'game', group: 'make', end: 'Game developer',
    short: 'Build real games that run in your browser, from zero to master',
    goal: 'Understand the game loop, physics, enemies, 3D and multiplayer, and finish a complete game.',
    forWho: 'Everyone who has ever wanted to make a game. Do JavaScript basics first. The lessons need no game engine.',
    build: ['A star-catching game', 'A platform game with your own levels', 'A complete arcade game with waves and power-ups'],
    langs: ['javascript', 'html', 'python'],
    steps: [
      { level: 1, short: 'Move', title: 'Your first game', why: 'After two lessons, you have something to play.', lessons: ['game-loop', 'game-input-collision'] },
      { level: 2, short: 'Jump', title: 'Physics and platforms', why: 'Gravity is two lines of code. Good feeling takes a few more.', lessons: ['game-physics'] },
      { level: 2, short: 'Fun', title: 'Make it fun', why: 'Rules and reactions decide if people want to play again.', lessons: ['game-design', 'game-feel'] },
      { level: 3, short: 'Enemies', title: 'Enemies and 3D', why: 'Give your world opponents, and depth.', lessons: ['game-ai', 'game-3d'] },
      { level: 3, short: 'Engine', title: 'Engines and speed', why: 'Use the tools of the professionals, and keep the game fair and smooth.', lessons: ['game-engines', 'game-fixed-timestep'] },
      { level: 3, short: 'Online', title: 'Together, and out into the world', why: 'Play over the network, and bring a game to its players.', lessons: ['game-multiplayer', 'game-publish'] },
      { level: 4, short: 'Master', title: 'A complete arcade game', why: 'All parts of the path in one finished game.', lessons: ['game-project-space'] }
    ]
  },
  {
    id: 'iot', name: 'IoT and electronics', badge: 'IoT', color: 'iot', group: 'make', end: 'IoT engineer',
    short: 'Connect sensors and machines to the internet, from zero to master',
    goal: 'Understand circuits, program small chips, send data safely, and run thousands of devices.',
    forWho: 'Curious people who like to build things. You need no hardware: everything is simulated here, and free simulators do the rest. Python basics help.',
    build: ['A blinking light and a sensor with a filter', 'Your own small message broker', 'A smart greenhouse that survives faults'],
    langs: ['python', 'cpp'],
    steps: [
      { level: 1, short: 'Power', title: 'Electricity and your first chip', why: 'A little theory, and then the light blinks.', lessons: ['iot-electricity', 'iot-first-circuit'] },
      { level: 2, short: 'Sense', title: 'Sensors and quick reactions', why: 'Measure reliably, and never miss a button press.', lessons: ['iot-sensors', 'iot-responsive-code'] },
      { level: 2, short: 'Connect', title: 'Wires and networks', why: 'Let chips talk to each other, and to the world.', lessons: ['iot-buses', 'iot-mqtt'] },
      { level: 3, short: 'Control', title: 'Control and power', why: 'Keep things steady, and make a battery last for years.', lessons: ['iot-control', 'iot-power-radio'] },
      { level: 3, short: 'Fleet', title: 'Safe, and in large numbers', why: 'Protect devices, update them, and look after thousands.', lessons: ['iot-security', 'iot-fleet'] },
      { level: 4, short: 'Master', title: 'A smart greenhouse', why: 'Sensors, control and safety, tested against a simulated world.', lessons: ['iot-project-greenhouse'] }
    ]
  },
  {
    id: 'blockchain', name: 'Blockchain', badge: '#', color: 'chain', group: 'make', end: 'Blockchain developer',
    short: 'Understand how it works and where it fails, from zero to master',
    goal: 'Build the main parts of a blockchain yourself, write safer contracts, and judge honestly when the technology makes sense.',
    forWho: 'Developers and curious people who want facts instead of promises. Do Python basics and the cryptography lesson first. This is not investment advice.',
    build: ['A tiny blockchain with mining', 'An escrow contract, tested against misuse', 'A certificate system that anyone can check'],
    langs: ['python'],
    steps: [
      { level: 1, short: 'Chain', title: 'What it is, and when you need it', why: 'See through the noise with 25 lines of code.', lessons: ['chain-basics'] },
      { level: 1, short: 'Keys', title: 'Keys and wallets', why: 'Learn what a signature is, and how to avoid the common scams.', lessons: ['chain-keys-wallets'] },
      { level: 2, short: 'Money', title: 'Transactions and agreement', why: 'How strangers agree on one list without a boss.', lessons: ['chain-transactions', 'chain-consensus'] },
      { level: 2, short: 'Proof', title: 'Merkle trees', why: 'A small, clever idea that is useful far beyond blockchains.', lessons: ['chain-merkle'] },
      { level: 3, short: 'Contracts', title: 'Smart contracts and tokens', why: 'Programs that hold money need special care.', lessons: ['chain-smart-contracts', 'chain-tokens'] },
      { level: 3, short: 'Risk', title: 'Security and finance', why: 'Learn from famous attacks, and understand the risks behind the returns.', lessons: ['chain-security', 'chain-defi', 'chain-scaling-privacy'] },
      { level: 4, short: 'Master', title: 'Certificates that nobody can fake', why: 'Design a complete system, and decide what does not belong on a chain.', lessons: ['chain-project-certificates'] }
    ]
  }
);
