// SQL: 2 lessons. setup builds the practice table before the learner's SQL runs.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var setup = D(`
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, city TEXT, age INTEGER, marks INTEGER);
INSERT INTO students (name, city, age, marks) VALUES
  ('Anu', 'Kochi', 19, 88),
  ('Ben', 'Chennai', 21, 64),
  ('Chitra', 'Bengaluru', 20, 92),
  ('Dev', 'Kochi', 22, 55),
  ('Esha', 'Mumbai', 19, 79),
  ('Farah', 'Chennai', 20, 95),
  ('Gopal', 'Bengaluru', 23, 71);`);

  var select = D(`
-- All columns, all rows
SELECT * FROM students;

-- Only names and marks of students in Kochi
SELECT name, marks FROM students WHERE city = 'Kochi';`);

  var group = D(`
-- Top 3 students by marks
SELECT name, marks FROM students
ORDER BY marks DESC
LIMIT 3;

-- How many students, and their average mark, per city
SELECT city, COUNT(*) AS students, AVG(marks) AS average
FROM students
GROUP BY city
ORDER BY average DESC;`);

  TP.lessons.push(
    {
      id: 'sql-select', topic: 'sql', title: 'Databases and SQL: asking questions', minutes: 12, tags: 'database table select where query rows columns',
      summary: 'A database stores data in tables. SQL lets you ask for exactly the rows and columns you need.',
      intro: `<p>Apps keep their data in a <b>database</b>. A relational database stores it in <b>tables</b>, like spreadsheets, with <b>columns</b> (name, city, marks) and <b>rows</b> (one per student).</p>
<p><b>SQL</b> (Structured Query Language) is how you ask questions. The basic shape is <code>SELECT columns FROM table WHERE condition;</code></p>
<ul><li><code>SELECT *</code> means all columns.</li>
<li><code>WHERE</code> keeps only the rows that match.</li>
<li>Text goes in single quotes: <code>'Kochi'</code>.</li></ul>
<p>The practice box has a <code>students</code> table with 7 rows ready for you: id, name, city, age and marks.</p>`,
      example: { title: 'Asking a librarian', html: `<p>"Show me the titles (SELECT) from the catalogue (FROM) of books by this author (WHERE)." SQL is that sentence, written so a computer understands it exactly.</p>` },
      points: [
        'A table has columns (fields) and rows (records).',
        '<code>SELECT</code> picks columns, <code>FROM</code> names the table, <code>WHERE</code> filters rows.',
        'End each statement with a semicolon <code>;</code>.',
        'Lines starting with <code>--</code> are comments.'
      ],
      code: [{ lang: 'sql', label: 'SQL', src: select }],
      tryit: { lang: 'sql', setup: setup, task: 'Show the name and city of students older than 20. Then find the students with marks of 90 or more.', starter: select },
      quiz: [
        { q: 'In a database table, one row is...', options: ['One column name', 'One record, such as one student', 'The whole database', 'A query'], answer: 1, why: 'Each row holds all the details of one thing.' },
        { q: 'What does SELECT * mean?', options: ['Select nothing', 'Select all columns', 'Delete everything', 'Count the rows'], answer: 1, why: 'The star means every column.' },
        { q: 'Which query finds students from Chennai?', options: ["SELECT * FROM students WHERE city = 'Chennai';", 'SELECT Chennai FROM students;', 'FIND students Chennai;', 'SELECT * WHERE Chennai;'], answer: 0, why: 'WHERE filters rows; text values go in single quotes.' }
      ]
    },
    {
      id: 'sql-filter-group', topic: 'sql', title: 'Sorting, counting and grouping', minutes: 14, tags: 'order by limit count avg group by report',
      summary: 'ORDER BY sorts, COUNT and AVG summarise, and GROUP BY gives one answer per group. This is how reports are made.',
      intro: `<p>Once you can select rows, you can shape the answer:</p>
<ul><li><code>ORDER BY marks DESC</code> sorts biggest first; <code>ASC</code> is smallest first.</li>
<li><code>LIMIT 3</code> keeps only the first 3 rows.</li>
<li><code>COUNT(*)</code>, <code>AVG(marks)</code>, <code>MAX()</code>, <code>MIN()</code> and <code>SUM()</code> turn many rows into one number.</li>
<li><code>GROUP BY city</code> makes one result row per city, so <code>AVG(marks)</code> becomes the average <i>for each city</i>.</li>
<li><code>AS</code> gives a result column a friendly name.</li></ul>`,
      example: { title: 'Sorting exam papers', html: `<p>A teacher sorts papers from highest to lowest (ORDER BY), picks the top three for prizes (LIMIT), then puts the papers into piles by class and counts each pile (GROUP BY with COUNT).</p>` },
      points: [
        '<code>DESC</code> = highest first; <code>ASC</code> = lowest first.',
        'Aggregate functions (COUNT, AVG, SUM, MIN, MAX) summarise rows.',
        'GROUP BY splits rows into groups before summarising.'
      ],
      code: [{ lang: 'sql', label: 'SQL', src: group }],
      tryit: { lang: 'sql', setup: setup, task: 'Find the youngest student (ORDER BY age, LIMIT 1). Then count how many students there are of each age.', starter: group },
      quiz: [
        { q: 'Which sorts from highest to lowest?', options: ['ORDER BY marks ASC', 'ORDER BY marks DESC', 'SORT marks', 'GROUP BY marks'], answer: 1, why: 'DESC means descending: biggest first.' },
        { q: 'With GROUP BY city, what does AVG(marks) give?', options: ['One average for the whole table', 'One average for each city', 'It deletes cities', 'It only sorts by city'], answer: 1, why: 'GROUP BY makes one result row per city.' },
        { q: 'What does LIMIT 3 do?', options: ['Keeps only the first 3 rows', 'Selects 3 columns', 'Repeats 3 times', 'Adds 3 rows'], answer: 0, why: 'LIMIT cuts the result to that many rows.' }
      ]
    }
  );
})();
