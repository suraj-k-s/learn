// AI and ML: 5 lessons, all in plain Python (no libraries) so every line can be read and run here.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  var spam = D(`
# Way 1: rules written by a person
def is_spam_rules(message):
    message = message.lower()
    return "free money" in message or "click here" in message

# Way 2: learn from examples (a very tiny version)
examples = [
    ("win free money now", True),
    ("claim your prize click here", True),
    ("are we meeting today", False),
    ("send me the notes please", False),
]

spam_words = set()
normal_words = set()
for text, is_spam in examples:
    for word in text.split():
        if is_spam:
            spam_words.add(word)
        else:
            normal_words.add(word)

def is_spam_learned(message):
    words = message.lower().split()
    spam_score = sum(w in spam_words for w in words)
    normal_score = sum(w in normal_words for w in words)
    return spam_score > normal_score

test = "you win a prize"
print("Rules say spam?", is_spam_rules(test))
print("Learned says spam?", is_spam_learned(test))`);

  var line = D(`
# House size (100s of sq ft) and price (lakhs)
sizes = [5, 8, 10, 12, 15]
prices = [26, 41, 51, 61, 76]

w, b = 0.0, 0.0     # start with a bad guess
rate = 0.005        # how big each correction is

for step in range(4001):
    # How wrong are we, and in which direction?
    grad_w = grad_b = loss = 0
    for x, y in zip(sizes, prices):
        error = (w * x + b) - y
        loss += error ** 2
        grad_w += 2 * error * x
        grad_b += 2 * error
    n = len(sizes)
    w -= rate * grad_w / n
    b -= rate * grad_b / n
    if step % 1000 == 0:
        print(f"step {step:4}: loss {loss / n:8.3f}")

print(f"Learned: price = {w:.2f} x size + {b:.2f}")
print(f"Prediction for size 20: {w * 20 + b:.1f} lakhs")`);

  var knn = D(`
from math import sqrt
from collections import Counter

# (weight in grams, size in cm) -> fruit
training = [
    ((150, 7.0), "apple"), ((170, 7.5), "apple"), ((140, 6.8), "apple"),
    ((130, 7.2), "orange"), ((120, 6.9), "orange"), ((115, 7.1), "orange"),
    ((300, 9.0), "mango"), ((280, 8.6), "mango"), ((320, 9.4), "mango"),
]

def distance(a, b):
    return sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)

def predict(item, k=3):
    nearest = sorted(training, key=lambda ex: distance(item, ex[0]))[:k]
    votes = Counter(label for _, label in nearest)
    return votes.most_common(1)[0][0]

tests = [((160, 7.3), "apple"), ((118, 7.0), "orange"), ((295, 9.1), "mango")]
correct = 0
for item, answer in tests:
    guess = predict(item)
    correct += guess == answer
    print(item, "->", guess, "(right)" if guess == answer else "(wrong)")
print(f"Accuracy: {correct}/{len(tests)}")`);

  var neuron = D(`
# Inputs and the right answers for AND
data = [((0, 0), 0), ((0, 1), 0), ((1, 0), 0), ((1, 1), 1)]

w1, w2, bias = 0.0, 0.0, 0.0
rate = 0.1

def neuron(x1, x2):
    total = x1 * w1 + x2 * w2 + bias
    return 1 if total > 0 else 0

for epoch in range(20):
    mistakes = 0
    for (x1, x2), target in data:
        error = target - neuron(x1, x2)
        if error != 0:
            mistakes += 1
            w1 += rate * error * x1
            w2 += rate * error * x2
            bias += rate * error
    print(f"epoch {epoch}: mistakes {mistakes}")
    if mistakes == 0:
        break

print("Weights:", round(w1, 2), round(w2, 2), "bias:", round(bias, 2))
for (x1, x2), target in data:
    print(x1, "AND", x2, "=", neuron(x1, x2))`);

  var bigram = D(`
from collections import defaultdict, Counter

text = """i love to learn python . i love to build apps .
i like to learn ai . python is easy to learn ."""

# Count which word follows which (a "bigram" model)
follows = defaultdict(Counter)
words = text.split()
for current, nxt in zip(words, words[1:]):
    follows[current][nxt] += 1

def predict_next(word):
    options = follows.get(word)
    return options.most_common(1)[0][0] if options else "."

print("After 'love' comes:", dict(follows["love"]))
print("After 'to' comes:", dict(follows["to"]))

# Generate a sentence one word at a time
word, sentence = "i", ["i"]
for _ in range(6):
    word = predict_next(word)
    sentence.append(word)
print("Generated:", " ".join(sentence))`);

  TP.lessons.push(
    {
      id: 'ai-what-is-ai', topic: 'ai', title: 'What AI really is', minutes: 12, tags: 'artificial intelligence machine learning deep learning generative rules data',
      summary: 'AI is computers doing tasks that seem to need intelligence. Machine learning is AI that learns from examples instead of fixed rules.',
      intro: `<p><b>Artificial intelligence (AI)</b> is a big umbrella: any computer system doing things that seem to need human intelligence, like recognising faces, translating languages or answering questions.</p>
<p>Inside that umbrella:</p>
<ul><li><b>Machine learning (ML)</b>: instead of writing every rule, we show the computer many <b>examples</b> and it finds the pattern itself.</li>
<li><b>Deep learning</b>: ML using large <b>neural networks</b> with many layers. It powers image recognition, voice assistants and chatbots.</li>
<li><b>Generative AI</b>: deep learning models that create new text, images or code, such as ChatGPT and Claude.</li></ul>
<p>The key shift is <b>rules</b> written by people versus <b>patterns</b> learned from data. The code below detects spam both ways.</p>`,
      example: { title: 'Teaching a child', html: `<p>You can teach a child rules: "a cat has pointy ears and whiskers". But some cats break the rules. Or you can show them hundreds of cats until they just know one when they see it. The first is traditional programming; the second is machine learning.</p>` },
      points: [
        'AI ⊃ machine learning ⊃ deep learning ⊃ much of generative AI.',
        'Rules break on cases nobody thought of; learned patterns can generalise.',
        'The rules version below misses the message because nobody wrote a rule for "prize". The learned version catches it from examples.',
        'More and better examples usually mean a better model.'
      ],
      code: [{ lang: 'python', label: 'Python', src: spam, out: 'Rules say spam? False\nLearned says spam? True' }],
      tryit: { lang: 'python', task: 'Add two more examples (one spam, one normal) and test new messages. Can you write a message that fools the learned version?', starter: spam },
      quiz: [
        { q: 'What is machine learning?', options: ['Robots with arms', 'Computers finding patterns in examples instead of only following written rules', 'A faster CPU', 'A programming language'], answer: 1, why: 'ML learns the rules from data.' },
        { q: 'Which is the biggest umbrella?', options: ['Deep learning', 'Machine learning', 'Artificial intelligence', 'Neural networks'], answer: 2, why: 'Machine learning is one part of AI, and deep learning is one part of ML.' },
        { q: 'Why did the rules version miss "you win a prize"?', options: ['Python was slow', 'Nobody wrote a rule for those words', 'The message was too long', 'It was in capitals'], answer: 1, why: 'Rules only cover what their author thought of.' }
      ]
    },
    {
      id: 'ml-how-machines-learn', topic: 'ai', title: 'How machines learn', minutes: 15, tags: 'training loss model parameters gradient descent linear regression prediction',
      summary: 'A model starts with a guess, measures how wrong it is, and adjusts a little. Repeat thousands of times and it learns.',
      intro: `<p>Machine learning words you will hear everywhere:</p>
<ul><li><b>Data</b>: the examples, like house sizes and their prices.</li>
<li><b>Feature</b>: an input (size). <b>Label</b>: the answer we want to predict (price).</li>
<li><b>Model</b>: a formula with adjustable numbers called <b>parameters</b>. Here it is <code>price = w × size + b</code>.</li>
<li><b>Loss</b>: one number for how wrong the model is on the data.</li>
<li><b>Training</b>: change the parameters a little to lower the loss, again and again. This method is called <b>gradient descent</b>.</li></ul>
<p>After training, we use the model to <b>predict</b> prices for houses it has never seen. Run the code and watch the loss shrink as it learns.</p>`,
      example: { title: 'Learning to throw', html: `<p>Throwing paper into a bin: you miss to the left, so next time you aim a bit to the right. Miss by less, correct by less. After many throws you hit it. The miss is the loss; your small corrections are gradient descent.</p>` },
      points: [
        'The model never sees the formula. It finds w and b from the data alone.',
        '<code>rate</code> (learning rate) sets the size of each correction. Too big and it overshoots; too small and it is slow.',
        'The data here follows price = 5 × size + 1, so a good model ends close to w = 5 and b = 1.'
      ],
      code: [{ lang: 'python', label: 'Python', src: line, out: "step    0: loss 2891.000\nstep 1000: loss    0.004\nstep 2000: loss    0.001\nstep 3000: loss    0.000\nstep 4000: loss    0.000\nLearned: price = 5.00 x size + 0.99\nPrediction for size 20: 101.0 lakhs" }],
      tryit: { lang: 'python', task: 'Change rate to 0.01 and run it. What happens to the loss? Then set it back and predict the price for size 25.', starter: line },
      quiz: [
        { q: 'What is the loss?', options: ['The price of a house', 'A number for how wrong the model is', 'The size of the data', 'A Python error'], answer: 1, why: 'Training tries to make the loss as small as possible.' },
        { q: 'What does training change?', options: ['The data', 'The model\'s parameters (w and b)', 'The programming language', 'The computer'], answer: 1, why: 'The data stays fixed; the parameters move.' },
        { q: 'Why test predictions on houses the model has not seen?', options: ['To check it learned the pattern, not just the examples', 'It is faster', 'To change the loss', 'It is not needed'], answer: 0, why: 'A useful model works on new data, not only on what it trained on.' }
      ]
    },
    {
      id: 'ml-first-model', topic: 'ai', title: 'Your first model: nearest neighbours', minutes: 15, tags: 'knn k nearest neighbors classification distance accuracy test',
      summary: 'k-nearest neighbours predicts by finding the most similar examples it has seen. Simple, and a real ML algorithm.',
      intro: `<p><b>Classification</b> means predicting a category: spam or not, cat or dog, apple or orange.</p>
<p><b>k-nearest neighbours (k-NN)</b> is one of the simplest real ML algorithms:</p>
<ol><li>Keep all the labelled examples (the training data).</li>
<li>For a new item, measure its <b>distance</b> to every example.</li>
<li>Take the <b>k</b> closest ones, say 3.</li>
<li>Predict the label most of them have: a vote.</li></ol>
<p>Distance here is the straight-line distance between two points from school maths: √((x1 − x2)² + (y1 − y2)²).</p>
<p>We also <b>test</b> the model on examples it did not train on. Testing on unseen data is the only honest way to know if a model works.</p>`,
      example: { title: 'Guessing a new classmate\'s sport', html: `<p>A new student joins. You do not know them, but the three students most like them (same age, same hobbies) all love cricket. You guess cricket. That is k-NN with k = 3.</p>` },
      points: [
        '<code>lambda</code> is a tiny unnamed function; here it tells <code>sorted</code> to sort by distance.',
        '<code>Counter</code> counts the votes; <code>most_common(1)</code> gives the winner.',
        'Weight in grams (hundreds) dwarfs size in cm (about 7), so weight dominates the distance. Real projects <b>scale</b> features first.'
      ],
      code: [{ lang: 'python', label: 'Python', src: knn, out: "(160, 7.3) -> apple (right)\n(118, 7.0) -> orange (right)\n(295, 9.1) -> mango (right)\nAccuracy: 3/3" }],
      tryit: { lang: 'python', task: 'Add a new fruit, "lemon", with three examples around weight 60 and size 5. Then add a test for (65, 5.2).', starter: knn },
      quiz: [
        { q: 'What does k mean in k-NN?', options: ['How many nearest examples vote', 'The number of features', 'Kilograms', 'The accuracy'], answer: 0, why: 'With k = 3, the three closest examples vote.' },
        { q: 'Why test on examples the model did not train on?', options: ['It is faster', 'To honestly check that it works on new data', 'It is not needed', 'To add more data'], answer: 1, why: 'Training examples are already known; real use means new data.' },
        { q: 'Weight is in grams (hundreds) and size in cm (about 7). What problem does that cause?', options: ['None', 'Weight dominates the distance, so size barely matters', 'Size dominates', 'Python errors'], answer: 1, why: 'Bigger numbers swamp smaller ones in the distance. Scaling fixes it.' }
      ]
    },
    {
      id: 'ml-neural-network', topic: 'ai', title: 'A neuron that learns', minutes: 15, tags: 'neural network perceptron neuron weights bias activation deep learning',
      summary: 'A neural network is made of simple neurons. Each one weighs its inputs, adds them up and decides. Training adjusts the weights.',
      intro: `<p>A <b>neuron</b> (or perceptron) in AI is a tiny formula:</p>
<ol><li>Multiply each input by a <b>weight</b>: how important that input is.</li>
<li>Add them up, plus a <b>bias</b>.</li>
<li>Pass the sum through an <b>activation</b>: here, output 1 if the sum is above 0, otherwise 0.</li></ol>
<p>Training: show an example, compare the output with the right answer, and nudge each weight in the direction that reduces the mistake. Repeat.</p>
<p>Below, a neuron learns the <b>AND</b> rule (output 1 only when both inputs are 1) from four examples. A <b>neural network</b> is thousands or billions of these connected in layers. That is what "deep" in deep learning means: many layers.</p>`,
      example: { title: 'Going to the beach', html: `<p>Will you go? Inputs: is it sunny, are friends coming, is it far. You weigh each one: friends matter a lot (a big weight), distance a little (a small negative weight). Add it up: above your threshold, you go. Learning is changing those weights after a bad day out.</p>` },
      points: [
        'Weights say how much each input matters.',
        'Each mistake nudges the weights a little: <code>rate × error × input</code>.',
        'One <b>epoch</b> is one pass through all the examples.'
      ],
      code: [{ lang: 'python', label: 'Python', src: neuron, out: "epoch 0: mistakes 1\nepoch 1: mistakes 3\nepoch 2: mistakes 3\nepoch 3: mistakes 2\nepoch 4: mistakes 1\nepoch 5: mistakes 0\nWeights: 0.2 0.1 bias: -0.2\n0 AND 0 = 0\n0 AND 1 = 0\n1 AND 0 = 0\n1 AND 1 = 1" }],
      tryit: { lang: 'python', task: 'Change the targets to learn OR (output 1 if either input is 1). How many epochs does it need?', starter: neuron },
      quiz: [
        { q: 'What does a weight tell a neuron?', options: ['How important an input is', 'The colour of the input', 'How many layers there are', 'The time'], answer: 0, why: 'Bigger weights make an input count for more.' },
        { q: 'What happens during training?', options: ['Weights are adjusted to reduce mistakes', 'The data is deleted', 'The code is rewritten by hand', 'Nothing'], answer: 0, why: 'Each mistake moves the weights a little toward the right answer.' },
        { q: 'What does "deep" mean in deep learning?', options: ['Very expensive', 'Many layers of neurons', 'Underwater robots', 'Only hard maths'], answer: 1, why: 'Deep networks stack many layers of neurons.' }
      ]
    },
    {
      id: 'ai-language-models', topic: 'ai', title: 'How ChatGPT-style models work', minutes: 15, tags: 'llm large language model chatgpt claude gemini transformer token prompt next word',
      summary: 'Large language models predict the next word, again and again. Trained on huge amounts of text, they get very good at it.',
      intro: `<p>A <b>large language model (LLM)</b>, like the ones behind ChatGPT, Claude or Gemini, does one thing at its core: given some text, it <b>predicts the next token</b> (a word or part of a word), adds it, and predicts again. A whole answer is built one token at a time.</p>
<p>How they get good:</p>
<ol><li><b>Pre-training</b>: read a huge amount of text and learn which words tend to follow which, using a neural network called a <b>transformer</b> with billions of weights.</li>
<li><b>Fine-tuning</b>: learn from human feedback to be helpful, honest and safe.</li></ol>
<p>They do not look facts up like a search engine; they generate from patterns. That is why they can sound confident and still be wrong, so always check important facts.</p>
<p>The code below is a baby version: it counts which word follows which in a few sentences, then predicts. Real LLMs look at the whole conversation, not just the last word, and learn from far more text.</p>
<p><b>Prompting tips:</b> say who the answer is for, give context and an example, ask for a format, and ask it to explain its steps.</p>`,
      example: { title: 'Phone keyboard suggestions', html: `<p>Type "good" and your phone suggests "morning". It learned that from what people type. An LLM is that idea scaled up enormously, and it considers the whole conversation, not just the last word.</p>` },
      points: [
        'An LLM predicts the next token, over and over.',
        'More context and more training text give better predictions.',
        'Fluent is not the same as correct: check important facts.',
        'A clear prompt says who it is for, gives context, and asks for a format.'
      ],
      code: [{ lang: 'python', label: 'Python', src: bigram, out: "After 'love' comes: {'to': 2}\nAfter 'to' comes: {'learn': 3, 'build': 1}\nGenerated: i love to learn python . i" }],
      tryit: { lang: 'python', task: 'Add your own sentences to text, then generate from a different starting word, such as "python".', starter: bigram },
      quiz: [
        { q: 'At its core, what does an LLM do?', options: ['Searches Google', 'Predicts the next word (token), over and over', 'Copies answers from a database', 'Runs SQL'], answer: 1, why: 'Everything else is built on next-token prediction.' },
        { q: 'Why can an LLM be confidently wrong?', options: ['It generates from patterns, not from checked facts', 'It is lazy', 'It has no internet cable', 'It never is'], answer: 0, why: 'A fluent sentence can still contain a wrong fact.' },
        { q: 'Which is the better prompt?', options: ['Explain', 'Explain loops to a 12-year-old in 5 short lines with one Python example', 'loops??', 'WRITING IN CAPITALS'], answer: 1, why: 'It says who it is for, how long, and what to include.' }
      ]
    }
  );
})();
