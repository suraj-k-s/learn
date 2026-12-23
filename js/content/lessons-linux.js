// Linux and operating systems: 11 lessons, beginner to master.
// Bash examples with run: true are executed by tests/check-outputs.mjs. The others show example output.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function run(label, src, out) { return { lang: 'bash', label: label, src: D(src), out: out, run: true }; }
  function demo(label, src, out) { return { lang: 'bash', label: label, src: D(src), outLabel: 'Example output (yours will differ)', out: D(out) }; }
  function add(id, title, minutes, tags, o) {
    TP.lessons.push({
      id: id, topic: 'linux', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: o.code,
      tryit: o.py ? { lang: 'python', task: o.task, starter: o.code[0].src }
        : { link: { label: 'WebVM (Linux in your browser)', url: 'https://webvm.io/' }, task: o.task, steps: ['Open WebVM with the button below and wait for the <code>$</code> prompt. It is a real Linux system running inside your browser tab, so you cannot break anything.'].concat(o.steps) },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('linux-basics', 'What Linux is, and your first commands', 13, 'linux kernel distribution ubuntu shell terminal bash operating system command', {
    summary: 'Linux runs most servers, all Android phones and the biggest supercomputers. Meet the terminal and give your first orders.',
    intro: `<p>An <b>operating system</b> (OS) manages the hardware and runs your programs. Windows, macOS and Linux are operating systems.</p>
<p>Linux is free and open. Its core is the <b>kernel</b>, which talks to the hardware. A <b>distribution</b> (distro) such as Ubuntu, Debian or Fedora packs the kernel with useful tools.</p>
<p>On servers there is usually no mouse. You type commands into a <b>shell</b>, most often <b>Bash</b>. A command has a name, options and arguments:</p>
<p><code>ls -l /home</code> means: list (<code>ls</code>), in long form (<code>-l</code>), the folder <code>/home</code>.</p>`,
    ex: ['Ordering in a restaurant', '<p>With a mouse, you point at a picture on the menu. With a terminal, you speak: "one coffee, large, no sugar". It takes a little learning, but then you can order exactly what you want, and even give a long order in one sentence.</p>'],
    points: ['Kernel: the core that controls the hardware. Shell: the program that reads your commands.', 'command -options arguments is the usual shape.', 'man ls or ls --help explains a command. Press q to leave the manual.', 'Tab completes names. The up arrow brings back earlier commands. Ctrl + C stops a running command.'],
    code: [run('Your first commands', String.raw`
echo "Hello, Linux"
echo "2 + 3 is $((2 + 3))"
name="Meera"
echo "Welcome, $name"
echo "one two three" | wc -w     # count the words`, "Hello, Linux\n2 + 3 is 5\nWelcome, Meera\n3"),
    demo('Who and where am I?', `
whoami
pwd
uname -s
date`, `
meera
/home/meera
Linux
Wed Dec 23 10:15:42 IST 2026`)],
    task: 'Run your first commands on a real Linux system, free and with no sign-up.',
    steps: ['Type <code>whoami</code> and press Enter. Then try <code>pwd</code>, <code>date</code> and <code>uname -a</code>.', 'Type <code>ls /</code> to see the main folders of the system.', 'Press the up arrow to bring back an earlier command.'],
    quiz: [['What is the kernel?', ['A text editor', 'The core of the system that controls the hardware', 'A type of file'], 1, 'Programs ask the kernel whenever they need memory, files or devices.'],
      ['In ls -l /home, what is -l?', ['An option', 'A file', 'The command'], 0, 'Options change how a command works. -l asks for the long form.'],
      ['How do you stop a command that will not end?', ['Pull out the plug', 'Ctrl + C', 'Type stop'], 1, 'Ctrl + C tells the running program to stop.']]
  });

  add('linux-files', 'Files and folders', 14, 'ls cd pwd mkdir cp mv rm path absolute relative home directory', {
    summary: 'Move around, create, copy, rename and delete, all from the keyboard.',
    intro: `<p>Everything in Linux hangs from one top folder called <b>root</b>, written <code>/</code>. Some important folders:</p>
<ul><li><code>/home</code>: people's own files</li><li><code>/etc</code>: settings</li><li><code>/var/log</code>: logs (diaries of what programs did)</li><li><code>/usr/bin</code>: programs</li><li><code>/tmp</code>: temporary files</li></ul>
<p>An <b>absolute path</b> starts with <code>/</code> and works from anywhere: <code>/home/meera/notes.txt</code>. A <b>relative path</b> starts from where you are now: <code>notes.txt</code>.</p>
<p>Shortcuts: <code>.</code> is this folder, <code>..</code> is the folder above, <code>~</code> is your home.</p>`,
    ex: ['Giving directions', '<p>"MG Road, Kochi, Kerala" works from anywhere: that is an absolute path. "Two doors down" depends on where you stand: that is a relative path.</p>'],
    points: ['pwd shows where you are, ls shows what is here, cd moves you.', 'mkdir -p makes folders, including the ones in between.', 'cp copies, mv moves or renames, rm deletes.', 'rm has no recycle bin. Read the command twice, above all with -r.'],
    code: [run('A small project folder', String.raw`
mkdir -p shop/photos              # -p makes both folders
cd shop
echo "Open 9 to 6" > hours.txt    # > writes text into a file
cp hours.txt backup.txt           # copy
mv backup.txt old-hours.txt       # rename
ls
echo "---"
rm old-hours.txt                  # delete for good
cd ..
ls shop`, "hours.txt\nold-hours.txt\nphotos\n---\nhours.txt\nphotos")],
    task: 'Build a folder tree of your own, then find your way around it.',
    steps: ['Run <code>mkdir -p school/maths school/science</code>, then <code>ls school</code>.', 'Go in with <code>cd school/maths</code>, check with <code>pwd</code>, and go up two levels with <code>cd ../..</code>.', 'Create a file with <code>echo "hello" &gt; school/note.txt</code>, then copy it, rename the copy and delete it.'],
    quiz: [['Which one is an absolute path?', ['photos/beach.jpg', '/home/meera/photos', '../notes'], 1, 'Absolute paths start with /.'],
      ['How do you rename a file?', ['rename button', 'mv old.txt new.txt', 'cp old.txt'], 1, 'Moving a file to a new name in the same folder renames it.'],
      ['Where does rm put deleted files?', ['In the recycle bin', 'Nowhere, they are gone', 'In /tmp'], 1, 'There is no undo, so check before you press Enter.']]
  });

  add('linux-reading-searching', 'Reading, searching and joining commands', 15, 'cat less head tail grep find pipe redirect wc', {
    summary: 'Find one line in a million with grep, and join small commands into powerful ones.',
    intro: `<p>Linux tools are small and do one job each. The magic is the <b>pipe</b>, <code>|</code>, which sends the output of one command into the next.</p>
<ul><li><code>cat</code> shows a file. <code>less</code> shows it page by page (q to quit).</li>
<li><code>head</code> and <code>tail</code> show the start and the end. <code>tail -f</code> keeps showing new lines as they arrive.</li>
<li><code>grep</code> keeps only the lines that match.</li>
<li><code>find</code> looks for files by name, size or date.</li></ul>
<p><code>&gt;</code> writes output to a file and <b>replaces</b> what was there. <code>&gt;&gt;</code> adds to the end.</p>`,
    ex: ['A factory line', '<p>One worker washes the fruit, the next cuts it, the next packs it. Each does one simple job, and the belt between them (the pipe) turns simple jobs into a finished product.</p>'],
    points: ['grep -i ignores capitals, -n shows line numbers, -v shows lines that do not match, -r searches folders.', 'a | b sends the output of a into b.', '> replaces a file. >> adds to it.', 'Errors travel separately. 2> errors.txt saves only the errors.'],
    code: [run('Search a log file', String.raw`
cat > app.log << 'END'
09:00 INFO  started
09:05 ERROR payment failed
09:06 INFO  retry
09:07 ERROR payment failed
09:30 WARN  disk almost full
END

echo "Last line:"; tail -n 1 app.log
echo "Errors:"; grep -n "ERROR" app.log
echo "How many errors:"; grep "ERROR" app.log | wc -l
grep -v "INFO" app.log > problems.txt      # save everything except INFO
echo "Lines saved:"; wc -l < problems.txt
find . -name "*.txt"`, "Last line:\n09:30 WARN  disk almost full\nErrors:\n2:09:05 ERROR payment failed\n4:09:07 ERROR payment failed\nHow many errors:\n2\nLines saved:\n3\n./problems.txt")],
    task: 'Search real system files with grep and pipes.',
    steps: ['Run <code>ls /usr/bin | wc -l</code> to count the programs on the system.', 'Run <code>ls /usr/bin | grep zip</code> to find the ones with "zip" in the name.', 'Run <code>grep -n root /etc/passwd</code> to find a user in the list of accounts.'],
    quiz: [['What does the pipe | do?', ['Deletes output', 'Sends output of one command into the next', 'Opens a new window'], 1, 'Pipes join small tools together.'],
      ['Which command shows only the lines with "ERROR"?', ['grep "ERROR" app.log', 'cat ERROR', 'find ERROR'], 0, 'grep filters lines by a pattern.'],
      ['You want to add a line to a file without losing the rest. Use…', ['>', '>>', '<'], 1, '>> adds to the end. A single > would replace the file.']]
  });

  add('linux-permissions', 'Users and permissions', 15, 'chmod chown sudo root rwx user group permission 755 644', {
    summary: 'Who may read, change or run a file? Learn to read rwx and use sudo safely.',
    intro: `<p>Every file has an owner and a group. Three kinds of permission exist: <b>r</b> (read), <b>w</b> (write) and <b>x</b> (execute, which means run).</p>
<p><code>-rwxr-xr--</code> is read in three groups of three, after the first character:</p>
<ul><li><code>rwx</code>: the <b>owner</b> can read, write and run</li><li><code>r-x</code>: the <b>group</b> can read and run</li><li><code>r--</code>: <b>others</b> can only read</li></ul>
<p>As numbers, r = 4, w = 2 and x = 1. Add them: <code>rwx</code> = 7, <code>r-x</code> = 5, <code>r--</code> = 4. So this file is <b>754</b>.</p>
<p>The user <b>root</b> can do everything. <code>sudo</code> runs one command as root.</p>`,
    ex: ['Keys in a hotel', '<p>A guest (owner) can enter their room and change things. Cleaning staff (group) can enter. Visitors (others) can only see the door. The manager (root) has a master key, and uses it carefully.</p>'],
    points: ['r = 4, w = 2, x = 1. Order: owner, group, others.', '644 is normal for files. 755 is normal for programs and folders. 600 is for private things such as SSH keys.', 'Never "fix" a problem with chmod 777: it lets everyone change the file.', 'Use sudo for one command at a time. Do not work as root all day.'],
    code: [{ lang: 'python', label: 'Translate numbers into rwx', src: D(String.raw`
def to_letters(number):
    text = ""
    for digit in str(number):
        d = int(digit)
        text += "r" if d & 4 else "-"
        text += "w" if d & 2 else "-"
        text += "x" if d & 1 else "-"
    return text

def to_number(letters):
    value = {"r": 4, "w": 2, "x": 1, "-": 0}
    return "".join(str(sum(value[c] for c in letters[i:i + 3])) for i in (0, 3, 6))

for n in [754, 644, 600]:
    print(n, "=", to_letters(n))
print("rwxr-xr-x =", to_number("rwxr-xr-x"))`), out: "754 = rwxr-xr--\n644 = rw-r--r--\n600 = rw-------\nrwxr-xr-x = 755" },
    demo('On a real system', `
ls -l backup.sh
chmod 750 backup.sh
ls -l backup.sh
sudo chown anu:staff backup.sh`, `
-rw-r--r-- 1 meera meera 120 Dec 23 10:20 backup.sh
-rwxr-x--- 1 meera meera 120 Dec 23 10:20 backup.sh`)],
    py: true,
    task: 'What is 777 in letters, and why is it dangerous? Then work out the number for rw-rw-r-- and check it with to_number().',
    quiz: [['What does 644 mean?', ['Owner reads and writes, everyone else only reads', 'Everyone can do everything', 'Nobody can read it'], 0, '6 = read + write for the owner, 4 = read for the group and others.'],
      ['Which number suits a private SSH key?', ['777', '644', '600'], 2, 'Only the owner can read and write it. SSH refuses keys that others can read.'],
      ['What does sudo do?', ['Deletes a user', 'Runs one command with root power', 'Speeds up the computer'], 1, 'Use it only when a command really needs it.']]
  });

  add('linux-processes', 'Processes: what is running right now', 13, 'process ps top kill pid signal background job memory cpu', {
    summary: 'See which programs are running, find the one that is eating the memory, and stop it politely.',
    intro: `<p>A <b>process</b> is a program that is running. Each one has a number, the <b>PID</b>, and a parent that started it.</p>
<ul><li><code>ps aux</code> lists all processes. <code>top</code> shows them live (q to quit).</li>
<li><code>free -h</code> shows memory and <code>df -h</code> shows disk space.</li>
<li><code>kill PID</code> asks a process to finish (signal <b>TERM</b>). <code>kill -9 PID</code> forces it (signal <b>KILL</b>).</li></ul>
<p>End a command with <code>&amp;</code> to run it in the background and keep using the terminal.</p>
<p>A program tells you how it ended with an <b>exit code</b>: 0 means success and anything else means a problem.</p>`,
    ex: ['Closing a shop', '<p>TERM is "we are closing, please finish up": the customer pays and leaves. KILL is switching off the lights and locking the door: fast, but someone may still have been in the middle of paying.</p>'],
    points: ['PID is the number of a running process.', 'Try kill first. Use kill -9 only if it does not react, because the program cannot save its work.', 'Exit code 0 is success. $? holds the exit code of the last command.', 'If a server is slow, check CPU and memory with top, then disk space with df -h.'],
    code: [run('Background jobs and exit codes', String.raw`
sleep 30 &                       # run in the background
pid=$!                           # its process number
kill -0 $pid && echo "It is running"
kill $pid                        # ask it to stop
wait $pid 2>/dev/null
kill -0 $pid 2>/dev/null || echo "It has stopped"

true;  echo "Success gives exit code $?"
false; echo "Failure gives exit code $?"
mkdir demo && echo "Runs only if mkdir worked"`, "It is running\nIt has stopped\nSuccess gives exit code 0\nFailure gives exit code 1\nRuns only if mkdir worked"),
    demo('Find the hungry process', `
ps aux --sort=-%mem | head -n 3
df -h /`, `
USER    PID %CPU %MEM COMMAND
meera  2114  3.2 18.4 firefox
meera  1980  1.1  6.7 gnome-shell

Filesystem  Size  Used Avail Use% Mounted on
/dev/sda1    98G   41G   52G  45% /`)],
    task: 'Start a process, find it and stop it.',
    steps: ['Run <code>sleep 300 &amp;</code>. Linux prints its process number.', 'Run <code>jobs -l</code> to list the jobs you started, and find the number again.', 'Stop it with <code>kill</code> and its number, then run <code>jobs -l</code> again.', 'WebVM does not support <code>ps</code> or <code>top</code>. Try those on a full Linux system, a Mac (<code>ps aux</code>) or WSL on Windows.'],
    quiz: [['What is a PID?', ['A password', 'The number of a running process', 'A type of disk'], 1, 'Commands such as kill use it to choose the process.'],
      ['Which should you try first?', ['kill -9 PID', 'kill PID', 'Restart the server'], 1, 'A normal kill lets the program save its work and close properly.'],
      ['A command ends with exit code 0. What does that mean?', ['It worked', 'It failed', 'It is still running'], 0, 'Zero means success. Other numbers are different kinds of failure.']]
  });

  add('linux-packages-services', 'Installing software and running services', 14, 'apt dnf package manager systemctl systemd service journalctl update', {
    summary: 'Install, update and remove programs safely, and keep a web server running even after a restart.',
    intro: `<p>Linux software comes from trusted online stores called <b>repositories</b>. A <b>package manager</b> downloads it with everything it needs and keeps it updated.</p>
<ul><li>Debian and Ubuntu use <code>apt</code></li><li>Fedora and Red Hat use <code>dnf</code></li><li>Alpine uses <code>apk</code></li></ul>
<p>A <b>service</b> (or daemon) is a program that runs in the background, such as a web server. On most systems <b>systemd</b> manages services, and you control it with <code>systemctl</code>.</p>
<p><code>start</code> runs a service now. <code>enable</code> makes it start by itself at every boot. You often want both.</p>`,
    ex: ['An app store and a night watchman', '<p>apt is the app store: one place, checked apps, one button to update everything. systemd is the night watchman who turns on the lights every evening and calls for help if something stops.</p>'],
    points: ['apt update refreshes the list of software. apt upgrade installs the newer versions.', 'start = now. enable = at every boot.', 'systemctl status shows if a service is healthy. journalctl -u name shows its log.', 'Install updates regularly. Many attacks use holes that were already fixed.'],
    code: [demo('Install a web server and keep it running (Ubuntu)', `
sudo apt update
sudo apt install nginx
sudo systemctl enable --now nginx     # start now and at every boot
systemctl status nginx
curl -I http://localhost`, `
● nginx.service - A high performance web server and a reverse proxy server
     Loaded: loaded (/usr/lib/systemd/system/nginx.service; enabled)
     Active: active (running) since Wed 2026-12-23 10:31:08 IST

HTTP/1.1 200 OK
Server: nginx`),
    demo('When a service will not start', `
sudo nginx -t                          # check the settings file
sudo journalctl -u nginx -n 20         # read the last 20 log lines
sudo systemctl restart nginx`, `
nginx: configuration file /etc/nginx/nginx.conf test is successful`)],
    task: 'Look at the software that is installed on a real Debian system.',
    steps: ['Run <code>dpkg -l | wc -l</code> to count the installed packages (about one line each).', 'Run <code>dpkg -l | grep python</code> to find the ones for Python.', 'WebVM does not run systemd. To practise <code>systemctl</code>, install Ubuntu on your computer in a free virtual machine such as VirtualBox.'],
    quiz: [['What is the difference between start and enable?', ['No difference', 'start is now, enable is at every boot', 'enable is faster'], 1, 'Use systemctl enable --now to do both.'],
      ['A service fails. Where do you look first?', ['Its log, with journalctl', 'The keyboard settings', 'The recycle bin'], 0, 'The log usually says exactly what went wrong.'],
      ['Why install with the package manager instead of a random download?', ['It comes from a checked source and gets updates', 'It is the only way', 'Downloads are illegal'], 0, 'Trusted source, automatic dependencies and easy updates.']]
  });

  add('linux-shell-scripts', 'Shell scripts: let the computer do it', 16, 'bash script shebang variable loop if function automation argument', {
    summary: 'Put commands in a file and run them all with one word. This is where automation starts.',
    intro: `<p>A <b>shell script</b> is a text file full of commands. The first line, <code>#!/bin/bash</code>, says which program should run it.</p>
<ul><li>Variables: <code>name="Anu"</code> with <b>no spaces</b> around the equals sign, then <code>"$name"</code> to use it.</li>
<li><code>$1</code>, <code>$2</code> are the words typed after the script's name. <code>$#</code> is how many there are.</li>
<li>Tests: <code>[ -f file ]</code> asks if a file exists.</li></ul>
<p>Start serious scripts with <code>set -euo pipefail</code>. It stops the script at the first error, instead of carrying on and making things worse.</p>`,
    ex: ['A recipe card', '<p>You can tell a new cook every step each morning, or write the recipe once and say "make soup". A script is the recipe card, and it never forgets a step.</p>'],
    points: ['Put quotes around variables: "$file". Otherwise names with spaces break.', 'chmod +x script.sh makes it runnable. ./script.sh runs it.', 'set -euo pipefail stops on errors and on unset variables.', 'ShellCheck (free, online) finds common mistakes in your scripts.'],
    code: [run('A backup script', String.raw`
cat > backup.sh << 'END'
#!/bin/bash
set -euo pipefail

if [ $# -ne 1 ]; then
  echo "Usage: backup.sh <folder>"
  exit 1
fi

folder="$1"
mkdir -p "$folder/backup"
count=0
for file in "$folder"/*.txt; do
  cp "$file" "$folder/backup/"
  count=$((count + 1))
  echo "Copied $(basename "$file")"
done
echo "Done: $count files"
END

mkdir notes
echo "milk" > "notes/shopping list.txt"
echo "call Ben" > notes/todo.txt

bash backup.sh notes
bash backup.sh || echo "It stopped with exit code $?"`, "Copied shopping list.txt\nCopied todo.txt\nDone: 2 files\nUsage: backup.sh <folder>\nIt stopped with exit code 1")],
    task: 'Write a script that greets a person by name.',
    steps: ['Create it: <code>echo \'echo "Hello, $1! Today is $(date +%A)."\' &gt; hello.sh</code>', 'Run it: <code>bash hello.sh Meera</code>', 'Paste your scripts into the free checker at <a href="https://www.shellcheck.net/" target="_blank" rel="noopener">shellcheck.net</a> and read what it says.'],
    quiz: [['Which line correctly makes a variable?', ['name = "Anu"', 'name="Anu"', '$name="Anu"'], 1, 'No spaces around =, and no $ when you set it.'],
      ['What is $1 in a script?', ['The price', 'The first word given after the script name', 'The first line'], 1, 'In bash backup.sh notes, $1 is notes.'],
      ['Why write "$file" with quotes?', ['It looks better', 'File names with spaces stay in one piece', 'It is faster'], 1, 'Without quotes, "shopping list.txt" would become two words.']]
  });

  add('linux-text-tools', 'Text power tools: cut, sort, sed and awk', 16, 'awk sed sort uniq cut text processing csv log analysis regex', {
    summary: 'Turn a messy log or a CSV file into an answer with a single line.',
    intro: `<p>Logs, settings and data exports are plain text, so a few text tools take you a long way:</p>
<ul><li><code>cut -d, -f2</code>: take column 2, where commas separate the columns</li>
<li><code>sort</code> and <code>uniq -c</code>: put equal lines together and count them</li>
<li><code>sed 's/old/new/g'</code>: find and replace</li>
<li><code>awk '{print $1}'</code>: work with columns, and do sums</li></ul>
<p>The most useful pattern of all is <code>sort | uniq -c | sort -rn</code>. It answers "what happens most often?"</p>
<p><code>uniq</code> only joins equal lines that are next to each other. That is why <code>sort</code> comes first.</p>`,
    ex: ['Counting votes', '<p>Put the ballot papers in piles by name (sort), count each pile (uniq -c), then line the piles up from tallest to shortest (sort -rn). You have an election result.</p>'],
    points: ['sort | uniq -c | sort -rn | head gives a top list from anything.', 'awk splits each line into columns: $1, $2 and so on. $0 is the whole line.', 'sed changes text as it flows past. sed -i changes the file itself, so test without -i first.', 'If a one-line command gets hard to read, move it to a script or to Python.'],
    code: [run('Questions for a web server log', String.raw`
cat > access.log << 'END'
203.0.113.5 /home 200 120
198.51.100.7 /login 401 80
203.0.113.5 /products 200 340
198.51.100.7 /login 401 75
192.0.2.44 /home 200 110
198.51.100.7 /login 401 90
END

echo "Visits per address:"
cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | awk '{print $1, $2}'

echo "Failed logins:"
awk '$3 == 401 {print $1}' access.log | sort -u

echo "Average time:"
awk '{sum += $4} END {printf "%.1f ms\n", sum / NR}' access.log

echo "Hide the addresses:"
sed -E 's/^[0-9.]+/x.x.x.x/' access.log | head -n 2`, "Visits per address:\n3 198.51.100.7\n2 203.0.113.5\n1 192.0.2.44\nFailed logins:\n198.51.100.7\nAverage time:\n135.8 ms\nHide the addresses:\nx.x.x.x /home 200 120\nx.x.x.x /login 401 80")],
    task: 'Find out which login shells are used on a real system, with one line.',
    steps: ['Run <code>cat /etc/passwd</code>. The parts of each line are separated by a colon.', 'Run <code>cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn</code> to count each shell.', 'Run <code>awk -F: \'$3 &gt;= 1000 {print $1}\' /etc/passwd</code> to list accounts with a user number of 1000 or more, which usually belong to people.'],
    quiz: [['Why is sort used before uniq?', ['uniq only joins equal lines that are next to each other', 'sort deletes copies', 'It is just tradition'], 0, 'Sorting puts equal lines side by side.'],
      ['In awk, what is $2?', ['Two dollars', 'The second column of the line', 'The second file'], 1, 'Columns are numbered from $1.'],
      ['What does sed \'s/cat/dog/g\' do?', ['Deletes cats', 'Replaces every "cat" with "dog"', 'Searches for files'], 1, 's means substitute and g means every match on the line.']]
  });

  add('linux-os-inside', 'Inside an operating system', 17, 'scheduler virtual memory paging context switch deadlock kernel cpu process thread', {
    summary: 'How one processor runs a hundred programs at once, and how memory is shared without fights.',
    intro: `<p>Your computer runs hundreds of processes on a few processor cores. The kernel's <b>scheduler</b> gives each one a tiny turn (a <b>time slice</b>), then switches. It happens so fast that everything seems to run at the same time.</p>
<p>Each process believes it has its own private memory. This is <b>virtual memory</b>: the kernel maps each process's addresses to real memory in blocks called <b>pages</b>. One program cannot read another's data.</p>
<p>When real memory is full, pages that are not being used can move to disk (<b>swap</b>). It works, but disk is much slower.</p>
<p>A <b>deadlock</b> happens when A waits for something B holds, while B waits for something A holds. Neither can ever continue.</p>`,
    ex: ['A chess master playing 20 games', '<p>The master walks from board to board and makes one move at each. Every player feels they are in a real game with the master. The master is the processor, and the rule for who is next is the scheduler.</p>'],
    points: ['A context switch saves one process and loads another. It has a small cost.', 'Threads share the memory of their process. Processes do not share memory.', 'Virtual memory keeps programs apart and lets them use more than the real memory.', 'To prevent deadlocks, always take locks in the same order.'],
    code: [{ lang: 'python', label: 'A round-robin scheduler', src: D(String.raw`
from collections import deque

def round_robin(jobs, time_slice):
    queue = deque(jobs.items())
    clock, timeline, finished = 0, [], {}
    while queue:
        name, left = queue.popleft()
        work = min(time_slice, left)
        clock += work
        timeline.append(f"{name}:{work}")
        if left > work:
            queue.append((name, left - work))      # back of the line
        else:
            finished[name] = clock
    return timeline, finished

jobs = {"music": 3, "browser": 6, "backup": 9}
for time_slice in [2, 100]:
    timeline, finished = round_robin(jobs, time_slice)
    print("Slice", time_slice, "->", " ".join(timeline))
    print("  finished at", finished)

# Virtual memory: each process has its own page table
PAGE = 4096
tables = {"music": {0: 7, 1: 3}, "browser": {0: 5}}

def real_address(process, address):
    page, offset = divmod(address, PAGE)
    if page not in tables[process]:
        return "page fault: the kernel must step in"
    return tables[process][page] * PAGE + offset

print(real_address("music", 100), real_address("browser", 100))
print(real_address("browser", 5000))`), out: "Slice 2 -> music:2 browser:2 backup:2 music:1 browser:2 backup:2 browser:2 backup:2 backup:2 backup:1\n  finished at {'music': 7, 'browser': 13, 'backup': 18}\nSlice 100 -> music:3 browser:6 backup:9\n  finished at {'music': 3, 'browser': 9, 'backup': 18}\n28772 20580\npage fault: the kernel must step in" }],
    py: true,
    task: 'Try time slices of 1 and 5. When does "music" finish? Why would you not simply use a slice of 1 on a real computer?',
    quiz: [['What does the scheduler decide?', ['Which process runs next', 'Which website to open', 'The screen colour'], 0, 'It shares processor time between processes.'],
      ['Why can one program not read another program\'s memory?', ['They are on different disks', 'Each has its own virtual memory, mapped by the kernel', 'Memory is encrypted by the screen'], 1, 'Each process has its own page table.'],
      ['A waits for B and B waits for A. This is a…', ['Deadlock', 'Page fault', 'Time slice'], 0, 'Neither can move until the other lets go.']]
  });

  add('linux-servers-ssh', 'Remote servers and SSH security', 16, 'ssh key server remote security firewall ufw fail2ban hardening scp', {
    summary: 'Log in to a computer on the other side of the world, and lock the doors behind you.',
    intro: `<p><b>SSH</b> (secure shell) opens an encrypted terminal on another computer: <code>ssh meera@203.0.113.10</code>.</p>
<p>Passwords can be guessed. <b>SSH keys</b> are far stronger. You make a pair:</p>
<ul><li>The <b>private key</b> stays on your computer. Never share it or send it to anyone.</li><li>The <b>public key</b> goes on the server. It is safe to share.</li></ul>
<p>The server sends a challenge that only the private key can answer, so no secret ever crosses the network.</p>
<p>A new server on the internet usually gets its first attack attempts within hours. Basic protection takes ten minutes, so do it on the first day.</p>`,
    ex: ['A special padlock', '<p>You can hand out copies of an open padlock (the public key) to anyone. They can lock a box with it, but only you hold the key that opens it (the private key).</p>'],
    points: ['Use keys instead of passwords, and protect the private key with a passphrase.', 'Create a normal user with sudo, and turn off root login.', 'Allow SSH in the firewall before you turn it on, or you will lock yourself out.', 'Keep a second session open while you change SSH settings, so you can undo a mistake.', 'Only log in to systems you own or have permission to use.'],
    code: [demo('Make a key and log in', `
ssh-keygen -t ed25519 -C "meera laptop"
ssh-copy-id meera@203.0.113.10        # puts the PUBLIC key on the server
ssh meera@203.0.113.10
scp report.pdf meera@203.0.113.10:    # copy a file to the server`, `
Your identification has been saved in /home/meera/.ssh/id_ed25519
Your public key has been saved in /home/meera/.ssh/id_ed25519.pub

Number of key(s) added: 1
meera@server:~$`),
    demo('First-day protection (Ubuntu)', `
sudo apt update && sudo apt upgrade
sudo ufw allow OpenSSH          # do this before enabling the firewall
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status

# In /etc/ssh/sshd_config, after you have tested your key:
#   PermitRootLogin no
#   PasswordAuthentication no
sudo sshd -t && sudo systemctl reload ssh`, `
Status: active

To                         Action      From
--                         ------      ----
OpenSSH                    ALLOW       Anywhere
443/tcp                    ALLOW       Anywhere`)],
    task: 'Make a practice key pair and look at both halves.',
    steps: ['Run <code>ssh-keygen -t ed25519 -f practice -N ""</code>. This makes a key only for practice.', 'Look at the public half with <code>cat practice.pub</code>. This is the part you would share.', 'Run <code>ls -l practice*</code> and compare the permissions. Then delete both with <code>rm practice practice.pub</code>.', 'For a fun next step, play the free <a href="https://overthewire.org/wargames/bandit/" target="_blank" rel="noopener">Bandit game</a>, which teaches SSH and Linux one level at a time. It is built for legal practice.'],
    quiz: [['Which key goes on the server?', ['The private key', 'The public key', 'Both'], 1, 'The private key never leaves your computer.'],
      ['What must you do before enabling the firewall on a remote server?', ['Allow SSH', 'Delete the logs', 'Turn off the server'], 0, 'Otherwise the firewall blocks your own connection.'],
      ['Why turn off password login?', ['Passwords are slow to type', 'Attackers constantly guess passwords, and keys cannot be guessed in practice', 'It saves disk space'], 1, 'Automated guessing is the most common attack on SSH.']]
  });

  add('linux-project-monitor', 'Master project: a server health monitor', 25, 'project cron monitoring script automation logs report capstone sre', {
    summary: 'Build a script that checks a server, warns you about problems, and runs by itself every five minutes.',
    intro: `<p>System administrators do not stare at screens. They write small tools that watch for them. This project joins everything: files, permissions, pipes, awk, scripts and scheduling.</p>
<p>The script reads the numbers, compares each with a <b>limit</b>, writes a line to a log, and ends with a useful exit code so other tools can react.</p>
<p>To run it on a schedule, use <b>cron</b>. A cron line has five time fields and a command:</p>
<p><code>*/5 * * * * /home/meera/health.sh</code> means every 5 minutes. The fields are minute, hour, day of the month, month and day of the week.</p>`,
    ex: ['A smoke alarm', '<p>You do not walk around the house sniffing for smoke. A small device checks all the time, stays quiet when things are fine, and makes noise only when it matters. Good monitoring is the same.</p>'],
    points: ['Separate reading, checking and reporting. Each part is then easy to test.', 'Test with made-up data first, so you can see the warnings work before a real problem.', 'Warn only about things a person must act on. Too many alerts and people stop reading.', 'Use full paths in cron, because it runs with very few settings.', 'Next steps: Prometheus and Grafana do this for hundreds of servers, for free.'],
    code: [run('health.sh, tested with sample data', String.raw`
cat > health.sh << 'END'
#!/bin/bash
# Reads lines of "name value limit" and reports anything over its limit.
set -euo pipefail
input="$1"
log="$2"

report=$(awk '
  $2 > $3 { print "WARN " $1 " is at " $2 "% (limit " $3 "%)"; next }
          { print "ok   " $1 " " $2 "%" }' "$input")

echo "$report"
problems=$(echo "$report" | grep -c "^WARN" || true)
echo "problems=$problems" >> "$log"
[ "$problems" -eq 0 ]                 # exit code 0 only if all is well
END

printf 'cpu 35 80\nmemory 91 85\ndisk 62 90\n' > bad.txt
printf 'cpu 20 80\nmemory 40 85\ndisk 62 90\n' > good.txt

bash health.sh bad.txt health.log  || echo ">> send an alert"
echo
bash health.sh good.txt health.log && echo ">> stay quiet"
echo
cat health.log`, "ok   cpu 35%\nWARN memory is at 91% (limit 85%)\nok   disk 62%\n>> send an alert\n\nok   cpu 20%\nok   memory 40%\nok   disk 62%\n>> stay quiet\n\nproblems=1\nproblems=0"),
    demo('Read the real numbers and schedule it', `
# Memory and disk use in percent, in the format the script expects
free | awk '/^Mem/ {printf "memory %d 85\\n", $3 / $2 * 100}' >  now.txt
df /  | awk 'NR == 2 {sub("%", "", $5); print "disk", $5, 90}' >> now.txt
cat now.txt

crontab -e      # then add a line such as this one:
# */5 * * * * cd /home/meera && ./health.sh now.txt health.log`, `
memory 47 85
disk 45 90`)],
    task: 'Build the monitor yourself, then make it better.',
    steps: ['Type the script into a file, or paste it with your browser\'s paste shortcut, and test it with the two sample files.', 'Challenge 1: add the date and time to every log line with <code>$(date +%FT%T)</code>.', 'Challenge 2: write a second script that creates <code>now.txt</code> and then calls <code>health.sh</code>. Put that one in cron. (Scheduling needs a full Linux system, such as a virtual machine or WSL. In WebVM, run it by hand.)', 'Challenge 3: warn only after two bad results in a row. This is how real monitoring avoids false alarms.', 'Master check: delete everything and write it again from memory, then explain each line to a friend.'],
    quiz: [['What does */5 * * * * mean in cron?', ['Every 5 hours', 'Every 5 minutes', 'Five times a year'], 1, 'The first field is minutes, and */5 means every fifth one.'],
      ['Why does the script end with an exit code?', ['So other tools can react to the result', 'To make it shorter', 'Cron requires the number 5'], 0, 'Zero means healthy, so "health.sh || send alert" just works.'],
      ['Why test with sample data?', ['It is quicker than waiting for a real problem', 'Real data is not allowed', 'awk needs it'], 0, 'You can prove the warning works before you depend on it.']]
  });
})();
