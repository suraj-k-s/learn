// Blockchain: 11 lessons, beginner to master. Teaches the technology and its risks. No investment advice.
// The Solidity files are examples and are not run by our checks.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), code = [{ lang: 'python', label: o.label, src: src, out: o.out }];
    if (o.file) code.push({ lang: o.file[0], label: o.file[1], src: D(o.file[2]) });
    TP.lessons.push({
      id: id, topic: 'chain', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: code,
      tryit: { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('chain-basics', 'What a blockchain is, and when you do not need one', 14, 'blockchain ledger block hash decentralized distributed trust immutable', {
    summary: 'A shared list that nobody can secretly change. Build one in 25 lines, and learn when a normal database is better.',
    intro: `<p>A <b>blockchain</b> is a list of records that many computers keep together, without one of them being the boss. New records are added in <b>blocks</b>.</p>
<p>Each block contains the <b>hash</b> (a digital fingerprint, see <a href="#lesson-sec-cryptography">Cryptography</a>) of the block before it. If you change an old record, its fingerprint changes, and the chain no longer fits together. Everybody can see that.</p>
<p>This is useful if <b>several parties who do not fully trust each other</b> need one shared list, and nobody should run it alone. In most other cases, a normal <a href="#lesson-db-tables-keys">database</a> is faster, cheaper and simpler.</p>
<p>This path explains the technology. It is <b>not investment advice</b>. Prices of cryptocurrencies swing wildly, and scams are common.</p>`,
    ex: ['A class diary with many copies', '<p>Every pupil has a copy of the diary. Each page starts with a short summary of the page before. If one pupil secretly changes page 3 at home, page 4 no longer fits, and thirty other copies say something different.</p>'],
    points: ['A hash chain shows changes. Only the many independent copies make them hard.', 'A blockchain cannot check whether something entered from outside is true. Wrong data stays wrong, only for ever.', 'Never store personal data on a public chain. It can hardly be deleted.', 'If one trusted organisation runs everything, a database is usually the better choice.'],
    label: 'A tiny blockchain, and someone who cheats', out: "0 Anu gives Ben 5 | before 00000000 | hash 17ef4e9b\n1 Ben gives Chitra 2 | before 17ef4e9b | hash a4d9f271\n2 Chitra gives Dev 1 | before a4d9f271 | hash f2a312e3\nProblem: None\n\nChanged:            block 1 was changed\nNew hash as well:   block 2 does not fit to block 1\nEverything redone:  None - so one copy alone proves nothing. The other copies do\n\nShop orders:          use a database\nMoney without a bank: a blockchain may help", src: String.raw`
import hashlib, json

def fingerprint(block):
    text = json.dumps([block["number"], block["data"], block["before"]])
    return hashlib.sha256(text.encode()).hexdigest()

def add(chain, data):
    block = {"number": len(chain), "data": data, "before": chain[-1]["hash"] if chain else "0" * 64}
    block["hash"] = fingerprint(block)
    chain.append(block)

def problem(chain):
    for i, block in enumerate(chain):
        if block["hash"] != fingerprint(block):
            return f"block {i} was changed"
        if i and block["before"] != chain[i - 1]["hash"]:
            return f"block {i} does not fit to block {i - 1}"
    return None

chain = []
for data in ["Anu gives Ben 5", "Ben gives Chitra 2", "Chitra gives Dev 1"]:
    add(chain, data)
for block in chain:
    print(block["number"], block["data"], "| before", block["before"][:8], "| hash", block["hash"][:8])
print("Problem:", problem(chain))

chain[1]["data"] = "Ben gives Chitra 200"
print("\nChanged:           ", problem(chain))
chain[1]["hash"] = fingerprint(chain[1])
print("New hash as well:  ", problem(chain))
chain[2]["before"] = chain[1]["hash"]
chain[2]["hash"] = fingerprint(chain[2])
print("Everything redone: ", problem(chain), "- so one copy alone proves nothing. The other copies do")

def need_blockchain(many_writers, trust_each_other, trusted_middle, public_ok):
    if not many_writers or trust_each_other or trusted_middle:
        return "use a database"
    return "a blockchain may help" if public_ok else "look at a private shared ledger, or a neutral operator"
print("\nShop orders:         ", need_blockchain(False, True, True, False))
print("Money without a bank:", need_blockchain(True, False, False, True))`,
    task: 'Give three friends a copy of the chain (use copy.deepcopy). One of them cheats and redoes everything. Write a function that finds the copy that differs from the majority.',
    quiz: [['How does the chain show that an old block was changed?', ['Its hash no longer fits', 'It turns red', 'The owner gets a call'], 0, 'The next block contains the old fingerprint.'],
      ['A shop wants to store its own orders. What fits?', ['A blockchain', 'A database', 'Both together'], 1, 'There is only one party, and it trusts itself.'],
      ['Someone enters a false fact. What does the blockchain do?', ['It corrects it', 'It keeps it like any other record', 'It deletes the person'], 1, 'It protects records from changes, not from lies.']]
  });

  add('chain-keys-wallets', 'Keys, signatures and wallets', 15, 'private key public key signature wallet seed phrase address lamport self custody', {
    summary: 'On a blockchain there is no "forgot password". Understand signatures by building a real one.',
    intro: `<p>There are no accounts with a password here. You have two keys:</p>
<ul><li>The <b>private key</b> is a huge secret number. Whoever knows it owns everything that belongs to it.</li><li>The <b>public key</b> is calculated from it. From that comes your <b>address</b>, which you may show to anyone.</li></ul>
<p>With the private key you make a <b>signature</b> for exactly one message. Anyone can check it with the public key, without learning the secret.</p>
<p>A <b>wallet</b> does not contain coins. It keeps your <b>keys</b>. The coins are records on the chain. The <b>seed phrase</b> (usually 12 or 24 words) can restore all keys.</p>
<p>Our example uses a <b>Lamport signature</b>. It is real and easy to understand, but each key may be used only once. Bitcoin and Ethereum use elliptic curves instead.</p>`,
    ex: ['A letterbox made of glass', '<p>Everyone can see it and put something in: that is your address. Only you have the key to open it. If you lose the key, no locksmith in the world can help. And if you lend it to someone "from support", the box is empty a minute later.</p>'],
    points: ['Nobody honest ever asks for your seed phrase. No support, no website, no form.', 'Do not photograph it or save it in the cloud. Write it on paper and keep it in two safe places.', 'If you lose the key, everything is gone for ever.', 'Read what you sign. Some signatures allow others to take your tokens.', 'For learning, use a test network with worthless coins, and a new wallet.'],
    label: 'A signature made only from hashes', out: "Address: ec97f0bc92619f16\nReal message:    True\nChanged message: False\nOther person:    False\nTrying all keys: about 10^51 years\n\n'Support here, please enter your seed phrase': ['NEVER share it', 'check the real website yourself']", src: String.raw`
import hashlib, random

def h(data):
    return hashlib.sha256(data).digest()

def make_keys(seed):
    """256 pairs of secret numbers. The public key contains only their hashes."""
    rng = random.Random(seed)                         # only for this lesson! Real keys need the secrets module
    private = [(rng.randbytes(32), rng.randbytes(32)) for _ in range(256)]
    public = [(h(a), h(b)) for a, b in private]
    return private, public

def bits(message):
    number = int.from_bytes(h(message.encode()), "big")
    return [(number >> i) & 1 for i in range(256)]

def sign(message, private):
    return [pair[bit] for pair, bit in zip(private, bits(message))]      # reveal one secret from each pair

def verify(message, signature, public):
    return all(h(part) == pair[bit] for part, pair, bit in zip(signature, public, bits(message)))

private, public = make_keys("anu")
address = h(b"".join(a + b for a, b in public)).hex()[:16]
print("Address:", address)

message = "Anu sends 5 to Ben"
signature = sign(message, private)
print("Real message:   ", verify(message, signature, public))
print("Changed message:", verify("Anu sends 500 to Ben", signature, public))
_, other_public = make_keys("ben")
print("Other person:   ", verify(message, signature, other_public))

# How hard is it to guess a private key of 256 bits?
guesses_per_second = 10 ** 18
years = 2 ** 256 / guesses_per_second / (3600 * 24 * 365)
print(f"Trying all keys: about 10^{len(str(int(years))) - 1} years")

warnings = {"seed phrase": "NEVER share it", "guaranteed profit": "scam", "send first": "scam", "support": "check the real website yourself"}
def check(text):
    return [advice for words, advice in warnings.items() if words in text.lower()] or ["nothing obvious, stay careful"]
print("\n'Support here, please enter your seed phrase':", check("Support here, please enter your seed phrase"))`,
    task: 'Sign a second message with the same private key. How many of the secret pairs are now completely public? Explain why this kind of key may be used only once.',
    quiz: [['What does a wallet store?', ['Coins', 'Keys', 'Photos of coins'], 1, 'The coins are records on the chain.'],
      ['"Support" asks for your seed phrase. What do you do?', ['Send it quickly', 'Never give it, it is a scam', 'Send half of it'], 1, 'Whoever has it can take everything at once.'],
      ['What can you do with someone\'s public key?', ['Check their signatures', 'Spend their coins', 'Calculate their private key'], 0, 'Checking is possible for all, and signing only for the owner.']]
  });

  add('chain-transactions', 'Transactions, fees and double spending', 15, 'transaction utxo account nonce gas fee mempool double spend balance', {
    summary: 'Digital things can be copied. So how do you stop someone from spending the same coin twice?',
    intro: `<p>You can copy a photo as often as you like. With money, that would be a disaster. This is the <b>double-spending problem</b>. A bank solves it with one central list. A blockchain solves it with one order of all transactions that everybody agrees on.</p>
<p>Two ways of keeping the books:</p>
<ul><li><b>Accounts</b> (Ethereum): address → balance. Each transaction has a running number, the <b>nonce</b>, so that nobody can play it a second time.</li>
<li><b>UTXO</b> (Bitcoin): there are no balances, only unspent "notes". You spend whole notes and get change.</li></ul>
<p>New transactions wait in the <b>mempool</b>. Space in a block is limited, so whoever offers a higher <b>fee</b> usually goes first. In Ethereum, work is measured in <b>gas</b>: the more calculation, the more gas.</p>`,
    ex: ['Paying with a banknote', '<p>Something costs 7, and you have a 10. You hand over the whole note and get 3 back. You cannot tear off a piece. Bitcoin works like that. An account works like a card: the balance simply gets smaller.</p>'],
    points: ['A confirmed transaction cannot be called back. Check the address twice.', 'Send a small test amount first.', 'Fees depend on how full the network is, and usually not on the amount.', 'A failed transaction can still cost a fee, because the work was done.', 'Wait for several blocks before you treat a large payment as final.'],
    label: 'Two ways to keep the books', out: "Accounts\n  Anu -> Ben 6:           ok\n  the same again:         refused: wrong number (already played?)\n  Anu -> Chitra 6:        refused: not enough money\n   {'Anu': 3, 'Ben': 6, 'Chitra': 0} + 1 fee\nNotes\n  Anu -> Ben 6, change 3: ok, fee 1\n  the same note again:    refused: this note is already spent\n   {'t1.0': ('Ben', 6), 't1.1': ('Anu', 3)}\n\nIn the next block: ['game item', 'ticket', 'gift'] - still waiting: ['rent', 'coffee']", src: String.raw`
class Accounts:
    def __init__(self, balances):
        self.balance, self.nonce = dict(balances), {name: 0 for name in balances}
    def apply(self, tx):
        sender, receiver, amount, fee, nonce = tx
        if nonce != self.nonce[sender]:
            return "refused: wrong number (already played?)"
        if self.balance[sender] < amount + fee:
            return "refused: not enough money"
        self.balance[sender] -= amount + fee
        self.balance[receiver] = self.balance.get(receiver, 0) + amount
        self.nonce[sender] += 1
        return "ok"

books = Accounts({"Anu": 10, "Ben": 0, "Chitra": 0})
pay = ("Anu", "Ben", 6, 1, 0)
print("Accounts")
print("  Anu -> Ben 6:          ", books.apply(pay))
print("  the same again:        ", books.apply(pay))
print("  Anu -> Chitra 6:       ", books.apply(("Anu", "Chitra", 6, 1, 1)))
print("  ", books.balance, "+ 1 fee")

class Notes:
    def __init__(self, notes):
        self.unspent = dict(notes)                              # name of the note -> (owner, value)
    def spend(self, name, inputs, outputs):
        if any(i not in self.unspent for i in inputs):
            return "refused: this note is already spent"
        fee = sum(self.unspent[i][1] for i in inputs) - sum(value for _, value in outputs)
        if fee < 0:
            return "refused: more out than in"
        for i in inputs:
            del self.unspent[i]
        self.unspent.update({f"{name}.{k}": out for k, out in enumerate(outputs)})
        return f"ok, fee {fee}"

print("Notes")
notes = Notes({"start.0": ("Anu", 10)})
print("  Anu -> Ben 6, change 3:", notes.spend("t1", ["start.0"], [("Ben", 6), ("Anu", 3)]))
print("  the same note again:   ", notes.spend("t2", ["start.0"], [("Chitra", 6)]))
print("  ", notes.unspent)

# A block has room for 3 transactions. The miner takes the best fees
waiting = [("rent", 2), ("coffee", 1), ("game item", 9), ("ticket", 5), ("gift", 3)]
block = sorted(waiting, key=lambda t: -t[1])[:3]
print("\nIn the next block:", [name for name, _ in block], "- still waiting:", [n for n, f in waiting if (n, f) not in block])`,
    task: 'Ben has notes of 6 and 2 and wants to pay 7. Write the spend() call with two inputs and with change. What happens if you forget the change?',
    quiz: [['What is double spending?', ['Paying twice for the same thing by mistake', 'Using the same digital coin for two payments', 'A discount'], 1, 'One agreed order of transactions prevents it.'],
      ['What is the nonce of an account good for?', ['A signed transaction cannot be played again', 'It sets the price', 'It hides the sender'], 0, 'Each number counts exactly once.'],
      ['You sent coins to a wrong address. Who can bring them back?', ['Support', 'Only the owner of that address', 'The browser'], 1, 'If nobody has the key to it, they are lost.']]
  });

  add('chain-consensus', 'Consensus: mining and staking', 16, 'consensus proof of work mining difficulty proof of stake validator fork 51 attack finality', {
    summary: 'Thousands of strangers agree on one truth. See why cheating costs more than it brings.',
    intro: `<p>Who may write the next block? If everyone could simply do it, a cheater could start a million fake computers (a <b>Sybil attack</b>). So writing must <b>cost</b> something.</p>
<ul><li><b>Proof of work</b> (Bitcoin): find a number so that the hash of the block starts with many zeros. You can only find it by trying: hard to find, easy to check. The chain with the most work counts.</li>
<li><b>Proof of stake</b> (Ethereum since 2022): validators deposit coins. The more, the more often they are chosen. Whoever provably cheats loses part of the deposit (<b>slashing</b>).</li></ul>
<p>Sometimes two blocks appear at the same time. This is a <b>fork</b>. Soon one side becomes longer and wins. That is why people wait for several blocks.</p>
<p>Whoever controls more than half of the power could rewrite recent blocks: the <b>51% attack</b>. Proof of work also uses a lot of electricity. With the change to proof of stake, Ethereum cut its energy use by more than 99%.</p>`,
    ex: ['A sudoku before you may speak', '<p>In a very loud group, only the one who first solves a hard sudoku may write the next line in the diary. Solving takes ten minutes, checking takes ten seconds. Whoever wants to change an old line must solve that sudoku and all later ones again, faster than everybody else together.</p>'],
    points: ['The difficulty adjusts itself: in Bitcoin, a block takes about ten minutes on average.', 'Small chains are easier to attack, because less power protects them.', 'Consensus decides about order and validity. It cannot make a wrong program right.', 'The original idea is nine pages long: ' + A('https://bitcoin.org/bitcoin.pdf', 'the Bitcoin paper') + '.'],
    label: 'Mining, difficulty and an attack', out: "1 zeros:     19 attempts, 04f16fd08cbe...  (on average 16)\n2 zeros:    145 attempts, 00c7a5d6f64e...  (on average 256)\n3 zeros:    429 attempts, 000c23f6588b...  (on average 4,096)\n4 zeros: 101977 attempts, 0000dec110e0...  (on average 65,536)\n\nChance to overtake, by the attacker's share of the power\nblocks behind     10%     30%     45%     55%\n            1    1.1%   20.0%   65.1%  100.0%\n            3    0.0%    3.6%   44.3%  100.0%\n            6    0.0%    0.1%   24.9%  100.0%\n\nChosen 1,000 times: {'Anu': 211, 'Ben': 197, 'Chitra': 592}\nAnu is honest | Ben signed two versions and now has 16", src: String.raw`
import hashlib, random

def mine(text, zeros):
    number = 0
    while True:
        result = hashlib.sha256(f"{text}|{number}".encode()).hexdigest()
        if result.startswith("0" * zeros):
            return number, result
        number += 1

for zeros in (1, 2, 3, 4):
    number, result = mine("Block 7: Anu gives Ben 5", zeros)
    print(f"{zeros} zeros: {number + 1:>6} attempts, {result[:12]}...  (on average {16 ** zeros:,})")

# An attacker is behind by some blocks. Can they catch up and overtake?
# (Simplified: a real attacker prepares blocks in secret, so real shops wait longer.)
def success(power, behind, runs=4000, seed=1):
    rng = random.Random(seed)
    wins = 0
    for _ in range(runs):
        gap = behind
        while 0 <= gap < 60:                              # 60 behind: give up
            gap += -1 if rng.random() < power else 1
        wins += gap < 0
    return wins / runs

print("\nChance to overtake, by the attacker's share of the power")
print("blocks behind     10%     30%     45%     55%")
for behind in (1, 3, 6):
    print(f"{behind:>13}" + "".join(f"{success(p, behind):>8.1%}" for p in (0.10, 0.30, 0.45, 0.55)))

# Proof of stake: chosen by deposit, punished for cheating
rng = random.Random(3)
deposit = {"Anu": 32, "Ben": 32, "Chitra": 96}
chosen = rng.choices(list(deposit), weights=deposit.values(), k=1000)
print("\nChosen 1,000 times:", {name: chosen.count(name) for name in deposit})
def slash(name, signed):
    if len(set(signed)) > 1:                               # two different blocks for the same place
        deposit[name] /= 2                                 # the real amount depends on the network
        return f"{name} signed two versions and now has {deposit[name]:.0f}"
    return f"{name} is honest"
print(slash("Anu", ["block A"]), "|", slash("Ben", ["block A", "block B"]))`,
    task: 'How long does your browser need for 5 zeros? (Expect about a million attempts.) How many blocks behind must an attacker with 30% be, so that the chance falls below 1%?',
    quiz: [['Why is mining hard, but checking easy?', ['Finding needs many attempts, checking needs a single hash', 'Checking is not done', 'It depends on the weather'], 0, 'Everyone can check the result in an instant.'],
      ['How does proof of stake punish cheaters?', ['With a letter', 'They lose part of their deposit', 'Not at all'], 1, 'Cheating becomes expensive.'],
      ['Why wait for several blocks?', ['Each further block makes a change much harder', 'It is a tradition', 'The fee gets smaller'], 0, 'An attacker would have to redo and overtake all of them.']]
  });

  add('chain-merkle', 'Merkle trees: proof without the whole list', 15, 'merkle tree root proof light client airdrop certificate transparency git', {
    summary: 'Prove that one entry belongs to a list of a million, with only 20 fingerprints.',
    intro: `<p>A block can contain thousands of transactions. Must your phone load all of them to check just one? No, thanks to the <b>Merkle tree</b>:</p>
<ol><li>Take the hash of each entry.</li><li>Always join two hashes and hash them again.</li><li>Repeat until one is left: the <b>root</b>.</li></ol>
<p>The root stands in the block header. If a single letter in any entry changes, the root changes.</p>
<p>To prove that your entry is included, you need only the <b>neighbours</b> on the way up. For 1,000,000 entries that is about 20 hashes, not a million.</p>
<p>This idea is useful far beyond blockchains: Git, backup systems, BitTorrent and the public logs of web certificates all use trees of hashes.</p>`,
    ex: ['A knockout tournament', '<p>To check that a player took part and won, you do not need the results of all matches. Their own path is enough: round 1 against this one, round 2 against that one, up to the final. With a million players, that is just 20 matches.</p>'],
    points: ['The effort grows with the logarithm: twice as many entries, one more step.', 'Mark leaves and inner nodes differently. Otherwise certain tricks with fake entries are possible.', 'A proof shows "is included in the list with this root". Where the root comes from must be trusted separately.', 'Contracts use this to store one hash instead of a long list of permissions.'],
    label: 'Build a tree and check a proof', out: "                    175bee                    \n                0a114b  5a4fd1                \n            5d9f5d  d81831  5a4fd1            \n    c4ca6a  180101  f46eab  fb1d80  5a4fd1    \n\nProof for 'Chitra 9': [('right', 'fb1d80'), ('left', '5d9f5d'), ('right', '5a4fd1')]\nChitra 9:  True\nChitra 90: False\n\n20,000 entries, a proof has 15 hashes: True\nOne entry changed, same root? False", src: String.raw`
import hashlib

def leaf(text):
    return hashlib.sha256(b"leaf" + text.encode()).hexdigest()
def join(left, right):
    return hashlib.sha256(b"node" + (left + right).encode()).hexdigest()

def levels(entries):
    rows = [[leaf(e) for e in entries]]
    while len(rows[-1]) > 1:
        row = rows[-1]
        rows.append([join(row[i], row[i + 1]) if i + 1 < len(row) else row[i] for i in range(0, len(row), 2)])
    return rows                                           # a single node at the end simply moves up

def proof(rows, position):
    steps = []
    for row in rows[:-1]:
        neighbour = position ^ 1                          # 0 <-> 1, 2 <-> 3, ...
        if neighbour < len(row):
            steps.append(("left" if neighbour < position else "right", row[neighbour]))
        position //= 2
    return steps

def check(entry, steps, root):
    value = leaf(entry)
    for side, neighbour in steps:
        value = join(neighbour, value) if side == "left" else join(value, neighbour)
    return value == root

entries = ["Anu 5", "Ben 2", "Chitra 9", "Dev 1", "Ela 4"]
rows = levels(entries)
root = rows[-1][0]
for row in reversed(rows):
    print("  ".join(x[:6] for x in row).center(46))

steps = proof(rows, 2)
print("\nProof for 'Chitra 9':", [(side, x[:6]) for side, x in steps])
print("Chitra 9: ", check("Chitra 9", steps, root))
print("Chitra 90:", check("Chitra 90", steps, root))

big = [f"person {i}" for i in range(20_000)]
rows = levels(big)
steps = proof(rows, 12_345)
print(f"\n{len(big):,} entries, a proof has {len(steps)} hashes:", check("person 12345", steps, rows[-1][0]))
entries[4] = "Ela 5"
print("One entry changed, same root?", levels(entries)[-1][0] == root)`,
    task: 'Two friends have lists with 1,000 entries, and exactly one is different. Write a function that finds it by going down the tree, and count the comparisons.',
    quiz: [['How many hashes does a proof need for a million entries?', ['About 20', 'About 1,000', 'A million'], 0, 'You halve a million about 20 times until one is left.'],
      ['What happens to the root if one entry changes?', ['Nothing', 'It changes', 'It is deleted'], 1, 'Every change moves up through the whole tree.'],
      ['Where else are trees of hashes used?', ['In Git', 'In keyboards', 'In light bulbs'], 0, 'Git recognises changed files in this way.']]
  });

  add('chain-smart-contracts', 'Smart contracts', 16, 'smart contract solidity ethereum evm gas state require event escrow remix', {
    summary: 'A program that nobody can stop or bend. Write an escrow that protects buyer and seller.',
    intro: `<p>A <b>smart contract</b> is a program on a blockchain. All nodes run it and must get the same result. It has its own storage and can hold money. The best-known language is <b>Solidity</b> on Ethereum.</p>
<p>Important differences from normal programs:</p>
<ul><li><b>It cannot simply be changed</b>. A mistake stays, and may be expensive.</li><li><b>Everything is public</b>, including variables that are called "private".</li><li><b>Every step costs gas</b>. If it runs out, all changes are undone.</li><li><b>It does not know the outside world</b>. Prices or weather must be brought in by an <b>oracle</b>.</li><li><b>Errors undo everything</b>: with <code>require</code>, the whole transaction is taken back.</li></ul>
<p>"Smart contract" is a technical name. Whether it is also a legal contract depends on the law of your country.</p>`,
    ex: ['A vending machine', '<p>Coin in, button pressed, drink out. No seller, no discussion, the same rules for everyone. But if it was built wrongly and gives out two drinks for each coin, it does that for everyone until it is empty.</p>'],
    points: ['Keep contracts small. Less code, fewer mistakes.', 'Think of each function: who may call it, when, and with which values?', 'Write tests for forbidden actions, too.', 'Practise in the browser with ' + A('https://remix.ethereum.org/', 'Remix') + ', using its built-in test network. No real money is needed.', 'Learn more: ' + A('https://docs.soliditylang.org/en/latest/', 'Solidity documentation') + ' and the game ' + A('https://cryptozombies.io/', 'CryptoZombies') + '.'],
    label: 'An escrow as a model', out: "A good deal\n  day 0: Anu pay(30) -> refused: please pay exactly 40\n  day 0: Anu pay(40) -> ok\n  day 0: Ben confirm() -> refused: only the buyer may confirm\n  day 0: Anu confirm() -> ok\n  Anu 60 Ben 40\nThe seller never delivers\n  day 0: Anu pay(40) -> ok\n  day 0: Anu refund() -> refused: the seller still has time\n  day 7: Anu refund() -> ok\n  Anu 60 Ben 40", src: String.raw`
class Refused(Exception):
    pass
def require(condition, message):
    if not condition:
        raise Refused(message)

class Escrow:
    """Holds the money until the buyer confirms, or gives it back after a deadline."""
    def __init__(self, chain, seller, price, days):
        self.chain, self.seller, self.price, self.days = chain, seller, price, days
        self.buyer, self.state, self.paid_on = None, "open", None
    def pay(self, sender, value):
        require(self.state == "open", "already paid")
        require(value == self.price, f"please pay exactly {self.price}")
        self.buyer, self.state, self.paid_on = sender, "paid", self.chain.day
    def confirm(self, sender, value):
        require(self.state == "paid", "nothing to confirm")
        require(sender == self.buyer, "only the buyer may confirm")
        self.state = "done"
        self.chain.send(self, self.seller, self.price)
    def refund(self, sender, value):
        require(self.state == "paid", "nothing to refund")
        require(sender == self.buyer, "only the buyer")
        require(self.chain.day >= self.paid_on + self.days, "the seller still has time")
        self.state = "refunded"
        self.chain.send(self, self.buyer, self.price)

class Chain:
    def __init__(self, balances):
        self.balance, self.day = dict(balances), 0
    def send(self, sender, receiver, amount):
        require(self.balance.get(sender, 0) >= amount, "not enough money")
        self.balance[sender] -= amount
        self.balance[receiver] = self.balance.get(receiver, 0) + amount
    def call(self, sender, contract, function, value=0):
        before, state = dict(self.balance), dict(vars(contract))
        try:
            self.send(sender, contract, value)
            getattr(contract, function)(sender, value)
            result = "ok"
        except Refused as error:                                  # undo everything
            self.balance = before
            vars(contract).update(state)
            result = f"refused: {error}"
        print(f"  day {self.day}: {sender} {function}({value or ''}) -> {result}")

chain = Chain({"Anu": 100, "Ben": 0})
print("A good deal")
deal = Escrow(chain, seller="Ben", price=40, days=7)
chain.call("Anu", deal, "pay", 30)
chain.call("Anu", deal, "pay", 40)
chain.call("Ben", deal, "confirm")
chain.call("Anu", deal, "confirm")
print("  Anu", chain.balance["Anu"], "Ben", chain.balance["Ben"])

print("The seller never delivers")
deal = Escrow(chain, seller="Ben", price=40, days=7)
chain.call("Anu", deal, "pay", 40)
chain.call("Anu", deal, "refund")
chain.day = 7
chain.call("Anu", deal, "refund")
print("  Anu", chain.balance["Anu"], "Ben", chain.balance["Ben"])`,
    file: ['js', 'Escrow.sol: the same idea in Solidity (for practice, not audited)', `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Escrow {
    enum State { Open, Paid, Done, Refunded }
    address payable public seller;
    address payable public buyer;
    uint256 public price;
    uint256 public deadline;
    State public state;

    constructor(address payable _seller, uint256 _price) {
        seller = _seller;
        price = _price;
    }

    function pay() external payable {
        require(state == State.Open, "already paid");
        require(msg.value == price, "wrong amount");
        buyer = payable(msg.sender);
        deadline = block.timestamp + 7 days;
        state = State.Paid;
    }

    function confirm() external {
        require(state == State.Paid && msg.sender == buyer, "not allowed");
        state = State.Done;                                  // first the state, then the money
        (bool ok, ) = seller.call{value: price}("");
        require(ok, "payment failed");
    }

    function refund() external {
        require(state == State.Paid && msg.sender == buyer, "not allowed");
        require(block.timestamp >= deadline, "too early");
        state = State.Refunded;
        (bool ok, ) = buyer.call{value: price}("");
        require(ok, "payment failed");
    }
}`],
    task: 'There is a gap: Ben delivers, but Anu never confirms and takes the money back after 7 days. Add a neutral judge who may decide in a dispute. What new risk does this bring?',
    quiz: [['What happens if a require fails?', ['The program continues', 'All changes of the transaction are undone', 'The chain stops'], 1, 'Either everything happens or nothing.'],
      ['May you store a secret in a "private" variable?', ['Yes', 'No, everyone can read the storage of a chain', 'Only at night'], 1, '"private" only means that other contracts cannot call it.'],
      ['How does a contract learn the current weather?', ['It looks out of the window', 'Through an oracle that brings in the data', 'It downloads a website'], 1, 'And this oracle must be trusted.']]
  });

  add('chain-tokens', 'Tokens, NFTs and stablecoins', 15, 'token erc20 erc721 nft stablecoin approve allowance supply rug pull scam', {
    summary: 'A token is only a table in a contract. Look inside, and you will see through many promises.',
    intro: `<p>A <b>token</b> is not a coin of the network itself. It is a <b>table in a contract</b>: address → number. The standard <b>ERC-20</b> says which functions it must have, so that all wallets can handle it.</p>
<ul><li><b>Exchangeable</b> tokens (ERC-20): each unit is like any other.</li><li><b>NFTs</b> (ERC-721): each one has its own number and one owner. The picture is often not on the chain at all, only a link to it. And the token alone does not give you the copyright.</li>
<li><b>Stablecoins</b> try to keep the value of a normal currency, usually with reserves. They can fail: TerraUSD lost nearly all of its value in May 2022.</li></ul>
<p>With <code>approve</code> you allow another contract to take tokens from you, up to a limit. Many thefts abuse exactly this permission.</p>`,
    ex: ['Vouchers from a café', '<p>Anyone can print a voucher. The paper is worth something only as long as the café exists and accepts it. If the owner can secretly print a million more, your ten become nearly worthless.</p>'],
    points: ['Creating a token takes minutes and proves nothing.', 'Ask: who can create more? Who can block transfers? Who owns most of it?', 'Never give unlimited approvals, and take back old ones.', 'Typical signs of fraud: guaranteed profit, time pressure, famous faces, "you may only buy, but not sell".', 'Laws and taxes differ from country to country. Ask a professional before you start something with real money.'],
    label: 'Look inside a token, and find the traps', out: "Shop without permission:    refused: not allowed\nShop with a limit of 30:    ok\nShop wants 30 more:         refused: not allowed\n'Free gift' with no limit:  ok -> Anu has 0\n\nChecking the trap token:\n  - the owner can create new tokens at any time\n  - the owner holds 95%\n  - Ben cannot sell", src: String.raw`
class Token:
    def __init__(self, owner, supply):
        self.owner, self.balance, self.allowed = owner, {owner: supply}, {}
    def transfer(self, sender, receiver, amount):
        if self.balance.get(sender, 0) < amount:
            return "refused: not enough"
        self.balance[sender] -= amount
        self.balance[receiver] = self.balance.get(receiver, 0) + amount
        return "ok"
    def approve(self, owner, spender, amount):
        self.allowed[(owner, spender)] = amount
        return "ok"
    def transfer_from(self, spender, owner, receiver, amount):
        if self.allowed.get((owner, spender), 0) < amount:
            return "refused: not allowed"
        result = self.transfer(owner, receiver, amount)
        if result == "ok":
            self.allowed[(owner, spender)] -= amount
        return result

token = Token("maker", 1000)
token.transfer("maker", "Anu", 100)
print("Shop without permission:   ", token.transfer_from("shop", "Anu", "shop", 30))
token.approve("Anu", "shop", 30)
print("Shop with a limit of 30:   ", token.transfer_from("shop", "Anu", "shop", 30))
print("Shop wants 30 more:        ", token.transfer_from("shop", "Anu", "shop", 30))
token.approve("Anu", "free-gift.example", 10 ** 18)
print("'Free gift' with no limit: ", token.transfer_from("free-gift.example", "Anu", "thief", 70), "-> Anu has", token.balance["Anu"])

class TrapToken(Token):
    def mint(self, amount):
        self.balance[self.owner] = self.balance.get(self.owner, 0) + amount
    def transfer(self, sender, receiver, amount):
        if sender not in (self.owner, "market"):
            return "refused: selling is switched off"
        return super().transfer(sender, receiver, amount)

def inspect(token, users):
    findings = []
    if hasattr(token, "mint"):
        findings.append("the owner can create new tokens at any time")
    total = sum(token.balance.values())
    share = token.balance.get(token.owner, 0) / total
    if share > 0.5:
        findings.append(f"the owner holds {share:.0%}")
    for user in users:
        if token.balance.get(user) and token.transfer(user, user, 1) != "ok":
            findings.append(f"{user} cannot sell")
    return findings or ["nothing found, which is no guarantee"]

trap = TrapToken("maker", 1000)
trap.transfer("maker", "Ben", 50)
print("\nChecking the trap token:")
for finding in inspect(trap, ["Ben"]):
    print("  -", finding)`,
    task: 'Write an NFT class: number → owner, with transfer and a link to the picture. Then change the content behind the link. What does the owner really own?',
    quiz: [['What is a token, technically?', ['A file on your phone', 'An entry in the table of a contract', 'A piece of metal'], 1, 'The contract sets the rules, including unfair ones.'],
      ['Do you get the copyright of a picture with an NFT?', ['Always', 'Not automatically', 'Only for large pictures'], 1, 'That needs a separate agreement.'],
      ['A website asks for unlimited approval. What is the risk?', ['It may take all of these tokens, even later', 'None', 'The site gets slower'], 0, 'Set a limit, and remove permissions that you no longer need.']]
  });

  add('chain-security', 'Contract security: learn from famous attacks', 17, 'reentrancy dao hack access control oracle manipulation audit checks effects interactions', {
    summary: 'A few lines in the wrong order once cost tens of millions. Rebuild the mistake in a model, and fix it.',
    intro: `<p>A contract is like a safe in the marketplace, with the building plan on the door. Anyone may read it and try things out, day and night.</p>
<p>The most famous mistake is <b>reentrancy</b>. In 2016 it hit "The DAO", with a loss of about 60 million dollars at the time. The contract sent out money <b>first</b> and wrote it down <b>afterwards</b>. The receiver was a contract itself, and during the payment it called "withdraw" again, and again.</p>
<p>The cure is an order: <b>checks → effects → interactions</b>. Check the conditions, change your own books, and only then call others.</p>
<p>Other frequent causes: functions that <b>anyone</b> may call, prices from a <b>single</b> source that can be pushed around, and stolen keys.</p>
<p>This lesson is about protection. Attacking other people's contracts is a crime.</p>`,
    ex: ['A cash machine with a slow notebook', '<p>The machine first gives out the money and then writes it in its book. If you press the button again while the notes are still coming out, the book still says "100 available". The right order: write it down first, then pay out.</p>'],
    points: ['Checks, effects, interactions. Always in this order.', 'Use tested building blocks such as ' + A('https://docs.openzeppelin.com/contracts', 'OpenZeppelin Contracts') + '. Do not invent your own.', 'Every function that changes something needs an answer to the question "Who may do this?"', 'An audit finds many mistakes, but gives no guarantee. Plan an emergency stop and limits.', 'Tests with random inputs find what you did not think of. See <a href="#lesson-test-advanced">Advanced testing</a>.'],
    label: 'Reentrancy in a safe model, and the fix', out: "Faulty: put in 10, took out 100, left for Anu: 0\nFixed:  put in 10, took out 10, left for Anu: 90\nCash equals the books: False\nCash equals the books: True\n\nPrice from A alone: 900 | middle of three: 101", src: String.raw`
class Bank:
    """A model of a contract. safe=True uses the right order."""
    def __init__(self, safe):
        self.safe, self.books, self.cash = safe, {}, 0
    def deposit(self, user, amount):
        self.books[user] = self.books.get(user, 0) + amount
        self.cash += amount
    def withdraw(self, user):
        amount = self.books.get(user, 0)
        if amount == 0 or self.cash < amount:                # check
            return
        if self.safe:
            self.books[user] = 0                             # effect first ...
        self.cash -= amount
        user.receive(self, amount)                           # ... then the call to the outside
        if not self.safe:
            self.books[user] = 0                             # too late!

class Person:
    def __init__(self):
        self.purse = 0
    def receive(self, bank, amount):
        self.purse += amount

class Greedy(Person):
    def receive(self, bank, amount):
        self.purse += amount
        bank.withdraw(self)                                  # call again during the payment

for safe in (False, True):
    bank, anu, greedy = Bank(safe), Person(), Greedy()
    bank.deposit(anu, 90)
    bank.deposit(greedy, 10)
    bank.withdraw(greedy)
    print(f"{'Fixed: ' if safe else 'Faulty:'} put in 10, took out {greedy.purse}, left for Anu: {bank.cash}")

# A rule that must always hold finds such mistakes automatically
def healthy(bank):
    return bank.cash == sum(bank.books.values())
for safe in (False, True):
    bank, greedy = Bank(safe), Greedy()
    bank.deposit(Person(), 90); bank.deposit(greedy, 10)
    bank.withdraw(greedy)
    print("Cash equals the books:", healthy(bank))

# One price source can be pushed around. The middle of several is much harder to move
from statistics import median
prices = {"market A": 100, "market B": 101, "market C": 99}
prices["market A"] = 900                                     # someone pushes one small market
print("\nPrice from A alone:", prices["market A"], "| middle of three:", median(prices.values()))`,
    task: 'Add an emergency stop: a guardian can pause the bank, and then withdraw does nothing. Test that a stranger cannot pause it. What power does the guardian now have over the users?',
    quiz: [['Which order is safe?', ['Pay, then update the books', 'Check, update the books, then pay', 'Pay, check, update'], 1, 'When the outside world is called, your own state must already be right.'],
      ['A contract was audited. What does that mean?', ['It has no mistakes', 'Experts looked for mistakes, but some may remain', 'It belongs to the state'], 1, 'Audited contracts have been attacked successfully, too.'],
      ['Why use the middle of several price sources?', ['One manipulated source has little effect', 'It is cheaper', 'It looks more precise'], 0, 'An attacker would have to move more than half of them.']]
  });

  add('chain-defi', 'DeFi: exchanges and loans as programs', 17, 'defi amm liquidity pool constant product slippage liquidation collateral impermanent loss', {
    summary: 'An exchange without staff, run by one formula. Understand it, and you will also see its risks.',
    intro: `<p><b>DeFi</b> (decentralised finance) means financial services as smart contracts. Two basic ideas:</p>
<p><b>Automatic exchange (AMM):</b> a pot holds two tokens, x and y. The rule is <b>x × y = constant</b>. If you take out some of y, you must put in enough x. The more you take, the more expensive it gets. This is called <b>slippage</b>.</p>
<p><b>Loans with a deposit:</b> you deposit something worth 150 and may borrow 100. If your deposit falls too far, a program sells it (<b>liquidation</b>), at any time of the day, without asking you.</p>
<p>Whoever fills the pot gets fees. But if the price moves strongly, simply keeping the tokens would often have been better (<b>impermanent loss</b>).</p>
<p>High returns always have a source. If you cannot find it, <b>you may be the source</b>. This is about how it works, and not a recommendation.</p>`,
    ex: ['A seesaw with two buckets', '<p>One bucket holds apples, the other pears. Whoever takes pears must add apples until the seesaw balances again. The fewer pears are left, the more apples each one costs. Nobody sets the price. The buckets do.</p>'],
    points: ['A small pot means large slippage. Set a limit for the worst price that you accept.', 'There is usually no deposit protection as at a bank, and no complaints office.', 'Several linked contracts also mean linked risks.', 'Loans in a chain reaction: many liquidations press the price, and this triggers more of them.', 'Never use money that you cannot afford to lose, and check the laws of your country.'],
    label: 'One formula runs an exchange', out: "Pot: 100,000 dollars and 1,000 tokens, so 100 each\n  pay    100:    1.00 tokens, 100.40 each, +0.4% | new price 100.20\n  pay  1,000:    9.87 tokens, 101.30 each, +1.3% | new price 102.01\n  pay 10,000:   90.66 tokens, 110.30 each, +10.3% | new price 120.97\n  pay 50,000:  332.67 tokens, 150.30 each, +50.3% | new price 224.78\n\nFilling the pot or simply keeping (without fees), if the price changes by\n  x 0.5 : -5.7%\n  x 1   : +0.0%\n  x 2   : -5.7%\n  x 4   : -20.0%\n\nDeposit 15 tokens (1,500), price falls and recovers: [100, 96, 90, 80, 74, 88, 104]\n  borrowed 1,000: day 3: price 80, debt is 83% of the deposit -> SOLD automatically\n  borrowed   600: no liquidation", src: String.raw`
from math import sqrt

class Pool:
    def __init__(self, x, y, fee=0.003):
        self.x, self.y, self.fee = x, y, fee
    def price(self):
        return self.x / self.y
    def buy_y(self, pay_x):
        """x * y must not get smaller."""
        used = pay_x * (1 - self.fee)
        get_y = self.y - self.x * self.y / (self.x + used)
        self.x, self.y = self.x + pay_x, self.y - get_y
        return get_y

print("Pot: 100,000 dollars and 1,000 tokens, so 100 each")
for pay in (100, 1_000, 10_000, 50_000):
    pool = Pool(100_000, 1_000)
    got = pool.buy_y(pay)
    print(f"  pay {pay:>6,}: {got:7.2f} tokens, {pay / got:6.2f} each, {pay / got / 100 - 1:+.1%} | new price {pool.price():6.2f}")

print("\nFilling the pot or simply keeping (without fees), if the price changes by")
for change in (0.5, 1, 2, 4):
    pool_value = 2 * sqrt(change)                    # follows from x * y = constant
    keep_value = 1 + change
    print(f"  x {change:<4}: {pool_value / keep_value - 1:+.1%}")

def loan(deposit_tokens, borrowed, prices, limit=0.8):
    for day, price in enumerate(prices):
        ratio = borrowed / (deposit_tokens * price)
        if ratio > limit:
            return f"day {day}: price {price}, debt is {ratio:.0%} of the deposit -> SOLD automatically"
    return "no liquidation"
prices = [100, 96, 90, 80, 74, 88, 104]
print("\nDeposit 15 tokens (1,500), price falls and recovers:", prices)
print("  borrowed 1,000:", loan(15, 1000, prices))
print("  borrowed   600:", loan(15, 600, prices))`,
    task: 'Pay the 50,000 in five steps of 10,000 into the same pot. Is it cheaper? And what if others refill the pot between your steps?',
    quiz: [['What sets the price in an AMM?', ['An employee', 'The ratio of the two amounts in the pot', 'The weather'], 1, 'Every trade changes the ratio, and so the price.'],
      ['What is slippage?', ['A lost key', 'A large purchase makes the price worse while you buy', 'A type of token'], 1, 'The smaller the pot, the stronger the effect.'],
      ['Your deposit loses a lot of value overnight. What can happen?', ['A program sells it without asking you', 'The bank calls first', 'Nothing before Monday'], 0, 'Later recovery of the price does not bring it back.']]
  });

  add('chain-scaling-privacy', 'Scaling and zero-knowledge proofs', 17, 'layer 2 rollup optimistic zk rollup payment channel zero knowledge schnorr privacy trilemma', {
    summary: 'Do the work outside and prove it inside. And prove that you know a secret without telling it.',
    intro: `<p>If every node checks everything, the network is as slow as a single computer. Bitcoin manages about 7 transactions a second. More speed usually costs security or independence. This is called the <b>blockchain trilemma</b>.</p>
<p>The common solution is a <b>second layer</b>:</p>
<ul><li><b>Payment channel</b> (such as Lightning): two people settle a thousand times between themselves. Only the beginning and the end go on the chain.</li>
<li><b>Rollup</b>: calculates thousands of transactions outside, and writes a compact summary on the chain. An <b>optimistic</b> rollup is considered correct until someone proves a mistake in time. A <b>ZK rollup</b> delivers a mathematical proof at once.</li></ul>
<p>A <b>zero-knowledge proof</b> shows that something is true, <b>without revealing why</b>. For example: "I am over 18", without showing the date of birth. Our example proves knowledge of a secret number with the method of Schnorr.</p>`,
    ex: ['Where is Wally?', '<p>You have found Wally in a huge picture. To prove it, you cover everything with a large cardboard sheet that has one small hole, exactly over Wally. The other person sees him, but does not learn where in the picture he is.</p>'],
    points: ['Transactions on a public chain are visible to all for ever. An address is not a name, but it can often be linked to one.', 'Bridges between chains have been the target of some of the largest thefts.', 'A rollup is only as open as its operator. Read who may stop it or change it.', 'Zero-knowledge proofs are useful without blockchains too, for example for digital IDs.', 'Read further in the ' + A('https://ethereum.org/en/developers/docs/', 'Ethereum documentation') + '.'],
    label: 'A payment channel, a rollup and a real zero-knowledge proof', out: "Channel: 1,000 payments, 2 entries on the chain, final state 2000 and 3000\nRollup claims aea4a2da70d3 -> accepted after the waiting time\nRollup claims 3f33615de909 -> fraud proven, deposit lost\n\nKnows the secret: 1000 of 1,000 rounds passed\nCheater:          1 of 1,000 rounds passed", src: String.raw`
import hashlib, json, random

# 1. Payment channel: a thousand coffees, two entries on the chain
anu, cafe, on_chain = 5000, 0, 1                           # the opening
for number in range(1000):
    anu, cafe = anu - 3, cafe + 3                          # both sign the newest state, nothing on the chain
on_chain += 1                                              # the closing
print(f"Channel: 1,000 payments, {on_chain} entries on the chain, final state {anu} and {cafe}")

# 2. Optimistic rollup: publish the result, and let others check it
def run(balances, payments):
    balances = dict(balances)
    for sender, receiver, amount in payments:
        if balances.get(sender, 0) >= amount:
            balances[sender] -= amount
            balances[receiver] = balances.get(receiver, 0) + amount
    return balances
def root(balances):
    return hashlib.sha256(json.dumps(balances, sort_keys=True).encode()).hexdigest()[:12]

start = {"Anu": 50, "Ben": 50}
payments = [("Anu", "Ben", 20), ("Ben", "Chitra", 60)]
honest = root(run(start, payments))
lie = root({"Anu": 30, "Ben": 0, "Chitra": 70})
for claimed in (honest, lie):
    ok = claimed == root(run(start, payments))             # any observer can do this
    print("Rollup claims", claimed, "->", "accepted after the waiting time" if ok else "fraud proven, deposit lost")

# 3. Zero knowledge (Schnorr): "I know x with g^x = y", without revealing x
p, q, g = 2039, 1019, 4                                    # tiny numbers. Real ones have hundreds of digits
rng = random.Random(8)
secret = 777
y = pow(g, secret, p)

def round_of_proof(knows):
    r = rng.randrange(q)
    if knows:
        t = pow(g, r, p)                                   # 1. promise
        challenge = rng.randrange(q)                       # 2. a random question
        s = (r + challenge * secret) % q                   # 3. the answer
    else:
        guess = rng.randrange(q)                           # a cheater must guess the question in advance
        t = pow(g, r, p) * pow(y, -guess, p) % p
        challenge, s = rng.randrange(q), r
    return pow(g, s, p) == t * pow(y, challenge, p) % p

print("\nKnows the secret:", sum(round_of_proof(True) for _ in range(1000)), "of 1,000 rounds passed")
print("Cheater:         ", sum(round_of_proof(False) for _ in range(1000)), "of 1,000 rounds passed")`,
    task: 'In a real proof, the secret must stay secret. What goes wrong if someone uses the same r twice with two different questions? (Tip: subtract the two answers. Then calculate the secret.)',
    quiz: [['What does a rollup write on the main chain?', ['Nothing at all', 'A compact summary of many transactions', 'A video'], 1, 'The calculation happens outside, and the security comes from the main chain.'],
      ['What does a zero-knowledge proof reveal?', ['The secret', 'Only that the statement is true', 'Half of the secret'], 1, 'The other person can check it, but learns nothing else.'],
      ['Are payments on a public blockchain anonymous?', ['Yes, completely', 'No, they are visible and can often be linked to people', 'Only on weekends'], 1, 'They are stored for ever, and can be analysed later.']]
  });

  add('chain-project-certificates', 'Master project: certificates that nobody can fake', 30, 'project capstone certificate registry merkle signature revocation verify architecture', {
    summary: 'Choose honestly between a database and a chain, and build a system for course certificates that anyone can check.',
    intro: `<p>A school issues 2,000 certificates a year. Employers want to check whether one is real, even if the school's website no longer exists. Several schools take part, and none of them should be in control of the others.</p>
<p>Your design uses the parts of this path sparingly:</p>
<ul><li><b>Not on the chain</b>: names and grades. They are personal data.</li><li><b>On the chain</b>: only one <b>Merkle root</b> for each year, entered by a registered school. One entry for 2,000 certificates.</li><li><b>With the student</b>: the certificate, a random <b>salt</b> and the proof.</li><li><b>Revocation</b>: a public list of withdrawn certificates, only as hashes.</li></ul>
<p>Why the salt? Without it, someone could try out names and grades until the hash fits.</p>
<p>A master also says when <b>not</b> to use a technology. For a single school, a signed PDF would be enough.</p>`,
    ex: ['A notary with a very short book', '<p>The notary does not keep your documents. They only write one line: "On this day there was a sealed pile with this fingerprint." You keep your document at home. With the line and the seal, you can later prove that it was in the pile.</p>'],
    points: ['Put as little as possible on the chain: roots, not contents.', 'A hash of guessable personal data still needs protection. Use a long random salt.', 'Think of the lost key: a school needs a way to change it, for example with several people signing together.', 'Test the attacks as well as the good case.', 'For a portfolio: build it on a test network, and write down why you decided for or against a chain.'],
    label: 'Issue, check and revoke', out: "Published: ok | 2000 certificates, entries on the chain: 1\nAnu:              genuine (proof with 11 hashes)\nAnu, 'Medicine':  NOT GENUINE\nAnother school tries to withdraw Ben's: genuine\nThe right school withdraws it:          genuine, but WITHDRAWN\n\nFake School publishes: refused: not a registered school\nHill School, 1 vote:   False\nHill School, 2 votes:  True", src: String.raw`
import hashlib, json, random

def h(kind, text):
    return hashlib.sha256(f"{kind}|{text}".encode()).hexdigest()
def leaf(certificate, salt):
    return h("leaf", json.dumps(certificate, sort_keys=True) + salt)

def tree(row):
    rows = [row]
    while len(rows[-1]) > 1:
        r = rows[-1]
        rows.append([h("node", r[i] + r[i + 1]) if i + 1 < len(r) else r[i] for i in range(0, len(r), 2)])
    return rows
def proof(rows, i):
    steps = []
    for row in rows[:-1]:
        if i ^ 1 < len(row):
            steps.append((i ^ 1 < i, row[i ^ 1]))
        i //= 2
    return steps

class Registry:
    """The contract: small, public, without names."""
    def __init__(self, founders):
        self.schools, self.roots, self.revoked, self.votes = set(founders), {}, {}, {}
    def vote_in(self, sender, new_school):
        if sender in self.schools:
            self.votes.setdefault(new_school, set()).add(sender)
            if len(self.votes[new_school]) * 2 > len(self.schools):          # more than half
                self.schools.add(new_school)
    def publish(self, sender, year, root):
        if sender not in self.schools:
            return "refused: not a registered school"
        if (sender, year) in self.roots:
            return "refused: this year is already published"
        self.roots[(sender, year)] = root
        return "ok"
    def revoke(self, sender, fingerprint):
        self.revoked.setdefault(sender, set()).add(fingerprint)              # counts only for the sender's own certificates
    def check(self, paper):
        c = paper["certificate"]
        value = first = leaf(c, paper["salt"])
        for left, neighbour in paper["proof"]:
            value = h("node", neighbour + value if left else value + neighbour)
        if self.roots.get((c["school"], c["year"])) != value:
            return "NOT GENUINE"
        return "genuine, but WITHDRAWN" if first in self.revoked.get(c["school"], ()) else "genuine"

def issue(registry, school, year, results):
    rng = random.Random(year)                       # for a repeatable lesson. Real salts: secrets.token_hex(16)
    papers = [{"certificate": {"school": school, "year": year, "name": n, "course": c}, "salt": rng.randbytes(16).hex()} for n, c in results]
    rows = tree([leaf(p["certificate"], p["salt"]) for p in papers])
    for i, paper in enumerate(papers):
        paper["proof"] = proof(rows, i)
    return registry.publish(school, year, rows[-1][0]), papers

registry = Registry(["North School", "River School"])
result, papers = issue(registry, "North School", 2026, [("Anu", "Data"), ("Ben", "Testing")] + [(f"Student {i}", "Python") for i in range(1998)])
print("Published:", result, "|", len(papers), "certificates, entries on the chain:", len(registry.roots))
anu, ben = papers[0], papers[1]
print("Anu:             ", registry.check(anu), f"(proof with {len(anu['proof'])} hashes)")

fake = json.loads(json.dumps(anu)); fake["certificate"]["course"] = "Medicine"
print("Anu, 'Medicine': ", registry.check(fake))
registry.revoke("River School", leaf(ben["certificate"], ben["salt"]))
print("Another school tries to withdraw Ben's:", registry.check(ben))
registry.revoke("North School", leaf(ben["certificate"], ben["salt"]))
print("The right school withdraws it:         ", registry.check(ben))

print("\nFake School publishes:", issue(registry, "Fake School", 2026, [("Zed", "Everything")])[0])
registry.vote_in("North School", "Hill School")
print("Hill School, 1 vote:  ", "Hill School" in registry.schools)
registry.vote_in("River School", "Hill School")
print("Hill School, 2 votes: ", "Hill School" in registry.schools)`,
    task: 'Challenge 1: a school loses its key. Let the other schools replace it by a vote, without making old certificates invalid. Challenge 2: show an employer only the course and not the name (tip: one leaf for each field). Challenge 3: write the Registry in Solidity and try it in Remix. Master check: write half a page on when a signed PDF would be the better solution.',
    quiz: [['Why are names not on the chain?', ['They are too long', 'Personal data must stay protected and deletable', 'Chains know only numbers'], 1, 'What is once on a public chain practically stays there for ever.'],
      ['What is the salt for?', ['Nobody can find the content by trying out names and courses', 'It makes the file smaller', 'Taste'], 0, 'Without it, guessable data could be found from its hash.'],
      ['One single school wants to issue certificates. What do you recommend?', ['Its own blockchain', 'A signed PDF or a simple website for checking', 'An NFT for each student'], 1, 'There is only one party, so the simple solution is enough.']]
  });
})();
