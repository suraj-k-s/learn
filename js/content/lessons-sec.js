// Cybersecurity: 11 lessons, beginner to master. Defence and legal practice only.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function add(id, title, minutes, tags, o) {
    var src = D(o.src);
    TP.lessons.push({
      id: id, topic: 'sec', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: [{ lang: 'python', label: o.label, src: src, out: o.out }],
      tryit: { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('sec-basics', 'What cybersecurity protects', 13, 'cybersecurity cia triad confidentiality integrity availability threat vulnerability risk law ethics', {
    summary: 'Three goals, four key words and one law: the ideas behind every security job.',
    intro: `<p><b>Cybersecurity</b> protects computers, networks and data. It has three goals, known as the <b>CIA triad</b>:</p>
<ul><li><b>Confidentiality</b>: only the right people can read it.</li><li><b>Integrity</b>: nobody can change it secretly.</li><li><b>Availability</b>: it works when you need it.</li></ul>
<p>Four words are used all the time:</p>
<ul><li><b>Asset</b>: something worth protecting, such as customer data.</li><li><b>Vulnerability</b>: a weakness, such as an old program with a known hole.</li><li><b>Threat</b>: something that could use the weakness, such as a criminal or a flood.</li><li><b>Risk</b>: how likely it is, together with how bad it would be.</li></ul>
<p><b>Stay legal.</b> Testing a system without written permission is a crime in most countries, even if you break nothing. On this path you practise only on your own code and on sites built for practice.</p>`,
    ex: ['Protecting a house', '<p>The jewellery is the asset. A broken window lock is the vulnerability. A burglar is the threat. The risk is high in a busy street with a broken lock, and low when the window is fixed. You fix the biggest risks first, because you can never fix everything.</p>'],
    points: ['CIA: confidentiality, integrity, availability.', 'Risk = likelihood × impact. Spend time on the highest risks first.', 'Perfect security does not exist. The goal is to lower risk to a level you can accept.', 'Never test systems you do not own unless you have written permission.'],
    label: 'Rank the risks of a small shop', src: String.raw`
risks = [
    # name, likelihood 1-5, impact 1-5, which goal it breaks
    ("Staff open a phishing email", 5, 4, "confidentiality"),
    ("Laptop is stolen", 3, 3, "confidentiality"),
    ("Website goes down", 2, 4, "availability"),
    ("Backup is never tested", 4, 5, "availability"),
    ("Prices are changed by a hacker", 1, 5, "integrity"),
]

def level(score):
    return "HIGH" if score >= 15 else "medium" if score >= 8 else "low"

for name, likely, impact, goal in sorted(risks, key=lambda r: -(r[1] * r[2])):
    score = likely * impact
    print(f"{score:>2} {level(score):<6} {name} ({goal})")`, out: "20 HIGH   Staff open a phishing email (confidentiality)\n20 HIGH   Backup is never tested (availability)\n 9 medium Laptop is stolen (confidentiality)\n 8 medium Website goes down (availability)\n 5 low    Prices are changed by a hacker (integrity)",
    task: 'Add two risks from your own life, such as losing your phone. Which one should you fix first?',
    quiz: [['An attacker secretly changes an exam mark. Which goal is broken?', ['Confidentiality', 'Integrity', 'Availability'], 1, 'Integrity means data cannot be changed without permission.'],
      ['An unpatched program with a known hole is a…', ['Vulnerability', 'Threat', 'Asset'], 0, 'It is a weakness. The person who might use it is the threat.'],
      ['You find a weakness in a company website by chance. What is right?', ['Test how far you can get', 'Post it online', 'Stop, and report it privately to the company'], 2, 'Going further without permission can be a crime. Many companies have a page for reporting problems.']]
  });

  add('sec-passwords-mfa', 'Passwords, 2FA and passkeys', 14, 'password manager entropy 2fa mfa totp passkey authentication', {
    summary: 'Why length beats strange symbols, and how that six-digit code on your phone is made.',
    intro: `<p>Attackers rarely guess by hand. Programs try billions of guesses, and lists of <b>leaked passwords</b> are tried first. So a good password is <b>long</b>, <b>random</b> and <b>used only once</b>.</p>
<p>Nobody can remember a hundred of those. A <b>password manager</b> creates and stores them, so you remember one strong password.</p>
<p><b>Two-factor authentication</b> (2FA) adds a second proof. Proofs come in three kinds: something you <b>know</b> (a password), something you <b>have</b> (a phone), and something you <b>are</b> (a fingerprint).</p>
<p>The six-digit code in an authenticator app is made from a shared secret and the current time. That is why it works without internet.</p>
<p>A <b>passkey</b> is even better. It uses a key pair, and it works only on the real website, so a fake site gets nothing.</p>`,
    ex: ['A bank locker', '<p>Two different keys open the locker: yours and the bank\'s. A thief who steals only your key still cannot open it. That is what the second factor does.</p>'],
    points: ['Every extra character multiplies the work for the attacker. Length matters most.', 'Use a different password for every site, because a leak at one site will be tried everywhere.', 'From strongest to weakest: passkey or security key, authenticator app, SMS code, password only.', 'Never tell anyone a login code. Real support staff will not ask for it.', 'You can check whether your email address was in a leak at ' + A('https://haveibeenpwned.com/', 'haveibeenpwned.com') + ' (free).'],
    label: 'Password strength, and a login code', src: String.raw`
import hashlib, hmac, math, struct

def time_to_guess(choices, length, guesses_per_second=10**10):
    seconds = choices ** length / 2 / guesses_per_second
    for name, size in [("years", 31_536_000), ("days", 86_400), ("seconds", 1)]:
        if seconds >= size or size == 1:
            return f"about {seconds / size:,.0f} {name}"

for name, choices, length in [("8 random small letters", 26, 8),
                              ("8 random mixed characters", 94, 8),
                              ("16 random small letters", 26, 16),
                              ("6 random words of 7776", 7776, 6)]:
    bits = length * math.log2(choices)
    print(f"{name}: {bits:.0f} bits, {time_to_guess(choices, length)}")

# How an authenticator app makes its code (the TOTP standard)
def login_code(secret, now):
    step = struct.pack(">Q", int(now) // 30)                  # changes every 30 seconds
    digest = hmac.new(secret, step, hashlib.sha1).digest()
    start = digest[-1] & 15
    number = struct.unpack(">I", digest[start:start + 4])[0] & 0x7FFFFFFF
    return f"{number % 1_000_000:06d}"

secret = b"12345678901234567890"        # the official test secret, never a real one
for now in [59, 61, 89, 90]:
    print(now, "seconds ->", login_code(secret, now))`, out: "8 random small letters: 38 bits, about 10 seconds\n8 random mixed characters: 52 bits, about 4 days\n16 random small letters: 75 bits, about 69,141 years\n6 random words of 7776: 78 bits, about 350,510 years\n59 seconds -> 287082\n61 seconds -> 359152\n89 seconds -> 359152\n90 seconds -> 969429",
    task: 'How many bits does a password of 12 random mixed characters have? Add it to the list. Do not type your real passwords here or on any strength-test site.',
    quiz: [['Which is the strongest, if all are truly random?', ['P@ss1 (5 characters)', '8 small letters', '16 small letters'], 2, 'Length wins. Each letter makes the attacker\'s work 26 times bigger.'],
      ['Why use a different password on each site?', ['Sites demand it', 'A leak at one site cannot open the others', 'It is easier to remember'], 1, 'Attackers try leaked passwords on many other sites.'],
      ['Why does a passkey stop fake websites?', ['It works only on the real site it was made for', 'It is very long', 'It changes every day'], 0, 'The browser checks the address, so a fake page cannot use it.']]
  });

  add('sec-phishing-malware', 'Phishing, malware and safe habits', 13, 'phishing malware ransomware social engineering scam url backup update', {
    summary: 'Most attacks start with a message to a person. Learn to spot them, and limit the damage.',
    intro: `<p><b>Phishing</b> is a fake message that tries to make you click, pay or give away a password. It is <b>social engineering</b>: tricking people instead of computers.</p>
<p>Warning signs: hurry ("within 24 hours!"), fear or a prize, an odd sender, a link that goes somewhere unexpected, or a request for a code or money. Good spelling proves nothing any more, because AI writes well.</p>
<p><b>Malware</b> is harmful software:</p>
<ul><li><b>Virus or worm</b>: copies itself.</li><li><b>Trojan</b>: pretends to be something useful.</li><li><b>Spyware</b>: watches you.</li><li><b>Ransomware</b>: locks your files and demands money.</li></ul>
<p>To read a web address, look at the part just before the first single slash, and read it <b>from the right</b>. In <code>mybank.com.login-help.net/pay</code>, the real owner is <code>login-help.net</code>.</p>`,
    ex: ['The fake electrician', '<p>A person in uniform says there is an emergency and you must let them in right now. The uniform and the hurry stop you from thinking. The safe answer is to close the door and call the company on the number you already have.</p>'],
    points: ['Slow down. Hurry is the attacker\'s best tool.', 'Do not use the link or number in the message. Open the site or app yourself.', 'Install updates soon, and get apps only from official stores.', 'Follow 3-2-1 for backups: 3 copies, on 2 kinds of storage, 1 of them somewhere else and offline.', 'If you clicked: change the password, turn on 2FA, and tell your bank or IT team at once. Reporting fast helps everyone.'],
    label: 'Check a link for warning signs', src: String.raw`
from urllib.parse import urlsplit

TRUSTED = {"mybank.com", "example.org"}

def warnings(link):
    host = urlsplit(link).hostname or ""
    found = []
    is_number = host.replace(".", "").isdigit()
    owner = host if is_number else ".".join(host.split(".")[-2:])   # simple: the last two parts
    if owner in TRUSTED:
        return found if link.startswith("https://") else ["not encrypted"]
    found.append(f"real owner is {owner}")
    if any(name.split(".")[0] in host for name in TRUSTED):
        found.append("uses a trusted name as bait")
    if "@" in link:
        found.append("hides the address after an @")
    if host.startswith("xn--") or ".xn--" in host:
        found.append("uses look-alike letters")
    if is_number:
        found.append("a bare number instead of a name")
    return found

for link in ["https://www.mybank.com/login",
             "https://mybank.com.login-help.net/pay",
             "https://mybank.com@203.0.113.9/",
             "https://xn--mybnk-xqa.com/"]:
    print(link, "->", warnings(link) or "no warning signs")`, out: "https://www.mybank.com/login -> no warning signs\nhttps://mybank.com.login-help.net/pay -> ['real owner is login-help.net', 'uses a trusted name as bait']\nhttps://mybank.com@203.0.113.9/ -> ['real owner is 203.0.113.9', 'hides the address after an @', 'a bare number instead of a name']\nhttps://xn--mybnk-xqa.com/ -> ['real owner is xn--mybnk-xqa.com', 'uses look-alike letters']",
    task: 'Add a check that warns when the link has more than three dots in its host name. Remember that a link with no warning signs can still be dangerous.',
    quiz: [['Who controls https://paypal.com.secure-pay.net/ ?', ['PayPal', 'The owner of secure-pay.net', 'Nobody'], 1, 'Read from the right: the owner is secure-pay.net.'],
      ['Your "boss" emails and urgently wants gift cards. What do you do?', ['Buy them quickly', 'Reply to the email to check', 'Call your boss on the number you already have'], 2, 'Use a separate, known way to check. A reply may go straight to the attacker.'],
      ['What helps most after ransomware?', ['Paying at once', 'A tested, offline backup', 'A faster computer'], 1, 'Paying does not guarantee anything. A good backup lets you start again.']]
  });

  add('sec-cryptography', 'Cryptography: secrets, seals and signatures', 17, 'cryptography encryption hash hmac aes rsa public key private key signature', {
    summary: 'Hashes, shared keys and key pairs: the three tools behind HTTPS, messaging and digital signatures.',
    intro: `<p>Three tools do nearly all the work:</p>
<ul><li>A <b>hash</b> turns any data into a short fingerprint. It cannot be reversed, and a tiny change gives a completely different result. Example: SHA-256.</li>
<li><b>Symmetric encryption</b> uses <b>one shared key</b> to lock and unlock. It is fast. Example: AES.</li>
<li><b>Asymmetric encryption</b> uses a <b>key pair</b>: what one key locks, only the other opens. Examples: RSA and elliptic curves.</li></ul>
<p>HTTPS uses them together. Key pairs prove who the server is and help both sides agree on a shared key. Then fast symmetric encryption protects the data.</p>
<p>A <b>digital signature</b> is made with the private key. Anyone can check it with the public key, so it proves who signed it and that nothing was changed.</p>
<p>The golden rule: <b>never invent your own cryptography</b>. Use well-known libraries. The tiny example here is only for learning.</p>`,
    ex: ['Seal, key and letterbox', '<p>A hash is a wax seal: if it is broken, someone touched the letter. Symmetric encryption is a box with one key that two friends share. Asymmetric encryption is a letterbox: anyone can post a letter through the slot (public key), but only the owner can open it (private key).</p>'],
    points: ['Hashing is not encryption: a hash cannot be turned back.', 'MD5 and SHA-1 are broken for security. Use SHA-256 or newer.', 'HMAC is a hash with a secret key. It proves that a message came from someone who has the key.', 'The hard part is protecting the keys, not the mathematics.', 'Large quantum computers could one day break RSA, so new "post-quantum" methods are already being rolled out.'],
    label: 'All three tools in a few lines', src: String.raw`
import hashlib, hmac

# 1. Hash: one letter changes everything
for text in ["Pay Anu 100", "Pay Anu 900"]:
    print(text, "->", hashlib.sha256(text.encode()).hexdigest()[:16], "...")

# 2. HMAC: a seal that needs a secret key
key = b"shared-secret-for-this-lesson"
def seal(message):
    return hmac.new(key, message.encode(), hashlib.sha256).hexdigest()

tag = seal("Pay Anu 100")
print("Original message ok?", hmac.compare_digest(tag, seal("Pay Anu 100")))
print("Changed message ok? ", hmac.compare_digest(tag, seal("Pay Anu 900")))

# 3. Key pair: RSA with tiny numbers. Real keys have over 600 digits!
p, q = 61, 53
n = p * q                              # part of both keys
e = 17                                 # public key
d = pow(e, -1, (p - 1) * (q - 1))      # private key
secret = pow(65, e, n)                 # anyone can lock with the public key
print("Locked:", secret, "| Opened with the private key:", pow(secret, d, n))
signature = pow(42, d, n)              # only the owner can sign
print("Signature is valid?", pow(signature, e, n) == 42)`, out: "Pay Anu 100 -> 4ace972aa817bb0f ...\nPay Anu 900 -> f85105fed07d3b4c ...\nOriginal message ok? True\nChanged message ok?  False\nLocked: 2790 | Opened with the private key: 65\nSignature is valid? True",
    task: 'Find p and q again by trying to divide n = 3233 by every number from 2 up. It is instant! Why is that impossible with a 600-digit n?',
    quiz: [['Which one cannot be reversed?', ['A hash', 'AES encryption', 'A key pair'], 0, 'A hash is a one-way fingerprint.'],
      ['Who can check a digital signature?', ['Only the signer', 'Anyone with the public key', 'Nobody'], 1, 'The private key signs and the public key checks.'],
      ['Your app needs encryption. What should you do?', ['Write a clever new method', 'Hide the code', 'Use a well-known, maintained library'], 2, 'Even experts make mistakes with home-made cryptography.']]
  });

  add('sec-login-systems', 'Building a safe login system', 17, 'authentication authorization password hashing salt argon2 bcrypt session rbac jwt', {
    summary: 'How websites should store passwords, remember who you are, and decide what you may do.',
    intro: `<p>Two different questions:</p><ul><li><b>Authentication</b>: who are you?</li><li><b>Authorization</b>: what may you do?</li></ul>
<p>A website must <b>never store real passwords</b>. It stores a <b>slow, salted hash</b>:</p>
<ul><li><b>Salt</b>: random data added to each password, so two people with the same password get different hashes.</li><li><b>Slow</b>: thousands of rounds or lots of memory, so an attacker who steals the database can test only a few guesses per second. Use Argon2id, scrypt or bcrypt. PBKDF2 is also accepted.</li></ul>
<p>After login, the site gives your browser a long random <b>session ID</b> in a cookie. Mark that cookie <code>HttpOnly</code>, <code>Secure</code> and <code>SameSite</code>.</p>
<p>For permissions, <b>roles</b> (RBAC) keep things simple: give people a role and give the role its rights.</p>`,
    ex: ['A concert', '<p>At the gate they check your ticket and your ID (authentication) and give you a wristband (the session). Inside, the colour of the band decides if you can go backstage (authorization). Nobody asks for your ID again at each door.</p>'],
    points: ['Store a slow, salted hash. Never the password, and never a plain SHA-256 of it.', 'Give the same message for a wrong name and a wrong password, so attackers cannot learn which accounts exist.', 'Limit the number of tries, and offer 2FA or passkeys.', 'Check permission on the server for every request. Hiding a button protects nothing.', 'If you can, use a trusted login service or framework instead of building your own.'],
    label: 'Register, log in and check a role', src: String.raw`
import hashlib, hmac, secrets

users, tries = {}, {}
ROLES = {"reader": {"read"}, "editor": {"read", "write"}, "admin": {"read", "write", "delete"}}

def slow_hash(password, salt):
    # Shows the idea only. On a real site, call Argon2id or bcrypt from a well-known library.
    result = salt + password.encode()
    for _ in range(20_000):
        result = hashlib.sha256(salt + result).digest()
    return result

def register(name, password, role="reader"):
    salt = secrets.token_bytes(16)
    users[name] = {"salt": salt, "hash": slow_hash(password, salt), "role": role}

def login(name, password):
    if tries.get(name, 0) >= 3:
        return "Too many tries. Wait a while."
    user = users.get(name, {"salt": b"x" * 16, "hash": b""})      # same work for unknown names
    if hmac.compare_digest(slow_hash(password, user["salt"]), user["hash"]):
        tries[name] = 0
        return "Welcome!"
    tries[name] = tries.get(name, 0) + 1
    return "Wrong name or password."

def allowed(name, action):
    return action in ROLES[users[name]["role"]]

register("anu", "correct horse battery staple", role="editor")
register("ben", "correct horse battery staple")
print("Same password, same hash?", users["anu"]["hash"] == users["ben"]["hash"])
print(login("anu", "correct horse battery staple"))
print(login("nobody", "hello"))
for guess in ["1234", "password", "qwerty", "correct horse battery staple"]:
    print("ben:", login("ben", guess))
print("anu can write:", allowed("anu", "write"), "| anu can delete:", allowed("anu", "delete"))`, out: "Same password, same hash? False\nWelcome!\nWrong name or password.\nben: Wrong name or password.\nben: Wrong name or password.\nben: Wrong name or password.\nben: Too many tries. Wait a while.\nanu can write: True | anu can delete: False",
    task: 'Add an "admin" user who can unlock an account by resetting its tries. Check the admin\'s permission before you do it.',
    quiz: [['What does a salt do?', ['Makes equal passwords give different hashes', 'Makes login faster', 'Encrypts the cookie'], 0, 'Attackers then cannot use ready-made tables or crack many accounts at once.'],
      ['"May this user delete posts?" is a question of…', ['Authentication', 'Authorization', 'Hashing'], 1, 'Authorization decides what you can do after you have logged in.'],
      ['Why is a slow hash better for passwords?', ['It uses less power', 'It looks professional', 'Each guess costs the attacker more time'], 2, 'One login hardly notices the delay, but billions of guesses do.']]
  });

  add('sec-web-attacks', 'Web attacks and how to stop them', 17, 'owasp sql injection xss csrf input validation parameterised query escaping', {
    summary: 'See two classic attacks fail against good code: SQL injection and cross-site scripting.',
    intro: `<p>Many attacks share one cause: <b>data from a user is treated as code</b>.</p>
<ul><li><b>SQL injection</b>: text typed in a form becomes part of a database command. Fix: <b>parameterised queries</b>, which send the command and the data separately.</li>
<li><b>Cross-site scripting (XSS)</b>: text from one user runs as JavaScript in another user's browser. Fix: <b>escape</b> text before showing it. Frameworks such as React do this for you.</li>
<li><b>CSRF</b>: another site makes your browser send a request while you are logged in. Fix: SameSite cookies and secret tokens in forms.</li>
<li><b>Broken access control</b>: changing <code>/order/17</code> to <code>/order/18</code> shows someone else's order. Fix: check on the server who owns it.</li></ul>
<p>The ${A('https://owasp.org/Top10/', 'OWASP Top 10')} is a free list of the most important web risks.</p>`,
    ex: ['A form at the bank', '<p>The clerk reads your form aloud to a robot: "Pay Anu, 100". If you write "Anu, 100. Then open the safe" in the name box, a badly built robot obeys all of it. A good robot treats everything in the name box as a name, however strange it is.</p>'],
    points: ['Never build SQL by joining strings with user input. Use placeholders.', 'Escape text at the moment you show it, for the place where you show it.', 'Check input on the server. Checks in the browser are only for comfort.', 'Give the database user of your app only the rights that it needs.', 'Practise legally: the free ' + A('https://portswigger.net/web-security', 'Web Security Academy') + ' and ' + A('https://owasp.org/www-project-juice-shop/', 'OWASP Juice Shop') + ' are built to be attacked.'],
    label: 'Unsafe and safe code, side by side', src: String.raw`
import html, sqlite3

db = sqlite3.connect(":memory:")                 # a private practice database
db.execute("create table users (name text, secret text)")
db.executemany("insert into users values (?, ?)", [("anu", "likes tea"), ("ben", "likes chess")])

def unsafe(name):                                # NEVER do this
    return db.execute("select * from users where name = '" + name + "'").fetchall()

def safe(name):                                  # the ? keeps data and command apart
    return db.execute("select * from users where name = ?", (name,)).fetchall()

strange = "x' or '1'='1"
print("Unsafe, normal name: ", unsafe("anu"))
print("Unsafe, strange name:", unsafe(strange))
print("Safe, strange name:  ", safe(strange))

comment = "<script>alert('hi')</script> Nice post!"
print("Unsafe page:", "<p>" + comment + "</p>")
print("Safe page:  ", "<p>" + html.escape(comment) + "</p>")`, out: "Unsafe, normal name:  [('anu', 'likes tea')]\nUnsafe, strange name: [('anu', 'likes tea'), ('ben', 'likes chess')]\nSafe, strange name:   []\nUnsafe page: <p><script>alert('hi')</script> Nice post!</p>\nSafe page:   <p>&lt;script&gt;alert(&#x27;hi&#x27;)&lt;/script&gt; Nice post!</p>",
    task: 'Add a table of orders with an owner column. Write get_order(user, order_id) so that a user can see only their own orders, even when they change the number.',
    quiz: [['What is the right fix for SQL injection?', ['Block the word "select"', 'Parameterised queries', 'A longer password'], 1, 'Blocking words always misses something. Placeholders keep data as data.'],
      ['XSS runs the attacker\'s code in…', ['the victim\'s browser', 'the database', 'the router'], 0, 'That is why it can steal what the victim sees and does on that site.'],
      ['You change the number in a web address and see another person\'s bill. This is…', ['Broken access control', 'A strong password problem', 'Normal'], 0, 'The server did not check who owns the bill.']]
  });

  add('sec-threat-modeling', 'Threat modelling and defence in depth', 16, 'threat model stride least privilege defence in depth zero trust attack surface segmentation', {
    summary: 'Think like an attacker before you build, then place several walls between them and your data.',
    intro: `<p>A <b>threat model</b> answers four questions:</p><ol><li>What are we building?</li><li>What can go wrong?</li><li>What are we going to do about it?</li><li>Did we do a good job?</li></ol>
<p><b>STRIDE</b> is a checklist for the second question: <b>S</b>poofing (pretending to be someone), <b>T</b>ampering (changing data), <b>R</b>epudiation (denying an action), <b>I</b>nformation disclosure (leaking), <b>D</b>enial of service (making it stop) and <b>E</b>levation of privilege (gaining more rights).</p>
<p>Three principles guide the answers:</p>
<ul><li><b>Least privilege</b>: everyone gets only the rights they need.</li><li><b>Defence in depth</b>: several layers, so one mistake is not the end.</li><li><b>Zero trust</b>: check every request, even from inside your own network.</li></ul>`,
    ex: ['A medieval castle', '<p>Moat, wall, gate, guards, and a locked room in the tower. An attacker must beat all of them. The builders walked around outside and asked "how would I get in?" before they built it. That walk is the threat model.</p>'],
    points: ['Do it early. Changing a drawing is cheaper than changing a finished system.', 'Draw how the data flows, and look hard at each place where it crosses from less trusted to more trusted.', 'The attack surface is everything an attacker can reach. Turn off what you do not use.', 'Ask "if this part is broken into, what can they reach next?"'],
    label: 'How far can an attacker get?', src: String.raw`
from collections import deque

def reachable(connections, start):
    """Everything an attacker can reach from one broken part."""
    seen, queue = {start: [start]}, deque([start])
    while queue:
        here = queue.popleft()
        for nxt in connections.get(here, []):
            if nxt not in seen:
                seen[nxt] = seen[here] + [nxt]
                queue.append(nxt)
    return seen

flat = {                                  # everything can talk to everything
    "internet": ["website", "office laptop"],
    "website": ["customer data", "office laptop", "payroll"],
    "office laptop": ["customer data", "payroll", "backups"],
}
layered = {                               # only the connections that are needed
    "internet": ["website"],
    "website": ["shop api"],
    "shop api": ["customer data"],
    "office laptop": ["payroll"],
}
for name, network in [("Flat", flat), ("Layered", layered)]:
    found = reachable(network, "website")
    print(name, "network. If the website is broken into, they can reach:")
    for target in ["customer data", "payroll", "backups"]:
        path = found.get(target)
        print("  ", target, "->", " > ".join(path) if path else "safe")`, out: "Flat network. If the website is broken into, they can reach:\n   customer data -> website > customer data\n   payroll -> website > payroll\n   backups -> website > office laptop > backups\nLayered network. If the website is broken into, they can reach:\n   customer data -> website > shop api > customer data\n   payroll -> safe\n   backups -> safe",
    task: 'In the layered network, the customer data can still be reached through the shop API. Name two controls that would limit the damage there, then change the model so that "office laptop" can also reach the shop API. What changes?',
    quiz: [['A user denies placing an order, and you have no log. Which STRIDE letter is it?', ['Tampering', 'Repudiation', 'Denial of service'], 1, 'Good logs let you prove who did what.'],
      ['What does least privilege mean?', ['Only bosses get access', 'Everyone gets just the rights they need', 'No one gets access'], 1, 'If one account is stolen, the damage stays small.'],
      ['When is the best time for a threat model?', ['While you design', 'After an attack', 'Never, if you have a firewall'], 0, 'Early changes are cheap. You can also repeat it when the system changes.']]
  });

  add('sec-vulnerabilities', 'Finding and fixing weaknesses', 15, 'vulnerability cve cvss patch scanner penetration test bug bounty dependency', {
    summary: 'New holes are found every day. Learn how teams track them, choose what to fix first, and test legally.',
    intro: `<p>When a weakness in a public product is found, it gets a number called a <b>CVE</b>, such as CVE-2021-44228 (the famous Log4Shell). A <b>CVSS</b> score from 0 to 10 says how serious it is.</p>
<p><b>Vulnerability management</b> is a loop: know what you have, scan it, choose, fix, check again.</p>
<p>The score alone is not enough to choose. Ask as well: Is it being used in real attacks? Can it be reached from the internet? How important is this system?</p>
<p>A <b>penetration test</b> is an authorised attack with a written agreement: what may be tested, when, and how. The steps are planning, information gathering, testing, and a <b>report</b> that explains how to fix each problem. In a <b>bug bounty</b>, a company publishes rules and pays people who report holes within them.</p>`,
    ex: ['Car recalls', '<p>The maker finds a brake fault, gives it a number and tells every owner. The garage first checks which cars are affected, then repairs the ones that are driven every day before the one that sits in a museum.</p>'],
    points: ['You cannot protect what you do not know about. Start with a list of systems and libraries.', 'Fix first: actively attacked, reachable from the internet, and important.', 'Your code depends on other people\'s code. Tools such as npm audit, pip-audit and Dependabot watch it for you.', 'No written permission, no test. The scope in the agreement is a hard limit.', 'The report is the real product of a penetration test.'],
    label: 'What do we fix first?', src: String.raw`
def as_numbers(version):
    return tuple(int(part) for part in version.split("."))

installed = [   # system, library, version, on the internet?, importance 1-3
    ("shop", "webkitty", "2.4.1", True, 3),
    ("blog", "webkitty", "2.10.0", True, 1),
    ("payroll", "pdfmaker", "1.0.9", False, 3),
]
known_holes = [  # made-up examples: library, fixed in, CVSS score, used in real attacks?
    ("webkitty", "2.9.0", 7.5, True),
    ("pdfmaker", "1.1.0", 9.8, False),
]

to_fix = []
for system, library, version, public, importance in installed:
    for name, fixed_in, score, attacked in known_holes:
        if library == name and as_numbers(version) < as_numbers(fixed_in):
            urgency = score + (5 if attacked else 0) + (3 if public else 0) + importance
            to_fix.append((urgency, system, f"{library} {version} -> {fixed_in}", score))

for urgency, system, change, score in sorted(to_fix, reverse=True):
    print(f"{urgency:>4} {system}: update {change} (CVSS {score})")
print("Text says 2.10.0 is older:", "2.10.0" < "2.9.0", "| Numbers say:", as_numbers("2.10.0") < as_numbers("2.9.0"))`, out: "18.5 shop: update webkitty 2.4.1 -> 2.9.0 (CVSS 7.5)\n12.8 payroll: update pdfmaker 1.0.9 -> 1.1.0 (CVSS 9.8)\nText says 2.10.0 is older: True | Numbers say: False",
    task: 'The payroll hole has a higher CVSS score but comes second. Explain why. Then mark it as used in real attacks and run again.',
    quiz: [['What is a CVE?', ['A public number for one known weakness', 'A type of virus', 'An antivirus program'], 0, 'It lets everyone talk about the same problem.'],
      ['Which should be fixed first?', ['Score 9.8 on a machine with no network', 'Score 7.5 on the public shop, already used in attacks', 'Score 3 on the blog'], 1, 'Real attacks and easy access matter more than the score alone.'],
      ['What makes a penetration test legal?', ['Good intentions', 'Using free tools', 'Written permission with a clear scope'], 2, 'Without permission it is simply an attack.']]
  });

  add('sec-logs-detection', 'Catching attacks: logs and alerts', 16, 'siem soc log detection brute force alert false positive blue team mitre', {
    summary: 'Write a small detector that finds a password attack hidden in a normal day of logins.',
    intro: `<p>Walls fail sometimes. So a <b>blue team</b> (defenders) also watches. In a <b>SOC</b> (security operations centre), logs from every system flow into a <b>SIEM</b>, which searches them for suspicious patterns.</p>
<p>A detection rule describes behaviour, for example:</p>
<ul><li><b>Brute force</b>: many wrong passwords for one account.</li><li><b>Password spraying</b>: one address tries a few common passwords on many accounts.</li><li><b>Impossible travel</b>: a login from Kochi, then one from Paris ten minutes later.</li></ul>
<p>Every rule makes two kinds of mistake. A <b>false positive</b> is an alarm for nothing. A <b>false negative</b> is a missed attack. Tuning a rule means balancing the two.</p>`,
    ex: ['A shop\'s security camera', '<p>One customer who drops a bottle is normal. Someone who tries the staff door ten times is not. A guard who shouts at every customer will soon be ignored, and a guard who never speaks is useless.</p>'],
    points: ['Collect logs in one place, with exact times, and where an attacker cannot delete them.', 'The most serious sign is a success right after many failures.', 'Too many false alarms make people stop reading. Improve rules all the time.', 'Never write passwords, tokens or full card numbers into a log.', 'MITRE ATT&amp;CK is a free public list of the methods that real attackers use.'],
    label: 'A small login detector', src: String.raw`
from collections import defaultdict

log = """
09:00:05 198.51.100.7 anu FAIL
09:00:30 192.0.2.10 ben FAIL
09:00:41 192.0.2.10 ben OK
09:01:01 198.51.100.7 anu FAIL
09:01:03 198.51.100.7 anu FAIL
09:01:05 198.51.100.7 anu FAIL
09:01:07 198.51.100.7 anu FAIL
09:01:09 198.51.100.7 anu OK
09:20:00 203.0.113.50 anu FAIL
09:20:10 203.0.113.50 ben FAIL
09:20:20 203.0.113.50 chitra FAIL
09:20:30 203.0.113.50 dev FAIL
""".strip().splitlines()

def seconds(clock):
    h, m, s = map(int, clock.split(":"))
    return h * 3600 + m * 60 + s

WINDOW, LIMIT = 120, 4
fails = defaultdict(list)                     # address -> recent (time, user) failures
alerts = []
for line in log:
    clock, address, user, result = line.split()
    now = seconds(clock)
    recent = [(t, u) for t, u in fails[address] if now - t <= WINDOW]
    if result == "FAIL":
        recent.append((now, user))
        people = {u for _, u in recent}
        if len(people) >= LIMIT:
            alerts.append(f"{clock} password spraying from {address}: {len(people)} accounts")
        elif sum(u == user for _, u in recent) == LIMIT:
            alerts.append(f"{clock} brute force on {user} from {address}")
    elif sum(u == user for _, u in recent) >= LIMIT:
        alerts.append(f"{clock} URGENT: {user} logged in after many failures. Was it an attacker?")
    fails[address] = recent

print("\n".join(alerts))`, out: "09:01:05 brute force on anu from 198.51.100.7\n09:01:09 URGENT: anu logged in after many failures. Was it an attacker?\n09:20:30 password spraying from 203.0.113.50: 4 accounts",
    task: 'Set LIMIT to 1. Which false alarm appears for ben, who only mistyped once? Then find the highest limit that still catches both attacks.',
    quiz: [['What is a false positive?', ['An alarm when nothing is wrong', 'A missed attack', 'A correct alarm'], 0, 'Too many of them hide the real attacks.'],
      ['One address tries "Summer2026" on 500 accounts. This is…', ['Brute force on one account', 'Password spraying', 'Normal use'], 1, 'Each account sees only one failure, so you must look across accounts.'],
      ['Which event is the most urgent?', ['One wrong password', 'Twenty failures, then a success', 'A login at 9 am'], 1, 'The attacker may have found the password and be inside now.']]
  });

  add('sec-incident-response', 'When it happens: incident response', 16, 'incident response containment forensics recovery evidence chain of custody timeline', {
    summary: 'The first hour matters. Follow a calm plan: contain, remove, recover and learn.',
    intro: `<p>An <b>incident</b> is an event that harms, or may harm, your systems or data. Panic makes things worse, so teams prepare a plan. A common one has six steps:</p>
<ol><li><b>Prepare</b>: contacts, backups, tools and practice.</li><li><b>Identify</b>: is it real? What is affected?</li><li><b>Contain</b>: stop it from spreading. Disconnect the machine from the network, and lock the account.</li><li><b>Eradicate</b>: remove the cause, such as malware or a stolen key.</li><li><b>Recover</b>: restore from clean backups and watch closely.</li><li><b>Learn</b>: write down what happened and fix the weak point.</li></ol>
<p>Protect the <b>evidence</b>. Copy the logs before you clean, note who did what and when, and use hashes to prove that files were not changed.</p>
<p>Many countries have laws that require you to report a leak of personal data within a short time, so include legal contacts in the plan.</p>`,
    ex: ['A kitchen fire', '<p>You do not first ask who left the stove on. You turn off the gas and close the door (contain), put out the fire (eradicate), clean and reopen (recover), and then buy a smoke alarm (learn).</p>'],
    points: ['Contain first, but do not destroy evidence. Taking a machine off the network is often better than switching it off.', 'Change stolen passwords and keys, and end active sessions.', 'Use another channel to talk. The attacker may be reading the company email.', 'A review without blame finds better answers than looking for someone to punish.', 'Practise with a "tabletop exercise": tell a story and let the team say what they would do.'],
    label: 'Build a timeline and seal the evidence', src: String.raw`
import hashlib
from datetime import datetime

evidence = {
    "mail.log": ["2026-03-02T08:55 ben opened attachment invoice.zip"],
    "server.log": ["2026-03-02T09:40 ben logged in from new address 203.0.113.50",
                   "2026-03-02T09:52 ben downloaded customers.csv"],
    "team.log": ["2026-03-02T11:05 alert seen by Meera",
                 "2026-03-02T11:15 account ben locked",
                 "2026-03-02T14:30 clean laptop given to ben"],
}

events = sorted((line.split(" ", 1)[0], source, line.split(" ", 1)[1])
                for source, lines in evidence.items() for line in lines)
for when, source, what in events:
    print(when[11:], f"[{source}]", what)

def minutes_between(first, second):
    times = [datetime.fromisoformat(next(w for w, _, t in events if text in t)) for text in (first, second)]
    return int((times[1] - times[0]).total_seconds() // 60)

print("Time to detect:", minutes_between("opened attachment", "alert seen"), "minutes")
print("Time to contain:", minutes_between("alert seen", "locked"), "minutes")

seals = {name: hashlib.sha256("\n".join(lines).encode()).hexdigest() for name, lines in evidence.items()}
evidence["server.log"].pop()                       # someone removes a line...
for name, lines in evidence.items():
    now = hashlib.sha256("\n".join(lines).encode()).hexdigest()
    print(name, "unchanged" if now == seals[name] else "WAS CHANGED")`, out: "08:55 [mail.log] ben opened attachment invoice.zip\n09:40 [server.log] ben logged in from new address 203.0.113.50\n09:52 [server.log] ben downloaded customers.csv\n11:05 [team.log] alert seen by Meera\n11:15 [team.log] account ben locked\n14:30 [team.log] clean laptop given to ben\nTime to detect: 130 minutes\nTime to contain: 10 minutes\nmail.log unchanged\nserver.log WAS CHANGED\nteam.log unchanged",
    task: 'Write the "Learn" step: list three changes that would have prevented this incident or made it shorter. Print them with an owner and a date for each.',
    quiz: [['A laptop has malware that is spreading. What do you do first?', ['Disconnect it from the network', 'Write the final report', 'Delete all the logs'], 0, 'Contain first, so that it cannot reach other machines.'],
      ['Why store a hash of each evidence file?', ['To save space', 'To prove that it was not changed later', 'To encrypt it'], 1, 'If the hash still matches, the file is the same.'],
      ['What is the goal of the review afterwards?', ['Find a person to blame', 'Make the next incident less likely and shorter', 'Fill in paperwork'], 1, 'People report problems early when they are not afraid of punishment.']]
  });

  add('sec-project-audit', 'Master project: audit an application', 25, 'project security audit checklist report hardening headers configuration capstone', {
    summary: 'Build an audit tool that checks an app\'s settings, ranks what it finds and writes a report people can act on.',
    intro: `<p>Security professionals are paid for clear findings, not for clever tricks. In this project you check the settings of an app that <b>you own</b>, compare them with good practice, and write a report.</p>
<p>A good finding has five parts: <b>title</b>, <b>severity</b>, <b>evidence</b> (what you saw), <b>impact</b> (why it matters) and <b>fix</b> (what to do).</p>
<p>The tool below keeps each rule separate. That makes it easy to add rules, test them, and run the tool automatically every time the settings change.</p>`,
    ex: ['A home inspection', '<p>Before you buy a house, an inspector walks through with a checklist. The report does not say "the house is bad". It says: "Kitchen socket near the sink is not protected. Danger of shock. Ask an electrician to add a safety switch. Urgent."</p>'],
    points: ['Checklists such as the free ' + A('https://cheatsheetseries.owasp.org/', 'OWASP Cheat Sheets') + ' tell you what good looks like.', 'Rank by risk, and explain the impact in business words.', 'Every finding needs a fix that someone can carry out.', 'Automate the check, so that old problems cannot quietly come back.', 'For a career: try the SOC analyst, security engineer or penetration tester route. Certificates such as Security+ can help at the start.'],
    label: 'A settings auditor', src: String.raw`
app = {                                  # the settings of your own practice app
    "debug": True,
    "https_only": True,
    "cookie": {"HttpOnly": True, "Secure": True, "SameSite": None},
    "headers": {"X-Content-Type-Options": "nosniff"},
    "password_hash": "sha256",
    "login_limit": None,
    "admin_users": ["anu", "ben", "chitra", "dev", "shared-admin"],
    "backup_last_tested_days": 400,
}

RULES = []
def rule(severity, title, impact, fix):
    def save(check):
        RULES.append((severity, title, impact, fix, check))
        return check
    return save

@rule(3, "Weak password storage", "A stolen database can be cracked quickly.", "Use Argon2id, scrypt or bcrypt.")
def weak_hash(a): return a["password_hash"] in ("md5", "sha1", "sha256") and "password_hash = " + a["password_hash"]

@rule(3, "Debug mode is on", "Error pages show code and secrets to strangers.", "Turn debug off in production.")
def debug(a): return a["debug"] and "debug = True"

@rule(2, "No limit on logins", "Attackers can try passwords all day.", "Slow down or lock after a few failures.")
def limit(a): return not a["login_limit"] and "login_limit is not set"

@rule(2, "Backup not tested", "You may find out too late that it is empty.", "Restore a copy every three months.")
def backup(a): return a["backup_last_tested_days"] > 90 and f"last test {a['backup_last_tested_days']} days ago"

@rule(2, "Shared admin account", "Nobody can prove who did what.", "One named account per person, with 2FA.")
def shared(a): return next((u for u in a["admin_users"] if "shared" in u), False)

@rule(1, "Missing security settings", "Extra protection in the browser is not used.", "Add the missing items.")
def headers(a):
    missing = [h for h in ("Content-Security-Policy", "Strict-Transport-Security") if h not in a["headers"]]
    missing += [k + " cookie flag" for k, v in a["cookie"].items() if not v]
    return ", ".join(missing)

NAMES = {3: "HIGH", 2: "MEDIUM", 1: "LOW"}
def audit(settings):
    found = [(s, t, e, i, f) for s, t, i, f, check in RULES if (e := check(settings))]
    return sorted(found, key=lambda x: -x[0])

report = audit(app)
print(f"Security report: {len(report)} findings from {len(RULES)} checks")
for severity, title, evidence, impact, fix in report:
    print(f"\n[{NAMES[severity]}] {title}\n  Seen:   {evidence}\n  Impact: {impact}\n  Fix:    {fix}")

fixed = dict(app, debug=False, password_hash="argon2id", login_limit=5)
print("\nAfter the first fixes:", len(audit(fixed)), "findings left")`, out: "Security report: 6 findings from 6 checks\n\n[HIGH] Weak password storage\n  Seen:   password_hash = sha256\n  Impact: A stolen database can be cracked quickly.\n  Fix:    Use Argon2id, scrypt or bcrypt.\n\n[HIGH] Debug mode is on\n  Seen:   debug = True\n  Impact: Error pages show code and secrets to strangers.\n  Fix:    Turn debug off in production.\n\n[MEDIUM] No limit on logins\n  Seen:   login_limit is not set\n  Impact: Attackers can try passwords all day.\n  Fix:    Slow down or lock after a few failures.\n\n[MEDIUM] Backup not tested\n  Seen:   last test 400 days ago\n  Impact: You may find out too late that it is empty.\n  Fix:    Restore a copy every three months.\n\n[MEDIUM] Shared admin account\n  Seen:   shared-admin\n  Impact: Nobody can prove who did what.\n  Fix:    One named account per person, with 2FA.\n\n[LOW] Missing security settings\n  Seen:   Content-Security-Policy, Strict-Transport-Security, SameSite cookie flag\n  Impact: Extra protection in the browser is not used.\n  Fix:    Add the missing items.\n\nAfter the first fixes: 3 findings left",
    task: 'Challenge 1: add a rule that warns when there are more than three admins. Challenge 2: add a finding for https_only = False and test it. Challenge 3: write a two-sentence summary for a manager who does not know any technical words. Master check: audit one of your own projects with this list.',
    quiz: [['Which finding is written best?', ['"The app is insecure."', '"Debug mode is on, so error pages show secrets. Turn it off in production."', '"Fix the settings!!"'], 1, 'It has evidence, impact and a clear fix.'],
      ['Why run the audit automatically on every change?', ['Old problems cannot quietly return', 'It looks busy', 'It replaces all people'], 0, 'Tools catch repeats. People still find the new and unusual problems.'],
      ['Whose application may you audit?', ['Any site on the internet', 'Your competitor\'s', 'Your own, or one you have written permission for'], 2, 'Permission comes first, always.']]
  });
})();
