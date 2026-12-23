// Mobile path, steps 6 and 7: data from APIs and on the phone, then publishing (2 lessons).
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var weatherJs = D(`
// The text a weather API sends back (JSON)
const response = \`{
  "city": "Kochi",
  "days": [
    { "name": "Mon", "max": 31, "sky": "Sunny" },
    { "name": "Tue", "max": 29, "sky": "Rain" },
    { "name": "Wed", "max": 30, "sky": "Cloudy" }
  ]
}\`;

// 1. Turn the text into objects (in Dart: jsonDecode)
const data = JSON.parse(response);

// 2. Show it on the "screen"
console.log("Forecast for " + data.city);
for (const day of data.days) {
  console.log(day.name + ": " + day.max + "°C, " + day.sky);
}

// 3. Remember the city for next time (in Flutter: shared_preferences)
const saved = new Map();
saved.set("city", data.city);
console.log("Saved city: " + saved.get("city"));`);

  var weatherOut = D(`
Forecast for Kochi
Mon: 31°C, Sunny
Tue: 29°C, Rain
Wed: 30°C, Cloudy
Saved city: Kochi`);

  var fetchDart = D(`
import 'dart:convert';
import 'package:http/http.dart' as http;

Future<void> main() async {
  final url = Uri.parse('https://api.example.com/forecast?city=Kochi');
  try {
    final response = await http.get(url); // wait for the server
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body); // JSON text -> objects
      for (final day in data['days']) {
        print('\${day['name']}: \${day['max']}°C, \${day['sky']}');
      }
    } else {
      print('Server error: \${response.statusCode}');
    }
  } catch (e) {
    print('No internet connection. Showing the saved forecast.');
  }
}`);

  var prefsDart = D(`
import 'package:shared_preferences/shared_preferences.dart';

Future<void> saveCity(String city) async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setString('city', city);
}

Future<String> loadCity() async {
  final prefs = await SharedPreferences.getInstance();
  return prefs.getString('city') ?? 'Kochi'; // ?? gives a default
}`);

  var flutterCli = D(`
# See the phones and emulators Flutter can use
flutter devices

# Run a fast release version on your phone (USB debugging on)
flutter run --release

# Build the files the stores want
flutter build appbundle   # Android: build/app/outputs/bundle/release/app-release.aab
flutter build ipa         # iPhone, on a Mac: build/ios/ipa/`);

  var pubspec = D(`
name: my_tasks
description: A simple task list app.

# 1.0.1 is the version users see. 2 is the build number:
# raise it for every upload to the stores.
version: 1.0.1+2`);

  var listing = D(`
<style>
  body { font-family: sans-serif; }
  .card { display: flex; gap: 12px; align-items: center; max-width: 340px;
          padding: 12px; border: 1px solid #ddd; border-radius: 14px; }
  .icon { width: 64px; height: 64px; border-radius: 16px; background: #2b6cf0;
          color: white; font-size: 32px; display: grid; place-items: center; }
  .name { font-weight: bold; }
  .short { color: #555; font-size: 14px; }
  .ok { color: green; }
  .bad { color: crimson; }
</style>

<div class="card">
  <div class="icon">✓</div>
  <div>
    <div class="name" id="name"></div>
    <div class="short" id="short"></div>
  </div>
</div>
<p id="checks"></p>

<script>
  // Change these two lines and press Run
  const appName = "My Tasks: simple to-do list";
  const shortDescription = "Plan your day in seconds. Add tasks, tick them off, feel great.";

  document.getElementById("name").textContent = appName;
  document.getElementById("short").textContent = shortDescription;

  // Google Play limits: app name 30 characters, short description 80
  function check(label, text, max) {
    const ok = text.length <= max;
    return '<span class="' + (ok ? "ok" : "bad") + '">' + label + ": " +
      text.length + " / " + max + (ok ? " ✓" : " (too long)") + "</span><br>";
  }
  document.getElementById("checks").innerHTML =
    check("App name", appName, 30) + check("Short description", shortDescription, 80);
</script>`);

  TP.lessons.push(
    {
      id: 'mobile-data', topic: 'mobile', langs: ['dart'], title: 'Apps and data: APIs and saving on the phone', minutes: 15, tags: 'api json http fetch offline storage shared_preferences sqlite async loading',
      summary: 'Apps get fresh data from servers through APIs, as JSON, and keep small things on the phone so they still work offline.',
      intro: `<p>Apps deal with two kinds of data:</p>
<ol><li><b>Data from the internet</b>: weather, cricket scores, messages. The app sends a request to an <b>API</b> (you met these in the backend lesson) and gets <b>JSON</b> back. JSON is text shaped like JavaScript objects and lists.</li>
<li><b>Data on the phone</b>: settings, the logged-in user, drafts, an offline copy of the last data. Small key and value pairs go in simple storage: <code>shared_preferences</code> in Flutter, DataStore on Android, UserDefaults on iPhone. Bigger, structured data goes in a small <b>SQLite</b> database on the phone, which uses the SQL you already know.</li></ol>
<p>Network requests take time and can fail, so the code is <b>asynchronous</b>: the app keeps working while it waits. In Dart you write <code>await</code> to wait for the answer. Every screen that loads data should handle three states: <b>loading</b> (show a spinner), <b>data</b> (show it) and <b>error</b> (show a friendly message, maybe with the saved copy).</p>`,
      example: { title: 'The canteen menu', html: `<p>You ask the canteen (the API) for today's menu. It takes a moment (loading). You note the menu in your notebook (saving on the phone), so you can check it again without walking back. If the canteen is closed (no internet), you read your notes from this morning.</p>` },
      points: [
        'APIs send data as <b>JSON</b>. Turn it into objects with <code>jsonDecode</code> (Dart) or <code>JSON.parse</code> (JavaScript).',
        'Network calls take time: handle <b>loading</b>, <b>data</b> and <b>error</b>.',
        'Save small settings with <code>shared_preferences</code>; use SQLite for bigger data. Never store passwords in plain storage.'
      ],
      code: [
        { lang: 'dart', label: 'Flutter (Dart): getting data from an API', src: fetchDart, outLabel: 'Output (when the server sends the forecast shown in Try it)', out: 'Mon: 31°C, Sunny\nTue: 29°C, Rain\nWed: 30°C, Cloudy' },
        { lang: 'dart', label: 'Flutter (Dart): remembering a setting', src: prefsDart, outLabel: 'What it does', out: 'The chosen city is still there after the app is closed and opened again. The very first time, loadCity() gives the default, Kochi.' },
        { lang: 'js', label: 'The same steps in JavaScript, which you can run here', src: weatherJs, out: weatherOut }
      ],
      tryit: { lang: 'js', task: 'Add Thursday (33, Sunny) to the JSON and print which day is hottest. Then delete a comma from the JSON, run it, and wrap JSON.parse in try { ... } catch (e) { ... } so the app prints "Could not read the forecast" instead of crashing.', starter: weatherJs },
      quiz: [
        { q: 'What format do most APIs use to send data?', options: ['JSON', 'MP3', 'PDF', 'Word documents'], answer: 0, why: 'JSON is light, readable text that every language can parse.' },
        { q: 'Why should an app show a loading spinner?', options: ['It looks fancy', 'Network requests take time, and users should know the app is working', 'Spinners save battery', 'The stores require one'], answer: 1, why: 'Without feedback, users think the app froze.' },
        { q: 'Where should an app keep a small setting like the chosen city?', options: ['In a key and value store on the phone, such as shared_preferences', 'In the app icon', 'In a screenshot', 'Nowhere, ask every time'], answer: 0, why: 'Simple storage keeps small values after the app closes.' }
      ]
    },
    {
      id: 'mobile-publish', topic: 'mobile', title: 'Publishing your app', minutes: 12, tags: 'publish google play app store testflight release version signing listing',
      summary: 'Test on real phones, prepare a store listing, then send your app to Google Play or the App Store for review.',
      intro: `<p>Getting an app into people's hands takes five steps:</p>
<ol><li><b>Test on real phones</b>. Emulators are handy, but real phones show the truth: slow processors, small screens and patchy networks. On Android, turn on <i>Developer options</i> and <i>USB debugging</i>, plug in the phone and run <code>flutter run</code>. iPhones need a Mac with Xcode.</li>
<li><b>Beta test</b> with friends. Google Play has testing tracks; Apple has <b>TestFlight</b>. New personal Google Play accounts must first run a closed test with a group of testers for about two weeks, so plan for it.</li>
<li><b>Build a release</b>. Give it a version number, and it is <b>signed</b> with a private key that proves the update comes from you. Back up that key and never share it.</li>
<li><b>Write the store listing</b>: app name, short description, screenshots, an icon, a privacy policy link and a content rating.</li>
<li><b>Submit for review</b>. Both stores check your app against their rules. It can take from a few hours to a few days.</li></ol>
<p>Costs: Google Play charges a one-time registration fee (US$25) and Apple's developer program costs US$99 a year. Check the current prices before you sign up. Free ways to share: send an Android APK file to friends, or publish a web app that works in the phone's browser.</p>`,
      example: { title: 'Publishing a book', html: `<p>Friends proofread it first (beta testers). You design a cover and write the blurb on the back (the store listing). The bookshop checks it meets their rules (review), then it goes on the shelf. A corrected edition gets a new edition number (the version).</p>` },
      points: [
        'Test on real, inexpensive phones, not only on the emulator.',
        'Every upload needs a higher build number and is signed with your key. Back the key up.',
        'Google Play: one-time fee. Apple: yearly fee. Both review your app before it goes live.'
      ],
      code: [
        { lang: 'bash', label: 'Terminal: testing and building with Flutter', src: flutterCli, outLabel: 'What you get', out: 'An .aab file to upload in Google Play Console, and an .ipa file to upload to App Store Connect (built on a Mac with Xcode).' },
        { lang: 'yaml', label: 'pubspec.yaml: the version line', src: pubspec, outLabel: 'Store rule', out: 'Each new upload needs a higher build number than the last one: +3, then +4, and so on.' },
        { lang: 'html', label: 'A store listing preview', src: listing }
      ],
      tryit: { lang: 'html', task: 'Write a store listing for your own app idea. Keep the name within 30 characters and the short description within 80, then change the icon colour and symbol.', starter: listing },
      quiz: [
        { q: 'Why test on a real phone and not only the emulator?', options: ['Real phones show real speed, screen sizes and network problems', 'Emulators are illegal', 'Real phones are faster to set up', 'There is no difference'], answer: 0, why: 'Many bugs only appear on real, slower devices.' },
        { q: 'You upload an update to the store. What must change?', options: ['The app icon', 'The build number must be higher', 'The app name', 'Nothing'], answer: 1, why: 'Stores refuse an upload whose build number is not higher than the last.' },
        { q: 'Which is true about store fees?', options: ['Both stores are always free', 'Google Play charges once; Apple charges every year', 'Apple charges once; Google charges every year', 'You pay per download'], answer: 1, why: 'Google Play has a one-time registration fee; Apple\'s developer program is yearly.' }
      ]
    }
  );
})();
