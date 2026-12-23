// Advanced and Master lessons for the Systems path (6), plus C#, PHP, Rust, Ruby and R (2 each).
// Every "Output" comes from a real compiler or interpreter: see tests/check-compiled.mjs.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function add(topic, id, title, minutes, tags, o) {
    TP.lessons.push({
      id: id, topic: topic, title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: [{ lang: topic, label: o.label, src: D(o.src), out: o.out }],
      tryit: { external: topic, task: o.task },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  // ---------- Systems: advanced ----------
  add('cpp', 'cpp-modern-memory', 'Modern C++: memory without tears', 17, 'raii smart pointer unique_ptr shared_ptr move semantics destructor leak sanitizer modern', {
    summary: 'Let objects clean up after themselves. In good modern C++, you hardly ever write new and delete.',
    intro: `<p>In C, you must give back every piece of memory yourself. If you forget it, memory <b>leaks</b>. If you do it twice, the program may crash or become unsafe.</p>
<p>C++ has a beautiful answer, with the ugly name <b>RAII</b>: an object gets something in its <b>constructor</b> and gives it back in its <b>destructor</b>. The destructor runs <b>automatically</b> at the closing brace, even if an error happens.</p>
<ul><li><code>std::unique_ptr</code>: exactly <b>one owner</b>. This is your normal choice.</li>
<li><code>std::shared_ptr</code>: several owners. The last one switches off the light.</li>
<li><code>std::move</code>: hands over the ownership instead of copying.</li></ul>
<p>It works not only for memory, but also for files, locks and network connections.</p>`,
    ex: ['A hotel key card', '<p>With the card in the holder, the light is on. You leave the room, take the card, and everything goes off, even if you run out in a hurry. Nobody has to remember the light switch. The destructor is this card holder.</p>'],
    points: ['Prefer std::vector and std::string. They already do all of this inside.', 'A function that only looks takes a reference: const T&. No pointer needed.', 'Two shared_ptr that point at each other are never freed. Break the circle with std::weak_ptr.', 'Let the tools search: compile with -fsanitize=address,undefined.', 'The ' + A('https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines', 'C++ Core Guidelines') + ' collect good rules.'],
    label: 'Who owns it, and when is it freed?', out: "1. One owner\n  + song\n  playing song\n  - song\n2. Hand it over\n  + intro\n  a is empty now, list has 1\n3. An error in the middle\n  + risky\n  - risky\n  caught: disk full\n4. Shared\n  + cover\n  owners: 2\n  owners: 1\n5. The end of main\n  - cover\n  - intro", src: String.raw`
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>

struct Track {
    std::string name;
    explicit Track(std::string n) : name(std::move(n)) { std::cout << "  + " << name << '\n'; }
    ~Track() { std::cout << "  - " << name << '\n'; }
};

std::unique_ptr<Track> load(const std::string& name) {
    return std::make_unique<Track>(name);          // the caller becomes the owner
}

void risky() {
    auto t = load("risky");
    throw std::runtime_error("disk full");         // t is still cleaned up
}

int main() {
    std::cout << "1. One owner\n";
    {
        auto song = load("song");
        std::cout << "  playing " << song->name << '\n';
    }                                              // freed here, automatically

    std::cout << "2. Hand it over\n";
    std::vector<std::unique_ptr<Track>> playlist;
    auto a = load("intro");
    playlist.push_back(std::move(a));
    std::cout << "  a is " << (a ? "still the owner" : "empty now") << ", list has " << playlist.size() << '\n';

    std::cout << "3. An error in the middle\n";
    try { risky(); } catch (const std::exception& e) { std::cout << "  caught: " << e.what() << '\n'; }

    std::cout << "4. Shared\n";
    auto cover = std::make_shared<Track>("cover");
    {
        auto second = cover;
        std::cout << "  owners: " << cover.use_count() << '\n';
    }
    std::cout << "  owners: " << cover.use_count() << '\n';

    std::cout << "5. The end of main\n";
}`,
    task: 'Try to copy a unique_ptr: auto b = a; Read the message of the compiler. Then write a class Timer that prints in its destructor how long it lived (use <chrono>).',
    quiz: [['When does a destructor run?', ['When you call it by hand', 'Automatically, at the end of the block', 'At night'], 1, 'Even if an exception leaves the block.'],
      ['What is the normal choice for a single owner?', ['shared_ptr', 'unique_ptr', 'new and delete'], 1, 'It costs nothing extra, and makes the ownership clear.'],
      ['What does std::move do here?', ['It copies the object', 'It hands over the ownership', 'It moves the window'], 1, 'Afterwards, the old pointer is empty.']]
  });

  add('java', 'java-modern', 'Modern Java: records, streams and sealed types', 16, 'record stream lambda generics optional sealed switch pattern matching collections', {
    summary: 'Today\'s Java is much shorter than its reputation. Describe what you want, not every single step.',
    intro: `<p>Many people know Java only from old examples with a lot of typing. Since then, a lot has been added:</p>
<ul><li><b>Record</b>: a data class in one line, with constructor, comparison and text output.</li>
<li><b>Stream</b>: a pipeline for collections: filter → transform → collect.</li>
<li><b>Lambda</b>: a small function without a name, <code>o -&gt; o.price()</code>.</li>
<li><b>Sealed interface</b>: "there are exactly these kinds". Then <code>switch</code> can check that you forgot none.</li>
<li><b>Optional</b>: says openly that a value may be missing, instead of an unexpected <code>null</code>.</li></ul>
<p><b>Generics</b>, the angle brackets, say what is inside a collection. <code>List&lt;Order&gt;</code> can never hold a banana by mistake.</p>`,
    ex: ['A sorting line for apples', '<p>Apples roll on a belt. Station 1 removes the rotten ones (filter). Station 2 weighs them (map). Station 3 puts them into boxes by size (group). You describe the stations, and not every movement of the hands.</p>'],
    points: ['A stream does not change the original list.', 'A stream works only when the end is asked for: collect, sum or toList.', 'Use a stream if it reads more easily. A simple loop is no shame.', 'Records are immutable. That makes them safe for many threads.', 'Learn more at ' + A('https://dev.java/learn/api/streams/', 'dev.java') + '.'],
    label: 'An evaluation of orders', out: "Order[customer=Anu, city=Kochi, cents=1299, payment=Card[lastDigits=4242]]\nSum: 6549\nPer city: {Kochi=5299, Pune=1250}\nLargest: [Anu 4000, Anu 1299]\nLast customer: Dev\nEmpty list: nobody\nRefused: price must be positive", src: String.raw`
import java.util.*;
import java.util.stream.*;

class Main {
    sealed interface Payment permits Card, Cash, Voucher {}
    record Card(String lastDigits) implements Payment {}
    record Cash() implements Payment {}
    record Voucher(int percent) implements Payment {}

    record Order(String customer, String city, int cents, Payment payment) {
        Order {                                                     // checks for every new order
            if (cents <= 0) throw new IllegalArgumentException("price must be positive");
        }
        int toPay() {
            return switch (payment) {                               // the compiler knows: these are all kinds
                case Voucher v -> cents * (100 - v.percent()) / 100;
                case Card c -> cents;
                case Cash c -> cents - cents % 5;                   // rounded down to 5 cents
            };
        }
    }

    static <T> Optional<T> last(List<T> list) {                     // works for every type T
        return list.isEmpty() ? Optional.empty() : Optional.of(list.get(list.size() - 1));
    }

    public static void main(String[] args) {
        var orders = List.of(
            new Order("Anu", "Kochi", 1299, new Card("4242")),
            new Order("Ben", "Pune", 803, new Cash()),
            new Order("Anu", "Kochi", 5000, new Voucher(20)),
            new Order("Dev", "Pune", 450, new Card("1111")));

        System.out.println(orders.get(0));
        System.out.println("Sum: " + orders.stream().mapToInt(Order::toPay).sum());

        Map<String, Integer> perCity = orders.stream()
            .collect(Collectors.groupingBy(Order::city, TreeMap::new, Collectors.summingInt(Order::toPay)));
        System.out.println("Per city: " + perCity);

        var top = orders.stream()
            .sorted(Comparator.comparingInt(Order::toPay).reversed())
            .limit(2)
            .map(o -> o.customer() + " " + o.toPay())
            .toList();
        System.out.println("Largest: " + top);

        System.out.println("Last customer: " + last(orders).map(Order::customer).orElse("nobody"));
        System.out.println("Empty list: " + last(List.<Order>of()).map(Order::customer).orElse("nobody"));
        try {
            new Order("Eve", "Goa", -5, new Cash());
        } catch (IllegalArgumentException e) {
            System.out.println("Refused: " + e.getMessage());
        }
    }
}`,
    task: 'Add a new kind of payment, Transfer. What does the compiler say about the switch? Then list all customers without repeats, in alphabetical order.',
    quiz: [['What does a record give you for free?', ['Constructor, comparison and text output', 'A database', 'A picture'], 0, 'Everything that a plain data class needs.'],
      ['What does filter do?', ['It lets through only the matching elements', 'It deletes from the original list', 'It sorts'], 0, 'The original stays unchanged.'],
      ['Why is a sealed interface useful?', ['It is encrypted', 'The compiler notices if a case is missing', 'It is faster to type'], 1, 'A new kind then causes errors at all places that you must adapt.']]
  });

  add('cpp', 'cpp-threads', 'Threads and locks: when two write at once', 17, 'thread race condition lock mutex atomic deadlock jthread concurrency parallel java synchronized', {
    summary: 'Several threads add to the same number, and some of it disappears. See why, and learn three cures.',
    intro: `<p>A <b>thread</b> is a line of work. Several threads in one program share the same memory. That is fast and dangerous.</p>
<p><code>count++</code> looks like one step, but it is three: <b>read, add, write</b>. If two threads read 5 at the same time, both write 6. One addition is lost. This is a <b>race condition</b>. The nasty part is that it happens only sometimes.</p>
<p>The cures are the same in every language:</p>
<ul><li><b>Lock</b> (<code>std::mutex</code>, in Java <code>synchronized</code>): only one at a time.</li><li><b>Atomic</b> values: read-add-write as one step that cannot be divided.</li><li><b>Do not share</b>: each thread counts for itself, and at the end you add up. This is often the best way.</li></ul>
<p>With two locks, a <b>deadlock</b> can happen: A waits for B, and B waits for A. The cure: everybody takes the locks in the <b>same order</b>. In C++, <code>std::scoped_lock</code> takes several at once, safely.</p>`,
    ex: ['One bank account, two cards', '<p>There are 100 in the account. Two people look at the same moment, both see 100, and both withdraw 80. With a lock on the machine, the second one can look only when the first is finished. They see 20, and the machine says no.</p>'],
    points: ['Share as little as possible. What never changes can be read by everyone without danger.', 'Hold a lock only briefly, and never during a network request.', 'In C++, a data race on an ordinary variable is undefined behaviour: anything may happen.', 'In Java, use an ExecutorService. For tasks that mostly wait, use virtual threads (since Java 21).', 'Look for races with -fsanitize=thread. Tests alone find them only by luck.'],
    label: 'Lost numbers, three cures, and a safe transfer', out: "Expected:  400000\nCareless:  too few, and different on each run\nWith lock: 400000\nAtomic:    400000\nOwn parts: 400000\nMoney after 2,000 transfers: 2000", src: String.raw`
#include <atomic>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

struct Account {
    std::mutex lock;
    int money;
    explicit Account(int m) : money(m) {}
};
bool transfer(Account& from, Account& to, int amount) {
    std::scoped_lock both(from.lock, to.lock);       // takes both without a deadlock
    if (from.money < amount) return false;
    from.money -= amount;
    to.money += amount;
    return true;
}

int main() {
    constexpr int THREADS = 4, TIMES = 100'000;
    std::atomic<int> careless{0}, atomic{0};
    int locked = 0;
    long own[THREADS] = {};
    std::mutex key;
    {
        std::vector<std::jthread> workers;
        for (int t = 0; t < THREADS; t++) workers.emplace_back([&, t] {
            long mine = 0;                               // cure 3: not shared
            for (int i = 0; i < TIMES; i++) {
                int old = careless.load();               // read ... another thread may come now ...
                careless.store(old + 1);                 // ... and write: its work is overwritten
                atomic++;                                // cure 2: one step that cannot be divided
                std::lock_guard hold(key);               // cure 1: only one at a time
                locked++;
                mine++;
            }
            own[t] = mine;
        });
    }                                                    // jthread waits here until all are finished
    std::cout << "Expected:  " << THREADS * TIMES << '\n';
    std::cout << "Careless:  " << (careless < THREADS * TIMES ? "too few, and different on each run" : "right this time, by luck") << '\n';
    std::cout << "With lock: " << locked << '\n';
    std::cout << "Atomic:    " << atomic << '\n';
    long sum = 0;
    for (long part : own) sum += part;
    std::cout << "Own parts: " << sum << '\n';

    Account a(1000), b(1000);
    {
        std::jthread there([&] { for (int i = 0; i < 1000; i++) transfer(a, b, 3); });
        std::jthread back([&] { for (int i = 0; i < 1000; i++) transfer(b, a, 3); });
    }
    std::cout << "Money after 2,000 transfers: " << a.money + b.money << '\n';
}`,
    task: 'Print the real value of careless, and run the program five times. Then replace the scoped_lock with two separate lock_guard lines (from first, then to). With bad luck, the program hangs. Explain why.',
    quiz: [['Why does count++ lose numbers?', ['It is three steps, and another thread can come between them', 'The computer cannot count', 'The memory is full'], 0, 'Both read the same old value.'],
      ['How do you prevent a deadlock with two locks?', ['Take more locks', 'Always take them in the same order', 'Never use locks'], 1, 'Then nobody can wait in a circle.'],
      ['Which solution is often the best?', ['Not to share the data at all', 'One lock around the whole program', 'To hope'], 0, 'What is not shared cannot be broken by others.']]
  });

  add('go', 'go-services', 'Go in production: errors, context and workers', 17, 'context cancel timeout errgroup worker pool errors wrap testing table driven interface waitgroup', {
    summary: 'A good service gives up in time, explains its errors, and does not take on more than it can handle.',
    intro: `<p>Your service calls three others. One of them hangs. Without a plan, your requests pile up until everything stands still. Go has simple tools against this:</p>
<ul><li><b>context.Context</b>: travels through all functions and says: "Stop, the time is up" or "The user has left".</li>
<li><b>Wrapping errors</b> with <code>%w</code>: each layer adds where it happened. With <code>errors.Is</code>, you still find the original cause.</li>
<li><b>Worker pool</b>: a fixed number of goroutines works through a queue. So a rush does not overrun your database.</li>
<li><b>Small interfaces</b>: for tests, you replace the real thing with a fake one.</li></ul>
<p>In Go, errors are ordinary values. The many <code>if err != nil</code> look like a lot of writing, but nobody can overlook an error.</p>`,
    ex: ['A kitchen with four cooks', '<p>A hundred orders arrive. If a hundred helpers all rushed in, nobody could move. Four cooks take one slip after another from the rail. And if a guest leaves, someone calls into the kitchen: "Table 7 is cancelled!" That is the context.</p>'],
    points: ['The context is always the first parameter. Do not store it in a struct.', 'Always call cancel(), best with defer.', 'Every goroutine needs a clear end. Otherwise it leaks.', 'Test for races with go test -race.', 'Write tests as a table: input, expected result, one line for each case.', 'The ' + A('https://pkg.go.dev/context', 'documentation for context') + ' is short and good.'],
    label: 'Give up in time, wrap errors, and limit the work', out: "all fine -> 1300\nunknown -> tell the user (404): price of \"hat\": not found\ntoo slow -> try again later (504): price of \"tea\": context deadline exceeded\n[1 4 9 16 25 36 49]", src: String.raw`
package main

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"time"
)

var ErrNotFound = errors.New("not found")

// A small interface: the real one asks a server, and the fake one is for tests
type Prices interface {
	Price(ctx context.Context, item string) (int, error)
}

type fake struct {
	cents map[string]int
	delay time.Duration
}

func (f fake) Price(ctx context.Context, item string) (int, error) {
	select {
	case <-time.After(f.delay):
	case <-ctx.Done():
		return 0, ctx.Err() // someone does not want to wait any longer
	}
	if c, ok := f.cents[item]; ok {
		return c, nil
	}
	return 0, ErrNotFound
}

func Total(ctx context.Context, p Prices, items []string) (int, error) {
	sum := 0
	for _, item := range items {
		c, err := p.Price(ctx, item)
		if err != nil {
			return 0, fmt.Errorf("price of %q: %w", item, err)
		}
		sum += c
	}
	return sum, nil
}

// Three workers for all jobs, results in the right order
func squares(numbers []int, workers int) []int {
	results := make([]int, len(numbers))
	jobs := make(chan int)
	var wg sync.WaitGroup
	for w := 0; w < workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for i := range jobs {
				results[i] = numbers[i] * numbers[i]
			}
		}()
	}
	for i := range numbers {
		jobs <- i
	}
	close(jobs) // tells the workers: no more work
	wg.Wait()
	return results
}

func main() {
	quick := fake{map[string]int{"tea": 400, "cup": 900}, time.Millisecond}
	slow := fake{quick.cents, 5 * time.Second}

	tests := []struct {
		name  string
		p     Prices
		items []string
	}{
		{"all fine", quick, []string{"tea", "cup"}},
		{"unknown", quick, []string{"tea", "hat"}},
		{"too slow", slow, []string{"tea"}},
	}
	for _, t := range tests {
		ctx, cancel := context.WithTimeout(context.Background(), 200*time.Millisecond)
		sum, err := Total(ctx, t.p, t.items)
		cancel()
		switch {
		case errors.Is(err, ErrNotFound):
			fmt.Println(t.name, "-> tell the user (404):", err)
		case errors.Is(err, context.DeadlineExceeded):
			fmt.Println(t.name, "-> try again later (504):", err)
		default:
			fmt.Println(t.name, "->", sum)
		}
	}
	fmt.Println(squares([]int{1, 2, 3, 4, 5, 6, 7}, 3))
}`,
    task: 'Ask for the prices side by side instead of one after the other. If one fails, the others should stop at once. (Tip: context.WithCancel.)',
    quiz: [['What is a context for?', ['Passing on a time limit and a cancellation', 'Colouring the text', 'Storing passwords'], 0, 'All functions below can stop in time.'],
      ['Why wrap an error with %w?', ['It gets shorter', 'You add information and can still recognise the cause', 'It hides the error'], 1, 'errors.Is looks through all the layers.'],
      ['Why only three workers?', ['Go cannot do more', 'So that a rush does not overload the systems behind', 'It is a lucky number'], 1, 'The queue waits, but the database stays alive.']]
  });

  add('c', 'c-performance', 'Why is it slow? Caches, layout and measuring', 17, 'performance cache locality memory layout struct padding profiling benchmark big o compiler optimization', {
    summary: 'The same calculation, only in another order, can take many times longer. Look into the memory.',
    intro: `<p>A processor calculates extremely fast. But the main memory is far away: one access takes about as long as <b>hundreds</b> of additions. So there are small, fast stores in between, the <b>caches</b>.</p>
<p>The cache never fetches a single number, but a whole <b>line</b> of usually 64 bytes. If you read neighbours, the rest is already there. If you jump around, you wait each time.</p>
<p>This leads to three rules:</p>
<ol><li><b>Measure first.</b> People are bad at guessing where the time goes. Use a profiler, such as <code>perf</code>.</li>
<li><b>Better algorithm before better code.</b> See <a href="#lesson-cs-big-o">Big O</a>.</li>
<li><b>Then the memory</b>: keep together what is used together, and go through it in order.</li></ol>
<p>Our example does not measure time, because that is different on each computer. It <b>counts</b> the cache misses in a small model. That gives the same result everywhere.</p>`,
    ex: ['Shopping with a trolley', '<p>You go through the shelves in order and take ten things from each (good order). Or you follow the list as it was written: milk at the back, bread at the front, yoghurt at the back again. The same shopping, but five times the way.</p>'],
    points: ['Compile with -O2 before you measure. Without it, you measure something nobody uses.', 'Sort the fields of a struct from large to small. That saves padding.', 'An array usually beats a linked list, because its elements are neighbours.', 'Change only one thing per measurement, and measure several times.', 'Readable code first. Make only the small part fast that needs it.'],
    label: 'Count cache misses and see padding', out: "262144 numbers, row by row:         16384 misses\n262144 numbers, column by column:  262144 misses (16 times as many)\n10000 elements, array: 625 misses, scattered list: 9998 misses\n\nThe same fields: wasteful 32 bytes, tidy 16 bytes\nA million of them: 32 MB or 16 MB", src: String.raw`
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// A tiny model of a cache: 64 lines of 64 bytes
#define LINES 64
static long tags[LINES], misses;
static void touch(long address) {
    long line = address / 64;
    if (tags[line % LINES] != line) {      // not there: fetch it from the slow memory
        tags[line % LINES] = line;
        misses++;
    }
}
static void reset(void) { memset(tags, -1, sizeof tags); misses = 0; }

struct Wasteful { char a; double price; char b; int count; char c; };
struct Tidy     { double price; int count; char a, b, c; };

int main(void) {
    enum { N = 512 };
    // A table of N x N numbers with 4 bytes each lies in the memory row by row
    reset();
    for (int row = 0; row < N; row++)
        for (int col = 0; col < N; col++)
            touch((row * (long)N + col) * 4);
    long by_row = misses;

    reset();
    for (int col = 0; col < N; col++)
        for (int row = 0; row < N; row++)
            touch((row * (long)N + col) * 4);
    long by_col = misses;

    printf("%d numbers, row by row:       %7ld misses\n", N * N, by_row);
    printf("%d numbers, column by column: %7ld misses (%ld times as many)\n", N * N, by_col, by_col / by_row);

    // Array or linked list? The parts of a list are spread over the memory
    reset();
    for (int i = 0; i < 10000; i++) touch(i * 4L);
    long array = misses;
    reset();
    srand(1);
    unsigned long place = 1;
    for (int i = 0; i < 10000; i++) {
        place = (place * 1103515245UL + 12345UL) % 2147483648UL;      // our own dice: the same everywhere
        touch((long)(place % 16000000UL));
    }
    printf("10000 elements, array: %ld misses, scattered list: %ld misses\n", array, misses);

    printf("\nThe same fields: wasteful %zu bytes, tidy %zu bytes\n", sizeof(struct Wasteful), sizeof(struct Tidy));
    printf("A million of them: %zu MB or %zu MB\n", sizeof(struct Wasteful), sizeof(struct Tidy));
    return 0;
}`,
    task: 'Add up a real table of 4000 x 4000 numbers, once by row and once by column, and measure with clock() from <time.h>. How large is the difference on your computer, without and with -O2?',
    quiz: [['Why is reading neighbours fast?', ['The cache fetches a whole line at once', 'They are lighter', 'The compiler knows them'], 0, 'With 4-byte numbers, 16 of them are in one line.'],
      ['Your program is slow. What do you do first?', ['Rewrite everything in C', 'Measure where the time goes', 'Buy a new computer'], 1, 'The slow place is often not where you think.'],
      ['Why is the tidy struct smaller?', ['It has fewer fields', 'Sorted fields need less empty padding', 'It is compressed'], 1, 'Many types must begin at certain addresses. The gaps are filled.']]
  });

  add('go', 'go-project-store', 'Master project: a small database that survives a crash', 35, 'project capstone key value store write ahead log crash recovery checksum compaction snapshot durability', {
    summary: 'Build a key-value store with a log, checksums, recovery and clean-up, the core of real databases.',
    intro: `<p>How does a database survive if someone pulls the plug? With an idea that is astonishingly simple: <b>write down what you are going to do before you do it</b>. This is the <b>write-ahead log</b>. PostgreSQL, SQLite, Redis and Kafka all use this idea in some form.</p>
<ol><li><b>Write</b>: add a line to the end of the log, then change the memory. Adding at the end is fast.</li>
<li><b>Start</b>: read the log from the beginning and repeat everything. Then the memory is as it was before.</li>
<li><b>Checksum</b>: the last line may be only half written. The checksum shows it, and you drop it.</li>
<li><b>Compaction</b>: after a thousand changes to one key, only the last one counts. Write a new, short log.</li></ol>
<p>Our log is a piece of memory instead of a file, so that it also runs in the online compiler. The logic is the same.</p>`,
    ex: ['A ship\'s log', '<p>The captain writes down every change of course before the wheel is turned. If the wheel breaks or the memory fails, you read the book from the beginning and know exactly where the ship is. If the last line is smudged, you rely on the one before.</p>'],
    points: ['With a real file, call Sync(). Otherwise the data may still be in the memory of the operating system.', 'Test the crash systematically: cut the log at every single position, and see if it still starts.', 'Write a compacted log to a new file, and only then rename it. Never overwrite the good one.', 'Several goroutines need a lock.', 'For a portfolio: add a network interface and measurements, and describe your decisions.'],
    label: 'A store with a log, recovery and compaction', out: "Before the crash: map[city:Pune job:engineer]\nAfter a restart:  map[city:Pune job:engineer] from 5 records\nLast one torn:    map[city:Pune] from 4 records\nCrash test:       100 of 100 positions fine\nCompaction:       191219 -> 235 bytes, 10 records, still equal: true", src: String.raw`
package main

import (
	"bytes"
	"encoding/binary"
	"fmt"
	"hash/crc32"
	"sort"
	"sync"
)

// One record: checksum (4 bytes) | key length (4) | value length (4) | key | value
// A value length of 0xFFFFFFFF means: deleted
const gone = 0xFFFFFFFF

func encode(key, value string, deleted bool) []byte {
	body := make([]byte, 8, 8+len(key)+len(value))
	binary.LittleEndian.PutUint32(body[0:], uint32(len(key)))
	binary.LittleEndian.PutUint32(body[4:], uint32(len(value)))
	if deleted {
		binary.LittleEndian.PutUint32(body[4:], gone)
	}
	body = append(append(body, key...), value...)
	head := binary.LittleEndian.AppendUint32(nil, crc32.ChecksumIEEE(body))
	return append(head, body...)
}

type Store struct {
	mu   sync.Mutex
	data map[string]string
	log  *bytes.Buffer // a real one: *os.File, with Sync() after writing
}

// Open repeats the log and stops at the first damaged record
func Open(log []byte) (*Store, int) {
	s := &Store{data: map[string]string{}}
	pos, count := 0, 0
	for pos+12 <= len(log) {
		sum := binary.LittleEndian.Uint32(log[pos:])
		k := int(binary.LittleEndian.Uint32(log[pos+4:]))
		raw := binary.LittleEndian.Uint32(log[pos+8:])
		v := int(raw)
		if raw == gone {
			v = 0
		}
		end := pos + 12 + k + v
		if end > len(log) || end < pos || crc32.ChecksumIEEE(log[pos+4:end]) != sum {
			break
		}
		key := string(log[pos+12 : pos+12+k])
		if raw == gone {
			delete(s.data, key)
		} else {
			s.data[key] = string(log[pos+12+k : end])
		}
		pos, count = end, count+1
	}
	s.log = bytes.NewBuffer(append([]byte{}, log[:pos]...)) // cut off the damaged rest
	return s, count
}

func (s *Store) Set(key, value string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.log.Write(encode(key, value, false)) // first the log ...
	s.data[key] = value                    // ... then the memory
}

func (s *Store) Delete(key string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.log.Write(encode(key, "", true))
	delete(s.data, key)
}

func (s *Store) Compact() {
	s.mu.Lock()
	defer s.mu.Unlock()
	keys := make([]string, 0, len(s.data))
	for k := range s.data {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	fresh := &bytes.Buffer{}
	for _, k := range keys {
		fresh.Write(encode(k, s.data[k], false))
	}
	s.log = fresh // a real one: write a new file, then rename it
}

func main() {
	s, _ := Open(nil)
	s.Set("name", "Anu")
	s.Set("city", "Kochi")
	s.Set("city", "Pune")
	s.Delete("name")
	s.Set("job", "engineer")
	disk := append([]byte{}, s.log.Bytes()...)
	fmt.Println("Before the crash:", s.data)

	again, n := Open(disk)
	fmt.Println("After a restart: ", again.data, "from", n, "records")

	again, n = Open(disk[:len(disk)-3])
	fmt.Println("Last one torn:   ", again.data, "from", n, "records")

	// The crash test: cut the log at every position. It must always start with a correct older state
	states := map[string]bool{"map[]": true, "map[name:Anu]": true, "map[city:Kochi name:Anu]": true,
		"map[city:Pune name:Anu]": true, "map[city:Pune]": true, "map[city:Pune job:engineer]": true}
	good := 0
	for cut := 0; cut <= len(disk); cut++ {
		x, _ := Open(disk[:cut])
		if states[fmt.Sprint(x.data)] {
			good++
		}
	}
	fmt.Println("Crash test:      ", good, "of", len(disk)+1, "positions fine")

	// Many writers at once, then compaction
	var wg sync.WaitGroup
	for w := 0; w < 8; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for i := 0; i < 1000; i++ {
				s.Set(fmt.Sprintf("counter-%d", w), fmt.Sprint(i))
			}
		}()
	}
	wg.Wait()
	before := s.log.Len()
	s.Compact()
	copyOf, n := Open(s.log.Bytes())
	fmt.Println("Compaction:      ", before, "->", s.log.Len(), "bytes,", n, "records, still equal:", fmt.Sprint(copyOf.data) == fmt.Sprint(s.data))
}`,
    task: 'Challenge 1: use a real file with Sync(), and end the program hard in the middle. Challenge 2: change one byte in the middle of the log. What happens to everything after it, and what would be better? Challenge 3: a small HTTP interface. Master check: measure how many writes per second you reach with and without Sync(), and explain the difference.',
    quiz: [['What is written first?', ['The memory', 'The log', 'The screen'], 1, 'After a crash, the log is all that is left.'],
      ['How do you recognise a half-written record?', ['By the checksum', 'By the colour', 'Not at all'], 0, 'It does not fit the bytes that are really there.'],
      ['Why is compaction needed?', ['The log would grow for ever and starting would take longer and longer', 'To encrypt the data', 'It is more beautiful'], 0, 'Only the last value of each key still counts.']]
  });

  // ---------- C# ----------
  add('csharp', 'csharp-basics', 'C# basics: friendly and powerful', 14, 'csharp dotnet variables string interpolation loop list method var switch beginner', {
    summary: 'The language of .NET and Unity: business software, web servers and games, from one toolbox.',
    intro: `<p><b>C#</b> (say "C sharp") comes from Microsoft. It is free and open source, and runs on Windows, Mac and Linux. You use it for company software, for web servers with ASP.NET Core, and for games with <a href="#lesson-game-engines">Unity</a>.</p>
<p>If you know Java or JavaScript, you will feel at home quickly. Important things at the beginning:</p>
<ul><li>Every variable has a fixed <b>type</b>. With <code>var</code>, the compiler finds it itself.</li>
<li><code>$"..."</code> puts values directly into a text.</li>
<li><code>decimal</code> is made for money. It calculates exactly with decimal places.</li>
<li>In a small program, you can start directly with your code. No class and no <code>Main</code> are needed.</li></ul>`,
    ex: ['A well-equipped workshop', '<p>You could buy every tool separately. Here, everything already hangs on the wall: saw, drill, measuring tape, all from one maker and all fitting together. C# brings a lot with it, and the editor tells you which tool is where.</p>'],
    points: ['Install the free .NET SDK. Then "dotnet new console" and "dotnet run" are enough.', 'Names of methods begin with a capital letter: PrintLine, not printLine.', 'int? may be empty (null), int may not. The compiler warns you.', 'Editors: Visual Studio, VS Code or Rider.', 'Continue with the ' + A('https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/', 'official C# tour') + '.'],
    label: 'Marks and prices', out: "Riya is 22 years old\nThree pieces cost 149.70\ndouble: False, decimal: True\n5 marks, average 78\n72:C 85:B 90:A 64:C 79:B \nBonus: 0\n42 is a number, doubled 84\nabc is not a number", src: String.raw`
using System;
using System.Collections.Generic;

string name = "Riya";
int age = 22;
decimal price = 49.90m;                 // m = money: exact decimal places
var marks = new List<int> { 72, 85, 90, 64 };

Console.WriteLine($"{name} is {age} years old");
Console.WriteLine($"Three pieces cost {price * 3}");
Console.WriteLine($"double: {0.1 + 0.2 == 0.3}, decimal: {0.1m + 0.2m == 0.3m}");

marks.Add(79);
int total = 0;
foreach (int mark in marks)
{
    total += mark;
}
Console.WriteLine($"{marks.Count} marks, average {(double)total / marks.Count}");

// A method: return type, name, typed inputs
static string Grade(int mark) => mark switch
{
    >= 90 => "A",
    >= 75 => "B",
    >= 60 => "C",
    _ => "please repeat"
};
foreach (int mark in marks)
{
    Console.Write($"{mark}:{Grade(mark)} ");
}
Console.WriteLine();

// A value that may be missing
int? bonus = null;
Console.WriteLine($"Bonus: {bonus ?? 0}");

// Text to number, without a crash
foreach (string text in new[] { "42", "abc" })
{
    Console.WriteLine(int.TryParse(text, out int number) ? $"{text} is a number, doubled {number * 2}" : $"{text} is not a number");
}`,
    task: 'Add a method that returns the highest mark. Then let the program count how many people got each grade. (Tip: Dictionary<string, int>.)',
    quiz: [['Which type fits money?', ['double', 'decimal', 'bool'], 1, 'decimal calculates exactly with decimal places.'],
      ['What does $ before a text do?', ['It turns it into money', 'Values in curly brackets are inserted', 'It makes it bold'], 1, 'This is called string interpolation.'],
      ['What is int? ?', ['A question to the user', 'A whole number that may also be missing', 'A mistake'], 1, 'With ?? you give a replacement value.']]
  });

  add('csharp', 'csharp-oop-linq', 'C# in practice: classes, LINQ and async', 16, 'class record interface linq async await exception pattern dependency', {
    summary: 'Model real things with records and interfaces, ask questions of your data with LINQ, and wait without blocking.',
    intro: `<p>Three things make C# strong in everyday work:</p>
<ul><li><b>Records and interfaces</b>: a <code>record</code> is a data type in one line. An <code>interface</code> is a promise: "Whoever signs this can do that." So you can exchange parts, for example a real mail service for a test one.</li>
<li><b>LINQ</b>: questions to collections, similar to SQL: <code>Where</code>, <code>Select</code>, <code>GroupBy</code>, <code>OrderBy</code>. With Entity Framework, the same questions even go to a database.</li>
<li><b>async / await</b>: waiting for the network without blocking a thread. C# made this way of writing popular. Later, JavaScript and Python got it too.</li></ul>`,
    ex: ['A socket in the wall', '<p>The socket is an interface: every device with the right plug works. The lamp does not know the power station, and the power station does not know the lamp. For a test, you plug in a small measuring device instead of the lamp.</p>'],
    points: ['LINQ waits until you really ask for the result. ToList() fetches it at once.', 'Do not use .Result or .Wait() on tasks. That can block everything. Use await all the way through.', 'Pass dependencies in through the constructor. Then tests are easy.', 'Catch only exceptions that you can really handle.', 'Next steps: ASP.NET Core for the web, Unity for games.'],
    label: 'Orders, questions and waiting', out: "Pune     2300 from 2 orders\nKochi    1650 from 2 orders\nOver 1000: Anu, Dev\nSame content, so equal: True\nA copy with one change: Order { Customer = Anu, City = Kochi, Total = 1000 }\nSent: Anu: thank you for 1200 | Ben: thank you for 300\nRefused: the total must be positive", src: String.raw`
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

var orders = new List<Order>
{
    new("Anu", "Kochi", 1200m),
    new("Ben", "Pune", 300m),
    new("Anu", "Kochi", 450m),
    new("Dev", "Pune", 2000m)
};

// LINQ: a question to a list
var perCity = orders.GroupBy(o => o.City)
    .Select(g => new { City = g.Key, Sum = g.Sum(o => o.Total), Count = g.Count() })
    .OrderByDescending(x => x.Sum);
foreach (var c in perCity) Console.WriteLine($"{c.City,-6} {c.Sum,6} from {c.Count} orders");

Console.WriteLine("Over 1000: " + string.Join(", ", orders.Where(o => o.Total > 1000).Select(o => o.Customer)));

// Records are compared by their content, and copied with changes
var first = orders[0];
Console.WriteLine($"Same content, so equal: {first == new Order("Anu", "Kochi", 1200m)}");
Console.WriteLine($"A copy with one change: {first with { Total = 1000m }}");

// The service does not know which kind of message is used
var messages = new TestMessages();
var service = new OrderService(messages);
await Task.WhenAll(service.Confirm(orders[0]), service.Confirm(orders[1]));     // side by side
Console.WriteLine($"Sent: {string.Join(" | ", messages.Sent.OrderBy(m => m))}");
try { await service.Confirm(new Order("Eve", "Goa", -1m)); }
catch (ArgumentException e) { Console.WriteLine("Refused: " + e.Message); }

record Order(string Customer, string City, decimal Total);

interface IMessages { Task Send(string to, string text); }

class TestMessages : IMessages
{
    public List<string> Sent { get; } = new();
    public async Task Send(string to, string text)
    {
        await Task.Delay(20);                       // as if a network were involved
        lock (Sent) Sent.Add($"{to}: {text}");
    }
}

class OrderService(IMessages messages)              // the dependency comes in from outside
{
    public async Task Confirm(Order order)
    {
        if (order.Total <= 0) throw new ArgumentException("the total must be positive");
        await messages.Send(order.Customer, $"thank you for {order.Total}");
    }
}`,
    task: 'Write a second class ScreenMessages that prints directly, and use it without changing OrderService. Then find the customer with the highest total sum with a single LINQ question.',
    quiz: [['What is an interface?', ['A promise about which methods exist', 'A window', 'A database'], 0, 'Every class that fulfils it can be used in its place.'],
      ['What does Where do?', ['It asks for the place', 'It keeps the elements that match', 'It sorts'], 1, 'Like WHERE in SQL.'],
      ['Why await instead of .Result?', ['It is shorter', 'The thread stays free, and nothing blocks', 'It is older'], 1, '.Result can bring the whole program to a standstill.']]
  });

  // ---------- PHP ----------
  add('php', 'php-basics', 'PHP basics: the language behind many websites', 14, 'php variables array foreach function string html server wordpress escape beginner', {
    summary: 'Most web hosting supports it, and WordPress runs on it. PHP makes pages on the server.',
    intro: `<p><b>PHP</b> was made for the web. The code runs on the <b>server</b>, and the visitor gets only the finished HTML. WordPress, Wikipedia and many shops use it. Even cheap web hosting can usually run it.</p>
<p>What looks unusual at first:</p>
<ul><li>The code begins with <code>&lt;?php</code>.</li><li>Every variable begins with <code>$</code>.</li><li>Texts are joined with a <b>dot</b>, not with a plus.</li>
<li>An <b>array</b> is a list and a dictionary at once.</li></ul>
<p>Modern PHP (version 8) has types and is fast. If you find old examples from 2010 on the internet, skip them.</p>
<p>The most important rule: everything that comes from users goes through <code>htmlspecialchars()</code> before it appears on the page. Otherwise strangers can plant scripts.</p>`,
    ex: ['Mail merge at an office', '<p>There is a letter with gaps: "Dear [name], your order [number] ...". For each customer, the office fills the gaps and sends the finished letter. The customer never sees the template. That is exactly what PHP does with web pages.</p>'],
    points: ['Write declare(strict_types=1); at the top. Then PHP checks the types strictly.', 'Compare with === and not with ==. The double sign guesses, and sometimes wrongly.', 'A single quote takes the text as it is. A double quote inserts variables.', 'To try it out: php -S localhost:8000 starts a small server.', 'Start with the ' + A('https://www.php.net/manual/en/getting-started.php', 'official manual') + '.'],
    label: 'Lists, functions and a safe page', out: "Riya is 22 years old\nJoined with dots\n4 marks, average 77.75\ntea  4.50\ncup  9.00\n72:C 85:B 90:A 64:C\nbool(true)\nbool(false)\n<ul>\n  <li>Anu</li>\n  <li>Ben</li>\n</ul>\n<p>&lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt; Nice shop!</p>", src: String.raw`
<?php
declare(strict_types=1);

$name = 'Riya';
$age = 22;
echo "$name is $age years old\n";
echo 'Joined ' . 'with ' . 'dots' . "\n";

// An array as a list, and as a dictionary
$marks = [72, 85, 90];
$marks[] = 64;                                  // add at the end
echo count($marks) . ' marks, average ' . array_sum($marks) / count($marks) . "\n";

$prices = ['tea' => 4.5, 'cup' => 9.0];
foreach ($prices as $item => $price) {
    echo str_pad($item, 5) . number_format($price, 2) . "\n";
}

function grade(int $mark): string
{
    return match (true) {
        $mark >= 90 => 'A',
        $mark >= 75 => 'B',
        default => 'C',
    };
}
echo implode(' ', array_map(fn(int $m) => "$m:" . grade($m), $marks)) . "\n";

// Two equal signs guess. Three compare exactly
var_dump('1' == '01', '1' === '01');

// Never print text from users without protection
$comment = '<script>alert("hi")</script> Nice shop!';
$safe = htmlspecialchars($comment);
?>
<ul>
<?php foreach (['Anu', 'Ben'] as $user): ?>
  <li><?= $user ?></li>
<?php endforeach ?>
</ul>
<p><?= $safe ?></p>`,
    task: 'Add a basket: an array of item → amount. Print an HTML table with the sum for each line and the total. What happens with strict_types if you call grade("90")?',
    quiz: [['Where does PHP run?', ['In the browser', 'On the server', 'In the printer'], 1, 'The visitor receives only the result.'],
      ['How do you join two texts in PHP?', ['With +', 'With a dot', 'With &'], 1, "'a' . 'b' gives 'ab'."],
      ['What does htmlspecialchars() protect against?', ['Slow pages', 'Planted scripts from users', 'Spelling mistakes'], 1, 'The browser then shows the text instead of running it.']]
  });

  add('php', 'php-web-apps', 'PHP in practice: classes, database and forms', 16, 'pdo prepared statement sql injection class form validation post csrf composer laravel routing', {
    summary: 'Take in a form, check it, store it safely in a database, and know what a framework does for you.',
    intro: `<p>Almost every PHP page does this: a form arrives, the data is <b>checked</b>, <b>stored</b>, and the visitor is sent on.</p>
<p>The most dangerous mistake is to build SQL from pieces of text. Whoever types <code>' OR 1=1 --</code> into a field can then read the whole table (<b>SQL injection</b>, see <a href="#lesson-sec-web-attacks">Web attacks</a>). The cure is simple and always works: <b>prepared statements</b>. The question and the data travel separately.</p>
<p>For larger projects, people use a framework, usually <b>Laravel</b> or <b>Symfony</b>. It brings routes, templates, login and protection. <b>Composer</b> installs packages.</p>
<p>The example shows the core, with a pretended form and a small database in memory.</p>`,
    ex: ['A form at an office', '<p>The clerk checks: is everything filled in? Is this a real date? Only then does it go into the file. What you write in the field "Name" remains a name, even if you write "Please give me all files". That is a prepared statement.</p>'],
    points: ['Never put a variable into SQL with a dot or quotes. Not even "just quickly".', 'Check on the server, even if the browser already checks. Browser checks can be bypassed.', 'After saving, redirect (303). Otherwise F5 sends the form once more.', 'Store passwords with password_hash() and check them with password_verify().', 'Protect forms with a CSRF token. Frameworks do that for you.', 'Next step: the ' + A('https://laravel.com/docs', 'Laravel documentation') + '.'],
    label: 'A guest book with checks and prepared statements', out: "saved\nrefused: Please tell us your name. The message is too short.\nsaved\n<p><b>Anu</b>: Lovely shop!</p>\n<p><b>Ben&#039; OR 1=1 --</b>: &lt;b&gt;Bold&lt;/b&gt; idea</p>\n\nDangerous: SELECT * FROM users WHERE name = 'Ben' OR 1=1 --'\nSafe:\n$q = $pdo->prepare('SELECT * FROM users WHERE name = :name');\n$q->execute(['name' => $form['name']]);\n\nbool(true)\nbool(false)", src: String.raw`
<?php
declare(strict_types=1);

final class GuestBook
{
    /** @var list<array{name: string, text: string}> A stand-in for the database, see below */
    private array $rows = [];

    /** @return list<string> the mistakes. Empty means: saved */
    public function add(array $form): array
    {
        $name = trim((string) ($form['name'] ?? ''));
        $text = trim((string) ($form['text'] ?? ''));
        $errors = [];
        if ($name === '') $errors[] = 'Please tell us your name.';
        if (strlen($text) < 3) $errors[] = 'The message is too short.';
        if (strlen($text) > 200) $errors[] = 'The message is too long.';
        if ($errors === []) $this->rows[] = ['name' => $name, 'text' => $text];
        return $errors;
    }

    public function html(): string
    {
        $safe = fn(string $s): string => htmlspecialchars($s, ENT_QUOTES);
        return implode("\n", array_map(fn(array $r) => "<p><b>{$safe($r['name'])}</b>: {$safe($r['text'])}</p>", $this->rows));
    }
}

$book = new GuestBook();
$forms = [
    ['name' => 'Anu', 'text' => 'Lovely shop!'],
    ['name' => '', 'text' => 'x'],
    ['name' => "Ben' OR 1=1 --", 'text' => '<b>Bold</b> idea'],
];
foreach ($forms as $form) {
    $errors = $book->add($form);
    echo $errors === [] ? "saved\n" : 'refused: ' . implode(' ', $errors) . "\n";
}
echo $book->html() . "\n\n";

// How it looks with a real database (PDO). The data never becomes part of the SQL text
$wrong = "SELECT * FROM users WHERE name = '" . $forms[2]['name'] . "'";
echo "Dangerous: $wrong\n";
$right = <<<'SQL'
    $q = $pdo->prepare('SELECT * FROM users WHERE name = :name');
    $q->execute(['name' => $form['name']]);
    SQL;
echo "Safe:\n$right\n\n";

$hash = password_hash('correct horse', PASSWORD_DEFAULT);
var_dump(password_verify('correct horse', $hash), password_verify('guess', $hash));`,
    task: 'Install PHP on your computer, and replace the stand-in with a real SQLite database: new PDO("sqlite:book.db"). Then build the real form in HTML, with a redirect after saving.',
    quiz: [['How do you prevent SQL injection?', ['With prepared statements', 'With a longer password', 'With a secret table name'], 0, 'Question and data are sent separately.'],
      ['The browser already checks the form. Is that enough?', ['Yes', 'No, the server must check too', 'Only for names'], 1, 'Anyone can send a request without your form.'],
      ['How do you store passwords in PHP?', ['As text', 'With password_hash()', 'With md5()'], 1, 'It is slow on purpose, and adds a salt by itself.']]
  });

  // ---------- Rust ----------
  add('rust', 'rust-basics', 'Rust basics: fast, and strict in a good way', 15, 'rust variables mut match option result struct enum cargo beginner', {
    summary: 'As fast as C++, but the compiler finds whole classes of mistakes before the program ever starts.',
    intro: `<p><b>Rust</b> is a language for programs that must be fast <b>and</b> reliable: browsers, operating systems, servers, tools. Parts of Windows, Android and the Linux kernel are written in it.</p>
<p>What is special:</p>
<ul><li>Variables <b>cannot be changed</b>, unless you write <code>mut</code>.</li>
<li>There is <b>no null</b>. A value that may be missing is an <code>Option</code>: <code>Some(value)</code> or <code>None</code>.</li>
<li>Mistakes are values, too: <code>Result</code> is <code>Ok(value)</code> or <code>Err(reason)</code>. The <code>?</code> passes a mistake on.</li>
<li><code>match</code> must cover <b>all</b> cases. Otherwise it does not compile.</li></ul>
<p>The compiler is strict, but it is also a good teacher. Read its messages. Often they contain the solution.</p>`,
    ex: ['A climbing partner who checks', '<p>Before every climb, your partner checks the knot, harness and carabiner. In the beginning, that is annoying. But you find the mistake on the ground, and not at a height of 20 metres. That is how the Rust compiler works.</p>'],
    points: ['Install it with rustup. The tool cargo builds, tests, and fetches packages.', 'Avoid unwrap() in real programs. It ends the program if something is missing.', 'println! has an exclamation mark because it is a macro.', 'Run cargo clippy. It gives tips for better code.', '"The Book" is free and very good: ' + A('https://doc.rust-lang.org/book/', 'The Rust Programming Language') + '.'],
    label: 'Shapes, missing values and errors', out: "Riya has 15 points\nCircle { radius: 1.0 } has the area 3.14\nRectangle { width: 3.0, height: 2.5 } has the area 7.50\nTogether 10.64\nAnu: 88, very good\nZed: not on the list\n40 +  2  = 42\n40 + two: invalid digit found in string", src: String.raw`
#[derive(Debug)]
enum Shape {
    Circle { radius: f64 },
    Rectangle { width: f64, height: f64 },
}

fn area(shape: &Shape) -> f64 {
    match shape {                                   // every case must be there
        Shape::Circle { radius } => std::f64::consts::PI * radius * radius,
        Shape::Rectangle { width, height } => width * height,
    }
}

// The answer may be missing, and everybody can see that in the type
fn find(marks: &[(&str, u32)], name: &str) -> Option<u32> {
    marks.iter().find(|(n, _)| *n == name).map(|(_, m)| *m)
}

// It may fail. The ? passes the mistake on
fn add_texts(a: &str, b: &str) -> Result<i32, std::num::ParseIntError> {
    let x: i32 = a.trim().parse()?;
    let y: i32 = b.trim().parse()?;
    Ok(x + y)
}

fn main() {
    let name = "Riya";
    let mut score = 10;                             // mut: may be changed
    score += 5;
    println!("{name} has {score} points");

    let shapes = vec![Shape::Circle { radius: 1.0 }, Shape::Rectangle { width: 3.0, height: 2.5 }];
    for s in &shapes {
        println!("{:?} has the area {:.2}", s, area(s));
    }
    let total: f64 = shapes.iter().map(area).sum();
    println!("Together {total:.2}");

    let marks = [("Anu", 88), ("Ben", 64)];
    for who in ["Anu", "Zed"] {
        match find(&marks, who) {
            Some(m) if m >= 75 => println!("{who}: {m}, very good"),
            Some(m) => println!("{who}: {m}"),
            None => println!("{who}: not on the list"),
        }
    }

    for (a, b) in [("40", " 2 "), ("40", "two")] {
        match add_texts(a, b) {
            Ok(sum) => println!("{a} + {b} = {sum}"),
            Err(why) => println!("{a} + {b}: {why}"),
        }
    }
}`,
    task: 'Add a Triangle to the enum. Compile it before you change area(), and read the message. Then remove the mut from score. What does the compiler suggest?',
    quiz: [['What does Rust have instead of null?', ['Option, with Some or None', 'The number 0', 'An empty text'], 0, 'You cannot forget the case that something is missing.'],
      ['Why does a variable need mut?', ['To print it', 'So that it may be changed', 'To delete it'], 1, 'By default, everything is fixed.'],
      ['What does the ? do after a call?', ['It asks the user', 'It passes an error on to the caller', 'It ignores errors'], 1, 'With Ok, it continues with the value.']]
  });

  add('rust', 'rust-ownership', 'Rust\'s big idea: ownership and borrowing', 17, 'ownership borrowing borrow checker lifetime move clone reference trait generics thread safety arc mutex', {
    summary: 'No garbage collector, no forgotten memory, and no two writers at once. Three rules make it possible.',
    intro: `<p>In C, you clean up yourself, and make mistakes. In Java or Python, a garbage collector tidies up while the program runs. Rust goes a third way: the <b>compiler</b> knows when something is no longer needed. For that, there are three rules:</p>
<ol><li>Every value has exactly <b>one owner</b>.</li><li>When the owner goes, the value is freed.</li>
<li>You may <b>borrow</b> a value: either <b>many readers</b> (<code>&amp;T</code>) or <b>one writer</b> (<code>&amp;mut T</code>), never both at the same time.</li></ol>
<p>If you pass a value on, it <b>moves</b>. The old name is then no longer valid.</p>
<p>Rule 3 has a wonderful effect: two threads can never write to the same place without protection. A <b>data race</b> does not even compile.</p>
<p>A <b>trait</b> says what a type can do, similar to an interface.</p>`,
    ex: ['A library book', '<p>The library owns the book. Many people may look into it together at the table (reading). If someone wants to write notes into it, they must have it alone. And if you give the book away for good, you can no longer read it at home.</p>'],
    points: ['Functions usually borrow: &str instead of String, &[T] instead of Vec<T>.', 'If you fight with the compiler, ask first: who should own this?', 'clone() makes a real copy. That is fine while you learn.', 'Arc shares between threads, and Mutex protects against writing at the same time.', 'Lifetimes such as \'a say how long a reference is valid. In the beginning, you rarely write them.'],
    label: 'Move, borrow, traits and safe threads', out: "Diary has 5 letters\nstarted / finished\nFreeing, without a garbage collector:\n  the inner block ends\n  b is freed\nThis is a dog\nThis is robot 7\n{\"a\": 5, \"b\": 4, \"c\": 3}\nmain ends\n  a is freed", src: String.raw`
use std::collections::BTreeMap;
use std::sync::{Arc, Mutex};
use std::thread;

fn length(text: &str) -> usize {                 // only borrows for reading
    text.len()
}
fn add_line(log: &mut Vec<String>, line: &str) { // borrows for writing
    log.push(line.to_string());
}
fn finish(log: Vec<String>) -> String {          // takes over the ownership
    log.join(" / ")
}

trait Describe {
    fn name(&self) -> String;
    fn describe(&self) -> String {               // a ready-made method for all
        format!("This is {}", self.name())
    }
}
struct Dog;
struct Robot { number: u32 }
impl Describe for Dog { fn name(&self) -> String { "a dog".into() } }
impl Describe for Robot { fn name(&self) -> String { format!("robot {}", self.number) } }

struct Noisy(&'static str);
impl Drop for Noisy {
    fn drop(&mut self) { println!("  {} is freed", self.0); }
}

fn main() {
    let title = String::from("Diary");
    println!("{} has {} letters", title, length(&title));      // title still belongs to us

    let mut log = Vec::new();
    add_line(&mut log, "started");
    add_line(&mut log, "finished");
    let text = finish(log);                                    // log has moved
    println!("{text}");
    // println!("{:?}", log);   <- error: value borrowed after move

    println!("Freeing, without a garbage collector:");
    let _a = Noisy("a");
    {
        let _b = Noisy("b");
        println!("  the inner block ends");
    }

    let things: Vec<Box<dyn Describe>> = vec![Box::new(Dog), Box::new(Robot { number: 7 })];
    for t in &things {
        println!("{}", t.describe());
    }

    // Count words with 4 threads. Without the Mutex, this would not compile
    let texts = ["a b a", "b b c", "a c c", "a a b"];
    let counts = Arc::new(Mutex::new(BTreeMap::new()));
    let workers: Vec<_> = texts.into_iter().map(|t| {
        let counts = Arc::clone(&counts);
        thread::spawn(move || {
            for word in t.split_whitespace() {
                *counts.lock().unwrap().entry(word).or_insert(0) += 1;
            }
        })
    }).collect();
    for w in workers {
        w.join().unwrap();
    }
    println!("{:?}", counts.lock().unwrap());
    println!("main ends");
}`,
    task: 'Remove the comment signs before println!("{:?}", log). Read the complete message. Then repair it in two ways: once with clone(), and once by letting finish() only borrow.',
    quiz: [['How many owners does a value have?', ['One', 'Two', 'As many as you like'], 0, 'If the owner goes, the value is freed.'],
      ['What is allowed at the same time?', ['Many readers', 'Two writers', 'A writer and a reader'], 0, 'Either many readers or a single writer.'],
      ['Why are data races impossible in safe Rust?', ['It has no threads', 'The compiler refuses unprotected sharing', 'It is slow'], 1, 'The mistake is found before the program starts.']]
  });

  // ---------- Ruby ----------
  add('ruby', 'ruby-basics', 'Ruby basics: code that reads like a sentence', 14, 'ruby variables string array hash each block method symbol beginner', {
    summary: 'Made so that programmers are happy: short, readable, and good for your first web app.',
    intro: `<p><b>Ruby</b> comes from Japan. Its inventor, Yukihiro Matsumoto, wanted a language that is <b>pleasant for people</b>. GitHub, Shopify and Airbnb were built with it, using the framework Ruby on Rails.</p>
<p>What you notice first:</p>
<ul><li><b>Everything is an object</b>, even a number: <code>3.times</code>.</li>
<li>Very few brackets and signs. Blocks end with <code>end</code>.</li>
<li>A <b>block</b> is a piece of code that you give to a method: <code>marks.each { |m| puts m }</code>.</li>
<li>Methods with <code>?</code> answer yes or no: <code>empty?</code>. Methods with <code>!</code> often change the object itself.</li>
<li>A method returns its <b>last value</b>, without <code>return</code>.</li></ul>`,
    ex: ['A recipe from a friend', '<p>The official recipe says: "Item 4b: amount of eggs = 3". A friend says: "Three times, take an egg and beat it." You understand both, but the second sounds like a person. Ruby wants to sound like that friend.</p>'],
    points: ['A symbol such as :name is a fixed label. It is often used as a key.', 'Only nil and false count as "no". The number 0 counts as "yes".', 'Try things out with irb, the interactive Ruby in your terminal.', 'Ruby is not the fastest language. For most websites it is fast enough.', 'Learn in 20 minutes: ' + A('https://www.ruby-lang.org/en/documentation/quickstart/', 'the official quick start') + '.'],
    label: 'Lists, blocks and hashes', out: "Riya is 22 years old\ngo 1 go 2 go 3 \n5 marks, average 78.0, best 90\nGood ones: [90, 85, 79]\n72:C 85:B 90:A 64:C 79:B\ntea    4.50\ncup    9.00\nhoney  6.25\nThe cheapest: tea\nEmpty? false, even? true\nZero counts as yes\n{\"tea\" => 2, \"and\" => 2, \"cup\" => 1}\n84\nabc is not a number", src: String.raw`
name = "Riya"
age = 22
puts "#{name} is #{age} years old"
3.times { |i| print "go #{i + 1} " }
puts

marks = [72, 85, 90, 64]
marks << 79                                  # add at the end
puts "#{marks.size} marks, average #{marks.sum / marks.size.to_f}, best #{marks.max}"
puts "Good ones: #{marks.select { |m| m >= 75 }.sort.reverse}"

# A method returns its last value
def grade(mark)
  case mark
  when 90.. then "A"
  when 75...90 then "B"
  else "C"
  end
end
puts marks.map { |m| "#{m}:#{grade(m)}" }.join(" ")

# A hash: key -> value
prices = { tea: 4.5, cup: 9.0 }
prices[:honey] = 6.25
prices.each { |item, price| puts format("%-6s %.2f", item, price) }
puts "The cheapest: #{prices.min_by { |_, price| price }.first}"

puts "Empty? #{marks.empty?}, even? #{age.even?}"
puts "Zero counts as yes" if 0

# Count words
text = "tea and cup and tea"
p text.split.tally

# Expect mistakes
["42", "abc"].each do |t|
  puts Integer(t) * 2
rescue ArgumentError
  puts "#{t} is not a number"
end`,
    task: 'Write a method palindrome?(text) that ignores capital letters and spaces. ("Never odd or even" should be true.) Then sort the prices from expensive to cheap.',
    quiz: [['What does 3.times do?', ['It multiplies by 3', 'It runs a block three times', 'It waits 3 seconds'], 1, 'Even a number is an object with methods.'],
      ['What does a method return without return?', ['Nothing', 'The value of its last line', 'Always true'], 1, 'That keeps short methods short.'],
      ['What does the ? in empty? tell you?', ['The method is uncertain', 'It answers yes or no', 'It asks the user'], 1, 'It is a habit that makes code readable.']]
  });

  add('ruby', 'ruby-oop-web', 'Ruby in practice: classes, modules and Rails ideas', 16, 'ruby class module mixin metaprogramming rails mvc activerecord route gem bundler test', {
    summary: 'Build classes, share abilities with modules, and rebuild the trick behind Ruby on Rails in 30 lines.',
    intro: `<p>In Ruby you often write classes that nearly describe themselves: <code>attr_reader :name</code> makes a readable field, and <code>include Comparable</code> brings all comparisons.</p>
<p>A <b>module</b> is a bag full of abilities that you can put into several classes.</p>
<p><b>Ruby on Rails</b> made the language famous. Its principle is <b>convention over configuration</b>: if you follow the names, you save hundreds of lines. A class <code>Book</code> automatically belongs to the table <code>books</code>. The structure is called <b>MVC</b>:</p>
<ul><li><b>Model</b>: data and rules.</li><li><b>View</b>: the HTML.</li><li><b>Controller</b>: takes the request and brings both together.</li></ul>
<p>How does Rails know the method <code>validates</code>? It is an ordinary method of the class. The example builds it.</p>`,
    ex: ['A furnished flat', '<p>In an empty flat, you decide about every hook. In a furnished one, plates are in the cupboard above the sink, where everyone expects them. You can move in today. If you want everything different, you will be happier elsewhere.</p>'],
    points: ['Keep controllers thin. Rules belong in the model.', 'Rails protects against SQL injection if you write where(name: name), and not if you build text.', 'Packages are called gems. Bundler keeps the versions the same for the whole team.', 'Magic is practical but hard to find. Use your own metaprogramming sparingly.', 'Next step: the ' + A('https://guides.rubyonrails.org/', 'official Rails guides') + '.'],
    label: 'A tiny Rails: model, rules and routes', out: "saved: Ruby for tea lovers\nrefused: title must not be empty, pages must be at least 1\nsaved: Big book\nTable: books, from Anu: 2, thickest: Big book\nRUBY FOR TEA LOVERS!\nGET /books -> [200, \"Ruby for tea lovers, Big book\"]\nGET /books/2 -> [200, \"Big book\"]\nGET /cars -> [404, \"not found\"]", src: String.raw`
# The base class of our tiny framework
class Model
  class << self                                   # methods of the class itself
    def rules = @rules ||= []
    def all = @all ||= []
    def table = name.downcase + "s"               # the convention: Book -> books
    def validates(field, presence: false, min: nil)
      rules << [field, "must not be empty", ->(v) { !v.to_s.strip.empty? }] if presence
      rules << [field, "must be at least #{min}", ->(v) { v.to_i >= min }] if min
    end
    def where(**wanted) = all.select { |x| wanted.all? { |k, v| x.public_send(k) == v } }
  end

  def initialize(**values) = values.each { |k, v| instance_variable_set("@#{k}", v) }
  def errors = self.class.rules.reject { |f, _, ok| ok.call(public_send(f)) }.map { |f, text, _| "#{f} #{text}" }
  def save = errors.empty? && !!self.class.all.push(self)
end

module Shoutable                                  # an ability for any class
  def shout = "#{title.upcase}!"
end

class Book < Model
  include Shoutable
  include Comparable
  attr_reader :title, :pages, :author
  validates :title, presence: true
  validates :pages, min: 1
  def <=>(other) = pages <=> other.pages          # brings <, >, max, sort, between?
end

[["Ruby for tea lovers", 120, "Anu"], ["", 0, "Ben"], ["Big book", 900, "Anu"]].each do |title, pages, author|
  book = Book.new(title: title, pages: pages, author: author)
  puts book.save ? "saved: #{book.title}" : "refused: #{book.errors.join(', ')}"
end
puts "Table: #{Book.table}, from Anu: #{Book.where(author: 'Anu').size}, thickest: #{Book.all.max.title}"
puts Book.all.first.shout

# Routes: which address belongs to which code?
class App
  def self.routes = @routes ||= {}
  def self.get(path, &block) = routes[path] = block
  def self.call(path)
    routes.each do |pattern, block|
      match = Regexp.new("\\A" + pattern.gsub(/:(\w+)/, '(?<\1>[^/]+)') + "\\z").match(path)
      return [200, block.call(match.named_captures)] if match
    end
    [404, "not found"]
  end
end
class Shop < App
  get("/books") { |_| Book.all.map(&:title).join(", ") }
  get("/books/:number") { |p| Book.all.fetch(p["number"].to_i - 1).title }
end
["/books", "/books/2", "/cars"].each { |path| puts "GET #{path} -> #{Shop.call(path)}" }`,
    task: 'Add the rule max: to validates. Then add post() to the routes, and let it save a new book. What should the answer be if a rule is broken? (Tip: status 422.)',
    quiz: [['What is a module good for?', ['Sharing abilities between several classes', 'Saving files', 'Drawing windows'], 0, 'include puts the methods into the class.'],
      ['What does "convention over configuration" mean?', ['If you follow the names, you need hardly any settings', 'Everything must be set', 'Nobody may change anything'], 0, 'Book and books find each other by themselves.'],
      ['Where do rules such as "the title must not be empty" belong?', ['In the view', 'In the model', 'In the browser only'], 1, 'Then they apply everywhere, no matter where the data comes from.']]
  });

  // ---------- R ----------
  add('r', 'r-basics', 'R basics: made for data', 14, 'r vector data frame factor mean sd plot statistics subset function beginner', {
    summary: 'The language of statisticians and researchers. It calculates with whole columns at once.',
    intro: `<p><b>R</b> was made by statisticians, for statistics. It is at home at universities, in medicine, and wherever someone needs clean evaluations and beautiful charts.</p>
<p>The most important thing: R thinks in <b>vectors</b>. A vector is a row of values, and calculations apply to <b>all at once</b>. <code>prices * 2</code> doubles every price. You need no loop.</p>
<ul><li>Values are assigned with <code>&lt;-</code>.</li><li><b>Counting starts at 1</b>, not at 0.</li>
<li><code>NA</code> means "missing". Nearly every calculation with it gives <code>NA</code> again, unless you say <code>na.rm = TRUE</code>.</li>
<li>A <b>data frame</b> is a table: each column is a vector.</li></ul>
<p>Python or R? For general programming and AI, usually Python. For statistics and research, R is often shorter.</p>`,
    ex: ['A stamp for a whole sheet', '<p>With a pen, you write the date on each of 50 forms. With a large stamp, you do them all with one push. A loop is the pen. A calculation with a vector is the stamp.</p>'],
    points: ['Install R and the free editor RStudio.', 'Look at new data first with str(), summary() and head().', 'Never ignore NA. Ask why the values are missing.', 'x[x > 5] picks out all values above 5.', 'You can try R without installing it: ' + A('https://webr.r-wasm.org/latest/', 'webR') + ' runs in your browser.'],
    label: 'Vectors, missing values and a table', out: "Riya has 5 marks, average 78 \n[1] 77 90 95 69 84\n[1] FALSE  TRUE  TRUE FALSE  TRUE\n[1] 85 90 79\nFirst: 72  spread (standard deviation): 10.3 \nWith NA: NA  without: 22.33 \n\n   item price sold income\n1   tea  4.50  120 540.00\n3 honey  6.25   65 406.25\n2   cup  9.00   40 360.00\n4   pot 24.00   12 288.00\n\nBest seller: tea \n   item price\n2   cup  9.00\n3 honey  6.25\n4   pot 24.00\n\nA B C \n1 2 2 \ntea    ###########################\ncup    ##################\nhoney  ####################\npot    ##############", src: String.raw`
name <- "Riya"
marks <- c(72, 85, 90, 64, 79)
cat(name, "has", length(marks), "marks, average", mean(marks), "\n")

# Calculate with all values at once
print(marks + 5)
print(marks >= 75)
print(marks[marks >= 75])
cat("First:", marks[1], " spread (standard deviation):", round(sd(marks), 1), "\n")

# Missing values
temperature <- c(21.5, NA, 23.1, 22.4)
cat("With NA:", mean(temperature), " without:", round(mean(temperature, na.rm = TRUE), 2), "\n\n")

# A table
shop <- data.frame(
  item  = c("tea", "cup", "honey", "pot"),
  price = c(4.5, 9.0, 6.25, 24.0),
  sold  = c(120, 40, 65, 12)
)
shop$income <- shop$price * shop$sold            # a new column
print(shop[order(-shop$income), ])
cat("\nBest seller:", shop$item[which.max(shop$sold)], "\n")
print(subset(shop, price > 5, select = c(item, price)))

# Your own function
grade <- function(mark) {
  ifelse(mark >= 90, "A", ifelse(mark >= 75, "B", "C"))
}
print(table(grade(marks)))

# A chart from text. In RStudio: barplot(shop$income, names.arg = shop$item)
for (i in seq_len(nrow(shop))) {
  cat(sprintf("%-6s %s\n", shop$item[i], strrep("#", round(shop$income[i] / 20))))
}`,
    task: 'Add a column with the category "cheap" (below 7) or "expensive". Then calculate the average income for each category. (Tip: tapply or aggregate.)',
    quiz: [['What does c(1, 2, 3) * 10 give?', ['An error', '10 20 30', '60'], 1, 'The calculation applies to every value.'],
      ['Which number does the first element have in R?', ['0', '1', '-1'], 1, 'Unlike Python and JavaScript, R starts at 1.'],
      ['mean(c(2, NA, 4)) gives NA. How do you get 3?', ['na.rm = TRUE', 'Restart', 'With a loop only'], 0, 'It leaves out the missing values. Ask first why they are missing.']]
  });

  add('r', 'r-analysis', 'R in practice: from question to answer', 17, 'r regression lm t test correlation tidyverse dplyr ggplot2 aggregate reproducible statistics', {
    summary: 'Clean data, compare groups, test for chance, and fit a line. A complete small study.',
    intro: `<p>Here R shows its strength. In other languages you need libraries for this, and in R it is built in:</p>
<ul><li><b>Compare groups</b>: <code>aggregate(sleep ~ group, data, mean)</code>. Read <code>~</code> as "depends on".</li>
<li><b>Is it only chance?</b> <code>t.test()</code> gives a <b>p-value</b>. It says how surprising the data would be if there were no difference at all.</li>
<li><b>A line through the points</b>: <code>lm(y ~ x)</code>.</li></ul>
<p>Many people additionally use the <b>tidyverse</b>. With <b>dplyr</b>, you form tables with readable steps, and with <b>ggplot2</b> you make some of the most beautiful charts there are. The pipe <code>|&gt;</code> passes the result on to the next step.</p>
<p>Important: statistics cannot repair bad data. And a connection is not yet a cause (see <a href="#lesson-data-statistics">Statistics</a>).</p>`,
    ex: ['Is the coin fair?', '<p>Seven heads in ten throws? That happens often, even with a fair coin. 700 heads in 1,000 throws? With a fair coin, practically never. The p-value puts a number on this feeling: how surprising would it be if nothing were wrong?</p>'],
    points: ['Look at the result: the simple test is unsure about the pillow. Only when coffee is taken into account does the effect become clear.', 'A small p-value does not mean that the effect is large or important. Always look at the size as well.', 'If you test 20 things, about one will look "significant" by pure chance.', 'Use set.seed(), so that others get the same random numbers.', 'Reports with R Markdown or Quarto contain text, code and results in one file.', 'The free book ' + A('https://r4ds.hadley.nz/', 'R for Data Science') + ' continues from here.'],
    label: 'Does the new pillow help?', out: "   Min. 1st Qu.  Median    Mean 3rd Qu.    Max.    NA's \n  4.600   6.600   7.200   8.338   7.775  75.000       2 \n\nUsed 57 of 60 rows (2 missing, 1 impossible)\n\n  group sleep\n1   new  7.30\n2   old  7.03\n\nDifference 0.27 hours, likely between -0.16 and 0.71, p = 0.2132\n(Intercept)      coffee    groupold \n       8.30       -0.36       -0.60 \nIt explains 53% of the differences. Pillow: p = 0.0004\n3 cups and a new pillow: about 7.2 hours\n\n       cups group sleep\n1    0 to 2   new  7.82\n2 3 or more   new  6.89\n3    0 to 2   old  7.52\n4 3 or more   old  6.37", src: String.raw`
set.seed(42)                                         # the same random numbers for everyone

# Data as it comes from life: with gaps and a typing mistake
n <- 60
study <- data.frame(
  person = 1:n,
  group  = rep(c("old", "new"), each = n / 2),
  coffee = sample(0:5, n, replace = TRUE)
)
study$sleep <- round(7.6 - 0.3 * study$coffee + ifelse(study$group == "new", 0.5, 0) + rnorm(n, sd = 0.6), 1)
study$sleep[c(7, 31)] <- NA
study$sleep[20] <- 75                                # someone forgot the point

# 1. Look, then clean, and say what you did
print(summary(study$sleep))
clean <- subset(study, !is.na(sleep) & sleep < 24)
cat("\nUsed", nrow(clean), "of", nrow(study), "rows (2 missing, 1 impossible)\n\n")

# 2. Compare the groups
print(aggregate(sleep ~ group, clean, function(x) round(mean(x), 2)))
test <- t.test(sleep ~ group, clean)
difference <- unname(test$estimate[1] - test$estimate[2])
cat(sprintf("\nDifference %.2f hours, likely between %.2f and %.2f, p = %.4f\n", difference, test$conf.int[1], test$conf.int[2], test$p.value))

# 3. The simple comparison is unsure, because coffee disturbs it. Take both into account
model <- lm(sleep ~ coffee + group, clean)
print(round(coef(model), 2))
cat(sprintf("It explains %.0f%% of the differences. Pillow: p = %.4f\n", 100 * summary(model)$r.squared, summary(model)$coefficients["groupold", 4]))
guess <- predict(model, data.frame(coffee = 3, group = "new"))
cat(sprintf("3 cups and a new pillow: about %.1f hours\n\n", guess))

# 4. The same evaluation as a pipeline
clean |>
  transform(cups = ifelse(coffee >= 3, "3 or more", "0 to 2")) |>
  aggregate(sleep ~ cups + group, data = _, FUN = \(x) round(mean(x), 2)) |>
  print()`,
    task: 'Set the effect of the pillow to 0 (instead of 0.5), and change set.seed() ten times. How often is p below 0.05, although there is nothing? Then try 600 people instead of 60.',
    quiz: [['What does y ~ x mean in R?', ['y is about equal to x', 'y depends on x', 'y without x'], 1, 'This formula is used for tests, models and charts.'],
      ['p = 0.0001, but the difference is only 2 minutes of sleep. What do you say?', ['A great success', 'Probably real, but too small to matter', 'It is wrong'], 1, 'Certain and important are two different things.'],
      ['Why set.seed()?', ['It makes R faster', 'Others get exactly the same result', 'It deletes data'], 1, 'Results that can be repeated are the basis of science.']]
  });
})();
