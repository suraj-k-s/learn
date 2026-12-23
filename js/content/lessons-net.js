// Networking: 10 lessons, beginner to master. The Python examples run in the browser; terminal output is an example.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), code = [{ lang: 'python', label: o.label, src: src, out: o.out }];
    if (o.term) code.push({ lang: 'bash', label: o.term[0], src: D(o.term[1]), outLabel: 'Example output (yours will differ)', out: D(o.term[2]) });
    TP.lessons.push({
      id: id, topic: 'net', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: code,
      tryit: { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('net-basics', 'What a network is: packets and layers', 13, 'network lan wan wifi switch router packet osi tcp/ip layers', {
    summary: 'How devices talk: small packets, simple rules, and layers that each do one job.',
    intro: `<p>A <b>network</b> is two or more devices that can exchange data. Your home Wi-Fi is a <b>LAN</b> (local area network). Networks joined over long distances form a <b>WAN</b> (wide area network). The internet is a huge network of networks.</p>
<p>Data travels in small pieces called <b>packets</b>. Each one carries the address it came from, the address it is going to, and part of the message.</p>
<p>The work is split into <b>layers</b>. The TCP/IP model has four:</p>
<ul><li><b>Application</b>: what you use, such as HTTP for web pages.</li><li><b>Transport</b>: delivers to the right program, using TCP or UDP.</li><li><b>Internet</b>: finds the way between networks, using IP.</li><li><b>Link</b>: moves data over one cable or Wi-Fi hop.</li></ul>
<p>You will also hear about the <b>OSI model</b>, which describes the same work in seven layers.</p>`,
    ex: ['Posting a book page by page', '<p>You put each page in its own envelope, with both addresses and a page number. The envelopes may take different routes and arrive out of order, but the numbers let your friend put the book together. Each layer is like one more envelope around the letter.</p>'],
    points: ['A switch joins devices inside one network. A router joins different networks.', 'Big messages are split into packets and put back together at the end.', 'Each layer adds its own header (label) and trusts the layer below it.', 'Speed has two parts: bandwidth (how much per second) and latency (how long the trip takes).'],
    label: 'Split a message into packets', src: String.raw`
import random

def make_packets(message, size, sender, receiver):
    pieces = [message[i:i + size] for i in range(0, len(message), size)]
    return [{"from": sender, "to": receiver, "number": n, "data": piece}
            for n, piece in enumerate(pieces)]

packets = make_packets("Hello from Kochi!", 6, "192.168.1.5", "203.0.113.9")
for p in packets:
    print(p)

random.shuffle(packets)                              # they may arrive in any order
packets.sort(key=lambda p: p["number"])              # the receiver sorts them
print("Received:", "".join(p["data"] for p in packets))`, out: "{'from': '192.168.1.5', 'to': '203.0.113.9', 'number': 0, 'data': 'Hello '}\n{'from': '192.168.1.5', 'to': '203.0.113.9', 'number': 1, 'data': 'from K'}\n{'from': '192.168.1.5', 'to': '203.0.113.9', 'number': 2, 'data': 'ochi!'}\nReceived: Hello from Kochi!",
    task: 'Delete one packet before sorting. Then write code that finds which number is missing.',
    quiz: [['What joins your home network to the internet?', ['A switch', 'A router', 'A keyboard'], 1, 'A router passes packets between different networks.'],
      ['Why do packets carry a number?', ['To charge money', 'So the message can be put back in order', 'To hide the data'], 1, 'Packets can arrive out of order, and the number fixes that.'],
      ['Which layer does HTTP belong to?', ['Application', 'Internet', 'Link'], 0, 'HTTP is used by apps such as your browser, at the top layer.']]
  });

  add('net-ip-ports', 'IP addresses, MAC addresses and ports', 13, 'ip address ipv4 ipv6 mac port private public dhcp localhost', {
    summary: 'Three kinds of address get your data to the right device and the right app.',
    intro: `<ul><li><b>IP address</b>: where a device is on the network, such as <code>192.168.1.5</code> (IPv4) or <code>2001:db8::1</code> (IPv6).</li>
<li><b>MAC address</b>: the hardware address of a network card, such as <code>3c:22:fb:01:9a:7e</code>. It is used only inside the local network.</li>
<li><b>Port</b>: a number from 0 to 65535 that says which program should get the data. Web servers use 80 and 443.</li></ul>
<p><b>Private</b> addresses (10.x.x.x, 172.16 to 172.31, 192.168.x.x) work only inside a local network. A <b>public</b> address can be reached from the internet.</p>
<p>When your phone joins Wi-Fi, a service called <b>DHCP</b> lends it an IP address automatically.</p>`,
    ex: ['An apartment building', '<p>The IP address is the street address of the building. The port is the flat number. The MAC address is like the serial number on the letterbox: it stays with the hardware, wherever it is.</p>'],
    points: ['An IPv4 address is four numbers from 0 to 255. IPv6 is much longer because IPv4 ran out of addresses.', '127.0.0.1, also called localhost, always means "this computer".', 'Common ports: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 5432 PostgreSQL.', 'An IP address and a port together are called a socket address: 192.168.1.5:443.'],
    label: 'Look closely at addresses', src: String.raw`
import ipaddress

for text in ["192.168.1.5", "10.0.0.8", "8.8.8.8", "127.0.0.1", "2606:4700:4700::1111"]:
    ip = ipaddress.ip_address(text)
    if ip.is_loopback:
        kind = "this computer"
    elif ip.is_private:
        kind = "private"
    else:
        kind = "public"
    print(f"{text}  version {ip.version}  {kind}")

# An IPv4 address is really one 32-bit number
print(int(ipaddress.ip_address("192.168.1.5")))
print(".".join(format(int(part), "08b") for part in "192.168.1.5".split(".")))

try:
    ipaddress.ip_address("300.1.2.3")
except ValueError as error:
    print("Error:", error)`, out: "192.168.1.5  version 4  private\n10.0.0.8  version 4  private\n8.8.8.8  version 4  public\n127.0.0.1  version 4  this computer\n2606:4700:4700::1111  version 6  public\n3232235781\n11000000.10101000.00000001.00000101\nError: '300.1.2.3' does not appear to be an IPv4 or IPv6 address",
    task: 'Check 172.16.0.1 and 172.32.0.1. Which one is private?',
    quiz: [['Which address is private?', ['8.8.8.8', '192.168.1.20', '1.1.1.1'], 1, 'Everything starting with 192.168 is reserved for local networks.'],
      ['What does a port number choose?', ['The country', 'The program that gets the data', 'The cable'], 1, 'One device runs many programs, and the port picks the right one.'],
      ['Which port does HTTPS use by default?', ['22', '53', '443'], 2, 'HTTPS uses 443, and plain HTTP uses 80.']]
  });

  add('net-dns', 'DNS: the phone book of the internet', 12, 'dns domain name record a cname mx ttl nameserver resolver', {
    summary: 'People remember names, computers need numbers. DNS translates between them.',
    intro: `<p>When you open <code>example.com</code>, your device must first find its IP address. It asks a <b>DNS resolver</b>, usually run by your internet provider or a company such as Google (8.8.8.8).</p>
<p>If the resolver does not know, it asks step by step: a <b>root</b> server, then the <b>.com</b> servers, then the <b>nameserver</b> for example.com, which has the answer.</p>
<p>The answer is kept (cached) for a while. The <b>TTL</b> (time to live) says for how many seconds. That is why DNS changes can take time to appear.</p>`,
    ex: ['Asking for a flat in a new city', '<p>You ask the city office which area a building is in, then the area office which street, then the building guard which flat. You write the answer in your notebook so you do not have to ask again tomorrow. The notebook is the cache.</p>'],
    points: ['A record: name → IPv4 address. AAAA record: name → IPv6 address.', 'CNAME: this name is another name for that one. MX: where email goes. TXT: notes, often used to prove you own a domain.', 'TTL is how long an answer may be cached.', '"It works with the IP address but not with the name" nearly always means a DNS problem.'],
    label: 'A small DNS resolver with a cache', src: String.raw`
records = {
    ("example.test", "A"): ("203.0.113.10", 300),
    ("www.example.test", "CNAME"): ("example.test", 300),
    ("example.test", "MX"): ("mail.example.test", 3600),
}
cache = {}

def lookup(name, now):
    if name in cache and cache[name][1] > now:
        return cache[name][0], "from cache"
    target = name
    while (target, "CNAME") in records:           # follow the other name
        target = records[(target, "CNAME")][0]
    if (target, "A") not in records:
        return None, "no such name"
    ip, ttl = records[(target, "A")]
    cache[name] = (ip, now + ttl)                 # remember until the TTL ends
    return ip, "asked the nameserver"

print("0s:  ", lookup("www.example.test", 0))
print("60s: ", lookup("www.example.test", 60))
print("400s:", lookup("www.example.test", 400))
print("     ", lookup("nothing.test", 400))`, out: "0s:   ('203.0.113.10', 'asked the nameserver')\n60s:  ('203.0.113.10', 'from cache')\n400s: ('203.0.113.10', 'asked the nameserver')\n      (None, 'no such name')",
    term: ['Ask real DNS from a terminal', 'nslookup example.com', `
Server:   192.168.1.1
Address:  192.168.1.1#53

Non-authoritative answer:
Name:     example.com
Address:  (the current address of example.com)`],
    task: 'Change the A record to 203.0.113.99 after the first lookup. When does lookup() start giving the new address?',
    quiz: [['What does an A record hold?', ['An email address', 'The IPv4 address for a name', 'A password'], 1, 'A stands for address: name to IPv4 address.'],
      ['You changed a DNS record but still see the old site. Why?', ['The old answer is cached until its TTL ends', 'DNS changes cost money', 'The internet is full'], 0, 'Resolvers keep the old answer until its time to live runs out.'],
      ['Which record type points one name at another name?', ['MX', 'CNAME', 'A'], 1, 'A CNAME is an alias.']]
  });

  add('net-subnets', 'Subnets: dividing a network', 16, 'subnet mask cidr network address broadcast host range slash', {
    summary: 'What does /24 mean? Learn to read it and to split a network into parts.',
    intro: `<p>An IP address has two parts: the <b>network</b> part and the <b>host</b> (device) part. The number after the slash says how many bits belong to the network.</p>
<p><code>192.168.1.0/24</code> means the first 24 bits are the network. That leaves 32 − 24 = 8 bits for devices: 2⁸ = 256 addresses. Two are reserved, the first (network address) and the last (broadcast address), so <b>254</b> devices fit.</p>
<p>The same thing can be written as a <b>subnet mask</b>: /24 is <code>255.255.255.0</code>.</p>
<p>We split networks into <b>subnets</b> for order and safety: office computers in one, guests in another, servers in a third.</p>`,
    ex: ['Floors in an office building', '<p>Room 304 means floor 3, room 04. Everyone on the same floor can walk to each other. To reach another floor, you use the lift. Subnets are the floors and the router is the lift.</p>'],
    points: ['A bigger number after the slash means a smaller network: /24 has 256 addresses, /25 has 128, /26 has 64.', 'Usable devices = 2^(32 − slash number) − 2.', 'Devices in the same subnet talk directly. Others go through the router (the default gateway).', 'Each extra bit cuts the network in half.'],
    label: 'Work out a subnet', src: String.raw`
import ipaddress

net = ipaddress.ip_network("192.168.1.0/24")
print("Mask:", net.netmask)
print("Usable devices:", net.num_addresses - 2)
print("First and last device:", net[1], "to", net[-2])
print("Broadcast:", net.broadcast_address)

print("Split into four:")
for name, part in zip(["Office", "Guests", "Servers", "Cameras"], net.subnets(new_prefix=26)):
    print(f"  {name}: {part}  ({part.num_addresses - 2} devices)")

guest = ipaddress.ip_address("192.168.1.77")
for part in net.subnets(new_prefix=26):
    if guest in part:
        print(guest, "is in", part)`, out: "Mask: 255.255.255.0\nUsable devices: 254\nFirst and last device: 192.168.1.1 to 192.168.1.254\nBroadcast: 192.168.1.255\nSplit into four:\n  Office: 192.168.1.0/26  (62 devices)\n  Guests: 192.168.1.64/26  (62 devices)\n  Servers: 192.168.1.128/26  (62 devices)\n  Cameras: 192.168.1.192/26  (62 devices)\n192.168.1.77 is in 192.168.1.64/26",
    task: 'You need a subnet for 100 devices. Try /25, /26 and /27. Which is the smallest that fits?',
    quiz: [['How many usable device addresses are in a /24?', ['24', '254', '65,534'], 1, '256 addresses minus the network and broadcast addresses.'],
      ['Which network is smaller?', ['/24', '/26', 'They are the same'], 1, 'More network bits leave fewer bits for devices.'],
      ['A device wants to reach another subnet. Where does it send the packet?', ['To the default gateway (router)', 'To every device', 'Nowhere, it is impossible'], 0, 'The router joins the subnets.']]
  });

  add('net-tcp-udp', 'TCP and UDP: careful or fast', 13, 'tcp udp handshake syn ack reliable streaming port quic', {
    summary: 'TCP makes sure everything arrives. UDP just sends. Know when to use each.',
    intro: `<p><b>TCP</b> opens a connection first, with a <b>three-way handshake</b>: SYN ("can we talk?"), SYN-ACK ("yes, can you hear me?"), ACK ("yes"). After that it numbers the data, checks that it arrived, and sends lost parts again.</p>
<p><b>UDP</b> sends packets with no connection and no checking. Some may be lost, but nothing waits.</p>
<p>Use TCP when every byte matters: web pages, email, files, databases. Use UDP when speed matters more than perfection: calls, live video, games, DNS questions.</p>
<p>HTTP/3, the newest version of HTTP, runs on <b>QUIC</b>, which is built on UDP and adds its own checking.</p>`,
    ex: ['A registered letter and a radio show', '<p>TCP is a registered letter: signed for, and sent again if it is lost. UDP is live radio: if you miss a word, the show goes on. Hearing that word 10 seconds later would only confuse you.</p>'],
    points: ['TCP: connection, order, checks and resending. More reliable, a little slower.', 'UDP: no connection, no promises. Quick and light.', 'Handshake: SYN, SYN-ACK, ACK.', '"Connection refused" means the computer answered but no program is listening on that port. "Timed out" means no answer came back.'],
    label: 'Losing packets, with and without TCP', src: String.raw`
lost_first_time = {2, 4}                 # these packets get lost once

def send_udp(parts):
    return [p for n, p in enumerate(parts) if n not in lost_first_time]

def send_tcp(parts):
    print("SYN -> SYN-ACK -> ACK (connected)")
    received = {}
    waiting = list(range(len(parts)))
    attempt = 1
    while waiting:
        arrived = [n for n in waiting if attempt > 1 or n not in lost_first_time]
        for n in arrived:
            received[n] = parts[n]
        waiting = [n for n in waiting if n not in received]
        print(f"Try {attempt}: got {arrived}, missing {waiting}")
        attempt += 1
    return [received[n] for n in sorted(received)]

message = ["The", "meeting", "is", "not", "on", "Monday"]
print("UDP:", " ".join(send_udp(message)))
print("TCP:", " ".join(send_tcp(message)))`, out: "UDP: The meeting not Monday\nSYN -> SYN-ACK -> ACK (connected)\nTry 1: got [0, 1, 3, 5], missing [2, 4]\nTry 2: got [2, 4], missing []\nTCP: The meeting is not on Monday",
    task: 'Lose packet 3 as well. Read the UDP message: how does its meaning change?',
    quiz: [['Which should a bank transfer use?', ['TCP', 'UDP', 'Either one'], 0, 'Every byte must arrive, in order.'],
      ['Why do video calls often use UDP?', ['It is more secure', 'A late packet is useless, so waiting for it only adds delay', 'TCP cannot carry video'], 1, 'A tiny glitch is better than a frozen call.'],
      ['What is the order of the TCP handshake?', ['ACK, SYN, SYN-ACK', 'SYN, SYN-ACK, ACK', 'SYN, ACK, SYN-ACK'], 1, 'Ask, answer, confirm.']]
  });

  add('net-http-tls', 'HTTP and HTTPS: how the web talks', 15, 'http https tls ssl certificate status code header request response encryption', {
    summary: 'Read a real web request, understand the status codes, and see what the padlock means.',
    intro: `<p><b>HTTP</b> is a conversation in plain text. The browser sends a <b>request</b>: a method (<code>GET</code> to read, <code>POST</code> to send), a path, and headers. The server sends a <b>response</b>: a status code, headers and the content.</p>
<p><b>HTTPS</b> is HTTP inside <b>TLS</b>, which gives three things:</p>
<ul><li><b>Privacy</b>: others on the network cannot read the data.</li><li><b>Integrity</b>: nobody can change it on the way without being noticed.</li><li><b>Identity</b>: a <b>certificate</b>, signed by a trusted authority, proves the server really holds that domain name.</li></ul>
<p>The padlock means the connection is private. It does not mean the website is honest: fake shops can have HTTPS too.</p>`,
    ex: ['A postcard and a sealed envelope', '<p>HTTP is a postcard: everyone who carries it can read it. HTTPS is a sealed envelope that you hand to someone who has shown you their identity card.</p>'],
    points: ['2xx success, 3xx redirect, 4xx mistake in the request, 5xx problem on the server.', '404 not found, 401 not logged in, 403 not allowed, 429 too many requests, 500 server error.', 'Certificates expire. An expired certificate shows a big browser warning.', 'Never type a password on a page that does not use HTTPS.'],
    label: 'Read a request and a response', src: String.raw`
request = """GET /lessons?topic=dns HTTP/1.1
Host: example.test
User-Agent: MyBrowser/1.0
Accept: text/html"""

response = """HTTP/1.1 404 Not Found
Content-Type: text/html
Cache-Control: max-age=60

<h1>No such page</h1>"""

method, path, version = request.split("\n")[0].split(" ")
print("Method:", method, "| Path:", path)

head, body = response.split("\n\n", 1)
status = int(head.split("\n")[0].split(" ")[1])
headers = dict(line.split(": ", 1) for line in head.split("\n")[1:])

meaning = {2: "success", 3: "redirect", 4: "problem with the request", 5: "problem on the server"}
print("Status:", status, "->", meaning[status // 100])
print("Type:", headers["Content-Type"])
print("Body:", body)`, out: "Method: GET | Path: /lessons?topic=dns\nStatus: 404 -> problem with the request\nType: text/html\nBody: <h1>No such page</h1>",
    task: 'Change the response to a 301 redirect with a "Location: /new-page" header, and print where the browser should go next.',
    quiz: [['What does a 5xx status mean?', ['You typed the address wrongly', 'The server had a problem', 'The page has moved'], 1, '5xx errors are on the server side.'],
      ['What does HTTPS NOT promise?', ['That others cannot read the data', 'That the business is honest', 'That the data was not changed'], 1, 'It protects the connection. A dishonest site can also have a certificate.'],
      ['Which method normally reads a page?', ['GET', 'POST', 'DELETE'], 0, 'GET asks for something without changing it.']]
  });

  add('net-routing-nat', 'Routing, NAT and firewalls', 16, 'routing table nat firewall gateway traceroute bgp longest prefix', {
    summary: 'How routers choose a path, how one address serves a whole home, and how firewalls decide.',
    intro: `<p>A <b>router</b> looks at the destination address and checks its <b>routing table</b>. If several routes match, the <b>most specific</b> one wins (the longest prefix). If nothing else matches, it uses the <b>default route</b>, 0.0.0.0/0.</p>
<p>Between internet providers, routers share routes with a protocol called <b>BGP</b>.</p>
<p><b>NAT</b> lets a whole home share one public address. The router replaces the private address with its own and remembers who asked, so replies go back to the right device.</p>
<p>A <b>firewall</b> checks each connection against a list of rules. The first match wins, and the safe habit is to end with "deny everything else".</p>`,
    ex: ['An office receptionist', '<p>Outsiders see only the main number. The receptionist (NAT) notes which desk made each call and connects the reply. The guard at the door (firewall) has a list of who may enter, and turns away everyone who is not on it.</p>'],
    points: ['Longest prefix wins: /24 beats /8 because it is more specific.', 'NAT changes addresses. It is not a firewall, even though it hides devices.', 'Firewall rules are read from the top. The order matters.', 'Open only the ports you need. Never open a database port to the whole internet.'],
    label: 'A routing table and a firewall', src: String.raw`
from ipaddress import ip_address, ip_network

routes = [
    ("0.0.0.0/0", "Internet provider"),
    ("10.0.0.0/8", "Company network"),
    ("10.5.1.0/24", "Kochi office"),
]

def next_hop(destination):
    ip = ip_address(destination)
    matches = [(ip_network(net), via) for net, via in routes if ip in ip_network(net)]
    return max(matches, key=lambda m: m[0].prefixlen)[1]     # most specific

for d in ["10.5.1.20", "10.9.9.9", "8.8.8.8"]:
    print(d, "->", next_hop(d))

rules = [
    ("allow", "0.0.0.0/0", 443),        # anyone may use the website
    ("allow", "10.0.0.0/8", 22),        # only staff may use SSH
    ("deny", "0.0.0.0/0", None),        # nothing else
]

def firewall(source, port):
    for action, net, rule_port in rules:
        if ip_address(source) in ip_network(net) and rule_port in (port, None):
            return action

for source, port in [("203.0.113.7", 443), ("203.0.113.7", 22), ("10.5.1.20", 22)]:
    print(source, "port", port, "->", firewall(source, port))`, out: "10.5.1.20 -> Kochi office\n10.9.9.9 -> Company network\n8.8.8.8 -> Internet provider\n203.0.113.7 port 443 -> allow\n203.0.113.7 port 22 -> deny\n10.5.1.20 port 22 -> allow",
    task: 'Move the "deny" rule to the top and run it again. What happens, and why?',
    quiz: [['Two routes match: 10.0.0.0/8 and 10.5.1.0/24. Which is used?', ['The first one written', 'The /24, because it is more specific', 'Both'], 1, 'Routers choose the longest matching prefix.'],
      ['What does NAT do at home?', ['Speeds up Wi-Fi', 'Lets many devices share one public address', 'Blocks viruses'], 1, 'The router swaps addresses and remembers who asked.'],
      ['What should the last firewall rule usually be?', ['Allow everything', 'Deny everything else', 'Nothing'], 1, 'Allow what you need, then block the rest.']]
  });

  add('net-load-balancing', 'Big websites: load balancers, CDNs and VPNs', 15, 'load balancer cdn vpn proxy reverse proxy high availability failover', {
    summary: 'How a site serves millions of people, stays up when a server fails, and stays fast on the other side of the world.',
    intro: `<ul><li><b>Load balancer</b>: spreads visitors over several servers. It runs <b>health checks</b> and stops using a server that fails.</li>
<li><b>Reverse proxy</b>: stands in front of your servers and handles HTTPS, caching and routing. Nginx is a popular one.</li>
<li><b>CDN</b> (content delivery network): keeps copies of your files in many cities, so people download from a place near them.</li>
<li><b>VPN</b>: an encrypted tunnel through the internet, often used to reach a company network from home.</li></ul>
<p>The goal is <b>no single point of failure</b>: any one machine can break and the service keeps working.</p>`,
    ex: ['A busy supermarket', '<p>A worker at the front sends you to a free till (load balancer). If a till breaks, nobody is sent there. The company also opens small shops in many towns, so you do not have to travel to the main store (CDN).</p>'],
    points: ['Round robin gives each server a turn. Least connections picks the least busy one.', 'Health checks remove broken servers automatically.', 'A CDN is best for things that are the same for everyone: images, CSS, videos.', 'Two of everything important, in different places, is called high availability.'],
    label: 'A load balancer with health checks', src: String.raw`
servers = {"server-1": True, "server-2": True, "server-3": True}   # True = healthy
turn = 0

def pick():
    global turn
    healthy = [name for name, ok in servers.items() if ok]
    if not healthy:
        return "503 Service Unavailable"
    chosen = healthy[turn % len(healthy)]
    turn += 1
    return chosen

print("All healthy: ", [pick() for _ in range(6)])

servers["server-2"] = False                   # the health check failed
print("server-2 down:", [pick() for _ in range(6)])

for name in servers:
    servers[name] = False
print("All down:    ", pick())`, out: "All healthy:  ['server-1', 'server-2', 'server-3', 'server-1', 'server-2', 'server-3']\nserver-2 down: ['server-1', 'server-3', 'server-1', 'server-3', 'server-1', 'server-3']\nAll down:     503 Service Unavailable",
    task: 'server-3 is twice as powerful. Change pick() so it gets twice as many visitors.',
    quiz: [['A server stops answering health checks. What does the load balancer do?', ['Sends it more visitors', 'Stops sending visitors to it', 'Turns off the website'], 1, 'Visitors go only to healthy servers.'],
      ['Why does a CDN make a site faster?', ['It makes the code shorter', 'Files come from a place near the visitor', 'It removes images'], 1, 'A shorter distance means lower latency.'],
      ['What is a single point of failure?', ['One part that stops everything if it breaks', 'The slowest server', 'A wrong password'], 0, 'Good designs have a second one ready.']]
  });

  add('net-troubleshooting', 'Finding network problems like a professional', 16, 'ping traceroute nslookup curl troubleshoot debug wireshark latency', {
    summary: 'A calm, step-by-step method to answer "the internet is not working".',
    intro: `<p>Professionals do not guess. They test one layer at a time, from the bottom up, until something fails:</p>
<ol><li><b>Link</b>: is the cable in, or the Wi-Fi connected?</li>
<li><b>Address</b>: do I have an IP address? (<code>ip addr</code>, or <code>ipconfig</code> on Windows)</li>
<li><b>Gateway</b>: can I reach the router? (<code>ping</code> it)</li>
<li><b>Internet</b>: can I reach a public address? (<code>ping 8.8.8.8</code>)</li>
<li><b>DNS</b>: does the name turn into an address? (<code>nslookup</code>)</li>
<li><b>Service</b>: does the website itself answer? (<code>curl -I</code>)</li></ol>
<p>The first step that fails tells you where the problem is. For deep problems, <b>Wireshark</b> shows every packet. Only capture traffic on networks where you have permission.</p>`,
    ex: ['A lamp that will not light', '<p>Is there power in the house? Is the plug in? Is the bulb good? You check from the source to the bulb, one thing at a time. You do not buy a new lamp first.</p>'],
    points: ['Change one thing at a time, and write down what you tried.', 'Ping by IP works but the name fails: it is DNS.', 'Some servers block ping, so "no reply" does not always mean "down".', 'traceroute (tracert on Windows) shows each router on the way and where it gets slow.'],
    label: 'Turn the method into code', src: String.raw`
steps = [
    ("link", "Check the cable or Wi-Fi"),
    ("address", "No IP address: check DHCP"),
    ("gateway", "Cannot reach the router: restart it or check the subnet"),
    ("internet", "The router works but the internet does not: call the provider"),
    ("dns", "Names do not work: check the DNS server settings"),
    ("service", "The network is fine: the website itself has a problem"),
]

def diagnose(results):
    for name, advice in steps:
        if not results[name]:
            return f"Failed at '{name}'. {advice}."
    return "Everything works."

ok = {name: True for name, _ in steps}
print(diagnose(ok))
print(diagnose({**ok, "dns": False, "service": False}))
print(diagnose({**ok, "service": False}))

pings = [21, 23, 20, None, 22, 180, 21, None, 24, 22]     # None = lost
good = [p for p in pings if p is not None]
print(f"Loss: {100 * (len(pings) - len(good)) // len(pings)}%",
      f"| Average: {sum(good) / len(good):.0f} ms | Worst: {max(good)} ms")`, out: "Everything works.\nFailed at 'dns'. Names do not work: check the DNS server settings.\nFailed at 'service'. The network is fine: the website itself has a problem.\nLoss: 20% | Average: 42 ms | Worst: 180 ms",
    term: ['The same checks in a terminal', `
ping -c 2 8.8.8.8
curl -I https://example.com`, `
64 bytes from 8.8.8.8: icmp_seq=1 ttl=117 time=21.4 ms
64 bytes from 8.8.8.8: icmp_seq=2 ttl=117 time=20.9 ms
2 packets transmitted, 2 received, 0% packet loss

HTTP/2 200
content-type: text/html`],
    task: 'On your own computer, open a terminal and run the ping and nslookup checks. Write down what each one shows. (On Windows, use ping without -c 2.)',
    quiz: [['ping 8.8.8.8 works, but example.com does not open and nslookup fails. What is broken?', ['The cable', 'DNS', 'The keyboard'], 1, 'The internet is reachable, but names are not being translated.'],
      ['What is the best way to find a fault?', ['Change many things at once', 'Test one layer at a time', 'Buy a new router'], 1, 'The first failing step shows where the problem is.'],
      ['A server does not reply to ping. What do you know?', ['It is definitely off', 'It may be down, or it may just block ping', 'Your computer is broken'], 1, 'Many servers ignore ping, so test the real service too.']]
  });

  add('net-project-office', 'Master project: design an office network', 25, 'project network design vlan subnet plan firewall capstone office', {
    summary: 'Plan a real network for a small company: addresses, rules, safety and growth.',
    intro: `<p>A company with 120 people opens an office. They need Wi-Fi for staff and guests, a few servers, cameras, and safe access from home. Your job is the design.</p>
<ol><li><b>Collect needs</b>: how many devices per group today, and in three years?</li>
<li><b>Divide</b>: one subnet per group. On real switches this is done with <b>VLANs</b>, which split one switch into separate networks.</li>
<li><b>Protect</b>: which group may talk to which? Deny the rest.</li>
<li><b>Keep it alive</b>: a second internet line and a spare for each important device.</li>
<li><b>Write it down</b>: a diagram and an address table. Future you will be grateful.</li></ol>
<p>The program below does step 2 and checks step 3. Being able to explain <i>why</i> you chose each part is the master level.</p>`,
    ex: ['Planning a house before building', '<p>You decide the rooms, the doors and which doors have locks before the first brick. Moving a wall later is expensive. Networks are the same.</p>'],
    points: ['Give the largest groups their addresses first, so nothing overlaps or gets wasted.', 'Leave room to grow: plan for at least double.', 'Guests should reach the internet and nothing else.', 'Free next steps: build it in Cisco Packet Tracer or GNS3, then study for Network+ or CCNA topics.'],
    label: 'An address plan with rules', src: String.raw`
from ipaddress import ip_network

needs = {"Staff": 240, "Guests": 100, "Cameras": 40, "Servers": 12}
block = ip_network("10.20.0.0/22")

def plan(block, needs):
    result, address = {}, int(block.network_address)
    for name, devices in sorted(needs.items(), key=lambda x: -x[1]):   # largest first
        prefix = 32
        while 2 ** (32 - prefix) - 2 < devices:
            prefix -= 1
        net = ip_network((address, prefix))
        if not net.subnet_of(block):
            raise ValueError("The block is too small")
        result[name] = net
        address += net.num_addresses
    return result

networks = plan(block, needs)
for name, net in networks.items():
    print(f"{name:8} {str(net):16} fits {net.num_addresses - 2}, needs {needs[name]}")

allowed = {("Staff", "Servers"), ("Staff", "Internet"), ("Guests", "Internet"),
           ("Servers", "Internet"), ("Cameras", "Servers")}

for pair in [("Staff", "Servers"), ("Guests", "Servers"), ("Cameras", "Internet")]:
    print(pair[0], "->", pair[1], ":", "allow" if pair in allowed else "deny")

nets = list(networks.values())
overlap = any(a.overlaps(b) for i, a in enumerate(nets) for b in nets[i + 1:])
print("Any overlap?", overlap)`, out: "Staff    10.20.0.0/24     fits 254, needs 240\nGuests   10.20.1.0/25     fits 126, needs 100\nCameras  10.20.1.128/26   fits 62, needs 40\nServers  10.20.1.192/28   fits 14, needs 12\nStaff -> Servers : allow\nGuests -> Servers : deny\nCameras -> Internet : deny\nAny overlap? False",
    task: 'Challenges: (1) add a "Phones" group with 60 devices, (2) decide what Phones may reach and add the rules, (3) grow Staff to 500 and choose a bigger block.',
    quiz: [['Why put guests in their own subnet?', ['It looks tidy', 'So they cannot reach company servers', 'Guests need faster Wi-Fi'], 1, 'Separate networks let the firewall keep guests away from private systems.'],
      ['Why should you place the largest subnet first?', ['It avoids overlaps and wasted gaps', 'It is alphabetical', 'Routers require it'], 0, 'Large blocks must start on large boundaries, so placing them first keeps the plan neat.'],
      ['What does a VLAN do?', ['Splits one switch into separate networks', 'Makes the internet free', 'Replaces passwords'], 0, 'Devices on different VLANs cannot talk without a router and its rules.']]
  });
})();
