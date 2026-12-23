// Data engineering and analytics: 12 lessons, beginner to master. All data is made up.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), sql = !!o.setup, code = sql ? { lang: 'sql', label: o.label, src: src } : { lang: 'python', label: o.label, src: src, out: o.out };
    TP.lessons.push({
      id: id, topic: 'data', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: [code],
      tryit: sql ? { lang: 'sql', setup: D(o.setup), task: o.task, starter: src } : { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('data-basics', 'From question to answer: how data work goes', 12, 'data analyst engineer scientist process kpi metric question privacy', {
    summary: 'Three jobs, five steps, and why a good question is worth more than a fancy tool.',
    intro: `<p>Companies collect a lot of data. It is worth something only when it helps someone decide. Three jobs share the work:</p>
<ul><li>A <b>data engineer</b> brings data together and keeps it clean and on time.</li><li>A <b>data analyst</b> answers questions and explains what happened.</li><li>A <b>data scientist</b> builds models that predict or recommend.</li></ul>
<p>The work has five steps: <b>ask</b> a clear question, <b>collect</b> the data, <b>clean</b> it, <b>analyse</b> it, and <b>tell</b> people what it means.</p>
<p>"How are sales?" is a vague question. "Did sales in Kochi fall in March compared with February, and for which products?" can be answered.</p>
<p>Data about people needs care. Collect only what you need, protect it, and follow the privacy laws of your country.</p>`,
    ex: ['A doctor\'s visit', '<p>A good doctor first asks what is wrong, then measures, then looks at the results, and finally explains in simple words what to do. Nobody wants fifty test results without a word of explanation.</p>'],
    points: ['Start with the decision: "What will you do differently if the answer is yes?"', 'A metric needs an exact definition. Does "active user" mean today, or this month?', 'Look at the raw rows before you calculate anything.', 'Free practice data: ' + A('https://ourworldindata.org/', 'Our World in Data') + ' and ' + A('https://www.data.gov.in/', 'data.gov.in') + '.'],
    label: 'Two definitions, two answers', src: String.raw`
visits = [   # day of the month, user, seconds on the site
    (1, "anu", 200), (1, "ben", 5), (2, "anu", 90), (3, "chitra", 300),
    (10, "ben", 4), (15, "dev", 60), (20, "anu", 120), (28, "ela", 3),
]

def active(rows, least_seconds=0, first_day=1, last_day=31):
    return sorted({user for day, user, seconds in rows
                   if seconds >= least_seconds and first_day <= day <= last_day})

print("Opened the site this month:", active(visits))
print("Stayed 30 seconds or more: ", active(visits, least_seconds=30))
print("The same, days 1 to 7 only:", active(visits, least_seconds=30, last_day=7))

def change(before, after):
    return f"{(after - before) / before:+.0%}"

february = {"Kochi": 500, "Delhi": 300}
march = {"Kochi": 400, "Delhi": 450}
print("All cities:", change(sum(february.values()), sum(march.values())))
for city in february:
    print(f"  {city}: {change(february[city], march[city])}")`, out: "Opened the site this month: ['anu', 'ben', 'chitra', 'dev', 'ela']\nStayed 30 seconds or more:  ['anu', 'chitra', 'dev']\nThe same, days 1 to 7 only: ['anu', 'chitra']\nAll cities: +6%\n  Kochi: -20%\n  Delhi: +50%",
    task: 'All cities together look fine. Which problem is hidden in the total? Write one clear question that you would ask next.',
    quiz: [['Who builds the systems that deliver clean data every morning?', ['The data engineer', 'The designer', 'The lawyer'], 0, 'Analysts and scientists depend on this work.'],
      ['Which question is best?', ['"Is everything OK?"', '"Did returns of shoes rise after the new size chart?"', '"Make a dashboard"'], 1, 'It is exact, and the answer leads to a decision.'],
      ['Why define a metric exactly?', ['To make it longer', 'So that everyone counts the same thing', 'It is not needed'], 1, 'Otherwise two teams report two different numbers.']]
  });

  add('data-cleaning', 'Cleaning messy data', 15, 'cleaning csv missing values duplicates format outlier validation parsing', {
    summary: 'Real data has gaps, doubles and three ways to write a date. Learn to fix it without inventing facts.',
    intro: `<p>Cleaning often takes more time than the analysis, and it decides whether the result can be trusted. Common problems:</p>
<ul><li><b>Missing</b> values: empty cells, "N/A", "-".</li><li><b>Duplicates</b>: the same order twice.</li><li><b>Mixed formats</b>: "Kochi", "kochi " and "KOCHI".</li><li><b>Impossible</b> values: an age of 230.</li></ul>
<p>For a missing value you can drop the row, keep it as "unknown", or fill it in, for example with the median. Each choice changes the result, so write it down.</p>
<p>Two rules: <b>never change the original file</b>, and <b>do the cleaning in code</b>. Then anyone can repeat it and check it.</p>`,
    ex: ['Cooking with market vegetables', '<p>You wash them, cut off the bad parts and throw away the rotten ones. You do not paint a rotten tomato red. In the same way, you may repair data, but you may not make it up.</p>'],
    points: ['Count the rows before and after each step, so that nothing disappears silently.', 'Keep the bad rows in a separate list with the reason. They show where the source has a problem.', 'An empty value is not zero.', 'A date such as 03/04/2026 can mean two days. Use 2026-04-03 (ISO format).', 'For bigger files, use <a href="#lesson-ai-libraries">pandas</a>. The thinking is the same.'],
    label: 'Clean a file and explain every loss', src: String.raw`
import csv, io
from datetime import datetime
from statistics import median

raw = """order,day,city,amount
1,2026-03-01, Kochi ,250
2,02.03.2026,KOCHI,300
2,02.03.2026,KOCHI,300
3,2026-03-04,delhi,
4,2026-03-05,Dehli,99999
5,not known,Pune,120
6,2026-03-07,Pune,"1,150"
"""
FIX_CITY = {"dehli": "Delhi"}

def read_day(text):
    for form in ("%Y-%m-%d", "%d.%m.%Y"):
        try:
            return datetime.strptime(text.strip(), form).date().isoformat()
        except ValueError:
            pass
    raise ValueError("bad date")

good, bad, seen = [], [], set()
for row in csv.DictReader(io.StringIO(raw)):
    try:
        if row["order"] in seen:
            raise ValueError("duplicate")
        seen.add(row["order"])
        city = row["city"].strip().lower()
        amount = row["amount"].replace(",", "")
        clean = {"order": int(row["order"]), "day": read_day(row["day"]),
                 "city": FIX_CITY.get(city, city.title()), "amount": int(amount) if amount else None}
        if clean["amount"] and clean["amount"] > 50_000:
            raise ValueError("amount looks impossible")
        good.append(clean)
    except ValueError as error:
        bad.append((row["order"], str(error)))

for row in good:
    print(row)
print("Set aside:", bad)
known = [r["amount"] for r in good if r["amount"] is not None]
print(f"{len(good)} good + {len(bad)} set aside = {len(good) + len(bad)} rows")
print("Middle amount:", median(known), "from", len(known), "known values")`, out: "{'order': 1, 'day': '2026-03-01', 'city': 'Kochi', 'amount': 250}\n{'order': 2, 'day': '2026-03-02', 'city': 'Kochi', 'amount': 300}\n{'order': 3, 'day': '2026-03-04', 'city': 'Delhi', 'amount': None}\n{'order': 6, 'day': '2026-03-07', 'city': 'Pune', 'amount': 1150}\nSet aside: [('2', 'duplicate'), ('4', 'amount looks impossible'), ('5', 'bad date')]\n4 good + 3 set aside = 7 rows\nMiddle amount: 300 from 3 known values",
    task: 'Order 3 has no amount. Calculate the average once by ignoring it and once by counting it as 0. How far apart are the results? Which one is honest?',
    quiz: [['A cell for "income" is empty. What does it mean?', ['The income is 0', 'We do not know', 'The person is poor'], 1, 'Missing and zero are different. Treating them the same changes the result.'],
      ['Why clean with code and not by hand?', ['It can be repeated and checked', 'It looks more difficult', 'Excel is forbidden'], 0, 'When new data arrives tomorrow, you run it again.'],
      ['What do you do with rows that you cannot repair?', ['Delete them silently', 'Set them aside with the reason, and report how many', 'Invent a value'], 1, 'The reader must know what is missing.']]
  });

  add('data-statistics', 'Statistics you will really use', 16, 'mean median standard deviation percentile outlier correlation causation sample simpson', {
    summary: 'Averages lie, small samples shout, and two things that move together may have nothing to do with each other.',
    intro: `<p>A few ideas answer most questions:</p>
<ul><li>The <b>mean</b> (average) is pulled by extreme values. The <b>median</b> is the middle value, and is calmer.</li>
<li>The <b>standard deviation</b> says how far values usually are from the mean.</li>
<li><b>Correlation</b>, from −1 to 1, says how strongly two things move together.</li></ul>
<p><b>Correlation is not causation.</b> Ice cream sales and swimming accidents rise together. Ice cream does not cause accidents: summer causes both.</p>
<p>Groups can fool you too. In <b>Simpson's paradox</b>, each group shows one thing, but the total shows the opposite, because the groups have different sizes.</p>`,
    ex: ['A billionaire enters a café', '<p>Ten people with normal incomes sit there. A billionaire walks in, and the average income jumps to a hundred million. Nobody got richer. The median hardly moves, so it describes the room better.</p>'],
    points: ['For money and waiting times, show the median and not only the mean.', 'Always say how many values a number is based on.', 'Look at the data in a chart before you trust one number.', 'Ask what else could explain it before you say "because".', 'Compare within groups, not only in total.'],
    label: 'Numbers that fool people', src: String.raw`
from math import sqrt
from statistics import mean, median, stdev

salaries = [30, 32, 33, 35, 36, 38, 40]
print("Mean, median:", round(mean(salaries), 1), median(salaries))
salaries.append(900)
print("With one very rich person:", round(mean(salaries), 1), median(salaries))

machine_a, machine_b = [99, 100, 101, 100], [80, 120, 95, 105]
print("Same mean:", mean(machine_a), mean(machine_b), "| spread:", round(stdev(machine_a), 1), round(stdev(machine_b), 1))

def correlation(x, y):
    mx, my = mean(x), mean(y)
    top = sum((a - mx) * (b - my) for a, b in zip(x, y))
    return top / sqrt(sum((a - mx) ** 2 for a in x) * sum((b - my) ** 2 for b in y))

warmth = [10, 14, 18, 22, 26, 30]
ice_cream = [20, 31, 44, 58, 71, 80]
accidents = [1, 2, 2, 4, 5, 6]
print("Ice cream and accidents:", round(correlation(ice_cream, accidents), 2), "- but warm weather causes both")

# Simpson's paradox: (cured, treated) for easy and hard cases
results = {"Clinic A": {"easy": (81, 87), "hard": (192, 263)},
           "Clinic B": {"easy": (234, 270), "hard": (55, 80)}}
for clinic, cases in results.items():
    parts = ", ".join(f"{kind} {cured / total:.0%}" for kind, (cured, total) in cases.items())
    cured, total = (sum(values) for values in zip(*cases.values()))
    print(f"{clinic}: {parts}, all together {cured / total:.0%}")`, out: "Mean, median: 34.9 35\nWith one very rich person: 143 35.5\nSame mean: 100 100 | spread: 0.8 16.8\nIce cream and accidents: 0.98 - but warm weather causes both\nClinic A: easy 93%, hard 73%, all together 78%\nClinic B: easy 87%, hard 69%, all together 83%",
    task: 'Clinic A is better for easy cases and for hard cases, but looks worse in total. Print how many hard cases each clinic treated, and explain it in one sentence.',
    quiz: [['House prices include a few palaces. Which number describes a typical house?', ['The mean', 'The median', 'The largest'], 1, 'The median is not pulled up by a few extreme values.'],
      ['Two things have a correlation of 0.9. What do you know?', ['One causes the other', 'They move together, and the reason is still open', 'Nothing at all'], 1, 'There may be a third cause, or it may be chance.'],
      ['What does a large standard deviation mean?', ['The values are spread widely', 'The mean is wrong', 'There are many values'], 0, 'It measures the usual distance from the mean.']]
  });

  add('data-charts', 'Charts that tell the truth', 14, 'visualization chart bar line scatter dashboard axis misleading tableau power bi', {
    summary: 'Pick the right chart in seconds, and spot the tricks that make small changes look huge.',
    intro: `<p>Choose the chart by the question:</p>
<ul><li>Compare things: <b>bar chart</b></li><li>Change over time: <b>line chart</b></li><li>Relation between two numbers: <b>scatter plot</b></li><li>How values are spread: <b>histogram</b></li><li>One important number: just write it <b>big</b></li></ul>
<p>Pie charts are hard to read with more than three parts. Bars are nearly always clearer.</p>
<p>Bars must start at <b>zero</b>, because the eye compares their length. A chart that starts at 95 turns 96 and 98 into a giant difference.</p>
<p>A good title says the message: not "Sales 2026", but "Sales in Kochi fell for three months in a row".</p>`,
    ex: ['A road sign', '<p>It has one message, large, in two colours, and you understand it at full speed. Nobody would read a road sign with eight fonts and a 3D shadow. A chart in a meeting has about as much time.</p>'],
    points: ['One chart, one message. Say it in the title.', 'Sort bars by size, unless there is a natural order such as months.', 'Do not depend on colour alone. Some people cannot tell red from green.', 'A dashboard shows few numbers, each with a comparison: a goal, or last month.', 'Free tools: ' + A('https://public.tableau.com/', 'Tableau Public') + ' (your work is public there), Power BI Desktop, and Matplotlib in Python.'],
    label: 'An honest and a misleading chart', src: String.raw`
def bars(title, data, start=0, width=40):
    top = max(data.values())
    print(title)
    for name, value in data.items():
        length = round((value - start) / (top - start) * width)
        print(f"  {name:<8} {'█' * length} {value}")
    print()

happy = {"2024": 96, "2025": 97, "2026": 98}
bars("Misleading: the scale starts at 95", happy, start=95)
bars("Honest: the scale starts at 0", happy)

sales = {"Pune": 120, "Kochi": 310, "Delhi": 240, "Chennai": 180}
ordered = dict(sorted(sales.items(), key=lambda item: -item[1]))
share = ordered["Kochi"] / sum(ordered.values())
bars(f"Kochi brings in {share:.0%} of all sales", ordered)

def choose(question):
    rules = [("over time", "line chart"), ("related", "scatter plot"), ("spread", "histogram"), ("compare", "bar chart")]
    return next((chart for word, chart in rules if word in question), "one big number")
for question in ["How did visits change over time?", "Are price and rating related?", "How many orders today?"]:
    print(question, "->", choose(question))`, out: "Misleading: the scale starts at 95\n  2024     █████████████ 96\n  2025     ███████████████████████████ 97\n  2026     ████████████████████████████████████████ 98\n\nHonest: the scale starts at 0\n  2024     ███████████████████████████████████████ 96\n  2025     ████████████████████████████████████████ 97\n  2026     ████████████████████████████████████████ 98\n\nKochi brings in 36% of all sales\n  Kochi    ████████████████████████████████████████ 310\n  Delhi    ███████████████████████████████ 240\n  Chennai  ███████████████████████ 180\n  Pune     ███████████████ 120\n\nHow did visits change over time? -> line chart\nAre price and rating related? -> scatter plot\nHow many orders today? -> one big number",
    task: 'Draw your screen time for the last five days as bars, sorted by size. Give it a title that says the message and not only the topic.',
    quiz: [['You want to show the temperature of each month. Which chart?', ['Pie chart', 'Line chart', 'Scatter plot'], 1, 'A line shows change over time.'],
      ['Why must bars start at zero?', ['The eye compares their length', 'It saves ink', 'It is only a fashion'], 0, 'If the bottom is cut off, the lengths no longer match the numbers.'],
      ['Which title is best?', ['"Chart 3"', '"Returns doubled after the new supplier"', '"Data"'], 1, 'The reader knows the message at once.']]
  });

  add('data-sql-analysis', 'SQL for analysts: funnels and returning customers', 16, 'sql analysis funnel cohort retention conversion case when growth', {
    summary: 'Answer the three questions that every online business asks, with SQL you can reuse.',
    intro: `<p>Analysts use SQL every day. If joins, <code>WITH</code> and window functions are new to you, take <a href="#lesson-db-joins">Joins</a> and <a href="#lesson-db-advanced-queries">Powerful queries</a> first.</p>
<ul><li><b>Funnel</b>: how many people reach each step? Visit → cart → buy. The biggest drop shows where to look.</li>
<li><b>Conversion rate</b>: the share that does what you hoped for.</li>
<li><b>Retention</b>: how many people come back? A <b>cohort</b> is a group that started in the same period, such as everyone who joined in January.</li></ul>
<p><code>CASE WHEN … THEN … END</code> is SQL's "if". Inside <code>SUM</code> or <code>COUNT</code> it counts only what you want.</p>`,
    ex: ['A bakery with a queue', '<p>100 people look in the window, 40 come in and 30 buy. The biggest loss is at the door, not at the till. So change the window, and leave the prices alone.</p>'],
    points: ['Count people, not clicks: COUNT(DISTINCT user).', 'Multiply by 100.0 and not 100, or SQL may do whole-number division and give 0.', 'Compare cohorts at the same age: January people in their second month with February people in their second month.', 'A new cohort always looks bad at first, because its time is not over yet.'],
    setup: `
CREATE TABLE events (user TEXT, step TEXT, month INTEGER, source TEXT);
INSERT INTO events VALUES
('u1','visit',1,'search'),('u1','cart',1,'search'),('u1','buy',1,'search'),('u1','buy',2,'search'),('u1','buy',3,'search'),
('u2','visit',1,'ad'),('u2','visit',1,'ad'),('u2','cart',1,'ad'),
('u3','visit',1,'search'),('u3','cart',1,'search'),('u3','buy',1,'search'),('u3','buy',3,'search'),
('u4','visit',1,'ad'),('u5','visit',1,'ad'),
('u6','visit',2,'search'),('u6','cart',2,'search'),('u6','buy',2,'search'),('u6','buy',3,'search'),
('u7','visit',2,'ad'),('u7','cart',2,'ad'),('u7','buy',2,'ad'),
('u8','visit',2,'search');`,
    label: 'Three business questions',
    src: `
-- 1. The funnel: how many people reach each step?
SELECT step, COUNT(DISTINCT user) AS people,
       ROUND(100.0 * COUNT(DISTINCT user) / (SELECT COUNT(DISTINCT user) FROM events WHERE step = 'visit')) AS percent
FROM events
GROUP BY step
ORDER BY people DESC;

-- 2. Which source brings people who buy?
SELECT source,
       COUNT(DISTINCT user) AS people,
       COUNT(DISTINCT CASE WHEN step = 'buy' THEN user END) AS buyers,
       ROUND(100.0 * COUNT(DISTINCT CASE WHEN step = 'buy' THEN user END) / COUNT(DISTINCT user)) AS percent
FROM events
GROUP BY source;

-- 3. Retention: of those who first bought in a month, how many buy again later?
WITH first_buy AS (
  SELECT user, MIN(month) AS cohort FROM events WHERE step = 'buy' GROUP BY user
)
SELECT f.cohort,
       COUNT(DISTINCT f.user) AS started,
       COUNT(DISTINCT CASE WHEN e.month = f.cohort + 1 THEN e.user END) AS after_1_month,
       COUNT(DISTINCT CASE WHEN e.month = f.cohort + 2 THEN e.user END) AS after_2_months
FROM first_buy f
JOIN events e ON e.user = f.user AND e.step = 'buy'
GROUP BY f.cohort;`,
    task: 'Find the people who put something in the cart but never bought. Then make the funnel once for each source.',
    quiz: [['Many people add to the cart, but few pay. Where do you look first?', ['The home page', 'The checkout', 'The logo'], 1, 'The biggest drop in the funnel shows where the problem is.'],
      ['Why COUNT(DISTINCT user)?', ['One person can visit many times', 'It is faster', 'It sorts the names'], 0, 'Otherwise u2 would be counted twice.'],
      ['What is a cohort?', ['A type of join', 'People who started in the same period', 'A chart'], 1, 'You follow the same group over time.']]
  });

  add('data-pipelines', 'Data pipelines: extract, transform, load', 16, 'etl elt pipeline extract transform load incremental idempotent watermark data engineer', {
    summary: 'Build a pipeline that can run every night, crash, and run again without making a mess.',
    intro: `<p>A <b>data pipeline</b> moves data from where it is made to where it is used:</p>
<ul><li><b>Extract</b>: read from an app, a file or an API.</li><li><b>Transform</b>: clean, join and calculate.</li><li><b>Load</b>: write to the target.</li></ul>
<p>That is <b>ETL</b>. With strong cloud databases, many teams use <b>ELT</b>: load the raw data first, and transform it there with SQL. The raw copy lets you repeat everything later.</p>
<p>Reading everything each night is slow. An <b>incremental</b> load takes only what is new, using a <b>watermark</b>: "the newest change that I have already seen".</p>
<p>Above all, a pipeline must be <b>idempotent</b>. If it runs twice, the result is the same. The usual tool for that is an <b>upsert</b>: update the row if it exists, insert it if not.</p>`,
    ex: ['Water for a town', '<p>River (source), treatment plant (transform), water tower (target). Nobody drinks straight from the river. If a pump stops, it starts again where it left off, and the town does not notice.</p>'],
    points: ['Keep the raw data unchanged. You will need it when a rule turns out to be wrong.', 'Upsert by a key, so that a second run does not double anything.', 'Save the watermark in the same transaction as the data.', 'Expect late and changed records, not only new ones.', 'Log how many rows came in and went out of each step.'],
    label: 'An incremental pipeline that can be repeated', src: String.raw`
import sqlite3

source = [   # the shop's system: id, city, cents, last changed
    (1, "kochi", 25000, "2026-03-01T10:00"),
    (2, "delhi", 30000, "2026-03-01T12:00"),
    (3, None, 9900, "2026-03-01T13:00"),
]
target = sqlite3.connect(":memory:")
target.executescript("""
create table orders (id integer primary key, city text, amount real, changed text);
create table state (name text primary key, value text);
insert into state values ('orders', '');
""")

def extract(since):
    return [row for row in source if row[3] > since]

def transform(rows):
    return [(i, (city or "unknown").title(), cents / 100, changed) for i, city, cents, changed in rows]

def load(rows, crash):
    with target:                                    # data and watermark together, or not at all
        target.executemany("""insert into orders values (?, ?, ?, ?)
            on conflict (id) do update set city = excluded.city, amount = excluded.amount, changed = excluded.changed""", rows)
        if crash:
            raise RuntimeError("network lost")
        if rows:
            target.execute("update state set value = ? where name = 'orders'", (max(r[3] for r in rows),))

def run(label, crash=False):
    since = target.execute("select value from state").fetchone()[0]
    rows = extract(since)
    try:
        load(transform(rows), crash)
        note = "ok"
    except RuntimeError as error:
        note = f"FAILED ({error}), nothing was saved"
    count, total = target.execute("select count(*), coalesce(sum(amount), 0) from orders").fetchone()
    print(f"{label:<14} read {len(rows)}, {note}. Target: {count} orders, {total:.0f}")

run("First night", crash=True)
run("Try again")
run("Run twice")
source.append((4, "pune", 12000, "2026-03-02T09:00"))
source[0] = (1, "kochi", 20000, "2026-03-02T11:00")          # an old order was corrected
run("Second night")
print(target.execute("select id, city, amount from orders").fetchall())`, out: "First night    read 3, FAILED (network lost), nothing was saved. Target: 0 orders, 0\nTry again      read 3, ok. Target: 3 orders, 649\nRun twice      read 0, ok. Target: 3 orders, 649\nSecond night   read 2, ok. Target: 4 orders, 719\n[(1, 'Kochi', 200.0), (2, 'Delhi', 300.0), (3, 'Unknown', 99.0), (4, 'Pune', 120.0)]",
    task: 'An order is deleted in the source. Does the target notice? Add a "deleted" mark to the source rows and handle it in the pipeline.',
    quiz: [['What does idempotent mean for a pipeline?', ['Running it twice gives the same result', 'It never fails', 'It runs only once'], 0, 'So you can simply start it again after a failure.'],
      ['What is a watermark here?', ['A picture on a document', 'The point up to which data was already read', 'A type of filter for water'], 1, 'The next run starts from there.'],
      ['Why keep the raw data?', ['Disks must be full', 'You can repeat the steps when a rule changes', 'It is prettier'], 1, 'Mistakes in the transform can then be repaired.']]
  });

  add('data-warehouse', 'Data warehouses and the star schema', 15, 'warehouse star schema fact dimension olap oltp lake lakehouse snowflake bigquery columnar', {
    summary: 'Arrange data for questions instead of for apps, so that any report is a simple join.',
    intro: `<p>An app database handles many tiny changes: save this order now. This is called <b>OLTP</b>. A report reads millions of rows: sales by month and city. This is <b>OLAP</b>. Doing both in one database slows down both.</p>
<p>A <b>data warehouse</b> (BigQuery, Snowflake, Redshift) is made for reports. It usually stores data <b>by column</b>, so a sum over one column does not read the others.</p>
<p>The classic design is the <b>star schema</b>:</p>
<ul><li>A <b>fact table</b> in the middle: things that happened, with numbers. One row per sale.</li><li><b>Dimension tables</b> around it: who, what, where, when.</li></ul>
<p>A <b>data lake</b> stores raw files of every kind at low cost. A <b>lakehouse</b> combines the two.</p>`,
    ex: ['Workshop and showroom', '<p>In the workshop, tools lie where the workers need them. In the showroom, everything is arranged so that a visitor finds it at once. The furniture is the same. The purpose is different.</p>'],
    points: ['First decide the grain: what exactly is one row in the fact table?', 'Facts have numbers that you add up. Dimensions have words that you filter and group by.', 'If a customer moves house, old sales should often keep the old city. Store a new version of the row (a "slowly changing dimension").', 'A date table with month, quarter and holidays makes many reports easy.', 'To try column storage for free, open ' + A('https://shell.duckdb.org/', 'DuckDB in your browser') + '.'],
    setup: `
CREATE TABLE dim_date (date_key INTEGER PRIMARY KEY, day TEXT, month TEXT, weekend INTEGER);
CREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, name TEXT, category TEXT);
CREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, name TEXT, city TEXT, valid_from TEXT, valid_to TEXT);
CREATE TABLE fact_sales (date_key INTEGER, product_key INTEGER, customer_key INTEGER, qty INTEGER, amount INTEGER);
INSERT INTO dim_date VALUES (1,'2026-01-10','January',1),(2,'2026-01-14','January',0),(3,'2026-02-07','February',1),(4,'2026-02-11','February',0);
INSERT INTO dim_product VALUES (1,'Tea','Food'),(2,'Rice','Food'),(3,'Lamp','Home');
INSERT INTO dim_customer VALUES (1,'Anu','Kochi','2025-01-01','2026-01-31'),(2,'Anu','Pune','2026-02-01',NULL),(3,'Ben','Delhi','2025-01-01',NULL);
INSERT INTO fact_sales VALUES (1,1,1,2,240),(1,3,3,1,900),(2,2,1,5,300),(3,1,2,1,120),(3,2,3,3,180),(4,3,2,2,1800),(4,1,3,4,480);`,
    label: 'Ask a star schema',
    src: `
-- 1. Sales by month and category. The pattern is always: fact + dimensions + GROUP BY
SELECT d.month, p.category, SUM(f.amount) AS amount
FROM fact_sales f
JOIN dim_date d    ON d.date_key = f.date_key
JOIN dim_product p ON p.product_key = f.product_key
GROUP BY d.month, p.category
ORDER BY MIN(d.date_key), p.category;

-- 2. Weekend or weekday? Only one join changes.
SELECT CASE d.weekend WHEN 1 THEN 'weekend' ELSE 'weekday' END AS kind, SUM(f.amount) AS amount
FROM fact_sales f
JOIN dim_date d ON d.date_key = f.date_key
GROUP BY kind;

-- 3. Anu moved from Kochi to Pune in February. January sales still belong to Kochi.
SELECT c.city, d.month, SUM(f.amount) AS amount
FROM fact_sales f
JOIN dim_customer c ON c.customer_key = f.customer_key
JOIN dim_date d     ON d.date_key = f.date_key
WHERE c.name = 'Anu'
GROUP BY c.city, d.month;`,
    task: 'Which product was sold most (by qty) on weekends? Then show the total amount for each customer name, no matter in which city they lived.',
    quiz: [['What is stored in a fact table?', ['Events with numbers, such as sales', 'Only names', 'Passwords'], 0, 'Dimensions describe them: who, what, where, when.'],
      ['Why not run big reports on the shop\'s own database?', ['They would slow down the customers', 'It is illegal', 'Reports need paper'], 0, 'Many small changes and huge reads disturb each other.'],
      ['Why does column storage help with sums?', ['Only the needed column is read', 'Columns are shorter', 'It uses no disk'], 0, 'The other columns stay untouched, and similar values also compress well.']]
  });

  add('data-quality', 'Data quality and orchestration', 16, 'data quality test orchestration airflow dbt dag schedule lineage freshness', {
    summary: 'Run dozens of steps in the right order, and stop bad data before it reaches the boss\'s dashboard.',
    intro: `<p>A real platform has many steps that depend on each other. An <b>orchestrator</b>, such as Apache Airflow or Dagster, starts them on time and in the right order, tries again after a failure, and shows what went wrong.</p>
<p>The steps form a <b>DAG</b> (directed acyclic graph): arrows show what must come first, and there are no circles.</p>
<p><b>Data tests</b> check the content: Is the key unique? Are values missing? Is the data from today? Is the number of rows normal? The tool <b>dbt</b> made such tests popular for SQL steps.</p>
<p><b>Lineage</b> shows where a number comes from and which reports use it. When something breaks, you know whom to warn.</p>`,
    ex: ['A bakery at 4 am', '<p>Dough first, then the oven, then the van. If the flour is bad, you stop before baking 500 loaves. You do not wait for the customers to tell you.</p>'],
    points: ['If a test fails, stop everything that depends on it. Old correct data is better than new wrong data.', 'Useful tests: unique, not empty, allowed values, fresh, a normal number of rows.', 'Retry problems that pass, such as a lost network. Do not retry wrong data.', 'Every table needs an owner and a one-line description.', 'Read more in the free guides of ' + A('https://airflow.apache.org/docs/', 'Airflow') + ' and ' + A('https://docs.getdbt.com/', 'dbt') + '.'],
    label: 'A small orchestrator with tests', src: String.raw`
from graphlib import TopologicalSorter

def good_orders():
    return [{"id": n, "city": c, "amount": a} for n, c, a in [(1, "Kochi", 250), (2, "Delhi", 300), (3, "Pune", 120)]]
def bad_orders():
    return [{"id": 1, "city": "Kochi", "amount": 250}, {"id": 1, "city": "", "amount": -5}]

TESTS = {
    "id is unique": lambda rows: len({r["id"] for r in rows}) == len(rows),
    "city is filled": lambda rows: all(r["city"] for r in rows),
    "amount is positive": lambda rows: all(r["amount"] > 0 for r in rows),
    "at least 3 rows": lambda rows: len(rows) >= 3,
}
NEEDS = {"customers": [], "orders": [], "test orders": ["orders"], "sales report": ["test orders", "customers"],
         "email the boss": ["sales report"], "birthday list": ["customers"]}

def run(read_orders, network_fails=1):
    state, failures = {}, {"customers": network_fails}
    for step in TopologicalSorter(NEEDS).static_order():
        if any(state[n] != "ok" for n in NEEDS[step]):
            state[step] = "skipped"
        elif step == "test orders":
            broken = [name for name, test in TESTS.items() if not test(read_orders())]
            state[step] = "ok" if not broken else "FAILED: " + ", ".join(broken)
        else:
            tries = 1
            while failures.get(step, 0) > 0:             # a short network problem: try again
                failures[step] -= 1
                tries += 1
            state[step] = "ok"
            if tries > 1:
                print(f"   ({step} needed {tries} tries)")
    for step in NEEDS:
        print(f"   {step:<15} {state[step]}")

print("Monday")
run(good_orders)
print("Tuesday")
run(bad_orders, network_fails=0)`, out: "Monday\n   (customers needed 2 tries)\n   customers       ok\n   orders          ok\n   test orders     ok\n   sales report    ok\n   email the boss  ok\n   birthday list   ok\nTuesday\n   customers       ok\n   orders          ok\n   test orders     FAILED: id is unique, city is filled, amount is positive, at least 3 rows\n   sales report    skipped\n   email the boss  skipped\n   birthday list   ok",
    task: 'Why did the birthday list still run on Tuesday? Add a test for allowed cities, and add a step "sales map" that also needs "test orders".',
    quiz: [['A test finds wrong data. What should happen?', ['Send the report anyway', 'Stop the steps that depend on it and warn someone', 'Delete all the data'], 1, 'Yesterday\'s correct report is better than a wrong one.'],
      ['What does a DAG show?', ['Which steps must come before others', 'The price of servers', 'A password'], 0, 'The orchestrator reads the right order from it.'],
      ['Which failure is worth an automatic retry?', ['A lost network connection', 'Negative prices', 'A missing column'], 0, 'It may work a minute later. Wrong data stays wrong.']]
  });

  add('data-big-data', 'Big data: many computers, one answer', 16, 'big data spark hadoop mapreduce partition shuffle parquet columnar distributed', {
    summary: 'Split the work, do it side by side, and join the results. The idea behind Hadoop and Spark.',
    intro: `<p>When data does not fit on one computer, split it into <b>partitions</b> and send the <b>work to the data</b>:</p>
<ol><li><b>Map</b>: each computer handles its own part.</li><li><b>Shuffle</b>: rows with the same key travel to the same computer.</li><li><b>Reduce</b>: each computer combines the rows for its keys.</li></ol>
<p><b>Hadoop</b> made this famous. <b>Apache Spark</b> does it mostly in memory and is far more pleasant to use.</p>
<p>The shuffle is the expensive part, because data crosses the network. So first throw away what you do not need, and combine early on each computer.</p>
<p>The file format matters as well. <b>Parquet</b> stores data by column, compressed, with the smallest and largest value of each block. A reader can then skip whole blocks.</p>`,
    ex: ['Counting votes in a country', '<p>Nobody drives all ballot papers to one hall. Each town counts its own and sends one small list. The capital only adds the lists. Work goes to the data, and only small results travel.</p>'],
    points: ['Do you really have big data? One good computer with DuckDB or Polars handles a lot today.', 'Filter early, choose few columns, combine before the shuffle.', 'If one key has most of the rows (skew), one computer works while the others wait.', 'Partition files by what you often filter on, such as the day.', 'Learn the real tool with the ' + A('https://spark.apache.org/docs/latest/', 'Spark documentation') + '.'],
    label: 'Map, shuffle, reduce', src: String.raw`
from collections import Counter, defaultdict

partitions = [                       # three computers, each with its own lines
    ["tea cup tea", "lamp tea"],
    ["cup cup rice", "tea rice"],
    ["tea tea tea", "lamp"],
]

def word_count(combine_first):
    sent = 0
    inbox = defaultdict(list)                          # reducer number -> received pairs
    for lines in partitions:
        words = [w for line in lines for w in line.split()]
        pairs = Counter(words).items() if combine_first else [(w, 1) for w in words]     # map
        for word, count in pairs:
            inbox[sum(word.encode()) % 2].append((word, count))                           # shuffle
            sent += 1
    result = Counter()
    for pairs in inbox.values():
        for word, count in pairs:                                                         # reduce
            result[word] += count
    return sorted(result.items()), sent

print(word_count(False))
print(word_count(True), "<- same answer, less travel")

# Skipping blocks: each block of a Parquet file knows its smallest and largest value
blocks = [list(range(start, start + 1000)) for start in range(0, 10_000, 1000)]
index = [(block[0], block[-1]) for block in blocks]
def find(low, high):
    read = [b for b, (small, large) in zip(blocks, index) if large >= low and small <= high]
    rows = [x for b in read for x in b if low <= x <= high]
    return f"{len(rows)} rows found, {len(read)} of {len(blocks)} blocks read"
print(find(4200, 4300))

# Skew: one city has most of the data
work = {"Kochi": 9000, "Delhi": 500, "Pune": 500}
print("Each computer takes one city:", max(work.values()), "rows for the slowest")
print("Split evenly on 3 computers: ", round(sum(work.values()) / 3), "rows for the slowest")`, out: "([('cup', 3), ('lamp', 2), ('rice', 2), ('tea', 7)], 14)\n([('cup', 3), ('lamp', 2), ('rice', 2), ('tea', 7)], 8) <- same answer, less travel\n101 rows found, 1 of 10 blocks read\nEach computer takes one city: 9000 rows for the slowest\nSplit evenly on 3 computers:  3333 rows for the slowest",
    task: 'Calculate the average price per word instead of the count. Careful: an average of averages is wrong. What must each computer send so that the result is right?',
    quiz: [['Which phase is usually the most expensive?', ['Map', 'Shuffle', 'Printing'], 1, 'Data has to travel between computers.'],
      ['Your file has 2 GB. Do you need a Spark cluster?', ['Yes, always', 'Probably not, one computer can do it', 'Only on Mondays'], 1, 'Simple tools are faster and cheaper at this size.'],
      ['How can Parquet skip data?', ['It guesses', 'Each block stores its smallest and largest value', 'It deletes old rows'], 1, 'Blocks that cannot contain a match are not read.']]
  });

  add('data-streaming', 'Streaming: data that never stops', 16, 'streaming kafka event time window late data watermark real time flink topic offset', {
    summary: 'Count what is happening right now, even when some events arrive late and out of order.',
    intro: `<p><b>Batch</b> works on a finished pile of data, for example every night. <b>Streaming</b> handles each event as it arrives. Use it when minutes matter: fraud, sensors, live maps.</p>
<p><b>Apache Kafka</b> is the usual heart of such a system. Events are added to the end of a <b>topic</b>. Each reader remembers its own place, the <b>offset</b>, so several systems can read the same events, and even read them again.</p>
<p>A stream has no end, so you calculate over <b>windows</b>, such as "each 5 minutes".</p>
<p>Two clocks matter: <b>event time</b> (when it happened) and <b>processing time</b> (when it arrived). A phone in a tunnel sends its events later. A <b>watermark</b> says how long you wait for late events before you close a window.</p>`,
    ex: ['Postcards from a holiday', '<p>A card written on Monday may arrive after the one from Wednesday. To tell the story correctly, you sort by the date on the card and not by the day it came. And at some point you stop waiting and make the photo album.</p>'],
    points: ['Ask first: is every hour good enough? Batch is simpler and cheaper.', 'Group by the time of the event, not of the arrival.', 'Waiting longer gives more complete results, but later. It is a trade-off.', 'Most systems deliver at least once, so events can come twice. Use an ID to ignore repeats.', 'Kafka spreads a topic over partitions. The order is kept only inside one partition.'],
    label: 'Windows, late events and doubles', src: String.raw`
WINDOW, WAIT = 10, 5                      # windows of 10 seconds, wait 5 seconds for late events

events = [   # in order of arrival: (event id, time it happened, amount)
    ("a", 1, 10), ("b", 4, 20), ("c", 11, 5), ("d", 8, 30),       # d is late, but in time
    ("b", 4, 20),                                                 # sent twice
    ("e", 14, 15), ("f", 17, 5), ("g", 9, 100),                   # g is too late
    ("h", 26, 40), ("i", 38, 1),
]

windows, closed, seen, newest = {}, set(), set(), 0
for event, happened, amount in events:
    if event in seen:
        print(f"{event}: repeat, ignored")
        continue
    seen.add(event)
    start = happened // WINDOW * WINDOW
    if start in closed:
        print(f"{event}: too late for window {start}-{start + WINDOW}, set aside")
        continue
    windows[start] = windows.get(start, 0) + amount
    newest = max(newest, happened)
    watermark = newest - WAIT                          # we expect nothing older than this
    for s in sorted(windows):
        if s + WINDOW <= watermark and s not in closed:
            closed.add(s)
            print(f"{event}: window {s}-{s + WINDOW} is final, total {windows[s]}")

print("Still open:", {f"{s}-{s + WINDOW}": t for s, t in windows.items() if s not in closed})

# A topic with two readers, each with its own place
topic, offsets = [e[0] for e in events], {"fraud check": 0, "daily report": 0}
def read(reader, count):
    start = offsets[reader]
    offsets[reader] += count
    return topic[start:start + count]
print("fraud check: ", read("fraud check", 4))
print("daily report:", read("daily report", 2))
print("fraud check: ", read("fraud check", 2))`, out: "b: repeat, ignored\nf: window 0-10 is final, total 60\ng: too late for window 0-10, set aside\nh: window 10-20 is final, total 25\ni: window 20-30 is final, total 40\nStill open: {'30-40': 1}\nfraud check:  ['a', 'b', 'c', 'd']\ndaily report: ['a', 'b']\nfraud check:  ['b', 'e']",
    task: 'Set WAIT to 10. Is event g counted now? When does the first window become final, and what is the price of waiting?',
    quiz: [['When is batch the better choice?', ['When a report once a day is enough', 'For stopping fraud within a second', 'Never'], 0, 'It is simpler to build, test and repair.'],
      ['An event happened at 10:01 and arrived at 10:07. Which window is right?', ['The one with 10:01', 'The one with 10:07', 'Both'], 0, 'Results should follow the event time.'],
      ['Why can two systems read the same Kafka topic?', ['Each keeps its own offset', 'The topic is copied by hand', 'They cannot'], 0, 'Reading does not remove the events.']]
  });

  add('data-experiments', 'A/B tests: does it really work?', 17, 'ab test experiment hypothesis p-value significance sample size random permutation', {
    summary: 'Test an idea fairly, and find out whether the winner is really better or only lucky.',
    intro: `<p>You think that a green button sells more. Do not argue. <b>Test</b> it: show half of the visitors the old page (A) and the other half the new one (B), chosen <b>at random</b>.</p>
<p>B wins, 6% against 5%. Is that real, or chance? Imagine that the button makes no difference. How often would luck alone give a gap this large? That share is the <b>p-value</b>. If it is small (often below 0.05), chance is a poor explanation, and we call the result <b>significant</b>.</p>
<p>Plan first: one main metric, the smallest change you care about, and how many visitors you need. Small effects need <b>many</b> visitors.</p>
<p>The most common mistake is <b>peeking</b>: looking every day and stopping as soon as it looks good. That turns luck into "proof".</p>`,
    ex: ['Is the coin fair?', '<p>Six heads out of ten proves nothing. It happens all the time with a fair coin. Six hundred out of a thousand is a different story. The share is the same, but now luck is almost impossible.</p>'],
    points: ['Random groups are what make the comparison fair.', 'Decide the metric and the length before you start, and do not stop early.', 'Significant does not mean important. A gain of 0.01% can be real and useless.', 'If you test 20 ideas that do nothing, about one will look like a winner at the 0.05 level.', 'Do not test things that could hurt people, and be open about experiments.'],
    label: 'Is B better, or just lucky?', src: String.raw`
import random
from math import erf, sqrt

def p_value(buyers_a, n_a, buyers_b, n_b):
    """How often would luck alone give a difference this large?"""
    a, b = buyers_a / n_a, buyers_b / n_b
    pool = (buyers_a + buyers_b) / (n_a + n_b)
    z = abs(a - b) / sqrt(pool * (1 - pool) * (1 / n_a + 1 / n_b))
    return 1 - erf(z / sqrt(2))

for n in (200, 2_000, 20_000):
    p = p_value(round(n * 0.05), n, round(n * 0.06), n)
    print(f"{n:>6} visitors each, 5% against 6%: p = {p:.3f}" if p >= 0.001 else f"{n:>6} visitors each, 5% against 6%: p < 0.001", "-> convincing" if p < 0.05 else "-> could be luck")

def visitors_needed(base, better):
    spread = base * (1 - base) + better * (1 - better)
    return round((1.96 + 0.84) ** 2 * spread / (better - base) ** 2)      # 5% false alarms, 80% power
print("Needed to see 5% -> 6%:", visitors_needed(0.05, 0.06), "in each group")
print("Needed to see 5% -> 10%:", visitors_needed(0.05, 0.10), "in each group")

# Peeking: A and B are the same, so every "winner" is a mistake
random.seed(7)
def experiment(peek):
    a = b = 0
    for day in range(1, 21):
        a += sum(random.random() < 0.10 for _ in range(50))
        b += sum(random.random() < 0.10 for _ in range(50))
        if (peek or day == 20) and a + b and p_value(a, day * 50, b, day * 50) < 0.05:
            return True
    return False
for peek in (False, True):
    wrong = sum(experiment(peek) for _ in range(300)) / 300
    print("Look every day: " if peek else "Look at the end:", f"{wrong:.0%} false winners")`, out: "   200 visitors each, 5% against 6%: p = 0.661 -> could be luck\n  2000 visitors each, 5% against 6%: p = 0.165 -> could be luck\n 20000 visitors each, 5% against 6%: p < 0.001 -> convincing\nNeeded to see 5% -> 6%: 8146 in each group\nNeeded to see 5% -> 10%: 431 in each group\nLook at the end: 7% false winners\nLook every day:  26% false winners",
    task: 'Your site has 1,000 visitors a day. How many days do you need to see a change from 5% to 6%? What would you test instead if that is too long?',
    quiz: [['Why are visitors put into groups at random?', ['So that the groups differ only in the thing you test', 'It is more fun', 'To save time'], 0, 'Otherwise the groups could differ in age, country or time of day.'],
      ['p = 0.40. What does it mean?', ['B is 40% better', 'Luck could easily explain the difference', 'The test is broken'], 1, 'A gap this large would appear in 40% of tests with no real effect.'],
      ['You stop on day 3 because B looks great. What is the problem?', ['Peeking makes false winners much more likely', 'Nothing', 'Day 3 is a holiday'], 0, 'Early results jump around a lot.']]
  });

  add('data-project-report', 'Master project: from raw files to a decision', 25, 'project capstone pipeline report quality star schema insight recommendation portfolio', {
    summary: 'Build a small data platform: read messy files, test them, model them, and advise the owner of a café.',
    intro: `<p>Mr Thomas owns a small café and asks: "Should I open on Sunday evenings?" You have two messy exports. Your job is a <b>recommendation</b> that he can trust.</p>
<ol><li><b>Extract</b> and keep the raw rows.</li><li><b>Clean</b>, and count what was set aside.</li><li><b>Test</b> the data. Stop if it is not good enough.</li><li><b>Model</b> it as facts and dimensions.</li><li><b>Analyse</b>, and say what you do not know.</li><li><b>Tell</b> it in three sentences.</li></ol>
<p>A project like this, with your own question and public data, is the best thing you can show in a job interview.</p>`,
    ex: ['A detective\'s report', '<p>The detective does not hand over a box of photos. The report says what happened, how sure we are, which evidence supports it, and what to do next. The box is there for anyone who wants to check.</p>'],
    points: ['Begin the report with the answer, and put the method at the end.', 'Always mention the limits: how much data, from when, and what is missing.', 'Every number in the report must come from code that can run again.', 'Give a recommendation and the next step, not only a chart.', 'Free courses and datasets to continue: ' + A('https://www.kaggle.com/learn', 'Kaggle Learn') + '.'],
    label: 'A complete small data platform', src: String.raw`
import csv, io, sqlite3
from datetime import date

SALES = """id,when,item,qty
1,2026-03-01 18:30,coffee,2
2,2026-03-01 19:10,Cake,1
3,2026-03-02 09:00,coffee,1
4,2026-03-07 18:20,coffee ,3
5,2026-03-08 18:45,cake,4
5,2026-03-08 18:45,cake,4
6,2026-03-08 19:05,coffee,5
7,2026-03-15 18:10,coffee,4
8,2026-03-15 19:30,cake,x
9,2026-03-11 18:30,tea,2
10,2026-03-15 18:50,cake,3
"""
PRICES = {"coffee": 80, "cake": 120, "tea": 40}
EVENING_COST = 500                                  # staff and power for one evening

# 1 and 2. Extract and clean
rows, aside, seen = [], [], set()
for r in csv.DictReader(io.StringIO(SALES)):
    item = r["item"].strip().lower()
    problem = "duplicate" if r["id"] in seen else "bad quantity" if not r["qty"].isdigit() else "unknown item" if item not in PRICES else None
    seen.add(r["id"])
    if problem:
        aside.append((int(r["id"]), problem))
    else:
        rows.append((int(r["id"]), r["when"][:10], int(r["when"][11:13]), item, int(r["qty"])))

# 3. Test
checks = {"ids are unique": len({r[0] for r in rows}) == len(rows),
          "less than 20% set aside": len(aside) / (len(rows) + len(aside)) < 0.20,
          "all from March": all(r[1].startswith("2026-03") for r in rows)}
print("Checks:", "all passed" if all(checks.values()) else checks, "| set aside:", aside)

# 4. Model
db = sqlite3.connect(":memory:")
db.execute("create table dim_day (day text primary key, name text)")
db.execute("create table fact_sales (id integer primary key, day text references dim_day, hour integer, item text, amount integer)")
NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
db.executemany("insert or ignore into dim_day values (?, ?)", ((d, NAMES[date.fromisoformat(d).weekday()]) for _, d, *_ in rows))
db.executemany("insert into fact_sales values (?, ?, ?, ?, ?)", ((i, d, h, item, q * PRICES[item]) for i, d, h, item, q in rows))

# 5. Analyse
evenings = db.execute("""
  select d.name, count(distinct f.day), sum(f.amount) / count(distinct f.day)
  from fact_sales f join dim_day d on d.day = f.day
  where f.hour >= 18 group by d.name order by 3 desc""").fetchall()
print("Evening income for each open day:")
for name, days, income in evenings:
    print(f"  {name}  {'█' * (income // 40)} {income} (from {days} day{'s' if days > 1 else ''})")

# 6. Tell
sundays, income = next((days, income) for name, days, income in evenings if name == "Sun")
print("\nREPORT FOR MR THOMAS")
print("Yes, open on Sunday evenings for a trial of two months." if income > EVENING_COST else "No, do not open on Sunday evenings yet.")
print(f"A Sunday evening brought in {income} on average and costs about {EVENING_COST}.")
print(f"Careful: this is based on only {sundays} Sundays, and the cost of the ingredients is not included.")`, out: "Checks: all passed | set aside: [(5, 'duplicate'), (8, 'bad quantity')]\nEvening income for each open day:\n  Sun  ███████████████ 613 (from 3 days)\n  Sat  ██████ 240 (from 1 day)\n  Wed  ██ 80 (from 1 day)\n\nREPORT FOR MR THOMAS\nYes, open on Sunday evenings for a trial of two months.\nA Sunday evening brought in 613 on average and costs about 500.\nCareful: this is based on only 3 Sundays, and the cost of the ingredients is not included.",
    task: 'Challenge 1: ingredients cost 35% of the income. Does the advice change? Challenge 2: add a sentence about the best item on Sunday evenings. Challenge 3: do the same with a public dataset and a question of your own. Master check: explain your result in one minute to someone who knows nothing about data.',
    quiz: [['How should the report begin?', ['With the method', 'With the answer', 'With all the tables'], 1, 'Busy readers want the decision first. The details can follow.'],
      ['Only three Sundays were measured. What do you do?', ['Hide it', 'Say it clearly and suggest a trial', 'Invent more days'], 1, 'Honest limits make your advice more trustworthy.'],
      ['Why keep the list of rows that were set aside?', ['So that others can check your choices', 'To make the report longer', 'It has no use'], 0, 'It also shows Mr Thomas where his till makes mistakes.']]
  });
})();
