// AI path, steps 4 and 9: the math behind ML, and the real libraries (2 lessons).
// The library examples need numpy, pandas and scikit-learn; their outputs were checked in the browser (Pyodide).
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var math = D(`
import math

marks = [72, 85, 90, 64, 79]

# 1. Mean (the average) and spread (standard deviation)
mean = sum(marks) / len(marks)
spread = math.sqrt(sum((m - mean) ** 2 for m in marks) / len(marks))
print("Mean:", mean)
print("Spread:", round(spread, 1))

# 2. Probability: 3 spam emails out of 20
print("Chance of spam:", 3 / 20)

# 3. Vectors: [maths, science] marks of two students
anu = [88, 92]
ravi = [70, 65]
distance = math.sqrt((anu[0] - ravi[0]) ** 2 + (anu[1] - ravi[1]) ** 2)
print("Distance between Anu and Ravi:", round(distance, 1))

# Dot product: multiply pairs, then add (what a neuron does)
inputs = [1.0, 0.5]
weights = [0.8, -0.4]
dot = sum(i * w for i, w in zip(inputs, weights))
print("Dot product:", round(dot, 2))

# 4. Slope: how fast y changes when x changes a tiny bit
def f(x):
    return x ** 2

x = 3
slope = (f(x + 0.001) - f(x)) / 0.001
print("Slope at x = 3:", round(slope, 2))`);

  var mathOut = D(`
Mean: 78.0
Spread: 9.2
Chance of spam: 0.15
Distance between Anu and Ravi: 32.4
Dot product: 0.6
Slope at x = 3: 6.0`);

  var tables = D(`
import numpy as np
import pandas as pd

# NumPy: maths on a whole list at once
marks = np.array([72, 85, 90, 64, 79])
print("Mean:", marks.mean())
print("With 5 bonus marks:", marks + 5)

# pandas: a table, like a spreadsheet or a SQL table
df = pd.DataFrame({
    "name": ["Anu", "Ravi", "Chitra", "Dev", "Farah"],
    "city": ["Kochi", "Chennai", "Kochi", "Mumbai", "Chennai"],
    "marks": [88, 71, 92, 79, 95],
})
print(df[df["marks"] > 80])
print(df.groupby("city")["marks"].mean())`);

  var tablesOut = D(`
Mean: 78.0
With 5 bonus marks: [77 90 95 69 84]
     name     city  marks
0     Anu    Kochi     88
2  Chitra    Kochi     92
4   Farah  Chennai     95
city
Chennai    83.0
Kochi      90.0
Mumbai     79.0
Name: marks, dtype: float64`);

  var sklearn = D(`
from sklearn.neighbors import KNeighborsClassifier

# [weight in grams, size in cm] and the right answer for each
X = [[150, 7.0], [170, 7.5], [140, 6.8],   # apples
     [130, 7.2], [120, 6.9], [115, 7.1],   # oranges
     [300, 9.0], [280, 8.6], [320, 9.4]]   # mangoes
y = ["apple"] * 3 + ["orange"] * 3 + ["mango"] * 3

model = KNeighborsClassifier(n_neighbors=3)  # 1. choose a model
model.fit(X, y)                              # 2. learn from the examples

tests = [[160, 7.3], [118, 7.0], [295, 9.1]]
print(model.predict(tests))                  # 3. predict
print("Accuracy:", model.score(tests, ["apple", "orange", "mango"]))`);

  var sklearnOut = D(`
['apple' 'orange' 'mango']
Accuracy: 1.0`);

  TP.lessons.push(
    {
      id: 'ai-math', topic: 'ai', title: 'The math you need for ML', minutes: 15, tags: 'math statistics mean average standard deviation probability vector dot product distance slope gradient',
      summary: 'Machine learning uses a handful of math ideas: averages and spread, probability, distances between lists of numbers, and slope. Each fits in a few lines of Python.',
      intro: `<p>Good news: the computer does the arithmetic. You only need to understand <b>four ideas</b>:</p>
<ol><li><b>Mean and spread</b>. The mean (average) is what is typical. The spread, or <b>standard deviation</b>, says how far values usually are from the mean. Models are often judged by their average error.</li>
<li><b>Probability</b>: how likely something is, from 0 (never) to 1 (always). Count the cases you want and divide by all cases. A spam filter says "0.93", meaning 93% likely to be spam.</li>
<li><b>Vectors</b>: a vector is just a list of numbers that describes something. A fruit is [weight, size]; a student is [maths, science]. The <b>distance</b> between two vectors says how similar they are, which is exactly how your nearest-neighbours model works. The <b>dot product</b> (multiply pairs, then add) is what a neuron does with its inputs and weights.</li>
<li><b>Slope</b>: how much the output changes when the input changes a tiny bit. In How machines learn, the program followed the slope of the error downhill, step by step. That method is called <b>gradient descent</b>.</li></ol>`,
      example: { title: 'Cricket statistics', html: `<p>A batting average is a mean. A batter who scores 40 every match has a small spread; one who scores 0 or 80 has a big spread, even with the same average. "Our chance of winning is 0.7" is a probability. And comparing two players by their lists of stats is measuring the distance between vectors.</p>` },
      points: [
        '<b>Mean</b>: add up, divide by the count. <b>Spread</b>: how far values usually are from the mean.',
        '<b>Probability</b> is a number from 0 (never) to 1 (always).',
        'A <b>vector</b> is a list of numbers. Small distance means similar. The dot product is what a neuron computes.',
        '<b>Slope</b> tells a model which way to change to make its errors smaller.'
      ],
      code: [{ lang: 'python', label: 'Python', src: math, out: mathOut }],
      tryit: { lang: 'python', task: 'Add a sixth mark, 100, and see how the mean and spread change. Then add a third student, dev = [85, 90]. Is Anu closer to Ravi or to Dev?', starter: math },
      quiz: [
        { q: 'The marks are 60, 70 and 80. What is the mean?', options: ['60', '70', '80', '210'], answer: 1, why: '(60 + 70 + 80) ÷ 3 = 70.' },
        { q: 'A probability of 0.9 means...', options: ['It almost never happens', 'It is very likely: about 90%', 'It happens 9 times', 'It is impossible'], answer: 1, why: 'Probabilities run from 0 (never) to 1 (always).' },
        { q: 'Two fruits have a very small distance between their vectors. What does that mean?', options: ['They are very different', 'They are very similar', 'One is missing', 'The model is broken'], answer: 1, why: 'Distance measures difference, so small distance means similar.' }
      ]
    },
    {
      id: 'ai-libraries', topic: 'python', title: 'Real ML tools: NumPy, pandas and scikit-learn', minutes: 15, tags: 'numpy pandas scikit-learn sklearn dataframe array library jupyter colab pip',
      summary: 'Professionals do not write every formula by hand. NumPy does fast math on whole lists, pandas handles tables, and scikit-learn trains models in a few lines.',
      intro: `<p>Everything you built by hand on this path, from averages to nearest neighbours, already exists in free, well-tested <b>libraries</b>:</p>
<ul><li><b>NumPy</b>: fast <b>arrays</b>. Do math on a whole list at once: <code>marks + 5</code> adds 5 to every mark.</li>
<li><b>pandas</b>: <b>DataFrames</b>, tables like a spreadsheet or a SQL table. Load a CSV file, filter rows, group and average.</li>
<li><b>scikit-learn</b>: ready-made ML models. Every model follows the same steps: create it, <code>fit()</code> it on examples, then <code>predict()</code>.</li></ul>
<p>You will also meet Matplotlib (charts), PyTorch (deep learning) and <b>Jupyter notebooks</b>, which mix code, results and notes. <b>Google Colab</b> runs notebooks free in your browser.</p>
<p>On your own computer, install the libraries with <code>pip install numpy pandas scikit-learn</code>. On this page they download the first time you press Run, which can take a minute.</p>`,
      example: { title: 'Grinding spices', html: `<p>You first ground spices by hand, so you know what each one does to the taste. A busy kitchen uses a mixer grinder: same result, far faster. Libraries are the mixer grinder. Because you learned by hand, you still know what is going on inside.</p>` },
      points: [
        'NumPy: math on whole arrays at once, like <code>np.array([1, 2, 3]) * 2</code>.',
        'pandas: tables (DataFrames) you can filter, group and average, like SQL.',
        'scikit-learn: every model uses <code>fit()</code> to learn, then <code>predict()</code>.',
        'Always test a model on examples it did not learn from.'
      ],
      code: [
        { lang: 'python', label: 'NumPy and pandas', src: tables, out: tablesOut },
        { lang: 'python', label: 'scikit-learn: your fruit model in a few lines', src: sklearn, out: sklearnOut }
      ],
      tryit: { lang: 'python', task: 'Add a sixth student to the table. Then print the table sorted by marks with df.sort_values("marks", ascending=False), and print only the students from Kochi.', starter: tables },
      quiz: [
        { q: 'What is pandas mainly used for?', options: ['Drawing pictures', 'Working with tables of data', 'Building phone apps', 'Sending email'], answer: 1, why: 'pandas DataFrames are tables you can filter, group and summarise.' },
        { q: 'In scikit-learn, what does fit() do?', options: ['Resizes the window', 'Trains the model on examples', 'Deletes the data', 'Prints the answer'], answer: 1, why: 'fit() is the learning step; predict() uses what was learned.' },
        { q: 'Why learn to write nearest neighbours by hand if scikit-learn has it?', options: ['There is no reason', 'To understand what the tool does and notice when it goes wrong', 'Because scikit-learn is not free', 'Hand-written code is always faster'], answer: 1, why: 'Understanding the method helps you choose, tune and debug real models.' }
      ]
    }
  );
})();
