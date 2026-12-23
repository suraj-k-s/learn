// The A-Z of IT technologies. One line each:  Name | area | plain explanation | optional link (lesson-id, lang-id or track-id)
// Order does not matter: the page sorts them. Names must be unique.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
TP.az = `
Attention|AI and data|The part of a language model that decides which words matter for each other.|lesson-ai-transformers
Backpropagation|AI and data|How a network finds out which weight caused how much of a mistake.|lesson-ai-deep-learning
Bias|AI and data|When a model treats groups unfairly because its data did.|lesson-ai-responsible
Borrow checker|Languages|The part of the Rust compiler that checks who may read or change a value.|lesson-rust-ownership
Core Web Vitals|Web|Three measurements that show how fast and calm a page feels.|lesson-web-performance
Cross-validation|AI and data|Testing a model several times, each time with another part of the data.|lesson-ml-evaluation
CSRF|Security|A trick where another website sends a request in your name.|lesson-web-sessions
Data frame|AI and data|A table in R or pandas, where each column holds one kind of value.|lesson-r-basics
Decision tree|AI and data|A model that asks simple questions until it reaches an answer.|lesson-ml-trees-forests
Drift|AI and data|A model gets worse because the world has changed.|lesson-ai-mlops
Embedding|AI and data|A list of numbers that stands for the meaning of a text or picture.|lesson-ai-rag-agents
Hydration|Web|JavaScript connects itself to a page that is already visible.|lesson-web-rendering
Jank|Mobile|A stutter, because a picture was not ready in time.|lesson-mobile-performance
LINQ|Languages|A way to ask questions of collections in C#, similar to SQL.|lesson-csharp-oop-linq
Mutex|Computer science|A lock that lets only one thread in at a time.|lesson-cpp-threads
MVVM|Mobile|Splits an app into screen, state and data, so that each part has one job.|lesson-mobile-architecture
Offline first|Mobile|An app works with its own data at once, and synchronises later.|lesson-mobile-offline-sync
Overfitting|AI and data|A model learned its examples by heart and fails with new ones.|lesson-ml-evaluation
Ownership|Languages|The rule in Rust that every value has exactly one owner.|lesson-rust-ownership
Prepared statement|Databases|Sends the SQL and the data separately, which prevents SQL injection.|lesson-php-web-apps
Promise|Web|A receipt for a value that arrives later in JavaScript.|lesson-web-async
Prompt injection|Security|Hidden commands in a text that try to misuse an AI.|lesson-ai-rag-agents
Push notification|Mobile|A short message that a server sends to a phone.|lesson-mobile-device-features
PWA|Web|A website that can be installed and works offline.|lesson-web-offline
Race condition|Computer science|The result depends on who happens to be faster.|lesson-cpp-threads
Random forest|AI and data|Many different decision trees that vote together.|lesson-ml-trees-forests
Service worker|Web|A script between a page and the network that can answer from a cache.|lesson-web-offline
Session|Web|The server remembers who you are after the login.|lesson-web-sessions
Smart pointer|Languages|A C++ helper that frees memory by itself.|lesson-cpp-modern-memory
SSR|Web|Server-side rendering: the server makes the finished page for each request.|lesson-web-rendering
Staged rollout|Mobile|A new version goes to a few users first, and then to all.|lesson-mobile-quality-release
Write-ahead log|Databases|Write down a change before you make it, so that a crash loses nothing.|lesson-go-project-store
ADC|Hardware|Turns a voltage into a number that a computer can use.|lesson-iot-sensors
Collision detection|Games and 3D|Finding out whether two things in a game touch.|lesson-game-input-collision
Consensus|Blockchain|How many computers agree on one version of the truth.|lesson-chain-consensus
Dark pattern|Design|A design trick that pushes people into something they did not want.|lesson-ux-honest-design
DeFi|Blockchain|Financial services that run as programs on a blockchain.|lesson-chain-defi
Delta time|Games and 3D|The time since the last frame, used to move things at the same speed everywhere.|lesson-game-loop
Design token|Design|A named value, such as a colour, that is used across a whole product.|lesson-ux-design-systems
Digital twin|Hardware|A copy of a real device's state, kept in software.|lesson-iot-fleet
ESP32|Hardware|A cheap chip with Wi-Fi and Bluetooth for home-made devices.|lesson-iot-first-circuit
Fitts's law|Design|Bigger and closer targets are quicker to hit.|lesson-ux-mobile-motion
FPS|Games and 3D|Frames per second: how many pictures a game draws each second.|lesson-game-loop
Game loop|Games and 3D|Read the input, move everything, draw, and repeat.|lesson-game-loop
GPIO|Hardware|Pins that a program can switch or read.|lesson-iot-first-circuit
I2C|Hardware|Two wires that let many small chips talk to each other.|lesson-iot-buses
LoRaWAN|Hardware|Radio over kilometres with very little power, for tiny messages.|lesson-iot-power-radio
Merkle tree|Blockchain|A tree of fingerprints that proves an entry belongs to a large list.|lesson-chain-merkle
Netcode|Games and 3D|The part of a game that keeps all players in step over the network.|lesson-game-multiplayer
Ohm's law|Hardware|Voltage is current times resistance.|lesson-iot-electricity
OTA update|Hardware|New software for a device, sent through the air.|lesson-iot-security
Particle system|Games and 3D|Many tiny moving pieces that make fire, smoke or sparks.|lesson-game-feel
Persona|Design|A short description of a typical user, based on research.|lesson-ux-research
PID controller|Hardware|A method that keeps a value steady, such as the heat in an oven.|lesson-iot-control
Private key|Blockchain|The secret number that controls what belongs to an address.|lesson-chain-keys-wallets
Proof of stake|Blockchain|Validators deposit coins and lose some if they cheat.|lesson-chain-consensus
Proof of work|Blockchain|Computers solve hard puzzles to earn the right to write a block.|lesson-chain-consensus
PWM|Hardware|Switching very quickly on and off to dim a light or slow a motor.|lesson-iot-sensors
Reentrancy|Blockchain|A contract is called again before it has finished, and pays out twice.|lesson-chain-security
Rollup|Blockchain|Calculates many transactions outside a chain and records a short summary on it.|lesson-chain-scaling-privacy
Seed phrase|Blockchain|Words that restore a wallet. Never share them with anyone.|lesson-chain-keys-wallets
Sensor|Hardware|A part that measures something, such as heat, light or movement.|lesson-iot-sensors
Shader|Games and 3D|A small program on the graphics card that calculates positions and colours.|lesson-game-3d
Stablecoin|Blockchain|A token that tries to keep the value of a normal currency.|lesson-chain-tokens
Typography|Design|Choosing and arranging letters so that text is easy to read.|lesson-ux-color-type
Usability testing|Design|Watching real people try a design.|lesson-ux-usability-testing
User flow|Design|The steps from the start to the goal.|lesson-ux-wireframes
Wallet|Blockchain|An app or device that keeps your keys, not your coins.|lesson-chain-keys-wallets
White space|Design|Empty space that makes a screen clear.|lesson-ux-layout
Zero-knowledge proof|Blockchain|Proves that something is true without revealing why.|lesson-chain-scaling-privacy
Accessibility|Design|Making products work for everyone, including people with disabilities.|lesson-test-accessibility
Apache Airflow|AI and data|Runs data steps in the right order and on time.|lesson-data-quality
CAP theorem|Databases|When the network breaks, a spread-out database must choose between correct and available.|lesson-db-scaling
Code coverage|Testing|The share of your code that the tests actually run.|lesson-test-unit
Cohort|AI and data|A group of people who started in the same period, followed over time.|lesson-data-sql-analysis
Data engineer|AI and data|A person who brings data together and keeps it clean and on time.|lesson-data-basics
dbt|AI and data|A tool for building and testing data steps written in SQL.|lesson-data-quality
DuckDB|Databases|A small, very fast database for analysis that runs on one computer.|lesson-data-warehouse
End-to-end testing|Testing|Testing the whole app the way a person uses it.|lesson-test-ui
Exploratory testing|Testing|Using an app with curiosity and a goal, to find what nobody expected.|lesson-test-bug-reports
Foreign key|Databases|A column that points to a row in another table.|lesson-db-tables-keys
Fuzzing|Security|Throwing strange input at a program to see if it breaks.|lesson-test-advanced
Integration testing|Testing|Checking that separate parts work together.|lesson-test-integration-api
Join|Databases|Matching the rows of two tables in one query.|lesson-db-joins
k6|Testing|A free tool for load tests, written as small scripts.|lesson-test-performance
Median|AI and data|The middle value. It is not pulled away by a few extreme ones.|lesson-data-statistics
Migration|Databases|A numbered script that changes the tables of a database.|lesson-db-operations
Mock|Testing|A pretended part that lets you test without the real thing.|lesson-test-doubles
Normalization|Databases|Designing tables so that each fact is stored only once.|lesson-db-normal-forms
Parquet|AI and data|A compact file format that stores tables by column.|lesson-data-big-data
Primary key|Databases|The column that identifies each row.|lesson-db-tables-keys
pytest|Testing|The most used tool for writing tests in Python.|lesson-test-unit
Replication|Databases|Keeping copies of the same data on several servers.|lesson-db-scaling
Schema|Databases|The plan of a database: its tables, columns and rules.|lesson-db-tables-keys
Sharding|Databases|Splitting data over several servers, each with its own part.|lesson-db-scaling
Star schema|Databases|A design for reports: events in the middle, descriptions around them.|lesson-data-warehouse
Stream processing|AI and data|Handling each event as soon as it arrives.|lesson-data-streaming
Test pyramid|Testing|Many small fast tests, and only a few slow ones for the whole app.|lesson-test-basics
Transaction|Databases|Several changes that happen together or not at all.|lesson-db-transactions
WCAG|Design|The international rules for accessible websites.|lesson-test-accessibility
Window function|Databases|SQL that ranks or adds up rows without melting them together.|lesson-db-advanced-queries
Blue-green deployment|DevOps|Running the new version next to the old one, then switching all visitors at once.|lesson-devops-release-strategies
Brute force|Security|Trying many passwords until one works.|lesson-sec-logs-detection
Canary release|DevOps|Giving a new version to a few users first and watching the numbers.|lesson-devops-release-strategies
CVE|Security|A public number for one known weakness in a product.|lesson-sec-vulnerabilities
Disaster recovery|Cloud|The plan for getting a system back after a big failure.|lesson-cloud-architecture
Docker Compose|DevOps|Starts several containers together from one file.|lesson-devops-compose
Feature flag|DevOps|A switch that turns a feature on or off without a new release.|lesson-devops-release-strategies
High availability|Cloud|Building a system so that one broken part does not stop it.|lesson-cloud-scaling
Idempotent|Computer science|Doing something twice has the same result as doing it once.|lesson-cloud-events-queues
Least privilege|Security|Giving everyone only the rights they need, and no more.|lesson-sec-threat-modeling
OpenTofu|DevOps|An open-source tool that grew out of Terraform and works in much the same way.|lesson-devops-iac
Password manager|Security|Creates and remembers a different strong password for every site.|lesson-sec-passwords-mfa
Pull request|DevOps|Asking your team to review a change before it is added to the main code.|lesson-devops-git-teamwork
Rollback|DevOps|Going back to the last version that worked.|lesson-devops-project-pipeline
SBOM|Security|Software bill of materials: a list of everything inside a program.|lesson-devops-security
SLO|DevOps|Service level objective: the goal for how reliable a service should be.|lesson-devops-monitoring
Threat model|Security|Thinking through what could go wrong with a system before it happens.|lesson-sec-threat-modeling
.NET|Web|Microsoft's free platform for building web, desktop, mobile and cloud apps, mostly with C#.|lesson-csharp-basics
2FA|Security|Two-factor authentication: a password plus a second proof, such as a code on your phone. It stops most stolen-password attacks.|lesson-sec-passwords-mfa
3D printing|Hardware|Building solid objects layer by layer from a digital model. Used for prototypes, spare parts and medical models.
5G|Networking|The fifth generation of mobile networks, with higher speed and shorter delays than 4G.
A/B testing|Testing|Showing two versions of a page to different visitors and measuring which one works better.|lesson-data-experiments
Access control|Security|Rules that decide who may see or change something.|lesson-sec-login-systems
ACID|Databases|Four promises of a reliable database: changes are complete, valid, separate from each other and permanent.|lesson-db-transactions
Active Directory|Systems|Microsoft's system for managing users, computers and permissions in a company.
Agile|Ways of working|Building software in small steps, showing it often and adjusting to feedback.
AI agent|AI and data|An AI model that can use tools and take several steps to finish a task, instead of only answering.|lesson-ai-rag-agents
Ajax|Web|Loading new data into a web page without reloading the whole page.
Algorithm|Computer science|An exact list of steps that solves a problem.|lesson-cs-big-o
Android|Mobile|Google's mobile operating system, built on Linux and used on most of the world's phones.|lesson-mobile-kotlin-swift
Android Studio|Mobile|The official free program for writing and testing Android apps.
Angular|Web|A complete framework from Google for building large web apps with TypeScript.
Ansible|DevOps|Sets up many servers automatically from simple text files, over SSH.|lesson-devops-iac
Antivirus|Security|Software that finds and removes harmful programs.
Apache HTTP Server|Web|A long-serving, free web server that delivers pages to browsers.
Apache Kafka|AI and data|Moves huge streams of events between systems in real time, such as orders, clicks and payments.|lesson-data-streaming
Apache Spark|AI and data|Processes very large data by sharing the work between many computers.|lesson-data-big-data
API|Web|A set of rules that lets one program ask another for data or work.|lesson-backend-apis
AR|Games and 3D|Augmented reality: digital objects placed on top of the real world through a phone or glasses.
Arduino|Hardware|A cheap, friendly circuit board for learning electronics and building small devices.|lesson-iot-first-circuit
Array|Computer science|A list of items kept side by side in memory, so any position can be read at once.|lesson-cs-arrays-linked-lists
Artificial intelligence|AI and data|Making computers do tasks that seem to need human thinking.|lesson-ai-what-is-ai
ASP.NET Core|Web|Microsoft's free framework for building websites and APIs with C#.
Assembly language|Languages|Instructions very close to what the processor runs. Used for tiny devices and extreme speed.
Authentication|Security|Checking who you are, for example with a password or fingerprint.|lesson-sec-login-systems
Authorization|Security|Checking what you are allowed to do, after you have logged in.|lesson-sec-login-systems
Auto scaling|Cloud|Adding servers when many people visit, and removing them when it is quiet.|lesson-cloud-scaling
AWS|Cloud|Amazon Web Services: the largest cloud provider, renting servers, storage, databases and more.|lesson-cloud-basics
Azure|Cloud|Microsoft's cloud platform, popular with companies that already use Microsoft tools.|lesson-cloud-basics
Backend|Web|The part of an app that runs on a server: rules, data and logins.|lesson-backend-apis
Backup|Systems|A second copy of your data, kept in another place. It only counts if you have tested restoring it.|lesson-cloud-architecture
Bandwidth|Networking|How much data a connection can carry each second.|lesson-net-basics
Bash|Languages|The most common Linux shell: type commands or put them in scripts.|lesson-linux-shell-scripts
Batch processing|AI and data|Collecting work and doing it all together, for example every night.|lesson-data-streaming
Big data|AI and data|Data that is too large or too fast for one computer, so the work is shared.|lesson-data-big-data
Big O|Computer science|A way to describe how the work grows when the data grows.|lesson-cs-big-o
BigQuery|AI and data|Google Cloud's service for running SQL on huge amounts of data.|lesson-data-warehouse
Binary|Computer science|Numbers written with only 0 and 1. All computer data is stored this way.|lesson-cs-binary
Binary search|Computer science|Finds an item in sorted data by removing half each time.|lesson-cs-search-sort
BIOS and UEFI|Hardware|Small built-in software that starts the computer and then hands over to the operating system.
Bitcoin|Blockchain|The first cryptocurrency: digital money recorded on a public blockchain.|lesson-chain-consensus
Blender|Games and 3D|A free, professional program for 3D models, animation and video.
Blockchain|Blockchain|A shared list of records that many computers keep, made so that old entries are very hard to change.|track-blockchain
Bluetooth|Networking|Short-distance wireless connection for headphones, keyboards and watches.|lesson-iot-power-radio
Bootstrap|Web|A ready-made set of CSS styles and parts for building web pages quickly.
Botnet|Security|Many infected devices controlled by an attacker, often used to flood websites.
Browser|Web|The program that fetches and shows web pages, such as Chrome, Firefox or Safari.|lesson-start-internet
Bug|Testing|A mistake in a program that makes it behave wrongly.|lesson-test-bug-reports
Business intelligence|AI and data|Turning company data into charts and reports that help people decide.|lesson-data-charts
C|Languages|A small, fast language close to the machine. Operating systems are written in it.|lang-c
C#|Languages|Microsoft's modern language for business apps, web backends and Unity games.|lang-csharp
C++|Languages|C with classes and a large toolbox. Used for games, browsers and fast systems.|lang-cpp
Cache|Computer science|A small, fast store for things you will probably need again soon.|lesson-db-nosql
CAPTCHA|Security|A small test that tries to tell people from automated programs.
Cassandra|Databases|A database spread over many servers, made for huge amounts of writing with no single point of failure.|lesson-db-nosql
CDN|Networking|Copies of a site's files kept in many cities, so visitors download from nearby.|lesson-net-load-balancing
Certificate|Security|A digital document that proves a website really holds its domain name.|lesson-net-http-tls
Chatbot|AI and data|A program you talk to in normal language.|lesson-ai-language-models
Chef|DevOps|An older tool for setting up and managing many servers with code.
CI/CD|DevOps|Testing and publishing every code change automatically.|lesson-devops-ci-cd
Cisco|Networking|A major maker of routers and switches. Its CCNA certificate is a well-known start in networking.
CLI|Systems|Command-line interface: controlling a program by typing.|lesson-linux-basics
Clojure|Languages|A modern Lisp-style language that runs on the Java platform.
Cloud computing|Cloud|Renting computers, storage and services over the internet instead of buying them.|lesson-cloud-basics
Cloudflare|Networking|A company that protects and speeds up websites, with DNS, CDN and security services.
CMS|Web|Content management system: lets people edit a website without code.
COBOL|Languages|A language from 1959 that still runs many banking and government systems.
Compiler|Computer science|Translates a whole program into machine code before it runs.|lesson-c-basics
Computer vision|AI and data|Teaching computers to understand photos and video.
Concurrency|Computer science|Dealing with many tasks during the same period of time.|lesson-go-concurrency
Container|DevOps|An app packed with everything it needs, so it runs the same everywhere.|lesson-devops-containers
Cookie|Web|A small piece of text a website keeps in your browser, for example to remember your login.|lesson-web-sessions
CPU|Hardware|The main processor: it carries out the instructions of programs.|lesson-start-computer
CRM|Business systems|Customer relationship management: software that keeps track of customers and sales.
Cron|Systems|Runs commands on a schedule on Linux.|lesson-linux-project-monitor
Cross-site scripting|Security|XSS: an attack that sneaks harmful code into a web page. Prevented by escaping what users type.|lesson-sec-web-attacks
CRUD|Databases|Create, read, update, delete: the four basic things you do with data.
Cryptography|Security|The mathematics of keeping messages secret and proving who sent them.|lesson-sec-cryptography
CSS|Web|The language that gives web pages colour, spacing and layout.|lang-css
CSV|AI and data|A simple text file for tables, with commas between the columns.|lesson-data-cleaning
Cybersecurity|Security|Protecting computers, networks and data from attack and accident.|track-security
Cypress|Testing|A tool that tests web apps by clicking through them in a real browser.|lesson-test-ui
Dart|Languages|Google's language behind Flutter apps.|lang-dart
Dashboard|AI and data|One screen that shows the most important numbers.|lesson-data-charts
Data analysis|AI and data|Cleaning and exploring data to answer questions.|lesson-data-basics
Data lake|AI and data|A large store that keeps raw data of every kind until it is needed.|lesson-data-warehouse
Data pipeline|AI and data|Automatic steps that move data from one place to another and clean it on the way.|lesson-data-pipelines
Data science|AI and data|Using statistics, code and knowledge of a subject to learn from data.|track-ai
Data structure|Computer science|A way to organise data so that some jobs become fast.|track-cs
Data warehouse|AI and data|A database organised for reports and analysis across a whole company.|lesson-data-warehouse
Database|Databases|An organised store for data that many users can search and change safely.|track-databases
Databricks|AI and data|A cloud platform for data engineering and machine learning, built around Apache Spark.
DDoS|Security|Flooding a website with traffic from many devices so that real visitors cannot get in.
Deadlock|Computer science|Two tasks each wait for the other, so neither can continue.|lesson-linux-os-inside
Debugging|Testing|Finding and fixing the cause of a bug.|lesson-test-bug-reports
Deep learning|AI and data|Machine learning with neural networks that have many layers.|lesson-ml-neural-network
Dependency|DevOps|Other people's code that your project needs in order to work.|lesson-devops-security
Design system|Design|A shared set of colours, parts and rules that keeps a product looking consistent.|lesson-ux-design-systems
DevOps|DevOps|Developers and operations working as one team, with automation from code to live service.|track-devops
DevSecOps|Security|DevOps with security checks built into every step.|lesson-devops-security
DHCP|Networking|Gives each device on a network an IP address automatically.|lesson-net-ip-ports
Digital signature|Security|Proof that a file or message came from a certain sender and was not changed.|lesson-sec-cryptography
Django|Web|A complete Python framework for building websites, with login and admin pages included.
DNS|Networking|Turns names such as example.com into IP addresses.|lesson-net-dns
Docker|DevOps|The most popular tool for building and running containers.|lesson-devops-containers
DOM|Web|The browser's live tree of a web page, which JavaScript can change.|lesson-js-dom
Domain name|Networking|The human-friendly address of a website.|lesson-net-dns
Dynamic programming|Computer science|Solving each small problem once and saving the answer.|lesson-cs-dynamic-programming
Edge computing|Cloud|Doing work near the user or device instead of in a faraway data centre.|lesson-iot-fleet
Elasticsearch|Databases|A search engine for your own data, used for site search and logs.
Elixir|Languages|A language for systems that must handle many connections and stay up, such as chat.
Embedded system|Hardware|A small computer built into something else, such as a washing machine or a car.|lesson-iot-first-circuit
Encryption|Security|Scrambling data so that only someone with the key can read it.|lesson-sec-cryptography
Endpoint|Web|One address of an API that does one job.|lesson-backend-apis
ERP|Business systems|Enterprise resource planning: one system for finance, stock, staff and orders.
Ethereum|Blockchain|A blockchain that can also run programs, called smart contracts.|lesson-chain-smart-contracts
Ethernet|Networking|The standard for wired networks: the cable from your computer to the router.
Ethical hacking|Security|Attacking a system with written permission, to find weak points before criminals do.|lesson-sec-vulnerabilities
ETL|AI and data|Extract, transform, load: take data out, clean it, and put it where it will be used.|lesson-data-pipelines
Excel|Business systems|Microsoft's spreadsheet program, still the most used data tool in offices.
Express|Web|A small, popular framework for building servers with Node.js.
FastAPI|Web|A modern Python framework for building fast APIs with little code.
Fiber optics|Networking|Cables that carry data as light: very fast over long distances.
Figma|Design|A design tool in the browser where teams draw screens and prototypes together.|lesson-ux-wireframes
File system|Systems|How the operating system organises files on a disk.|lesson-linux-files
Fine-tuning|AI and data|Training an existing AI model a little more on your own examples.
Firebase|Cloud|Google's ready-made backend for apps: database, login, storage and hosting.
Firewall|Security|Allows or blocks network traffic according to rules.|lesson-net-routing-nat
Flask|Web|A small Python framework for simple websites and APIs.
Flutter|Mobile|Google's toolkit for building Android and iOS apps from one set of code.|lesson-mobile-flutter-first-app
Fortran|Languages|One of the oldest languages, still used for weather models and scientific calculation.
Framework|Web|A ready-made structure for an app, so you write only the parts that are special to you.
Frontend|Web|The part of an app that people see and touch.|track-web
Full stack|Web|Working on both the frontend and the backend.|track-web
Function|Computer science|A named block of code that you can use again and again.|lesson-start-logic
Functional programming|Computer science|A style that builds programs from functions and avoids changing data.
Game engine|Games and 3D|Software that provides graphics, physics and sound, so you can focus on the game.|lesson-game-engines
Generative AI|AI and data|AI that creates text, images, sound or code.|lesson-ai-language-models
Git|DevOps|Saves every version of your code and lets teams work together.|lesson-git-basics
GitHub|DevOps|The most popular website for storing Git projects and working on them together.|lesson-git-basics
GitHub Actions|DevOps|Runs tests and publishing steps automatically when code on GitHub changes.|lesson-devops-ci-cd
GitLab|DevOps|A Git platform with CI/CD built in, which you can also run on your own server.
Go|Languages|Google's simple, fast language for servers and cloud tools.|lang-go
Godot|Games and 3D|A free, open-source game engine that is friendly to beginners.|lesson-game-engines
Google Cloud|Cloud|Google's cloud platform, strong in data, AI and Kubernetes.|lesson-cloud-basics
GPS|Hardware|Satellites that let a device work out where it is.
GPT|AI and data|A family of language models from OpenAI. The letters stand for generative pre-trained transformer.|lesson-ai-language-models
GPU|Hardware|A processor that does thousands of small calculations at once. Used for graphics and AI.
Gradle|Mobile|The tool that builds Android and many Java projects.
Grafana|DevOps|Draws live dashboards from monitoring data.|lesson-devops-monitoring
Graph|Computer science|Things joined by links, such as roads or friendships.|lesson-cs-graphs
Graph database|Databases|A database made for connections, such as Neo4j.|lesson-db-nosql
GraphQL|Web|A way to ask an API for exactly the fields you need, and nothing more.
gRPC|Web|A fast way for services to call each other, often used inside large systems.
GUI|Design|Graphical user interface: windows, buttons and icons.
Hadoop|AI and data|An older system for storing and processing big data on many computers.|lesson-data-big-data
Hardware|Hardware|The parts of a computer you can touch.|lesson-start-computer
Hash function|Computer science|Turns any data into a short, fixed-size number.|lesson-sec-cryptography
Hash table|Computer science|Finds a value by its key almost instantly.|lesson-cs-hash-tables
Haskell|Languages|A purely functional language, loved in research and good for training your thinking.
Heap|Computer science|A tree-shaped structure that always gives you the smallest or largest item quickly.
Helm|DevOps|A package manager for Kubernetes apps.
Hexadecimal|Computer science|A short way to write binary, using 0-9 and A-F.|lesson-cs-binary
Hosting|Web|Keeping your website on a computer that is always online.|lesson-deploy-site
HTML|Web|The language that gives a web page its structure.|lang-html
HTTP|Networking|The rules browsers and servers use to talk.|lesson-net-http-tls
HTTPS|Security|HTTP inside an encrypted connection.|lesson-net-http-tls
Hugging Face|AI and data|A website where people share AI models and datasets.
Hybrid cloud|Cloud|Using your own servers and a public cloud together.
Hypervisor|Systems|Software that runs several virtual machines on one real computer.
IaaS|Cloud|Infrastructure as a service: you rent servers and networks and manage the rest yourself.|lesson-cloud-basics
IAM|Security|Identity and access management: who may use which cloud service.|lesson-cloud-iam
IDE|Ways of working|A program for writing, running and debugging code in one place.
Incident response|Security|The plan for what to do when a system is attacked or goes down.|lesson-sec-incident-response
Index|Databases|Extra data that lets a database find rows quickly, like the index of a book.|lesson-db-indexes
Infrastructure as code|DevOps|Describing servers and networks in text files, so they can be rebuilt exactly.|lesson-devops-iac
Internet|Networking|The worldwide network of networks.|lesson-start-internet
Interpreter|Computer science|Runs a program line by line, without a separate compile step.
Ionic|Mobile|Builds mobile apps with web technology.
iOS|Mobile|Apple's operating system for the iPhone.|lesson-mobile-kotlin-swift
IoT|Hardware|Internet of things: everyday objects with sensors and a network connection.|track-iot
IP address|Networking|The number that identifies a device on a network.|lesson-net-ip-ports
IPv6|Networking|The newer, much longer kind of IP address, made because IPv4 ran out.|lesson-net-ip-ports
IT support|Systems|Helping people with computer problems. A common first job in IT.|lesson-net-troubleshooting
ITIL|Ways of working|Widely used advice for running IT services in large companies.
Jamstack|Web|Websites made of ready-built pages plus JavaScript and APIs.
Java|Languages|A long-lived language for company systems, Android and big data.|lang-java
JavaScript|Languages|The language of web pages, also used on servers.|lang-javascript
Jenkins|DevOps|A free automation server that builds, tests and publishes software.
Jest|Testing|A popular tool for testing JavaScript code.|lesson-test-unit
Jetpack Compose|Mobile|The modern way to build Android screens with Kotlin.
Jira|Ways of working|A tool that teams use to plan and follow their work.
JSON|Web|A simple text format for sending data between programs.|lesson-mobile-data
Julia|Languages|A fast language for scientific and numerical work.
Jupyter|AI and data|Notebooks that mix code, results and notes. Loved by data scientists.
JVM|Systems|The Java virtual machine, which lets the same Java program run on any system.|lesson-java-basics
JWT|Security|A signed token that proves you are logged in.
Kali Linux|Security|A Linux distribution full of tools for authorised security testing.
Kanban|Ways of working|A board with columns such as To do, Doing and Done.
Keras|AI and data|A friendly Python library for building neural networks.
Kernel|Systems|The core of an operating system, which controls the hardware.|lesson-linux-basics
Kotlin|Languages|The recommended language for Android apps.|lang-kotlin
Kubernetes|DevOps|Runs containers on many machines, restarts them if they fail and adds more when needed.|lesson-devops-kubernetes
LAN|Networking|A local network, such as the one in your home or office.|lesson-net-basics
Laravel|Web|A popular PHP framework for building web apps.|lesson-php-web-apps
Large language model|AI and data|An AI model trained on huge amounts of text to predict the next word.|lesson-ai-language-models
Latency|Networking|The delay before data arrives.|lesson-net-basics
Library|Computer science|Ready-made code that you call from your own program.
Linked list|Computer science|Items joined like a chain, each pointing to the next.|lesson-cs-arrays-linked-lists
Linux|Systems|The free operating system behind most servers.|track-linux
Load balancer|Networking|Spreads visitors over several servers.|lesson-net-load-balancing
Load testing|Testing|Checking how a system behaves with many users at once.|lesson-test-performance
Log|Systems|A diary of what a program did. The first place to look when something breaks.|lesson-linux-reading-searching
Low-code|Business systems|Building apps mostly by dragging parts, with very little code.
Lua|Languages|A tiny language used inside games and other programs.
Machine learning|AI and data|Programs that learn patterns from examples instead of fixed rules.|lesson-ml-how-machines-learn
macOS|Systems|Apple's operating system for Mac computers.
Malware|Security|Any harmful software, including viruses, spyware and ransomware.|lesson-sec-phishing-malware
MariaDB|Databases|A free database made by the original developers of MySQL.
Markdown|Web|A simple way to format text with symbols such as # and *.
MATLAB|Languages|A language and program for engineering and mathematics.
Maven|Systems|A tool that builds Java projects and fetches the libraries they need.
Memory leak|Computer science|A program keeps memory it no longer needs, so it slowly uses more and more.|lesson-c-pointers
Message queue|Systems|Holds messages between programs, so one can work even if the other is busy.|lesson-cloud-events-queues
Metaverse|Games and 3D|The idea of shared 3D online worlds.
Microcontroller|Hardware|A tiny computer on one chip that controls a device.|lesson-iot-first-circuit
Microservices|Web|An app split into small services that work and update separately.
Middleware|Web|Code that sits between a request and the answer, for example to check a login.
MLOps|AI and data|Running machine learning models reliably in real products.|lesson-ai-mlops
MongoDB|Databases|A database that stores flexible documents instead of tables.|lesson-db-nosql
Monitoring|DevOps|Watching systems and warning people when something is wrong.|lesson-devops-monitoring
Monolith|Web|An app built and published as one piece. Often the best way to start.
MQTT|Hardware|A light way for small devices to send messages.|lesson-iot-mqtt
MVC|Web|Model, view, controller: separating data, screens and logic.
MVP|Ways of working|Minimum viable product: the smallest version that is useful enough to learn from.
MySQL|Databases|A very popular free database, used by many websites.
NAT|Networking|Lets many devices share one public IP address.|lesson-net-routing-nat
Natural language processing|AI and data|Teaching computers to work with human language.|lesson-ai-language-models
Neo4j|Databases|The best-known graph database.|lesson-db-nosql
Network|Networking|Two or more devices that can exchange data.|lesson-net-basics
Neural network|AI and data|Layers of simple calculating units that learn from examples.|lesson-ml-neural-network
Next.js|Web|A framework for building complete websites with React.
NFC|Networking|Very short-distance wireless, used for tap-to-pay.
NFT|Blockchain|A record on a blockchain that says who owns one particular digital item.|lesson-chain-tokens
Nginx|Web|A fast web server and reverse proxy.|lesson-linux-packages-services
Node.js|Web|Runs JavaScript outside the browser, mostly on servers.|lesson-backend-apis
NoSQL|Databases|Databases that do not use the classic table model.|lesson-db-nosql
npm|Web|The store and tool for JavaScript packages.
NumPy|AI and data|Python's library for fast work with numbers.|lesson-ai-libraries
OAuth|Security|Lets you give an app limited access without sharing your password.
Object-oriented programming|Computer science|Organising code as objects that hold data and actions.|lesson-java-oop
Object storage|Cloud|Cheap storage for files of any size, such as Amazon S3.|lesson-cloud-storage-databases
Objective-C|Languages|The older language for Apple apps, now mostly replaced by Swift.
Observability|DevOps|Understanding what happens inside a system from its logs, metrics and traces.|lesson-devops-monitoring
OCR|AI and data|Reading text from photos and scans.
Open source|Ways of working|Software whose code anyone may read, use and improve, under a licence.
OpenAI|AI and data|The company behind ChatGPT.
Operating system|Systems|The software that manages the hardware and runs your programs.|lesson-linux-os-inside
Oracle Database|Databases|A powerful commercial database used by many large companies.
ORM|Databases|Lets you work with database rows as objects in your code.
OSI model|Networking|Seven layers that describe how networks work.|lesson-net-basics
OWASP|Security|A non-profit group known for its Top 10 list of web security risks.|lesson-sec-web-attacks
PaaS|Cloud|Platform as a service: you bring the code, and the provider runs the servers.|lesson-cloud-basics
Packet|Networking|A small piece of data that travels over a network.|lesson-net-basics
pandas|AI and data|Python's library for working with tables of data.|lesson-ai-libraries
Passkey|Security|A safer replacement for passwords that uses your phone's or computer's lock.|lesson-sec-passwords-mfa
Penetration testing|Security|An authorised, planned attack to find weaknesses.|lesson-sec-vulnerabilities
Perl|Languages|An older language known for text processing.
Phishing|Security|Fake messages that try to trick you into giving away passwords or money.|lesson-sec-phishing-malware
Photoshop|Design|Adobe's well-known program for editing images.
PHP|Languages|A web server language that runs WordPress and a large part of the web.|lang-php
Ping|Networking|A quick test of whether another device answers, and how fast.|lesson-net-troubleshooting
Pixel|Design|One tiny dot of colour on a screen.
Playwright|Testing|Microsoft's free tool for testing websites in several browsers.|lesson-test-ui
Podman|DevOps|Runs containers like Docker, without a background service.
Pointer|Computer science|A variable that holds a memory address.|lesson-c-pointers
Port|Networking|A number that chooses which program on a computer gets the data.|lesson-net-ip-ports
PostgreSQL|Databases|A powerful, free and trusted database. A great default choice.|lesson-db-project-shop
Postman|Testing|A tool for trying out and testing APIs.|lesson-test-integration-api
Power BI|AI and data|Microsoft's tool for building reports and dashboards.|lesson-data-charts
PowerShell|Systems|Microsoft's shell and scripting language for managing Windows and more.
Process|Systems|A program that is running.|lesson-linux-processes
Programming language|Languages|A set of words and rules for giving instructions to a computer.|lesson-start-code
Progressive web app|Mobile|A website that can be installed and can work offline, like an app.
Prometheus|DevOps|Collects measurements from systems and sends alerts.|lesson-devops-monitoring
Prompt engineering|AI and data|Writing clear instructions that get good results from an AI model.|lesson-ai-language-models
Protocol|Networking|Agreed rules for how devices talk.|lesson-net-basics
Prototype|Design|A quick model of a product, made to test an idea.|lesson-ux-wireframes
Proxy|Networking|A server that sits in the middle and passes on requests.|lesson-net-load-balancing
Python|Languages|A readable language for AI, data, automation and the web.|lang-python
PyTorch|AI and data|A leading library for building neural networks, popular in research.
QA|Testing|Quality assurance: making sure a product works well before people use it.|lesson-test-basics
QR code|Hardware|A square barcode that a phone camera can read.
Quantum computing|Hardware|Computers that use quantum physics. Promising for a few special problems, and still early.
Query|Databases|A question you ask a database.|lesson-sql-select
Queue|Computer science|First in, first out, like a line at a counter.|lesson-cs-stacks-queues
R|Languages|A language made for statistics and charts.|lang-r
RabbitMQ|Systems|A popular message queue.
RAG|AI and data|Retrieval-augmented generation: the AI looks up your documents first, then answers using them.|lesson-ai-rag-agents
RAID|Hardware|Several disks working together, for speed or to survive a broken disk. It is not a backup.
RAM|Hardware|Fast working memory, which is emptied when the power goes off.|lesson-start-computer
Ransomware|Security|Malware that locks your files and demands money. Tested backups are the best defence.|lesson-sec-phishing-malware
Raspberry Pi|Hardware|A cheap, credit-card-sized computer that runs Linux.
React|Web|A library from Meta for building interactive screens from components.|lesson-react-components
React Native|Mobile|Builds Android and iOS apps with React.
Recursion|Computer science|A function that calls itself with a smaller problem.|lesson-cs-recursion
Redis|Databases|A very fast database that keeps data in memory. Often used as a cache.|lesson-db-nosql
Refactoring|Ways of working|Making code cleaner without changing what it does.
Regex|Computer science|A short pattern for finding text, such as every phone number in a file.
Regression testing|Testing|Checking that old features still work after a change.|lesson-test-basics
Reinforcement learning|AI and data|Learning by trial and reward, like training a pet.
Relational database|Databases|Data in tables that are linked to each other.|lesson-db-tables-keys
Responsive design|Web|Pages that fit any screen, from phone to TV.|lesson-css-responsive
REST|Web|The most common style for building web APIs.|lesson-backend-apis
Reverse engineering|Security|Taking something apart to understand how it works.
Robotics|Hardware|Building and programming machines that sense and move.|lesson-iot-control
Router|Networking|Joins networks and sends packets the right way.|lesson-net-routing-nat
RPA|Business systems|Robotic process automation: software that does repetitive clicking and typing for you.
Ruby|Languages|A friendly language, best known for the Rails web framework.|lang-ruby
Ruby on Rails|Web|A framework for building web apps quickly with Ruby.|lesson-ruby-oop-web
Rust|Languages|A fast language that prevents many memory mistakes.|lang-rust
SaaS|Cloud|Software as a service: programs you use over the internet, such as Gmail.|lesson-cloud-basics
Salesforce|Business systems|The best-known CRM platform, with many specialised jobs around it.
SAP|Business systems|The ERP software behind many of the world's largest companies.
Sass|Web|CSS with extra features such as nesting and shared code.
Scala|Languages|A language on the Java platform, popular in big data.
scikit-learn|AI and data|Python's standard library for classic machine learning.|lesson-ai-libraries
Scratch|Languages|A free language made of blocks, ideal for children and complete beginners.
Scrum|Ways of working|A form of Agile with short, fixed periods called sprints.
SDK|Ways of working|Software development kit: tools for building on a certain platform.
SDLC|Ways of working|Software development life cycle: plan, design, build, test, publish and maintain.
Selenium|Testing|A long-used tool for automating browsers and testing websites.|lesson-test-ui
SEO|Web|Helping search engines find and understand your pages.
Server|Networking|A computer that answers requests from other computers.|lesson-start-internet
Serverless|Cloud|You upload functions, and the cloud runs them only when needed.|lesson-cloud-compute
Shell|Systems|The program that reads your typed commands.|lesson-linux-basics
SIEM|Security|Collects security logs from everywhere and warns about suspicious patterns.|lesson-sec-logs-detection
Smart contract|Blockchain|A program on a blockchain that runs by itself when its conditions are met.|lesson-chain-smart-contracts
Snowflake|AI and data|A popular data warehouse that runs in the cloud.|lesson-data-warehouse
SOC|Security|Security operations centre: the team that watches for attacks day and night.|lesson-sec-logs-detection
Social engineering|Security|Tricking people instead of computers.|lesson-sec-phishing-malware
Software architecture|Ways of working|The big decisions about how the parts of a system fit together.
Solidity|Blockchain|The main language for writing smart contracts on Ethereum.|lesson-chain-smart-contracts
Spring Boot|Web|The most used Java framework for building servers and APIs.
SQL|Languages|The language for asking databases questions.|lang-sql
SQL injection|Security|An attack that slips SQL into a form. Prevented by using parameterised queries.|lesson-sec-web-attacks
SQL Server|Databases|Microsoft's relational database.
SQLite|Databases|A tiny database in a single file, used inside phones and apps.|lesson-mobile-data
SRE|DevOps|Site reliability engineering: using software skills to keep services running.|lesson-devops-monitoring
SSD|Hardware|Fast storage with no moving parts.
SSH|Security|An encrypted way to control another computer.|lesson-linux-servers-ssh
SSO|Security|Single sign-on: one login for many apps.
Stack|Computer science|Last in, first out, like a pile of plates.|lesson-cs-stacks-queues
Subnet|Networking|A smaller part of a larger network.|lesson-net-subnets
Supabase|Cloud|An open-source ready-made backend built on PostgreSQL.
Svelte|Web|A frontend framework that does most of its work before the page reaches the browser.
Swift|Languages|Apple's language for iPhone and Mac apps.|lang-swift
SwiftUI|Mobile|Apple's modern way to build app screens.
Switch|Networking|Joins the devices inside one local network.|lesson-net-basics
System design|Computer science|Planning how a large system will handle many users and failures.|lesson-net-load-balancing
Tableau|AI and data|A popular tool for turning data into interactive charts.|lesson-data-charts
Tailwind CSS|Web|Styles pages with many small, ready-made classes.
TCP|Networking|Delivers data completely and in order.|lesson-net-tcp-udp
Technical debt|Ways of working|Quick shortcuts in code that cost extra time later.
Tensor|AI and data|A grid of numbers with any number of dimensions, used in neural networks.
TensorFlow|AI and data|Google's library for building and running neural networks.
Terminal|Systems|The window where you type commands.|lesson-linux-basics
Terraform|DevOps|Creates cloud infrastructure from text files.|lesson-devops-iac
Test-driven development|Testing|Writing the test first and the code second.|lesson-test-tdd
Thread|Computer science|A line of work inside a process. Several threads share the same memory.|lesson-linux-os-inside
Three.js|Games and 3D|A JavaScript library for 3D graphics in the browser.
Token|AI and data|A small piece of text, often part of a word, that a language model reads and writes.|lesson-ai-language-models
Transformer|AI and data|The neural network design behind modern language models.|lesson-ai-transformers
Tree|Computer science|Data that branches from one root, like folders.|lesson-cs-trees
TypeScript|Languages|JavaScript with types that catch mistakes early.|lang-typescript
Ubuntu|Systems|A popular, beginner-friendly Linux distribution.|lesson-linux-basics
UDP|Networking|Sends data quickly, without checking that it arrives.|lesson-net-tcp-udp
UI design|Design|Designing how screens look: colours, spacing, text and buttons.|lesson-ux-basics
UML|Ways of working|Standard diagrams for describing software.
Unicode|Computer science|The agreed number for every letter and symbol in the world, including emoji.|lesson-cs-binary
Unit testing|Testing|Checking one small piece of code by itself.|lesson-test-unit
Unity|Games and 3D|A widely used game engine that is programmed in C#.|lesson-game-engines
Unreal Engine|Games and 3D|A powerful engine for games and film with very realistic graphics.|lesson-game-engines
URL|Web|The full address of a page or file on the web.|lesson-start-internet
UX design|Design|Making products easy, useful and pleasant to use.|track-design
Variable|Computer science|A name for a value that your program remembers.|lesson-start-logic
Vector database|Databases|Finds items by similar meaning. Often used with AI search.|lesson-db-nosql
Version control|DevOps|Keeping the full history of your files.|lesson-git-basics
Virtual machine|Systems|A complete computer simulated in software.|lesson-cloud-compute
Virtual memory|Systems|Gives each program its own private view of memory.|lesson-linux-os-inside
Visual Studio Code|Ways of working|A free code editor that works for almost every language.
VLAN|Networking|Splits one switch into separate networks.|lesson-net-project-office
VPC|Cloud|Your own private network inside a cloud provider.|lesson-cloud-networking
VPN|Security|An encrypted tunnel through the internet.|lesson-net-load-balancing
VPS|Cloud|A virtual private server: a small server you rent and control.|lesson-linux-servers-ssh
VR|Games and 3D|Virtual reality: a headset that puts you inside a 3D world.
Vue.js|Web|A friendly framework for building interactive web pages.
Vulnerability|Security|A weakness that an attacker could use.|lesson-sec-vulnerabilities
WAN|Networking|A network that covers long distances.|lesson-net-basics
Waterfall|Ways of working|Finishing each project stage completely before the next one starts.
Web hook|Web|A message one app sends to another as soon as something happens.
Web scraping|AI and data|Collecting data from web pages with a program. Check the site's rules first.
Web server|Web|Software that sends web pages to browsers.|lesson-linux-packages-services
Web3|Blockchain|The idea of web services built on blockchains.|lesson-chain-basics
WebAssembly|Web|Runs code from languages such as C++ and Rust in the browser at high speed. Python runs on this site with it.
WebSocket|Web|A connection that stays open, so the server can send data at any moment. Used for chat.|lesson-web-offline
Wi-Fi|Networking|Wireless connection to a local network.|lesson-net-basics
Windows|Systems|Microsoft's operating system, the most used on office computers.
Windows Server|Systems|The Windows version for running company servers.
Wireframe|Design|A simple sketch of a screen, with no colours or details.|lesson-ux-wireframes
Wireshark|Networking|Shows every packet on a network. Used to solve hard problems.|lesson-net-troubleshooting
WordPress|Web|The most popular system for building websites without code.
WSL|Systems|Windows Subsystem for Linux: runs Linux inside Windows.
Xamarin|Mobile|An older way to build mobile apps in C#, now replaced by .NET MAUI.
Xcode|Mobile|Apple's free program for building iPhone and Mac apps.|lesson-mobile-kotlin-swift
XML|Web|An older text format for data, which uses tags like HTML.
XR|Games and 3D|Extended reality: a name for AR, VR and everything in between.
YAML|DevOps|A readable format for settings files, common in DevOps.|lesson-devops-compose
Yarn|Web|A tool for installing JavaScript packages, similar to npm.
YOLO|AI and data|"You only look once": a fast family of models that finds objects in images and video.
Zabbix|DevOps|A free tool for monitoring servers and networks.
Zero trust|Security|Never trust a device just because it is inside the network. Check every request.|lesson-sec-threat-modeling
Zero-day|Security|A weakness that attackers know about before a fix exists.|lesson-sec-vulnerabilities
Zig|Languages|A young, simple language for fast, low-level programs.
Zsh|Systems|A shell similar to Bash, and the default on macOS.|lesson-linux-basics
`.trim().split('\n').map(function (row) {
  var p = row.split('|');
  return { name: p[0], area: p[1], text: p[2], link: p[3] ? '#' + p[3] : '' };
});
