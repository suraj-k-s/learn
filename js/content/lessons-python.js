// Python: 5 lessons. Code runs in the browser with Pyodide.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var basics = D(`
name = "Arjun"
age = 19
height = 1.72
likes_coding = True

print(name)
print(age + 1)
print(type(height))
print(f"{name} is {age} and {height} m tall.")
print("Likes coding?", likes_coding)`);

  var decisions = D(`
ages = [4, 12, 30, 67]

for age in ages:
    if age < 5:
        price = 0
    elif age < 18:
        price = 50
    elif age >= 60:
        price = 60
    else:
        price = 100
    print(f"Age {age}: Rs {price}")

# Count down with while
n = 3
while n > 0:
    print(n)
    n = n - 1
print("Go!")`);

  var functions = D(`
def bmi(weight_kg, height_m):
    return weight_kg / (height_m ** 2)

def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

result = bmi(65, 1.70)
print("BMI:", round(result, 1))
print(greet("Sara"))
print(greet("Sara", "Good morning"))

marks = [70, 85, 92]
print("Average:", round(sum(marks) / len(marks), 2))
print("Best:", max(marks))`);

  var lists = D(`
fruits = ["mango", "banana", "jackfruit"]
fruits.append("guava")
print(fruits)
print("First:", fruits[0], "| Count:", len(fruits))

prices = {"mango": 120, "banana": 40, "jackfruit": 200}
prices["guava"] = 60
print("Banana price:", prices["banana"])

for fruit, price in prices.items():
    print(f"{fruit}: Rs {price}")

cheap = [f for f, p in prices.items() if p < 100]
print("Under 100:", cheap)`);

  var project = D(`
students = {
    "Anu": [78, 85, 90],
    "Ben": [55, 62, 48],
    "Chitra": [92, 95, 89],
}

def average(marks):
    return sum(marks) / len(marks)

def grade(avg):
    if avg >= 85:
        return "A"
    elif avg >= 60:
        return "B"
    else:
        return "C"

topper = None
best = 0
for name, marks in students.items():
    avg = average(marks)
    print(f"{name:8} average {avg:5.1f}  grade {grade(avg)}")
    if avg > best:
        best = avg
        topper = name

print(f"Topper: {topper} ({best:.1f})")`);

  TP.lessons.push(
    {
      id: 'py-basics', topic: 'python', title: 'Python basics', minutes: 12, tags: 'print variables types int float str bool f-string',
      summary: 'Python is simple to read and powers AI, data science and automation. Start with print, variables and types.',
      intro: `<p><b>Python</b> reads almost like English, which is why it is the most popular first language and the main language of AI.</p>
<p><code>print()</code> shows output. Variables need no keyword: <code>age = 20</code>.</p>
<p>The main types:</p>
<ul><li><code>int</code>: whole numbers, like <code>7</code></li>
<li><code>float</code>: decimals, like <code>3.5</code></li>
<li><code>str</code>: text, like <code>"hello"</code></li>
<li><code>bool</code>: <code>True</code> or <code>False</code> (with capital letters)</li></ul>
<p><b>f-strings</b> mix text and values: <code>f"I am {age}"</code>. Lines starting with <code>#</code> are comments: notes for humans that Python ignores.</p>`,
      example: { title: 'Name tags', html: `<p>At a wedding, each table has a name tag, and you look for the tag, not the table number. Variables are name tags for values: you ask for <code>price</code> and Python finds the value.</p>` },
      points: [
        'No semicolons and no <code>let</code>: just <code>name = value</code>.',
        '<code>type(x)</code> tells you what kind of value x is.',
        'Put an <code>f</code> before the quotes to use <code>{variables}</code> inside text.'
      ],
      code: [{ lang: 'python', label: 'Python', src: basics, out: "Arjun\n20\n<class 'float'>\nArjun is 19 and 1.72 m tall.\nLikes coding? True" }],
      tryit: { lang: 'python', task: 'Make variables for your name and your birth year, then print how old you will be in 2030 using an f-string.', starter: basics },
      quiz: [
        { q: 'What type is 3.5?', options: ['int', 'float', 'str', 'bool'], answer: 1, why: 'Numbers with a decimal point are floats.' },
        { q: 'Which is correct in Python?', options: ['true', 'True', 'TRUE', 'yes'], answer: 1, why: 'Python booleans start with a capital letter: True and False.' },
        { q: 'What does a line starting with # do?', options: ['Runs twice', 'Nothing: it is a comment for humans', 'Prints in bold', 'Makes a variable'], answer: 1, why: 'Comments explain code to people and are skipped by Python.' }
      ]
    },
    {
      id: 'py-decisions-loops', topic: 'python', title: 'Decisions and loops in Python', minutes: 12, tags: 'if elif else for while range indentation',
      summary: 'if, elif and else choose; for and while repeat. In Python, indentation (spaces) shows which lines belong together.',
      intro: `<p>Python uses <b>indentation</b> (4 spaces) instead of curly brackets. Lines indented under an <code>if</code> belong to it. Do not forget the colon <code>:</code> at the end of the line above.</p>
<p><code>if</code> / <code>elif</code> (else if) / <code>else</code> pick one path. Compare with <code>==</code>, <code>!=</code>, <code>&gt;</code> and <code>&lt;</code>, and combine with <code>and</code>, <code>or</code> and <code>not</code>.</p>
<p><code>for item in my_list:</code> repeats for each item. <code>range(1, 6)</code> gives 1, 2, 3, 4, 5: it stops <i>before</i> 6. <code>while</code> repeats while a condition is true.</p>`,
      example: { title: 'A ticket counter', html: `<p>If you are under 5, entry is free. Elif you are under 18, half price. Elif you are 60 or over, senior price. Else, full price. The counter repeats the same check for every person in the queue: that is a loop.</p>` },
      points: [
        'Indentation is not decoration in Python: it decides what belongs to what.',
        'Python checks <code>if</code> and <code>elif</code> conditions top to bottom and runs the first true one.',
        '<code>range(a, b)</code> stops before b.'
      ],
      code: [{ lang: 'python', label: 'Python', src: decisions, out: 'Age 4: Rs 0\nAge 12: Rs 50\nAge 30: Rs 100\nAge 67: Rs 60\n3\n2\n1\nGo!' }],
      tryit: { lang: 'python', task: 'Add ages 15 and 2 to the list. Then use range(1, 11) in a for loop to print the numbers 1 to 10.', starter: decisions },
      quiz: [
        { q: 'What does range(1, 4) give?', options: ['1, 2, 3, 4', '1, 2, 3', '0, 1, 2, 3', '4'], answer: 1, why: 'range stops before the second number.' },
        { q: 'How does Python know which lines are inside an if?', options: ['Curly brackets', 'Indentation (spaces)', 'Semicolons', 'Capital letters'], answer: 1, why: 'Indented lines under the if belong to it.' },
        { q: 'What is elif?', options: ['An error', 'Short for else if: another condition to check', 'A loop', 'A type'], answer: 1, why: 'elif lets you test several conditions in order.' }
      ]
    },
    {
      id: 'py-functions', topic: 'python', title: 'Functions in Python', minutes: 12, tags: 'def return parameters default built-in len max sum',
      summary: 'Use def to make functions. They take inputs, return outputs and keep your code tidy and reusable.',
      intro: `<p>Define a function with <code>def</code>, a name, parameters in brackets and a colon. The body is indented.</p>
<p><code>return</code> gives back a result. A function without return gives back <code>None</code>.</p>
<p>Parameters can have <b>default values</b>: <code>def greet(name, greeting="Hello"):</code>. If you do not pass a greeting, "Hello" is used.</p>
<p>Python also has many built-in functions ready to use: <code>len()</code>, <code>max()</code>, <code>min()</code>, <code>sum()</code> and <code>round()</code>.</p>`,
      example: { title: 'A calculator button', html: `<p>The square-root button on a calculator is a function. Give it 16 and it returns 4. You do not rebuild the calculator each time; you press the same button with a new number.</p>` },
      points: [
        '<code>def name(params):</code> then an indented body.',
        'Defaults make parameters optional.',
        '<code>**</code> means "to the power of": <code>2 ** 3</code> is 8.'
      ],
      code: [{ lang: 'python', label: 'Python', src: functions, out: 'BMI: 22.5\nHello, Sara!\nGood morning, Sara!\nAverage: 82.33\nBest: 92' }],
      tryit: { lang: 'python', task: 'Write a function is_even(n) that returns True when n % 2 == 0. Print is_even(4) and is_even(7).', starter: functions },
      quiz: [
        { q: 'Which keyword creates a function in Python?', options: ['function', 'def', 'func', 'make'], answer: 1, why: 'def is short for define.' },
        { q: 'What does a function return if it has no return line?', options: ['0', 'None', 'An error', 'Its last line'], answer: 1, why: 'None is Python\'s value for "nothing".' },
        { q: 'With def greet(name, greeting="Hello"), what does greet("Ali") return?', options: ['Hello, Ali!', 'Ali', 'greeting, Ali!', 'An error'], answer: 0, why: 'greeting was not given, so the default "Hello" is used.' }
      ]
    },
    {
      id: 'py-lists-dicts', topic: 'python', title: 'Lists and dictionaries', minutes: 14, tags: 'list dict append items comprehension index',
      summary: 'Lists keep items in order; dictionaries look values up by a key. They are Python\'s most used tools for data.',
      intro: `<p>A <b>list</b> is an ordered collection: <code>scores = [88, 92, 79]</code>. Index from 0 with <code>scores[0]</code>, add with <code>scores.append(95)</code>, and slice with <code>scores[0:2]</code> for the first two.</p>
<p>A <b>dictionary</b> stores <b>key: value</b> pairs: <code>phone = {"Ravi": "98470", "Anu": "99460"}</code>. Look up by key with <code>phone["Anu"]</code>, and add with <code>phone["Sam"] = "90000"</code>.</p>
<p><b>List comprehensions</b> build lists in one line: <code>[s * 2 for s in scores]</code>. You will see them everywhere in AI code.</p>`,
      example: { title: 'A real dictionary', html: `<p>In a dictionary book you do not read page by page. You jump to the word (the key) and read its meaning (the value). A list is more like a queue of people: first, second, third, in order.</p>` },
      points: [
        'Lists: ordered, use <code>[ ]</code>, find items by position.',
        'Dictionaries: use <code>{ }</code>, find items by key.',
        '<code>.items()</code> gives each key with its value in a loop.'
      ],
      code: [{ lang: 'python', label: 'Python', src: lists, out: "['mango', 'banana', 'jackfruit', 'guava']\nFirst: mango | Count: 4\nBanana price: 40\nmango: Rs 120\nbanana: Rs 40\njackfruit: Rs 200\nguava: Rs 60\nUnder 100: ['banana', 'guava']" }],
      tryit: { lang: 'python', task: 'Add "papaya": 50 to prices. Then make a list of the fruits that cost more than 100.', starter: lists },
      quiz: [
        { q: 'How do you add an item to the end of a list?', options: ['my_list.add(x)', 'my_list.append(x)', 'my_list.push(x)', 'my_list + x()'], answer: 1, why: 'append adds at the end. (In JavaScript it is push, a common mix-up.)' },
        { q: 'prices = {"tea": 15}. How do you get 15?', options: ['prices[0]', 'prices["tea"]', 'prices.tea()', 'prices(15)'], answer: 1, why: 'Dictionaries are read by key.' },
        { q: 'When is a dictionary better than a list?', options: ['When order is all that matters', 'When you want to look things up by a name or key', 'Never', 'Only for numbers'], answer: 1, why: 'Looking up by key is fast and clear, like a phone book.' }
      ]
    },
    {
      id: 'py-project', topic: 'python', title: 'Mini project: a marks report', minutes: 15, tags: 'project practice report card',
      summary: 'Put it all together. Lists, dictionaries, loops, decisions and functions make a small report card program.',
      intro: `<p>Real programs combine the basics. Here is the plan in pseudocode, the way a programmer starts:</p>
<ol><li>Store each student's marks in a dictionary.</li>
<li>Write a function to work out an average.</li>
<li>Write a function to turn an average into a grade.</li>
<li>Loop over the students, print a line for each and keep track of the topper.</li></ol>
<p>Read the code slowly and match each part to the plan. Then extend it: that is how you really learn.</p>`,
      example: { title: 'A teacher\'s evening', html: `<p>A teacher has the marks (data), a rule for grades (decision), checks every student (loop) and uses the same calculation for everyone (function). You are automating an evening of her work.</p>` },
      points: [
        '<code>{name:8}</code> pads the name to 8 characters so the columns line up.',
        '<code>{avg:5.1f}</code> shows the number with one decimal place.',
        'Keeping a "best so far" variable while looping is a very common pattern.'
      ],
      code: [{ lang: 'python', label: 'Python', src: project, out: 'Anu      average  84.3  grade B\nBen      average  55.0  grade C\nChitra   average  92.0  grade A\nTopper: Chitra (92.0)' }],
      tryit: { lang: 'python', task: 'Add a fourth student with your own marks. Then add a grade "A+" for averages of 90 or more.', starter: project },
      quiz: [
        { q: 'Why is average() written as a function?', options: ['Python requires it', 'So the same calculation is reused for every student', 'To make it slower', 'For colours'], answer: 1, why: 'Write the calculation once and use it for every student.' },
        { q: 'What does students.items() give in the loop?', options: ['Only names', 'Each name together with its marks', 'Only marks', 'The number of students'], answer: 1, why: 'items() gives (key, value) pairs.' },
        { q: 'Ben\'s average is 55.0. Which grade does he get?', options: ['A', 'B', 'C', 'None'], answer: 2, why: '55 is below 60, so the else branch returns C.' }
      ]
    }
  );
})();
