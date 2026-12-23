// DevOps: 11 lessons, beginner to master. Python models run in the browser. Bash examples with run: true are run by
// tests/check-outputs.mjs. Docker, Kubernetes and Terraform output is example output.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  // In this file, a section sign stands for the dollar sign before a brace, which JavaScript would treat as its own.
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, '').replace(/§/g, '$'); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function py(label, src, out) { return { lang: 'python', label: label, src: D(src), out: out }; }
  function run(label, src, out) { return { lang: 'bash', label: label, src: D(src), out: out, run: true }; }
  function file(lang, label, src) { return { lang: lang, label: label, src: D(src) }; }
  function demo(label, src, out) { return { lang: 'bash', label: label, src: D(src), outLabel: 'Example output (yours will differ)', out: D(out) }; }
  function add(id, title, minutes, tags, o) {
    var first = o.code.filter(function (c) { return c.lang === 'python'; })[0];
    TP.lessons.push({
      id: id, topic: 'devops', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: o.code,
      tryit: o.link ? { link: { label: o.link[0], url: o.link[1] }, task: o.task, steps: o.steps } : { lang: 'python', task: o.task, starter: first.src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('devops-basics', 'What DevOps really means', 12, 'devops culture automation pipeline dora metrics continuous delivery agile', {
    summary: 'Not a tool and not only a job title: a way to deliver small changes quickly and safely.',
    intro: `<p>In the past, developers wrote code and "threw it over the wall" to operations, who had to keep it running. Developers wanted change and operations wanted calm, so they often worked against each other.</p>
<p><b>DevOps</b> puts both on one team with one goal: useful changes that reach users quickly <b>and</b> keep working.</p>
<p>The work is a loop: plan → code → build → test → release → run → watch → plan again. Machines do the repeated parts.</p>
<p>Four well-known numbers, the <b>DORA metrics</b>, show how well it works:</p>
<ul><li>How <b>often</b> do you release?</li><li>How long from finished code to users (<b>lead time</b>)?</li><li>How many releases cause a problem (<b>change failure rate</b>)?</li><li>How fast do you <b>recover</b>?</li></ul>`,
    ex: ['Moving house', '<p>Moving everything in one giant truck once a year is slow, scary, and hard to fix if something breaks. Carrying one small box every day is easy. If a cup breaks, you know exactly which box it was in.</p>'],
    points: ['Small, frequent changes are safer than rare, big ones.', 'If something hurts, do it more often and automate it.', 'You build it, you run it: the team that writes the code also cares for it in production.', 'Tools help, but sharing responsibility is the real change.', 'After a failure, ask "what allowed this?" and not "who did this?"'],
    code: [py('Measure your own team', String.raw`
from datetime import datetime
from statistics import median

# code finished, released to users, did it cause a problem?, minutes until fixed
releases = [
    ("2026-03-02 10:00", "2026-03-02 15:00", False, 0),
    ("2026-03-03 09:00", "2026-03-04 11:00", True, 45),
    ("2026-03-05 14:00", "2026-03-05 16:00", False, 0),
    ("2026-03-09 11:00", "2026-03-09 12:30", False, 0),
    ("2026-03-11 10:00", "2026-03-13 10:00", True, 15),
]

def hours(start, end):
    return (datetime.fromisoformat(end) - datetime.fromisoformat(start)).total_seconds() / 3600

lead = [hours(done, live) for done, live, _, _ in releases]
broken = [fix for _, _, problem, fix in releases if problem]
print("Releases in two weeks:", len(releases))
print("Middle lead time:", median(lead), "hours")
print(f"Releases with a problem: {len(broken) / len(releases):.0%}")
print("Middle time to recover:", median(broken), "minutes")
print("Slowest release took", max(lead), "hours. Ask why!")`, "Releases in two weeks: 5\nMiddle lead time: 5.0 hours\nReleases with a problem: 40%\nMiddle time to recover: 30.0 minutes\nSlowest release took 48.0 hours. Ask why!")],
    task: 'Add three more releases, each finished within one hour and without problems. How do the four numbers change?',
    quiz: [['What is the main idea of DevOps?', ['Developers and operations share one goal and automate the path to users', 'Buying Kubernetes', 'Working at night'], 0, 'Tools support the idea, but they are not the idea.'],
      ['Why are small releases safer?', ['They need no tests', 'There is less to check, and the cause of a problem is easy to find', 'Users do not notice them'], 1, 'One small change is easy to understand and to undo.'],
      ['Which one is a DORA metric?', ['Lines of code written', 'How quickly you recover from a failure', 'Hours in meetings'], 1, 'The four are release frequency, lead time, change failure rate and recovery time.']]
  });

  add('devops-git-teamwork', 'Git for teams: branches, reviews and conflicts', 15, 'git branch merge conflict pull request review trunk based', {
    summary: 'Work on the same code without stepping on each other, and fix a merge conflict without fear.',
    intro: `<p>You know the <a href="#lesson-git-basics">basics of Git</a>. In a team, nobody works directly on <code>main</code>. The usual flow is:</p>
<ol><li>Make a <b>branch</b> for one small task.</li><li>Commit and push it.</li><li>Open a <b>pull request</b> (PR): "please look at this and add it to main".</li><li>Tests run by themselves, and a colleague reviews.</li><li>Merge, then delete the branch.</li></ol>
<p>A <b>merge conflict</b> happens when two people change the same lines. Git does not guess. It shows both versions and lets a person decide.</p>
<p>Short branches (one or two days) cause few conflicts. This habit is called <b>trunk-based development</b>.</p>`,
    ex: ['Two cooks and one recipe', '<p>One writes "2 spoons of sugar" and the other writes "honey" on the same line. A machine cannot know which is right. The cooks talk, choose, and write one clean line. That is all a merge conflict is.</p>'],
    points: ['One branch, one topic. Small PRs get better reviews.', 'Between <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> and <code>=======</code> is your version. Between <code>=======</code> and <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> is the other one.', 'To fix a conflict: edit the file, delete the markers, then git add and git commit.', 'Lost? git merge --abort takes you back to before the merge.', 'Review the code, not the person. Ask questions and explain why.'],
    code: [run('Make a conflict, and solve it', String.raw`
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1     # practice settings only
git init -q -b main shop && cd shop
git config user.name "Meera" && git config user.email "meera@example.com"

echo "Open 9 to 5" > hours.txt
git add . && git commit -q -m "Add opening hours"

git switch -q -c longer-day                   # a branch for one task
echo "Open 9 to 8" > hours.txt
git commit -q -am "Stay open longer"

git switch -q main                            # meanwhile, on main...
echo "Open 8 to 5" > hours.txt
git commit -q -am "Open earlier"

git merge longer-day > /dev/null || echo "Conflict! The file now says:"
cat hours.txt

echo "Open 8 to 8" > hours.txt                # a person decides
git add hours.txt && git commit -q -m "Merge longer-day: open 8 to 8"
echo "Solved:"; cat hours.txt
git log --oneline --format="%s"`, "Conflict! The file now says:\n<<<<<<< HEAD\nOpen 8 to 5\n=======\nOpen 9 to 8\n>>>>>>> longer-day\nSolved:\nOpen 8 to 8\nMerge longer-day: open 8 to 8\nOpen earlier\nStay open longer\nAdd opening hours")],
    link: ['Learn Git Branching', 'https://learngitbranching.js.org/'],
    task: 'Practise branches and merges in a free visual game. No sign-up is needed.',
    steps: ['Open the site and close the welcome message.', 'Do the first four levels of "Introduction Sequence". Watch how the picture changes with each command.', 'Then do the tab "Remote", which teaches push and pull.', 'If you have Git on your computer, type the example from this lesson and solve the conflict in your own words.'],
    quiz: [['When does a merge conflict happen?', ['When two branches change the same lines', 'When the internet is slow', 'On every merge'], 0, 'Changes in different places are joined automatically.'],
      ['What is a pull request?', ['A download', 'A request to review a branch and add it to main', 'A type of error'], 1, 'It is where tests and reviews happen before the code is merged.'],
      ['How can you have fewer conflicts?', ['Long branches', 'Small branches that are merged within a day or two', 'Never use branches'], 1, 'The longer a branch lives, the more the others change meanwhile.']]
  });

  add('devops-containers', 'Containers and Docker', 17, 'docker container image dockerfile layer registry volume port', {
    summary: 'End "it works on my machine" for good. Pack an app once and run it anywhere.',
    intro: `<p>A <b>container</b> holds your app and everything it needs: the right language version, libraries and settings. It runs the same on your laptop and on a server.</p>
<ul><li>A <b>Dockerfile</b> is the recipe.</li><li>An <b>image</b> is the packed result. It never changes.</li><li>A <b>container</b> is a running copy of an image. You can start many from one image.</li><li>A <b>registry</b>, such as Docker Hub, stores images.</li></ul>
<p>A container is not a virtual machine. It shares the kernel of the host, so it is small and starts in seconds.</p>
<p>An image is built in <b>layers</b>, one for each step. If a step and everything before it did not change, Docker uses the saved layer. So copy the things that rarely change first.</p>`,
    ex: ['Shipping containers', '<p>Before 1956, ships were loaded by hand, box by box. Then came one standard steel container. Cranes, trains and ships do not care what is inside. Software containers did the same for servers.</p>'],
    points: ['Image = recipe result that never changes. Container = one running copy.', 'Files inside a container disappear with it. Keep data in a volume or a database.', 'Copy the list of libraries and install them before you copy your code. Builds become much faster.', 'Use small base images, run as a normal user, and never put secrets in an image.', 'Do not rely on the tag "latest". Name an exact version.'],
    code: [py('Why the order in a Dockerfile matters', String.raw`
import hashlib

def build(steps, files, saved):
    """Each layer's key depends on the step, its files and the layer before it."""
    key, seconds = "", 0
    for command, uses, cost in steps:
        content = "".join(files[name] for name in uses)
        key = hashlib.sha256((key + command + content).encode()).hexdigest()
        if key in saved:
            state = "saved"
        else:
            saved.add(key)
            seconds += cost
            state = f"built in {cost}s"
        print(f"   {command:<28} {state}")
    print("   total:", seconds, "seconds")

slow = [("COPY everything", ["libraries.txt", "app.py"], 1), ("RUN install libraries", [], 60)]
fast = [("COPY libraries.txt", ["libraries.txt"], 1), ("RUN install libraries", [], 60), ("COPY app.py", ["app.py"], 1)]

for name, steps in [("Slow order", slow), ("Fast order", fast)]:
    saved = set()
    print(name + ", first build")
    build(steps, {"libraries.txt": "flask", "app.py": "v1"}, saved)
    print(name + ", after a small change in app.py")
    build(steps, {"libraries.txt": "flask", "app.py": "v2"}, saved)`, "Slow order, first build\n   COPY everything              built in 1s\n   RUN install libraries        built in 60s\n   total: 61 seconds\nSlow order, after a small change in app.py\n   COPY everything              built in 1s\n   RUN install libraries        built in 60s\n   total: 61 seconds\nFast order, first build\n   COPY libraries.txt           built in 1s\n   RUN install libraries        built in 60s\n   COPY app.py                  built in 1s\n   total: 62 seconds\nFast order, after a small change in app.py\n   COPY libraries.txt           saved\n   RUN install libraries        saved\n   COPY app.py                  built in 1s\n   total: 1 seconds"),
    file('dockerfile', 'A good Dockerfile for a small Python app', String.raw`
FROM python:3.13-slim
WORKDIR /app

# The list of libraries changes rarely, so it comes first
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Do not run as root
RUN useradd --create-home appuser
USER appuser

EXPOSE 8000
CMD ["python", "app.py"]`),
    demo('Build it and run it', `
docker build -t my-shop:1.0 .
docker run -d --name shop -p 8000:8000 my-shop:1.0
docker ps
docker logs shop
docker rm -f shop`, `
CONTAINER ID   IMAGE         COMMAND           STATUS         PORTS                    NAMES
3f1c9a7be210   my-shop:1.0   "python app.py"   Up 3 seconds   0.0.0.0:8000->8000/tcp   shop
Listening on port 8000`)],
    task: 'Add a step "RUN tests" (20 seconds) at the end of the fast order. Does it run again after a change in app.py? Docker is free to install on your own computer for personal use, and ' + A('https://docs.docker.com/get-started/', 'its official guide') + ' is a good next step.',
    quiz: [['What is the difference between an image and a container?', ['None', 'An image is the packed app, a container is a running copy', 'A container is bigger'], 1, 'One image can start many containers.'],
      ['Your container is removed. What happens to files saved inside it?', ['They are gone', 'They move to the image', 'They are emailed to you'], 0, 'Use a volume or a database for data that must stay.'],
      ['Why install libraries before copying your code?', ['It is a law', 'The slow step can then be reused when only the code changes', 'Code does not work otherwise'], 1, 'Docker reuses layers until the first change.']]
  });

  add('devops-compose', 'Many containers together: Docker Compose', 14, 'docker compose yaml service network volume healthcheck environment', {
    summary: 'Describe your app, database and cache in one file, and start everything with one command.',
    intro: `<p>A real app needs several parts: the app itself, a database, perhaps a cache. Starting each by hand is slow and easy to get wrong. <b>Docker Compose</b> describes all of them in one <b>YAML</b> file.</p>
<p>YAML shows structure with spaces: things that are further in belong to the thing above. Always use spaces, never tabs.</p>
<ul><li>Each entry under <code>services</code> is a container.</li><li>Services find each other <b>by name</b>. The app reaches the database at the host name <code>db</code>.</li><li>A <b>volume</b> keeps data when a container is replaced.</li><li>A <b>health check</b> tells if a service is really ready, not only started.</li></ul>
<p>Compose is great on one machine, for development and small sites. For many machines, see Kubernetes later on this path.</p>`,
    ex: ['A stage plan', '<p>A band does not explain its setup every evening. It hands over one page: drums here, two microphones there, piano on the left. Every stage crew can build the same show from that page.</p>'],
    points: ['One file, one command: docker compose up -d. Stop with docker compose down.', 'docker compose down -v also deletes the volumes, which means your data.', 'depends_on with a health check starts the app only when the database is ready.', 'Keep passwords out of the file. Read them from the environment, and keep the .env file out of Git.', 'Open a port to the outside only for the parts that need it. The database does not.'],
    code: [py('In which order must the parts start?', String.raw`
services = {
    "web": ["api"],
    "api": ["db", "cache"],
    "worker": ["db", "queue"],
    "db": [], "cache": [], "queue": [],
}

def start_order(needs):
    order, waiting = [], dict(needs)
    while waiting:
        ready = sorted(s for s, deps in waiting.items() if all(d in order for d in deps))
        if not ready:
            raise ValueError("circle: " + ", ".join(sorted(waiting)))
        print("start together:", ", ".join(ready))
        order += ready
        for s in ready:
            del waiting[s]
    return order

start_order(services)

services["db"] = ["web"]                 # a mistake: now everyone waits for everyone
try:
    start_order(services)
except ValueError as error:
    print("Error,", error)`, "start together: cache, db, queue\nstart together: api, worker\nstart together: web\nstart together: cache, queue\nError, circle: api, db, web, worker"),
    file('yaml', 'compose.yaml', String.raw`
services:
  app:
    build: .
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgresql://shop:§{DB_PASSWORD}@db:5432/shop
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:17
    environment:
      POSTGRES_USER: shop
      POSTGRES_PASSWORD: §{DB_PASSWORD}
      POSTGRES_DB: shop
    volumes:
      - shop-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U shop"]
      interval: 5s
      retries: 10

volumes:
  shop-data:`),
    demo('Start, look and stop', `
docker compose up -d
docker compose ps
docker compose logs app
docker compose down`, `
NAME         IMAGE         SERVICE   STATUS                    PORTS
shop-app-1   shop-app      app       Up 4 seconds              0.0.0.0:8000->8000/tcp
shop-db-1    postgres:17   db        Up 10 seconds (healthy)   5432/tcp`)],
    task: 'Add a "mail" service that needs "queue", and make "web" need "mail" too. In which round does web start now?',
    quiz: [['How does the app find the database in Compose?', ['By the service name, such as db', 'By guessing the IP address', 'It cannot'], 0, 'Compose gives every service a name on a private network.'],
      ['What does docker compose down -v do?', ['Shows the version', 'Stops everything and deletes the volumes', 'Makes a video'], 1, 'Your database files are gone, so use it with care.'],
      ['Where should the database password be?', ['In compose.yaml in Git', 'In the environment or a secret store, outside Git', 'In the image'], 1, 'Anything in Git stays in the history for ever.']]
  });

  add('devops-ci-cd', 'CI/CD: test and publish automatically', 17, 'ci cd continuous integration delivery deployment github actions workflow pipeline artifact', {
    summary: 'Every push is tested within minutes, and good code goes live without a nervous Friday evening.',
    intro: `<ul><li><b>Continuous integration</b> (CI): each change is built and tested automatically.</li><li><b>Continuous delivery</b> (CD): each good change is ready to go live with one click.</li><li><b>Continuous deployment</b>: it goes live without the click.</li></ul>
<p>A <b>pipeline</b> is a list of steps. If one fails, it stops, and nothing bad reaches the users. Put quick checks first, so you learn about mistakes within a minute.</p>
<p>In <b>GitHub Actions</b>, a pipeline is a YAML file in <code>.github/workflows/</code>. A <b>workflow</b> has <b>jobs</b>, and jobs have <b>steps</b>. Public repositories can use it free of charge. GitLab CI and Jenkins follow the same ideas.</p>
<p>Build <b>once</b>, and send the same result (the <b>artifact</b>) to the test system and then to production.</p>`,
    ex: ['A car factory', '<p>Each car passes the same stations. If the brake test fails, the belt stops, and the car never reaches a customer. Nobody has to remember to test the brakes, because the belt always goes through that station.</p>'],
    points: ['Fast checks first: style, then unit tests, then slow browser tests.', 'A red pipeline is the first thing to fix. Do not get used to it.', 'Tests that fail at random destroy trust. Fix them or remove them.', 'Store secrets in the CI system, never in the workflow file.', 'Give the pipeline only the rights that it needs, with permissions: at the top.'],
    code: [py('A tiny pipeline engine', String.raw`
import time

def style(code):
    long = [n for n, line in enumerate(code.splitlines(), 1) if len(line) > 60]
    return not long, f"long lines: {long}" if long else "clean"

def tests(code):
    box = {}
    exec(code, box)                                   # our own code, so this is fine here
    cases = [((100, 10), 90), ((50, 0), 50), ((80, 100), 0)]
    bad = [(args, box["price"](*args), want) for args, want in cases if box["price"](*args) != want]
    return not bad, f"failed: {bad}" if bad else f"{len(cases)} passed"

def deploy(code):
    return True, "live!"

def pipeline(name, code):
    print(name)
    for step in (style, tests, deploy):               # quick checks first
        ok, note = step(code)
        print("  ", "PASS" if ok else "FAIL", step.__name__, "-", note)
        if not ok:
            print("   stopped, users see no change")
            return False
    return True

pipeline("Change 1", "def price(amount, percent):\n    return amount - percent")
pipeline("Change 2", "def price(amount, percent):\n    return amount * (100 - percent) / 100")`, "Change 1\n   PASS style - clean\n   FAIL tests - failed: [((80, 100), -20, 0)]\n   stopped, users see no change\nChange 2\n   PASS style - clean\n   PASS tests - 3 passed\n   PASS deploy - live!"),
    file('yaml', '.github/workflows/check.yml', String.raw`
name: Check
on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.13"
          cache: pip
      - run: pip install -r requirements.txt
      - run: python -m pytest

  deploy:
    needs: test                          # only if the tests passed
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
        env:
          DEPLOY_TOKEN: §{{ secrets.DEPLOY_TOKEN }}`)],
    task: 'Look at change 1: which test caught the mistake? Add a "security" step that fails if the code contains the word "password =". Where in the pipeline should it go? Newer versions of the actions may exist, so check the ' + A('https://docs.github.com/en/actions', 'GitHub Actions guide') + ' before you copy the file.',
    quiz: [['A test fails in the pipeline. What should happen?', ['It stops, and nothing is released', 'It releases anyway', 'The test is deleted'], 0, 'That is the whole purpose: bad changes do not reach users.'],
      ['What is the difference between delivery and deployment?', ['None', 'Delivery waits for a person to click, deployment does not', 'Deployment has no tests'], 1, 'Both are automated and tested. Only the last click differs.'],
      ['Where do you store the deploy token?', ['In the YAML file', 'In the secrets of the CI system', 'In a comment'], 1, 'The file is visible to everyone who can read the code.']]
  });

  add('devops-iac', 'Infrastructure as code: Terraform and Ansible', 16, 'terraform ansible infrastructure as code state plan apply drift idempotent declarative', {
    summary: 'Describe your servers in text files. Then rebuild, review and undo them like any other code.',
    intro: `<p>Clicking in a cloud console works once. Then nobody remembers what was clicked. With <b>infrastructure as code</b> (IaC), the files in Git <b>are</b> the description of your systems.</p>
<p>Most tools are <b>declarative</b>: you write what you want ("two servers"), and the tool works out the steps. If you run it again, nothing happens, because everything is already right. That is called <b>idempotent</b>.</p>
<ul><li><b>Terraform</b> (and its open-source relative <b>OpenTofu</b>) creates cloud things: networks, servers, databases.</li><li><b>Ansible</b> sets up what is <b>inside</b> servers: programs, users and files.</li></ul>
<p>Terraform remembers what it made in a <b>state</b> file. <code>plan</code> shows the changes, and <code>apply</code> makes them. If someone changes something by hand, reality and code differ. This is <b>drift</b>.</p>`,
    ex: ['An architect\'s drawing', '<p>If a house burns down, you can build the same one from the drawing. Without it, you have only memories. And if someone moves a wall secretly, you can compare the house with the drawing and see it.</p>'],
    points: ['Always read the plan before you apply. Look hard at every "destroy".', 'Keep the state in shared, locked storage and not in Git, because it can contain secrets.', 'No changes by hand. Change the code, get a review, apply.', 'Use modules for parts that repeat, and keep test and production separate.', 'Try the idea free on your own computer with the Docker examples in the ' + A('https://developer.hashicorp.com/terraform/tutorials', 'Terraform tutorials') + '.'],
    code: [py('How "plan" and "apply" work', String.raw`
def plan(wanted, real):
    steps = []
    for name in sorted(wanted.keys() | real.keys()):
        if name not in real:
            steps.append(("+ create", name, wanted[name]))
        elif name not in wanted:
            steps.append(("- destroy", name, None))
        elif wanted[name] != real[name]:
            change = {k: f"{real[name].get(k)} -> {v}" for k, v in wanted[name].items() if real[name].get(k) != v}
            steps.append(("~ change", name, change))
    return steps

def apply(steps, wanted, real):
    for action, name, _ in steps:
        if action == "- destroy":
            del real[name]
        else:
            real[name] = dict(wanted[name])

def show(title, steps):
    print(title)
    for action, name, detail in steps:
        print("  ", action, name, detail or "")
    if not steps:
        print("   no changes, everything is as described")

code = {"web": {"size": "small", "count": 2}, "database": {"size": "medium"}}
cloud = {"old-test": {"size": "small"}}

steps = plan(code, cloud)
show("First plan", steps)
apply(steps, code, cloud)
show("Second plan", plan(code, cloud))

cloud["web"]["size"] = "huge"                    # someone clicked in the console
show("After a change by hand (drift)", plan(code, cloud))`, "First plan\n   + create database {'size': 'medium'}\n   - destroy old-test \n   + create web {'size': 'small', 'count': 2}\nSecond plan\n   no changes, everything is as described\nAfter a change by hand (drift)\n   ~ change web {'size': 'huge -> small'}"),
    file('hcl', 'main.tf: a web server in Docker, described for Terraform', String.raw`
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

resource "docker_image" "nginx" {
  name = "nginx:1.28"
}

resource "docker_container" "web" {
  name  = "web"
  image = docker_image.nginx.image_id
  ports {
    internal = 80
    external = 8080
  }
}`),
    file('yaml', 'playbook.yml: the same idea with Ansible', String.raw`
- name: Set up web servers
  hosts: web
  become: true
  tasks:
    - name: nginx is installed
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true

    - name: nginx is running and starts at boot
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true`)],
    task: 'Rename "database" to "db" in the code after the first apply, and make a new plan. What would happen to the data? This surprise is why people read plans carefully.',
    quiz: [['You run the same code twice. What should the second run do?', ['Create everything again', 'Nothing, because all is as described', 'Delete everything'], 1, 'Good infrastructure code is idempotent.'],
      ['What is drift?', ['Reality no longer matches the code', 'A slow network', 'A type of server'], 0, 'It usually comes from changes made by hand.'],
      ['The plan says "- destroy database". What do you do?', ['Apply quickly', 'Stop, and find out why', 'Ignore it'], 1, 'Terraform does exactly what the plan says, and the data would be gone.']]
  });

  add('devops-kubernetes', 'Kubernetes: a manager for containers', 18, 'kubernetes k8s pod deployment service ingress cluster node kubectl reconcile', {
    summary: 'Tell it "I want three copies" and it keeps that promise, even when machines die at night.',
    intro: `<p>One machine can run a few containers. With hundreds of containers on many machines, someone must decide where each one runs, restart broken ones and replace old versions. That is the job of <b>Kubernetes</b> (K8s).</p>
<ul><li><b>Cluster</b>: all machines together. Each machine is a <b>node</b>.</li><li><b>Pod</b>: the smallest unit, usually one container.</li><li><b>Deployment</b>: "keep 3 copies of this version running".</li><li><b>Service</b>: one steady address for pods that come and go.</li><li><b>Ingress</b> or <b>Gateway</b>: brings web traffic from outside to the right service.</li></ul>
<p>The central idea is the <b>control loop</b>: compare what you want with what is there, fix the difference, and repeat for ever.</p>
<p>Kubernetes is powerful and takes work. Many small projects are better off with Compose or a simple cloud container service.</p>`,
    ex: ['A thermostat', '<p>You set 21 degrees. You do not say "heat for ten minutes". The thermostat measures, compares and acts, again and again. Open a window, and it reacts by itself. Kubernetes is a thermostat for software.</p>'],
    points: ['You describe the goal in YAML. The control loop does the rest.', 'Pods are temporary. Never depend on one pod or its address.', 'Readiness check: may it receive visitors? Liveness check: must it be restarted?', 'Set requests (needs) and limits (maximum) for memory, or one pod can harm its neighbours.', 'Do not start with Kubernetes. Start when simpler tools hurt.'],
    code: [py('The control loop in 40 lines', String.raw`
import itertools

numbers = itertools.count(1)
nodes = {"node-a": 3, "node-b": 3}               # free places on each machine
pods = {}                                        # pod name -> (version, node)
wanted = {"copies": 3, "version": "v1"}

def free(node):
    return nodes[node] - sum(n == node for _, n in pods.values())

def one_step():
    """Fix ONE difference between wanted and real. Return what was done."""
    old = sorted(p for p, (v, _) in pods.items() if v != wanted["version"])
    if len(pods) < wanted["copies"] + (1 if old else 0):
        node = max(sorted(nodes), key=free, default=None)
        if node is None or free(node) <= 0:
            return None
        name = f"pod-{next(numbers)}"
        pods[name] = (wanted["version"], node)
        return f"start {name} ({wanted['version']}) on {node}"
    if old or len(pods) > wanted["copies"]:
        victim = (old or sorted(pods))[0]
        del pods[victim]
        return f"stop {victim}"

def settle(title):
    print(title)
    while action := one_step():
        print("  ", action)
    print("   now:", ", ".join(f"{p}={v}@{n}" for p, (v, n) in pods.items()))

settle("Start")
del pods["pod-2"]
settle("A pod crashed")
nodes.pop("node-a")
for name in [p for p, (_, n) in pods.items() if n == "node-a"]:
    del pods[name]
settle("A whole machine died")
nodes["node-c"] = 3
wanted["version"] = "v2"
settle("Rolling update to v2")`, "Start\n   start pod-1 (v1) on node-a\n   start pod-2 (v1) on node-b\n   start pod-3 (v1) on node-a\n   now: pod-1=v1@node-a, pod-2=v1@node-b, pod-3=v1@node-a\nA pod crashed\n   start pod-4 (v1) on node-b\n   now: pod-1=v1@node-a, pod-3=v1@node-a, pod-4=v1@node-b\nA whole machine died\n   start pod-5 (v1) on node-b\n   start pod-6 (v1) on node-b\n   now: pod-4=v1@node-b, pod-5=v1@node-b, pod-6=v1@node-b\nRolling update to v2\n   start pod-7 (v2) on node-c\n   stop pod-4\n   start pod-8 (v2) on node-c\n   stop pod-5\n   start pod-9 (v2) on node-b\n   stop pod-6\n   now: pod-7=v2@node-c, pod-8=v2@node-c, pod-9=v2@node-b"),
    file('yaml', 'deployment.yaml', String.raw`
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shop
spec:
  replicas: 3
  selector:
    matchLabels:
      app: shop
  template:
    metadata:
      labels:
        app: shop
    spec:
      containers:
        - name: shop
          image: registry.example.com/shop:1.4.2
          ports:
            - containerPort: 8000
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { memory: 256Mi }
---
apiVersion: v1
kind: Service
metadata:
  name: shop
spec:
  selector:
    app: shop
  ports:
    - port: 80
      targetPort: 8000`),
    demo('The commands you use every day', `
kubectl apply -f deployment.yaml
kubectl get pods
kubectl logs deployment/shop
kubectl rollout status deployment/shop
kubectl rollout undo deployment/shop      # go back to the version before`, `
deployment.apps/shop created
service/shop created
NAME                    READY   STATUS    RESTARTS   AGE
shop-7d9c6b5f4d-2xkqp   1/1     Running   0          12s
shop-7d9c6b5f4d-8zv7m   1/1     Running   0          12s
shop-7d9c6b5f4d-qw4lt   1/1     Running   0          12s`)],
    task: 'After the update, set wanted["copies"] = 5 and settle again. Then ask for 10 copies. What happens when there is no room, and what would you do about it? For real practice, the ' + A('https://kubernetes.io/docs/tutorials/', 'official tutorials') + ' show how to run a small cluster on your own computer.',
    quiz: [['What is a pod?', ['The smallest unit in Kubernetes, usually one container', 'A whole data centre', 'A password'], 0, 'Deployments create pods and replace them.'],
      ['A pod crashes at 3 am. What happens?', ['Someone must get up', 'Kubernetes starts a new one', 'The site is deleted'], 1, 'The control loop sees two instead of three, and fixes it.'],
      ['Why do you need a Service?', ['Pods come and go, and a Service gives a steady address', 'To pay the bill', 'To write YAML'], 0, 'It also spreads the traffic over all healthy pods.']]
  });

  add('devops-release-strategies', 'Releasing without fear', 15, 'rolling blue green canary feature flag rollback deployment migration', {
    summary: 'Rolling, blue-green and canary releases, plus the switch that turns a feature off in a second.',
    intro: `<p>A release should be boring. These methods limit the damage if something is wrong:</p>
<ul><li><b>Rolling</b>: replace servers one by one. Simple and common.</li><li><b>Blue-green</b>: run the new version (green) next to the old one (blue), test it, and switch all visitors at once. To undo, switch back.</li><li><b>Canary</b>: send 1% of visitors to the new version, watch the numbers, then 10%, 50% and 100%.</li><li><b>Feature flag</b>: the code is live but switched off. Turn it on for some users, and off again without a release.</li></ul>
<p>The hard part is the <b>database</b>, because old and new code run at the same time. Change it in small steps: first <b>add</b> the new column, then use it, and remove the old one only when nobody needs it. This is called <b>expand and contract</b>.</p>`,
    ex: ['A new recipe in a restaurant', '<p>You do not change the whole menu on Saturday night. You offer the new soup to one table and watch their faces. If they smile, you offer it to ten tables. If not, only one table had a bad soup.</p>'],
    points: ['Decide before the release: which numbers tell you to go back?', 'Going back must be quick, practised and possible for everyone on the team.', 'The same user should always see the same version. A hash of the user ID does that.', 'Remove old feature flags, or the code becomes a maze.', 'Releasing code and showing a feature to users are two separate decisions.'],
    code: [py('A canary that judges itself', String.raw`
import hashlib

def group(user):                                    # always the same number 0-99 for one user
    return int(hashlib.sha256(user.encode()).hexdigest(), 16) % 100

print("Same user, same group:", group("anu") == group("anu"))
users = [f"user{n}" for n in range(10_000)]
print("Share in a 10% canary:", sum(group(u) < 10 for u in users) / len(users))

def error_rate(version, percent):
    """Pretend monitoring: version 2.1 breaks when many people use it."""
    normal = 0.010
    if version == "2.1" and percent >= 10:
        return 0.060
    return normal

def release(version, limit=0.02):
    print("Release", version)
    for percent in (1, 10, 50, 100):
        rate = error_rate(version, percent)
        print(f"   {percent:>3}% of users, errors {rate:.1%}")
        if rate > limit:
            print(f"   too many errors: back to 0%. {100 - percent}% of users never saw it.")
            return False
    print("   finished")
    return True

release("2.0")
release("2.1")`, "Same user, same group: True\nShare in a 10% canary: 0.0991\nRelease 2.0\n     1% of users, errors 1.0%\n    10% of users, errors 1.0%\n    50% of users, errors 1.0%\n   100% of users, errors 1.0%\n   finished\nRelease 2.1\n     1% of users, errors 1.0%\n    10% of users, errors 6.0%\n   too many errors: back to 0%. 90% of users never saw it.")],
    task: 'Change the canary so that it also checks speed: stop if the average answer takes more than 300 ms. Make up the numbers for version 2.2.',
    quiz: [['What is a canary release?', ['All users at once', 'A few users first, then more if the numbers are good', 'A release on a Friday'], 1, 'Miners used canaries to warn them of bad air. Here a few users show problems early.'],
      ['How do you undo a blue-green release?', ['Switch the traffic back to blue', 'Write new code', 'Restore the backup'], 0, 'The old version is still running, so it takes seconds.'],
      ['You want to rename a database column. What is safe?', ['Rename it during the release', 'Add the new one, move over step by step, remove the old one later', 'Delete the table'], 1, 'Old and new code both keep working during the change.']]
  });

  add('devops-monitoring', 'Monitoring, SLOs and error budgets', 17, 'monitoring observability metrics logs traces prometheus grafana slo sli error budget percentile alert', {
    summary: 'Know about a problem before your users do, and decide with numbers how much risk is fine.',
    intro: `<p><b>Observability</b> means that you can understand what happens inside a system from the outside. It uses three kinds of data:</p>
<ul><li><b>Metrics</b>: numbers over time, such as requests per second. Cheap, and good for alerts.</li><li><b>Logs</b>: what exactly happened.</li><li><b>Traces</b>: the path of one request through all services, with times.</li></ul>
<p>Watch four signals for each service: <b>traffic</b>, <b>errors</b>, <b>latency</b> (delay) and <b>saturation</b> (how full it is).</p>
<p>An <b>SLO</b> (service level objective) is your goal, such as "99.9% of requests succeed over 30 days". The rest, 0.1%, is your <b>error budget</b>. If there is budget left, release new things. If it is used up, work on stability.</p>`,
    ex: ['A car dashboard', '<p>Speed and fuel are metrics. The red lamp is an alert. The service book is the log. You do not want a lamp for every small sound, but you do want one before the engine is damaged.</p>'],
    points: ['Averages hide pain. Look at the 95th and 99th percentile (p95, p99): the slowest users.', 'Alert on what users feel, such as errors and slowness, and not on every busy processor.', 'Every alert that wakes a person needs a clear action.', 'A goal of 100% is wrong. It costs without end and stops all change.', 'Common free tools: ' + A('https://prometheus.io/docs/introduction/overview/', 'Prometheus') + ' for metrics, Grafana for charts, and OpenTelemetry to collect data. Google\'s ' + A('https://sre.google/books/', 'SRE books') + ' are free to read online.'],
    code: [py('Percentiles and an error budget', String.raw`
import math
from statistics import mean

times = [80] * 90 + [200] * 6 + [3000] * 4           # milliseconds for 100 requests

def percentile(values, p):
    values = sorted(values)
    return values[math.ceil(len(values) * p / 100) - 1]

print(f"Average {mean(times):.0f} ms", *(f"p{p} {percentile(times, p)} ms" for p in (50, 95, 99)), sep=" | ")

SLO, DAYS = 0.999, 30
requests_per_day = 100_000
budget = requests_per_day * DAYS * (1 - SLO)
print(f"Error budget: {budget:,.0f} failed requests in {DAYS} days")

used = 0
for day, failed in [(1, 40), (5, 60), (9, 1500), (12, 900), (20, 700)]:
    used += failed
    left = 1 - used / budget
    advice = "release as usual" if left > 0.5 else "be careful" if left > 0 else "stop releases, fix stability"
    print(f"Day {day:>2}: {failed:>4} failed, {left:>4.0%} of the budget left -> {advice}")

def burn_rate(failed, total):                        # 1 = the budget lasts exactly 30 days
    return failed / total / (1 - SLO)

for failed in (5, 80):
    rate = burn_rate(failed, 4_000)
    print(f"Last hour {failed} of 4,000 failed, burn rate {rate:.1f} ->", "WAKE SOMEONE" if rate > 14 else "no alarm")`, "Average 204 ms | p50 80 ms | p95 200 ms | p99 3000 ms\nError budget: 3,000 failed requests in 30 days\nDay  1:   40 failed,  99% of the budget left -> release as usual\nDay  5:   60 failed,  97% of the budget left -> release as usual\nDay  9: 1500 failed,  47% of the budget left -> be careful\nDay 12:  900 failed,  17% of the budget left -> be careful\nDay 20:  700 failed,  -7% of the budget left -> stop releases, fix stability\nLast hour 5 of 4,000 failed, burn rate 1.2 -> no alarm\nLast hour 80 of 4,000 failed, burn rate 20.0 -> WAKE SOMEONE")],
    task: 'Your boss wants 99.99%. How large is the error budget now, and on which day is it used up? Write one sentence that explains to your boss what this goal would cost.',
    quiz: [['The average is 200 ms, but some users wait 3 seconds. Which number shows it?', ['The average', 'p99', 'The total'], 1, 'High percentiles show the experience of the slowest users.'],
      ['The error budget is used up. What now?', ['Release faster', 'Stop new features for a while and improve stability', 'Hide the numbers'], 1, 'This was agreed in advance, so nobody has to argue.'],
      ['Which alert is worth waking someone for?', ['Processor at 70%', '10% of payments are failing', 'A log file has grown'], 1, 'Users are hurt right now, and someone can act.']]
  });

  add('devops-security', 'DevSecOps: secrets and the supply chain', 16, 'devsecops secrets scanning supply chain sbom signing dependency pinning', {
    summary: 'Find leaked passwords before Git does, and be sure that what you run is what you built.',
    intro: `<p><b>DevSecOps</b> puts security checks inside the pipeline, where they run on every change and not once a year.</p>
<p><b>Secrets</b> (passwords, tokens, keys) leak most often through code. Once pushed, a secret is in the history for ever, so you must <b>replace</b> it. Deleting the line is not enough.</p>
<p>Your <b>supply chain</b> is all the code you did not write: libraries, base images and build tools. Attackers sometimes add harmful code there. To protect yourself:</p>
<ul><li>Use a <b>lock file</b> with exact versions and hashes.</li><li>Scan libraries and images for known holes.</li><li>Keep a list of what is inside your product (an <b>SBOM</b>, software bill of materials).</li><li><b>Sign</b> what you build, and check the signature before you run it.</li></ul>`,
    ex: ['A restaurant kitchen', '<p>The cook is careful, but where did the fish come from? A good kitchen keeps the delivery notes, checks the seal on every box and sends back anything that was opened. Then one bad supplier cannot poison the guests.</p>'],
    points: ['Scan for secrets before the commit, and again in the pipeline.', 'Leaked? Replace the secret first, then clean up, then ask how it happened.', 'Short-lived tokens are better than passwords that live for years.', 'Fewer libraries mean fewer risks. Check who maintains them before you add one.', 'A finding that blocks the release must be serious and clear, or people will work around it.'],
    code: [py('A secret scanner and a lock file check', String.raw`
import hashlib, math, re
from collections import Counter

def randomness(text):                              # random strings score high, normal words low
    counts = Counter(text)
    return -sum(n / len(text) * math.log2(n / len(text)) for n in counts.values())

PATTERN = re.compile(r"""(password|token|secret|api_key)\s*=\s*["']([^"']{8,})["']""", re.I)

def scan(name, text):
    for number, line in enumerate(text.splitlines(), 1):
        if "-----BEGIN" in line and "PRIVATE KEY" in line:
            yield f"{name}:{number} private key"
        for kind, value in PATTERN.findall(line):
            if randomness(value) > 3:
                yield f"{name}:{number} {kind.lower()} looks real: {value[:3]}..."

files = {   # made-up values
    "config.py": 'name = "shop"\nAPI_KEY = "q7Zr2LmX9vTb4KpW"\n',
    "test.py": 'password = "aaaaaaaaaa"\n',
    "safe.py": 'import os\ntoken = os.environ["SHOP_TOKEN"]\n',
}
found = [hit for name, text in files.items() for hit in scan(name, text)]
print(found or "no secrets found")

# The lock file remembers the hash of every library we trust
download = {"colours-1.2": b"def red(): ...", "dates-3.0": b"def today(): ..."}
lock = {name: hashlib.sha256(data).hexdigest() for name, data in download.items()}
download["dates-3.0"] = b"def today(): steal_passwords()"      # changed by an attacker

for name, data in download.items():
    same = hashlib.sha256(data).hexdigest() == lock[name]
    print(name, "ok" if same else "DOES NOT MATCH THE LOCK FILE. Stop the build!")`, "['config.py:2 api_key looks real: q7Z...']\ncolours-1.2 ok\ndates-3.0 DOES NOT MATCH THE LOCK FILE. Stop the build!")],
    task: 'Add a file with the line secret = "correct-horse-battery" and scan again. Is it a real secret or a false alarm? How could people mark a line as checked and safe?',
    quiz: [['You pushed a token by mistake and then deleted the line. Are you safe?', ['Yes', 'No, it is still in the history. Replace the token', 'Only on weekends'], 1, 'Assume it was copied, and make it useless.'],
      ['What does a lock file do?', ['Fixes exact versions and hashes of libraries', 'Locks your screen', 'Encrypts the code'], 0, 'If a download has changed, the hash does not match.'],
      ['What is an SBOM?', ['A type of malware', 'A list of everything inside your software', 'A backup'], 1, 'When a new hole is found, you know at once if you are affected.']]
  });

  add('devops-project-pipeline', 'Master project: a complete delivery pipeline', 25, 'project capstone pipeline bash rollback health check release symlink automation', {
    summary: 'Build a real release tool: it tests, packs, publishes, checks its own work and goes back when something is wrong.',
    intro: `<p>This project joins the path together, with nothing except Bash. Big platforms do the same steps with more machines.</p>
<ol><li><b>Test</b> the code. Stop if it fails.</li><li><b>Pack</b> it once, with a version name and a hash.</li><li><b>Publish</b> it to its own folder, next to the older ones.</li><li><b>Switch</b> to the new version in one step.</li><li><b>Check</b> that it works (a health check).</li><li><b>Go back</b> automatically if it does not.</li></ol>
<p>In the example, a small file called <code>current</code> says which version is live. On a Linux server, people often use a symbolic link for the same purpose.</p>
<p>Version 3 passes the tests but fails the health check. Watch what the tool does.</p>`,
    ex: ['A theatre with two stages', '<p>While the audience watches stage one, the crew builds stage two behind the curtain and checks every lamp. Then the theatre turns. If a lamp fails, it turns back, and the audience hardly notices.</p>'],
    points: ['Never change the running version in place. Put the new one next to it, then switch.', 'A health check should test what users need, not only that the program started.', 'Going back uses the same tool as going forward, so it is tested every day.', 'Keep the last few versions, and delete older ones automatically.', 'Next steps for a career: put a small project of your own on GitHub with tests, a container, a pipeline and monitoring. It shows more than any certificate.'],
    code: [run('release.sh, tested with three versions', String.raw`
cat > release.sh << 'END'
#!/bin/bash
set -euo pipefail
version="$1"
mkdir -p releases

echo "[$version] test"
bash src/test.sh || { echo "[$version] STOPPED: tests failed"; exit 1; }

echo "[$version] pack and publish"
mkdir "releases/$version"
cp src/app.sh "releases/$version/"
(cd "releases/$version" && sha256sum app.sh > app.sha256)

before=$(cat current 2>/dev/null || echo none)
echo "$version" > current.new && mv current.new current     # switch in one step

if (cd "releases/$version" && sha256sum --quiet -c app.sha256 && bash app.sh health > /dev/null); then
  echo "[$version] LIVE"
else
  echo "[$version] unhealthy, going back to $before"
  echo "$before" > current.new && mv current.new current
  exit 1
fi
END

mkdir src
echo 'bash src/app.sh price 100 | grep -qx 90' > src/test.sh          # the test: 10% off
ask() { bash "releases/$(cat current)/app.sh" price 200; }

echo 'case $1 in price) echo $(($2 * 90 / 100));; health) echo ok;; esac' > src/app.sh
bash release.sh v1;  echo "Users pay: $(ask)"

echo 'case $1 in price) echo $(($2 - 1));; health) echo ok;; esac' > src/app.sh
bash release.sh v2 || true;  echo "Users pay: $(ask)"

echo 'case $1 in price) echo $(($2 * 90 / 100));; health) echo "no database" >&2; exit 1;; esac' > src/app.sh
bash release.sh v3 2>/dev/null || true;  echo "Users pay: $(ask)"
echo "Live version: $(cat current)"`, "[v1] test\n[v1] pack and publish\n[v1] LIVE\nUsers pay: 180\n[v2] test\n[v2] STOPPED: tests failed\nUsers pay: 180\n[v3] test\n[v3] pack and publish\n[v3] unhealthy, going back to v1\nUsers pay: 180\nLive version: v1")],
    link: ['WebVM (Linux in your browser)', 'https://webvm.io/'],
    task: 'Build the release tool yourself on a free Linux in your browser, then improve it.',
    steps: ['Open WebVM and wait for the <code>$</code> prompt. Work in a new folder: <code>mkdir release &amp;&amp; cd release</code>.', 'Type or paste the script, then release the three versions and compare with the output above.', 'Challenge 1: write a line to <code>history.log</code> for each release, with the time, the version and the result.', 'Challenge 2: keep only the newest three folders in <code>releases</code>, and never delete the live one.', 'Challenge 3: add a scan that stops the release if <code>src/app.sh</code> contains the word "password".', 'Master check: rebuild it as a GitHub Actions workflow in a repository of your own, and explain each step to a friend.'],
    quiz: [['Why did users never see version 2?', ['The tests failed, so it was never published', 'It was too large', 'It was hidden by hand'], 0, 'The tool stops at the first failed step.'],
      ['Version 3 passed its tests. Why was it taken back?', ['The health check failed after the switch', 'Someone complained', 'The name was wrong'], 0, 'Tests cannot see everything, so we also check the live version.'],
      ['Why keep the old version on the server?', ['For decoration', 'Going back then takes one quick step', 'Because disks are free'], 1, 'Nothing has to be built or copied during an emergency.']]
  });
})();
