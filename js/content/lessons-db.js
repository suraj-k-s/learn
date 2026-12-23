// Databases: 11 lessons, beginner to master. SQL and Python examples both run in the browser (SQLite).
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  // o.setup makes it an SQL lesson; otherwise the code is Python.
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), sql = !!o.setup, code = sql ? { lang: 'sql', label: o.label, src: src } : { lang: 'python', label: o.label, src: src, out: o.out };
    TP.lessons.push({
      id: id, topic: 'db', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: [code],
      tryit: sql ? { lang: 'sql', setup: D(o.setup), task: o.task, starter: src } : { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  var LIBRARY = `
PRAGMA foreign_keys = ON;
CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT);
CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, author TEXT NOT NULL);
CREATE TABLE loans (id INTEGER PRIMARY KEY, member_id INTEGER NOT NULL REFERENCES members(id), book_id INTEGER NOT NULL REFERENCES books(id), day TEXT NOT NULL, returned TEXT);
INSERT INTO members VALUES (1,'Anu','Kochi'),(2,'Ben','Chennai'),(3,'Chitra','Kochi'),(4,'Dev','Delhi');
INSERT INTO books VALUES (1,'Blue River','R. Nair'),(2,'Night Train','S. Khan'),(3,'Small Gardens','R. Nair'),(4,'Old Maps','T. Roy');
INSERT INTO loans VALUES (1,1,1,'2026-03-01','2026-03-10'),(2,1,2,'2026-03-05',NULL),(3,2,1,'2026-03-12',NULL),(4,3,3,'2026-03-15','2026-03-20'),(5,1,3,'2026-03-22',NULL);`;

  add('db-tables-keys', 'Tables, keys and relationships', 14, 'primary key foreign key relationship one to many create table constraint schema', {
    summary: 'Create your own tables and connect them, so that the database itself refuses wrong data.',
    intro: `<p>In <a href="#lesson-sql-select">the first SQL lesson</a> you asked questions. Now you design the tables.</p>
<ul><li>A <b>primary key</b> is a column that identifies each row, usually a number called <code>id</code>. No two rows share it.</li>
<li>A <b>foreign key</b> holds the primary key of a row in another table. <code>loans.member_id</code> says which member borrowed the book.</li>
<li>A <b>constraint</b> is a rule that the database enforces: <code>NOT NULL</code> (must be filled), <code>UNIQUE</code> (no doubles), <code>CHECK</code> (must be true).</li></ul>
<p>Relationships come in three kinds: <b>one-to-many</b> (one member, many loans), <b>many-to-many</b> (books and authors, which needs a table in the middle) and <b>one-to-one</b> (a person and their passport).</p>
<p>The full list of tables, columns and rules is the <b>schema</b>.</p>`,
    ex: ['A library card', '<p>Your card number is a primary key: only you have it. On each loan slip, the library writes your card number, not your whole address. That is a foreign key. If you move house, they change one card and not a hundred slips.</p>'],
    points: ['Give every table a primary key.', 'A foreign key stops you from pointing at something that does not exist.', 'Put rules in the database as well as in the app. Apps change and have bugs, but the data stays for years.', 'Use the right type: INTEGER for counts, TEXT for words. Store money as whole cents or in a DECIMAL type, never as a float.'],
    setup: LIBRARY, label: 'Create a table with rules',
    src: `
CREATE TABLE reviews (
  id        INTEGER PRIMARY KEY,
  book_id   INTEGER NOT NULL REFERENCES books(id),
  member_id INTEGER NOT NULL REFERENCES members(id),
  stars     INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
  UNIQUE (book_id, member_id)          -- one review per person and book
);

INSERT INTO reviews (book_id, member_id, stars) VALUES (1, 1, 5), (1, 2, 4), (3, 1, 3);

SELECT * FROM reviews;`,
    task: 'Try to break the rules, one line at a time: give 9 stars, use book_id 99, and review book 1 as member 1 again. Read each error message. Members, books and loans are ready for you.',
    quiz: [['What does a foreign key do?', ['Translates text', 'Points to a row in another table', 'Encrypts a column'], 1, 'And the database refuses a value that does not exist there.'],
      ['Many books can have many authors. What do you need?', ['A third table that joins them', 'One very wide table', 'Two databases'], 0, 'Each row of the middle table connects one book to one author.'],
      ['Why not store money as a float?', ['It is too slow', 'Floats cannot hold values such as 0.10 exactly', 'Banks forbid SQL'], 1, 'Small rounding errors add up. Whole cents are exact.']]
  });

  add('db-joins', 'Joins: bring tables together', 15, 'join inner left outer null aggregate relationship', {
    summary: 'Data lives in separate tables. Joins put it back together when you ask a question.',
    intro: `<p>A <b>join</b> matches rows of two tables. You say how they belong together with <code>ON</code>:</p>
<p><code>FROM loans JOIN members ON members.id = loans.member_id</code></p>
<ul><li><b>JOIN</b> (inner join): only rows that have a match on both sides.</li><li><b>LEFT JOIN</b>: all rows from the left table. If there is no match, the right side is <code>NULL</code> (empty).</li></ul>
<p>Use a left join for questions such as "which members have <b>never</b> borrowed anything?"</p>
<p><code>NULL</code> means "unknown" or "nothing here". It is not zero, and it is not equal to anything, not even to another NULL. Test it with <code>IS NULL</code>.</p>`,
    ex: ['Guest list and gifts', '<p>You have a list of guests and a pile of gifts with name tags. An inner join gives "each gift with its guest". A left join from the guests gives everyone, including the ones who brought nothing, so you can see the empty places.</p>'],
    points: ['Give tables short names: FROM loans l JOIN books b ON b.id = l.book_id.', 'Forgetting ON gives every combination of rows. That is a common mistake.', 'To count matches after a LEFT JOIN, use COUNT(l.id) and not COUNT(*), because an empty row also counts as one.', 'Practise free at ' + A('https://sqlbolt.com/', 'SQLBolt') + ' and ' + A('https://pgexercises.com/', 'PostgreSQL Exercises') + '.'],
    setup: LIBRARY, label: 'Three useful joins',
    src: `
-- 1. Who borrowed what?
SELECT m.name, b.title, l.day
FROM loans l
JOIN members m ON m.id = l.member_id
JOIN books b   ON b.id = l.book_id
ORDER BY l.day;

-- 2. How many loans has each member? Dev has none, but is still listed.
SELECT m.name, COUNT(l.id) AS loans
FROM members m
LEFT JOIN loans l ON l.member_id = m.id
GROUP BY m.id
ORDER BY loans DESC, m.name;

-- 3. Which books were never borrowed?
SELECT b.title
FROM books b
LEFT JOIN loans l ON l.book_id = b.id
WHERE l.id IS NULL;`,
    task: 'List the books that are out right now (returned IS NULL) with the name of the member who has them. Then change LEFT JOIN to JOIN in query 2. Who disappears?',
    quiz: [['Which join keeps members who have no loans?', ['JOIN', 'LEFT JOIN from members', 'No join can do this'], 1, 'The left table keeps all of its rows.'],
      ['How do you find empty values?', ['= NULL', 'IS NULL', "= ''"], 1, 'NULL is unknown, so = NULL is never true.'],
      ['A join of 10 members and 5 books gives 50 rows. What was probably forgotten?', ['ON', 'SELECT', 'The semicolon'], 0, 'Without a condition, every row is matched with every other row.']]
  });

  add('db-normal-forms', 'Good table design: say everything once', 14, 'normalization normal forms 1nf 2nf 3nf redundancy anomaly design erd', {
    summary: 'Turn one messy spreadsheet into clean tables, so that a fact is stored in exactly one place.',
    intro: `<p>If Anu's phone number is stored in 40 orders and she changes it, 40 rows must change. Miss one, and the data contradicts itself. <b>Normalization</b> is the art of storing each fact <b>once</b>.</p>
<p>Three simple checks, known as the first three <b>normal forms</b>:</p>
<ol><li>One value in each cell. Not "tea, milk, sugar".</li><li>Each column depends on the <b>whole</b> key, and not on a part of it.</li><li>Each column depends <b>only</b> on the key, and not on another column. The city belongs to the customer, not to the order.</li></ol>
<p>A short way to remember it: every column tells something about the key, the whole key, and nothing but the key.</p>
<p>Copying data on purpose, to make reading faster, is called <b>denormalization</b>. Do it only when you have measured a real need.</p>`,
    ex: ['Contacts in your phone', '<p>You save a friend\'s number once, under their name. Messages, calls and calendar entries all use that one contact. If every message had its own copy of the number, a new number would be a nightmare.</p>'],
    points: ['Repeated text in many rows is a sign that a table is missing.', 'Split first, and join when you read.', 'An order should store the price at the time of buying. That looks like a copy, but it is a different fact.', 'Draw the tables and lines on paper (an ER diagram) before you write SQL.'],
    setup: `
CREATE TABLE messy (order_no INTEGER, customer TEXT, phone TEXT, product TEXT, price INTEGER, qty INTEGER);
INSERT INTO messy VALUES (1,'Anu','98450','Tea',120,2),(1,'Anu','98450','Cup',80,1),(2,'Ben','95555','Tea',120,1),(3,'Anu','90000','Cup',80,4);`,
    label: 'From one messy table to four clean ones',
    src: `
-- The problem: Anu has two different phone numbers. Which one is right?
SELECT DISTINCT customer, phone FROM messy;

CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT UNIQUE, phone TEXT);
CREATE TABLE products  (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER);
CREATE TABLE orders    (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id));
CREATE TABLE order_lines (
  order_id   INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  qty        INTEGER,
  PRIMARY KEY (order_id, product_id)
);

INSERT INTO customers (name, phone) SELECT customer, MAX(phone) FROM messy GROUP BY customer;
INSERT INTO products (name, price)  SELECT DISTINCT product, price FROM messy;
INSERT INTO orders SELECT DISTINCT m.order_no, c.id FROM messy m JOIN customers c ON c.name = m.customer;
INSERT INTO order_lines SELECT m.order_no, p.id, m.qty FROM messy m JOIN products p ON p.name = m.product;

UPDATE customers SET phone = '91111' WHERE name = 'Anu';     -- one place, one change

SELECT o.id AS order_no, c.name, c.phone, SUM(p.price * l.qty) AS total
FROM orders o
JOIN customers c   ON c.id = o.customer_id
JOIN order_lines l ON l.order_id = o.id
JOIN products p    ON p.id = l.product_id
GROUP BY o.id;`,
    task: 'The shop raises the price of tea to 150. Update it and look at the totals again. Old orders change too! Which column would you add to order_lines to prevent that?',
    quiz: [['What is the main goal of normalization?', ['Fewer tables', 'Each fact is stored in one place', 'Shorter column names'], 1, 'Then data cannot contradict itself.'],
      ['A cell contains "red, blue, green". Which rule is broken?', ['One value in each cell', 'Every table needs a date', 'No rule'], 0, 'This is the first normal form. Use a separate table for the colours.'],
      ['When is a copy of the price in an order correct?', ['Never', 'When it means "the price at the time of buying"', 'Only for tea'], 1, 'It is history, and must not change when today\'s price changes.']]
  });

  add('db-advanced-queries', 'Powerful queries: CTEs and window functions', 17, 'cte with subquery window function over partition rank running total lag', {
    summary: 'Rank rows, add running totals and compare with the row before, without losing any detail.',
    intro: `<p>A <b>subquery</b> is a query inside a query. When it gets hard to read, name it with <code>WITH</code>. This is a <b>CTE</b> (common table expression): build the answer in clear steps, from top to bottom.</p>
<p><code>GROUP BY</code> melts many rows into one. A <b>window function</b> looks at a group of rows too, but <b>keeps every row</b>:</p>
<ul><li><code>SUM(amount) OVER (ORDER BY day)</code>: a running total</li><li><code>RANK() OVER (PARTITION BY city ORDER BY amount DESC)</code>: the place within each city</li><li><code>LAG(amount) OVER (ORDER BY day)</code>: the value from the row before</li></ul>
<p><code>PARTITION BY</code> makes the groups, and <code>ORDER BY</code> sets the order inside each group.</p>`,
    ex: ['A race with a scoreboard', '<p>GROUP BY says "the best time was 9.8 seconds" and sends everyone home. A window function leaves all runners on the track and hangs a number on each one: place 1, place 2, 0.3 seconds behind the runner in front.</p>'],
    points: ['A CTE makes long queries readable. One step, one name.', 'Window functions run after WHERE and GROUP BY, so filter their result in an outer query.', 'ROW_NUMBER gives each row a different number. RANK gives equal values the same place.', '"The top 2 in each group" is a classic interview question. The third query solves it.'],
    setup: `
CREATE TABLE sales (day TEXT, city TEXT, person TEXT, amount INTEGER);
INSERT INTO sales VALUES ('2026-03-01','Kochi','Anu',300),('2026-03-01','Delhi','Dev',250),('2026-03-02','Kochi','Chitra',500),('2026-03-02','Delhi','Ela',400),('2026-03-03','Kochi','Farid',450),('2026-03-03','Delhi','Gita',100),('2026-03-04','Kochi','Anu',200);`,
    label: 'Steps, running totals and ranks',
    src: `
-- 1. Each day's total, the change since the day before, and the running total
WITH daily AS (
  SELECT day, SUM(amount) AS total FROM sales GROUP BY day
)
SELECT day, total,
       total - LAG(total) OVER (ORDER BY day) AS change,
       SUM(total) OVER (ORDER BY day)         AS running
FROM daily;

-- 2. Every sale as a share of its city
SELECT city, person, amount,
       ROUND(100.0 * amount / SUM(amount) OVER (PARTITION BY city)) AS percent
FROM sales
ORDER BY city, percent DESC;

-- 3. The two best sales in each city
WITH ranked AS (
  SELECT city, person, amount,
         ROW_NUMBER() OVER (PARTITION BY city ORDER BY amount DESC) AS place
  FROM sales
)
SELECT city, place, person, amount FROM ranked WHERE place <= 2
ORDER BY city, place;`,
    task: 'Find the best sale of each day. Then show, for each person, all of their sales with their own running total.',
    quiz: [['How does a window function differ from GROUP BY?', ['It keeps every row', 'It is only for dates', 'It deletes rows'], 0, 'You get the detail and the summary side by side.'],
      ['Which function reads the value of the previous row?', ['RANK', 'LAG', 'SUM'], 1, 'LAG looks back. LEAD looks forward.'],
      ['What does WITH do?', ['Joins two databases', 'Names a step so that the next part can use it', 'Creates a table for ever'], 1, 'The name exists only during this one query.']]
  });

  add('db-indexes', 'Indexes: from slow to instant', 16, 'index query plan explain scan search b-tree composite slow query performance', {
    summary: 'See the database\'s own plan for a query, add one line, and watch the work shrink.',
    intro: `<p>Without help, a database reads the <b>whole table</b> to find a row. This is a <b>full scan</b>. An <b>index</b> is a sorted extra structure, usually a <b>B-tree</b>, that leads straight to the right rows.</p>
<p>Indexes are not free: they take space, and each INSERT, UPDATE or DELETE must update them too. So you index what you <b>search, join or sort by often</b>.</p>
<p>Do not guess. Ask the database for its <b>plan</b>: <code>EXPLAIN QUERY PLAN</code> in SQLite, <code>EXPLAIN ANALYZE</code> in PostgreSQL. In SQLite, <b>SCAN</b> means reading everything, and <b>SEARCH</b> means using an index.</p>
<p>An index over two columns (city, day) is sorted by city first. It helps for "city" and for "city and day", but not for "day" alone.</p>`,
    ex: ['A phone book', '<p>It is sorted by surname and then first name. "Nair, Anu" takes seconds. "Everyone called Anu" means reading every page. The book is an index on (surname, first name).</p>'],
    points: ['Primary keys and UNIQUE columns already have an index. Foreign keys often do not, so add one.', 'In an index over several columns, the order matters. Start with the ones you test with =.', 'A function around the column, such as UPPER(name), usually prevents the use of a normal index.', 'On small tables, a scan is fine.', 'Go deeper with the free book ' + A('https://use-the-index-luke.com/', 'Use The Index, Luke') + '.'],
    label: 'Ask for the plan, then add an index', src: String.raw`
import random, sqlite3

random.seed(1)
db = sqlite3.connect(":memory:")
db.execute("create table orders (id integer primary key, customer integer, city text, day integer, amount integer)")
db.executemany("insert into orders (customer, city, day, amount) values (?, ?, ?, ?)",
               ((random.randrange(2000), random.choice(["Kochi", "Delhi", "Pune"]), random.randrange(365), random.randrange(100, 900))
                for _ in range(50_000)))

def measure(sql, args):
    plan = " + ".join(row[3] for row in db.execute("explain query plan " + sql, args))
    steps = [0]
    def tick():
        steps[0] += 1
    db.set_progress_handler(tick, 100)           # called after every 100 small database steps
    rows = db.execute(sql, args).fetchall()
    db.set_progress_handler(None, 0)
    size = "a lot of work" if steps[0] > 1000 else "very little work"
    print(f"{len(rows):>5} rows, {size}: {plan}")

by_customer = "select * from orders where customer = ?"
print("Before"); measure(by_customer, (42,))
db.execute("create index orders_customer on orders (customer)")
print("After");  measure(by_customer, (42,))

print("Index on (city, day)")
db.execute("create index orders_city_day on orders (city, day)")
measure("select * from orders where city = ? and day = ?", ("Pune", 100))
measure("select * from orders where day = ?", (100,))
measure("select * from orders where upper(city) = ?", ("PUNE",))`, out: "Before\n   25 rows, a lot of work: SCAN orders\nAfter\n   25 rows, very little work: SEARCH orders USING INDEX orders_customer (customer=?)\nIndex on (city, day)\n   41 rows, very little work: SEARCH orders USING INDEX orders_city_day (city=? AND day=?)\n  134 rows, a lot of work: SCAN orders\n16752 rows, a lot of work: SCAN orders",
    task: 'The query for "day" alone still scans the table. Add an index that fixes it. Then find an index that also makes "select max(amount) from orders" fast.',
    quiz: [['Why not index every column?', ['It is forbidden', 'Each write gets slower and more space is used', 'Queries would give wrong results'], 1, 'Every index must be updated with every change.'],
      ['The plan says SCAN on a table with 10 million rows. What does it mean?', ['The whole table is read', 'There is a virus', 'The index is used'], 0, 'If the query runs often, look for a fitting index.'],
      ['An index on (city, day) helps with…', ['day only', 'city, or city and day', 'neither'], 1, 'It is sorted by city first, like surnames in a phone book.']]
  });

  add('db-transactions', 'Transactions: all or nothing', 15, 'transaction acid commit rollback isolation lock lost update race condition', {
    summary: 'Move money between accounts without ever losing a cent, even if the power fails halfway.',
    intro: `<p>Sending money has two steps: take from A, give to B. If the system crashes in between, the money is gone. A <b>transaction</b> joins the steps: either <b>all</b> happen (<code>COMMIT</code>) or <b>none</b> (<code>ROLLBACK</code>).</p>
<p>Good databases promise <b>ACID</b>:</p>
<ul><li><b>Atomic</b>: all or nothing.</li><li><b>Consistent</b>: the rules always hold.</li><li><b>Isolated</b>: people who work at the same time do not disturb each other.</li><li><b>Durable</b>: after commit, it survives a crash.</li></ul>
<p>A classic mistake is the <b>lost update</b>: two people read "10 left", both subtract 1, and both write 9. Two were sold, but only one was counted. The fix is to let the database do the sum: <code>SET stock = stock - 1</code>.</p>`,
    ex: ['Swapping stickers', '<p>You both hold out your sticker and let go at the same moment. If one person pulls back, the swap is off and both keep their own. Nobody ends with two, and nobody ends with none.</p>'],
    points: ['Put steps that belong together in one transaction, and keep it short.', 'Never wait for a person or a slow website while a transaction is open.', 'Let the database change values: SET stock = stock - 1 WHERE stock > 0.', 'Two transactions that wait for each other are a deadlock. The database stops one, and your app should try it again.', 'PostgreSQL and others let you choose the isolation level. Stricter is safer but slower.'],
    label: 'A safe transfer and a lost update', src: String.raw`
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("create table accounts (name text primary key, money integer check (money >= 0))")
db.executemany("insert into accounts values (?, ?)", [("anu", 100), ("ben", 50)])
db.commit()

def show(label):
    print(label, dict(db.execute("select * from accounts")))

def transfer(sender, receiver, amount, crash=False):
    try:
        with db:                                  # commit at the end, or roll back on an error
            db.execute("update accounts set money = money + ? where name = ?", (amount, receiver))
            if crash:
                raise RuntimeError("power failure!")
            db.execute("update accounts set money = money - ? where name = ?", (amount, sender))
    except (RuntimeError, sqlite3.IntegrityError) as error:
        print("  undone:", error)

show("Start:     ")
transfer("anu", "ben", 30)
show("Sent 30:   ")
transfer("anu", "ben", 30, crash=True)
show("Crash:     ")
transfer("anu", "ben", 500)
show("Too much:  ")

# Lost update: both people read first and write later
db.execute("create table stock (item text, number integer)")
db.execute("insert into stock values ('cup', 10)")
def read():
    return db.execute("select number from stock").fetchone()[0]

seen_by_a, seen_by_b = read(), read()
db.execute("update stock set number = ?", (seen_by_a - 1,))
db.execute("update stock set number = ?", (seen_by_b - 1,))
print("Two sold, wrong way:", read(), "left")

db.execute("update stock set number = 10")
for _ in range(2):
    db.execute("update stock set number = number - 1 where number > 0")
print("Two sold, right way:", read(), "left")`, out: "Start:      {'anu': 100, 'ben': 50}\nSent 30:    {'anu': 70, 'ben': 80}\n  undone: power failure!\nCrash:      {'anu': 70, 'ben': 80}\n  undone: CHECK constraint failed: money >= 0\nToo much:   {'anu': 70, 'ben': 80}\nTwo sold, wrong way: 9 left\nTwo sold, right way: 8 left",
    task: 'Write a function buy(item) that lowers the stock and adds a row to an orders table in one transaction. If the stock is 0, nothing at all may change.',
    quiz: [['A crash happens in the middle of a transaction. What is saved?', ['The first half', 'Nothing from that transaction', 'Everything'], 1, 'Atomic means all or nothing.'],
      ['Which statement is safe when two people buy at once?', ['Read 10, then write 9', 'SET stock = stock - 1 WHERE stock > 0', 'SET stock = 9'], 1, 'The database handles the two changes one after the other.'],
      ['What does durable mean?', ['Committed data survives a crash', 'Queries are fast', 'The disk never breaks'], 0, 'It is written safely before the database says "done".']]
  });

  add('db-nosql', 'NoSQL: documents, keys, graphs and vectors', 16, 'nosql mongodb redis cassandra neo4j document key value graph vector cache ttl', {
    summary: 'Tables are not the only way. Know the other families, and when a table is still the better choice.',
    intro: `<p><b>NoSQL</b> is a loose name for databases that do not use classic tables:</p>
<ul><li><b>Document</b> (MongoDB): each record is a flexible JSON document. Good when records differ and are read as a whole.</li>
<li><b>Key-value</b> (Redis): a giant dictionary, very fast. Good for caches, sessions and counters.</li>
<li><b>Wide column</b> (Cassandra): huge amounts of writing, spread over many servers.</li>
<li><b>Graph</b> (Neo4j): made for connections, such as "friends of friends".</li>
<li><b>Vector</b> (pgvector, Qdrant): finds things with a similar <b>meaning</b>. Used with AI search.</li></ul>
<p>There is always a price. Often you give up joins, strict rules, or the guarantee that everyone sees the newest value at once.</p>
<p>For most projects, start with a relational database. PostgreSQL can also store JSON and, with extensions, search vectors.</p>`,
    ex: ['Storing things at home', '<p>A filing cabinet with fixed forms is a relational database. A box for each holiday, with tickets, photos and shells inside, is a document. Hooks by the door for the keys are key-value: one place, instant. A pin board with strings between photos is a graph.</p>'],
    points: ['Choose by how you will read the data, not by fashion.', 'In a document database, store together what you read together.', 'A cache needs an expiry time (TTL) and a plan for old values.', 'Without a schema in the database, your code must check the data.', 'Try the free guides for ' + A('https://www.mongodb.com/docs/manual/', 'MongoDB') + ' and ' + A('https://redis.io/docs/latest/', 'Redis') + '.'],
    label: 'Three small NoSQL databases', src: String.raw`
import math

# 1. Documents: each one may look different
products = [
    {"_id": 1, "name": "T-shirt", "sizes": ["S", "M"], "details": {"colour": "blue"}},
    {"_id": 2, "name": "Lamp", "watt": 9, "details": {"colour": "white"}},
    {"_id": 3, "name": "Mug", "details": {"colour": "blue", "ml": 300}},
]
def find(docs, path, value):
    def get(doc):
        for part in path.split("."):
            doc = doc.get(part, {}) if isinstance(doc, dict) else {}
        return doc
    return [d["name"] for d in docs if get(d) == value or (isinstance(get(d), list) and value in get(d))]

print("Blue things:", find(products, "details.colour", "blue"))
print("Size M:", find(products, "sizes", "M"))

# 2. Key-value with an expiry time, used as a cache
class Cache:
    def __init__(self): self.data, self.clock = {}, 0
    def set(self, key, value, ttl): self.data[key] = (value, self.clock + ttl)
    def get(self, key):
        value, ends = self.data.get(key, (None, 0))
        return value if self.clock < ends else None

cache, slow_reads = Cache(), 0
def price(item):
    global slow_reads
    value = cache.get(item)
    if value is None:
        slow_reads += 1                       # ask the slow main database
        value = 120
        cache.set(item, value, ttl=60)
    return value

for second in range(0, 180, 2):
    cache.clock = second
    price("tea")
print("90 requests, but only", slow_reads, "slow reads")

# 3. Vectors: the smallest angle means the most similar meaning (made-up numbers)
meaning = {"cat": (0.9, 0.1, 0.0), "kitten": (0.8, 0.2, 0.1), "car": (0.0, 0.1, 0.9)}
def similar(a, b):
    return sum(x * y for x, y in zip(a, b)) / (math.hypot(*a) * math.hypot(*b))
ranked = sorted(meaning, key=lambda w: -similar(meaning["cat"], meaning[w]))
print("Closest to cat:", [(w, round(similar(meaning["cat"], meaning[w]), 2)) for w in ranked])`, out: "Blue things: ['T-shirt', 'Mug']\nSize M: ['T-shirt']\n90 requests, but only 3 slow reads\nClosest to cat: [('cat', 1.0), ('kitten', 0.98), ('car', 0.01)]",
    task: 'The price of tea changes at second 70. For how long could a visitor see the old price? Write a function that removes the key from the cache when the price changes.',
    quiz: [['You need to keep login sessions that expire after 30 minutes. What fits well?', ['A key-value store such as Redis', 'A graph database', 'A spreadsheet'], 0, 'Fast access by one key, with a built-in expiry time.'],
      ['"Which friends of my friends like jazz?" is easiest in…', ['a graph database', 'a cache', 'object storage'], 0, 'It follows connections directly.'],
      ['What should most new projects start with?', ['Five different databases', 'A relational database', 'No database rules'], 1, 'It is flexible, reliable and well known. Add others when you have a clear need.']]
  });

  add('db-operations', 'Looking after a database: migrations and backups', 15, 'migration backup restore least privilege sql injection role maintenance connection pool', {
    summary: 'Change tables without losing data, restore after a mistake, and give each app only the rights it needs.',
    intro: `<p>A database lives longer than any app. Three habits keep it healthy:</p>
<ul><li><b>Migrations</b>: each change of the schema is a small numbered script, kept in Git. The database remembers which ones have run, so every copy ends up the same.</li>
<li><b>Backups</b>: regular, automatic, in another place, and <b>tested</b>. Large databases also save the change log, so you can go back to an exact minute.</li>
<li><b>Least privilege</b>: the web app may read and write its own tables. It may not drop them. People get their own accounts.</li></ul>
<p>Opening a connection is slow, so apps share a small group of open ones: a <b>connection pool</b>.</p>`,
    ex: ['Renovating a hotel that is open', '<p>You do not tear the building down. You renovate floor by floor, tick off each step on a list, and keep the old keys until every guest has a new one. And there is a photo of every room, in case something must go back to how it was.</p>'],
    points: ['Never change production tables by hand. Write a migration and try it on a copy first.', 'Before a dangerous UPDATE or DELETE, run the same WHERE with SELECT COUNT(*).', 'Add a column first, fill it, use it, and remove the old one later. The app keeps running.', 'Restore a backup regularly, and measure how long it takes.', 'Always use parameters in queries. See <a href="#lesson-sec-web-attacks">Web attacks</a>.'],
    label: 'Migrations, a mistake, and a rescue', src: String.raw`
import sqlite3

MIGRATIONS = [
    ("001 create customers", "create table customers (id integer primary key, name text not null);"),
    ("002 add email", "alter table customers add column email text;"),
    ("003 unique email", "create unique index customers_email on customers (email);"),
]

def migrate(db):
    db.execute("create table if not exists migrations (name text primary key)")
    done = {row[0] for row in db.execute("select name from migrations")}
    new = [(name, sql) for name, sql in MIGRATIONS if name not in done]
    for name, sql in new:
        with db:
            db.execute(sql)
            db.execute("insert into migrations values (?)", (name,))
        print("  ran", name)
    if not new:
        print("  nothing to do")

db = sqlite3.connect(":memory:")
print("First run");  migrate(db)
print("Second run"); migrate(db)

with db:
    db.executemany("insert into customers (name, email) values (?, ?)",
                   [("Anu", "anu@example.com"), ("Ben", "ben@example.com"), ("Chitra", "c@example.com")])

backup = sqlite3.connect(":memory:")
db.backup(backup)                                      # a full copy while the database is in use
print("Backup has", backup.execute("select count(*) from customers").fetchone()[0], "customers")

with db:
    gone = db.execute("delete from customers").rowcount    # oops, the WHERE is missing!
print("Deleted by mistake:", gone)

backup.backup(db)                                      # restore
print("After the restore:", [row[0] for row in db.execute("select name from customers")])

# A careful delete checks the number of rows first
def careful_delete(where, args, expected):
    try:
        with db:
            count = db.execute("delete from customers where " + where, args).rowcount
            if count != expected:
                raise ValueError(f"{count} rows instead of {expected}, undone")
            print("Deleted", count)
    except ValueError as error:
        print("Stopped:", error)

careful_delete("name like ?", ("%",), expected=1)
careful_delete("name = ?", ("Ben",), expected=1)`, out: "First run\n  ran 001 create customers\n  ran 002 add email\n  ran 003 unique email\nSecond run\n  nothing to do\nBackup has 3 customers\nDeleted by mistake: 3\nAfter the restore: ['Anu', 'Ben', 'Chitra']\nStopped: 3 rows instead of 1, undone\nDeleted 1",
    task: 'Write migration 004 that adds a "city" column with the default value \'unknown\', and run migrate(db) again. Only the new one should run.',
    quiz: [['What is a migration?', ['Moving to another country', 'A numbered script that changes the schema', 'A type of index'], 1, 'Every copy of the database runs the same scripts in the same order.'],
      ['When do you know that a backup works?', ['When the file exists', 'After you have restored it', 'After a year'], 1, 'Many people learn this too late.'],
      ['Which rights should the web app\'s database user have?', ['All rights, to be safe', 'Only what the app needs', 'None'], 1, 'If the app is attacked, the damage stays smaller.']]
  });

  add('db-inside', 'Inside a database: logs, pages and B-trees', 17, 'write ahead log wal b-tree page lsm storage engine crash recovery', {
    summary: 'Build a tiny database that survives a crash, and learn why real ones write everything twice.',
    intro: `<p>How can a database promise that data survives a power cut? With a <b>write-ahead log</b> (WAL). Before it changes the real data, it adds a line to the end of a log file: "set tea to 120". Adding to the end of a file is fast. After a crash, it reads the log and repeats what was missing.</p>
<p>The data itself is stored in <b>pages</b>, blocks of often 4 to 16 KB. Pages form a <b>B-tree</b>: a flat, wide tree in which each page points to hundreds of others. A few steps are enough to find one row among millions.</p>
<p>Some databases, such as Cassandra and RocksDB, use an <b>LSM tree</b> instead: they collect new data in memory, write it out as sorted files, and merge the files later. That makes writing faster and reading a little slower.</p>`,
    ex: ['A shopkeeper\'s notebook', '<p>During a busy day, each sale goes on the next line of a notebook. In the evening, the shopkeeper updates the big, tidy account book. If the lights go out in the middle, the notebook still knows everything, and the work can be repeated.</p>'],
    points: ['Log first, data second. This is the secret of durability.', 'A checkpoint saves the current state, so that the log can start again from empty.', 'A checksum on each line shows if the last write was cut in half.', 'B-tree: balanced for reading and writing. LSM tree: made for heavy writing.', 'The same log also feeds copies of the database (replicas) and point-in-time restores.'],
    label: 'A database that survives crashes', src: String.raw`
import json, math, zlib

class TinyDB:
    def __init__(self, disk):
        self.disk = disk                               # pretend disk: survives a "crash"
        self.data = json.loads(disk.get("snapshot", "{}"))      # memory: lost in a crash
        repeated = 0
        for line in disk.setdefault("log", []):
            check, _, text = line.partition(" ")
            if int(check) != zlib.crc32(text.encode()):
                print("   a half-written line was ignored")
                break
            key, value = json.loads(text)
            self.data[key] = value
            repeated += 1
        del disk["log"][repeated:]                     # throw away a broken end, or later writes are lost
        print(f"   started, repeated {repeated} changes from the log")

    def set(self, key, value):
        text = json.dumps([key, value])
        self.disk["log"].append(f"{zlib.crc32(text.encode())} {text}")   # 1. log first
        self.data[key] = value                                          # 2. then the data

    def checkpoint(self):
        self.disk["snapshot"] = json.dumps(self.data)
        self.disk["log"].clear()

disk = {}
print("First start")
db = TinyDB(disk)
db.set("tea", 120); db.set("cup", 80); db.set("tea", 130)

print("Crash! All memory is lost. Start again")
db = TinyDB(disk)
print("  ", db.data)

db.checkpoint()
db.set("lamp", 900)
disk["log"].append("12345 [\"mug\", 2")                 # the power failed during this write
print("Second crash")
db = TinyDB(disk)
print("  ", db.data)

# Why B-trees are flat: 200 pointers in each page
for rows in (1_000, 1_000_000, 1_000_000_000):
    print(f"{rows:>13,} rows: {math.ceil(math.log(rows, 200))} pages to read, a binary tree needs {math.ceil(math.log2(rows))} steps")`, out: "First start\n   started, repeated 0 changes from the log\nCrash! All memory is lost. Start again\n   started, repeated 3 changes from the log\n   {'tea': 130, 'cup': 80}\nSecond crash\n   a half-written line was ignored\n   started, repeated 1 changes from the log\n   {'tea': 130, 'cup': 80, 'lamp': 900}\n        1,000 rows: 2 pages to read, a binary tree needs 10 steps\n    1,000,000 rows: 3 pages to read, a binary tree needs 20 steps\n1,000,000,000 rows: 4 pages to read, a binary tree needs 30 steps",
    task: 'Add delete(key). Remember that the deletion must be in the log too, or the value will come back after a crash. Test it with a crash.',
    quiz: [['What is written first?', ['The log', 'The table', 'The backup'], 0, 'If the power fails afterwards, the log can be repeated.'],
      ['Why are B-trees wide and flat?', ['They look nice', 'Fewer pages must be read to reach a row', 'They use no memory'], 1, 'Reading a page from disk is slow, so fewer steps are better.'],
      ['What does a checkpoint do?', ['Deletes the database', 'Saves the state so that the old log is no longer needed', 'Checks passwords'], 1, 'After a crash, only the changes since the checkpoint are repeated.']]
  });

  add('db-scaling', 'Scaling: copies, shards and CAP', 17, 'replication sharding cap theorem consistency replica lag quorum partition consistent hashing', {
    summary: 'One server is not enough any more. Copy the data, split the data, and accept what it costs.',
    intro: `<p>Before you scale, do the cheap things: better queries, indexes, a cache, a bigger server. One good server goes a very long way.</p>
<ul><li><b>Replication</b>: copies of the same data. One <b>primary</b> takes the writes, and <b>replicas</b> answer reads. A replica may be a moment behind (<b>replication lag</b>).</li>
<li><b>Sharding</b>: split the data, for example customers A to M here and N to Z there. Each server has less to do, but questions across all shards become slow and hard.</li></ul>
<p>The <b>CAP theorem</b>: if the network between your servers breaks, you must choose. Either refuse some requests so that nobody sees wrong data (<b>consistency</b>), or answer everyone and accept that some answers are old (<b>availability</b>).</p>
<p>With a <b>quorum</b> you write to W copies and read from R copies out of N. If <b>R + W &gt; N</b>, at least one copy that you read has the newest value.</p>`,
    ex: ['Branches of a library', '<p>Copies of the same popular book in each branch: replication, and more people can read at once. Novels in one branch and science in another: sharding, and each building is smaller. If the phone line between branches is cut, do you still lend books? That is the CAP question.</p>'],
    points: ['Scale in this order: query, index, cache, bigger server, replicas, and only then shards.', 'After saving, read from the primary for a moment, or a person may not see their own change.', 'Choose a shard key that spreads the load evenly. A country is a bad key if 80% of your users live in one.', 'Consistent hashing moves only a small part of the data when you add a server.', 'A replica is not a backup: it copies your mistakes too.'],
    label: 'Replica lag, quorum and sharding', src: String.raw`
import bisect, hashlib
from itertools import combinations

# 1. Replica lag: you save, then you read an old copy
primary, replica = {"name": "Anu"}, {"name": "Anu"}
primary["name"] = "Anu Nair"
print("Read from the replica:", replica["name"], "| from the primary:", primary["name"])
replica.update(primary)
print("A moment later:", replica["name"])

# 2. Quorum: does every possible read meet the newest write?
def always_fresh(n, w, r):
    copies = range(n)
    return all(set(wrote) & set(reads) for wrote in combinations(copies, w) for reads in combinations(copies, r))
for w, r in [(1, 1), (2, 2), (3, 1)]:
    print(f"3 copies, write {w}, read {r}:", "always fresh" if always_fresh(3, w, r) else "may be old")

# 3. Sharding: how much data moves when we go from 4 to 5 servers?
def number(text):
    return int(hashlib.sha256(text.encode()).hexdigest(), 16)

def simple(key, servers):
    return number(key) % servers

def ring(servers, spots=100):
    points = sorted((number(f"server{s}-{i}"), s) for s in range(servers) for i in range(spots))
    keys = [p for p, _ in points]
    return lambda key: points[bisect.bisect(keys, number(key)) % len(points)][1]

users = [f"user{n}" for n in range(5000)]
moved = sum(simple(u, 4) != simple(u, 5) for u in users) / len(users)
print(f"hash % servers: {moved:.0%} of the users must move")
four, five = ring(4), ring(5)
moved = sum(four(u) != five(u) for u in users) / len(users)
print(f"consistent hashing: {moved:.0%} must move")`, out: "Read from the replica: Anu | from the primary: Anu Nair\nA moment later: Anu Nair\n3 copies, write 1, read 1: may be old\n3 copies, write 2, read 2: always fresh\n3 copies, write 3, read 1: always fresh\nhash % servers: 81% of the users must move\nconsistent hashing: 22% must move",
    task: 'With 5 copies, find all pairs of W and R that are always fresh and still work when 2 servers are down (W and R at most 3).',
    quiz: [['What should you try before sharding?', ['Indexes, caching and a bigger server', 'A new programming language', 'Deleting users'], 0, 'Sharding makes everything more complex. It comes last.'],
      ['You change your name, reload, and see the old one. What is a likely cause?', ['Replication lag', 'A virus', 'A full disk'], 0, 'The page was read from a copy that was a moment behind.'],
      ['When does CAP force you to choose?', ['Always', 'When the network between servers breaks', 'Only on Sundays'], 1, 'While all servers can talk, you can have both.']]
  });

  add('db-project-shop', 'Master project: a database for an online shop', 25, 'project capstone schema design constraints view trigger report stock order', {
    summary: 'Design, protect, fill, query and tune a complete shop database, then answer the owner\'s questions.',
    intro: `<p>This project joins the whole path: tables and keys, rules, transactions, joins, window functions and an index.</p>
<p>Work the way professionals do:</p>
<ol><li><b>List the facts</b>: customers, products, orders, order lines.</li><li><b>Write the rules</b>: stock can never be negative, and an order keeps the price of its day.</li><li><b>Build</b> the tables with these rules inside.</li><li><b>Test</b> that wrong data is refused.</li><li><b>Answer real questions</b>, and check the plan of the ones that run often.</li></ol>`,
    ex: ['A new kitchen', '<p>You plan where the water and the power go before you buy pretty cupboards. The plan is not visible later, but if it is wrong, nothing works well. A schema is that plan.</p>'],
    points: ['Let the database protect the most important rules.', 'Money as whole cents. Dates as ISO text or a real date type.', 'A view gives a useful query a name.', 'Test the rules as well as the queries: try to do something wrong, and expect an error.', 'Next: install the free PostgreSQL and rebuild this with the ' + A('https://www.postgresql.org/docs/current/tutorial.html', 'official tutorial') + '.'],
    label: 'The complete shop', src: String.raw`
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("pragma foreign_keys = on")
db.executescript("""
create table customers (id integer primary key, name text not null, email text not null unique);
create table products (
  id integer primary key, name text not null unique,
  cents integer not null check (cents > 0),
  stock integer not null check (stock >= 0)
);
create table orders (
  id integer primary key, customer_id integer not null references customers(id), day text not null
);
create table order_lines (
  order_id integer not null references orders(id),
  product_id integer not null references products(id),
  qty integer not null check (qty > 0),
  cents integer not null,                      -- the price on the day of the order
  primary key (order_id, product_id)
);
create index orders_customer on orders (customer_id);
create view order_totals as
  select o.id, o.customer_id, o.day, sum(l.qty * l.cents) as cents
  from orders o join order_lines l on l.order_id = o.id group by o.id;

insert into customers (name, email) values ('Anu', 'anu@example.com'), ('Ben', 'ben@example.com'), ('Chitra', 'c@example.com');
insert into products (name, cents, stock) values ('Tea', 12000, 10), ('Cup', 8000, 3), ('Lamp', 90000, 1);
""")

def place_order(customer, day, items):
    try:
        with db:
            order = db.execute("insert into orders (customer_id, day) values (?, ?)", (customer, day)).lastrowid
            for product, qty in items.items():
                db.execute("update products set stock = stock - ? where name = ?", (qty, product))
                db.execute("""insert into order_lines select ?, id, ?, cents from products where name = ?""", (order, qty, product))
        print("Order", order, "saved")
    except sqlite3.IntegrityError as error:
        print("Order refused:", error)

place_order(1, "2026-03-01", {"Tea": 2, "Cup": 1})
place_order(2, "2026-03-02", {"Tea": 1, "Lamp": 1})
place_order(2, "2026-03-03", {"Tea": 1, "Lamp": 1})       # only one lamp existed
place_order(9, "2026-03-03", {"Tea": 1})                  # no such customer
db.execute("update products set cents = 15000 where name = 'Tea'")
place_order(1, "2026-03-09", {"Tea": 3})

def report(title, sql):
    print("\n" + title)
    for row in db.execute(sql):
        print("  ", *row)

report("Stock (the refused orders changed nothing)", "select name, stock from products")
report("Customers by money spent", """
  select c.name, coalesce(sum(t.cents), 0) / 100 as spent, count(t.id) as orders
  from customers c left join order_totals t on t.customer_id = c.id
  group by c.id order by spent desc""")
report("Running income", "select day, cents / 100, sum(cents) over (order by day) / 100 from order_totals")
plan = db.execute("explain query plan select * from orders where customer_id = 1").fetchone()
print("\nHow are Anu's orders found?\n  ", plan[-1])`, out: "Order 1 saved\nOrder 2 saved\nOrder refused: CHECK constraint failed: stock >= 0\nOrder refused: FOREIGN KEY constraint failed\nOrder 3 saved\n\nStock (the refused orders changed nothing)\n   Tea 4\n   Cup 2\n   Lamp 0\n\nCustomers by money spent\n   Ben 1020 1\n   Anu 770 2\n   Chitra 0 0\n\nRunning income\n   2026-03-01 320 320\n   2026-03-02 1020 1340\n   2026-03-09 450 1790\n\nHow are Anu's orders found?\n   SEARCH orders USING INDEX orders_customer (customer_id=?)",
    task: 'Challenge 1: add a returns table and a function that puts items back in stock in one transaction. Challenge 2: write a report of products that nobody has bought. Challenge 3: find the best customer of each month with a window function. Master check: explain to a friend why each constraint is there, and what could go wrong without it.',
    quiz: [['Why did the refused order not lower the stock of tea?', ['The whole transaction was rolled back', 'Tea was sold out', 'The program checked the stock first'], 0, 'The lamp broke a rule, so every step of that order was undone.'],
      ['Why does order_lines store cents?', ['By mistake', 'To keep the price of that day', 'To save space'], 1, 'Anu\'s first order still costs the same after the price went up.'],
      ['Where is the rule "stock is never negative" safest?', ['In the web page', 'In a CHECK in the database', 'In the manual'], 1, 'Every app and every person has to follow it.']]
  });
})();
