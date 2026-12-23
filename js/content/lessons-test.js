// Software testing: 12 lessons, beginner to master. The Playwright and k6 files are examples and are not run by our checks.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), code = [{ lang: 'python', label: o.label, src: src, out: o.out }];
    if (o.file) code.push({ lang: o.file[0], label: o.file[1], src: D(o.file[2]) });
    TP.lessons.push({
      id: id, topic: 'test', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: code,
      tryit: { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('test-basics', 'Why we test, and what kinds of tests exist', 12, 'software testing qa unit integration end to end test pyramid manual automated regression', {
    summary: 'A test compares what should happen with what does happen. Meet the main kinds and the famous pyramid.',
    intro: `<p>A <b>bug</b> is a difference between what a program should do and what it does. <b>Testing</b> looks for such differences before the users find them. It lowers risk, but it can never prove that no bugs are left.</p>
<p>Every test has three parts: a <b>start</b> situation, an <b>action</b>, and an <b>expected result</b>.</p>
<ul><li><b>Unit test</b>: one small piece of code. Very fast.</li><li><b>Integration test</b>: several parts together, such as code and a database.</li><li><b>End-to-end test</b> (E2E): the whole app, used like a person would. Slow, but realistic.</li></ul>
<p>The <b>test pyramid</b> gives the usual mix: many unit tests at the bottom, fewer integration tests, and a few E2E tests at the top.</p>
<p>A <b>regression</b> is something that used to work and is now broken. Automated tests are the best protection against it.</p>`,
    ex: ['Building a car', '<p>You test each bolt (unit), then the engine as a whole (integration), and at the end you take the car for a drive (end-to-end). If you only ever did the test drive, you would never know which bolt was loose.</p>'],
    points: ['Testing shows that bugs exist. It cannot show that there are none.', 'The earlier you find a bug, the cheaper it is to fix.', 'Let machines repeat the boring checks, and let people explore and think.', 'Test the most important and the riskiest parts first.'],
    label: 'The smallest possible test tool', src: String.raw`
def delivery_fee(total, distance_km):
    """Free from 500. Otherwise 40, plus 10 for each km after the first 5."""
    if total > 500:                          # there is a bug here!
        return 0
    return 40 + max(0, distance_km - 5) * 10

def check(name, actual, expected):
    if actual == expected:
        print("PASS", name)
    else:
        print("FAIL", name, "- expected", expected, "but got", actual)

check("small order, near", delivery_fee(200, 3), 40)
check("small order, far", delivery_fee(200, 8), 70)
check("large order", delivery_fee(900, 8), 0)
check("exactly 500", delivery_fee(500, 3), 0)`, out: "PASS small order, near\nPASS small order, far\nPASS large order\nFAIL exactly 500 - expected 0 but got 40",
    task: 'Fix the bug so that all four checks pass. Then add a check for a distance of exactly 5 km.',
    quiz: [['Which tests should you have the most of?', ['End-to-end tests', 'Unit tests', 'No tests'], 1, 'They are fast and show exactly where the problem is.'],
      ['A login worked last week and is broken today. This is…', ['a regression', 'a feature', 'a unit'], 0, 'Something that worked before has stopped working.'],
      ['All tests pass. What do you know?', ['There are no bugs', 'The things you tested work as expected', 'The app is finished'], 1, 'Tests say nothing about what you did not test.']]
  });

  add('test-cases', 'Choosing good test cases', 14, 'test case boundary value equivalence partitioning decision table edge case design', {
    summary: 'You cannot test every number. Pick the few that find the most bugs.',
    intro: `<p>An age field accepts 18 to 65. You cannot try every value, and you do not have to.</p>
<ul><li><b>Equivalence partitioning</b>: split the values into groups that behave alike (too young, allowed, too old, not a number). Test one from each group.</li>
<li><b>Boundary values</b>: most bugs live at the edges. Test 17, 18, 65 and 66.</li>
<li><b>Decision table</b>: if several rules work together, write down every combination.</li></ul>
<p>Also think of the <b>edge cases</b> that people forget: empty, zero, negative, very long, spaces, an emoji, 29 February, two clicks on the same button.</p>`,
    ex: ['Checking a garden fence', '<p>You do not touch every centimetre. You check one spot in each section, and you look hard at the corners and the gate, because that is where fences break.</p>'],
    points: ['One test from each group, plus the values on both sides of each edge.', 'Test what must be refused, and not only what must work.', 'Write the expected result before you run the test, or you will believe whatever you see.', 'A good test name says the situation and the result: "age 17 is refused".'],
    label: 'Boundaries find the bug', src: String.raw`
def can_join(age):
    return 18 < age <= 65                       # the rule says: 18 to 65, both included

groups = {"too young": (10, False), "allowed": (40, True), "too old": (80, False)}
edges = {"just below": (17, False), "first allowed": (18, True), "last allowed": (65, True), "just above": (66, False)}

for title, cases in [("One from each group", groups), ("The edges", edges)]:
    failed = [f"{name} ({age})" for name, (age, want) in cases.items() if can_join(age) != want]
    print(f"{title}: {len(cases) - len(failed)} of {len(cases)} pass", "- FAILED: " + ", ".join(failed) if failed else "")

# A decision table: every combination of three yes/no rules
from itertools import product

def discount(member, birthday, coupon):
    if coupon and member:
        return 20
    if birthday or coupon:
        return 10
    return 5 if member else 0

print("\nmember birthday coupon -> discount")
for rules in product([True, False], repeat=3):
    print(" ".join(f"{'yes' if r else 'no':<7}" for r in rules), "->", discount(*rules))`, out: "One from each group: 3 of 3 pass \nThe edges: 3 of 4 pass - FAILED: first allowed (18)\n\nmember birthday coupon -> discount\nyes     yes     yes     -> 20\nyes     yes     no      -> 10\nyes     no      yes     -> 20\nyes     no      no      -> 5\nno      yes     yes     -> 10\nno      yes     no      -> 10\nno      no      yes     -> 10\nno      no      no      -> 0",
    task: 'Fix can_join. Then look at the table: a member with a birthday gets 10, and no extra for being a member. Is that a bug or a rule? Write down the question that you would ask the shop owner.',
    quiz: [['A password must have 8 to 64 characters. Which lengths are the best tests?', ['10, 20, 30, 40', '7, 8, 64, 65', 'Only 8'], 1, 'Bugs like the edges: one below, on, and one above.'],
      ['What is equivalence partitioning?', ['Testing every value', 'One test for each group of values that behave alike', 'Sharing work between testers'], 1, 'Fewer tests, with nearly the same result.'],
      ['When do you write the expected result?', ['Before running the test', 'After running it', 'Never'], 0, 'Then the program cannot talk you into a wrong answer.']]
  });

  add('test-bug-reports', 'Bug reports that get fixed', 12, 'bug report steps to reproduce severity priority exploratory testing issue jira', {
    summary: 'A clear report saves hours. Learn the format, and how to shrink a problem to its smallest form.',
    intro: `<p>"It doesn't work" helps nobody. A good bug report has:</p>
<ol><li>A <b>title</b> that says what and where.</li><li><b>Steps to reproduce</b>, numbered.</li><li>The <b>expected</b> result.</li><li>The <b>actual</b> result, with a screenshot or the error text.</li><li>The <b>environment</b>: version, browser, device.</li></ol>
<p><b>Severity</b> says how much damage it does. <b>Priority</b> says how soon it must be fixed. They are not the same: a wrong company name on the home page breaks nothing (low severity), but is embarrassing (high priority).</p>
<p>Many bugs are found by <b>exploratory testing</b>: a person uses the app with curiosity and a goal, takes notes, and follows anything odd.</p>`,
    ex: ['Calling an ambulance', '<p>"Someone is ill, come quickly!" is not enough. Where? What happened? Is the person breathing? The clear facts bring the right help fast.</p>'],
    points: ['One report for one bug.', 'Try it twice, and find the shortest way to make it happen.', 'Describe what you saw, not what you guess. Mark guesses as guesses.', 'Never put passwords or customer data in a report or screenshot.', 'Be kind. You report on the program, not on the programmer.'],
    label: 'Shrink a problem to its core', src: String.raw`
def count_words(text):                      # the program with a bug
    return len([w for w in text.split(" ")])

def fails(text):
    return count_words(text) != len(text.split())

def shrink(text):
    """Remove pieces as long as the bug still happens."""
    changed = True
    while changed:
        changed = False
        for size in (8, 4, 2, 1):
            for start in range(0, len(text)):
                shorter = text[:start] + text[start + size:]
                if len(shorter) < len(text) and shorter and fails(shorter):
                    text, changed = shorter, True
                    break
            if changed:
                break
    return text

long_text = "The quick brown fox  jumps over the lazy dog"
small = shrink(long_text)
print("Found with:", repr(long_text))
print("Smallest text that still fails:", repr(small))

report = {
    "Title": "Word counter counts extra spaces as words",
    "Steps": f"1. Open the counter  2. Enter {small!r}  3. Press Count",
    "Expected": f"{len(small.split())} words",
    "Actual": f"{count_words(small)} words",
    "Version": "2.3.1, Firefox, Windows 11",
    "Severity": "minor (a wrong number, no data is lost)",
}
print()
for part, text in report.items():
    print(f"{part + ':':<10} {text}")`, out: "Found with: 'The quick brown fox  jumps over the lazy dog'\nSmallest text that still fails: ' '\n\nTitle:     Word counter counts extra spaces as words\nSteps:     1. Open the counter  2. Enter ' '  3. Press Count\nExpected:  0 words\nActual:    2 words\nVersion:   2.3.1, Firefox, Windows 11\nSeverity:  minor (a wrong number, no data is lost)",
    task: 'Fix count_words and check that fails(long_text) is now False. Then write a report, in the same format, for a real problem that you have seen in an app.',
    quiz: [['Which title is best?', ['"HELP!!!"', '"Checkout button does nothing on iPhone when the cart has one item"', '"Bug"'], 1, 'It says what, where and when.'],
      ['The app crashes, but only for one very rare old printer. This is probably…', ['high severity, low priority', 'low severity, high priority', 'not a bug'], 0, 'The damage is large, but few people are affected.'],
      ['Why make the steps as short as possible?', ['To save ink', 'The cause is easier to find', 'Long reports are forbidden'], 1, 'Everything that is not needed for the bug only distracts.']]
  });

  add('test-unit', 'Unit tests', 15, 'unit test pytest unittest assert arrange act assert fixture parametrize coverage', {
    summary: 'Write small, fast tests in the style of pytest, the tool most Python teams use.',
    intro: `<p>A <b>unit test</b> checks one behaviour of one small piece. The usual shape is <b>arrange, act, assert</b>: prepare, do, check.</p>
<p>Good unit tests are <b>fast</b>, <b>independent</b> (any order works), <b>repeatable</b> (the same result every time) and <b>clear</b> when they fail.</p>
<p>In Python, most teams use <b>pytest</b>: a function whose name starts with <code>test_</code>, and a plain <code>assert</code>. In JavaScript it is Vitest or Jest, and in Java JUnit. The ideas are the same.</p>
<p><b>Coverage</b> shows which lines the tests ran. Low coverage is a warning. High coverage is no guarantee, because a line can run without anyone checking the result.</p>`,
    ex: ['Tasting while you cook', '<p>You taste the sauce before it goes on the pasta. If it is too salty, you know which pot it was. If you taste only the finished plate, you must guess.</p>'],
    points: ['One test, one behaviour. Then the name of the failed test tells you what is wrong.', 'Test what the code does, not how it does it. Then you can improve the inside freely.', 'Also test that errors happen when they should.', 'Avoid real time, chance and network in unit tests.', 'Start with ' + A('https://docs.pytest.org/en/stable/getting-started.html', 'the pytest guide') + ' on your own computer: pip install pytest, then run pytest.'],
    label: 'Tests in pytest style, with a tiny runner', src: String.raw`
class Cart:
    def __init__(self):
        self.items = {}
    def add(self, name, price, qty=1):
        if qty < 1:
            raise ValueError("quantity must be at least 1")
        old = self.items.get(name, (price, 0))[1]
        self.items[name] = (price, old + qty)
    def total(self):
        return sum(price * qty for price, qty in self.items.values())

# ---- tests: these functions would also work with the real pytest ----
def test_new_cart_is_empty():
    assert Cart().total() == 0

def test_adding_twice_adds_up():
    cart = Cart()                     # arrange
    cart.add("tea", 120)
    cart.add("tea", 120, qty=2)       # act
    assert cart.total() == 360        # assert

def test_zero_quantity_is_refused():
    try:
        Cart().add("tea", 120, qty=0)
    except ValueError:
        return
    assert False, "expected a ValueError"

def test_ten_teas_get_a_discount():   # a wish that nobody has built yet
    cart = Cart()
    cart.add("tea", 100, qty=10)
    assert cart.total() == 900, f"expected 900, got {cart.total()}"

# ---- a runner in a few lines ----
def run_tests():
    tests = [(n, f) for n, f in list(globals().items()) if n.startswith("test_")]
    failed = 0
    for name, test in tests:
        try:
            test()
            print("PASS", name)
        except AssertionError as error:
            failed += 1
            print("FAIL", name, "-", error)
    print(f"{len(tests) - failed} passed, {failed} failed")

run_tests()`, out: "PASS test_new_cart_is_empty\nPASS test_adding_twice_adds_up\nPASS test_zero_quantity_is_refused\nFAIL test_ten_teas_get_a_discount - expected 900, got 1000\n3 passed, 1 failed",
    task: 'Build the discount: 10% off when there are 10 or more of the same thing. Make all tests pass, and add a test that 9 pieces get no discount.',
    quiz: [['What does "arrange, act, assert" describe?', ['The three steps of a test', 'Three types of bugs', 'A programming language'], 0, 'Prepare the situation, do one thing, check the result.'],
      ['Coverage is 100%. Is the code correct?', ['Yes', 'Not necessarily: lines can run without being checked', 'Only in Python'], 1, 'Coverage shows what was run, not what was verified.'],
      ['A test passes alone but fails after another test. What is likely wrong?', ['The tests share data', 'The screen', 'Nothing'], 0, 'Each test should build its own fresh situation.']]
  });

  add('test-doubles', 'Mocks and fakes: test without the real world', 15, 'mock stub fake spy test double dependency injection clock unittest.mock', {
    summary: 'Test a payment without paying, and a birthday mail without waiting for the birthday.',
    intro: `<p>Some things do not belong in a unit test: a real payment, a real email, today's date. You replace them with a <b>test double</b>, like a stunt double in a film:</p>
<ul><li>A <b>stub</b> gives fixed answers: "the weather is 31 degrees".</li><li>A <b>fake</b> is a simple working version, such as a database in memory.</li><li>A <b>mock</b> also remembers how it was called, so you can check that exactly one email was sent.</li></ul>
<p>This works best if the code <b>receives</b> what it needs instead of creating it inside. That is called <b>dependency injection</b>, and it is simply a parameter.</p>`,
    ex: ['A fire drill', '<p>You practise the evacuation without a real fire. The alarm is real, the stairs are real, and only the fire is pretended. You learn if the plan works, and nothing burns.</p>'],
    points: ['Pass the clock, the network and chance in as parameters.', 'Replace only what is slow, expensive or unpredictable.', 'Too many mocks, and the test only checks itself. Then use a fake or an integration test.', 'Test the bad days too: what if the payment service does not answer?'],
    label: 'A shop with pretended payments', src: String.raw`
from datetime import date
from unittest.mock import Mock

def checkout(order, payments, mailer):
    """Payments and mailer come from outside, so tests can replace them."""
    try:
        receipt = payments.charge(order["customer"], order["total"])
    except TimeoutError:
        return "please try again"
    mailer.send(order["customer"], f"Thank you! Receipt {receipt}")
    return "paid"

order = {"customer": "anu@example.com", "total": 360}

# 1. Everything goes well
payments, mailer = Mock(), Mock()
payments.charge.return_value = "R-1"
assert checkout(order, payments, mailer) == "paid"
payments.charge.assert_called_once_with("anu@example.com", 360)
print("Mail sent:", mailer.send.call_args.args)

# 2. The payment service does not answer
payments, mailer = Mock(), Mock()
payments.charge.side_effect = TimeoutError
print("Result:", checkout(order, payments, mailer), "| mails sent:", mailer.send.call_count)

# 3. A pretended calendar: no need to wait for the birthday
def birthday_greeting(birthday, today):
    return "Happy birthday!" if (birthday.month, birthday.day) == (today.month, today.day) else None

born = date(2004, 2, 29)
for today in [date(2028, 2, 29), date(2027, 2, 28), date(2027, 3, 1)]:
    print(today, "->", birthday_greeting(born, today))`, out: "Mail sent: ('anu@example.com', 'Thank you! Receipt R-1')\nResult: please try again | mails sent: 0\n2028-02-29 -> Happy birthday!\n2027-02-28 -> None\n2027-03-01 -> None",
    task: 'People born on 29 February get no greeting in most years. Decide on a rule, write a test for it first, and then change the function.',
    quiz: [['How does a mock differ from a stub?', ['It remembers how it was called', 'It is slower', 'It is real'], 0, 'So you can check that the email was sent once, and to the right person.'],
      ['Why pass "today" as a parameter?', ['The test can choose any date', 'Python requires it', 'It looks nice'], 0, 'Otherwise the test gives different results on different days.'],
      ['What is the danger of too many mocks?', ['They cost money', 'The tests pass although the real parts do not work together', 'They are forbidden in Java'], 1, 'So add some integration tests with real parts.']]
  });

  add('test-tdd', 'Test-driven development', 15, 'tdd red green refactor test first kata legacy code characterization', {
    summary: 'Write the test first, then just enough code. Small steps, constant feedback.',
    intro: `<p><b>Test-driven development</b> (TDD) turns the usual order around:</p>
<ol><li><b>Red</b>: write a small test. It fails, because the code does not exist yet.</li><li><b>Green</b>: write the simplest code that passes.</li><li><b>Refactor</b>: tidy up. The tests watch your back.</li></ol>
<p>Then repeat, every few minutes. You think about <b>what</b> you want before <b>how</b> to do it, and you never move far from code that works.</p>
<p>The same idea helps with bugs: first write a test that shows the bug, then fix it. The bug can never come back unnoticed.</p>
<p>TDD is a tool, not a religion. It is excellent for clear rules and calculations, and less useful while you are still trying out ideas.</p>`,
    ex: ['Climbing with a rope', '<p>You place a hook, test it, climb two metres, and place the next one. If you slip, you fall two metres and not twenty.</p>'],
    points: ['Always see the test fail first. A test that never failed may be checking nothing.', 'Take small steps. If you are stuck for ten minutes, take a smaller one.', 'Refactor only when everything is green.', 'Old code without tests? First write tests that record what it does today, and then change it.'],
    label: 'Roman numerals in four small steps', src: String.raw`
def run(step, function, cases):
    failed = [f"{n} -> {function(n)!r}, wanted {want!r}" for n, want in cases if function(n) != want]
    print(f"{'RED  ' if failed else 'GREEN'} {step}", "| " + failed[0] if failed else "")

cases = [(1, "I"), (2, "II"), (3, "III")]
def roman(n): return ""
run("1. first test, no code yet", roman, cases)

def roman(n): return "I" * n
run("1. the simplest code", roman, cases)

cases += [(5, "V"), (6, "VI"), (10, "X"), (27, "XXVII")]
run("2. a new test", roman, cases)

def roman(n):
    text = ""
    for value, sign in [(10, "X"), (5, "V"), (1, "I")]:
        while n >= value:
            text += sign
            n -= value
    return text
run("2. a loop over the signs", roman, cases)

cases += [(4, "IV"), (9, "IX"), (14, "XIV")]
run("3. a new test", roman, cases)

SIGNS = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"),
         (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
def roman(n):
    text = ""
    for value, sign in SIGNS:
        text += sign * (n // value)
        n %= value
    return text
run("3. the table grows, the code stays small", roman, cases)
run("4. bigger numbers just work", roman, cases + [(1994, "MCMXCIV"), (2026, "MMXXVI")])`, out: "RED   1. first test, no code yet | 1 -> '', wanted 'I'\nGREEN 1. the simplest code \nRED   2. a new test | 5 -> 'IIIII', wanted 'V'\nGREEN 2. a loop over the signs \nRED   3. a new test | 4 -> 'IIII', wanted 'IV'\nGREEN 3. the table grows, the code stays small \nGREEN 4. bigger numbers just work",
    task: 'Use the same rhythm for the other direction: number("XIV") gives 14. Begin with one test for "I", and write no code before you see red.',
    quiz: [['What is the right order in TDD?', ['Red, green, refactor', 'Green, red, refactor', 'Refactor, red, green'], 0, 'Failing test, simplest code, then tidy up.'],
      ['Why should you see the test fail first?', ['To prove that it can detect the problem', 'For fun', 'To fill the log'], 0, 'A test that cannot fail is worthless.'],
      ['A customer reports a bug. What is the first step?', ['Change the code', 'Write a test that shows the bug', 'Close the report'], 1, 'Then you know when it is fixed, and that it stays fixed.']]
  });

  add('test-integration-api', 'Testing APIs and parts together', 16, 'integration test api http status contract schema postman database test data', {
    summary: 'Each part works alone, but do they work together? Test an API from the outside, with good and bad requests.',
    intro: `<p>Two parts can both be correct and still not fit: one sends <code>price</code> and the other expects <code>amount</code>. <b>Integration tests</b> find this.</p>
<p>For an API, check more than the happy path:</p>
<ul><li>The <b>status code</b>: 200 OK, 201 created, 400 bad request, 401 not logged in, 403 not allowed, 404 not found.</li><li>The <b>content</b>: are all fields there, with the right types?</li><li>The <b>effect</b>: was it really saved?</li><li><b>Wrong input</b>, no login, and someone else's data.</li></ul>
<p>A <b>contract test</b> checks the agreed shape of the messages, so that two teams can work apart without breaking each other.</p>
<p>Tools such as Postman, Bruno and curl let you try an API by hand. Then put the important checks into code.</p>`,
    ex: ['Two halves of a bridge', '<p>One team builds from the left bank and one from the right. Both halves are strong. But do they meet in the middle, at the same height? You find out by checking the join, and early.</p>'],
    points: ['Give each test its own fresh data, for example a new database in memory.', 'Test a 401 and a 403 as carefully as a 200.', 'Adding a field is usually safe. Removing or renaming one breaks others.', 'Use a real database of the same kind as in production where you can. Containers make this easy.', 'Never run tests against real customer data.'],
    label: 'Test a small API from the outside', src: String.raw`
import json, sqlite3

def make_api():                                         # a small app with a real database behind it
    db = sqlite3.connect(":memory:")
    db.execute("create table notes (id integer primary key, owner text, text text not null)")
    tokens = {"t-anu": "anu", "t-ben": "ben"}

    def api(method, path, body=None, token=None):
        user = tokens.get(token)
        if not user:
            return 401, {"error": "please log in"}
        if (method, path) == ("POST", "/notes"):
            text = (body or {}).get("text")
            if not isinstance(text, str) or not text.strip():
                return 400, {"error": "text is missing"}
            new = db.execute("insert into notes (owner, text) values (?, ?)", (user, text)).lastrowid
            return 201, {"id": new, "text": text}
        if method == "GET" and path.startswith("/notes/"):
            row = db.execute("select id, owner, text from notes where id = ?", (path[7:],)).fetchone()
            if not row:
                return 404, {"error": "not found"}
            return 200, {"id": row[0], "text": row[2]}          # forgot to check the owner!
        return 404, {"error": "not found"}
    return api

def has_shape(data, shape):                             # the contract
    return data.keys() == shape.keys() and all(isinstance(data[k], t) for k, t in shape.items())

results = []
def expect(name, ok):
    results.append(ok)
    print("PASS" if ok else "FAIL", name)

api = make_api()
status, note = api("POST", "/notes", {"text": "Buy tea"}, "t-anu")
expect("a note is created", status == 201)
expect("the answer keeps the contract", has_shape(note, {"id": int, "text": str}))
expect("it was really saved", api("GET", f"/notes/{note['id']}", token="t-anu") == (200, note))
expect("empty text is refused", api("POST", "/notes", {"text": "  "}, "t-anu")[0] == 400)
expect("a number as text is refused", api("POST", "/notes", {"text": 5}, "t-anu")[0] == 400)
expect("no login, no data", api("GET", "/notes/1")[0] == 401)
expect("unknown note", api("GET", "/notes/999", token="t-anu")[0] == 404)
expect("Ben cannot read Anu's note", api("GET", "/notes/1", token="t-ben")[0] in (403, 404))
print(sum(results), "of", len(results), "passed")`, out: "PASS a note is created\nPASS the answer keeps the contract\nPASS it was really saved\nPASS empty text is refused\nPASS a number as text is refused\nPASS no login, no data\nPASS unknown note\nFAIL Ben cannot read Anu's note\n7 of 8 passed",
    task: 'The last test found a real security hole. Fix the API so that only the owner can read a note. Then add DELETE /notes/1 and test it, including the case where Ben tries it.',
    quiz: [['Which code fits "you are logged in, but this is not yours"?', ['200', '403', '500'], 1, 'Some APIs answer 404 instead, so that they do not reveal that it exists.'],
      ['All unit tests pass, but the app fails. Why?', ['The parts do not fit together', 'Unit tests are always wrong', 'Too much coverage'], 0, 'That is the reason for integration tests.'],
      ['Which change will most likely break other teams?', ['Adding an optional field', 'Renaming a field', 'A faster answer'], 1, 'Their code still looks for the old name.']]
  });

  add('test-ui', 'Testing in a real browser', 16, 'e2e playwright selenium cypress ui browser automation page object flaky wait locator', {
    summary: 'Let a robot click through your site like a person, and cure the disease called "flaky tests".',
    intro: `<p>Tools such as <b>Playwright</b>, <b>Cypress</b> and <b>Selenium</b> control a real browser: open the page, type, click, look at the result.</p>
<p>These tests are valuable and expensive. Use them for the few journeys that matter most, such as sign up, search and pay.</p>
<p>Find elements the way a person does: by their <b>role and name</b> ("the button Pay"), not by their position or CSS class. Then a new design does not break the test.</p>
<p>A <b>flaky</b> test sometimes passes and sometimes fails, with the same code. The usual reason is time: the test looks before the page is ready. Never fix this with "sleep 5 seconds". <b>Wait for the thing you need</b>. Playwright does this by itself.</p>`,
    ex: ['Meeting a friend at the station', '<p>"I wait exactly five minutes and then leave" fails if the train is six minutes late, and wastes time if it is early. "I wait until I see you, but no longer than thirty minutes" works in both cases.</p>'],
    points: ['A few important journeys, not every detail.', 'Wait for a condition with a time limit. Do not use fixed sleeps.', 'A page object keeps all knowledge about one page in one place. If the page changes, you change one file.', 'A flaky test must be fixed or removed. People stop trusting red lights that mean nothing.', 'Practise on ' + A('https://the-internet.herokuapp.com/', 'The Internet') + ', a site made for this, with ' + A('https://playwright.dev/docs/intro', 'the Playwright guide') + '.'],
    label: 'Why fixed waiting is flaky', src: String.raw`
import random

class Page:
    """A pretended page. The receipt appears after a random delay."""
    def __init__(self, rng):
        self.clock, self.ready_at, self.rng = 0, None, rng
    def click_pay(self):
        slow_day = self.rng.random() < 0.1
        self.ready_at = self.clock + (self.rng.uniform(4, 9) if slow_day else self.rng.uniform(0.2, 1.5))
    def receipt_visible(self):
        return self.ready_at is not None and self.clock >= self.ready_at
    def pass_time(self, seconds):
        self.clock += seconds

class CheckoutPage:                                  # page object: tests do not know the details
    def __init__(self, page, wait):
        self.page, self.wait = page, wait
    def pay(self):
        self.page.click_pay()
        self.wait(self.page)
        return self.page.receipt_visible()

def fixed(seconds):
    return lambda page: page.pass_time(seconds)

def until_visible(limit=30):
    def wait(page):
        while not page.receipt_visible() and page.clock < limit:
            page.pass_time(0.1)
    return wait

for name, wait in [("sleep 1 second", fixed(1)), ("sleep 5 seconds", fixed(5)), ("wait until visible", until_visible())]:
    rng = random.Random(3)
    passed, time = 0, 0
    for _ in range(500):
        page = Page(rng)
        passed += CheckoutPage(page, wait).pay()
        time += page.clock
    print(f"{name:<19} {passed / 500:>4.0%} pass, {time / 500:.1f} seconds each")`, out: "sleep 1 second       59% pass, 1.0 seconds each\nsleep 5 seconds      93% pass, 5.0 seconds each\nwait until visible  100% pass, 1.4 seconds each",
    file: ['js', 'checkout.spec.js: the same journey with Playwright', `
import { test, expect } from '@playwright/test';

test('a visitor can pay for a cup of tea', async ({ page }) => {
  await page.goto('https://shop.example.com/');
  await page.getByRole('link', { name: 'Tea' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Checkout' }).click();
  await page.getByLabel('Email').fill('anu@example.com');
  await page.getByRole('button', { name: 'Pay' }).click();

  // waits by itself until the text appears, or fails after a time limit
  await expect(page.getByText('Thank you for your order')).toBeVisible();
});`],
    task: 'How long would a fixed sleep have to be so that it never fails? How much time do 200 such tests waste, compared with waiting until visible?',
    quiz: [['How should a test find the Pay button?', ['By its position on the screen', 'By its role and name', 'By the 7th div'], 1, 'It survives changes in the design, and it is how people find it.'],
      ['What is a flaky test?', ['A slow one', 'One that passes and fails without any change in the code', 'One without a name'], 1, 'Most often the test does not wait for the right thing.'],
      ['Which journey deserves a browser test?', ['Paying for an order', 'The colour of a line', 'Every link in the footer'], 0, 'If paying is broken, the business stops.']]
  });

  add('test-performance', 'Performance and load tests', 16, 'load test stress spike soak k6 jmeter latency throughput percentile bottleneck queue', {
    summary: 'Find out how many visitors your site can take, before a big sale finds out for you.',
    intro: `<p>A site that is fast with one visitor can collapse with a thousand. Load tests create pretended visitors:</p>
<ul><li><b>Load test</b>: the normal busy day.</li><li><b>Stress test</b>: more and more, until it breaks.</li><li><b>Spike test</b>: a sudden rush.</li><li><b>Soak test</b>: a normal load for many hours, to find slow leaks.</li></ul>
<p>Watch <b>throughput</b> (requests per second), <b>latency</b> as percentiles (p95, p99), and <b>errors</b>.</p>
<p>The surprise: waiting time does not grow in a straight line. At 50% use all is fine. Near 100% it explodes, because a <b>queue</b> forms.</p>
<p>Only test systems that are yours. A load test on someone else's site is an attack.</p>`,
    ex: ['One supermarket till', '<p>If a customer comes every two minutes and each needs one minute, nobody waits. If they come every 61 seconds, the line is suddenly long. The cashier is not slower. There is simply no spare time to catch up.</p>'],
    points: ['Set a goal first: "95% of searches in less than 300 ms with 200 users".', 'Test a copy that is similar to production, with a similar amount of data.', 'Keep spare room. Above about 70 to 80% use, waiting grows quickly.', 'Change one thing at a time, and measure again.', 'Good free tools: ' + A('https://grafana.com/docs/k6/latest/', 'k6') + ', JMeter and Locust.'],
    label: 'See the queue explode', src: String.raw`
import math, random

def simulate(visitors_per_second, servers=1, work=0.1, seconds=2000, seed=5):
    """Each request needs about 0.1 s. Returns waiting + working time for every visitor."""
    rng = random.Random(seed)
    free_at = [0.0] * servers
    now, times = 0.0, []
    while now < seconds:
        now += rng.expovariate(visitors_per_second)
        server = min(range(servers), key=lambda s: free_at[s])
        start = max(now, free_at[server])
        free_at[server] = start + rng.expovariate(1 / work)
        times.append(free_at[server] - now)
    return sorted(times)

def p(times, percent):
    return times[math.ceil(len(times) * percent / 100) - 1] * 1000

GOAL = 1000
print("One server can do 10 requests per second")
for rate in (2, 5, 8, 9.5):
    times = simulate(rate)
    ok = "ok" if p(times, 95) <= GOAL else "TOO SLOW"
    print(f"  {rate:>4}/s, {rate / 10:>4.0%} busy: middle {p(times, 50):>5.0f} ms, p95 {p(times, 95):>6.0f} ms  {ok}")

times = simulate(9.5, servers=2)
print(f"Two servers at 9.5/s: middle {p(times, 50):.0f} ms, p95 {p(times, 95):.0f} ms")`, out: "One server can do 10 requests per second\n     2/s,  20% busy: middle    88 ms, p95    361 ms  ok\n     5/s,  50% busy: middle   133 ms, p95    588 ms  ok\n     8/s,  80% busy: middle   329 ms, p95   1344 ms  TOO SLOW\n   9.5/s,  95% busy: middle  1363 ms, p95   5225 ms  TOO SLOW\nTwo servers at 9.5/s: middle 94 ms, p95 377 ms",
    file: ['js', 'load.js: a real load test with k6', `
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 50 },     // grow to 50 pretended users
    { duration: '3m', target: 50 },     // stay there
    { duration: '30s', target: 0 },     // calm down
  ],
  thresholds: {
    http_req_duration: ['p(95)<300'],   // the test fails if this is broken
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const answer = http.get('https://test.shop.example.com/search?q=tea');   // your own test system only
  check(answer, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}`],
    task: 'Find the highest rate at which one server still keeps the goal of p95 below 1,000 ms. Then make the work twice as fast (0.05). How much more can it handle?',
    quiz: [['Which test finds a memory leak that shows after ten hours?', ['A spike test', 'A soak test', 'A unit test'], 1, 'It keeps a normal load running for a long time.'],
      ['The server is 95% busy. What happens to the waiting time?', ['It grows a little', 'It grows very strongly', 'It stays the same'], 1, 'There is almost no spare time to work off a queue.'],
      ['Whose site may you load-test?', ['Any public site', 'Your own, or with permission', 'Your competitor\'s'], 1, 'For anyone else, it is an attack on their service.']]
  });

  add('test-accessibility', 'Accessibility: does it work for everyone?', 15, 'accessibility a11y wcag contrast alt text keyboard screen reader label aria', {
    summary: 'Check colour contrast, labels and keyboard use, and make your site work for many more people.',
    intro: `<p>About one in six people in the world lives with a significant disability. Some use a <b>screen reader</b> that reads the page aloud, some use only the keyboard, and many simply cannot read light grey text on white.</p>
<p>The international rules are called <b>WCAG</b>. Many countries require public and commercial sites to follow them. The usual goal is level <b>AA</b>. The most important checks:</p>
<ul><li>Text contrast of at least <b>4.5 to 1</b> (3 to 1 for large text).</li><li>Every image that carries meaning has an <code>alt</code> text.</li><li>Every form field has a <b>label</b>.</li><li>Everything works with the <b>keyboard</b>, and you can see where you are.</li></ul>
<p>Tools find perhaps a third to a half of the problems. The rest needs a person.</p>`,
    ex: ['A ramp at the entrance', '<p>It was built for wheelchairs. But parents with prams, travellers with suitcases and people with a sore knee all use it. Subtitles, good contrast and clear labels work the same way.</p>'],
    points: ['Put the mouse away for five minutes, and use your site with Tab, Enter and Escape.', 'Use real HTML elements. A button is reachable by keyboard, a clickable div is not.', 'Do not show meaning by colour alone. Add a word or a symbol.', 'Decorative images get an empty alt="", so that the screen reader skips them.', 'Start with the free ' + A('https://www.w3.org/WAI/test-evaluate/preliminary/', 'Easy Checks') + ' from the W3C. The Lighthouse tool is built into Chrome.'],
    label: 'A small accessibility checker', src: String.raw`
from html.parser import HTMLParser

def brightness(colour):
    parts = [int(colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in parts]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast(a, b):
    light, dark = sorted((brightness(a), brightness(b)), reverse=True)
    return (light + 0.05) / (dark + 0.05)

for name, text, back in [("black on white", "#000000", "#ffffff"), ("light grey on white", "#aaaaaa", "#ffffff"),
                         ("dark grey on white", "#595959", "#ffffff"), ("white on orange", "#ffffff", "#ff8800")]:
    ratio = contrast(text, back)
    print(f"{name:<20} {ratio:>5.1f} to 1", "ok" if ratio >= 4.5 else "TOO WEAK")

class Checker(HTMLParser):
    def __init__(self):
        super().__init__()
        self.problems, self.labels, self.fields, self.level = [], set(), [], 0
    def handle_starttag(self, tag, attributes):
        a, line = dict(attributes), self.getpos()[0]
        if tag == "html" and not a.get("lang"):
            self.problems.append((line, "the page does not say its language"))
        if tag == "img" and "alt" not in a:
            self.problems.append((line, "image without alt text"))
        if tag == "label" and "for" in a:
            self.labels.add(a["for"])
        if tag == "input" and a.get("type") not in ("hidden", "submit"):
            self.fields.append((line, a.get("id"), a.get("aria-label")))
        if tag in ("div", "span") and "onclick" in a:
            self.problems.append((line, f"clickable {tag}: use a button"))
        if tag in ("h1", "h2", "h3", "h4"):
            if int(tag[1]) > self.level + 1:
                self.problems.append((line, f"heading jumps to {tag}"))
            self.level = int(tag[1])
    def report(self):
        missing = [(line, "field without a label") for line, i, aria in self.fields if not aria and i not in self.labels]
        return sorted(self.problems + missing)

page = """<html>
<h1>Tea shop</h1>
<h3>Offers</h3>
<img src="tea.jpg">
<img src="line.png" alt="">
<label for="mail">Email</label> <input id="mail">
<input id="city" placeholder="City">
<div onclick="pay()">Pay</div>
</html>"""
checker = Checker()
checker.feed(page)
print()
for line, problem in checker.report():
    print(f"line {line}: {problem}")`, out: "black on white        21.0 to 1 ok\nlight grey on white    2.3 to 1 TOO WEAK\ndark grey on white     7.0 to 1 ok\nwhite on orange        2.4 to 1 TOO WEAK\n\nline 1: the page does not say its language\nline 3: heading jumps to h3\nline 4: image without alt text\nline 7: field without a label\nline 8: clickable div: use a button",
    task: 'Repair the page until the report is empty. Then find an orange that is dark enough for white text.',
    quiz: [['What is the minimum contrast for normal text at level AA?', ['2 to 1', '4.5 to 1', '21 to 1'], 1, 'Large text needs 3 to 1.'],
      ['An automatic tool finds no problems. Is the site accessible?', ['Yes', 'Not proven: many problems need a person', 'Only on phones'], 1, 'A tool cannot judge whether an alt text makes sense.'],
      ['Why is a clickable div a problem?', ['It cannot be reached with the keyboard by default', 'It is too wide', 'It has no colour'], 0, 'A real button works with keyboard and screen reader at no extra cost.']]
  });

  add('test-advanced', 'Tests that find bugs you did not think of', 17, 'property based testing fuzzing mutation testing hypothesis oracle round trip', {
    summary: 'Let the computer invent thousands of inputs, and then test your tests.',
    intro: `<p>With examples, you find only the bugs that you can imagine. Two stronger methods:</p>
<p><b>Property-based testing</b>: you write a rule that must always be true, and the computer tries hundreds of random inputs. Useful rules:</p>
<ul><li><b>Round trip</b>: pack, then unpack, gives the original.</li><li><b>Compare</b>: the fast version gives the same result as a slow, simple one.</li><li><b>Never</b>: the total is never negative.</li></ul>
<p>The Python library is called <b>Hypothesis</b>, and in JavaScript there is fast-check. <b>Fuzzing</b> is a close relative: throw strange data at a program and watch for crashes. It has found thousands of security holes.</p>
<p><b>Mutation testing</b> tests the tests. It makes small changes in your code, such as <code>&lt;</code> to <code>&lt;=</code>. If no test fails, your tests have a gap.</p>`,
    ex: ['A toy for children', '<p>The designer tries what a child might do. Then you give the toy to twenty real children for an hour. They will do things that nobody at the desk imagined, and that is when you learn if it is strong.</p>'],
    points: ['Use a fixed seed, or print it, so that a failure can be repeated.', 'When a random input fails, shrink it to the smallest one, and keep it as a normal test for ever.', 'Rules find surprises, and examples explain. Use both.', 'A mutant that survives shows a missing check. It is often a boundary.'],
    label: 'Random inputs and mutants', src: String.raw`
import random

# A simple packer: "aaab" -> "3a1b"
def pack(text):
    out, i = "", 0
    while i < len(text):
        j = i
        while j < len(text) and text[j] == text[i]:
            j += 1
        out += f"{j - i}{text[i]}"
        i = j
    return out

def unpack(packed):
    out, number = "", ""
    for c in packed:
        if c.isdigit():
            number += c
        else:
            out += c * int(number)
            number = ""
    return out

def holds(text):
    try:
        return unpack(pack(text)) == text
    except ValueError:
        return False

print("Examples:", all(holds(t) for t in ["aaab", "hello", ""]))

random.seed(1)
for attempt in range(1, 1001):
    text = "".join(random.choice("ab 1") for _ in range(random.randrange(8)))
    if not holds(text):
        while any(holds(text[:i] + text[i + 1:]) is False for i in range(len(text))):      # shrink
            text = next(text[:i] + text[i + 1:] for i in range(len(text)) if not holds(text[:i] + text[i + 1:]))
        print("The round trip breaks! Smallest input:", repr(text), "->", repr(pack(text)))
        break

# Mutation testing: change the code, and see if the tests notice
code = "def ticket(age):\n    return 50 if age < 12 else 100"
mutants = {"< to <=": ("<", "<="), "50 to 51": ("50", "51"), "100 to 101": ("100", "101")}
def survivors(tests):
    alive = []
    for name, (old, new) in mutants.items():
        box = {}
        exec(code.replace(old, new), box)
        if all(box["ticket"](age) == price for age, price in tests):
            alive.append(name)
    return alive
print("Tests for 5 and 30, mutants not noticed:", survivors([(5, 50), (30, 100)]))
print("With a test for 12, mutants not noticed:", survivors([(5, 50), (30, 100), (12, 100)]))`, out: "Examples: True\nThe round trip breaks! Smallest input: '1' -> '11'\nTests for 5 and 30, mutants not noticed: ['< to <=']\nWith a test for 12, mutants not noticed: []",
    task: 'Why does the digit break the round trip? Repair the packer, for example by writing "3:a", and run 1,000 random texts again. Does your repair also survive the character ":"?',
    quiz: [['What do you write in a property-based test?', ['A rule that must always hold', 'A list of all inputs', 'The expected time'], 0, 'The computer looks for an input that breaks it.'],
      ['A mutant survives. What does this tell you?', ['The code is perfect', 'Your tests did not notice a change in the code', 'The computer is slow'], 1, 'Add a test that would have caught it.'],
      ['Random testing found a bug. What do you keep?', ['Nothing', 'The smallest failing input, as a normal test', 'A photo'], 1, 'Then this bug can never return unnoticed.']]
  });

  add('test-project-strategy', 'Master project: a test strategy and a quality gate', 25, 'project capstone test plan strategy risk quality gate ci traceability release decision', {
    summary: 'Plan, build and defend the testing of a booking app, and let a gate decide if it may be released.',
    intro: `<p>A senior tester does not write the most tests. They make sure that the <b>right</b> things are tested, and they help the team to decide: <b>can we release?</b></p>
<ol><li>List the features and rate the <b>risk</b>: how likely is a mistake, and how bad would it be?</li><li>Choose the <b>kinds of test</b> for each risk.</li><li>Write the tests and link them to the features.</li><li>Define a <b>quality gate</b>: clear conditions that a machine can check.</li><li>Report in words that a manager understands.</li></ol>
<p>The app here books rooms. The worst mistake is a <b>double booking</b>, so that is where most of the effort goes.</p>`,
    ex: ['Before a plane takes off', '<p>The crew does not check everything on the aircraft each time. They use a list, ordered by risk: engines and doors always, the coffee machine never. And one clear rule decides: if a critical item is red, the plane stays on the ground.</p>'],
    points: ['Risk decides where the time goes. Say openly what you do not test.', 'A gate must be strict on critical things and relaxed on small ones.', 'Quality is the job of the whole team. Testers help everybody to see.', 'After each bug in production, ask which test could have found it.', 'For a job application: show a public project with unit, API and browser tests that run in a pipeline. ISTQB is a common certificate if an employer asks for one.'],
    label: 'Risk, tests and the gate', src: String.raw`
from datetime import date

class Rooms:
    def __init__(self):
        self.bookings = []
    def book(self, room, guest, start, end):
        if end <= start:
            raise ValueError("the end must be after the start")
        for r, _, s, e in self.bookings:
            if r == room and start <= e and s <= end:       # too strict: see the failing test
                raise ValueError("already booked")
        self.bookings.append((room, guest, start, end))

def day(n): return date(2026, 5, n)
def refused(action):
    try:
        action()
    except ValueError:
        return True
    return False

RISK = {"double booking": 5 * 5, "wrong dates": 3 * 4, "same-day change": 4 * 3, "nice colours": 2 * 1}
TESTS = []
def covers(feature):
    def save(test):
        TESTS.append((feature, test))
        return test
    return save

@covers("double booking")
def overlap_is_refused():
    r = Rooms(); r.book("101", "Anu", day(1), day(5))
    return all(refused(lambda s=s, e=e: r.book("101", "Ben", day(s), day(e))) for s, e in [(1, 5), (2, 3), (4, 8), (1, 9)])

@covers("double booking")
def other_room_is_free():
    r = Rooms(); r.book("101", "Anu", day(1), day(5))
    return not refused(lambda: r.book("102", "Ben", day(1), day(5)))

@covers("wrong dates")
def end_before_start_is_refused():
    return refused(lambda: Rooms().book("101", "Anu", day(5), day(1)))

@covers("same-day change")
def new_guest_can_come_when_the_old_one_leaves():
    r = Rooms(); r.book("101", "Anu", day(1), day(5))
    return not refused(lambda: r.book("101", "Ben", day(5), day(7)))

def report():
    results = {}
    for feature, test in TESTS:
        results.setdefault(feature, []).append((test.__name__, test()))
    blocked = []
    for feature, risk in sorted(RISK.items(), key=lambda x: -x[1]):
        tests = results.get(feature, [])
        passed = sum(ok for _, ok in tests)
        state = "not tested" if not tests else "ok" if passed == len(tests) else "FAILED"
        print(f"  risk {risk:>2}  {feature:<16} {passed}/{len(tests)} {state}")
        if risk >= 10 and state != "ok":                     # the quality gate
            blocked.append(feature)
    print("  RELEASE" if not blocked else "  DO NOT RELEASE because of: " + ", ".join(blocked))

print("Version 1")
report()

def book(self, room, guest, start, end):
    if end <= start:
        raise ValueError("the end must be after the start")
    if any(r == room and start < e and s < end for r, _, s, e in self.bookings):
        raise ValueError("already booked")
    self.bookings.append((room, guest, start, end))
Rooms.book = book
print("Version 2")
report()`, out: "Version 1\n  risk 25  double booking   2/2 ok\n  risk 12  wrong dates      1/1 ok\n  risk 12  same-day change  0/1 FAILED\n  risk  2  nice colours     0/0 not tested\n  DO NOT RELEASE because of: same-day change\nVersion 2\n  risk 25  double booking   2/2 ok\n  risk 12  wrong dates      1/1 ok\n  risk 12  same-day change  1/1 ok\n  risk  2  nice colours     0/0 not tested\n  RELEASE",
    task: 'Challenge 1: add the feature "cancel a booking" with its risk and at least two tests. Challenge 2: test with 500 random bookings that no two ever overlap. Challenge 3: write a half-page strategy: what do you test, how, and what do you leave out? Master check: explain to a friend why "nice colours" does not block the release.',
    quiz: [['What decides where most of the testing goes?', ['The alphabet', 'Risk', 'The newest tool'], 1, 'Likelihood and damage together show what matters most.'],
      ['What is a quality gate?', ['A person at the door', 'Clear conditions that must be true before a release', 'A type of bug'], 1, 'It makes the decision fair and repeatable.'],
      ['A low-risk feature has no tests. What do you do?', ['Hide it', 'Say so openly in the report', 'Stop the release'], 1, 'People can then accept the risk on purpose.']]
  });
})();
