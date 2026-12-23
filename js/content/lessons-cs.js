// Computer science basics: 12 lessons, beginner to master. All code is Python and runs in the browser.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function add(id, title, minutes, tags, o) {
    var src = D(o.src);
    TP.lessons.push({
      id: id, topic: 'cs', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points,
      code: [{ lang: 'python', label: o.label, src: src, out: o.out }],
      tryit: { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('cs-binary', 'Binary: how computers store everything', 12, 'bits bytes binary hexadecimal ascii unicode encoding number system', {
    summary: 'Numbers, letters, photos and music are all stored as 0s and 1s. See how, and learn to read binary.',
    intro: `<p>A computer chip is made of tiny switches. Each switch is off or on, written <b>0</b> or <b>1</b>. One switch is a <b>bit</b>. Eight bits make a <b>byte</b>.</p>
<p>In everyday numbers, each place is worth ten times more than the one on its right: 1, 10, 100. In <b>binary</b>, each place is worth two times more: 1, 2, 4, 8, 16.</p>
<p>So <code>1101</code> means 8 + 4 + 0 + 1 = <b>13</b>.</p>
<p>Letters are stored as numbers too. In a table called <b>Unicode</b>, <code>A</code> is 65. A photo is a long list of colour numbers. It is numbers all the way down.</p>`,
    ex: ['A row of light switches', '<p>Label four switches 8, 4, 2 and 1. To show 5, turn on the 4 and the 1. To show 15, turn on all four. With 8 switches you can show every number from 0 to 255.</p>'],
    points: ['A bit is one 0 or 1. A byte is 8 bits and can hold 256 different values.', 'Binary places are worth 1, 2, 4, 8, 16 and so on, from right to left.', 'Text, images and sound are stored as numbers, using an agreed table or format.', 'Hexadecimal (0-9, then A-F) is a short way to write binary: one hex digit is 4 bits.'],
    label: 'Numbers and letters as bits', src: String.raw`
number = 13
print(bin(number))          # 0b means "this is binary"
print(int("1101", 2))       # and back to a normal number
print(hex(255))             # hexadecimal

for letter in "Hi!":
    code = ord(letter)      # the letter's number in Unicode
    print(letter, code, format(code, "08b"))

# Do it by hand: divide by 2 and collect the remainders
n = 13
bits = ""
while n > 0:
    bits = str(n % 2) + bits
    n = n // 2
print("By hand:", bits)`, out: "0b1101\n13\n0xff\nH 72 01001000\ni 105 01101001\n! 33 00100001\nBy hand: 1101",
    task: 'Change "Hi!" to your own name, and change n to your age. Check the answer with bin().',
    quiz: [['What is binary 101 in everyday numbers?', ['101', '5', '3', '10'], 1, 'The places are worth 4, 2 and 1. 4 + 0 + 1 = 5.'],
      ['How many bits are in a byte?', ['2', '8', '10', '100'], 1, 'A byte is 8 bits, which gives 256 possible values.'],
      ['How does a computer store the letter A?', ['As a tiny picture', 'As a number from an agreed table', 'It cannot store letters'], 1, 'In Unicode, A is number 65. The number is then stored in binary.']]
  });

  add('cs-big-o', 'Big O: how fast is your code?', 14, 'big o notation complexity performance time algorithm efficiency', {
    summary: 'Two programs can give the same answer, but one takes a second and the other takes a day. Big O tells you which is which.',
    intro: `<p><b>Big O</b> describes how the work grows when the data grows. It ignores how fast your computer is and looks only at the shape of the growth.</p>
<ul><li><b>O(1)</b>: the same work for any size. Opening page 50 when you know the page number.</li>
<li><b>O(log n)</b>: halves the problem each step. A million items need about 20 steps.</li>
<li><b>O(n)</b>: one step per item. Reading every name in a list.</li>
<li><b>O(n²)</b>: every item compared with every other. 1,000 items need about a million steps.</li></ul>
<p>With small data everything feels fast. Big O matters when your app gets popular.</p>`,
    ex: ['Finding a word in a dictionary', '<p>Reading from page 1 until you find the word is <b>O(n)</b>. Opening the middle, then the middle of the correct half, and so on, is <b>O(log n)</b>. In a 1,000-page dictionary, that is up to 1,000 pages against about 10.</p>'],
    points: ['Big O is about growth: what happens when the data gets 10 or 1,000 times bigger.', 'From best to worst: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ).', 'One loop over the data is usually O(n). A loop inside a loop is usually O(n²).', 'We usually describe the worst case, and we drop constants: O(2n) is written O(n).'],
    label: 'Counting the steps', src: String.raw`
def linear_steps(n):          # look at every item
    return n

def halving_steps(n):         # cut the problem in half each time
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1
    return steps

def pair_steps(n):            # compare every item with every item
    return n * n

print("items | O(log n) | O(n) | O(n^2)")
for n in [10, 1000, 1000000]:
    print(n, "|", halving_steps(n), "|", linear_steps(n), "|", pair_steps(n))`, out: "items | O(log n) | O(n) | O(n^2)\n10 | 3 | 10 | 100\n1000 | 9 | 1000 | 1000000\n1000000 | 19 | 1000000 | 1000000000000",
    task: 'Add a row for 1,000,000,000 items (one billion). Which column hardly changes?',
    quiz: [['You double the data and the work also doubles. What is the Big O?', ['O(1)', 'O(n)', 'O(n²)'], 1, 'Work that grows in step with the data is O(n), also called linear.'],
      ['Which is the fastest for huge data?', ['O(n²)', 'O(n)', 'O(log n)'], 2, 'O(log n) hardly grows: a million items need about 20 steps.'],
      ['A loop inside another loop, both over the same list, is usually…', ['O(1)', 'O(log n)', 'O(n²)'], 2, 'For each of n items you do n more steps: n × n.']]
  });

  add('cs-arrays-linked-lists', 'Arrays and linked lists', 14, 'array linked list data structure node pointer memory insert', {
    summary: 'The two basic ways to keep things in order: side by side, or joined like a chain.',
    intro: `<p>A <b>data structure</b> is a way to organise data so that some jobs become fast.</p>
<p>An <b>array</b> keeps items side by side in memory. The computer can jump straight to item 500. But adding an item at the front means moving all the others along.</p>
<p>A <b>linked list</b> keeps items anywhere. Each item (a <b>node</b>) stores its value and where the next one is. Adding at the front is instant, but to reach item 500 you must follow 500 links.</p>
<p>A Python <code>list</code> is an array inside. You will build a linked list yourself below.</p>`,
    ex: ['Cinema seats and a treasure hunt', '<p>An array is a row of numbered seats: you walk straight to seat 12, but squeezing someone into the start means everyone moves. A linked list is a treasure hunt: each clue tells you where the next one is.</p>'],
    points: ['Array: reading by position is O(1). Inserting at the front is O(n).', 'Linked list: inserting at the front is O(1). Reading by position is O(n).', 'A node holds a value and a link to the next node. The last link is None.', 'In real work, start with an array. Choose something else only when you have a reason.'],
    label: 'A linked list from scratch', src: String.raw`
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

class LinkedList:
    def __init__(self):
        self.head = None

    def add_front(self, value):
        self.head = Node(value, self.head)   # one step, any size

    def show(self):
        parts = []
        node = self.head
        while node:                          # follow the links
            parts.append(str(node.value))
            node = node.next
        print(" -> ".join(parts) + " -> end")

songs = LinkedList()
songs.add_front("Song C")
songs.add_front("Song B")
songs.add_front("Song A")
songs.show()

array = ["Song A", "Song B", "Song C"]
print("Jump straight to position 2:", array[2])`, out: "Song A -> Song B -> Song C -> end\nJump straight to position 2: Song C",
    task: 'Write a method count(self) that follows the links and returns how many songs there are.',
    quiz: [['Which is faster at reading item number 500?', ['Array', 'Linked list', 'Both are the same'], 0, 'Array items sit side by side, so the computer can work out exactly where item 500 is.'],
      ['What does a node in a linked list store?', ['Only a value', 'A value and a link to the next node', 'The whole list'], 1, 'The link is what joins the chain together.'],
      ['Why is adding to the front of an array slow?', ['Arrays cannot grow', 'Every other item must move along', 'It needs the internet'], 1, 'To make room at position 0, all n items shift by one place.']]
  });

  add('cs-stacks-queues', 'Stacks and queues', 12, 'stack queue lifo fifo push pop deque undo data structure', {
    summary: 'Undo buttons, back buttons and print jobs all work with one of these two simple structures.',
    intro: `<p>A <b>stack</b> is last in, first out (LIFO). You add to the top with <b>push</b> and remove from the top with <b>pop</b>.</p>
<p>A <b>queue</b> is first in, first out (FIFO). You join at the back and leave from the front.</p>
<p>They look limited, and that is the point. Because you can only touch the ends, every operation is O(1) and the code is easy to trust.</p>
<p>In Python, a normal <code>list</code> works well as a stack. For a queue, use <code>deque</code>, because removing from the front of a list is slow.</p>`,
    ex: ['Plates and a ticket line', '<p>A pile of plates is a stack: you take the plate you put down last. A line at a ticket counter is a queue: whoever came first is served first.</p>'],
    points: ['Stack: last in, first out. Used for undo, the back button and function calls.', 'Queue: first in, first out. Used for print jobs, messages and tasks waiting their turn.', 'Push, pop, join and leave are all O(1).', 'Matching brackets is the classic stack problem, and a common interview question.'],
    label: 'A bracket checker and a print queue', src: String.raw`
from collections import deque

def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)                 # push
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack                         # nothing left open

for text in ["(a + b) * [c]", "(a + b]", "((a)"]:
    print(text, "->", balanced(text))

printer = deque()
printer.append("Report")
printer.append("Photo")
printer.append("Ticket")
while printer:
    print("Printing", printer.popleft())     # first in, first out`, out: "(a + b) * [c] -> True\n(a + b] -> False\n((a) -> False\nPrinting Report\nPrinting Photo\nPrinting Ticket",
    task: 'Build an undo: push each word you "type" on a stack, then pop twice and print what is left.',
    quiz: [['Which structure fits an undo button?', ['Queue', 'Stack', 'Neither'], 1, 'Undo removes the most recent action first: last in, first out.'],
      ['Customers wait and the first to arrive is served first. That is a…', ['Stack', 'Queue', 'Tree'], 1, 'First in, first out is a queue.'],
      ['Why does the bracket checker use a stack?', ['The last bracket opened must be closed first', 'Stacks sort the brackets', 'Stacks use less electricity'], 0, 'Each closing bracket must match the most recent open one, which is on top of the stack.']]
  });

  add('cs-hash-tables', 'Hash tables: instant lookup', 13, 'hash table map dictionary set key value collision lookup', {
    summary: 'How a dictionary finds one name among a million without searching.',
    intro: `<p>A <b>hash table</b> stores pairs: a <b>key</b> and its <b>value</b>. Python calls it a dictionary, JavaScript has Map and objects, and Java has HashMap.</p>
<p>A <b>hash function</b> turns the key into a number. That number says which <b>bucket</b> (slot) to use. To find the key later, the computer works out the same number and goes straight there.</p>
<p>Sometimes two keys land in the same bucket. That is a <b>collision</b>. A simple fix is to keep a short list in each bucket.</p>
<p>On average, adding, finding and removing are all <b>O(1)</b>.</p>`,
    ex: ['Coats in a cloakroom', '<p>Suppose a cloakroom puts your coat on a hook based on the first letter of your name. When you return, the assistant goes straight to that hook. If two people share a letter, there are two coats there, and it takes one quick extra look.</p>'],
    points: ['A hash function turns any key into a bucket number, and always gives the same number for the same key.', 'Finding by key is O(1) on average. Searching a plain list is O(n).', 'Collisions are normal and are handled inside the table.', 'If you are searching the same list again and again, put it in a dictionary or a set.'],
    label: 'A tiny hash table', src: String.raw`
SIZE = 5
buckets = [[] for _ in range(SIZE)]

def bucket_for(key):
    return sum(ord(ch) for ch in key) % SIZE     # a very simple hash

def put(key, value):
    bucket = buckets[bucket_for(key)]
    for pair in bucket:
        if pair[0] == key:
            pair[1] = value
            return
    bucket.append([key, value])

def get(key):
    for k, v in buckets[bucket_for(key)]:
        if k == key:
            return v
    return None

put("Anu", "98450")
put("Ben", "91234")
put("Chitra", "90000")
put("Ben", "95555")                              # replaces the old value
print("Ben:", get("Ben"))
print("Dev:", get("Dev"))
print(buckets)

# Python's own version: count words in one pass
counts = {}
for word in "the cat and the dog and the bird".split():
    counts[word] = counts.get(word, 0) + 1
print(counts)`, out: "Ben: 95555\nDev: None\n[[], [], [['Anu', '98450'], ['Ben', '95555']], [['Chitra', '90000']], []]\n{'the': 3, 'cat': 1, 'and': 2, 'dog': 1, 'bird': 1}",
    task: 'Add three more people. Do any share a bucket? Then change SIZE to 2 and look again.',
    quiz: [['What does a hash function do?', ['Sorts the keys', 'Turns a key into a bucket number', 'Deletes old values'], 1, 'The number tells the computer exactly where to look.'],
      ['Two keys land in the same bucket. What is this called?', ['A collision', 'A crash', 'A loop'], 0, 'Collisions are expected, and the table handles them.'],
      ['You must check 10,000 names against a guest list. What is best?', ['Search the list each time', 'Put the guest list in a set or dictionary', 'Sort by length'], 1, 'Each check becomes O(1) instead of a full search.']]
  });

  add('cs-recursion', 'Recursion: functions that call themselves', 14, 'recursion base case call stack factorial fibonacci memo', {
    summary: 'Solve a big problem by solving a smaller copy of the same problem.',
    intro: `<p><b>Recursion</b> is when a function calls itself with a smaller problem. Every recursive function needs two parts:</p>
<ul><li>A <b>base case</b>: the smallest problem, answered directly. This is where it stops.</li>
<li>A <b>recursive case</b>: make the problem smaller and call yourself.</li></ul>
<p>Each call waits on the <b>call stack</b> until the smaller call answers. If you forget the base case, the stack fills up and Python stops with a <code>RecursionError</code>.</p>
<p>Recursion is natural for things that contain smaller copies of themselves, such as folders inside folders.</p>`,
    ex: ['Asking down a line', '<p>You are in a line and want to know your position. You ask the person in front, who asks the person in front of them. The first person says "1". Each person adds 1 and passes the answer back. The first person is the base case.</p>'],
    points: ['Always write the base case first.', 'Each call must move closer to the base case.', 'Calls wait on the call stack, so very deep recursion can run out of space.', 'Anything recursive can also be written with a loop. Use whichever is clearer.'],
    label: 'Counting down, and folders inside folders', src: String.raw`
def factorial(n):
    if n <= 1:                       # base case
        return 1
    return n * factorial(n - 1)      # smaller problem

print("5! =", factorial(5))

def total_size(folder):
    total = 0
    for name, item in folder.items():
        if isinstance(item, dict):   # a folder: look inside it
            total += total_size(item)
        else:                        # a file: add its size
            total += item
    return total

my_files = {
    "notes.txt": 2,
    "photos": {"beach.jpg": 40, "2026": {"party.jpg": 35}},
    "song.mp3": 8,
}
print("Total size:", total_size(my_files), "MB")`, out: "5! = 120\nTotal size: 85 MB",
    task: 'Write a recursive function count_files(folder) that returns how many files there are in total.',
    quiz: [['What happens without a base case?', ['It runs faster', 'It never stops by itself and Python raises an error', 'It returns 0'], 1, 'The call stack fills up and you get a RecursionError.'],
      ['What is the base case in factorial?', ['n <= 1', 'n - 1', 'n * n'], 0, 'When n is 1 or less, the answer is simply 1.'],
      ['Which problem suits recursion best?', ['Adding two numbers', 'Folders that contain folders', 'Printing one line'], 1, 'Each folder is a smaller copy of the same problem.']]
  });

  add('cs-search-sort', 'Searching and sorting', 16, 'binary search merge sort bubble sort algorithm sorted', {
    summary: 'The two most used jobs in computing, and the clever versions that make them fast.',
    intro: `<p><b>Linear search</b> checks every item: O(n). If the data is <b>sorted</b>, <b>binary search</b> looks at the middle and throws away half each time: O(log n).</p>
<p>Simple sorts such as <b>bubble sort</b> compare neighbours again and again: O(n²). <b>Merge sort</b> splits the list in half, sorts each half, then merges the two sorted halves: O(n log n).</p>
<p>In real code, use the built-in <code>sorted()</code>. It is fast and well tested. You learn sorting to understand <b>divide and conquer</b>, an idea used everywhere.</p>`,
    ex: ['The number guessing game', '<p>Think of a number from 1 to 100. If I guess 50 and you say "higher", half the numbers are gone in one question. Seven guesses are always enough. That is binary search.</p>'],
    points: ['Binary search only works on sorted data.', 'Binary search is O(log n). Good sorting is O(n log n).', 'Merge sort is divide and conquer: split, solve the halves, combine.', 'In real projects use the built-in sort, and tell it what to sort by with a key.'],
    label: 'Binary search and merge sort', src: String.raw`
def binary_search(items, target):
    low, high, steps = 0, len(items) - 1, 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if items[mid] == target:
            return mid, steps
        if items[mid] < target:
            low = mid + 1            # throw away the left half
        else:
            high = mid - 1           # throw away the right half
    return -1, steps

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left, right = merge_sort(items[:mid]), merge_sort(items[mid:])
    result = []
    while left and right:
        result.append(left.pop(0) if left[0] <= right[0] else right.pop(0))
    return result + left + right

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))

numbers = list(range(0, 1000000, 2))     # half a million even numbers
position, steps = binary_search(numbers, 777776)
print("Found at", position, "in", steps, "steps")

people = [("Anu", 31), ("Ben", 24), ("Chitra", 28)]
print(sorted(people, key=lambda p: p[1]))   # the everyday way`, out: "[3, 9, 10, 27, 38, 43, 82]\nFound at 388888 in 18 steps\n[('Ben', 24), ('Chitra', 28), ('Anu', 31)]",
    task: 'Search for an odd number such as 777777. What position do you get, and how many steps did it take?',
    quiz: [['What must be true before you use binary search?', ['The list is short', 'The list is sorted', 'The list has no numbers'], 1, 'Throwing away half only works if you know which side the target is on.'],
      ['About how many steps does binary search need for a million items?', ['20', '1,000', '500,000'], 0, 'Halving a million about 20 times leaves one item.'],
      ['How does merge sort work?', ['Swaps neighbours until done', 'Splits in half, sorts each half, then merges', 'Picks random items'], 1, 'It is a divide and conquer algorithm with O(n log n) work.']]
  });

  add('cs-trees', 'Trees: data with branches', 15, 'tree binary search tree bst traversal root leaf heap', {
    summary: 'Folders, web pages and database indexes are all trees. Build one and walk through it.',
    intro: `<p>A <b>tree</b> starts at a <b>root</b>. Each node can have <b>children</b>. A node with no children is a <b>leaf</b>. There is exactly one route from the root to any node.</p>
<p>In a <b>binary search tree</b> (BST), each node has up to two children: smaller values go left, larger values go right. Finding a value means going left or right at each step, so a balanced tree is O(log n).</p>
<p>If you add already sorted data, a simple BST becomes one long line and slows to O(n). Real databases use trees that <b>balance</b> themselves, such as the B-tree.</p>`,
    ex: ['A family tree of folders', '<p>Your computer starts at one main folder. Inside are folders, and inside those are more. A web page works the same way: the page contains sections, which contain paragraphs, which contain links.</p>'],
    points: ['Root at the top, leaves at the ends, one route to every node.', 'BST rule: smaller to the left, larger to the right.', 'Reading a BST in order (left, node, right) gives sorted data.', 'Balanced trees keep search at O(log n). Database indexes are built on this.'],
    label: 'A binary search tree', src: String.raw`
class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)
    return node

def in_order(node):
    if node is None:
        return []
    return in_order(node.left) + [node.value] + in_order(node.right)

def height(node):
    return 0 if node is None else 1 + max(height(node.left), height(node.right))

def build(values):
    root = None
    for v in values:
        root = insert(root, v)
    return root

mixed = build([50, 30, 70, 20, 40, 60, 80])
print("In order:", in_order(mixed))
print("Height when mixed:", height(mixed))

line = build([20, 30, 40, 50, 60, 70, 80])
print("Height when already sorted:", height(line))`, out: "In order: [20, 30, 40, 50, 60, 70, 80]\nHeight when mixed: 3\nHeight when already sorted: 7",
    task: 'Write contains(node, value) that returns True or False by going left or right.',
    quiz: [['In a BST, where does a smaller value go?', ['Left', 'Right', 'Anywhere'], 0, 'Smaller goes left and larger goes right.'],
      ['What do you get from an in-order walk of a BST?', ['Random order', 'Sorted order', 'Only the leaves'], 1, 'Left, node, right visits the values from smallest to largest.'],
      ['Why do databases use balanced trees?', ['They look nicer', 'Search stays fast even with huge data', 'They use no memory'], 1, 'Balancing stops the tree turning into a long, slow line.']]
  });

  add('cs-graphs', 'Graphs: maps, friends and networks', 16, 'graph bfs dfs shortest path dijkstra node edge network', {
    summary: 'Google Maps, friend suggestions and the internet itself are graphs. Learn to find the shortest path.',
    intro: `<p>A <b>graph</b> is a set of <b>nodes</b> joined by <b>edges</b>. Unlike a tree, it can have loops and many routes between two nodes.</p>
<p>There are two basic ways to explore one:</p>
<ul><li><b>Breadth-first search (BFS)</b> visits everything 1 step away, then 2 steps away, and so on. It uses a queue and finds the route with the fewest steps.</li>
<li><b>Depth-first search (DFS)</b> follows one route as far as it goes, then comes back. It uses a stack or recursion.</li></ul>
<p>When edges have costs, such as kilometres, <b>Dijkstra's algorithm</b> finds the cheapest route by always continuing from the nearest place so far.</p>`,
    ex: ['A metro map', '<p>Stations are nodes and tracks are edges. "Fewest stops" is a BFS question. "Shortest time", when some tracks are slower, is a Dijkstra question.</p>'],
    points: ['A graph is nodes plus edges. Edges can have a direction and a cost.', 'Remember visited nodes, or loops will keep you going forever.', 'BFS finds the fewest steps. Dijkstra finds the lowest total cost.', 'Dijkstra needs costs that are not negative.'],
    label: 'Fewest stops and shortest distance', src: String.raw`
from collections import deque
import heapq

roads = {
    "Home":   {"Park": 4, "Shop": 1},
    "Shop":   {"Home": 1, "Park": 2, "School": 7},
    "Park":   {"Home": 4, "Shop": 2, "School": 3},
    "School": {"Park": 3, "Shop": 7},
}

def fewest_stops(start, goal):
    queue, seen = deque([[start]]), {start}
    while queue:
        path = queue.popleft()
        if path[-1] == goal:
            return path
        for place in roads[path[-1]]:
            if place not in seen:
                seen.add(place)
                queue.append(path + [place])

def shortest_distance(start, goal):
    heap, done = [(0, [start])], set()
    while heap:
        km, path = heapq.heappop(heap)       # nearest so far
        place = path[-1]
        if place == goal:
            return km, path
        if place in done:
            continue
        done.add(place)
        for nxt, extra in roads[place].items():
            heapq.heappush(heap, (km + extra, path + [nxt]))

print("Fewest stops:", fewest_stops("Home", "School"))
print("Shortest distance:", shortest_distance("Home", "School"))`, out: "Fewest stops: ['Home', 'Park', 'School']\nShortest distance: (6, ['Home', 'Shop', 'Park', 'School'])",
    task: 'Add a "Library" with roads to Park (1 km) and School (1 km), in both directions. Does the shortest route change?',
    quiz: [['Which search finds the route with the fewest steps?', ['BFS', 'DFS', 'Bubble sort'], 0, 'BFS explores in rings: 1 step away, then 2, then 3.'],
      ['Why do we keep a "seen" list?', ['To sort the nodes', 'To avoid going round in circles', 'To save it to disk'], 1, 'Graphs can have loops, so we must not visit the same node forever.'],
      ['Roads have different lengths. Which algorithm finds the shortest total?', ['BFS', 'Dijkstra', 'Binary search'], 1, 'Dijkstra takes the cost of each edge into account.']]
  });

  add('cs-dynamic-programming', 'Dynamic programming: never solve it twice', 16, 'dynamic programming memoization memo cache tabulation fibonacci coin change', {
    summary: 'Save the answers to small problems, and problems that would take years finish in a blink.',
    intro: `<p>Some recursive solutions solve the same small problem thousands of times. <b>Dynamic programming</b> (DP) solves each one once and saves the answer.</p>
<ul><li><b>Memoization</b>: keep the recursion, but remember every answer in a cache.</li>
<li><b>Tabulation</b>: fill a table from the smallest problem up.</li></ul>
<p>To find a DP solution, ask three questions: What is the smaller problem? How do I combine the smaller answers? What are the simplest cases?</p>`,
    ex: ['Adding one more', '<p>Someone asks you 1+1+1+1+1. You count 5. They add "+1" and you say 6 at once. You did not start again, because you remembered the last answer. That is dynamic programming.</p>'],
    points: ['DP works when small problems repeat and the big answer is built from their answers.', 'Memoization is top-down with a cache. Tabulation is bottom-up with a table.', 'In Python, @lru_cache adds memoization in one line.', 'Choosing the biggest coin first can be wrong. DP checks every option.'],
    label: 'Fibonacci calls and the fewest coins', src: String.raw`
from functools import lru_cache

calls = 0
def slow_fib(n):
    global calls
    calls += 1
    return n if n < 2 else slow_fib(n - 1) + slow_fib(n - 2)

print("fib(20) =", slow_fib(20), "using", calls, "calls")

@lru_cache(maxsize=None)
def fast_fib(n):
    return n if n < 2 else fast_fib(n - 1) + fast_fib(n - 2)

print("fib(90) =", fast_fib(90))
print("Problems solved:", fast_fib.cache_info().misses)

def fewest_coins(coins, amount):
    best = [0] + [None] * amount              # best[a] = fewest coins for a
    for a in range(1, amount + 1):
        options = [best[a - c] for c in coins if c <= a and best[a - c] is not None]
        if options:
            best[a] = min(options) + 1
    return best[amount]

print("Coins 1, 3, 4 to make 6:", fewest_coins([1, 3, 4], 6))
print("Coins 5, 10 to make 3:", fewest_coins([5, 10], 3))`, out: "fib(20) = 6765 using 21891 calls\nfib(90) = 2880067194370816120\nProblems solved: 91\nCoins 1, 3, 4 to make 6: 2\nCoins 5, 10 to make 3: None",
    task: 'Always taking the biggest coin gives 4+1+1 for 6. How many coins did DP use, and which ones?',
    quiz: [['What is the main idea of dynamic programming?', ['Use more computers', 'Solve each small problem once and save the answer', 'Guess and check'], 1, 'Saving answers removes the repeated work.'],
      ['What does memoization mean?', ['Remembering results in a cache', 'Writing notes in the code', 'Sorting memory'], 0, 'The function checks the cache before it calculates.'],
      ['Tabulation works…', ['From the biggest problem down', 'From the smallest problem up', 'In random order'], 1, 'It fills a table starting with the simplest cases.']]
  });

  add('cs-problem-patterns', 'Interview patterns: how to solve new problems', 18, 'coding interview two pointers sliding window patterns leetcode problem solving', {
    summary: 'Most coding interview questions are a known pattern in disguise. Learn to recognise the pattern and explain your thinking.',
    intro: `<p>Strong problem solvers do not memorise answers. They follow steps:</p>
<ol><li><b>Understand</b>: repeat the problem in your own words and ask about odd cases, such as an empty list.</li>
<li><b>Example</b>: solve a small one by hand.</li>
<li><b>Simple first</b>: describe the obvious solution and its Big O.</li>
<li><b>Improve</b>: look for repeated work and a pattern that fits.</li>
<li><b>Code and test</b>: write it, then try normal, empty and extreme inputs.</li></ol>
<p>Two patterns that appear again and again: <b>two pointers</b> (move from both ends of sorted data) and <b>sliding window</b> (move a window along the data and update it, instead of starting again).</p>`,
    ex: ['Looking out of a train window', '<p>To find the best 3 km of scenery, you do not restart the journey for every 3 km. As the train moves, one new view enters the window and one old view leaves. A sliding window does the same with data.</p>'],
    points: ['Sorted data and a pair to find: try two pointers.', 'The longest or best run of neighbours: try a sliding window.', 'Seen it before, or counting: try a hash table.', 'Fewest steps: BFS. Repeated small problems: dynamic programming.', 'Speak your thinking aloud. Interviewers score the reasoning as well as the code.'],
    label: 'Two pointers and a sliding window', src: String.raw`
def pair_with_sum(numbers, target):
    """Sorted list: move in from both ends. O(n)"""
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return numbers[left], numbers[right]
        if total < target:
            left += 1
        else:
            right -= 1
    return None

def longest_unique(text):
    """Longest run with no repeated letter. O(n)"""
    last_seen, start, best = {}, 0, ""
    for i, ch in enumerate(text):
        if ch in last_seen and last_seen[ch] >= start:
            start = last_seen[ch] + 1        # slide past the repeat
        last_seen[ch] = i
        if i - start + 1 > len(best):
            best = text[start:i + 1]
    return best

print(pair_with_sum([1, 3, 4, 6, 9, 11], 13))
print(longest_unique("programming"))

# Test the odd cases too
assert pair_with_sum([], 5) is None
assert longest_unique("") == ""
assert longest_unique("aaaa") == "a"
print("All tests passed")`, out: "(4, 9)\nogram\nAll tests passed",
    task: 'Solve this one: return the largest sum of any 3 neighbours in a list. Use a sliding window, not a loop inside a loop.',
    quiz: [['What should you do first with a new problem?', ['Start typing code', 'Understand it and ask about odd cases', 'Search for the answer'], 1, 'Many wrong answers come from solving the wrong problem.'],
      ['"Find the longest run of neighbours that…" suggests which pattern?', ['Sliding window', 'Binary search', 'Recursion only'], 0, 'A window that grows and slides handles runs of neighbours in one pass.'],
      ['Which test cases matter most?', ['Only the example given', 'Normal, empty and extreme inputs', 'None, if the code looks right'], 1, 'Edge cases are where most bugs hide.']]
  });

  add('cs-project-search', 'Master project: build a search engine', 25, 'project search engine inverted index trie autocomplete ranking capstone', {
    summary: 'Put it all together: hash tables, trees, sorting and Big O, in one small search engine with autocomplete.',
    intro: `<p>This project uses most of what you have learned:</p>
<ul><li>An <b>inverted index</b>: a hash table from each word to the pages that contain it. Searching no longer reads every page.</li>
<li><b>Ranking</b>: sort the results by a score, best first.</li>
<li>A <b>trie</b> (say "try"): a tree of letters that finds every word starting with "py" without checking all words.</li></ul>
<p>Read the code once, run it, then do the challenges. Being able to build, explain and extend something like this is what separates knowing a topic from mastering it.</p>`,
    ex: ['The index at the back of a book', '<p>To find "loops" in a textbook, you do not read all 600 pages. You open the index, find the word, and see the page numbers. A search engine builds that index for the whole web.</p>'],
    points: ['Do the slow work once, while building the index, so every search is fast.', 'An inverted index maps word → pages. It is the heart of real search engines.', 'A trie finds words by their beginning, in time that depends on the word length and not on the number of words.', 'Mastery comes from practice: finish the challenges, then build your own version from an empty file.'],
    label: 'A small search engine', src: String.raw`
import re

pages = {
    "Python basics": "Python is easy to read. Learn Python variables and types.",
    "Web basics": "HTML gives a page structure. CSS gives it style.",
    "Data science": "Data science uses Python and maths to learn from data.",
    "Pythagoras": "A theorem about triangles that every student learns.",
}

def words_in(text):
    return re.findall(r"[a-z]+", text.lower())

index, trie = {}, {}
for title, text in pages.items():
    for word in words_in(title + " " + text):
        index.setdefault(word, {})
        index[word][title] = index[word].get(title, 0) + 1
        node = trie
        for ch in word:
            node = node.setdefault(ch, {})
        node["end"] = word

def search(query):
    scores = {}
    for word in words_in(query):
        for title, count in index.get(word, {}).items():
            scores[title] = scores.get(title, 0) + count
    return sorted(scores.items(), key=lambda item: (-item[1], item[0]))

def suggest(prefix):
    node = trie
    for ch in prefix.lower():
        if ch not in node:
            return []
        node = node[ch]
    found = []
    def walk(n):
        for key in sorted(n):
            if key == "end":
                found.append(n["end"])
            else:
                walk(n[key])
    walk(node)
    return sorted(found)

print("Search 'python data':")
for title, score in search("python data"):
    print(" ", score, title)
print("Suggest 'py':", suggest("py"))
print("Search 'zebra':", search("zebra"))`, out: "Search 'python data':\n  4 Data science\n  3 Python basics\nSuggest 'py': ['pythagoras', 'python']\nSearch 'zebra': []",
    task: 'Challenges: (1) make a word in the title count 3 times more, (2) ignore common words such as "is" and "a", (3) show the text around the first match.',
    quiz: [['What does an inverted index store?', ['Page → its text', 'Word → the pages that contain it', 'A list of websites to block'], 1, 'Looking up a word gives the pages at once, with no need to read them all.'],
      ['What is a trie good at?', ['Finding all words with the same beginning', 'Multiplying numbers', 'Drawing maps'], 0, 'Each letter is one step down the tree, which makes autocomplete fast.'],
      ['Why build the index before anyone searches?', ['To do the slow work once', 'To use more memory for fun', 'Because the code needs a name'], 0, 'One slow job at the start makes every later search quick.']]
  });
})();
