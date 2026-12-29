---
title: "T13 questions \u2014 Power, heat and performance"
description: "34 interview questions on power, heat and performance, with answers."
sidebar:
  label: "T13 Power, heat and performance"
  order: 13
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**34 questions**, from the basics up. 14 of the 21 jobs ask for this topic. Study guide: [T13 — Power, thermal & performance validation](../../topics/t13-power-thermal-performance/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is power, and what is energy?

**Answer.** Power is how fast energy is used, in watts. Energy is the total used over time, in joules.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Power decides heat and cooling. Energy decides battery life and cost. A chip can be better in one and worse in the other.

**Step by step**

1. Power is voltage times current.
2. Energy is power times time.
3. A faster chip may use more power for a shorter time and less energy in total.

**Example in the lab *(made up for teaching)***

Chip A uses 100 W for 10 seconds, so 1,000 J. Chip B uses 60 W for 20 seconds, so 1,200 J. B looks gentler and costs more energy.

</details>

### Why do chips get hot, and why is it a problem?

**Answer.** Nearly all the electricity a chip uses becomes heat. Too much heat makes it slower, less reliable, and can damage it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Cooling limits how fast modern chips can run, so thermal testing is part of validation.

**Step by step**

1. Work makes transistors switch, and that makes heat.
2. Heat flows through the package to the cooler and into the air or water.
3. If heat arrives faster than it leaves, temperature rises.

**Example in the lab *(made up for teaching)***

A chip slows down after five minutes of work. The cooler wasn't pressed down evenly, and one corner reached the temperature limit.

</details>

### What is throttling?

**Answer.** Throttling is when a chip lowers its own speed to stay within a temperature, power or current limit.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It protects the chip. It also explains many "it got slower" reports that aren't bugs.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="When the temperature reaches the limit, the chip slows down to protect itself."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,135.2 27.0,127.4 31.6,120.2 36.6,113.3 41.6,107.0 46.2,101.3 51.2,96.0 56.2,90.9 60.8,86.4 65.8,82.1 70.8,78.1 75.4,74.4 80.4,71.0 85.4,67.8 90.0,65.0 95.0,62.2 100.0,59.7 104.6,57.3 109.6,55.2 114.6,53.1 119.2,51.4 124.2,49.6 129.2,48.0 133.8,46.6 138.8,45.1 143.8,43.8 148.4,42.7 153.4,41.6 158.4,40.6 163.0,39.7 168.0,39.2 173.0,39.2 177.6,39.2 182.6,39.2 187.6,39.2 192.2,39.2 197.2,39.2 202.2,39.2 206.8,39.2 211.8,39.2 216.8,39.2 221.4,39.2 226.4,39.2 231.4,39.2 236.0,39.2 241.0,39.2 246.0,39.2 250.6,39.2 255.6,39.2 260.6,39.2 265.2,39.2 270.2,39.2 275.2,39.2 279.8,39.2 284.8,39.2 289.8,39.2 294.4,39.2 299.4,39.2 304.4,39.2 309.0,39.2 314.0,39.2" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,74.4 165.1,74.4 173.8,100.0 314.0,100.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,36.0 314.0,36.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="30.759999999999998" y="26.400000000000006">limit</text><text x="97.92" y="61.599999999999994">temperature</text><text x="226.39999999999998" y="116">speed</text><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>When the temperature reaches the limit, the chip slows down to protect itself.</figcaption></figure>

**Step by step**

1. Sensors measure temperature and power.
2. A controller compares them with limits.
3. If one is too high, the clock is lowered.
4. When it falls again, the clock goes back up.

**Example in the lab *(made up for teaching)***

Speed drops from 1.8 to 1.4 GHz during a test. A status register says "power limit", so better cooling wouldn't help.

</details>

### What is a voltage regulator?

**Answer.** It is a circuit that turns a supply, such as 12 V, into the steady lower voltage a chip needs, such as 0.8 V.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Chips are very sensitive to voltage. A poor regulator causes failures that look like chip bugs.

**Step by step**

1. It measures its own output.
2. It compares it with the target.
3. It corrects many thousands of times a second.
4. Capacitors help while it reacts.

**Example in the lab *(made up for teaching)***

A chip crashes when a big job starts. The regulator needs 20 microseconds to react, and the voltage dips too far in that time.

</details>

### What is performance, and how is it measured?

**Answer.** Performance is how much useful work the chip does per second. It is measured by running a known piece of work and timing it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

"Fast" means nothing without saying at what. The test must be the same each time, or numbers can't be compared.

**Step by step**

1. Choose the work, such as one AI model.
2. Fix the conditions: clock, power limit, temperature, software.
3. Run several times.
4. Report the typical value and the spread.

**Example in the lab *(made up for teaching)***

Version 2 seems 5% faster. Five more runs show that the results vary by 6%, so the difference may be only chance.

</details>

### What is a bottleneck?

**Answer.** A bottleneck is the slowest part of a system. It limits the whole, however fast the other parts are.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Making any other part faster gives no gain. So you must find it before you try to improve anything.

**Step by step**

1. Measure how busy each part is.
2. Find the one that is always busy while others wait.
3. Improve it.
4. Measure again, because a new one appears.

**Example in the lab *(made up for teaching)***

A GPU waits half of the time. A faster GPU wouldn't help, because the disk can't load pictures quickly enough.

</details>

### What is leakage?

**Answer.** Leakage is current that flows through transistors even when they are switched off.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It wastes power when the chip is idle, and it grows quickly with heat. In large chips it can be a big part of the total.

**Step by step**

1. Real switches don't close perfectly.
2. Billions of tiny leaks add up.
3. Heat makes each leak larger, and leaks make more heat.

**Example in the lab *(made up for teaching)***

With all clocks stopped, a chip still draws 40 W at 85 °C and only 15 W at 25 °C. That is leakage, because nothing is switching.

</details>

### Where does a chip's power go?

**Answer.** Dynamic power, from switching, proportional to activity, capacitance, voltage squared and frequency. And leakage, which flows all the time and rises with voltage and temperature. Regulator loss and memory add to board power, so I always say where I measured.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Dynamic power is about activity × C × V² × f, used when signals switch. Leakage is current that flows through transistors that are supposed to be off. Hotter chips leak more.

You can't reduce power until you know which kind it is.

**Step by step**

1. Switching: each change of a bit uses energy.
2. Leakage: a little flows even when nothing happens.
3. More voltage raises both.
4. Heat raises the second.

**Example in the lab *(made up for teaching)***

A chip draws 300 W while working. With the clocks stopped it still draws 45 W, and that is leakage.

</details>

### In which order do you change voltage and frequency, and why?

**Answer.** Up: voltage, wait, then frequency. Down: frequency, then voltage. At no moment may the clock be faster than the present voltage supports, or timing paths fail.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Logic is slower at low voltage. A fast clock with a low voltage means data arrives too late. The wait matters because regulators need time, often microseconds, to reach the new level.

The wrong order can crash a chip in microseconds.

<figure class="svp-fig"><svg viewBox="0 0 320 72" role="img" aria-label="Going faster: voltage first. Going slower: clock first."><text x="0" y="22">Voltage</text><path d="M66 28H91.2V28H116.4V8H141.6V8H166.8V8H192V8H217.2V8H242.4V8H267.6V8H292.79999999999995V28H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="56">Clock</text><path d="M66 62H91.2V62H116.4V62H141.6V62H166.8V42H192V42H217.2V42H242.4V62H267.6V62H292.79999999999995V62H318" fill="none" stroke="var(--soft)" stroke-width="2"/></svg><figcaption>Going faster: voltage first. Going slower: clock first.</figcaption></figure>

**Step by step**

1. A faster clock needs more voltage.
2. So going up, voltage first.
3. Going down, slow the clock first.
4. The voltage is always enough.

**Example in the lab *(made up for teaching)***

A chip crashes only when it speeds up. The clock had been changed 5 µs before the voltage was there.

</details>

### Leadership wants one number for performance per watt.

**Answer.** Give one, with its conditions in the same sentence: workload, power boundary, clock setting, sample size. Offer the curve of performance against power as backup, because the best point depends on the limit they choose. Avoid quoting the single best run.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Performance per watt changes with clock speed: running slower is usually more efficient but does less work. A single number without its conditions can't be compared with anything.

Managers need short answers, and a number without conditions will be misused.

**Step by step**

1. Give one number.
2. Say for which program and at which power.
3. Say how many chips.
4. Offer the full curve.

**Example in the lab *(made up for teaching)***

"2.1 results per watt on this model, at 300 W for the whole card, average of 12 cards. At 250 W it would be 2.4."

</details>

### Which goes first when speeding up: voltage or frequency?

**Answer.** Voltage.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The higher speed needs the higher voltage to be there already.

The clock must never be faster than the voltage allows.

**Step by step**

1. Raise the voltage.
2. Wait.
3. Raise the clock.

**Example in the lab *(made up for teaching)***

A log shows both times. The voltage must always be first.

</details>

### 500 W, 0.06 °C/W, 30 °C coolant. What is the junction temperature?

**Answer.** 60 °C.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

30 + 500 × 0.06.

It is the basic heat sum, and you may be asked to do it aloud.

**Step by step**

1. 500 × 0.06 = 30.
2. Add the coolant: 30 + 30 = 60.

**Example in the lab *(made up for teaching)***

If the coolant is 45 °C, the chip is at 75.

</details>

## Medium

### Why does DVFS save so much?

**Answer.** Voltage can fall along with frequency, so dynamic power falls roughly with the cube. Energy per operation falls with about the square. Below some point it stops helping, because voltage can't drop further and leakage runs for longer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DVFS means dynamic voltage and frequency scaling. Power depends on voltage squared times frequency, so lowering both gives a cubic effect. The minimum voltage is where circuits, often SRAM, stop working.

It is the main way in which phones and data centers save energy.

<figure class="svp-fig"><div class="br"><span>Speed</span><i class="" style="width:100%"></i><span>80%</span><span>Voltage</span><i class="" style="width:100%"></i><span>80%</span><span>Power</span><i class="h" style="width:63.74999999999999%"></i><span>51%</span></div><figcaption>Switching power when speed and voltage both go down by 20%.</figcaption></figure>

**Step by step**

1. Power goes with voltage² × frequency.
2. A slower clock allows a lower voltage.
3. So all three factors go down.
4. A bit slower gives much less power.

**Example in the lab *(made up for teaching)***

With 20% less of both, 0.8 × 0.8 × 0.8 is 0.51. It uses half the power at 80% of the speed.

</details>

### What do phase margin and gain margin tell you?

**Answer.** How much extra delay, or extra gain, the loop can take before it oscillates. I look for at least 45° and around 10 dB, across input voltage, load and temperature, because margins move with all of them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A regulator is a feedback loop: it measures its output and corrects it. If the correction arrives too late, it pushes the wrong way and oscillates. Margins measure how far the loop is from that point.

A supply that rings can crash a chip even if its average voltage is perfect.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The voltage after a sudden load. Good margin settles at once, and poor margin rings."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,120.8 27.0,111.4 31.6,103.8 36.6,97.9 41.6,93.3 46.2,89.6 51.2,86.7 56.2,84.5 60.8,82.7 65.8,81.3 70.8,80.2 75.4,79.2 80.4,78.6 85.4,78.1 90.0,77.6 95.0,77.3 100.0,77.0 104.6,76.8 109.6,76.6 114.6,76.5 119.2,76.3 124.2,76.3 129.2,76.2 133.8,76.2 138.8,76.2 143.8,76.2 148.4,76.2 153.4,76.0 158.4,76.0 163.0,76.0 168.0,76.0 173.0,76.0 177.6,76.0 182.6,76.0 187.6,76.0 192.2,76.0 197.2,76.0 202.2,76.0 206.8,76.0 211.8,76.0 216.8,76.0 221.4,76.0 226.4,76.0 231.4,76.0 236.0,76.0 241.0,76.0 246.0,76.0 250.6,76.0 255.6,76.0 260.6,76.0 265.2,76.0 270.2,76.0 275.2,76.0 279.8,76.0 284.8,76.0 289.8,76.0 294.4,76.0 299.4,76.0 304.4,76.0 309.0,76.0 314.0,76.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,130.4 24.3,127.4 27.0,121.9 29.3,114.2 31.6,105.0 34.3,94.9 36.6,84.2 38.9,73.8 41.6,64.2 43.9,55.5 46.2,48.6 48.9,43.5 51.2,40.5 53.5,39.4 56.2,40.3 58.5,43.0 60.8,47.4 63.5,53.0 65.8,59.5 68.1,66.4 70.8,73.6 73.1,80.3 75.4,86.6 78.1,91.7 80.4,95.8 82.7,98.7 85.4,100.2 87.7,100.3 90.0,99.2 92.7,96.8 95.0,93.6 97.3,89.6 100.0,85.1 102.3,80.3 104.6,75.7 107.3,71.4 109.6,67.4 111.9,64.2 114.6,61.8 116.9,60.3 119.2,59.7 121.9,60.0 124.2,61.1 126.5,62.9 129.2,65.3 131.5,68.2 133.8,71.4 136.5,74.4 138.8,77.4 141.1,80.3 143.8,82.7 146.1,84.6 148.4,85.9 151.1,86.7 153.4,86.9 155.7,86.4 158.4,85.4 160.7,84.0 163.0,82.2 165.7,80.3 168.0,78.2 170.3,76.2 173.0,74.2 175.3,72.5 177.6,70.9 180.3,69.8 182.6,69.1 184.9,68.8 187.6,68.8 189.9,69.3 192.2,70.1 194.9,71.0 197.2,72.3 199.5,73.8 202.2,75.0 204.5,76.5 206.8,77.8 209.5,78.9 211.8,79.7 214.1,80.3 216.8,80.8 219.1,80.8 221.4,80.6 224.1,80.3 226.4,79.7 228.7,78.9 231.4,78.1 233.7,77.1 236.0,76.2 238.7,75.4 241.0,74.6 243.3,73.8 246.0,73.3 248.3,73.0 250.6,72.8 253.3,72.8 255.6,73.0 257.9,73.3 260.6,73.8 262.9,74.2 265.2,74.9 267.9,75.5 270.2,76.2 272.5,76.6 275.2,77.3 277.5,77.6 279.8,77.9 282.5,78.1 284.8,78.2 287.1,78.1 289.8,77.9 292.1,77.8 294.4,77.4 297.1,77.0 299.4,76.6 301.7,76.2 304.4,75.7 306.7,75.4 309.0,75.0 311.7,74.9 314.0,74.7" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="138.8" y="61.599999999999994"></text><text x="185.52" y="48.80000000000001">poor margin</text><text x="185.52" y="93.6">good margin</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>The voltage after a sudden load. Good margin settles at once, and poor margin rings.</figcaption></figure>

**Step by step**

1. The regulator watches its output and corrects it.
2. If the correction is late, it pushes the wrong way.
3. The margin says how much later it could be.
4. Less margin means more ringing.

**Example in the lab *(made up for teaching)***

With 60° the voltage settles at once. With 20° it swings eight times first.

</details>

### Why shouldn't you use θJA to predict junction temperature?

**Answer.** It is measured on a standard test board, and most of the heat leaves through that board. Your board, airflow and heat sink differ. Use θJC with a heat sink, ΨJT without one, or best, the on-die sensor.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Thermal resistance is temperature rise per watt. θJA is junction to air, θJC is junction to case, and ΨJT is junction to the top of the package. The junction is where the transistors are.

The wrong number can be off by tens of degrees.

**Step by step**

1. The value was measured on one test board.
2. Heat left through that board.
3. Your board is different.
4. So use the sensor on the chip.

**Example in the lab *(made up for teaching)***

The formula predicts 140 °C, and the sensor says 78. The real board has a large heat sink.

</details>

### Explain the roofline model.

**Answer.** Performance is limited by compute or by memory bandwidth times operations per byte. The ridge point is the least intensity that can reach peak. It tells you the right target for a kernel, so you don't chase a limit that isn't there.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Operational intensity is the number of calculations per byte moved. A graph of the limit has a slope (memory) and a flat part (compute), like a roof. Your program sits somewhere under it.

It tells you which limit to work on, and saves weeks.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Left of the corner, memory is the limit. Right of it, compute is."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,157.6 153.4,32.8 314.0,32.8" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="153.4,164.0 153.4,32.8" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="27.84" y="64.8">memory limit</text><text x="191.35999999999999" y="21.599999999999994">compute limit</text><text x="159.23999999999998" y="154.4">corner</text><text x="314" y="181" text-anchor="end" class="q">Operations for each byte →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Speed →</text></g></svg><figcaption>Left of the corner, memory is the limit. Right of it, compute is.</figcaption></figure>

**Step by step**

1. How much work for each byte?
2. Few operations: memory is the limit.
3. Many operations: compute is the limit.
4. The corner shows where it changes.

**Example in the lab *(made up for teaching)***

A program does 2 operations for each byte, and the corner is at 25. Faster maths units won't help, and faster memory will.

</details>

### How do you know a performance counter is right?

**Answer.** Test it with a kernel whose count I can work out by hand, at several sizes. Check it against an independent source, such as a trace or link traffic. Check overflow and multiplexing too.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Counters are designed by people and can be wrong or misread. Multiplexing means several events share one counter by taking turns, so the values are estimates. A known answer is the best check.

A wrong counter sends the whole team in the wrong direction.

**Step by step**

1. Write a small program with a known count.
2. Run it and read the counter.
3. Try several sizes.
4. Compare with another tool.

**Example in the lab *(made up for teaching)***

The program does 1,000,000 reads, and the counter says 2,000,000. It counts each read in two halves, so the description is corrected.

</details>

### Performance drops 15% after 20 minutes.

**Answer.** That time scale says heat. Plot clock, temperature, power and throttle reasons on one axis. If a thermal reason appears, look at the coolant, fan and interface material. If a power reason appears, leakage grew with heat and used up the budget. If neither, look at the workload itself.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Heat builds up over minutes, while electrical effects take microseconds. Throttling is the chip slowing itself to stay within a limit. The reason register usually says which limit was reached.

The time itself is a clue, because electricity is fast and heat is slow.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="When the temperature reaches the limit, the chip slows down to protect itself."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,135.2 27.0,127.4 31.6,120.2 36.6,113.3 41.6,107.0 46.2,101.3 51.2,96.0 56.2,90.9 60.8,86.4 65.8,82.1 70.8,78.1 75.4,74.4 80.4,71.0 85.4,67.8 90.0,65.0 95.0,62.2 100.0,59.7 104.6,57.3 109.6,55.2 114.6,53.1 119.2,51.4 124.2,49.6 129.2,48.0 133.8,46.6 138.8,45.1 143.8,43.8 148.4,42.7 153.4,41.6 158.4,40.6 163.0,39.7 168.0,39.2 173.0,39.2 177.6,39.2 182.6,39.2 187.6,39.2 192.2,39.2 197.2,39.2 202.2,39.2 206.8,39.2 211.8,39.2 216.8,39.2 221.4,39.2 226.4,39.2 231.4,39.2 236.0,39.2 241.0,39.2 246.0,39.2 250.6,39.2 255.6,39.2 260.6,39.2 265.2,39.2 270.2,39.2 275.2,39.2 279.8,39.2 284.8,39.2 289.8,39.2 294.4,39.2 299.4,39.2 304.4,39.2 309.0,39.2 314.0,39.2" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,74.4 165.1,74.4 173.8,100.0 314.0,100.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,36.0 314.0,36.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="30.759999999999998" y="26.400000000000006">limit</text><text x="97.92" y="61.599999999999994">temperature</text><text x="226.39999999999998" y="116">speed</text><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>When the temperature reaches the limit, the chip slows down to protect itself.</figcaption></figure>

**Step by step**

1. 20 minutes is the speed of heat.
2. Plot speed and temperature together.
3. Read why the chip slowed down.
4. Follow that reason.

**Example in the lab *(made up for teaching)***

At minute 19 the chip reaches 95 °C, and the log says "thermal limit". A fan had been set too slow.

</details>

### Ten accelerators, and one is 8% slower.

**Answer.** Compare clocks and throttle reasons at the same moment. Swap its position. If the slowness stays in the slot, it's cooling or supply. If it moves with the card, look for higher leakage, poor thermal contact, or a memory or link downgrade.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Identical parts vary. A leakier part uses more power at the same speed, so it reaches the power limit sooner and slows down. Swapping positions separates the part from its place.

It is a swap test with ten parts to compare.

**Step by step**

1. Read clock and temperature on all ten.
2. Move the slow one to another slot.
3. Slow still? The card.
4. Fast now? The slot.

**Example in the lab *(made up for teaching)***

The card is fast in slot 3, and its old slot makes any card slow. Its air path was blocked by a cable.

</details>

### The regulator rings after a load step. What do you do?

**Answer.** Count the ringing frequency and compare it with the loop's crossover. Measure the loop if there is an injection point. Check that the output capacitors are the right part and keep their value under bias. Then adjust compensation and repeat at all corners, not only at the one that failed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Ringing after a step means the feedback loop has little margin. Compensation is the set of parts that shapes the loop. Ceramic capacitors lose capacitance when DC voltage is applied, which moves the loop.

It uses measurement, calculation and one careful change.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The voltage after a sudden load. Good margin settles at once, and poor margin rings."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,120.8 27.0,111.4 31.6,103.8 36.6,97.9 41.6,93.3 46.2,89.6 51.2,86.7 56.2,84.5 60.8,82.7 65.8,81.3 70.8,80.2 75.4,79.2 80.4,78.6 85.4,78.1 90.0,77.6 95.0,77.3 100.0,77.0 104.6,76.8 109.6,76.6 114.6,76.5 119.2,76.3 124.2,76.3 129.2,76.2 133.8,76.2 138.8,76.2 143.8,76.2 148.4,76.2 153.4,76.0 158.4,76.0 163.0,76.0 168.0,76.0 173.0,76.0 177.6,76.0 182.6,76.0 187.6,76.0 192.2,76.0 197.2,76.0 202.2,76.0 206.8,76.0 211.8,76.0 216.8,76.0 221.4,76.0 226.4,76.0 231.4,76.0 236.0,76.0 241.0,76.0 246.0,76.0 250.6,76.0 255.6,76.0 260.6,76.0 265.2,76.0 270.2,76.0 275.2,76.0 279.8,76.0 284.8,76.0 289.8,76.0 294.4,76.0 299.4,76.0 304.4,76.0 309.0,76.0 314.0,76.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,130.4 24.3,127.4 27.0,121.9 29.3,114.2 31.6,105.0 34.3,94.9 36.6,84.2 38.9,73.8 41.6,64.2 43.9,55.5 46.2,48.6 48.9,43.5 51.2,40.5 53.5,39.4 56.2,40.3 58.5,43.0 60.8,47.4 63.5,53.0 65.8,59.5 68.1,66.4 70.8,73.6 73.1,80.3 75.4,86.6 78.1,91.7 80.4,95.8 82.7,98.7 85.4,100.2 87.7,100.3 90.0,99.2 92.7,96.8 95.0,93.6 97.3,89.6 100.0,85.1 102.3,80.3 104.6,75.7 107.3,71.4 109.6,67.4 111.9,64.2 114.6,61.8 116.9,60.3 119.2,59.7 121.9,60.0 124.2,61.1 126.5,62.9 129.2,65.3 131.5,68.2 133.8,71.4 136.5,74.4 138.8,77.4 141.1,80.3 143.8,82.7 146.1,84.6 148.4,85.9 151.1,86.7 153.4,86.9 155.7,86.4 158.4,85.4 160.7,84.0 163.0,82.2 165.7,80.3 168.0,78.2 170.3,76.2 173.0,74.2 175.3,72.5 177.6,70.9 180.3,69.8 182.6,69.1 184.9,68.8 187.6,68.8 189.9,69.3 192.2,70.1 194.9,71.0 197.2,72.3 199.5,73.8 202.2,75.0 204.5,76.5 206.8,77.8 209.5,78.9 211.8,79.7 214.1,80.3 216.8,80.8 219.1,80.8 221.4,80.6 224.1,80.3 226.4,79.7 228.7,78.9 231.4,78.1 233.7,77.1 236.0,76.2 238.7,75.4 241.0,74.6 243.3,73.8 246.0,73.3 248.3,73.0 250.6,72.8 253.3,72.8 255.6,73.0 257.9,73.3 260.6,73.8 262.9,74.2 265.2,74.9 267.9,75.5 270.2,76.2 272.5,76.6 275.2,77.3 277.5,77.6 279.8,77.9 282.5,78.1 284.8,78.2 287.1,78.1 289.8,77.9 292.1,77.8 294.4,77.4 297.1,77.0 299.4,76.6 301.7,76.2 304.4,75.7 306.7,75.4 309.0,75.0 311.7,74.9 314.0,74.7" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="138.8" y="61.599999999999994"></text><text x="185.52" y="48.80000000000001">poor margin</text><text x="185.52" y="93.6">good margin</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>The voltage after a sudden load. Good margin settles at once, and poor margin rings.</figcaption></figure>

**Step by step**

1. Count the swings: how many per second?
2. Does that match the regulator's loop?
3. Are the right capacitors fitted?
4. Change one value and test everywhere.

**Example in the lab *(made up for teaching)***

The ringing is at 45 kHz. The capacitors are marked 47 µF and give 18 at this voltage, so the loop is no longer stable.

</details>

### Voltage falls 10% at the same frequency. How much does dynamic power fall?

**Answer.** About 19% (0.9² = 0.81).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Dynamic power follows voltage squared.

Voltage counts twice, so small steps matter.

**Step by step**

1. 0.9 × 0.9 = 0.81.
2. 100 − 81 = 19%.

**Example in the lab *(made up for teaching)***

200 W of switching power becomes 162 W.

</details>

### How do you isolate leakage on the bench?

**Answer.** Stop the clocks at fixed voltage and temperature, or extrapolate a frequency sweep to zero.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without switching, only leakage is left.

It gives one of the two parts of power directly.

**Step by step**

1. No clock means no switching.
2. What is left is leakage.
3. Keep the temperature the same.

**Example in the lab *(made up for teaching)***

It is 40 W at 50 °C and 75 W at 90 °C, which shows how strongly heat matters.

</details>

### Which droop can the regulator not help with?

**Answer.** The first.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is over in nanoseconds, and a regulator needs far longer to react.

It saves you from fixing the wrong part.

**Step by step**

1. The first dip takes nanoseconds.
2. The regulator needs microseconds.
3. It is over before it reacts.

**Example in the lab *(made up for teaching)***

A better regulator changes the third dip and not the first.

</details>

### What is the load-line drop at 200 A and 100 µΩ?

**Answer.** 20 mV.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Voltage drop is current times resistance.

At high current, tiny resistances matter.

**Step by step**

1. 200 A × 0.0001 Ω.
2. = 0.02 V.
3. = 20 mV.

**Example in the lab *(made up for teaching)***

On a 0.80 V supply, that is 2.5% lost on the way.

</details>

### What phase margin is a common minimum goal?

**Answer.** 45°.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Margin is the distance from the point where the loop oscillates.

It is the line between "settles" and "rings".

**Step by step**

1. More margin: calm.
2. Less than 45°: visible ringing.
3. 0°: it never stops.

**Example in the lab *(made up for teaching)***

A supply with 52° when cool has 38° when hot, so it needs a change.

</details>

### A chip has 50 TFLOPS and 2 TB/s. Where is its ridge?

**Answer.** 25 operations per byte.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

50 trillion operations per second divided by 2 trillion bytes per second.

It is the roofline corner in one division.

**Step by step**

1. 50 trillion operations.
2. ÷ 2 trillion bytes.
3. = 25 per byte.

**Example in the lab *(made up for teaching)***

A program with 10 is limited by memory, and one with 60 by compute.

</details>

### You lower the core clock by 20% and nothing changes. What does that rule out?

**Answer.** Core compute as the bottleneck.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The work must be waiting for something else, such as memory.

One knob can remove a suspect in five minutes.

**Step by step**

1. Make the core slower.
2. If the core were the limit, the program would slow down.
3. It didn't.

**Example in the lab *(made up for teaching)***

Then the memory clock is lowered by 20%, and the program slows by 18%. That is the limit.

</details>

## Advanced

### What are first, second and third droop?

**Answer.** Dips from resonances at the die, package and board, from fastest to slowest. The first is over in nanoseconds, so only on-die capacitance and circuits such as adaptive clocks help. The third can be improved with board capacitors and regulator tuning.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Wires and packages have inductance, which resists sudden changes in current. Capacitors supply the charge meanwhile. Each level (die, package, board) has its own capacitors and its own speed.

Each dip has its own cause, so each needs its own cure.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Work starts, and the voltage dips three times: chip, package, board. Each dip is slower than the one before. (Not to scale.)"><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,32.8 23.8,32.8 25.5,32.8 27.5,32.8 29.3,32.8 31.1,32.8 33.1,32.8 34.8,32.8 36.6,32.8 38.4,32.8 40.1,32.8 42.1,32.8 43.9,32.8 45.7,32.8 47.7,32.8 49.4,32.8 51.2,32.8 53.0,32.8 54.7,32.8 56.7,32.8 58.5,36.8 60.3,40.8 62.3,44.8 64.0,50.6 65.8,59.4 67.6,72.2 69.3,88.2 71.3,104.2 73.1,115.7 74.9,118.7 76.9,112.2 78.6,98.6 80.4,82.4 82.2,67.8 83.9,57.4 85.9,51.2 87.7,48.2 89.5,46.9 91.5,46.6 93.2,46.7 95.0,47.2 96.8,48.0 98.5,49.0 100.5,50.4 102.3,52.0 104.1,54.2 106.1,56.8 107.8,59.8 109.6,63.2 111.4,67.2 113.1,71.2 115.1,75.5 116.9,79.8 118.7,83.8 120.7,87.4 122.4,90.2 124.2,92.3 126.0,93.4 127.7,93.6 129.7,92.6 131.5,90.9 133.3,88.2 135.3,84.6 137.0,80.8 138.8,76.6 140.6,72.5 142.3,68.3 144.3,64.5 146.1,61.1 147.9,58.1 149.9,55.5 151.6,53.4 153.4,51.8 155.2,50.7 156.9,49.8 158.9,49.3 160.7,49.0 162.5,49.0 164.5,49.0 166.2,49.3 168.0,49.6 169.8,49.9 171.5,50.4 173.5,51.0 175.3,51.7 177.1,52.3 179.1,53.1 180.8,53.9 182.6,54.7 184.4,55.7 186.1,56.6 188.1,57.6 189.9,58.6 191.7,59.7 193.7,60.6 195.4,61.8 197.2,62.9 199.0,64.0 200.7,65.1 202.7,66.2 204.5,67.2 206.3,68.2 208.3,69.1 210.0,70.1 211.8,70.9 213.6,71.7 215.3,72.5 217.3,73.0 219.1,73.4 220.9,73.9 222.9,74.2 224.6,74.4 226.4,74.4 228.2,74.4 229.9,74.2 231.9,73.9 233.7,73.4 235.5,73.0 237.5,72.5 239.2,71.7 241.0,70.9 242.8,70.1 244.5,69.1 246.5,68.2 248.3,67.2 250.1,66.2 252.1,65.1 253.8,64.0 255.6,62.9 257.4,61.8 259.1,60.6 261.1,59.7 262.9,58.6 264.7,57.6 266.7,56.6 268.4,55.7 270.2,54.7 272.0,53.9 273.7,53.1 275.7,52.3 277.5,51.7 279.3,51.0 281.3,50.4 283.0,49.9 284.8,49.3 286.6,49.0 288.3,48.5 290.3,48.2 292.1,47.8 293.9,47.5 295.9,47.2 297.6,47.0 299.4,46.7 301.2,46.6 302.9,46.4 304.9,46.4 306.7,46.2 308.5,46.1 310.5,46.1 312.2,45.9 314.0,45.9" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,116.0 314.0,116.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="80.4" y="135.2">first</text><text x="118.36" y="106.4">second</text><text x="208.88" y="90.39999999999999">third</text><text x="179.68" y="151.2">below the line: too low</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>Work starts, and the voltage dips three times: chip, package, board. Each dip is slower than the one before. (Not to scale.)</figcaption></figure>

**Step by step**

1. The chip suddenly needs more current.
2. First, charge on the chip itself runs out, in nanoseconds.
3. Then the package.
4. Then the board, in microseconds.
5. Look at how fast the dip is, to know which one.

**Example in the lab *(made up for teaching)***

The dip lasts 8 ns. Extra capacitors on the board change nothing, because they are too far away and too slow.

</details>

### When would you use Nyquist instead of Bode?

**Answer.** When the Bode plot crosses 0 dB or 180° more than once, the simple margins can mislead. Nyquist shows directly whether the curve goes around −1 and how close it comes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A Bode plot shows gain and phase against frequency on two graphs. A Nyquist plot draws both as one curve. The point −1 is where a feedback loop would keep itself oscillating.

It appears in one job posting, so a short clear answer is enough.

**Step by step**

1. The Bode plot shows gain and delay on two graphs.
2. With one crossing it is easy to read.
3. With several it can mislead.
4. Nyquist shows one curve and the point that it must stay away from.

**Example in the lab *(made up for teaching)***

The Bode plot gives 50° at one crossing. Nyquist shows that the curve comes very close to −1 at another place.

</details>

### How do you validate a power cap?

**Answer.** Set several limits, run steady and bursty loads, and measure outside the chip. Check the average over the specified window, the overshoot and its duration, response time, stability, and that performance falls smoothly.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A power cap is a limit the chip enforces by lowering its clock. The control loop reacts after a delay, so short peaks can pass the limit. The limit is defined over a time window.

A cap protects the power supply of a whole rack, so it must really work.

**Step by step**

1. Set a limit.
2. Run steady work, then sudden work.
3. Measure from outside.
4. How far over, and for how long?
5. Does speed fall gently?

**Example in the lab *(made up for teaching)***

With a cap of 300 W, the average is 298. A burst reaches 410 W for 2 ms, and the rules allow only 1 ms.

</details>

### Silicon power is 12% above the pre-silicon estimate. How do you explain the gap?

**Answer.** First make it a fair comparison: same rail boundary, voltage at the die, temperature, workload and part type. Then split it: leakage with clocks stopped, clock tree, one block at a time. Each step either matches or shows the gap. Common real causes are missing clock gating, activity the model didn't have, and a leakier part.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Estimates multiply an assumed activity by known capacitance. Reality can differ in activity, voltage, temperature or the part itself. Clock gating stops the clock to idle logic to save power.

It checks whether you compare fairly and then split a problem.

**Step by step**

1. Same voltage, heat and program?
2. Measure with no clocks: leakage.
3. Clocks only.
4. One block at a time.
5. See where the gap begins.

**Example in the lab *(made up for teaching)***

Leakage matches. With clocks running and no work, it is 30 W more than planned. One large block's clock never stops.

</details>

### A model runs at 40% of the expected throughput.

**Answer.** Ask where "expected" comes from, and compute the roofline for its main kernels. Then the two-knob test: core clock, memory clock. If neither matters, look for gaps between kernels, host input and communication. If you have a real case, name the workload and the bottleneck.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A kernel is a small program that runs on the accelerator. Changing one clock at a time shows what the work depends on: if it slows with the core clock it is compute-bound, and with the memory clock it is memory-bound.

It shows whether you can tell a slow chip from a chip that is waiting.

<figure class="svp-fig"><svg viewBox="0 0 320 246" role="img" aria-label="One step of a job, split by what it was doing (made-up numbers). Waiting for input is the largest part, so fix that first."><text x="0" y="13">Compute</text><rect x="0" y="20" width="53" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="26.5" y="38" text-anchor="middle">22</text><text x="0" y="71">Memory</text><rect x="55" y="78" width="33" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="71.5" y="96" text-anchor="middle">14</text><text x="0" y="129">Network</text><rect x="90" y="136" width="20.5" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="100.25" y="154" text-anchor="middle">9</text><text x="0" y="187">Waiting</text><rect x="112.5" y="194" width="135.5" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="180.25" y="212" text-anchor="middle">55 ms</text><text x="0" y="240" class="q">Time in ms, left to right</text></svg><figcaption>One step of a job, split by what it was doing (made-up numbers). Waiting for input is the largest part, so fix that first.</figcaption></figure>

**Step by step**

1. Is the target realistic?
2. Slow the core: does it matter?
3. Slow the memory: does it matter?
4. Neither? Look for waiting.

**Example in the lab *(made up for teaching)***

Neither clock matters. The trace shows the chip idle 55% of the time, waiting for the computer to send data.

</details>

### A chip fails only when a big matrix job starts.

**Answer.** The start is a current step, so suspect droop. Raise voltage 20 to 30 mV: if it passes, that supports droop. Then ramp the activity slowly at the original voltage. If that passes too, it's strong evidence. Capture the rail at the on-die sense point, triggered on the start.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Thousands of units starting together make current jump within nanoseconds. The supply can't respond that quickly, so voltage dips and logic slows. A slow ramp removes the jump but keeps the same work.

A failure at the start of work is a classic sign of a supply dip.

**Step by step**

1. Give a bit more voltage. Passes?
2. Go back and start the work slowly. Passes too?
3. Two experiments agree.
4. Then show the dip on a scope.

**Example in the lab *(made up for teaching)***

Both pass. The scope shows 90 mV of dip for 60 ns at each start, and 55 is allowed.

</details>

### Why might a perf count be only an estimate?

**Answer.** The counters were shared by turns and the count was scaled up.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

There are more events than counters, so they take turns.

It warns you not to trust small differences.

**Step by step**

1. You ask for 12 counters, and the chip has 6.
2. They take turns.
3. The tool guesses the missing half.

**Example in the lab *(made up for teaching)***

Two runs differ by 7%. With only 4 counters they agree within 0.2%.

</details>
