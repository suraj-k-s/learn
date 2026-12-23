// Mobile: 4 lessons. Dart, Kotlin and Swift cannot run here, so those show the output and link to a free playground.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var screen = D(`
<style>
  .phone { width: 260px; border: 10px solid #111; border-radius: 28px;
           padding: 16px; font-family: sans-serif; }
  .bar { display: flex; justify-content: space-between; font-size: 12px; }
  .title { font-size: 22px; font-weight: bold; margin: 16px 0; }
  .item { padding: 12px; background: #eef3ff; border-radius: 10px; margin-bottom: 8px; }
  button { width: 100%; padding: 12px; border: 0; border-radius: 10px;
           background: #2b6cf0; color: white; font-size: 16px; }
</style>

<div class="phone">
  <div class="bar"><span>9:41</span><span>Wi-Fi 100%</span></div>
  <div class="title">My tasks</div>
  <div class="item">Learn HTML</div>
  <div class="item">Learn Flutter</div>
  <div class="item">Build my first app</div>
  <button onclick="this.textContent = 'Task added!'">+ Add task</button>
</div>`);

  var dart = D(`
void main() {
  String name = 'Riya';
  int age = 22;
  final List<String> skills = ['HTML', 'Dart', 'Flutter'];

  print('Hi, I am $name and I am $age.');

  for (var skill in skills) {
    print('I am learning $skill');
  }

  print(canVote(age) ? 'Can vote' : 'Too young to vote');
}

bool canVote(int age) {
  return age >= 18;
}`);

  var flutter = D(`
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: CounterPage()));

class CounterPage extends StatefulWidget {
  const CounterPage({super.key});
  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('My first app')),
      body: Center(
        child: Text('Tapped $count times', style: const TextStyle(fontSize: 28)),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => setState(() => count++),
        child: const Icon(Icons.add),
      ),
    );
  }
}`);

  var kotlin = D(`
fun main() {
    val name = "Riya"
    var tasks = 3
    tasks += 1
    println("$name has $tasks tasks")

    val fruits = listOf("mango", "banana")
    for (fruit in fruits) {
        println("I like $fruit")
    }
}`);

  var swift = D(`
let name = "Riya"
var tasks = 3
tasks += 1
print("\\(name) has \\(tasks) tasks")

let fruits = ["mango", "banana"]
for fruit in fruits {
    print("I like \\(fruit)")
}`);

  TP.lessons.push(
    {
      id: 'mobile-how-apps-work', topic: 'mobile', title: 'How mobile apps work', minutes: 10, tags: 'android ios native cross-platform flutter react native pwa',
      summary: 'Apps are programs made for a phone. They can be native, cross-platform or web apps, and each has its place.',
      intro: `<p>A mobile app is a program made for a phone's operating system: <b>Android</b> (by Google, on most phones in India) or <b>iOS</b> (by Apple, on iPhones).</p>
<p>There are three ways to build one:</p>
<ul><li><b>Native</b>: a separate app in each phone's own language, <b>Kotlin</b> for Android and <b>Swift</b> for iPhone. Fastest, with access to every feature, but two codebases.</li>
<li><b>Cross-platform</b>: one codebase for both, such as <b>Flutter</b> (Dart) or <b>React Native</b> (JavaScript). Many new apps start here.</li>
<li><b>Web apps</b>: websites that feel like apps (PWAs). No app store needed, but less access to phone features.</li></ul>
<p>Most apps are also <b>clients</b>: they ask a server for data, as you learned in Start here. And every screen is built from small pieces (text, buttons, lists) arranged in a layout, just like HTML and CSS.</p>`,
      example: { title: 'Building a home', html: `<p>Native is building two houses, each with local builders who know that land. Cross-platform is one design that works on both plots. A web app is renting a flat: quick to move in, but you cannot knock down walls.</p>` },
      points: [
        'Android apps: Kotlin (or Java). iPhone apps: Swift.',
        'Flutter and React Native: one codebase, both phones.',
        'Every app screen is a layout of small pieces: a bar, a title, a list, a button.'
      ],
      code: [{ lang: 'html', label: 'An app screen in HTML and CSS', src: screen }],
      tryit: { lang: 'html', task: 'Add another task, change the button colour and change the title. Real app screens are built from the same kind of pieces.', starter: screen },
      quiz: [
        { q: 'Which language is used for native Android apps today?', options: ['Swift', 'Kotlin', 'HTML', 'SQL'], answer: 1, why: 'Google recommends Kotlin for Android.' },
        { q: 'What is the main benefit of Flutter or React Native?', options: ['One codebase for Android and iPhone', 'They only work on iPhone', 'No code is needed', 'They are databases'], answer: 0, why: 'Write once and ship to both platforms.' },
        { q: 'A weather app asks a server for today\'s forecast. The app is the...', options: ['Server', 'Client', 'Database', 'DNS'], answer: 1, why: 'Apps that ask for data are clients.' }
      ]
    },
    {
      id: 'mobile-dart-basics', topic: 'dart', title: 'Dart basics', minutes: 12, tags: 'dart variables types null safety final main',
      summary: 'Dart is the language behind Flutter. If you know JavaScript basics, Dart will feel familiar.',
      intro: `<p><b>Dart</b> was made by Google. It powers <b>Flutter</b>, so learning it opens the door to Android, iPhone, web and desktop apps from one codebase.</p>
<p>Familiar from JavaScript: curly brackets, <code>if</code> / <code>else</code>, <code>for</code> loops and functions.</p>
<p>New in Dart:</p>
<ul><li>Every program starts at <code>void main() { }</code>.</li>
<li>Lines end with a semicolon.</li>
<li>Types: <code>int</code>, <code>double</code>, <code>String</code>, <code>bool</code>, <code>List</code>. Write <code>var</code> and Dart works out the type.</li>
<li><code>final</code> means "set once", like JavaScript's const.</li>
<li><b>Null safety</b>: a variable cannot be empty (null) unless you add <code>?</code>, as in <code>String? nickname;</code>. This prevents many crashes.</li></ul>`,
      example: { title: 'Labelled containers', html: `<p>In Dart, each jar says what it may hold: an <code>int</code> jar for whole numbers, a <code>String</code> jar for text. Try to put text in a number jar and Dart stops you before the app even runs.</p>` },
      points: [
        'Start at <code>void main()</code>.',
        'Put <code>$name</code> inside a string to insert a variable.',
        'Types catch mistakes early; <code>?</code> marks values that may be empty.'
      ],
      code: [{ lang: 'dart', label: 'Dart', src: dart, out: 'Hi, I am Riya and I am 22.\nI am learning HTML\nI am learning Dart\nI am learning Flutter\nCan vote' }],
      tryit: { external: 'dart', task: 'Copy the code, open DartPad, paste it and press Run. Then add \'Firebase\' to skills and change the age to 16.' },
      quiz: [
        { q: 'Where does every Dart program start?', options: ['start()', 'void main()', 'index.html', 'app.run'], answer: 1, why: 'main is the entry point, as in C and Java.' },
        { q: 'What does final mean in Dart?', options: ['The value can be set only once', 'The last line', 'A loop', 'Delete the variable'], answer: 0, why: 'final values cannot be reassigned.' },
        { q: 'String? nickname; means...', options: ['nickname must be a number', 'nickname is allowed to be empty (null)', 'nickname is final', 'It is an error'], answer: 1, why: 'The ? opts in to null for that variable.' }
      ]
    },
    {
      id: 'mobile-flutter-first-app', topic: 'dart', title: 'Flutter: your first app', minutes: 15, tags: 'flutter widget stateful setState scaffold column row',
      summary: 'In Flutter everything on screen is a widget. You build screens by putting widgets inside widgets.',
      intro: `<p>In <b>Flutter</b>, everything you see is a <b>widget</b>: text, buttons, padding, even the whole screen. You build an app by nesting widgets, like boxes inside boxes.</p>
<ul><li><b>StatelessWidget</b>: never changes, like a title.</li>
<li><b>StatefulWidget</b>: changes over time, like a counter or a form. When its data changes you call <code>setState()</code> and Flutter redraws that part.</li>
<li><code>Scaffold</code> gives a basic screen: an app bar on top, a body and a floating button.</li>
<li><code>Column</code> and <code>Row</code> arrange children, like CSS flexbox.</li></ul>
<p>To build on your computer, install Flutter (free) and an editor such as VS Code. To try it right now, paste the code into DartPad, which can run Flutter in the browser.</p>`,
      example: { title: 'Building blocks', html: `<p>Widgets are toy building bricks. A Text brick goes inside a Center brick, which goes inside a Scaffold brick. Change one brick's state and Flutter rebuilds just that part of the model.</p>` },
      points: [
        'Everything is a widget, nested inside other widgets.',
        'Use a StatefulWidget for anything that changes.',
        'Call <code>setState()</code> after changing data so the screen updates.'
      ],
      code: [{ lang: 'dart', label: 'Flutter (Dart)', src: flutter, outLabel: 'What you see', out: 'A screen titled "My first app" with "Tapped 0 times" in the middle and a round + button. Each tap adds 1.' }],
      tryit: { external: 'dart', task: 'Paste the code into DartPad and run it. Change the title, then add a second button that sets count back to 0.' },
      quiz: [
        { q: 'In Flutter, what is a widget?', options: ['A database', 'Any piece of the screen: text, a button, a layout, even the whole page', 'A phone', 'A server'], answer: 1, why: 'Flutter screens are trees of widgets.' },
        { q: 'What does setState() do?', options: ['Deletes the app', 'Tells Flutter the data changed so it redraws the screen', 'Saves to a file', 'Opens the camera'], answer: 1, why: 'Without setState the number changes but the screen does not.' },
        { q: 'Which widget arranges children from top to bottom?', options: ['Row', 'Column', 'Text', 'AppBar'], answer: 1, why: 'Column stacks vertically; Row lines up horizontally.' }
      ]
    },
    {
      id: 'mobile-kotlin-swift', topic: 'mobile', langs: ['kotlin', 'swift'], title: 'Kotlin and Swift side by side', minutes: 12, tags: 'kotlin swift android ios native compose swiftui',
      summary: 'Kotlin builds native Android apps and Swift builds native iPhone apps. They are surprisingly alike.',
      intro: `<p>When an app needs top speed or the newest phone features, teams build <b>native</b> apps:</p>
<ul><li><b>Kotlin</b> for Android, built in <b>Android Studio</b> (free, on any computer). Google recommends it over Java.</li>
<li><b>Swift</b> for iPhone and iPad, built in <b>Xcode</b> (free, needs a Mac).</li></ul>
<p>Look at the same program in both below. Each uses one keyword for values that never change (<code>val</code> / <code>let</code>), <code>var</code> for ones that do, values inside strings, and <code>?</code> for values that may be empty. Learn one and the other comes easily.</p>
<p>Modern screens are written as code in both: <b>Jetpack Compose</b> on Android and <b>SwiftUI</b> on iPhone, similar to Flutter widgets.</p>`,
      example: { title: 'Two dialects', html: `<p>Kotlin and Swift are like British and American English: <i>lift</i> and <i>elevator</i> mean the same thing. Here it is <code>fun</code> and <code>func</code>, <code>val</code> and <code>let</code>.</p>` },
      points: [
        'Kotlin: <code>val</code> (fixed), <code>var</code> (changeable), <code>println</code>.',
        'Swift: <code>let</code> (fixed), <code>var</code> (changeable), <code>print</code>.',
        'Android Studio works on Windows, Mac and Linux; Xcode needs a Mac.'
      ],
      code: [
        { lang: 'kotlin', label: 'Kotlin (Android)', src: kotlin, out: 'Riya has 4 tasks\nI like mango\nI like banana' },
        { lang: 'swift', label: 'Swift (iPhone)', src: swift, out: 'Riya has 4 tasks\nI like mango\nI like banana' }
      ],
      tryit: { external: 'kotlin', task: 'Paste the Kotlin code into the Kotlin Playground and run it. Add a third fruit and print how many fruits there are with fruits.size.' },
      quiz: [
        { q: 'Which language do you use for native iPhone apps?', options: ['Kotlin', 'Swift', 'Dart', 'SQL'], answer: 1, why: 'Swift is Apple\'s language for iPhone, iPad and Mac.' },
        { q: 'In Kotlin, val means...', options: ['A value that cannot be reassigned', 'A loop', 'A function', 'A list'], answer: 0, why: 'val is fixed; var can change.' },
        { q: 'What do you need to build iPhone apps with Xcode?', options: ['A Windows PC', 'A Mac', 'An Android phone', 'Nothing'], answer: 1, why: 'Xcode runs only on macOS.' }
      ]
    }
  );
})();
