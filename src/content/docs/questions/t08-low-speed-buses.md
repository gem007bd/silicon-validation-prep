---
title: "T08 questions \u2014 I2C, SPI, UART and JTAG"
description: "34 interview questions on i2c, spi, uart and jtag, with answers."
sidebar:
  label: "T08 I2C, SPI, UART and JTAG"
  order: 8
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**34 questions**, from the basics up. 5 of the 21 jobs ask for this topic. Study guide: [T08 — Low-speed buses](../../topics/t08-low-speed-buses/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What are low-speed buses, and why do chips need them?

**Answer.** They are simple connections of one to four wires that carry small amounts of data, such as settings and sensor readings.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Fast links carry the main data, but these small buses set up the board. If one fails, the chip may never start.

**Step by step**

1. I2C uses two wires for many devices.
2. SPI uses four wires and is faster.
3. UART uses two wires for text messages.
4. JTAG gives debug access to the chip.

**Example in the lab *(made up for teaching)***

A board doesn't boot. The start-up code is read over SPI, and the scope shows no clock on that bus. The fast links never had a chance.

</details>

### What is I2C?

**Answer.** I2C is a two-wire bus: one wire for the clock (SCL) and one for data (SDA). Many devices share it, and each has an address.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Temperature sensors, power chips and small memories use it on nearly every board.

<figure class="svp-fig"><svg viewBox="0 0 320 88" role="img" aria-label="One byte on I2C. Data changes while the clock is low."><rect x="66" y="16" width="45.81818181818182" height="70" fill="var(--mark)" opacity="1"/><text x="88.9090909090909" y="12" text-anchor="middle">start</text><rect x="272.1818181818182" y="16" width="45.81818181818182" height="70" fill="var(--mark)" opacity="0.55"/><text x="295.0909090909091" y="12" text-anchor="middle">stop</text><text x="0" y="38">SCL</text><path d="M66 24H88.9090909090909V24H111.81818181818181V44H134.72727272727275V24H157.63636363636363V44H180.54545454545456V24H203.45454545454547V44H226.36363636363637V24H249.27272727272728V44H272.1818181818182V24H295.0909090909091V24H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="72">SDA</text><rect x="112.81818181818181" y="58" width="43.81818181818182" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="134.72727272727272" y="72" text-anchor="middle">bit 7</text><rect x="158.63636363636363" y="58" width="43.81818181818182" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="180.54545454545453" y="72" text-anchor="middle">bit 6</text><rect x="204.45454545454547" y="58" width="43.81818181818182" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="226.36363636363637" y="72" text-anchor="middle">...</text><rect x="250.27272727272728" y="58" width="43.81818181818182" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="272.1818181818182" y="72" text-anchor="middle">ACK</text><path d="M66 58H88.9090909090909V78H111.81818181818181M295.0909090909091 58H318" fill="none" stroke="var(--ink)" stroke-width="2"/></svg><figcaption>One byte on I2C. Data changes while the clock is low.</figcaption></figure>

**Step by step**

1. The controller sends a start signal and an address.
2. The device with that address answers by pulling the data line low (ACK).
3. Data follows, one byte at a time.
4. A stop signal ends the exchange.

**Example in the lab *(made up for teaching)***

A script scans all addresses and only 0x48 answers. The board should also have a device at 0x50, so its power or soldering is checked next.

</details>

### What is SPI?

**Answer.** SPI is a bus with a clock, one data line in each direction, and a select line for each device.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is faster than I2C and very simple, so it is used for start-up flash memory.

<figure class="svp-fig"><svg viewBox="0 0 320 140" role="img" aria-label="SPI, mode 0. Each side sends one bit for each clock pulse."><text x="0" y="22">CS</text><path d="M66 8H91.2V28H116.4V28H141.6V28H166.8V28H192V28H217.2V28H242.4V28H267.6V28H292.79999999999995V8H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="56">SCLK</text><path d="M66 62H91.2V62H116.4V42H141.6V62H166.8V42H192V62H217.2V42H242.4V62H267.6V42H292.79999999999995V62H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="90">MOSI</text><rect x="67" y="76" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="78.6" y="90" text-anchor="middle" class="q">?</text><rect x="92.2" y="76" width="48.4" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="116.4" y="90" text-anchor="middle">1</text><rect x="142.6" y="76" width="48.4" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="166.79999999999998" y="90" text-anchor="middle">0</text><rect x="193" y="76" width="48.4" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="217.2" y="90" text-anchor="middle">1</text><rect x="243.4" y="76" width="48.4" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="267.6" y="90" text-anchor="middle">0</text><rect x="293.79999999999995" y="76" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="305.4" y="90" text-anchor="middle" class="q">?</text><text x="0" y="124">MISO</text><rect x="67" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="78.6" y="124" text-anchor="middle" class="q">?</text><rect x="92.2" y="110" width="48.4" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="116.4" y="124" text-anchor="middle">0</text><rect x="142.6" y="110" width="48.4" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="166.79999999999998" y="124" text-anchor="middle">1</text><rect x="193" y="110" width="48.4" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="217.2" y="124" text-anchor="middle">1</text><rect x="243.4" y="110" width="48.4" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="267.6" y="124" text-anchor="middle">0</text><rect x="293.79999999999995" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="305.4" y="124" text-anchor="middle" class="q">?</text></svg><figcaption>SPI, mode 0. Each side sends one bit for each clock pulse.</figcaption></figure>

**Step by step**

1. The controller pulls one device's select line low.
2. It sends clock pulses.
3. On each pulse, one bit goes out and one bit comes in.
4. It raises the select line to finish.

**Example in the lab *(made up for teaching)***

Reading a flash chip's ID returns all ones. The select line never went low because the wrong pin was set, so no device answered.

</details>

### What is a UART?

**Answer.** A UART sends data one bit at a time on a single wire, with no clock wire. Two wires give both directions.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is usually the first way a new chip can print text, so it is a lifeline in bring-up.

<figure class="svp-fig"><svg viewBox="0 0 320 72" role="img" aria-label="UART sending 0x41, the letter A. S is the start bit, then the eight data bits with the lowest first, then P, the stop bit."><text x="0" y="22">Line</text><path d="M66 8H87V8H108V28H129V8H150V28H171V28H192V28H213V28H234V28H255V8H276V28H297V8H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="56">Meaning</text><rect x="67" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="76.5" y="56" text-anchor="middle"></text><rect x="88" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="97.5" y="56" text-anchor="middle"></text><rect x="109" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="118.5" y="56" text-anchor="middle">S</text><rect x="130" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="139.5" y="56" text-anchor="middle">1</text><rect x="151" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="160.5" y="56" text-anchor="middle">0</text><rect x="172" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="181.5" y="56" text-anchor="middle">0</text><rect x="193" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="202.5" y="56" text-anchor="middle">0</text><rect x="214" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="223.5" y="56" text-anchor="middle">0</text><rect x="235" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="244.5" y="56" text-anchor="middle">0</text><rect x="256" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="265.5" y="56" text-anchor="middle">1</text><rect x="277" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="286.5" y="56" text-anchor="middle">0</text><rect x="298" y="42" width="19" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="307.5" y="56" text-anchor="middle">P</text></svg><figcaption>UART sending 0x41, the letter A. S is the start bit, then the eight data bits with the lowest first, then P, the stop bit.</figcaption></figure>

**Step by step**

1. The line rests high.
2. A low start bit says that data is coming.
3. Eight data bits follow at an agreed speed.
4. A high stop bit ends it.

**Example in the lab *(made up for teaching)***

The terminal shows strange symbols. The computer is set to 9600 and the chip sends at 115200. Matching them makes the text readable.

</details>

### What is JTAG?

**Answer.** JTAG is a debug connection of four or five wires. It lets you look inside a chip and test its board connections.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It works even when the chip can't boot, so it is a main tool on first silicon.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Test tool</span></span><span><i aria-hidden="true">→</i><span class="bx">Chip A</span></span><span><i aria-hidden="true">→</i><span class="bx">Chip B</span></span><span><i aria-hidden="true">→</i><span class="bx">Chip C</span></span><span><i aria-hidden="true">→</i><span class="bx">Test tool</span></span></div><figcaption>JTAG joins chips in a chain. Test data enters at one end and leaves at the other.</figcaption></figure>

**Step by step**

1. A small state machine in the chip listens to the wires.
2. You shift in a command, bit by bit.
3. The chip does it, for example reading its ID.
4. You shift the answer out.

**Example in the lab *(made up for teaching)***

A chip is silent on every other port. JTAG returns the correct ID, so power and basic logic are working and the search moves to boot.

</details>

### What is a pull-up resistor?

**Answer.** It is a resistor that connects a wire to the supply, so the wire rests at a high level when nobody drives it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without one, an undriven wire floats and can be read as anything. I2C doesn't work without them.

**Step by step**

1. With nobody driving, the resistor pulls the wire high.
2. A device connects the wire to ground to send a 0.
3. When it lets go, the resistor brings the wire back up.

**Example in the lab *(made up for teaching)***

Nothing on an I2C bus answers, and both wires sit at 0 V. The pull-up resistors were left off the board.

</details>

### What does a logic analyzer show on these buses?

**Answer.** It records the wires over time as highs and lows, and can translate them into addresses and data.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It ends arguments. You see what was really sent and not what the software believes it sent.

**Step by step**

1. Connect it to the wires and ground.
2. Set a trigger, such as the start of a message.
3. Capture, then let it decode the bytes.
4. Compare them with what the software meant.

**Example in the lab *(made up for teaching)***

Software says it wrote 0x3C. The capture shows 0x78, the same bits moved by one place, so the address format in the code is wrong.

</details>

### I2C or SPI for a new sensor?

**Answer.** I2C if pins are scarce, there are many devices and data is slow. SPI if you need speed or continuous data. SPI has no ACK, so I would add an ID check and a CRC if the device supports one.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

I2C uses two wires and an address for each device. SPI uses a clock, two data lines and one select wire per device, and drives them actively, so it is much faster. A CRC is a check value that detects corrupted data.

It checks that you can choose by need.

**Step by step**

1. Many slow devices, few pins: I2C.
2. Lots of data, quickly: SPI.
3. Think about error checks, because SPI has none.

**Example in the lab *(made up for teaching)***

Ten temperature sensors go on I2C with two wires. A camera that sends data all the time goes on SPI.

</details>

### Tell me about a time you used JTAG, I2C or SPI in debug.

**Answer.** Have one real case ready: symptom, what you captured, what it ruled out, and the fix. Leave out confidential details.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A tool name on a resume invites the question "show me". One specific case, with what the capture showed, is stronger than a list of buses.

If your resume lists these tools, this question is likely.

**Step by step**

1. What failed?
2. What did you connect and capture?
3. What did it show?
4. What did you do next?

**Example in the lab *(made up for teaching)***

A made-up answer in the right shape: "A sensor gave wrong values. The logic analyzer showed a NACK on the second byte, so we checked the pull-up and changed it."

</details>

### Which bit does UART send first?

**Answer.** The least significant bit, after the start bit.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The start bit tells the receiver when to begin counting.

When you read a scope by hand, the order matters.

**Step by step**

1. Start bit: low.
2. Bit 0, bit 1, up to bit 7.
3. Stop bit: high.

**Example in the lab *(made up for teaching)***

The letter A is 0x41, or 01000001. On the wire you see 1, 0, 0, 0, 0, 0, 1, 0.

</details>

## Medium

### Why does I2C use open-drain outputs?

**Answer.** So several devices can share a wire without fighting. Any device can pull low, and none drives high. That gives ACK, clock stretching and arbitration for free. The cost is a slow rising edge set by the pull-up and the capacitance.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Open-drain means a device can only pull the wire low. A resistor, the pull-up, brings it high again. ACK is the receiver pulling the line low to say "received", and clock stretching is a slow device holding the clock low.

It explains the slow edges and most I2C problems.

**Step by step**

1. Everyone may pull the wire down.
2. Nobody pushes it up.
3. A resistor brings it up when all let go.
4. So two devices can never fight.

**Example in the lab *(made up for teaching)***

Two controllers talk at once. One sends 1 and sees 0 on the wire, so it knows that another is talking and stops.

</details>

### Explain the four SPI modes.

**Answer.** CPOL sets the idle level of the clock. CPHA chooses whether data is sampled on the first or second edge. Modes 0 and 3 sample on rising edges, and 1 and 2 on falling edges. A wrong CPHA usually shows as data shifted by one bit.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

CPOL is clock polarity and CPHA is clock phase. The sender changes data on one edge and the receiver samples on the other. Both ends must agree, or data is sampled while it is changing.

A wrong mode gives data that is almost right, which confuses people.

**Step by step**

1. What level does the clock rest at? CPOL.
2. First or second edge? CPHA.
3. Set both ends the same.
4. Check with a known value.

**Example in the lab *(made up for teaching)***

The ID should be 0x9F and reads 0x4F or 0x3E. The bits are shifted, so the mode is changed and it reads correctly.

</details>

### How does UART work without a clock, and how accurate must the clocks be?

**Answer.** The receiver starts on the falling edge of the start bit and samples each bit centre by counting its own clock. The error builds up over about 9.5 bits. The total mismatch between both ends should stay within about 2 to 3%.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A UART frame is a start bit, usually eight data bits and a stop bit. The receiver resynchronizes only at the start bit, so a clock error adds up until the end of the frame. Half a bit of drift gives a wrong value.

It explains why wrong clocks give garbage at some speeds and not at others.

**Step by step**

1. See the start bit fall.
2. Wait one and a half bits.
3. Read, then wait one bit, and so on.
4. After nine bits, a small clock error has added up.

**Example in the lab *(made up for teaching)***

With a 5% error, the ninth sample is almost half a bit late. The last bits are wrong and the first ones right.

</details>

### What is boundary scan for?

**Answer.** It tests board connections without probes. EXTEST drives a pin on one chip and reads the connected pin on another, so it finds opens and shorts under BGA packages. The chips' normal logic doesn't have to work.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A BGA package has its solder balls underneath, where a probe can't reach. Boundary scan puts a small cell at each pin so that the chip itself can drive or read the wire. An open is a broken connection.

It finds bad solder joints that no probe can reach.

**Step by step**

1. Put chip A in test mode.
2. Make it drive one pin high.
3. Ask chip B what it sees.
4. Do the same with low.
5. Repeat for each wire.

**Example in the lab *(made up for teaching)***

Chip B sees low whatever chip A drives on pin 14. That joint is open.

</details>

### What does I3C improve over I2C?

**Answer.** Push-pull drive at 12.5 MHz, addresses assigned at start-up, and interrupts on the same two wires. It can share a bus with I2C devices that have spike filters and don't stretch the clock.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Push-pull means the wire is actively driven both high and low, so edges are fast and no large pull-up is needed. In I3C, a device can raise an interrupt over the bus itself instead of using an extra wire.

I3C is slowly replacing I2C in new designs, and one job asks for it.

**Step by step**

1. It drives both ways, so it is faster.
2. It gives addresses at start.
3. A device can ask for attention without an extra wire.

**Example in the lab *(made up for teaching)***

Eight sensors need two wires and eight interrupt lines on I2C. On I3C they need two wires in total.

</details>

### A sensor answers at 100 kHz and gives NACKs at 400 kHz. What do you measure?

**Answer.** Rise time on SDA and SCL at the sensor, from 30% to 70%. The limit drops from 1,000 ns to 300 ns between those modes. Then the low level, setup time, and whether the device stretches the clock. If the edges are slow, I calculate R × C to confirm, fit a stronger pull-up within the current limit, and retest over temperature.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

NACK means nobody acknowledged. In I2C the falling edge is driven, but the rising edge depends on the pull-up and the wire's capacitance. Faster modes leave less time for that slow rise.

It is a typical low-speed debug question with a clear path.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="A smaller resistor makes the wire rise faster."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,164.0 27.0,145.8 31.6,129.9 36.6,116.0 41.6,104.0 46.2,93.4 51.2,84.3 56.2,76.5 60.8,69.6 65.8,63.5 70.8,58.2 75.4,53.8 80.4,49.8 85.4,46.4 90.0,43.4 95.0,40.8 100.0,38.4 104.6,36.5 109.6,34.7 114.6,33.3 119.2,32.0 124.2,30.9 129.2,29.8 133.8,29.0 138.8,28.2 143.8,27.5 148.4,27.0 153.4,26.6 158.4,26.1 163.0,25.8 168.0,25.4 173.0,25.1 177.6,24.8 182.6,24.6 187.6,24.5 192.2,24.3 197.2,24.2 202.2,24.0 206.8,23.8 211.8,23.8 216.8,23.7 221.4,23.7 226.4,23.7 231.4,23.5 236.0,23.5 241.0,23.5 246.0,23.4 250.6,23.4 255.6,23.4 260.6,23.4 265.2,23.4 270.2,23.4 275.2,23.4 279.8,23.4 284.8,23.2 289.8,23.2 294.4,23.2 299.4,23.2 304.4,23.2 309.0,23.2 314.0,23.2" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,164.0 27.0,158.9 31.6,153.9 36.6,149.1 41.6,144.6 46.2,140.2 51.2,136.0 56.2,131.8 60.8,127.8 65.8,124.2 70.8,120.5 75.4,117.0 80.4,113.4 85.4,110.2 90.0,107.0 95.0,104.0 100.0,101.1 104.6,98.2 109.6,95.5 114.6,92.8 119.2,90.4 124.2,87.8 129.2,85.6 133.8,83.2 138.8,81.1 143.8,79.0 148.4,77.0 153.4,75.0 158.4,73.1 163.0,71.4 168.0,69.6 173.0,67.8 177.6,66.2 182.6,64.6 187.6,63.2 192.2,61.8 197.2,60.3 202.2,59.0 206.8,57.6 211.8,56.5 216.8,55.2 221.4,54.1 226.4,53.0 231.4,51.8 236.0,50.7 241.0,49.8 246.0,48.8 250.6,47.8 255.6,47.0 260.6,46.1 265.2,45.3 270.2,44.5 275.2,43.7 279.8,43.0 284.8,42.2 289.8,41.6 294.4,41.0 299.4,40.3 304.4,39.7 309.0,39.0 314.0,38.4" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><text x="71.64" y="16.799999999999983">1.5 kΩ</text><text x="203.04" y="74.39999999999999">4.7 kΩ</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>A smaller resistor makes the wire rise faster.</figcaption></figure>

**Step by step**

1. What changes with speed? The time for edges.
2. Measure the rise.
3. Compare it with the limit.
4. Calculate, fix, and test again.

**Example in the lab *(made up for teaching)***

The rise time is 700 ns. It is allowed at 100 kHz (1,000) and not at 400 kHz (300).

</details>

### A firmware crash leaves the I2C bus dead until a power cycle.

**Answer.** The controller probably reset in the middle of a read, while the target was driving a 0. The target still waits for clocks. Send up to nine clocks until SDA goes high, then a STOP. The permanent fix is to run that recovery at every start-up and use a timeout. Add a test that resets the controller at random points during traffic.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The target sends one bit per clock and holds the line until the next clock. If the clocks stop on a 0, it holds SDA low for ever. Nine clocks let it finish the byte and the acknowledge bit.

It happens in real products, and the cure is simple once you know the reason.

**Step by step**

1. The chip was sending a 0 when the clocks stopped.
2. It still holds the wire.
3. Give it up to nine clocks.
4. It finishes and lets go.
5. Send a stop.

**Example in the lab *(made up for teaching)***

SDA is stuck low after a crash. After four clocks it goes high, and the bus works without a power cycle.

</details>

### The boot flash works at 25 MHz and fails at 50 MHz.

**Answer.** Check the round trip first: clock out, flash output delay, data back. Half a period falls from 20 ns to 10 ns. Then check that the controller's sampling delay is set, that the flash read command has enough dummy cycles for that speed, and the clock's signal quality. Reading a known pattern while sweeping the sampling delay shows the size of the window.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The flash replies only after it sees the clock, so the round trip must fit in the clock timing. Dummy cycles are empty clocks that give the flash time to find the data. At twice the speed, there is half the time.

A fixed delay matters more when each clock is shorter.

**Step by step**

1. The clock travels to the flash.
2. The flash needs about 6 ns to answer.
3. The data travels back.
4. Together that must be less than half a period.

**Example in the lab *(made up for teaching)***

The round trip is 13 ns. It fits into 20 ns at 25 MHz and not into 10 ns at 50. Sampling half a clock later fixes it.

</details>

### UART prints garbage on some boards only.

**Answer.** If it is always garbage, measure a bit width: 8.68 µs is right for 115,200. Compare the board's oscillator with a good board. If it changes with temperature, suspect an internal oscillator near the limit. If the text turns bad at a certain point in boot, look at a clock switch in firmware that didn't update the baud divider.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Both ends must agree on the baud rate. The bit time is one divided by the baud rate, so 1/115,200 s is 8.68 µs. A bit of the wrong width points straight at the clock.

The words "some boards only" tell you to compare a good and a bad one.

**Step by step**

1. Measure one bit.
2. Compare with 8.68 µs.
3. Wrong on bad boards? Check their clock.
4. Right on all? Check when it changes.

**Example in the lab *(made up for teaching)***

On bad boards a bit lasts 9.1 µs, which is 5% long. They carry a different oscillator part.

</details>

### The Ethernet link is up, but software reports it as down.

**Answer.** Read MDIO register 1 twice. The link bit latches low, so one read can report an old event. If the second read shows the link up, fix the software and then ask why the link dropped earlier.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

MDIO is the two-wire bus used to read an Ethernet PHY's registers. "Latches low" means the bit remembers a past drop until it is read. The second read gives the present state.

A bit that remembers the past has misled many people.

**Step by step**

1. The link drops for a moment.
2. The bit goes to "down" and stays there.
3. The first read shows the past and frees it.
4. The second shows now.

**Example in the lab *(made up for teaching)***

Read one: down. Read two: up. The software is fixed to read twice, and then the team asks why the link had dropped.

</details>

### What creates an I2C START?

**Answer.** SDA falls while SCL is high.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In normal data, SDA changes only while SCL is low, so this change is a special signal.

It is the first thing to find in any capture.

**Step by step**

1. While the clock is high, data must not move.
2. If it falls then, that is a start.
3. If it rises then, that is a stop.

**Example in the lab *(made up for teaching)***

A capture shows data falling during a high clock in the middle of a byte. The device takes it as a new start and gets confused.

</details>

### What is the maximum rise time at 400 kHz?

**Answer.** 300 ns.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Faster modes leave less time for the edge. At 100 kHz the limit is 1,000 ns.

It is the number that you compare with the scope.

**Step by step**

1. 100 kHz: 1,000 ns.
2. 400 kHz: 300 ns.
3. 1 MHz: 120 ns.

**Example in the lab *(made up for teaching)***

250 ns passes at 400 kHz and fails at 1 MHz.

</details>

### Which SPI modes sample on the rising edge?

**Answer.** Modes 0 and 3.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Modes combine the clock's idle level with the sampling edge. Modes 1 and 2 use the falling edge.

You need it to set the controller from a data sheet.

**Step by step**

1. Mode 0: rests low, first edge rises.
2. Mode 3: rests high, second edge rises.
3. Both read on a rising edge.

**Example in the lab *(made up for teaching)***

A data sheet says "data is captured on the rising edge". Modes 0 and 3 are both worth trying.

</details>

### How does SPI tell you that a device is missing?

**Answer.** It doesn't. You read all ones or zeros, so check an ID register.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

SPI has no acknowledge bit, unlike I2C.

Software can happily "read" from a chip that isn't there.

**Step by step**

1. Clock out a read.
2. The wire floats high or low.
3. You get 0xFF or 0x00.
4. So check a known ID first.

**Example in the lab *(made up for teaching)***

A temperature of exactly 255 appears. The sensor isn't fitted on this board.

</details>

### How many TCKs with TMS high guarantee a TAP reset?

**Answer.** Five.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Five steps are enough to reach the reset state from any state in the TAP.

It works even if you have no idea what state the chip is in.

**Step by step**

1. Hold TMS high.
2. Clock five times.
3. You are at the start.

**Example in the lab *(made up for teaching)***

A tool loses its place after a cable is moved. Five clocks bring it back without a power cycle.

</details>

### Why do you read the MDIO link-status bit twice?

**Answer.** It latches low, so the first read may show an old drop.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The second read shows the state now.

One read can report a problem that ended an hour ago.

**Step by step**

1. First read: anything since last time.
2. Second read: now.

**Example in the lab *(made up for teaching)***

The first says down and the second says up. The link is fine now and was not always.

</details>

### What does SPMI usually connect to?

**Answer.** Power-management chips.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

SPMI means system power management interface.

When you see SPMI in a capture, think of voltage changes.

**Step by step**

1. The processor asks for a voltage.
2. The power chip acknowledges and changes it.

**Example in the lab *(made up for teaching)***

An SPMI capture shows a request for 0.72 V just before each crash.

</details>

## Advanced

### How do you choose an I2C pull-up?

**Answer.** The maximum comes from rise time: R = tr ÷ (0.8473 × C). The minimum comes from how much current a device can sink: (VDD − VOL) ÷ IOL. Pick a value between them, lower for speed and higher for power. If the range is empty, reduce capacitance or split the bus with a buffer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A wire has capacitance, and the resistor has to charge it. A larger resistor charges it slower, so edges get slow. A smaller one needs more current to pull low. 0.8473 comes from the 30% to 70% points of an RC curve.

It is a small calculation that shows that you understand the physics.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="A smaller resistor makes the wire rise faster."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,164.0 27.0,145.8 31.6,129.9 36.6,116.0 41.6,104.0 46.2,93.4 51.2,84.3 56.2,76.5 60.8,69.6 65.8,63.5 70.8,58.2 75.4,53.8 80.4,49.8 85.4,46.4 90.0,43.4 95.0,40.8 100.0,38.4 104.6,36.5 109.6,34.7 114.6,33.3 119.2,32.0 124.2,30.9 129.2,29.8 133.8,29.0 138.8,28.2 143.8,27.5 148.4,27.0 153.4,26.6 158.4,26.1 163.0,25.8 168.0,25.4 173.0,25.1 177.6,24.8 182.6,24.6 187.6,24.5 192.2,24.3 197.2,24.2 202.2,24.0 206.8,23.8 211.8,23.8 216.8,23.7 221.4,23.7 226.4,23.7 231.4,23.5 236.0,23.5 241.0,23.5 246.0,23.4 250.6,23.4 255.6,23.4 260.6,23.4 265.2,23.4 270.2,23.4 275.2,23.4 279.8,23.4 284.8,23.2 289.8,23.2 294.4,23.2 299.4,23.2 304.4,23.2 309.0,23.2 314.0,23.2" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,164.0 27.0,158.9 31.6,153.9 36.6,149.1 41.6,144.6 46.2,140.2 51.2,136.0 56.2,131.8 60.8,127.8 65.8,124.2 70.8,120.5 75.4,117.0 80.4,113.4 85.4,110.2 90.0,107.0 95.0,104.0 100.0,101.1 104.6,98.2 109.6,95.5 114.6,92.8 119.2,90.4 124.2,87.8 129.2,85.6 133.8,83.2 138.8,81.1 143.8,79.0 148.4,77.0 153.4,75.0 158.4,73.1 163.0,71.4 168.0,69.6 173.0,67.8 177.6,66.2 182.6,64.6 187.6,63.2 192.2,61.8 197.2,60.3 202.2,59.0 206.8,57.6 211.8,56.5 216.8,55.2 221.4,54.1 226.4,53.0 231.4,51.8 236.0,50.7 241.0,49.8 246.0,48.8 250.6,47.8 255.6,47.0 260.6,46.1 265.2,45.3 270.2,44.5 275.2,43.7 279.8,43.0 284.8,42.2 289.8,41.6 294.4,41.0 299.4,40.3 304.4,39.7 309.0,39.0 314.0,38.4" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><text x="71.64" y="16.799999999999983">1.5 kΩ</text><text x="203.04" y="74.39999999999999">4.7 kΩ</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>A smaller resistor makes the wire rise faster.</figcaption></figure>

**Step by step**

1. Most: 300 ns ÷ (0.8473 × 200 pF) = 1.77 kΩ.
2. Least: (3.3 − 0.4) ÷ 3 mA = 0.97 kΩ.
3. Choose between them, for example 1.5 kΩ.

**Example in the lab *(made up for teaching)***

The board has 4.7 kΩ. At 400 kHz the wire never reaches a full high. With 1.5 kΩ, it works.

</details>

### Walk through reading an IDCODE.

**Answer.** Hold TMS high for five TCKs to reach Test-Logic-Reset, which selects IDCODE if the device has one. Move through Run-Test/Idle, Select-DR and Capture-DR to Shift-DR. Clock out 32 bits, LSB first, and raise TMS on the last bit. Check that bit 0 is 1, then compare the manufacturer, part and version.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

JTAG uses TCK (clock), TMS (mode), TDI (data in) and TDO (data out). TMS steps a small state machine called the TAP. The ID code is a 32-bit number that identifies the chip.

Reading an ID is often the first real contact with a new chip.

**Step by step**

1. Five clocks with TMS high: known state.
2. Go to Shift-DR.
3. Read 32 bits, lowest first.
4. Bit 0 must be 1.
5. Compare with the data sheet.

**Example in the lab *(made up for teaching)***

The result is 0x1234_5077. The last digit is 7, so bit 0 is 1, and the maker's number matches the list.

</details>

### JTAG reads an IDCODE of all ones on first silicon. What next?

**Answer.** All ones usually means that nothing is driving TDO. Check the I/O supply, TRST and the input pins at the chip, then slow the clock and try a known-good board.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

TDO is the chip's data output, and a pull-up holds it high when nobody drives it. So all ones is what "no answer" looks like. An ID code always has a 1 in bit 0, and a real one is never all ones.

It tests whether you know that "all ones" means silence and not data.

**Step by step**

1. Nobody drives the output, so you read the pull-up.
2. Is there power for those pins?
3. Is the test reset released?
4. Do the signals arrive at the chip?
5. Slower clock, other board, other chip.

**Example in the lab *(made up for teaching)***

TCK is clean at the cable and flat at the chip. A resistor is missing between them.

**Longer answer for the interview**

All ones usually means that nothing drives TDO, so I am reading the pull-up. It says little about the chip yet.
1. Check the I/O rail for the JTAG pins and the adapter's reference voltage.
2. Check TRST is released and any test-enable straps are right.
3. Scope TCK, TMS and TDI **at the chip**, then TDO during Shift-DR, the only time it should be driven.
4. Slow TCK to 1 MHz or less, and try the same cable on a known-good board.
5. If inputs are good and TDO stays undriven, try a second part, then check the pinout and bonding with the package team.

All zeros would point elsewhere: TDO shorted or driven low, or a TAP without power.

</details>

### The chain has three devices and you see only two IDs.

**Answer.** A device without an ID register gives a single 0 bit, so parse the stream bit by bit before assuming a fault. Then measure the chain length with BYPASS. If the length is also two, look for a bypass resistor, a missing part, or a device whose test port is disabled by a strap.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In a JTAG chain, data passes through each device in turn. BYPASS makes a device a single flop, so counting the delay gives the number of devices. A strap is a pin tied high or low to choose a mode.

It shows if you know that one answer can be right even when it looks wrong.

**Step by step**

1. Count bits, not only IDs.
2. A device without an ID gives a single 0.
3. Use BYPASS to count devices.
4. Three counted: all are there.

**Example in the lab *(made up for teaching)***

The stream is 32 bits, one 0, then 32 bits. The middle device simply has no ID.

</details>

### The chip fails only when it changes performance state. Where do these buses come in?

**Answer.** Voltage changes travel over SPMI, I2C or a similar bus to the regulator. Capture the bus, the rail at the die and the clock change together. Check that the voltage rises before the frequency does, that commands are accepted, and that the regulator settles in the time firmware allows.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Chips change voltage and frequency to save power, and a small bus carries the voltage request to the regulator. Higher frequency needs higher voltage, so voltage must arrive first.

It links a small bus to a big failure, which is a good systems question.

**Step by step**

1. Going faster needs more voltage.
2. The request goes over the small bus.
3. The regulator needs time.
4. The clock must wait for it.

**Example in the lab *(made up for teaching)***

The capture shows the clock rising 3 µs before the voltage is there. The wait time in firmware was too short.

</details>

### What is bit 0 of an IDCODE, and why?

**Answer.** Always 1, so it can be told apart from BYPASS, which captures 0.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

BYPASS is a one-bit path, so the first bit tells you which of the two you have.

It lets a program read a chain without knowing what is in it.

**Step by step**

1. Read one bit.
2. 1: an ID follows, so read 31 more.
3. 0: a device without an ID, so go to the next.

**Example in the lab *(made up for teaching)***

A tool reads 1…, 0, 1… and correctly reports three devices.

</details>

### Name one I2C feature that I3C doesn't support.

**Answer.** Clock stretching. (10-bit addresses also count.)

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Stretching is a target holding the clock low to ask for time.

It decides whether an old device may share the new bus.

**Step by step**

1. In I2C, a slow device holds the clock.
2. In I3C, the clock is driven firmly, so it can't.
3. Such devices need another bus.

**Example in the lab *(made up for teaching)***

An old battery chip stretches the clock. On the shared bus it breaks every message, so it gets its own.

</details>
