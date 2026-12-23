// IoT and electronics: 11 lessons, beginner to master. The Python examples simulate the hardware.
// The Arduino (C++) and MicroPython files are examples and are not run by our checks.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  function D(s) { return s.replace(/^\n/, '').replace(/\s+$/, ''); }
  function A(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  function add(id, title, minutes, tags, o) {
    var src = D(o.src), code = [{ lang: 'python', label: o.label, src: src, out: o.out }];
    if (o.file) code.push({ lang: o.file[0], label: o.file[1], src: D(o.file[2]) });
    TP.lessons.push({
      id: id, topic: 'iot', title: title, minutes: minutes, tags: tags, summary: o.summary, intro: o.intro,
      example: { title: o.ex[0], html: o.ex[1] }, points: o.points, code: code,
      tryit: { lang: 'python', task: o.task, starter: src },
      quiz: o.quiz.map(function (q) { return { q: q[0], options: q[1], answer: q[2], why: q[3] }; })
    });
  }

  add('iot-electricity', 'Electricity in one lesson', 14, 'voltage current resistance ohm law led resistor power circuit safety', {
    summary: 'Voltage pushes, current flows, resistance slows it down. One formula protects your parts.',
    intro: `<p>An <b>IoT device</b> (internet of things) is a small computer that <b>senses</b> something, <b>decides</b>, and <b>acts</b>, and that is connected to a network. To build one, you need a little electricity:</p>
<ul><li><b>Voltage</b> (volt, V): how strongly electricity is pushed.</li><li><b>Current</b> (ampere, A): how much flows. Small parts use milliamperes (mA).</li><li><b>Resistance</b> (ohm, Ω): how much the flow is slowed down.</li></ul>
<p><b>Ohm's law</b> connects them: <b>voltage = current × resistance</b>.</p>
<p>Current flows only in a <b>closed circle</b>, from plus back to minus (ground, GND). A <b>short circuit</b> is a circle without resistance: a huge current flows, and things get hot or burn.</p>
<p><b>Safety:</b> work only with batteries or USB (5 V or less). The electricity from the wall socket can kill. Leave it to an electrician.</p>`,
    ex: ['Water in a garden hose', '<p>The pressure is the voltage. The water that comes out is the current. Your thumb on the end is the resistance. More pressure, more water. More thumb, less water.</p>'],
    points: ['An LED always needs a resistor. Without one, too much current flows and it dies.', 'An LED works in one direction only. The longer leg goes to plus.', 'Switch the power off before you change wires.', 'Never short, pierce or charge a lithium battery without the right charger. It can catch fire.', 'You need no parts to begin: ' + A('https://www.tinkercad.com/circuits', 'Tinkercad Circuits') + ' simulates them for free.'],
    label: 'The right resistor for an LED', out: "red  LED at 3.3 V: need 130 ohm, take 150, current 8.7 mA\nred  LED at 5.0 V: need 300 ohm, take 330, current 9.1 mA\nblue LED at 3.3 V: need 30 ohm, take 100, current 3.0 mA\nblue LED at 5.0 V: need 200 ohm, take 220, current 9.1 mA\n\nWithout a resistor: nearly 0 ohm, so the current is only limited by what breaks first\nDivider 10k and 10k at 5 V: 2.5 V\nDivider 10k and 20k at 5 V: 3.33 V, safe for a 3.3 V board? no, a little too high\nPower of a 5 V motor with 200 mA: 1.0 watt", src: String.raw`
SHOP = [100, 150, 220, 330, 470, 680, 1000]            # common resistor values in ohm

def led_resistor(supply, led_voltage, milliamps):
    """The resistor must use up the voltage that the LED does not need."""
    exact = (supply - led_voltage) / (milliamps / 1000)          # Ohm's law: R = V / I
    choice = next(r for r in SHOP if r >= exact)                 # the next larger one is safe
    real = (supply - led_voltage) / choice * 1000
    return exact, choice, real

for colour, led_voltage in [("red", 2.0), ("blue", 3.0)]:
    for supply in (3.3, 5.0):
        exact, choice, real = led_resistor(supply, led_voltage, 10)
        print(f"{colour:<4} LED at {supply} V: need {exact:.0f} ohm, take {choice}, current {real:.1f} mA")

print("\nWithout a resistor: nearly 0 ohm, so the current is only limited by what breaks first")

# Two resistors in a row share the voltage. Sensors use this trick
def divider(supply, top, bottom):
    return supply * bottom / (top + bottom)
print("Divider 10k and 10k at 5 V:", divider(5, 10_000, 10_000), "V")
print("Divider 10k and 20k at 5 V:", round(divider(5, 10_000, 20_000), 2), "V, safe for a 3.3 V board?",
      "no, a little too high" if divider(5, 10_000, 20_000) > 3.3 else "yes")
print("Power of a 5 V motor with 200 mA:", 5 * 0.2, "watt")`,
    task: 'Find values for the divider that bring 5 V down to just under 3.3 V. Then calculate the resistor for a white LED (3.2 V) at 5 V and 15 mA.',
    quiz: [['The voltage stays the same and the resistance doubles. What happens to the current?', ['It doubles', 'It halves', 'Nothing'], 1, 'Current = voltage / resistance.'],
      ['Why does an LED need a resistor?', ['To make it colourful', 'To limit the current', 'To connect it to Wi-Fi'], 1, 'Without it, too much current flows and the LED burns out.'],
      ['Which source is right for beginners?', ['The wall socket', 'USB or batteries', 'A car battery without a fuse'], 1, 'Low voltage and little current keep mistakes harmless.']]
  });

  add('iot-first-circuit', 'Your first microcontroller', 14, 'arduino esp32 microcontroller gpio blink setup loop digital output firmware wokwi', {
    summary: 'Make a light blink. It is the "Hello, world!" of electronics, and you can do it in a simulator.',
    intro: `<p>A <b>microcontroller</b> is a complete tiny computer on one chip. It usually runs exactly one program, over and over, from the moment it gets power. The program is called <b>firmware</b>.</p>
<ul><li><b>Arduino Uno</b>: robust, friendly, with 5 V. No Wi-Fi on the classic model.</li><li><b>ESP32</b>: cheap, fast, with Wi-Fi and Bluetooth, at 3.3 V.</li><li><b>Raspberry Pi Pico</b>: cheap, and pleasant with MicroPython. The W model has Wi-Fi.</li></ul>
<p>(A large Raspberry Pi is different: a full Linux computer.)</p>
<p>Its pins are called <b>GPIO</b>. As an <b>output</b>, a pin can switch between 0 V (LOW) and full voltage (HIGH). As an <b>input</b>, it reads them.</p>
<p>Every Arduino program has two parts: <code>setup()</code> runs once, and <code>loop()</code> runs for ever.</p>`,
    ex: ['A cook with one recipe', '<p>In the morning, the cook lays out everything once (setup). Then the same dish, again and again, until the light goes off (loop). No phone, no visitors, no other tasks: that is why it is so reliable.</p>'],
    points: ['A pin can drive an LED, but never a motor. A motor needs a transistor or a driver board.', 'Do not connect 5 V to a pin of a 3.3 V board. It can break.', 'All parts of a circuit need a common ground (GND).', 'Build it first in the free simulator ' + A('https://wokwi.com/', 'Wokwi') + '. Nothing can burn there.', 'The guides at ' + A('https://docs.arduino.cc/learn/', 'Arduino Docs') + ' explain every step.'],
    label: 'A pretended board shows what the pin does', out: "    0 ms  pin 13 LOW\n    0 ms  pin 13 HIGH, light on\n  200 ms  pin 13 LOW\n 1000 ms  pin 13 HIGH, light on\n 1200 ms  pin 13 LOW\n 2000 ms  pin 13 HIGH, light on\n 2200 ms  pin 13 LOW\n\n▀▀▀▀▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▀▀▀▀▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▀▀▀▀▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁", src: String.raw`
class Board:
    """A simulated board: it records when a pin changes."""
    def __init__(self):
        self.ms, self.pins, self.log = 0, {}, []
    def write(self, pin, high):
        if self.pins.get(pin) != high:
            self.pins[pin] = high
            self.log.append((self.ms, pin, high))
    def delay(self, ms):
        self.ms += ms

LED = 13
board = Board()

def setup():
    board.write(LED, False)

def loop():
    board.write(LED, True)          # light on
    board.delay(200)
    board.write(LED, False)         # light off
    board.delay(800)

setup()
while board.ms < 3000:
    loop()

for ms, pin, high in board.log:
    print(f"{ms:>5} ms  pin {pin} {'HIGH, light on' if high else 'LOW'}")

# Draw it like an instrument (an oscilloscope) would
def level(ms):
    return [high for t, _, high in board.log if t <= ms][-1]
print("\n" + "".join("▀" if level(ms) else "▁" for ms in range(0, 3000, 50)))`,
    file: ['cpp', 'blink.ino: the same on a real Arduino or in Wokwi', `
const int LED = 13;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(200);
  digitalWrite(LED, LOW);
  delay(800);
}`],
    task: 'Let the light send SOS: three short, three long, three short, then a pause. Write a small function blink(ms) for it. Then copy the Arduino version into Wokwi and run it.',
    quiz: [['How often does loop() run?', ['Once', 'Again and again, until the power is off', 'Every hour'], 1, 'setup() runs once, and loop() for ever.'],
      ['What is a GPIO pin?', ['A connection that the program can read or switch', 'A password', 'A battery'], 0, 'It connects the program with the real world.'],
      ['May you connect a motor directly to a pin?', ['Yes', 'No, it needs too much current', 'Only on Sundays'], 1, 'A transistor or a driver board switches the larger current.']]
  });

  add('iot-sensors', 'Sensors: measuring the world', 15, 'sensor adc analog digital pwm calibration noise filter median average resolution', {
    summary: 'Turn voltage into degrees, remove the noise, and calibrate, so that you can trust the number.',
    intro: `<p>The world is <b>analog</b>: temperature changes smoothly. A computer is <b>digital</b>: it knows only steps. An <b>ADC</b> (analog-to-digital converter) measures a voltage and gives a whole number. With 10 bits, that is 0 to 1023.</p>
<p>In the other direction, many boards cheat. <b>PWM</b> switches a pin on and off very quickly. If it is on for 30% of the time, an LED gets 30% of the full power and looks dimmer.</p>
<p>Real measurements <b>wobble</b> and sometimes <b>jump</b>. Two simple remedies:</p>
<ul><li><b>Average</b> of the last values: smooths the wobble, but one crazy value pulls it away.</li><li><b>Median</b> (the middle value): throws out single jumps.</li></ul>
<p><b>Calibration</b> compares your sensor with a good one at two points, and corrects the rest.</p>`,
    ex: ['A bathroom scale', '<p>It shows 71.2, then 70.8, then 71.0. You take the middle. If it shows 12 once, you were not standing on it properly, and you ignore that. And if it shows 2 kg with nobody on it, you subtract 2 from now on. Filter, outlier, calibration.</p>'],
    points: ['Read the data sheet: range, accuracy and voltage.', 'Many decimal places do not mean accuracy.', 'Place the sensor well. Next to the warm chip, every room is hot.', 'Throw away impossible values, and count them. Many of them mean a loose wire.', 'Measure only as often as you need.'],
    label: 'From raw values to a trustworthy temperature', out: "One step of the ADC is 0.49 degrees\nRaw:              worst error  145.9\nAverage of 9:     worst error   48.7\nMedian of 9:      worst error    0.8\n\nSensor says 1.5, 21.3, 41.0 -> corrected [0.0, 20.1, 40.0]\n 10% ▀▁▁▁▁▁▁▁▁▁▀▁▁▁▁▁▁▁▁▁▀▁▁▁▁▁▁▁▁▁▀▁▁▁▁▁▁▁▁▁\n 50% ▀▀▀▀▀▁▁▁▁▁▀▀▀▀▀▁▁▁▁▁▀▀▀▀▀▁▁▁▁▁▀▀▀▀▀▁▁▁▁▁\n 90% ▀▀▀▀▀▀▀▀▀▁▀▀▀▀▀▀▀▀▀▁▀▀▀▀▀▀▀▀▀▁▀▀▀▀▀▀▀▀▀▁", src: String.raw`
import random
from statistics import mean, median

random.seed(3)

def raw_reading(celsius):
    """A TMP36-like sensor: 0.5 V at 0 degrees, plus 0.01 V per degree. 5 V, 10-bit ADC."""
    volts = 0.5 + celsius * 0.01 + random.gauss(0, 0.006)          # wobble
    if random.random() < 0.08:
        volts = random.choice([0.0, 2.2])                          # loose wire: a wild jump
    return max(0, min(1023, round(volts / 5 * 1023)))

def to_celsius(raw):
    return (raw / 1023 * 5 - 0.5) / 0.01

print("One step of the ADC is", round(5 / 1023 / 0.01, 2), "degrees")

readings = [to_celsius(raw_reading(24)) for _ in range(300)]
def worst(values):
    return max(abs(v - 24) for v in values)
def moving(values, size, method):
    return [method(values[i - size:i]) for i in range(size, len(values) + 1)]

print(f"Raw:              worst error {worst(readings):6.1f}")
print(f"Average of 9:     worst error {worst(moving(readings, 9, mean)):6.1f}")
print(f"Median of 9:      worst error {worst(moving(readings, 9, median)):6.1f}")

# Calibrate with two known points: ice water and a good thermometer
def calibrate(seen_low, true_low, seen_high, true_high):
    slope = (true_high - true_low) / (seen_high - seen_low)
    return lambda seen: true_low + (seen - seen_low) * slope
fix = calibrate(1.5, 0.0, 41.0, 40.0)
print("\nSensor says 1.5, 21.3, 41.0 -> corrected", [round(fix(v), 1) for v in (1.5, 21.3, 41.0)])

def pwm(percent, width=40):
    return "".join("▀" if i % 10 < percent / 10 else "▁" for i in range(width))
for percent in (10, 50, 90):
    print(f"{percent:>3}% {pwm(percent)}")`,
    task: 'Throw away impossible values (below -20 or above 60) before you calculate the average. Is it now as good as the median? What size of window reacts fastest when a door opens?',
    quiz: [['What does an ADC do?', ['It turns a voltage into a number', 'It charges the battery', 'It connects to Wi-Fi'], 0, 'With 10 bits, you get 1,024 steps.'],
      ['One reading suddenly shows 170 degrees. Which filter handles it better?', ['The average', 'The median', 'None'], 1, 'The middle value ignores a single jump.'],
      ['How does PWM dim an LED?', ['With less voltage', 'By switching it on and off very quickly', 'With another colour'], 1, 'The eye sees only the average brightness.']]
  });

  add('iot-responsive-code', 'Code that never sleeps', 15, 'non blocking millis debounce interrupt state machine button timer watchdog', {
    summary: 'Read a button, blink a light and watch a sensor, all at once, on a chip with a single core.',
    intro: `<p><code>delay(1000)</code> is easy, but during that second the chip is deaf: it misses every button press.</p>
<p>The better way: ask in each round <b>"Is it time yet?"</b> With <code>millis()</code>, you compare the clock with the moment of the last action. The loop then runs thousands of times a second, and several tasks can live side by side.</p>
<p>A second surprise: a <b>button bounces</b>. The metal contacts spring for a few milliseconds, and one press looks like five. <b>Debouncing</b> means that you accept a change only after it has been stable for about 20 to 50 ms.</p>
<p>An <b>interrupt</b> lets the hardware break in at once. Keep that code extremely short: set a flag, and do the work in the loop. A <b>watchdog</b> restarts the chip if the program hangs.</p>`,
    ex: ['A waiter with many tables', '<p>A bad waiter stands at table 1 until the soup is eaten. A good one walks a round: is table 1 ready? No. Table 2 waves? Coming. Nobody waits long, although there is just one waiter.</p>'],
    points: ['Avoid delay() as soon as the device does two things.', 'Write each device as a state machine: a few states and clear rules.', 'Calculate now - last &gt;= interval. On a real chip, this also works when the clock starts again from zero.', 'Test the logic on your computer, like here, before you load it onto the chip.'],
    label: 'Blocked or awake? And a button that bounces', out: "With delay(1000): 1 of 4 presses seen\nAwake, no debouncing: 16 presses counted\nAwake and debounced: 4 presses, 5 blinks, 14 readings\nLamp: bright -> night light -> off -> bright", src: String.raw`
# A button is pressed at these times (ms). Each press bounces for a few milliseconds
PRESSES = [(150, 260), (900, 1040), (1420, 1530), (2300, 2390)]
def button(ms):
    for start, end in PRESSES:
        if start <= ms < end:
            return not (ms - start in (2, 3, 6, 7, 11))            # the contacts spring
    return False

class Button:
    """Accepts a change only after it was stable for 25 ms."""
    def __init__(self, wait=25):
        self.wait, self.stable, self.last, self.since = wait, False, False, 0
    def pressed(self, raw, ms):
        if raw != self.last:
            self.last, self.since = raw, ms
        if raw != self.stable and ms - self.since >= self.wait:
            self.stable = raw
            return raw                                             # True only at the moment of pressing
        return False

# 1. With delay: the program looks at the button only once each second
print("With delay(1000):", sum(button(ms) for ms in range(0, 3000, 1000)), "of 4 presses seen")

# 2. Awake, but without debouncing
count, before = 0, False
for ms in range(3000):
    now = button(ms)
    count += now and not before
    before = now
print("Awake, no debouncing:", count, "presses counted")

# 3. Awake, debounced, and with two more tasks at the same time
count, blinks, last_blink, readings, last_read = 0, 0, 0, 0, 0
switch = Button()
for ms in range(3000):
    if switch.pressed(button(ms), ms):
        count += 1
    if ms - last_blink >= 500:
        last_blink, blinks = ms, blinks + 1
    if ms - last_read >= 200:
        last_read, readings = ms, readings + 1
print(f"Awake and debounced: {count} presses, {blinks} blinks, {readings} readings")

# A lamp as a state machine: off -> bright -> night light -> off
NEXT = {"off": "bright", "bright": "night light", "night light": "off"}
state, steps = "off", []
for _ in range(count):
    state = NEXT[state]
    steps.append(state)
print("Lamp:", " -> ".join(steps))`,
    file: ['cpp', 'awake.ino: blinking without delay', `
const int LED = 13, BUTTON = 2;
unsigned long lastBlink = 0;
bool lightOn = false;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);      // pressed means LOW
}

void loop() {
  unsigned long now = millis();
  if (now - lastBlink >= 500) {       // is it time yet?
    lastBlink = now;
    lightOn = !lightOn;
    digitalWrite(LED, lightOn);
  }
  if (digitalRead(BUTTON) == LOW) {
    // handle the button here: the loop is never blocked
  }
}`],
    task: 'Add a long press: if the button is held for more than 100 ms after being accepted, switch the lamp off at once, whatever its state.',
    quiz: [['What is the problem with delay(1000)?', ['It uses too much memory', 'The chip notices nothing for a second', 'It is not exact'], 1, 'Button presses and alarms are missed during that time.'],
      ['One press is counted three times. Why?', ['The contacts bounce', 'The button is too large', 'The battery is empty'], 0, 'Debouncing waits until the signal is stable.'],
      ['What belongs in an interrupt?', ['As much code as possible', 'Only the shortest step, such as setting a flag', 'The Wi-Fi connection'], 1, 'Everything else waits while the interrupt runs.']]
  });

  add('iot-buses', 'How chips talk: I2C, SPI and UART', 16, 'i2c spi uart serial bus register address bits datasheet two complement checksum crc', {
    summary: 'Read a data sheet, fetch two bytes from a sensor, and turn them into degrees.',
    intro: `<p>Good sensors are small computers themselves. They send numbers over a few wires:</p>
<ul><li><b>UART</b> (serial): two wires, two partners, the same speed on both sides. Used for GPS modules and messages to your PC.</li>
<li><b>I2C</b>: two wires (SDA and SCL) for many devices. Each has an <b>address</b>, such as 0x48.</li>
<li><b>SPI</b>: usually four wires, very fast. Used for displays and SD cards.</li></ul>
<p>Inside a sensor there are <b>registers</b>, numbered boxes with values. The data sheet says what is in each box. Often a value is spread over two bytes, and you must join them with <b>bit operations</b>:</p>
<p><code>(high &lt;&lt; 8) | low</code> pushes the first byte 8 places to the left and adds the second one.</p>
<p>You learned about bits in <a href="#lesson-cs-binary">the lesson on binary</a>.</p>`,
    ex: ['A block of flats', '<p>One street (the bus), many doorbells (the addresses). You ring at 48, someone answers, and you ask: "What is in drawer 0?" You get the note from drawer 0. The others hear it too, but keep quiet, because it was not their number.</p>'],
    points: ['Two I2C devices with the same address disturb each other. Many have a pin to change it.', 'I2C lines need pull-up resistors. They are usually already on the small sensor boards.', 'If nothing answers, first run an address scan, and then check the wires and GND.', 'Negative numbers use two\'s complement. If you forget it, minus 1 becomes a huge number.', 'A checksum shows if a message was damaged on the way.'],
    label: 'A pretended I2C temperature sensor', out: "Found: ['0x48', '0x49']\n  bytes 00010111 10000000 -> 376\n0x48: 23.5 degrees\n  bytes 11111011 11000000 -> 4028 -> -68\n0x49: -4.25 degrees\nError: nobody answers at 0x50\nTEMP,23.5*3A ok\nTEMP,28.5*3A DAMAGED, ignore it", src: String.raw`
class Sensor:
    """Like a TMP102: register 0 holds 12 bits, one step is 0.0625 degrees."""
    def __init__(self, celsius):
        steps = round(celsius / 0.0625) & 0xFFF            # 12 bits, negative as two's complement
        self.registers = {0: [steps >> 4, (steps & 0xF) << 4]}
    def read(self, register, count):
        return self.registers[register][:count]

class Bus:
    def __init__(self, devices):
        self.devices = devices
    def scan(self):
        return [hex(a) for a in range(0x08, 0x78) if a in self.devices]
    def read(self, address, register, count):
        if address not in self.devices:
            raise OSError(f"nobody answers at {address:#x}")
        return self.devices[address].read(register, count)

bus = Bus({0x48: Sensor(23.5), 0x49: Sensor(-4.25)})
print("Found:", bus.scan())

def temperature(address):
    high, low = bus.read(address, 0, 2)
    raw = (high << 4) | (low >> 4)                         # join 8 + 4 bits
    print(f"  bytes {high:08b} {low:08b} -> {raw}", end="")
    if raw & 0x800:                                        # the first bit is set: a negative number
        raw -= 0x1000
        print(f" -> {raw}", end="")
    print()
    return raw * 0.0625

for address in (0x48, 0x49):
    print(f"{address:#x}:", temperature(address), "degrees")
try:
    bus.read(0x50, 0, 2)
except OSError as error:
    print("Error:", error)

# A serial message with a checksum, like the ones from a GPS module
def checksum(text):
    value = 0
    for letter in text:
        value ^= ord(letter)
    return f"{value:02X}"
message = "TEMP,23.5"
line = f"{message}*{checksum(message)}"
for received in (line, line.replace("23", "28")):
    text, _, check = received.partition("*")
    print(received, "ok" if checksum(text) == check else "DAMAGED, ignore it")`,
    file: ['python', 'main.py: the same on an ESP32 with MicroPython', `
from machine import I2C, Pin

i2c = I2C(0, scl=Pin(22), sda=Pin(21))
print("Found:", [hex(a) for a in i2c.scan()])

high, low = i2c.readfrom_mem(0x48, 0, 2)
raw = (high << 4) | (low >> 4)
if raw & 0x800:
    raw -= 0x1000
print(raw * 0.0625, "degrees")`],
    task: 'Add a register 1 that holds the battery voltage in millivolts, spread over two full bytes. Write a function that reads it. (Join them with (high << 8) | low.)',
    quiz: [['How many signal wires does I2C need for ten devices?', ['Two', 'Ten', 'Twenty'], 0, 'All share SDA and SCL. Each one has its own address.'],
      ['Which connection suits a fast display?', ['SPI', 'UART', 'A single wire'], 0, 'SPI has more wires, but is much faster.'],
      ['A sensor suddenly shows 4,092 steps instead of -4. What was forgotten?', ['The pull-up resistor', 'Two\'s complement for negative numbers', 'The Wi-Fi password'], 1, '4092 - 4096 = -4 with 12 bits.']]
  });

  add('iot-mqtt', 'Going online with MQTT', 15, 'mqtt broker publish subscribe topic qos retained last will wifi http esp32', {
    summary: 'Devices whisper to a broker, and everyone who is interested hears it. Build your own small broker.',
    intro: `<p>A web server answers when somebody asks. But a door sensor wants to speak up when something <b>happens</b>, using little power. For this, there is <b>MQTT</b>.</p>
<p>In the middle stands a <b>broker</b>. Devices <b>publish</b> messages on a <b>topic</b>, such as <code>home/kitchen/temperature</code>. Whoever has <b>subscribed</b> to it gets them. Sender and receiver do not need to know each other.</p>
<ul><li>Wildcards: <code>home/+/temperature</code> matches one level, and <code>home/#</code> everything below.</li>
<li><b>Retained</b>: the broker keeps the last value for newcomers.</li>
<li><b>QoS</b>: 0 = at most once, 1 = at least once (may be doubled), 2 = exactly once.</li>
<li><b>Last will</b>: "If I disappear, please say this for me."</li></ul>
<p>More at ${A('https://mqtt.org/', 'mqtt.org')}. A popular free broker is Mosquitto.</p>`,
    ex: ['A notice board in a stairwell', '<p>Whoever has news pins it up in the right column. Whoever is interested in "Lift" reads only that column. The writer does not ring at every door, and the note is still there for the neighbour who comes home late.</p>'],
    points: ['Plan the topics from general to special: place/room/value.', 'Always use a login and TLS. An open broker on the internet is read by strangers.', 'With QoS 1, a message can come twice. Make sure that this does no harm.', 'Never send Wi-Fi passwords or personal data in clear text.', 'Reconnect after a failure with growing pauses.'],
    label: 'A broker in 50 lines', out: "The app starts later and still knows the last values:\n  app: home/kitchen/temperature 22.5\n  log: home/kitchen/status online\n  log: home/kitchen/temperature 22.5\nIt gets warm:\n  app: home/kitchen/temperature 27.1\n  log: home/kitchen/temperature 27.1\n  log: home/kitchen/fan on\nThe sensor loses power:\n  log: home/kitchen/status offline\n\nhome/+/temperature   matches home/bath/temperature: True\nhome/+               matches home/bath/temperature: False\nhome/#               matches home/bath/temperature: True", src: String.raw`
def matches(pattern, topic):
    p, t = pattern.split("/"), topic.split("/")
    for i, part in enumerate(p):
        if part == "#":
            return True
        if i >= len(t) or part not in ("+", t[i]):
            return False
    return len(p) == len(t)

class Broker:
    def __init__(self):
        self.subscribers, self.kept, self.wills = [], {}, {}
    def subscribe(self, pattern, action):
        self.subscribers.append((pattern, action))
        for topic, text in self.kept.items():                 # newcomers get the kept values
            if matches(pattern, topic):
                action(topic, text)
    def publish(self, topic, text, retain=False):
        if retain:
            self.kept[topic] = text
        for pattern, action in self.subscribers:
            if matches(pattern, topic):
                action(topic, text)
    def connect(self, device, will):
        self.wills[device] = will
    def lost(self, device):                                    # the connection broke
        self.publish(*self.wills.pop(device), retain=True)

broker = Broker()
broker.connect("kitchen-1", will=("home/kitchen/status", "offline"))
broker.publish("home/kitchen/status", "online", retain=True)
broker.publish("home/kitchen/temperature", "22.5", retain=True)

print("The app starts later and still knows the last values:")
broker.subscribe("home/+/temperature", lambda t, x: print("  app:", t, x))
broker.subscribe("home/#", lambda t, x: print("  log:", t, x))

def fan(topic, text):
    if float(text) > 26:
        broker.publish("home/kitchen/fan", "on")
broker.subscribe("home/kitchen/temperature", fan)

print("It gets warm:")
broker.publish("home/kitchen/temperature", "27.1", retain=True)
print("The sensor loses power:")
broker.lost("kitchen-1")

print()
for pattern in ("home/+/temperature", "home/+", "home/#"):
    print(f"{pattern:<20} matches home/bath/temperature: {matches(pattern, 'home/bath/temperature')}")`,
    file: ['python', 'main.py: a sketch for a real sensor with MicroPython', `
import network, time
from umqtt.simple import MQTTClient
import secrets                       # your own file. It never goes to GitHub

wifi = network.WLAN(network.STA_IF)
wifi.active(True)
wifi.connect(secrets.WIFI_NAME, secrets.WIFI_KEY)
while not wifi.isconnected():
    time.sleep(0.5)

client = MQTTClient("kitchen-1", secrets.BROKER, user=secrets.USER, password=secrets.KEY, keepalive=120, ssl=True)
client.set_last_will("home/kitchen/status", "offline", retain=True)
client.connect()
client.publish("home/kitchen/status", "online", retain=True)

while True:                          # read_temperature() is your own sensor function
    client.publish("home/kitchen/temperature", str(read_temperature()), retain=True)
    time.sleep(60)`],
    task: 'Add an alarm: if any room reports a status "offline", print a warning with the name of the room. Which wildcard do you need?',
    quiz: [['Who passes on the messages?', ['Each device to every other', 'The broker', 'The router'], 1, 'Sender and receiver only know the broker.'],
      ['You open the app and see the last temperature at once. Why?', ['The message was retained', 'The app guesses', 'The sensor sends without a break'], 0, 'The broker keeps the last value for each topic.'],
      ['Which pattern matches home/bath/light and home/bath/fan?', ['home/+', 'home/bath/+', 'home/bath'], 1, 'The + stands for exactly one level.']]
  });

  add('iot-control', 'Control: keep it warm, keep it steady', 16, 'control loop hysteresis pid feedback thermostat overshoot robot actuator', {
    summary: 'From a simple thermostat to PID, one of the most used control methods in the world.',
    intro: `<p><b>Control</b> is a circle: measure → compare with the goal → act → measure again. This is called <b>feedback</b>.</p>
<p>The simplest rule is "too cold: on, warm enough: off". Close to the goal, the relay then clicks on and off all the time. <b>Hysteresis</b> helps: on below 20.5, and off only above 21.5.</p>
<p>For smooth control there is <b>PID</b>. It adds three answers:</p>
<ul><li><b>P</b> (proportional): far from the goal, push hard. Close to it, push gently.</li><li><b>I</b> (integral): still slightly off after a while? Add a bit more.</li><li><b>D</b> (derivative): getting closer very quickly? Brake early.</li></ul>
<p>Drones, 3D printers, cruise control and ovens work this way.</p>`,
    ex: ['Parking a car', '<p>Far from the wall you drive at normal speed (P). Close to it you go slowly. If you see that you are rolling too fast, you brake early (D). And if you stop half a metre short, you roll a bit further (I).</p>'],
    points: ['Tune P first, then I, and D only if you need it.', 'Limit the output, and stop the I part from growing while the output is at its limit (wind-up).', 'Heaters need a second, independent protection, such as a thermal fuse. Software can crash.', 'What happens if the sensor breaks? The safe answer is: heater off.'],
    label: 'Four ways to heat a box', out: "method        switched   highest   error at 39 min   error at 60 min\non/off             248      40.7              +0.0              -0.5\nhysteresis          77      41.5              -0.8              +0.9\nonly P               1      36.6              -3.4              -6.0\nPID                  1      40.3              +0.0              -0.0", src: String.raw`
def box(control, minutes=60, goal=40.0):
    """A box that cools down by itself. The heater works with 0 to 100%, one step is 10 seconds."""
    temperature, outside, history, switches, last = 20.0, 20.0, [], 0, 0
    for step in range(minutes * 6):
        if step == 40 * 6:
            outside = 5.0                                   # someone opens the window
        power = max(0.0, min(100.0, control(goal, temperature)))
        switches += (power > 0) != (last > 0)
        last = power
        temperature += power * 0.012 - (temperature - outside) * 0.02
        history.append(temperature)
    return history, switches

def simple(goal, now):
    return 100 if now < goal else 0

class Hysteresis:
    on = False
    def __call__(self, goal, now):
        self.on = True if now < goal - 1 else False if now > goal + 1 else self.on
        return 100 if self.on else 0

class PID:
    def __init__(self, p, i, d):
        self.p, self.i, self.d, self.sum, self.before = p, i, d, 0.0, None
    def __call__(self, goal, now):
        error = goal - now
        change = 0 if self.before is None else self.before - now
        self.before = now
        power = self.p * error + self.i * (self.sum + error) + self.d * change
        if 0 < power < 100:
            self.sum += error                                # no wind-up at the limits
        return power

print("method        switched   highest   error at 39 min   error at 60 min")
for name, control in [("on/off", simple), ("hysteresis", Hysteresis()), ("only P", PID(8, 0, 0)), ("PID", PID(8, 0.3, 5))]:
    history, switches = box(control)
    print(f"{name:<12}{switches:>10}{max(history):>10.1f}{history[39 * 6] - 40:>+18.1f}{history[-1] - 40:>+18.1f}")`,
    task: 'Find out what happens with a much larger P (80), and with a much larger I (5). Then let the sensor fail: from minute 20 it always reports 0 degrees. How hot does the box get, and how do you prevent it?',
    quiz: [['What does hysteresis prevent?', ['Constant switching near the goal', 'Every error', 'A power cut'], 0, 'There is a gap between the switch-on and switch-off point.'],
      ['The temperature stays a little below the goal for ever. Which part helps?', ['P', 'I', 'D'], 1, 'It adds up the small error until it is gone.'],
      ['The temperature sensor fails. What should the heater do?', ['Continue', 'Switch off', 'Heat with full power'], 1, 'Every device needs a safe state for the case of a failure.']]
  });

  add('iot-power-radio', 'Years on one battery: power and radio', 15, 'battery deep sleep power lora wifi bluetooth ble zigbee matter thread range duty cycle', {
    summary: 'Sleep nearly all the time and choose the right radio, and a sensor lives for years.',
    intro: `<p>An ESP32 with Wi-Fi switched on uses roughly 100 mA or more. A battery with 2,000 mAh would be empty within a day. The solution is <b>deep sleep</b>: only a tiny clock keeps running, at about 0.01 mA. Wake up, measure, send, sleep.</p>
<p>What counts is the <b>average</b>. Sending is expensive and short, sleeping is cheap and long.</p>
<p>Which radio?</p>
<ul><li><b>Wi-Fi</b>: fast and power-hungry. Good near a socket.</li><li><b>Bluetooth Low Energy</b>: some metres, very economical. For wearables.</li><li><b>Zigbee / Thread</b>: for the home. Devices pass messages on (a mesh). <b>Matter</b> is a common language for smart homes that runs over Thread and Wi-Fi.</li><li><b>LoRaWAN</b>: kilometres on tiny power, but only a few bytes now and then.</li><li><b>Mobile network</b> (NB-IoT, LTE-M): wide coverage, needs a SIM card.</li></ul>`,
    ex: ['A hedgehog in winter', '<p>It sleeps for months, and its heart beats only a few times a minute. It lives on its fat until spring. If it got up every hour to look around, it would starve before the new year. Waking up is what costs energy.</p>'],
    points: ['Calculate the average current first. Then buy the battery.', 'Send only if something has changed, or collect ten values and send them together.', 'The board itself may waste power, for example with an LED that is always on.', 'Batteries lose capacity in the cold and with age. Plan a reserve of at least 30%.', 'In many countries, radio bands have rules about power and sending time.'],
    label: 'How long does the battery last?', out: "Always awake with Wi-Fi: 11 hours\nWi-Fi every  1 min:  6.643 mA on average, 9 days\nWi-Fi every 15 min:  0.452 mA on average, 129 days\nWi-Fi every 60 min:  0.121 mA on average, 1.3 years\nLoRa  every  1 min:  0.443 mA on average, 132 days\nLoRa  every 15 min:  0.039 mA on average, 4.1 years\nLoRa  every 60 min:  0.017 mA on average, 9.3 years\nWi-Fi every 15 min, but the board's LED stays on: 6 days\n(On paper. After some years, the battery ages by itself.)\n\ncamera in the hall      -> Wi-Fi\nfitness band            -> Bluetooth Low Energy\nwindow sensor           -> Zigbee or Thread\nsoil sensor in a field  -> LoRaWAN\ndelivery van            -> mobile network", src: String.raw`
def average_ma(phases, every_seconds, sleep_ma):
    """phases: list of (seconds, mA) while awake"""
    awake = sum(seconds for seconds, _ in phases)
    charge = sum(seconds * ma for seconds, ma in phases) + (every_seconds - awake) * sleep_ma
    return charge / every_seconds

def life(ma, battery_mah=2000, reserve=0.3):
    days = battery_mah * (1 - reserve) / ma / 24
    return f"{days * 24:.0f} hours" if days < 2 else f"{days:.0f} days" if days < 365 else f"{days / 365:.1f} years"

wifi = [(0.2, 40), (3.0, 130)]                 # measure, then connect and send
lora = [(0.2, 40), (0.4, 45)]

print("Always awake with Wi-Fi:", life(130))
for name, radio in (("Wi-Fi", wifi), ("LoRa", lora)):
    for minutes in (1, 15, 60):
        ma = average_ma(radio, minutes * 60, sleep_ma=0.01)
        print(f"{name:<5} every {minutes:>2} min: {ma:6.3f} mA on average, {life(ma)}")

ma = average_ma(wifi, 900, sleep_ma=10)
print("Wi-Fi every 15 min, but the board's LED stays on:", life(ma))
print("(On paper. After some years, the battery ages by itself.)")

def choose(range_m, bytes_per_day, plug):
    if plug and range_m <= 50:
        return "Wi-Fi"
    if range_m <= 10:
        return "Bluetooth Low Energy"
    if range_m <= 50:
        return "Zigbee or Thread"
    return "LoRaWAN" if bytes_per_day < 5_000 and range_m <= 10_000 else "mobile network"

print()
for what, needs in {"camera in the hall": (20, 10**9, True), "fitness band": (2, 10**5, False), "window sensor": (30, 500, False),
                    "soil sensor in a field": (3000, 600, False), "delivery van": (50_000, 10**6, False)}.items():
    print(f"{what:<23} -> {choose(*needs)}")`,
    task: 'Measure every 15 minutes, but send only every fourth time, with four values together. How much longer does the battery last with Wi-Fi?',
    quiz: [['What saves the most energy?', ['Deep sleep between measurements', 'A black case', 'A shorter cable'], 0, 'The time awake decides almost everything.'],
      ['A sensor is in a field, 3 km from the farm, and sends 20 bytes per hour. Which radio?', ['Wi-Fi', 'LoRaWAN', 'Bluetooth'], 1, 'Long range, little data, very little power.'],
      ['Why send ten values together?', ['Connecting costs more than the data itself', 'It is more secure', 'Servers want it'], 0, 'You pay the expensive connection only once.']]
  });

  add('iot-security', 'Secure devices and updates', 16, 'iot security default password firmware ota update signature secure boot rollback botnet', {
    summary: 'Huge numbers of cameras once took part in an attack, because of their factory passwords. Do better.',
    intro: `<p>In 2016, the <b>Mirai</b> botnet took over hundreds of thousands of cameras and routers. The trick was simple: a list of factory passwords. A device hangs on a wall for ten years, and nobody looks after it. So security must be built in.</p>
<ul><li><b>No shared password</b>: each device gets its own key.</li><li><b>Encryption</b> for every connection (TLS).</li><li><b>As few open doors as possible</b>: no unused services.</li><li><b>Updates</b> over the air (OTA), and only <b>signed</b> ones. The device checks who made the update.</li><li><b>Two slots</b>: the new version goes into the second slot. If it does not start, the device goes back to the old one.</li></ul>
<p>Several regions, such as the EU and the UK, now have laws that require basic security for connected products. A good starting point is the ${A('https://owasp.org/www-project-internet-of-things/', 'OWASP IoT project')}.</p>`,
    ex: ['Keys for a holiday flat', '<p>If every flat in the town had the same key, one lost key would open them all. And you do not let just anyone in who says "I am here to change the lock". You look at the ID first. That is the signature of the update.</p>'],
    points: ['A secret in the firmware can often be read out by someone who holds the device. So never use the same one twice.', 'Refuse older versions too. Otherwise an attacker installs an old one with a known hole.', 'Update in small groups first: 1%, 10%, then all.', 'Say openly how long you will deliver updates.', 'At home: put IoT devices into the guest Wi-Fi, and change every factory password.'],
    label: 'A safe update with a way back', out: "Real update:    now running version 2\nChanged on way: refused: wrong signature\nOld version:    refused: not newer than the installed version\nBroken update:  version 3 did not start, back to version 2\nStill working:  version 2\n\nGood version: all devices updated\nBad version:  stopped at 1%: only 30 of 10000 devices were hit", src: String.raw`
import hashlib, hmac

# Real devices use public-key signatures: the device then holds no secret that could sign.
# Python has none built in, so this model uses HMAC with a key known to both sides.
KEY = b"only-for-this-lesson"
def sign(version, code):
    return hmac.new(KEY, f"{version}|".encode() + code, hashlib.sha256).hexdigest()

class Device:
    def __init__(self):
        self.slots, self.active = {"A": (1, b"old but good"), "B": None}, "A"
    @property
    def version(self):
        return self.slots[self.active][0]
    def update(self, version, code, signature):
        if not hmac.compare_digest(sign(version, code), signature):
            return "refused: wrong signature"
        if version <= self.version:
            return "refused: not newer than the installed version"
        other = "B" if self.active == "A" else "A"
        self.slots[other] = (version, code)                       # the running version stays untouched
        before, self.active = self.active, other                  # restart into the new slot
        if b"crash" in code:                                      # self-test after the start
            self.active = before
            return f"version {version} did not start, back to version {self.version}"
        return f"now running version {version}"

device = Device()
good, broken = b"new features", b"crash at start"
print("Real update:   ", device.update(2, good, sign(2, good)))
print("Changed on way:", device.update(3, b"changed code", sign(3, good)))
print("Old version:   ", device.update(1, b"old but good", sign(1, b"old but good")))
print("Broken update: ", device.update(3, broken, sign(3, broken)))
print("Still working: ", "version", device.version)

# Roll out in small groups and stop if too many devices fail
def rollout(fleet, failure_rate, limit=0.02):
    done = 0
    for share in (0.01, 0.10, 0.50, 1.0):
        group = round(fleet * share) - done
        failed = round(group * failure_rate)
        done += group
        if failed / group > limit:
            return f"stopped at {share:.0%}: only {failed} of {fleet} devices were hit"
    return "all devices updated"
print("\nGood version:", rollout(10_000, 0.001))
print("Bad version: ", rollout(10_000, 0.30))`,
    task: 'The new version starts, but cannot reach the server any more, so no further update would be possible. Extend the self-test: the version is only kept if a connection works. How would you test that?',
    quiz: [['How did Mirai get into so many devices?', ['With factory passwords', 'With a new kind of laser', 'Through the power line'], 0, 'Each device needs its own password or key.'],
      ['Why must updates be signed?', ['To make them smaller', 'So that the device accepts only code from the real maker', 'To install them faster'], 1, 'Otherwise anyone on the way could slip in their own code.'],
      ['What are two firmware slots good for?', ['Twice the speed', 'If the new version fails, the old one starts again', 'Two users'], 1, 'Nobody has to climb a ladder to rescue the device.']]
  });

  add('iot-fleet', 'From one device to ten thousand', 16, 'edge computing fleet digital twin time series buffer offline provisioning anomaly dashboard platform', {
    summary: 'Networks fail, clocks are wrong, devices go silent. Design a system that copes with all of it.',
    intro: `<p>One sensor on your desk is a hobby. Thousands in the field are a <b>system</b>, and there something is always broken.</p>
<ul><li><b>Edge computing</b>: the device or a gateway nearby decides for itself. It reacts at once, sends less, and keeps working offline.</li>
<li><b>Store and forward</b>: without a network, it saves the values with their time and sends them later.</li>
<li><b>Digital twin</b>: the cloud keeps a copy of the state of each device: <i>wanted</i> and <i>reported</i>. If they differ, the device gets the difference as soon as it is awake.</li>
<li><b>Time series database</b>: made for many values with a time, such as InfluxDB or TimescaleDB. Old data is condensed to averages.</li>
<li><b>Monitoring</b>: a silent device is also a message.</li></ul>`,
    ex: ['A school trip', '<p>The teacher does not hold every child by the hand. There are clear rules (edge), meeting times (reports), a list with ticks (the twin), and one question at every stop: who is missing?</p>'],
    points: ['Put the time of the measurement in the message, not the time of arrival.', 'Give each message a number, so that repeats can be ignored.', 'Limit the memory for offline times, and decide what to drop first.', 'Spread the sending times. If 10,000 devices report at midnight exactly, the server may fall over.', 'Collect as little as possible. Sensors in homes tell a lot about people.'],
    label: 'Offline buffer, digital twin and silent devices', out: "What happens:\n   40 min press: 95 degrees! Stopped at once, without asking the cloud\n   70 min pump: new settings {'alarm at': 80}\nValues of the pump: 13 of 13, dropped: 0\nTwin of the pump: {'alarm at': 80}\nSilent for more than 30 min: ['press']\nHourly averages: {'press h0': 74.2, 'press h1': 70.0, 'pump h0': 62.5, 'pump h1': 68.5, 'pump h2': 72.0}", src: String.raw`
from collections import deque

class Cloud:
    def __init__(self):
        self.values, self.wanted, self.reported, self.heard = {}, {}, {}, {}
    def receive(self, device, minute, batch, state):
        for number, value in batch:
            self.values[(device, number)] = value              # the same number twice changes nothing
        self.reported[device], self.heard[device] = dict(state), minute
        return {k: v for k, v in self.wanted.get(device, {}).items() if state.get(k) != v}     # only the difference
    def silent(self, now, limit=30):
        return [d for d, minute in self.heard.items() if now - minute > limit]

class Device:
    def __init__(self, name, cloud):
        self.name, self.cloud, self.state = name, cloud, {"alarm at": 90}
        self.buffer, self.dropped = deque(maxlen=6), 0          # little memory: the oldest value goes first
    def measure(self, minute, value, online, answer_lost=False):
        if value > self.state["alarm at"]:
            print(f"  {minute:>3} min {self.name}: {value} degrees! Stopped at once, without asking the cloud")
        self.dropped += len(self.buffer) == self.buffer.maxlen
        self.buffer.append((minute, value))
        if online:
            change = self.cloud.receive(self.name, minute, list(self.buffer), self.state)
            if answer_lost:
                return                                          # not sure if it arrived: keep and send again
            self.buffer.clear()
            if change:
                print(f"  {minute:>3} min {self.name}: new settings {change}")
                self.state.update(change)

cloud = Cloud()
pump, press = Device("pump", cloud), Device("press", cloud)

print("What happens:")
for minute in range(0, 130, 10):
    offline = 30 <= minute < 70
    if minute == 50:
        cloud.wanted["pump"] = {"alarm at": 80}                 # set while the pump is offline
    pump.measure(minute, 60 + minute // 10, online=not offline, answer_lost=minute == 80)
    if minute <= 70:
        press.measure(minute, 95 if minute == 40 else 70, online=not offline)

stored = sorted(n for d, n in cloud.values if d == "pump")
print("Values of the pump:", len(stored), "of 13, dropped:", pump.dropped)
print("Twin of the pump:", cloud.reported["pump"])
print("Silent for more than 30 min:", cloud.silent(now=120))

# Condense old values: 1 average for each hour
hours = {}
for (device, minute), value in cloud.values.items():
    hours.setdefault((device, minute // 60), []).append(value)
print("Hourly averages:", {f"{d} h{h}": round(sum(v) / len(v), 1) for (d, h), v in sorted(hours.items())})`,
    task: 'Make the offline time longer, from minute 30 to 110. How many values are lost? Change the buffer so that it keeps every second value instead of dropping the oldest.',
    quiz: [['Why should the machine stop without asking the cloud?', ['The connection could be slow or gone', 'The cloud is too expensive', 'It looks better'], 0, 'Safety decisions belong on the device.'],
      ['What does a digital twin store?', ['A photo', 'The wanted and the reported state of a device', 'A second battery'], 1, 'As soon as the device is awake, both are brought together.'],
      ['Which time belongs to a measurement?', ['The arrival at the server', 'The moment of measuring', 'Midnight'], 1, 'After an offline phase, both can be hours apart.']]
  });

  add('iot-project-greenhouse', 'Master project: a smart greenhouse', 30, 'project capstone greenhouse irrigation sensor control mqtt battery failsafe', {
    summary: 'Sensors, filters, control, safety and a report. Develop it completely in simulation, then build it.',
    intro: `<p>Professionals often test a device against a <b>simulated world</b> first. That is quicker than waiting for a hot summer day, and no plant dies.</p>
<p>The rules for your greenhouse:</p>
<ol><li>Measure soil moisture and temperature, and <b>filter</b> the values.</li><li><b>Water</b> when it is too dry, with hysteresis, and only for a limited time.</li><li>Open the <b>window</b> when it is hot.</li><li><b>Fail safe</b>: broken sensor → pump off and alarm. No rise in moisture after watering → the tank is empty or the hose is off.</li><li>Send a short <b>report</b>.</li></ol>
<p>The logic knows nothing about pins and wires. So you can later move it to an ESP32 almost unchanged, and only the small layer for the hardware is new.</p>`,
    ex: ['A flight simulator', '<p>Pilots practise an engine failure many times on the ground, so that they stay calm if it happens in the air. You let the sensor fail in the simulation, and not on the first day of your holiday.</p>'],
    points: ['Separate the logic from the hardware. That is what makes it testable.', 'Every pump needs a maximum running time.', 'Water and electricity: low voltage only, a waterproof case, and cables that hang down in a loop.', 'Start with one plant for two weeks before you build ten.', 'Find building instructions at the ' + A('https://projects.raspberrypi.org/en', 'Raspberry Pi Foundation') + ' and in the ' + A('https://docs.micropython.org/en/latest/', 'MicroPython documentation') + '.'],
    label: 'Greenhouse logic against a simulated world', out: "A normal week\n  watered 240 min, window open 47 h, tank 2.4 l, soil 58%\n  too dry: 0 h, too hot: 0 h, alarm: none\nThe soil sensor breaks on day 3\n  watered 80 min, window open 47 h, tank 8.8 l, soil 0%\n  too dry: 82 h, too hot: 0 h, alarm: day 3, 10:00: soil sensor broken\nThe hose comes off on day 2\n  watered 80 min, window open 47 h, tank 10.4 l, soil 0%\n  too dry: 110 h, too hot: 0 h, alarm: day 2, 17:00: no water arrives (tank or hose?)\nThree weeks of holiday\n  watered 360 min, window open 140 h, tank 0.0 l, soil 0%\n  too dry: 250 h, too hot: 0 h, alarm: day 11, 10:00: no water arrives (tank or hose?)", src: String.raw`
import math, random
from statistics import median

class World:
    """Sun, soil and a water tank. One step is 10 minutes."""
    def __init__(self, faults=()):
        self.rng, self.faults = random.Random(5), dict(faults)
        self.soil, self.temperature, self.tank, self.step = 45.0, 18.0, 12.0, 0
    def tick(self, pump, window):
        sun = max(0, math.sin((self.step % 144 - 36) / 72 * math.pi))
        goal = 14 + 24 * sun - (9 * sun if window else 0)
        self.temperature += (goal - self.temperature) * 0.2
        self.soil = max(0, self.soil - 0.05 - 0.25 * sun)
        if pump and self.tank > 0 and not self.active("hose off"):
            self.soil, self.tank = min(100, self.soil + 6), self.tank - 0.4
        self.step += 1
    def active(self, fault):
        return self.step >= self.faults.get(fault, 10**9)
    def read_soil(self):
        if self.active("sensor broken"):
            return -1
        return max(0, self.soil + self.rng.gauss(0, 1)) + (40 if self.rng.random() < 0.05 else 0)

class Greenhouse:
    """Only logic: numbers in, decisions out. It would run the same on a real board."""
    DRY, WET, MAX_RUN = 35, 50, 4
    def __init__(self):
        self.last, self.pump, self.window, self.run, self.start, self.alarm = [], False, False, 0, 0, None
    def decide(self, soil, temperature):
        self.window = temperature > 28 or (self.window and temperature > 24)
        if not 0 <= soil <= 150:
            self.pump, self.alarm = False, "soil sensor broken"
            return
        self.last = (self.last + [soil])[-5:]
        moisture = median(self.last)
        if self.alarm:
            return                                                    # wait for a person
        if self.pump:
            self.run += 1
            if moisture >= self.WET:
                self.pump = False
            elif self.run >= self.MAX_RUN:
                self.pump = False
                if moisture < self.start + 3:
                    self.alarm = "no water arrives (tank or hose?)"
        elif moisture < self.DRY:
            self.pump, self.run, self.start = True, 0, moisture

def simulate(title, days=7, faults=()):
    world, house = World(faults), Greenhouse()
    dry = hot = watered = opened = 0
    first_alarm = None
    for step in range(days * 144):
        house.decide(world.read_soil(), world.temperature)
        watered += house.pump
        opened += house.window
        if house.alarm and first_alarm is None:
            first_alarm = f"day {step // 144 + 1}, {step % 144 // 6:02d}:00: {house.alarm}"
        world.tick(house.pump, house.window)
        dry += world.soil < 25
        hot += world.temperature > 34
    print(title)
    print(f"  watered {watered * 10} min, window open {opened / 6:.0f} h, tank {max(0, world.tank):.1f} l, soil {world.soil:.0f}%")
    print(f"  too dry: {dry / 6:.0f} h, too hot: {hot / 6:.0f} h, alarm: {first_alarm or 'none'}")

simulate("A normal week")
simulate("The soil sensor breaks on day 3", faults=[("sensor broken", 2 * 144 + 60)])
simulate("The hose comes off on day 2", faults=[("hose off", 144)])
simulate("Three weeks of holiday", days=21)`,
    task: 'Challenge 1: the tank does not last for three weeks. How large must it be? Challenge 2: water only in the early morning, because less evaporates. Challenge 3: let the alarm end by itself when the sensor delivers good values for an hour. Master check: build it in Wokwi or with real parts, and send the report with MQTT.',
    quiz: [['Why is the logic separate from the hardware?', ['It can be tested without any parts', 'It looks more complicated', 'Chips demand it'], 0, 'You can play a whole week in a second, faults included.'],
      ['The moisture does not rise after watering. What does the device do?', ['It keeps pumping', 'It stops and raises an alarm', 'It restarts for ever'], 1, 'Otherwise the pump runs dry, or the floor gets flooded.'],
      ['What is the safe state of the pump?', ['On', 'Off', 'Half'], 1, 'A plant survives a dry day. A flooded room is worse.']]
  });
})();
