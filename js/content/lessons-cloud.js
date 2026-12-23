// Cloud computing: 10 lessons, beginner to master. No cloud account needed: the ideas run as small Python models.
// All prices are invented round numbers, and the lessons say so.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), code = [{ lang: 'python', label: o.label, src: src, out: o.out }];
    if (o.term) code.push({ lang: 'bash', label: o.term[0], src: D(o.term[1]), outLabel: 'Example output (yours will differ)', out: D(o.term[2]) });
    TP.lessons.push({
      id: id, topic: 'cloud', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: code,
      tryit: { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('cloud-basics', 'What the cloud is', 12, 'cloud computing iaas paas saas shared responsibility aws azure google cloud', {
    summary: 'The cloud is someone else\'s computers, rented by the minute. See the three service types and who is responsible for what.',
    intro: `<p>With <b>cloud computing</b> you rent computers, storage and services over the internet and pay for what you use. The three largest providers are <b>AWS</b> (Amazon), <b>Azure</b> (Microsoft) and <b>Google Cloud</b>.</p>
<p>There are three main types, from more control to less work:</p>
<ul><li><b>IaaS</b> (infrastructure): you rent a server and manage everything on it.</li><li><b>PaaS</b> (platform): you bring your code, and the provider runs the servers.</li><li><b>SaaS</b> (software): you just use a finished program, such as Gmail.</li></ul>
<p>Security is <b>shared</b>. The provider protects the buildings, hardware and network. You always protect your data, your accounts and your settings. Most cloud leaks come from the customer's own wrong settings.</p>`,
    ex: ['Pizza, four ways', '<p>Making it at home: your own servers. Buying a frozen pizza and baking it: IaaS. Having it delivered and using your own table: PaaS. Eating in a restaurant: SaaS. Each step means less work and less control.</p>'],
    points: ['The cloud changes a big purchase into a monthly bill.', 'The main benefit is speed and flexibility: start in minutes, stop at any time.', 'It is not always cheaper. A steady, simple workload can cost less elsewhere.', 'Your data and your settings are always your responsibility.', 'The ideas are the same everywhere. Learn one provider well, and the others become easy.'],
    label: 'Who is responsible?', src: String.raw`
layers = ["data", "accounts and settings", "application code", "operating system", "servers", "building and power"]
customer_part = {"own servers": 6, "IaaS": 4, "PaaS": 3, "SaaS": 2}

print(f"{'':<23}" + "".join(f"{name:<13}" for name in customer_part))
for number, layer in enumerate(layers):
    row = "".join(f"{'you' if number < mine else 'provider':<13}" for mine in customer_part.values())
    print(f"{layer:<23}{row}".rstrip())

def advise(needs_own_os, has_own_code):
    if needs_own_os:
        return "IaaS"
    return "PaaS" if has_own_code else "SaaS"

print("Company email:", advise(False, False))
print("Your web app:", advise(False, True))
print("Old program that needs a special system:", advise(True, True))`, out: "                       own servers  IaaS         PaaS         SaaS         \ndata                   you          you          you          you\naccounts and settings  you          you          you          you\napplication code       you          you          you          provider\noperating system       you          you          provider     provider\nservers                you          provider     provider     provider\nbuilding and power     you          provider     provider     provider\nCompany email: SaaS\nYour web app: PaaS\nOld program that needs a special system: IaaS",
    task: 'Add three things you use, such as Google Docs, a rented Linux server or a website host. Which type is each one?',
    quiz: [['You upload only your code, and the provider runs it. This is…', ['IaaS', 'PaaS', 'SaaS'], 1, 'The platform takes care of servers and the operating system.'],
      ['Files leak because you made a storage folder public. Who is responsible?', ['You', 'The provider', 'Nobody'], 0, 'Settings and data are always the customer\'s part.'],
      ['Is the cloud always cheaper?', ['Yes', 'No, it depends on how you use it', 'Only at night'], 1, 'It is great for changing needs. A steady load may be cheaper on other servers.']]
  });

  add('cloud-regions-cost', 'Regions, zones and the monthly bill', 14, 'region availability zone cost pricing budget free tier egress finops', {
    summary: 'Where your servers really are, how the bill is made, and how to avoid a nasty surprise.',
    intro: `<p>A <b>region</b> is a place in the world, such as Mumbai or Frankfurt. Each region has several <b>availability zones</b>: separate data centres with their own power, close enough to work together.</p>
<p>Choose a region by asking: Is it near my users? Does the law allow my data there? Does it offer the services I need? What does it cost?</p>
<p>The bill usually has three big parts:</p>
<ul><li><b>Compute</b>: servers, per hour or second.</li><li><b>Storage</b>: per GB each month.</li><li><b>Data out</b> (egress): traffic that leaves the cloud. Beginners often forget this one.</li></ul>
<p>Many providers have a <b>free tier</b> or starting credit. The rules change, and some offers end after a time, so read them first. <b>You need no account for this path.</b> If you open one, set a budget alert on the first day.</p>`,
    ex: ['Taxi or own car', '<p>A taxi costs nothing while you do not use it, and it is ideal for a few trips. If you drive all day, every day, buying or leasing is cheaper. And if you forget to end the ride, the meter keeps running all night.</p>'],
    points: ['Use at least two zones for anything important. Use a second region only if you really need it.', 'Turn off what you do not use. Test servers can sleep at night and on weekends.', 'Promise to use a server for one or more years and you get a large discount.', 'A budget alert warns you. In most cases it does not stop the spending by itself.', 'Label everything with an owner and a project, so you can see who spends what.'],
    label: 'Estimate a bill', src: String.raw`
# Invented round prices, only for practice. Use your provider's calculator for real ones.
PRICE = {"server_hour": 0.05, "storage_gb": 0.02, "out_gb": 0.10}
HOURS = 730                                      # average hours in a month

def bill(servers, storage_gb, out_gb, hours=HOURS, discount=0.0):
    parts = {
        "servers": servers * hours * PRICE["server_hour"] * (1 - discount),
        "storage": storage_gb * PRICE["storage_gb"],
        "data out": out_gb * PRICE["out_gb"],
    }
    return parts, sum(parts.values())

plans = {
    "Always on": dict(servers=4, storage_gb=200, out_gb=500),
    "Test servers off at night": dict(servers=4, storage_gb=200, out_gb=500, hours=10 * 22),
    "One-year promise (-30%)": dict(servers=4, storage_gb=200, out_gb=500, discount=0.30),
}
BUDGET = 150
for name, plan in plans.items():
    parts, total = bill(**plan)
    detail = ", ".join(f"{k} {v:.0f}" for k, v in parts.items())
    print(f"{name}: {total:.0f} USD ({detail})", "<- over budget!" if total > BUDGET else "")`, out: "Always on: 200 USD (servers 146, storage 4, data out 50) <- over budget!\nTest servers off at night: 98 USD (servers 44, storage 4, data out 50) \nOne-year promise (-30%): 156 USD (servers 102, storage 4, data out 50) <- over budget!",
    task: 'A video makes your site popular and data out grows to 5,000 GB. What is the new total, and what could lower it? (Hint: look up CDN in the A–Z.)',
    quiz: [['What is an availability zone?', ['A country', 'One or more separate data centres inside a region', 'A time zone'], 1, 'If one zone loses power, the others keep working.'],
      ['Which cost do beginners often forget?', ['Data leaving the cloud', 'The keyboard', 'Creating an account'], 0, 'Traffic in is often free. Traffic out usually is not.'],
      ['What should you set up on day one?', ['Ten servers', 'A budget alert', 'A second region'], 1, 'It tells you early if something was left running.']]
  });

  add('cloud-compute', 'Compute: virtual machines, containers and functions', 15, 'virtual machine ec2 container serverless lambda function compute instance', {
    summary: 'Three ways to run your code in the cloud, and a simple way to choose.',
    intro: `<ul><li>A <b>virtual machine</b> (VM) is a complete rented computer. You choose the system, and you install the updates. (AWS EC2, Azure Virtual Machines, Google Compute Engine.)</li>
<li>A <b>container</b> packs your app with what it needs. It starts in seconds and runs the same everywhere. (AWS Fargate, Azure Container Apps, Google Cloud Run.)</li>
<li>A <b>function</b> (serverless) is one piece of code that runs when something happens. You pay only while it runs. (AWS Lambda, Azure Functions, Google Cloud Run functions.)</li></ul>
<p>Serverless still uses servers. You just never see them.</p>
<p>A function that has not run for a while may need a moment to start. This is a <b>cold start</b>. Functions also have a time limit, and they forget everything between runs, so save your data in a database.</p>`,
    ex: ['House, flat, hotel room', '<p>A VM is a house: freedom, but you repair the roof. A container is a flat: your own space, shared building. A function is a hotel room: you arrive, use it, pay for the night and leave nothing behind.</p>'],
    points: ['Full control or old software: VM. Most modern apps: container. Short jobs that start with an event: function.', 'Functions can scale to zero, so quiet times cost almost nothing.', 'With steady heavy traffic, a server that is always on is often cheaper than functions.', 'Keep apps stateless: store files and sessions somewhere else, so any copy can answer any user.'],
    label: 'A function, and the price crossover', src: String.raw`
import json

# A cloud function receives an event and returns an answer
def handler(event, context=None):
    name = event.get("queryStringParameters", {}).get("name", "friend")
    return {"statusCode": 200, "body": json.dumps({"message": f"Hello, {name}!"})}

print(handler({"queryStringParameters": {"name": "Meera"}}))
print(handler({}))

# When does an always-on server become cheaper? (invented prices)
SERVER_MONTH = 30.0
PER_MILLION_CALLS = 2.0

def cheaper(calls):
    function_cost = calls / 1_000_000 * PER_MILLION_CALLS
    winner = "function" if function_cost < SERVER_MONTH else "server"
    return f"{calls:>11,} calls: function {function_cost:>6.2f}, server {SERVER_MONTH:.2f} -> {winner}"

for calls in [10_000, 1_000_000, 10_000_000, 50_000_000]:
    print(cheaper(calls))
print("Same price at", f"{SERVER_MONTH / PER_MILLION_CALLS * 1_000_000:,.0f}", "calls")`, out: "{'statusCode': 200, 'body': '{\"message\": \"Hello, Meera!\"}'}\n{'statusCode': 200, 'body': '{\"message\": \"Hello, friend!\"}'}\n     10,000 calls: function   0.02, server 30.00 -> function\n  1,000,000 calls: function   2.00, server 30.00 -> function\n 10,000,000 calls: function  20.00, server 30.00 -> function\n 50,000,000 calls: function 100.00, server 30.00 -> server\nSame price at 15,000,000 calls",
    task: 'Make the handler return status 400 and a helpful message when the name is longer than 50 characters. Test it with a long name.',
    quiz: [['A photo must be made smaller each time a user uploads one, about 200 times a day. Best choice?', ['A function', 'Three large VMs', 'A new region'], 0, 'Short work that starts with an event is ideal for a function.'],
      ['What is a cold start?', ['A server in Iceland', 'The delay when a function starts after a quiet time', 'A failed update'], 1, 'The provider has to prepare a place for the code first.'],
      ['Who installs security updates inside a VM?', ['You', 'The provider, always', 'Nobody'], 0, 'With a VM, the operating system is your part.']]
  });

  add('cloud-storage-databases', 'Storage and databases in the cloud', 14, 'object storage s3 bucket block file database managed lifecycle versioning signed url', {
    summary: 'Three kinds of storage, managed databases, and how old files can move themselves to a cheaper place.',
    intro: `<ul><li><b>Object storage</b>: files with a name in a <b>bucket</b>, reached over the web. Cheap and nearly endless. Good for photos, videos and backups. (Amazon S3, Azure Blob Storage, Google Cloud Storage.)</li>
<li><b>Block storage</b>: a virtual hard disk for one VM.</li>
<li><b>File storage</b>: a shared folder that many servers can use.</li></ul>
<p>A <b>managed database</b> is run by the provider: backups, updates and a standby copy are included. You pay more than for a database on your own VM, and you save a lot of work.</p>
<p>Buckets should be <b>private</b>. To share one file, create a <b>signed link</b> that stops working after a few minutes.</p>`,
    ex: ['Cloakroom, drawer, shared cupboard', '<p>Object storage is a cloakroom: you hand over a coat and get a ticket. You swap whole coats, you do not repair a button inside. Block storage is your own desk drawer. File storage is the cupboard that the whole office opens.</p>'],
    points: ['Keep every bucket private unless it holds public website files.', 'Turn on versioning, so that a deleted or overwritten file can come back.', 'Lifecycle rules move old files to cheaper classes. Reading them back can cost more and take longer.', 'Durable is not the same as backed up. If you delete a file by mistake, all copies are deleted.', 'Start with a managed relational database such as PostgreSQL. Choose something else only when you know why.'],
    label: 'Signed links and lifecycle rules', src: String.raw`
import hashlib, hmac

KEY = b"only-the-server-knows-this"

def signature(name, expires):
    return hmac.new(KEY, f"{name}|{expires}".encode(), hashlib.sha256).hexdigest()[:20]

def make_link(name, now, minutes):
    expires = now + minutes * 60
    return {"name": name, "expires": expires, "sig": signature(name, expires)}

def open_link(link, now):
    if not hmac.compare_digest(link["sig"], signature(link["name"], link["expires"])):
        return "403 the link was changed"
    return "200 here is " + link["name"] if now < link["expires"] else "403 the link is too old"

link = make_link("invoice-17.pdf", now=1000, minutes=5)
print(open_link(link, now=1200))
print(open_link(link, now=1400))
print(open_link(dict(link, name="invoice-18.pdf"), now=1200))

# Lifecycle: older files move to cheaper storage (invented prices per GB)
RULES = [(365, "archive", 0.002), (30, "rarely used", 0.010), (0, "standard", 0.020)]
def place(age):
    return next((name, price) for days, name, price in RULES if age >= days)

files = {"logo.png": (1, 3), "march-video.mp4": (200, 90), "backup-2024.zip": (500, 700)}
before = after = 0
for name, (gb, age) in files.items():
    storage, price = place(age)
    before += gb * 0.020
    after += gb * price
    print(f"{name}: {storage}")
print(f"Monthly cost: {before:.2f} -> {after:.2f}")`, out: "200 here is invoice-17.pdf\n403 the link is too old\n403 the link was changed\nlogo.png: standard\nmarch-video.mp4: rarely used\nbackup-2024.zip: archive\nMonthly cost: 14.02 -> 3.02",
    task: 'Add a rule that deletes files older than 7 years (2,555 days). What should you check before you turn on such a rule in real life?',
    quiz: [['Where would you keep a million user photos?', ['Object storage', 'A block disk on one VM', 'In the function\'s memory'], 0, 'It is cheap, grows without limits and is easy to serve over the web.'],
      ['How do you let one customer download one private file?', ['Make the bucket public', 'Send a signed link that expires', 'Share the admin password'], 1, 'The link works for that file only, for a short time.'],
      ['The provider stores three copies. Do you still need backups?', ['No', 'Yes, because a mistake or attack changes all copies', 'Only for videos'], 1, 'Copies protect against broken disks, not against deleting the wrong thing.']]
  });

  add('cloud-iam', 'IAM: who may do what', 15, 'iam identity access management policy role least privilege access key temporary credentials', {
    summary: 'Write access rules, test them, and see why "deny" always wins.',
    intro: `<p><b>IAM</b> (identity and access management) is the lock on every cloud service. Each request asks: may <b>this identity</b> do <b>this action</b> on <b>this resource</b>?</p>
<ul><li>A <b>user</b> is a person. A <b>group</b> collects users.</li><li>A <b>role</b> is a set of rights that a person or a program can borrow for a short time.</li><li>A <b>policy</b> is the written list of rules.</li></ul>
<p>On AWS, for example, the logic is: everything is denied at first, an <b>allow</b> opens a door, and an explicit <b>deny</b> always wins.</p>
<p>The biggest danger is a long-lived <b>access key</b> that ends up in public code. Programs find such keys within minutes. Prefer roles, which give short-lived keys automatically.</p>`,
    ex: ['Hotel key cards', '<p>Your card opens your room and the pool, nothing else. A cleaner gets a card for one floor that stops working at 5 pm. The manager\'s master card stays in the safe. If a card is lost, one click makes it useless.</p>'],
    points: ['Start with nothing and add only what is needed. Avoid * (everything) in rules.', 'Protect the main (root) account with 2FA, and do not use it for daily work.', 'Give rights to groups and roles, not to single people.', 'Never put keys in code, chat or screenshots. If one leaks, disable it first and investigate next.', 'Remove access on the day someone leaves, and review all rights a few times a year.'],
    label: 'A small policy checker', src: String.raw`
from fnmatch import fnmatchcase

policies = {
    "developer": [
        {"effect": "allow", "action": "storage:Get*", "resource": "shop-*"},
        {"effect": "allow", "action": "storage:Put*", "resource": "shop-test/*"},
        {"effect": "deny",  "action": "*",            "resource": "shop-prod/customers/*"},
    ],
    "too-wide": [{"effect": "allow", "action": "*", "resource": "*"}],
}

def check(role, action, resource):
    hits = {rule["effect"] for rule in policies[role]
            if fnmatchcase(action, rule["action"]) and fnmatchcase(resource, rule["resource"])}
    if "deny" in hits:
        return "DENIED (a deny rule wins)"
    return "allowed" if "allow" in hits else "DENIED (nothing allows it)"

for action, resource in [("storage:GetObject", "shop-prod/logo.png"),
                         ("storage:PutObject", "shop-prod/logo.png"),
                         ("storage:PutObject", "shop-test/logo.png"),
                         ("storage:GetObject", "shop-prod/customers/list.csv")]:
    print(f"{action} {resource}: {check('developer', action, resource)}")

for role, rules in policies.items():
    wide = [r for r in rules if r["effect"] == "allow" and "*" in (r["action"], r["resource"])]
    if wide:
        print("Warning:", role, "can do far too much")`, out: "storage:GetObject shop-prod/logo.png: allowed\nstorage:PutObject shop-prod/logo.png: DENIED (nothing allows it)\nstorage:PutObject shop-test/logo.png: allowed\nstorage:GetObject shop-prod/customers/list.csv: DENIED (a deny rule wins)\nWarning: too-wide can do far too much",
    task: 'Write a policy for a "backup" role that can read everything in shop-prod and write only to shop-backup. Test one action that should work and two that should fail.',
    quiz: [['One rule allows an action and another denies it. What happens?', ['Allowed', 'Denied', 'Random'], 1, 'An explicit deny always wins.'],
      ['How should a program on a cloud server get its rights?', ['A key written in the code', 'A role with short-lived keys', 'Your own password'], 1, 'There is nothing permanent to steal.'],
      ['You find an access key in a public repository. What comes first?', ['Disable the key', 'Delete the file and hope', 'Write a report'], 0, 'It may already be copied, and it also stays in the Git history.']]
  });

  add('cloud-networking', 'Private networks in the cloud', 15, 'vpc subnet security group nat gateway private public network firewall', {
    summary: 'Build a network where only the front door faces the internet, and the database is hidden at the back.',
    intro: `<p>A <b>VPC</b> (virtual private cloud) is your own private network at the provider. You give it an address range and split it into <b>subnets</b>. (New to subnets? See <a href="#lesson-net-subnets">Subnets</a> first.)</p>
<ul><li>A <b>public subnet</b> has a route to the internet. Put only the load balancer there.</li><li>A <b>private subnet</b> has no direct way in. Put apps and databases there.</li><li>A <b>NAT gateway</b> lets private servers go out, for example to get updates, while nobody can come in.</li></ul>
<p>A <b>security group</b> is a small firewall around each server. Good rules name another group and not an address: "the database accepts port 5432 only from the app group".</p>`,
    ex: ['A bank branch', '<p>Customers enter the public hall. Only staff can pass the door to the offices. Only two people can enter the vault, and they come from the offices, never from the street. The vault has no door to the street at all.</p>'],
    points: ['Never give a database a public address.', 'Spread subnets over at least two zones.', 'Security groups remember connections: if a request may come in, its answer may go out.', 'Never open SSH (22) or a database port to 0.0.0.0/0, which means the whole internet.', 'Plan address ranges that do not overlap, so that networks can be joined later.'],
    label: 'Plan the network and test the rules', src: String.raw`
import ipaddress

vpc = ipaddress.ip_network("10.0.0.0/16")
blocks = vpc.subnets(new_prefix=24)
plan = {f"{kind}-{zone}": next(blocks) for kind in ("public", "app", "data") for zone in ("a", "b")}
for name, block in plan.items():
    print(f"{name:<9} {block}")

rules = {                                    # group -> list of (port, who may come in)
    "load-balancer": [(443, "internet")],
    "app": [(8080, "load-balancer")],
    "database": [(5432, "app")],
}
def can_connect(source, target, port):
    return (port, source) in rules[target]

for source, target, port in [("internet", "load-balancer", 443), ("internet", "app", 8080),
                             ("load-balancer", "app", 8080), ("app", "database", 5432),
                             ("internet", "database", 5432)]:
    print(f"{source} -> {target}:{port}", "yes" if can_connect(source, target, port) else "BLOCKED")

rules["database"].append((5432, "internet"))       # a hurried "quick fix"...
for group, entries in rules.items():
    for port, source in entries:
        if source == "internet" and port != 443:
            print(f"ALARM: {group} port {port} is open to the whole internet")`, out: "public-a  10.0.0.0/24\npublic-b  10.0.1.0/24\napp-a     10.0.2.0/24\napp-b     10.0.3.0/24\ndata-a    10.0.4.0/24\ndata-b    10.0.5.0/24\ninternet -> load-balancer:443 yes\ninternet -> app:8080 BLOCKED\nload-balancer -> app:8080 yes\napp -> database:5432 yes\ninternet -> database:5432 BLOCKED\nALARM: database port 5432 is open to the whole internet",
    task: 'Add a "cache" group on port 6379 that only the app can reach. Then add a rule check that raises an alarm when anything except the app can reach the cache.',
    quiz: [['Which part should be in a public subnet?', ['The database', 'The load balancer', 'The backups'], 1, 'It is the only front door. Everything else stays behind it.'],
      ['What does a NAT gateway do?', ['Lets private servers go out, but nobody in', 'Makes the database public', 'Stores files'], 0, 'Servers can download updates without being reachable.'],
      ['What does 0.0.0.0/0 mean in a rule?', ['Nobody', 'Only you', 'Every address on the internet'], 2, 'Use it only for public web ports such as 443.']]
  });

  add('cloud-scaling', 'Scaling and staying online', 16, 'auto scaling high availability uptime sla load balancer redundancy nines', {
    summary: 'Add servers when a crowd arrives, survive a broken data centre, and do the maths behind "99.9%".',
    intro: `<p>Two ways to grow:</p><ul><li><b>Vertical</b>: a bigger machine. Simple, but there is a limit.</li><li><b>Horizontal</b>: more machines behind a load balancer. Needs a stateless app, and has almost no limit.</li></ul>
<p><b>Auto scaling</b> watches a number, such as processor use, and adds or removes servers to keep it near a target.</p>
<p><b>Availability</b> is the share of time that a service works. "Three nines" (99.9%) still allows almost 9 hours of failure a year.</p>
<p>If a request needs A <b>and</b> B, multiply their availability: it gets worse. If A <b>or</b> B is enough, the chance that both fail is small: it gets better. This only holds if they do not fail for the same reason, which is why we use separate zones.</p>`,
    ex: ['Supermarket tills', '<p>When the queue grows, the manager opens another till, and closes it again later. One super-fast cashier would also help, but if that person gets sick, the whole shop stops.</p>'],
    points: ['Scale out early and scale in slowly, so that the number does not jump up and down.', 'New servers need time to start. Keep some spare room.', 'Always set a maximum, or an attack or a bug can become a very large bill.', 'Find every single point of failure: one part whose failure stops everything.', 'Each extra nine costs much more. Ask what the business really needs.'],
    label: 'Uptime maths and an auto scaler', src: String.raw`
import math

def downtime(availability):
    minutes = (1 - availability) * 365 * 24 * 60
    return f"{minutes / 60:.1f} hours a year" if minutes >= 60 else f"{minutes:.1f} minutes a year"

for a in [0.99, 0.999, 0.9999, 0.99999]:
    print(f"{a:.3%} -> {downtime(a)}")

one = 0.99
chain = one * one * one                    # needs all three parts
pair = 1 - (1 - one) ** 2                  # either of two is enough
print(f"Three in a chain: {chain:.2%} | Two side by side: {pair:.2%}")

# Auto scaling: keep the average load near 60%
TARGET, LOW, HIGH = 60, 2, 10
servers = 2
for hour, visitors in [(6, 90), (9, 200), (12, 520), (13, 1500), (18, 300), (23, 60)]:
    load = visitors / servers                  # one visitor = 1% of one server
    wanted = math.ceil(servers * load / TARGET)
    new = max(LOW, min(HIGH, wanted))
    note = " (hit the maximum!)" if wanted > HIGH else ""
    print(f"{hour:>2}:00 visitors {visitors:>4}, load {load:>4.0f}%: {servers} -> {new} servers{note}")
    servers = new`, out: "99.000% -> 87.6 hours a year\n99.900% -> 8.8 hours a year\n99.990% -> 52.6 minutes a year\n99.999% -> 5.3 minutes a year\nThree in a chain: 97.03% | Two side by side: 99.99%\n 6:00 visitors   90, load   45%: 2 -> 2 servers\n 9:00 visitors  200, load  100%: 2 -> 4 servers\n12:00 visitors  520, load  130%: 4 -> 9 servers\n13:00 visitors 1500, load  167%: 9 -> 10 servers (hit the maximum!)\n18:00 visitors  300, load   30%: 10 -> 5 servers\n23:00 visitors   60, load   12%: 5 -> 2 servers",
    task: 'At 13:00 the maximum is reached. Work out the load on each of the 10 servers. Would you raise the maximum? What else could you do for the visitors?',
    quiz: [['What does horizontal scaling need?', ['A stateless app and a load balancer', 'A bigger disk', 'A new language'], 0, 'Any server must be able to answer any user.'],
      ['Two parts, each 99% available, are both needed. The total is about…', ['99.99%', '98%', '99%'], 1, '0.99 × 0.99 = 0.98. Chains get weaker.'],
      ['Why set a maximum number of servers?', ['To limit the bill if something goes wrong', 'Because clouds are small', 'To save electricity'], 0, 'A bug or an attack could otherwise start servers without end.']]
  });

  add('cloud-events-queues', 'Events, queues and safe retries', 16, 'event driven queue pub sub idempotency retry dead letter microservice decoupling', {
    summary: 'Let parts of a system work at their own speed, and make sure a customer never pays twice.',
    intro: `<p>If the shop calls the payment, email and stock services one after another, the customer waits for all of them, and one failure breaks everything.</p>
<p>With a <b>queue</b>, the shop writes a message, "order 17 was placed", and answers the customer at once. Workers read messages when they are ready. In <b>publish/subscribe</b>, several services each get their own copy.</p>
<p>Most cloud queues promise <b>at least once</b> delivery. That means the same message can arrive twice! So a worker must be <b>idempotent</b>: doing it twice has the same result as doing it once. The usual trick is to remember the IDs you have finished.</p>
<p>A message that fails again and again goes to a <b>dead-letter queue</b>, where a person can look at it.</p>`,
    ex: ['Orders on a kitchen rail', '<p>The waiter clips the order to the rail and goes back to the guests. The cooks take the next one when they are free. If the printer prints an order twice, a good cook sees the same number and does not cook it again.</p>'],
    points: ['Queues absorb a rush: messages wait instead of being lost.', 'Always plan for the same message arriving twice.', 'Wait longer after each failed try, with a little randomness, so that you do not flood a service that is recovering.', 'Watch the age of the oldest message. If it grows, the workers are too slow.', 'Use events when the answer is not needed right away. Simple direct calls are fine for the rest.'],
    label: 'A worker that survives trouble', src: String.raw`
from collections import deque

queue = deque([
    {"id": "m1", "order": 17, "amount": 50},
    {"id": "m2", "order": 18, "amount": 20},
    {"id": "m1", "order": 17, "amount": 50},      # delivered twice!
    {"id": "m3", "order": 19, "amount": None},    # broken message
    {"id": "m4", "order": 20, "amount": 30},
])
finished, tries, dead_letters, money = set(), {}, [], 0
service_down = 1                                   # the payment service fails once

def charge(message):
    global service_down, money
    if message["order"] == 20 and service_down:
        service_down -= 1
        raise ConnectionError("payment service is not answering")
    money += message["amount"]                     # fails if the amount is None

while queue:
    message = queue.popleft()
    key = message["id"]
    if key in finished:
        print(key, "already done, skipped")
        continue
    try:
        charge(message)
        finished.add(key)
        print(key, "charged", message["amount"])
    except Exception as error:
        tries[key] = tries.get(key, 0) + 1
        if tries[key] >= 3:
            dead_letters.append(key)
            print(key, "moved to the dead-letter queue")
        else:
            wait = 2 ** tries[key]
            print(f"{key} failed ({type(error).__name__}), try again in {wait} s")
            queue.append(message)

print("Total charged:", money, "| Needs a person:", dead_letters)`, out: "m1 charged 50\nm2 charged 20\nm1 already done, skipped\nm3 failed (TypeError), try again in 2 s\nm4 failed (ConnectionError), try again in 2 s\nm3 failed (TypeError), try again in 4 s\nm4 charged 30\nm3 moved to the dead-letter queue\nTotal charged: 100 | Needs a person: ['m3']",
    task: 'Remove the "already done" check and run again. How much too much was charged? Then put it back.',
    quiz: [['What does idempotent mean?', ['Very fast', 'Doing it twice has the same result as once', 'Encrypted'], 1, 'It makes retries and double deliveries safe.'],
      ['Why use a queue between the shop and the email service?', ['The shop can answer at once, even if email is slow or down', 'Emails look nicer', 'It is required by law'], 0, 'The message waits until the email service is ready.'],
      ['What is in a dead-letter queue?', ['Old emails', 'Messages that failed too many times', 'Deleted users'], 1, 'Someone should look at them, fix the cause and send them again.']]
  });

  add('cloud-architecture', 'Good architecture and disaster recovery', 17, 'well architected rto rpo disaster recovery backup multi region trade-off design', {
    summary: 'Judge a design like a cloud architect: six questions, two recovery numbers and honest trade-offs.',
    intro: `<p>AWS calls its checklist the <b>Well-Architected Framework</b>, and other providers have similar ones. It asks about six things: running it (operations), <b>security</b>, <b>reliability</b>, <b>performance</b>, <b>cost</b> and <b>sustainability</b>.</p>
<p>You cannot have the maximum of everything. An architect makes <b>trade-offs</b> and writes down why.</p>
<p>For disasters, two numbers decide the design:</p>
<ul><li><b>RPO</b> (recovery point objective): how much data may we lose? "Up to one hour."</li><li><b>RTO</b> (recovery time objective): how long may we be down? "Up to four hours."</li></ul>
<p>Common plans, from cheap and slow to expensive and fast: <b>backup and restore</b>, <b>pilot light</b> (only the core is ready), <b>warm standby</b> (a small copy is running) and <b>active-active</b> (two full copies).</p>`,
    ex: ['A spare tyre', '<p>Calling a tow truck is cheap and slow. A small spare wheel gets you home. A second car in the garage means no delay, but costs a lot. A pizza driver and an ambulance make different choices, and both are right.</p>'],
    points: ['Ask the business for RTO and RPO first. Then choose the plan.', 'The time between backups is the most data that you can lose.', 'A backup you have never restored is only a hope. Practise the restore.', 'Write down each big decision: the options, the choice and the reason.', 'Prefer the simplest design that meets the need. Every extra part can fail.'],
    label: 'Choose a recovery plan', src: String.raw`
# name, data loss in minutes (RPO), time down in minutes (RTO), extra cost per month (invented)
PLANS = [
    ("Backup and restore", 24 * 60, 12 * 60, 20),
    ("Pilot light", 15, 120, 150),
    ("Warm standby", 5, 15, 500),
    ("Active-active", 0, 1, 1400),
]

def choose(name, rpo, rto, loss_per_hour, disasters_per_year=0.2):
    for plan, lost, down, cost in PLANS:               # cheapest first
        if lost <= rpo and down <= rto:
            expected = disasters_per_year * down / 60 * loss_per_hour
            print(f"{name}: {plan}, {cost * 12:,} USD a year, expected loss {expected:,.0f} USD a year")
            return
    print(f"{name}: no plan is good enough. Talk about the goals again.")

choose("Hobby blog", rpo=48 * 60, rto=48 * 60, loss_per_hour=1)
choose("Online shop", rpo=30, rto=240, loss_per_hour=2_000)
choose("Payment system", rpo=5, rto=5, loss_per_hour=100_000)
choose("Impossible wish", rpo=0, rto=0, loss_per_hour=100_000)

def test_backup(hours_between_backups, rpo_hours, restore_tested):
    if hours_between_backups > rpo_hours:
        return "FAIL: backups are too far apart"
    return "ok" if restore_tested else "FAIL: nobody has tested the restore"

print(test_backup(24, 1, True))
print(test_backup(1, 1, False))
print(test_backup(1, 1, True))`, out: "Hobby blog: Backup and restore, 240 USD a year, expected loss 2 USD a year\nOnline shop: Pilot light, 1,800 USD a year, expected loss 800 USD a year\nPayment system: Active-active, 16,800 USD a year, expected loss 333 USD a year\nImpossible wish: no plan is good enough. Talk about the goals again.\nFAIL: backups are too far apart\nFAIL: nobody has tested the restore\nok",
    task: 'A hospital wants RPO 1 minute and RTO 10 minutes, and loses 50,000 USD an hour. Which plan is chosen? Write two sentences that explain the cost to its manager.',
    quiz: [['Backups run every 24 hours. What is the most data you can lose?', ['1 hour', 'About 24 hours', 'Nothing'], 1, 'Everything since the last backup. This is your real RPO.'],
      ['What is RTO about?', ['How long you may be down', 'How many servers you have', 'The price'], 0, 'Recovery time objective: the longest time to get going again.'],
      ['Which design is best?', ['The most expensive one', 'The simplest one that meets the need', 'The one with the most services'], 1, 'Extra parts add cost, work and new ways to fail.']]
  });

  add('cloud-project-design', 'Master project: design a cloud system', 25, 'project architecture capstone design cost estimate review ticket booking', {
    summary: 'Design a ticket shop for 100,000 fans: size it, price it, check it for weak points and defend your choices.',
    intro: `<p>This is how a cloud architect works, and it is also a common interview task: "Design a system that sells concert tickets."</p>
<ol><li><b>Ask</b>: how many users, how much data, what must never happen? (Selling one seat twice!)</li><li><b>Estimate</b>: requests per second, storage, traffic.</li><li><b>Draw</b>: CDN → load balancer → app in two zones → queue → payment, with a database that has a standby copy.</li><li><b>Check</b>: single points of failure, security, cost.</li><li><b>Explain</b> the trade-offs.</li></ol>
<p>The code is a design checker. You describe the system as data, and it finds problems, just as a senior colleague would in a review.</p>`,
    ex: ['Planning a wedding', '<p>First you ask how many guests are coming. Then you calculate food and chairs, plan for rain, and check the budget. Only then do you book. A plan on paper is easy to change, and a tent in the wrong field is not.</p>'],
    points: ['Start with questions and rough numbers, never with a list of services.', 'Protect the one thing that must never go wrong. Here a database rule guarantees that a seat is sold once.', 'A waiting room (a queue) is fairer and cheaper than building for the biggest second of the year.', 'Say what you did not build, and why.', 'Free next steps: ' + A('https://skillbuilder.aws/', 'AWS Skill Builder') + ' and ' + A('https://learn.microsoft.com/en-us/training/azure/', 'Microsoft Learn') + ' have free courses. They may ask for a sign-up. ' + A('https://calculator.aws/', 'The AWS price calculator') + ' works without an account.'],
    label: 'Size, price and review a design', src: String.raw`
import math, sqlite3

# 1. Estimate
fans, minutes, pages_each, page_kb = 100_000, 10, 12, 300
requests = fans * pages_each / (minutes * 60)
cdn_share = 0.90                                       # the CDN answers 90%
app_requests = requests * (1 - cdn_share)
servers = math.ceil(app_requests / 50 * 1.3)           # 50 requests each, plus 30% spare
traffic_gb = fans * pages_each * page_kb / 1_000_000
print(f"{requests:,.0f} requests per second, {app_requests:,.0f} reach the app -> {servers} servers, {traffic_gb:,.0f} GB")

# 2. Review the design
design = {
    "cdn": {"zones": 9, "public": True},
    "load balancer": {"zones": 2, "public": True},
    "app": {"zones": 2, "public": False},
    "database": {"zones": 1, "public": True, "backup_tested": False},
}
def review(parts):
    notes = []
    for name, p in parts.items():
        if p["zones"] < 2:
            notes.append(f"{name}: single point of failure, use two zones")
        if p["public"] and name not in ("cdn", "load balancer"):
            notes.append(f"{name}: must not be public")
        if p.get("backup_tested") is False:
            notes.append(f"{name}: test the backup")
    if "queue" not in parts:
        notes.append("no queue: a rush will hit the payment service directly")
    return notes

print("Review 1:", *review(design), sep="\n  - ")
design["database"] = {"zones": 2, "public": False, "backup_tested": True}
design["queue"] = {"zones": 2, "public": False}
print("Review 2:", review(design) or "no problems found")

# 3. The rule that must never break: one seat, one owner
db = sqlite3.connect(":memory:")
db.execute("create table tickets (seat text primary key, fan text)")
for fan, seat in [("anu", "A1"), ("ben", "A1"), ("ben", "A2")]:
    try:
        db.execute("insert into tickets values (?, ?)", (seat, fan))
        print(fan, "gets", seat)
    except sqlite3.IntegrityError:
        print(fan, "cannot have", seat, "- already sold")`, out: "2,000 requests per second, 200 reach the app -> 6 servers, 360 GB\nReview 1:\n  - database: single point of failure, use two zones\n  - database: must not be public\n  - database: test the backup\n  - no queue: a rush will hit the payment service directly\nReview 2: no problems found\nanu gets A1\nben cannot have A1 - already sold\nben gets A2",
    task: 'Challenge 1: the CDN fails and answers nothing. How many servers would you need? Challenge 2: add a monthly cost estimate with your own prices. Challenge 3: add two more review rules. Master check: draw the system on paper and explain it aloud in five minutes, with two trade-offs.',
    quiz: [['What comes first in a design interview?', ['Naming twenty services', 'Asking about users, data and what must never go wrong', 'Choosing a logo'], 1, 'The numbers and the rules decide the design.'],
      ['How do you make sure that a seat is never sold twice?', ['Check in the browser', 'A unique rule in the database', 'Hope'], 1, 'The database refuses the second sale, even if two arrive at the same moment.'],
      ['Why put a queue in front of the payment?', ['It smooths the rush', 'It makes tickets cheaper', 'It replaces the database'], 0, 'Payments are handled at a safe speed, and no order is lost.']]
  });
})();
