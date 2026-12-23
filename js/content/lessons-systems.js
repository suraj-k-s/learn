// Systems and speed path: C, C++, Java and Go, two lessons each (8 lessons).
// Code is kept in String.raw so backslashes such as \n stay exactly as written.
// Every "Output" was produced by a real compiler (tests/check-compiled.mjs runs them on Compiler Explorer).
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }

  // ---------- C ----------
  var cBasics = D(String.raw`
#include <stdio.h>

// A function: return type, name, and typed inputs
int square(int n) {
    return n * n;
}

int main(void) {
    int age = 22;          // whole number
    double price = 49.5;   // decimal number
    char grade = 'A';      // one character
    char name[] = "Riya";  // text is an array of characters

    printf("%s is %d years old\n", name, age);
    printf("Price: %.2f, grade: %c\n", price, grade);
    printf("7 squared is %d\n", square(7));
    printf("7 / 2 = %d, but 7 / 2.0 = %.1f\n", 7 / 2, 7 / 2.0);

    int marks[5] = {72, 85, 90, 64, 79};
    int total = 0;
    for (int i = 0; i < 5; i++) {
        total += marks[i];
    }
    printf("Total: %d, average: %.1f\n", total, total / 5.0);
    return 0;
}`);

  var cPointers = D(String.raw`
#include <stdio.h>
#include <stdlib.h>

void double_it(int *n) {   // receives an address
    *n = *n * 2;           // changes the value at that address
}

int main(void) {
    int score = 21;
    int *p = &score;       // p holds the address of score

    printf("score = %d\n", score);
    printf("*p = %d (the value p points to)\n", *p);

    double_it(&score);     // pass the address, not a copy
    printf("After double_it: %d\n", score);

    // Ask for memory for 3 ints while the program runs
    int *marks = malloc(3 * sizeof(int));
    if (marks == NULL) {
        return 1;          // no memory available
    }
    marks[0] = 70;
    marks[1] = 85;
    marks[2] = 92;
    printf("Second mark: %d\n", marks[1]);
    free(marks);           // give the memory back
    return 0;
}`);

  // ---------- C++ ----------
  var cppBasics = D(String.raw`
#include <iostream>
#include <string>
#include <vector>

// The & means "use the original, do not copy it". const means "do not change it".
void greet(const std::string &name) {
    std::cout << "Hello, " << name << "!\n";
}

int main() {
    std::string name = "Riya";
    greet(name);
    std::cout << name << " has " << name.size() << " letters\n";

    std::vector<int> marks = {72, 85, 90};
    marks.push_back(64);   // the list grows
    marks.push_back(79);

    double total = 0;
    for (int m : marks) {  // visit every mark
        total += m;
    }
    std::cout << marks.size() << " marks, average " << total / marks.size() << "\n";
    return 0;
}`);

  var cppClasses = D(String.raw`
#include <algorithm>
#include <iostream>
#include <map>
#include <string>
#include <vector>

class Account {
private:
    std::string owner;
    double balance;  // hidden: only the class can change it

public:
    // Constructor: runs when an account is created and sets the starting values
    Account(std::string name, double start) : owner(name), balance(start) {}

    bool withdraw(double amount) {
        if (amount > balance) {
            return false;  // the class protects its own data
        }
        balance -= amount;
        return true;
    }

    void show() const {
        std::cout << owner << ": Rs " << balance << "\n";
    }
};

int main() {
    Account riya("Riya", 500);
    riya.withdraw(200);
    if (!riya.withdraw(1000)) {
        std::cout << "Not enough money\n";
    }
    riya.show();

    // The standard library: sort a list, count with a map
    std::vector<int> marks = {72, 85, 90, 64, 79};
    std::sort(marks.begin(), marks.end());
    std::cout << "Lowest " << marks.front() << ", highest " << marks.back() << "\n";

    std::map<std::string, int> votes;
    for (std::string fruit : {"mango", "apple", "mango"}) {
        votes[fruit]++;
    }
    for (const auto &[fruit, count] : votes) {
        std::cout << fruit << ": " << count << "\n";
    }
    return 0;
}`);

  // ---------- Java ----------
  var javaBasics = D(String.raw`
import java.util.ArrayList;

class Main {
    static boolean isPass(int mark) {
        return mark >= 35;
    }

    public static void main(String[] args) {
        String name = "Riya";
        int age = 22;
        double fee = 1499.50;
        System.out.println(name + " is " + age + " years old");
        System.out.printf("Course fee: %.2f%n", fee);

        int[] marks = {72, 85, 90, 64, 30};
        int passed = 0;
        for (int m : marks) {
            if (isPass(m)) {
                passed++;
            }
        }
        System.out.println(passed + " of " + marks.length + " passed");

        ArrayList<String> skills = new ArrayList<>();  // a list that grows
        skills.add("Java");
        skills.add("SQL");
        System.out.println("Skills: " + skills);
    }
}`);

  var javaOop = D(String.raw`
class Account {
    private String owner;
    protected double balance;

    Account(String owner, double balance) {  // constructor
        this.owner = owner;
        this.balance = balance;
    }

    boolean withdraw(double amount) {
        if (amount > balance) {
            return false;
        }
        balance -= amount;
        return true;
    }

    String summary() {
        return owner + ": Rs " + balance;
    }
}

class SavingsAccount extends Account {  // builds on Account
    private double rate;

    SavingsAccount(String owner, double balance, double rate) {
        super(owner, balance);  // run Account's constructor first
        this.rate = rate;
    }

    void addInterest() {
        balance += balance * rate / 100;
    }

    @Override
    String summary() {  // replaces the parent's version
        return super.summary() + " (savings, " + rate + "%)";
    }
}

class Main {
    public static void main(String[] args) {
        Account a = new Account("Riya", 500);
        a.withdraw(200);
        System.out.println(a.summary());

        SavingsAccount s = new SavingsAccount("Anu", 1000, 5);
        s.addInterest();
        System.out.println(s.summary());
        System.out.println(s.withdraw(5000) ? "Done" : "Not enough money");
    }
}`);

  // ---------- Go ----------
  var goBasics = D(String.raw`
package main

import (
    "errors"
    "fmt"
)

// Functions can return two values: a result and an error
func average(marks []int) (float64, error) {
    if len(marks) == 0 {
        return 0, errors.New("no marks given")
    }
    total := 0
    for _, m := range marks {
        total += m
    }
    return float64(total) / float64(len(marks)), nil
}

func main() {
    name := "Riya" // := makes a variable; Go works out the type
    marks := []int{72, 85, 90}
    marks = append(marks, 64, 79) // the slice grows

    avg, err := average(marks)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Printf("%s: %d marks, average %.1f\n", name, len(marks), avg)

    _, err = average([]int{})
    fmt.Println("Empty list:", err)

    students := map[string]int{"Kochi": 2, "Chennai": 2}
    students["Mumbai"] = 1
    fmt.Println("Students in Kochi:", students["Kochi"])

    for i := 3; i > 0; i-- { // Go's only loop is for
        fmt.Println("Countdown", i)
    }
}`);

  var goTasks = D(String.raw`
package main

import (
    "fmt"
    "time"
)

// Pretend to download a file: a bigger number takes longer
func download(name string, size int, done chan string) {
    time.Sleep(time.Duration(size) * 100 * time.Millisecond)
    done <- name + " finished" // send a message into the channel
}

func main() {
    start := time.Now()
    done := make(chan string)

    go download("photo.jpg", 3, done) // all three start at once
    go download("song.mp3", 1, done)
    go download("video.mp4", 5, done)

    for i := 0; i < 3; i++ {
        fmt.Println(<-done) // wait for the next message
    }
    fmt.Println("All done in about", time.Since(start).Round(100*time.Millisecond))
}`);

  var goServer = D(String.raw`
package main

import (
    "fmt"
    "net/http"
)

func main() {
    http.HandleFunc("/hello", func(w http.ResponseWriter, r *http.Request) {
        name := r.URL.Query().Get("name")
        if name == "" {
            name = "friend"
        }
        fmt.Fprintf(w, "Hello, %s!\n", name)
    })
    fmt.Println("Listening on http://localhost:8080")
    http.ListenAndServe(":8080", nil) // every visitor gets its own goroutine
}`);

  TP.lessons.push(
    {
      id: 'c-basics', topic: 'c', title: 'C basics: close to the machine', minutes: 15, tags: 'c language printf types int double char array compiler gcc',
      summary: 'C is small and fast. You choose the exact type of every variable, and a compiler turns your code into instructions the processor runs directly.',
      intro: `<p><b>C</b> was created in 1972 to write the Unix operating system. Today it runs inside Linux, the core of Windows, Wi-Fi routers, cars and washing machines. It is fast because there is almost nothing between your code and the processor.</p>
<p>How a C program runs:</p>
<ol><li>You write a file such as <code>marks.c</code>.</li>
<li>A <b>compiler</b> (GCC or Clang, both free) checks it and turns it into a program made of machine code: <code>gcc marks.c -o marks</code></li>
<li>You run that program: <code>./marks</code>. No interpreter is needed, which is part of why it is fast.</li></ol>
<p>New compared with Python or JavaScript:</p>
<ul><li>Every variable has a fixed <b>type</b>: <code>int</code> (whole number), <code>double</code> (decimal), <code>char</code> (one character).</li>
<li>Statements end with <code>;</code>, blocks use <code>{ }</code>, and the program starts in <code>main()</code>.</li>
<li><code>printf</code> prints with placeholders: <code>%d</code> for an int, <code>%.2f</code> for a decimal with 2 places, <code>%s</code> for text, <code>%c</code> for a character, and <code>\\n</code> for a new line.</li>
<li>Text is an <b>array</b> of characters. Arrays have a fixed size, and C will not stop you reading past the end, so be careful.</li></ul>`,
      example: { title: 'A manual car', html: `<p>Python is an automatic car: easy, and it makes many choices for you. C is a manual car: you choose every gear yourself. It takes more skill, but you get full control and the most speed, and you learn how the engine really works.</p>` },
      points: [
        'Every variable has a type, and the type never changes.',
        'Dividing two whole numbers drops the decimal: <code>7 / 2</code> is 3. Write <code>7 / 2.0</code> to get 3.5.',
        'Compile first (<code>gcc file.c -o name</code>), then run the program you made.'
      ],
      code: [{ lang: 'c', label: 'C', src: cBasics, out: 'Riya is 22 years old\nPrice: 49.50, grade: A\n7 squared is 49\n7 / 2 = 3, but 7 / 2.0 = 3.5\nTotal: 390, average: 78.0' }],
      tryit: { external: 'c', task: 'Add a sixth mark (change the array size and the loop to 6), then print the highest mark: keep a variable best and update it inside the loop.' },
      quiz: [
        { q: 'What does a compiler do?', options: ['Turns your code into a program the processor can run', 'Draws the screen', 'Stores data online', 'Checks your spelling in comments'], answer: 0, why: 'C is compiled to machine code before it runs.' },
        { q: 'In C, what is 7 / 2?', options: ['3.5', '3', '4', 'An error'], answer: 1, why: 'Two ints give an int: the decimal part is dropped.' },
        { q: 'Which placeholder prints a whole number with printf?', options: ['%s', '%d', '%c', '%f'], answer: 1, why: '%d is for int; %s is text, %c a character, %f a decimal.' }
      ]
    },
    {
      id: 'c-pointers', topic: 'c', title: 'Memory and pointers in C', minutes: 15, tags: 'c pointers memory address malloc free reference dereference',
      summary: 'Every variable lives at an address in memory. A pointer holds an address, which lets functions change your data and lets you manage memory yourself.',
      intro: `<p>Memory (RAM) is like a very long street of numbered houses. Each variable lives in a house with an <b>address</b>.</p>
<ul><li><code>&amp;score</code> means "the address of score".</li>
<li>A <b>pointer</b> is a variable that stores an address: <code>int *p = &amp;score;</code> reads as "p points to score".</li>
<li><code>*p</code> means "the value at that address". Changing <code>*p</code> changes score itself.</li>
<li>Functions receive <b>copies</b> of their inputs. To let a function change your variable, pass its address.</li>
<li><code>malloc</code> asks for memory while the program runs, and <code>free</code> gives it back. Forget <code>free</code> and memory slowly runs out (a <b>leak</b>). Use memory after freeing it and the program may crash.</li></ul>
<p>Python, Java and Go manage memory for you with a <b>garbage collector</b>. C trusts you to do it, which is why it is fast, and why memory mistakes in C cause many security bugs.</p>`,
      example: { title: 'A house address', html: `<p>Your friend's house is the value. A slip of paper with its address is a pointer. Give a courier the slip and they can deliver to the real house: the value changes. Give them a photo of the house instead (a copy) and nothing at the real house changes.</p>` },
      points: [
        '<code>&amp;x</code> is the address of x. <code>*p</code> is the value p points to.',
        'Pass an address when a function must change your variable.',
        'Every <code>malloc</code> needs a matching <code>free</code>.'
      ],
      code: [{ lang: 'c', label: 'C', src: cPointers, out: 'score = 21\n*p = 21 (the value p points to)\nAfter double_it: 42\nSecond mark: 85' }],
      tryit: { external: 'c', task: 'Write a function void swap(int *a, int *b) that swaps two numbers. Make int x = 1, y = 2;, call swap(&x, &y) and print both.' },
      quiz: [
        { q: 'If int x = 5; and int *p = &x;, what is *p?', options: ['The address of x', '5', '0', 'p'], answer: 1, why: '*p follows the address and gives the value stored there.' },
        { q: 'Why does double_it take an address instead of a plain int?', options: ['Addresses are faster to type', 'Functions get copies; the address lets it change the original', 'C has no int', 'To save memory'], answer: 1, why: 'With a copy, only the copy would change.' },
        { q: 'What should follow every malloc?', options: ['Another malloc', 'printf', 'free, when you are done with the memory', 'Nothing'], answer: 2, why: 'free returns the memory; otherwise it leaks.' }
      ]
    },
    {
      id: 'cpp-basics', topic: 'cpp', title: 'C++ basics: C with superpowers', minutes: 15, tags: 'c++ cpp cout string vector reference auto range for',
      summary: 'C++ keeps the speed of C and adds easier, safer tools: real text strings, lists that grow, references and much more.',
      intro: `<p><b>C++</b> was created in 1985 by Bjarne Stroustrup as "C with classes". Game engines, web browsers such as Chrome, databases, trading systems and the fast core of AI libraries are written in it. Almost all C code also works in C++.</p>
<p>New tools you get:</p>
<ul><li><code>std::cout &lt;&lt; "Hi";</code> prints, and works out the types for you (no %d needed).</li>
<li><code>std::string</code> is real text: join with <code>+</code>, get the length with <code>.size()</code>.</li>
<li><code>std::vector&lt;int&gt;</code> is a list that grows with <code>.push_back()</code>.</li>
<li>A range loop visits every item: <code>for (int m : marks)</code>.</li>
<li>A <b>reference</b> (<code>&amp;</code>) is another name for the same variable: like a pointer, without the <code>*</code> fuss.</li>
<li><code>std::</code> is the family name of the <b>standard library</b>, the toolbox that comes with C++.</li></ul>
<p>Compile and run: <code>g++ main.cpp -o main</code>, then <code>./main</code>.</p>`,
      example: { title: 'Knife and kitchen', html: `<p>C is one very sharp knife: simple, fast, and dangerous if you are careless. C++ is a full kitchen: the same sharp knife, plus a peeler, a grater and a mixer, so you rarely have to do things the hard way.</p>` },
      points: [
        'Use <code>std::string</code> and <code>std::vector</code> instead of raw C arrays.',
        '<code>const std::string &amp;</code> passes the original without copying and promises not to change it.',
        'C++ is compiled like C, so it is just as fast.'
      ],
      code: [{ lang: 'cpp', label: 'C++', src: cppBasics, out: 'Hello, Riya!\nRiya has 4 letters\n5 marks, average 78' }],
      tryit: { external: 'cpp', task: 'Use your own name and marks. Then print the highest mark: make int best = marks[0]; and update it inside the loop.' },
      quiz: [
        { q: 'What can std::vector do that a plain C array cannot?', options: ['Grow with push_back', 'Hold numbers', 'Be printed', 'Be compiled'], answer: 0, why: 'A vector resizes itself; a C array has a fixed size.' },
        { q: 'What does std::cout << do?', options: ['Reads a file', 'Prints to the screen', 'Deletes a variable', 'Sorts a list'], answer: 1, why: 'cout is the standard output stream.' },
        { q: 'Why does greet take const std::string &name?', options: ['To copy the name twice', 'To use the original without copying, and promise not to change it', 'Because names must be constant', 'It is required for main'], answer: 1, why: 'A const reference avoids a copy and protects the original.' }
      ]
    },
    {
      id: 'cpp-classes-stl', topic: 'cpp', title: 'Classes and the C++ toolbox', minutes: 15, tags: 'c++ class object constructor private public encapsulation stl sort map',
      summary: 'A class bundles data with the functions that use it. The standard library adds ready-made tools for sorting, searching and counting.',
      intro: `<p>Big programs stay organised by grouping data with the code that uses it.</p>
<ul><li>A <b>class</b> is a blueprint, such as Account. An <b>object</b> is one thing made from it, such as Riya's account.</li>
<li><b>Members</b>: data (owner, balance) and <b>methods</b>, functions that belong to the class (withdraw, show).</li>
<li><code>private</code> data can only be changed by the class's own methods; <code>public</code> methods are what everyone may use. This is <b>encapsulation</b>: nobody can set a balance to minus 1,000 by mistake.</li>
<li>A <b>constructor</b> runs when an object is created and sets its starting values.</li></ul>
<p>The <b>standard library</b> (often called the STL) gives you tested tools: <code>std::sort</code>, <code>std::map</code> (keys and values, like a Python dictionary, kept in sorted order) and many more. They are used everywhere in coding interviews and competitive programming.</p>
<p>Objects also clean up after themselves when they are no longer needed, so modern C++ rarely needs <code>malloc</code> and <code>free</code>.</p>`,
      example: { title: 'A bank locker', html: `<p>You cannot reach into the bank's vault and change your balance. You ask the cashier (a public method), who checks the rules first. The vault is private data; the cashier is the method that protects it.</p>` },
      points: [
        'Class = blueprint, object = one thing built from it.',
        'Keep data <code>private</code>; change it only through <code>public</code> methods that check the rules.',
        'Reach for the standard library first: <code>std::sort</code>, <code>std::map</code>, <code>std::vector</code>.'
      ],
      code: [{ lang: 'cpp', label: 'C++', src: cppClasses, out: 'Not enough money\nRiya: Rs 300\nLowest 64, highest 90\napple: 1\nmango: 2' }],
      tryit: { external: 'cpp', task: 'Add a deposit(double amount) method that refuses amounts of 0 or less, and use it. Then add "banana" twice to the votes and run it again.' },
      quiz: [
        { q: 'What is a class?', options: ['A blueprint that bundles data with the functions that use it', 'A kind of loop', 'A compiler setting', 'A file name'], answer: 0, why: 'Objects are built from classes.' },
        { q: 'Why is balance private?', options: ['To hide it from the compiler', 'So only the class\'s own methods can change it, keeping it valid', 'Private data is faster', 'It is a C++ rule for numbers'], answer: 1, why: 'Encapsulation protects data from careless changes.' },
        { q: 'What does std::map store?', options: ['Only numbers', 'Key and value pairs, sorted by key', 'Pictures', 'Functions'], answer: 1, why: 'That is why apple prints before mango.' }
      ]
    },
    {
      id: 'java-basics', topic: 'java', title: 'Java basics: write once, run anywhere', minutes: 15, tags: 'java jvm bytecode main class string arraylist garbage collector',
      summary: 'Java is compiled into bytecode that runs on any machine with a Java Virtual Machine. It is strict, readable and used across large companies.',
      intro: `<p><b>Java</b> appeared in 1995. Bank systems, government services, big company back ends and many Android apps are built with it, so Java jobs are everywhere.</p>
<p>How it runs:</p>
<ol><li><code>javac Main.java</code> compiles your code into <b>bytecode</b> (<code>Main.class</code>).</li>
<li><code>java Main</code> runs that bytecode on the <b>Java Virtual Machine (JVM)</b>. The same file runs on Windows, Mac and Linux: "write once, run anywhere".</li></ol>
<p>What to notice:</p>
<ul><li>All code lives inside a <b>class</b>. The program starts at <code>public static void main(String[] args)</code>. It looks long; the next lesson explains each word.</li>
<li>Types are strict: <code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code> and <code>String</code> (capital S, because it is a class).</li>
<li>Arrays have a fixed size (<code>int[]</code>); <code>ArrayList</code> grows.</li>
<li>A <b>garbage collector</b> frees memory you no longer use, so there is no <code>free()</code> as in C.</li></ul>`,
      example: { title: 'A universal charger', html: `<p>A C program is like a charger made for one country's sockets. Java brings its own adaptor (the JVM): build your program once, and it plugs into Windows, Mac or Linux.</p>` },
      points: [
        'Every Java program starts at <code>main</code>, inside a class.',
        '<code>System.out.println</code> prints a line; <code>+</code> joins text and values.',
        'Use <code>ArrayList</code> when a list must grow.'
      ],
      code: [{ lang: 'java', label: 'Java', src: javaBasics, out: 'Riya is 22 years old\nCourse fee: 1499.50\n4 of 5 passed\nSkills: [Java, SQL]' }],
      tryit: { external: 'java', task: 'Change the pass mark to 40 and see how many pass. Then add a third skill and print how many skills there are with skills.size().' },
      quiz: [
        { q: 'What runs Java bytecode?', options: ['The browser', 'The Java Virtual Machine (JVM)', 'The database', 'The keyboard'], answer: 1, why: 'The JVM is why the same program runs on any operating system.' },
        { q: 'Where does a Java program start?', options: ['At the first line of the file', 'At public static void main(String[] args)', 'At the last class', 'At import'], answer: 1, why: 'main is the entry point.' },
        { q: 'Who frees memory you no longer need in Java?', options: ['You, with free()', 'The garbage collector', 'Nobody, it is never freed', 'The compiler'], answer: 1, why: 'Java cleans up unused objects for you.' }
      ]
    },
    {
      id: 'java-oop', topic: 'java', title: 'Classes and objects in Java', minutes: 15, tags: 'java oop class object new constructor inheritance extends override encapsulation',
      summary: 'Java is built around objects. A class is a blueprint, objects are made from it with new, and inheritance lets one class build on another.',
      intro: `<p>Now the words in <code>public static void main(String[] args)</code> make sense: <b>public</b> means anyone may call it, <b>static</b> means it belongs to the class rather than to one object, <b>void</b> means it returns nothing, and <code>args</code> holds any words typed after the program's name.</p>
<ul><li>A <b>class</b> has <b>fields</b> (data) and <b>methods</b> (actions). <code>new Account("Riya", 500)</code> creates an <b>object</b>.</li>
<li>The <b>constructor</b> sets the starting values. <code>this.owner</code> means "this object's owner".</li>
<li><code>private</code> fields can only be used inside the class (encapsulation, as in C++). <code>protected</code> also lets child classes use them.</li>
<li><b>Inheritance</b>: <code>class SavingsAccount extends Account</code> gets everything Account has and adds more. <code>super(...)</code> runs the parent's constructor.</li>
<li><code>@Override</code> marks a method that replaces the parent's version.</li></ul>
<p>Thinking in objects like this is called <b>object-oriented programming</b> (OOP). Kotlin, C#, Swift and Dart all use the same ideas.</p>`,
      example: { title: 'Vehicle blueprints', html: `<p>A "Vehicle" blueprint says every vehicle has wheels and can move. A "Bus" blueprint extends it: everything a vehicle has, plus seats for 50 people and a ticket machine. Each real bus on the road is an object built from that blueprint.</p>` },
      points: [
        '<code>new</code> builds an object from a class; the constructor sets it up.',
        '<code>extends</code> reuses a class and adds to it; <code>super</code> reaches the parent.',
        '<code>@Override</code> replaces a parent method with a better one for the child.'
      ],
      code: [{ lang: 'java', label: 'Java', src: javaOop, out: 'Riya: Rs 300.0\nAnu: Rs 1050.0 (savings, 5.0%)\nNot enough money' }],
      tryit: { external: 'java', task: 'Add a deposit(double amount) method to Account that ignores amounts of 0 or less, and use it on both accounts. Then print each summary again.' },
      quiz: [
        { q: 'What does new Account("Riya", 500) do?', options: ['Deletes an account', 'Creates an object from the Account class', 'Prints the account', 'Compiles the code'], answer: 1, why: 'new builds an object and runs its constructor.' },
        { q: 'What does extends mean?', options: ['Makes the code longer', 'The new class builds on another, reusing its fields and methods', 'Adds a loop', 'Imports a library'], answer: 1, why: 'SavingsAccount gets everything Account has.' },
        { q: 'What does @Override show?', options: ['This method replaces the parent class\'s version', 'The method is private', 'The method is slow', 'It is a comment'], answer: 0, why: 'The compiler also checks that a parent method with that name exists.' }
      ]
    },
    {
      id: 'go-basics', topic: 'go', title: 'Go basics: simple and fast', minutes: 15, tags: 'go golang slice map error multiple return values for loop',
      summary: 'Go is a small, clean language from Google for servers and tools. It compiles to one fast program and reads almost like plain steps.',
      intro: `<p><b>Go</b> (also called Golang) was made at Google in 2009. One of its designers, Ken Thompson, also helped create Unix. Docker and Kubernetes, the tools that run much of the cloud, are written in Go.</p>
<ul><li>Every program starts with <code>package main</code> and runs <code>func main()</code>.</li>
<li><code>name := "Riya"</code> creates a variable; Go works out the type. Unused variables are an error, which keeps code tidy.</li>
<li>There is only one loop keyword: <code>for</code>. It also does the job of while.</li>
<li><b>Slices</b> (<code>[]int</code>) are lists that grow with <code>append</code>. <b>Maps</b> hold keys and values.</li>
<li>Functions can return several values, usually a result and an <b>error</b>. You check errors with <code>if err != nil</code> instead of using exceptions.</li></ul>
<p>Run code with <code>go run main.go</code>. <code>go build</code> makes one program file you can copy straight to a server.</p>`,
      example: { title: 'A well-run kitchen', html: `<p>Go is a kitchen with only a few tools, each with one clear job, and a rule that every dish is checked before it leaves. Fewer choices means anyone can walk in and understand how the kitchen works.</p>` },
      points: [
        '<code>:=</code> makes a variable; <code>for</code> is the only loop.',
        'Return an error as a second value and check it with <code>if err != nil</code>.',
        'Slices grow with <code>append</code>; maps store keys and values.'
      ],
      code: [{ lang: 'go', label: 'Go', src: goBasics, out: 'Riya: 5 marks, average 78.0\nEmpty list: no marks given\nStudents in Kochi: 2\nCountdown 3\nCountdown 2\nCountdown 1' }],
      tryit: { external: 'go', task: 'Write func highest(marks []int) int and print the highest mark. Then add a variable you never use and read the error Go gives you.' },
      quiz: [
        { q: 'How many loop keywords does Go have?', options: ['One: for', 'Three: for, while and do', 'None', 'Two: for and loop'], answer: 0, why: 'for covers every kind of loop in Go.' },
        { q: 'How does Go usually report that something went wrong?', options: ['By crashing', 'By returning an error value you check with if err != nil', 'By printing in red', 'It never reports errors'], answer: 1, why: 'Errors are ordinary values in Go.' },
        { q: 'What does append do to a slice?', options: ['Sorts it', 'Adds items to the end', 'Deletes it', 'Prints it'], answer: 1, why: 'append returns the slice with the new items added.' }
      ]
    },
    {
      id: 'go-concurrency', topic: 'go', title: 'Go: doing many things at once', minutes: 15, tags: 'go goroutine channel concurrency server net http parallel',
      summary: 'Servers handle thousands of users at the same time. Go makes this easy with goroutines (light, cheap tasks) and channels (pipes that carry results between them).',
      intro: `<p><b>Concurrency</b> means several jobs are in progress at the same time. A server talks to many users at once; an app downloads three files at once instead of one after another.</p>
<ul><li>A <b>goroutine</b> is a function running alongside the rest of the program. Just write <code>go</code> before the call. They are so cheap that a program can run thousands of them.</li>
<li>A <b>channel</b> is a pipe between goroutines: <code>done := make(chan string)</code>. Send with <code>done &lt;- "finished"</code>, receive with <code>msg := &lt;-done</code>.</li>
<li>Receiving waits until a message arrives, which keeps goroutines in step without extra code.</li></ul>
<p>In the example, three downloads take 0.3, 0.1 and 0.5 seconds. One after another that is 0.9 seconds; at the same time, it takes as long as the slowest, about 0.5 seconds.</p>
<p>Go's built-in <code>net/http</code> package makes a web server in a few lines, and it gives every visitor their own goroutine. That is a big reason Go is popular for back ends.</p>`,
      example: { title: 'Cooking a meal', html: `<p>You put the rice on, start the dal, and chop the salad while both cook. Each dish is a goroutine. The timer that rings when a dish is ready is the channel: you only stop and serve when it tells you something is done.</p>` },
      points: [
        '<code>go doWork()</code> starts a goroutine that runs alongside your code.',
        'Channels carry values between goroutines; receiving waits for the next value.',
        'Jobs running together finish in about the time of the slowest one.'
      ],
      code: [
        { lang: 'go', label: 'Go: three downloads at once', src: goTasks, out: 'song.mp3 finished\nphoto.jpg finished\nvideo.mp4 finished\nAll done in about 500ms' },
        { lang: 'go', label: 'Go: a small web server', src: goServer, outLabel: 'What a browser gets from localhost:8080/hello?name=Riya', out: 'Hello, Riya!' }
      ],
      tryit: { external: 'go', task: 'Run the downloads example in the Go Playground. Add a fourth download, "notes.pdf" with size 2, and wait for 4 messages. Guess the order before you press Run.' },
      quiz: [
        { q: 'What does writing go before a function call do?', options: ['Runs it as a goroutine, alongside the rest of the program', 'Deletes it', 'Runs it twice', 'Makes it a server'], answer: 0, why: 'The call starts and the program carries on at once.' },
        { q: 'What is a channel for?', options: ['Watching videos', 'Passing values safely between goroutines', 'Storing files', 'Naming variables'], answer: 1, why: 'Send with ch <- value and receive with <-ch.' },
        { q: 'Downloads of 0.3, 0.1 and 0.5 seconds run at the same time. About how long does it take altogether?', options: ['0.9 seconds', '0.5 seconds', '0.1 seconds', '1.5 seconds'], answer: 1, why: 'They overlap, so the total is about the slowest one.' }
      ]
    }
  );
})();
