---
title: "T18 questions \u2014 Boards and bench measurement"
description: "33 interview questions on boards and bench measurement, with answers."
sidebar:
  label: "T18 Boards and bench measurement"
  order: 18
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**33 questions**, from the basics up. 7 of the 21 jobs ask for this topic. Study guide: [T18 — Boards, schematics & bench measurement](../../topics/t18-boards-and-bench-measurement/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is a PCB?

**Answer.** A PCB, or printed circuit board, is the flat board that holds chips and connects them with thin copper lines.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip can't be used without one. A bad board can make a good chip look broken.

**Step by step**

1. Copper layers inside carry signals and power.
2. Small holes, called vias, join the layers.
3. Parts are soldered on the surface.

**Example in the lab *(made up for teaching)***

A chip fails on board 7 and works on board 8. The chip is good, and board 7 has a cracked solder joint.

</details>

### What is a schematic?

**Answer.** A schematic is a drawing that shows how the parts of a board are connected, with symbols and lines.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is your map in the lab. It tells you what should be on each pin before you measure.

**Step by step**

1. Find the part by its name, such as U1.
2. Follow a line from its pin.
3. See where it goes and which parts are on the way.
4. Find a place on the board where you can measure it.

**Example in the lab *(made up for teaching)***

A chip has no clock. The schematic shows a small resistor between the clock source and the chip. It is missing from the board.

</details>

### What is a power rail?

**Answer.** A power rail is one supply voltage on a board, such as 3.3 V or 0.8 V. A large chip needs many.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Most dead boards have a rail that is missing, wrong or late. That is why it is checked first.

<figure class="svp-fig"><div class="fl"><span><span class="bx">12 V input</span></span><span><i aria-hidden="true">→</i><span class="bx">Main regulators</span></span><span><i aria-hidden="true">→</i><span class="bx">0.8 V core, 1.1 V memory</span></span><span><i aria-hidden="true">→</i><span class="bx">Quiet regulator for clocks</span></span></div><figcaption>Power on a board goes from one large supply to many small ones.</figcaption></figure>

**Step by step**

1. A regulator makes each rail.
2. Rails must come up in the right order.
3. Each must stay within a few percent of its value.

**Example in the lab *(made up for teaching)***

Four of five rails are correct, and one reads 0 V. Its regulator waits for an enable signal that never came, so the search moves there.

</details>

### What is a short circuit, and what is an open circuit?

**Answer.** A short is a connection that shouldn't be there. An open is a missing connection that should be there.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

They are the two most common board faults, and you look for them in different ways.

**Step by step**

1. A short often draws high current and gets hot.
2. An open carries no signal, and the far end is silent.
3. With power off, a meter shows near 0 ohms for a short and no connection for an open.

**Example in the lab *(made up for teaching)***

An infrared camera shows one tiny capacitor glowing hot. It is shorted inside, and removing it brings the rail back.

</details>

### What does a capacitor do on a board?

**Answer.** It stores a little charge close to a chip and gives it back when the chip suddenly needs more current.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It keeps the voltage steady during fast changes, when the regulator is too slow or too far away.

**Step by step**

1. The chip suddenly needs more current.
2. The nearest small capacitors supply it at once.
3. Larger ones follow.
4. The regulator catches up and refills them.

**Example in the lab *(made up for teaching)***

Half of the small capacitors were left off a board by mistake. The chip works when idle and crashes under load.

</details>

### What is impedance, in simple words?

**Answer.** Impedance is how much a path resists a changing signal. For fast signals, every wire has one, often 50 ohms.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

When it changes along the way, part of the signal bounces back, like an echo.

**Step by step**

1. A fast signal travels along a trace.
2. At a narrow spot or a connector, the impedance changes.
3. Some of the signal returns and disturbs the bits behind it.

**Example in the lab *(made up for teaching)***

A trace is 50 ohms, except for 35 at one connector. The eye diagram is poor, and changing the connector fixes it.

</details>

### What is an evaluation board?

**Answer.** It is a board made for testing a chip, with extra connectors, switches and measuring points.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A product board is small and cheap. An evaluation board makes everything reachable, which saves time in debug.

**Step by step**

1. It gives the chip power, a clock and debug ports.
2. Jumpers let you change settings.
3. Test points let you measure each supply.

**Example in the lab *(made up for teaching)***

To test at low voltage, an engineer moves one jumper and connects a lab supply. On the product board, that would need soldering.

</details>

### How do you approach a schematic you have never seen?

**Answer.** Revision first, then the power tree, clocks, resets and straps. After that, the interface in question from pin to connector. I mark the test points as I go, so I leave with a measurement plan.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A schematic shows the electrical connections, not positions. The power tree shows which regulator feeds which rail. Straps are resistors that set modes at start-up.

Nearly every lab job uses schematics, and a calm method works for any of them.

**Step by step**

1. Is it the right version?
2. Where does power come from?
3. Which clocks and resets?
4. Then only the part that you need.
5. Mark where you can measure.

**Example in the lab *(made up for teaching)***

For a dead USB port, the engineer follows five pages and marks four test points. The third one shows no voltage.

</details>

### LDO or switching regulator?

**Answer.** A switcher is efficient, so it feeds high-current rails, but it has ripple. An LDO is quiet and simple but burns the voltage difference as heat. A common pattern is a switcher followed by an LDO for PLL and analog supplies.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A regulator turns one voltage into a stable lower one. A switcher turns on and off quickly and smooths the result. An LDO works like an adjustable resistor. PLLs dislike ripple, because it becomes jitter.

Every board has both, and knowing why helps you to debug noise.

**Step by step**

1. Switcher: wastes little, makes noise.
2. LDO: quiet, turns the rest into heat.
3. Use the first for large current and the second for sensitive parts.

**Example in the lab *(made up for teaching)***

From 1.8 to 1.2 V at 0.2 A, an LDO burns 0.12 W, which is fine. At 100 A it would burn 60 W.

</details>

### Astera Labs prefers Cadence or Altium skills. You haven't designed a board.

**Answer.** Be direct: "I haven't laid out boards. I use design files to find nets, lengths and test points." Say that only if it is true. Then offer an example of a fault found with a schematic. If you have none, read an open-hardware schematic first and say so.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Cadence and Altium are the programs used to draw schematics and board layouts. Reading a design to find a net or a test point is a different skill from laying one out, and is the one validation uses most.

A posting's "preferred" item isn't a must, so an honest answer costs little.

**Step by step**

1. Say no clearly.
2. Say how you use such files.
3. Give one example.
4. Show that you would learn.

**Example in the lab *(made up for teaching)***

Open the free schematic of a small computer board and find its power tree. After an evening you have a true example.

</details>

### What does DNP mean?

**Answer.** Do not populate: the part isn't fitted.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The pads are there, but they are left empty on purpose.

An empty place on a board can be right.

**Step by step**

1. The drawing shows a part.
2. DNP means: leave it out.
3. Look before you call it missing.

**Example in the lab *(made up for teaching)***

R112 is empty on all boards. The schematic says DNP, so there is no fault.

</details>

### `PERST_N` measures 0 V. Is the device in reset?

**Answer.** Yes, it's active low.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The `_N` means active low: low is on.

Reading this the wrong way round costs hours.

**Step by step**

1. `_N` at the end means "active when low".
2. 0 V is low.
3. So reset is on.

**Example in the lab *(made up for teaching)***

The card can't be found. `PERST_N` stays at 0 V, so the card never left reset.

</details>

## Medium

### Why does impedance matter on a trace?

**Answer.** When the edge is short compared with the trace delay, the signal is a travelling wave. Any change in impedance reflects part of it. Reflections close the eye and can cause double clocking.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Characteristic impedance is what a fast signal "sees" as it travels, commonly 50 Ω for one wire and 85 or 100 Ω for a pair. A change in it acts like an echo point.

At high speed a wire isn't just a wire, and this surprises many people.

**Step by step**

1. The signal travels like a wave.
2. If the path changes, part of it comes back.
3. This echo disturbs the next bits.
4. So keep the path even.

**Example in the lab *(made up for teaching)***

A trace goes from 50 to 42 ohms at one place. About 9% of the signal bounces back there.

</details>

### Why use several sizes of capacitor?

**Answer.** Each covers a range of frequency. Bulk parts hold energy but are slow. Small ceramics are fast but hold little. The overlap needs checking, since two types can form an anti-resonance peak.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A real capacitor also has a little inductance, so it works only up to a certain frequency. Small parts have less inductance. Anti-resonance is a peak in impedance between two types.

One size can't be both large and fast.

**Step by step**

1. Large: holds much, reacts slowly.
2. Small: holds little, reacts fast.
3. Use both.
4. Check the place where they meet.

**Example in the lab *(made up for teaching)***

Between 10 and 20 MHz, the two kinds work against each other and make a peak. A third size removes it.

</details>

### How do you measure ripple correctly?

**Answer.** At the output capacitor, with a tip-and-spring ground, a 20 MHz limit, and the right offset and scale. I also take a null reading with tip and ground on the same point. If that shows noise, it's my setup.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Ripple is the small repeating variation on a DC supply. A long ground lead picks up noise like an antenna. A null reading measures your own setup's noise.

A bad ripple measurement is one of the most common lab mistakes.

**Step by step**

1. Measure at the capacitor.
2. Use a very short ground.
3. Limit the scope to 20 MHz.
4. First measure "nothing", to see your own noise.

**Example in the lab *(made up for teaching)***

With a long ground it looks like 80 mV. With a short one it is 12. The rest was picked up from the air.

</details>

### What does a TDR show that a VNA doesn't?

**Answer.** Location, directly. A VNA shows loss across frequency, which tells you how bad the channel is. They hold related information, and a VNA can convert to the time domain. I use TDR to find a fault and S-parameters to judge the budget.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

TDR stands for time-domain reflectometry. It sends an edge and listens for echoes. The time of an echo gives the distance, and its size and direction show how the impedance changed.

They answer two different questions about the same path.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="A TDR trace. A step up means higher impedance, a short dip means extra capacitance. The time gives the place."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,84.0 24.3,84.0 27.0,84.0 29.3,84.0 31.6,84.0 34.3,84.0 36.6,84.0 38.9,84.0 41.6,84.0 43.9,84.0 46.2,84.0 48.9,84.0 51.2,84.0 53.5,84.0 56.2,84.0 58.5,84.0 60.8,84.0 63.5,84.0 65.8,84.0 68.1,84.0 70.8,84.0 73.1,84.0 75.4,84.0 78.1,84.0 80.4,84.0 82.7,84.0 85.4,84.0 87.7,84.0 90.0,84.0 92.7,84.0 95.0,84.0 97.3,84.0 100.0,84.2 102.3,84.3 104.6,85.0 107.3,86.6 109.6,89.9 111.9,95.5 114.6,103.2 116.9,111.4 119.2,117.4 121.9,119.0 124.2,115.5 126.5,108.2 129.2,100.0 131.5,93.0 133.8,88.3 136.5,85.8 138.8,84.6 141.1,84.2 143.8,84.0 146.1,84.0 148.4,84.0 151.1,84.0 153.4,84.0 155.7,84.0 158.4,84.0 160.7,84.0 163.0,84.0 165.7,84.0 168.0,84.0 170.3,84.0 173.0,84.0 175.3,84.0 177.6,84.0 180.3,84.0 182.6,84.0 184.9,84.0 187.6,84.0 189.9,84.0 192.2,84.0 194.9,84.0 197.2,84.0 199.5,84.0 202.2,84.0 204.5,84.0 206.8,84.0 209.5,84.0 211.8,84.0 214.1,84.0 216.8,84.0 219.1,84.0 221.4,84.0 224.1,84.0 226.4,84.0 228.7,84.0 231.4,84.0 233.7,84.0 236.0,84.0 238.7,84.0 241.0,84.0 243.3,84.0 246.0,29.6 248.3,29.6 250.6,29.6 253.3,29.6 255.6,29.6 257.9,29.6 260.6,29.6 262.9,29.6 265.2,29.6 267.9,29.6 270.2,29.6 272.5,29.6 275.2,29.6 277.5,29.6 279.8,29.6 282.5,29.6 284.8,29.6 287.1,29.6 289.8,29.6 292.1,29.6 294.4,29.6 297.1,29.6 299.4,29.6 301.7,29.6 304.4,29.6 306.7,29.6 309.0,29.6 311.7,29.6 314.0,29.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,84.0 243.9,84.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="30.759999999999998" y="72.80000000000001">50 Ω</text><text x="132.96" y="125.6">pad too wide</text><text x="191.35999999999999" y="20">open end</text><text x="314" y="181" text-anchor="end" class="q">Time, so distance →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Impedance →</text></g></svg><figcaption>A TDR trace. A step up means higher impedance, a short dip means extra capacitance. The time gives the place.</figcaption></figure>

**Step by step**

1. TDR: send a step and wait for echoes.
2. The time says where.
3. VNA: try each frequency.
4. The curve says how much is lost.

**Example in the lab *(made up for teaching)***

The VNA says that the path is bad. The TDR says that it is bad 43 mm from the connector.

</details>

### What does RBW do on a spectrum analyzer?

**Answer.** It is the width of the filter that sweeps across the band. Narrow separates close signals and lowers the noise floor by 10 dB per decade, but it takes longer. Sweeping too fast for the filter gives wrong amplitudes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

RBW means resolution bandwidth. The analyzer shows power at each frequency through a filter. A narrow filter lets in less noise, and a factor of ten in width is 10 dB.

The wrong setting can hide the very signal you want.

**Step by step**

1. Think of a window that slides over the frequencies.
2. A narrow one shows fine detail and less noise.
3. It also takes longer.

**Example in the lab *(made up for teaching)***

With 1 MHz there is one bump. With 10 kHz it becomes two signals, 100 kHz apart.

</details>

### A new board draws 3 A at 0.4 V on the core rail before reaching its target.

**Answer.** Stop and compare with a known-good board, because leakage on a large chip can look like a short. If it's abnormal, check part orientation, then use a low-voltage, current-limited supply and an infrared camera. Try a board without the chip to split board from silicon.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A bench supply in current-limit mode holds the current and lets the voltage fall, so 3 A at 0.4 V means it hit its limit. A short heats up, which an infrared camera can show. Large chips draw real current even when idle.

Turning the current up "to see what happens" destroys evidence and chips.

**Step by step**

1. Stop.
2. What does a good board draw at 0.4 V?
3. Is a part turned around?
4. Use a small current and a heat camera.
5. Try a board without the chip.

**Example in the lab *(made up for teaching)***

The camera shows one small hot capacitor. It is cracked, and without it the current is normal.

</details>

### The rail is 0.75 V at the regulator and 0.71 V at the chip.

**Answer.** That is 40 mV. At 200 A it means 0.2 mΩ in the path. First confirm I measured both at the same load and with a proper ground. Then check whether remote sense is connected at the load. It may also be a deliberate load line, so I check the regulator's settings before calling it a fault.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every path has a little resistance, and drop is current × resistance. Remote sense lets the regulator measure at the chip and correct for it. A load line is a planned drop as current rises.

At hundreds of amps, even thick copper loses voltage.

**Step by step**

1. 0.75 − 0.71 = 0.04 V.
2. ÷ 200 A = 0.2 mΩ.
3. Were both measured at the same moment?
4. Is the sense wire connected at the chip?

**Example in the lab *(made up for teaching)***

The sense wire was connected at the regulator. After it is moved to the chip, the chip gets 0.749 V.

</details>

### PCIe margin is worse on board revision B than on A.

**Answer.** Compare parts list, stackup and routing between revisions. Measure SDD21 and TDR on the same lane of both. If loss is the same, look at the reference clock and the rail noise. Swap chips to prove it's the board.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A stackup is the order and thickness of the board's layers, and it affects loss and impedance. SDD21 is the loss of a differential pair. Comparing two revisions leaves only their differences to check.

Two versions of the same board are a gift for comparing.

**Step by step**

1. What changed? Read both lists.
2. Measure the same lane on both.
3. Same loss? Look at clock and power.
4. Swap the chips to be sure.

**Example in the lab *(made up for teaching)***

Revision B uses a cheaper board material. The loss at 16 GHz is 5 dB higher.

</details>

### You are asked to review an evaluation board before layout. What do you ask for?

**Answer.** Sense and control on every rail, a clock input option, straps I can change without soldering, one lane with coax access, debug headers that work before firmware does, and a board ID. For each one I would name the debug hour it saves, since each costs area.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An evaluation board exists to be measured. Once it is made, missing test points can't easily be added. Coax access gives a clean connection for a scope or a VNA.

Changes are free before layout and expensive after it.

**Step by step**

1. What will I need to measure?
2. What will I need to change?
3. What if the firmware doesn't work?
4. Add these now.

**Example in the lab *(made up for teaching)***

A small header for the power bus costs 1 cm². Without it, each voltage change would need a soldering iron.

</details>

### The chip works in a socket but fails soldered down, or the reverse.

**Answer.** Socketed fails first is the usual case: extra inductance, loss and contact resistance. Reseat, clean, and check the pressure. If soldered fails, look at the solder joints, warpage, heat path and whether it's the same board revision. Compare rail noise at the same point in both.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A socket lets you change chips, but its pins are longer and less perfect than solder. Warpage is bending from heat that can open solder joints. Rail noise at the same point is a fair comparison.

The chip is the same, so the connection is the suspect.

**Step by step**

1. Socket: extra length and springs that wear.
2. Solder: cracks and bending.
3. Clean and press again.
4. Measure the supply at the same place in both.

**Example in the lab *(made up for teaching)***

After 400 uses, the socket's springs are worn. The chip works again in a new one.

</details>

### What is the target impedance for 1.0 V, 3% ripple and a 60 A step?

**Answer.** 0.5 mΩ (30 mV / 60 A).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

3% of 1.0 V is 30 mV.

It is target impedance in numbers.

**Step by step**

1. 3% of 1.0 V = 30 mV.
2. ÷ 60 A.
3. = 0.5 mΩ.

**Example in the lab *(made up for teaching)***

With a jump of 120 A it would be 0.25 mΩ.

</details>

### Is a short dip on a TDR capacitive or inductive?

**Answer.** Capacitive.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Extra capacitance lowers the impedance for a moment, and an inductive spot raises it.

The shape names the kind of fault.

**Step by step**

1. Down: extra capacitance, such as a big pad.
2. Up: extra inductance, such as a thin or long wire.

**Example in the lab *(made up for teaching)***

A test pad that is too large shows as a short dip.

</details>

### RBW goes from 1 MHz to 10 kHz. How far does the noise floor move?

**Answer.** Down by about 20 dB.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The formula is 10 × log10(100).

It lets you see small signals below the noise.

**Step by step**

1. 1 MHz to 10 kHz is 100 times narrower.
2. Each factor of 10 gives 10 dB.
3. So 20 dB.

**Example in the lab *(made up for teaching)***

A weak tone at −95 dBm appears only after the change.

</details>

### What does the 20 MHz limit hide?

**Answer.** Fast droop and switching spikes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The limit is right for ripple and wrong for fast events.

The same filter that helps for ripple hides fast problems.

**Step by step**

1. It removes everything above 20 MHz.
2. Fast dips are above that.
3. Turn it off to look for them.

**Example in the lab *(made up for teaching)***

With the limit on, the supply looks calm. Without it there is a 70 mV dip of 10 ns.

</details>

### Which board part is in series on every PCIe lane and can fail open?

**Answer.** The AC coupling capacitor.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It blocks DC. A cracked or missing one breaks that lane only.

A tiny part can take away a whole lane.

**Step by step**

1. Each lane has one in its path.
2. If it cracks, the lane is open.
3. The link goes down in width.

**Example in the lab *(made up for teaching)***

A x16 card comes up as x8. One capacitor on lane 12 is cracked.

</details>

### Which three swaps split chip, socket and board?

**Answer.** Same chip in another socket, another chip in the same socket, and a soldered board with the same test.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each swap changes one thing only.

Three quick swaps save days of argument.

**Step by step**

1. Same chip, other socket: is it the socket?
2. Other chip, same socket: is it the chip?
3. Soldered board: is it sockets in general?

**Example in the lab *(made up for teaching)***

The fault stays with the socket in both swaps. It is replaced, and nobody blames the chip.

</details>

## Advanced

### What does a via stub do, and how do you fix it?

**Answer.** It acts as an open branch and creates a notch where it is a quarter wavelength long. If that is near the signal's Nyquist frequency, the eye collapses. Fixes are back-drilling, routing on a deeper layer, or blind vias.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A via is a plated hole that joins layers. If the signal leaves halfway down, the rest of the hole is a stub. Back-drilling removes that unused part.

It is a classic board fault, and one that a picture explains well.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="S21: a smooth fall is normal. A sudden hole usually means a stub."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,16.8 27.0,17.9 31.6,19.0 36.6,20.2 41.6,21.3 46.2,22.4 51.2,23.5 56.2,24.6 60.8,25.8 65.8,26.9 70.8,28.0 75.4,29.1 80.4,30.2 85.4,31.4 90.0,32.5 95.0,33.6 100.0,34.7 104.6,35.8 109.6,37.0 114.6,38.1 119.2,39.2 124.2,40.3 129.2,41.4 133.8,42.6 138.8,43.7 143.8,44.8 148.4,45.9 153.4,47.0 158.4,48.2 163.0,49.3 168.0,50.4 173.0,51.5 177.6,52.6 182.6,53.8 187.6,54.9 192.2,56.0 197.2,57.1 202.2,58.2 206.8,59.4 211.8,60.5 216.8,61.6 221.4,62.7 226.4,63.8 231.4,65.0 236.0,66.1 241.0,67.2 246.0,68.3 250.6,69.4 255.6,70.6 260.6,71.7 265.2,72.8 270.2,73.9 275.2,75.0 279.8,76.2 284.8,77.3 289.8,78.4 294.4,79.5 299.4,80.6 304.4,81.8 309.0,82.9 314.0,84.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,16.8 25.2,17.6 28.4,18.2 31.6,19.0 34.8,19.8 38.4,20.5 41.6,21.3 44.8,22.1 48.0,22.7 51.2,23.5 54.4,24.3 57.6,25.0 60.8,25.8 64.0,26.6 67.6,27.2 70.8,28.0 74.0,28.8 77.2,29.4 80.4,30.2 83.6,31.0 86.8,31.7 90.0,32.5 93.2,33.3 96.8,33.9 100.0,34.7 103.2,35.5 106.4,36.2 109.6,37.0 112.8,37.8 116.0,38.4 119.2,39.2 122.4,40.0 126.0,40.6 129.2,41.4 132.4,42.2 135.6,42.9 138.8,43.7 142.0,44.5 145.2,45.1 148.4,45.9 151.6,46.7 155.2,47.4 158.4,48.2 161.6,49.0 164.8,49.8 168.0,50.7 171.2,51.8 174.4,53.8 177.6,56.8 180.8,61.9 184.4,69.9 187.6,81.6 190.8,96.5 194.0,112.8 197.2,128.0 200.4,138.4 203.6,141.6 206.8,136.8 210.0,125.6 213.6,111.0 216.8,96.5 220.0,84.2 223.2,75.5 226.4,70.2 229.6,67.5 232.8,66.6 236.0,66.6 239.2,67.0 242.8,67.7 246.0,68.3 249.2,69.1 252.4,69.8 255.6,70.6 258.8,71.4 262.0,72.0 265.2,72.8 268.4,73.6 272.0,74.2 275.2,75.0 278.4,75.8 281.6,76.5 284.8,77.3 288.0,78.1 291.2,78.7 294.4,79.5 297.6,80.3 301.2,81.0 304.4,81.8 307.6,82.6 310.8,83.2 314.0,84.0" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="86.24" y="20">good path</text><text x="214.72" y="132">hole</text><text x="314" y="181" text-anchor="end" class="q">Frequency →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">What gets through →</text></g></svg><figcaption>S21: a smooth fall is normal. A sudden hole usually means a stub.</figcaption></figure>

**Step by step**

1. A via goes through the whole board.
2. The signal leaves halfway.
3. The rest is a dead end.
4. The wave goes in, comes back and cancels one frequency.

**Example in the lab *(made up for teaching)***

A 2.2 mm dead end removes the signal around 17 GHz, right where Gen5 needs it. Drilling it away brings it back.

</details>

### Explain target impedance.

**Answer.** It is the allowed voltage deviation divided by the current step. If the power network stays below it from DC up to the frequency where the package takes over, noise stays within limits. I check it with a model and then with a two-port VNA measurement.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Ohm's law for changing current: voltage change = current step × impedance. A power network has a different impedance at each frequency. Capacitors keep it low.

It turns "good power" into one number that can be checked.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The supply path must stay below the target at every frequency. The hump shows where capacitors are missing."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,130.1 25.2,130.2 28.4,130.4 31.6,130.6 34.8,130.6 38.4,130.7 41.6,130.9 44.8,130.9 48.0,131.0 51.2,131.2 54.4,131.2 57.6,131.4 60.8,131.4 64.0,131.5 67.6,131.5 70.8,131.7 74.0,131.7 77.2,131.7 80.4,131.8 83.6,131.8 86.8,131.8 90.0,131.8 93.2,132.0 96.8,132.0 100.0,132.0 103.2,132.0 106.4,132.0 109.6,132.0 112.8,132.0 116.0,132.0 119.2,131.8 122.4,131.7 126.0,131.5 129.2,131.4 132.4,130.9 135.6,130.2 138.8,129.3 142.0,128.0 145.2,126.2 148.4,123.8 151.6,120.8 155.2,117.0 158.4,112.5 161.6,107.2 164.8,101.6 168.0,95.7 171.2,89.9 174.4,84.6 177.6,80.3 180.8,77.1 184.4,75.4 187.6,75.4 190.8,77.0 194.0,80.0 197.2,84.2 200.4,89.1 203.6,94.6 206.8,100.2 210.0,105.3 213.6,109.9 216.8,113.9 220.0,117.1 223.2,119.7 226.4,121.6 229.6,122.9 232.8,123.7 236.0,124.0 239.2,124.2 242.8,124.2 246.0,124.0 249.2,123.8 252.4,123.5 255.6,123.2 258.8,122.7 262.0,122.4 265.2,121.9 268.4,121.6 272.0,121.1 275.2,120.6 278.4,120.3 281.6,119.8 284.8,119.4 288.0,118.9 291.2,118.4 294.4,117.9 297.6,117.4 301.2,116.8 304.4,116.3 307.6,115.8 310.8,115.4 314.0,114.7" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,93.6 314.0,93.6" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="30.759999999999998" y="84">target</text><text x="203.04" y="64.8">too high</text><text x="314" y="181" text-anchor="end" class="q">Frequency →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Impedance →</text></g></svg><figcaption>The supply path must stay below the target at every frequency. The hump shows where capacitors are missing.</figcaption></figure>

**Step by step**

1. How far may the voltage move?
2. How much can the current jump?
3. Divide.
4. The supply path must stay below that at all speeds.

**Example in the lab *(made up for teaching)***

30 mV ÷ 60 A = 0.5 mΩ. The measurement shows 0.9 at 2 MHz, so capacitors are added for that range.

</details>

### A 600 kHz tone appears on the PLL output.

**Answer.** Look for a source at 600 kHz, most likely a regulator. Change its frequency, or feed the PLL rail from a bench supply. If the tone moves or vanishes, it's coupling through the supply. Then measure ripple at the PLL pin and check the filter.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A tone near a clock's frequency is called a spur, and it shows up as periodic jitter. Regulators switch at hundreds of kHz. Moving the suspect's frequency is the cleanest proof.

It is the same trick again: a frequency is a fingerprint.

**Step by step**

1. What runs at 600 kHz?
2. Change it. Does the tone move?
3. Feed the sensitive part from another supply.
4. Does it vanish?

**Example in the lab *(made up for teaching)***

With a lab supply for the PLL, the tone is gone. A missing filter part is found on the board.

</details>

### A TDR shows ρ = −0.09 on a 50 Ω line. What impedance is that?

**Answer.** About 42 Ω.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Z = 50 × (1 − 0.09) / (1 + 0.09).

It turns a TDR reading into ohms.

**Step by step**

1. Z = 50 × (1 − 0.09) ÷ (1 + 0.09).
2. 50 × 0.91 ÷ 1.09.
3. About 42.

**Example in the lab *(made up for teaching)***

The dip is at the connector, where the pads are too wide.

</details>

### Above its self-resonance, what does a capacitor act like?

**Answer.** An inductor.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Its own small inductance takes over at high frequency.

Above a certain frequency, a capacitor stops helping.

**Step by step**

1. Its metal ends have a small inductance.
2. At high frequency that is all you see.

**Example in the lab *(made up for teaching)***

A 100 nF part helps up to about 20 MHz. Above that, others must do the work.

</details>
