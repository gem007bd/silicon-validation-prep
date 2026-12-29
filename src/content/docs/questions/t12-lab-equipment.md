---
title: "T12 questions \u2014 Lab equipment"
description: "34 interview questions on lab equipment, with answers."
sidebar:
  label: "T12 Lab equipment"
  order: 12
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**34 questions**, from the basics up. 11 of the 21 jobs ask for this topic. Study guide: [T12 — Lab equipment](../../topics/t12-lab-equipment/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is an oscilloscope?

**Answer.** An oscilloscope, or scope, draws a voltage over time on a screen.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It shows what a signal really does: its level, shape, timing and noise. It is the most used tool in a hardware lab.

**Step by step**

1. Touch the signal with a probe and connect its ground.
2. Set the voltage and time scales.
3. Set a trigger so that the picture starts at the right moment.
4. Measure what you see.

**Example in the lab *(made up for teaching)***

A supply should be steady at 0.80 V. The scope shows short dips to 0.72 V whenever the chip starts work, which a meter had not shown.

</details>

### What is a multimeter used for?

**Answer.** It measures steady voltage, current and resistance, and shows a number.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is quick and accurate for things that don't change. It can't show fast events.

**Step by step**

1. Choose what to measure.
2. Touch the two points.
3. Read the number and compare it with what the schematic says.

**Example in the lab *(made up for teaching)***

Before first power-on, an engineer measures 0.2 ohms from a supply to ground on a small board where 50 is normal. There is a short, and finding it now saves the chip.

</details>

### What is a power supply in the lab?

**Answer.** It is an instrument that gives a chosen voltage and limits the current.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It lets you test a chip at exact voltages and protects it if something is wrong.

**Step by step**

1. Set the voltage.
2. Set a current limit a little above what you expect.
3. Turn the output on and read the real current.
4. If it hits the limit, turn it off and look for the reason.

**Example in the lab *(made up for teaching)***

A new board should draw 0.5 A and the limit is 1 A. The supply stops at 1 A at once, so there is a fault, and nothing has burned.

</details>

### What is a trigger?

**Answer.** A trigger is the condition that tells an instrument when to capture, such as "when this signal goes above 1 V".

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Interesting events are rare and short. Without a trigger, you would almost never catch them.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The scope waits until the signal crosses the trigger level. It then shows what came before and after."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,64.8 27.0,60.0 31.6,65.8 36.6,69.4 41.6,63.0 46.2,60.5 51.2,67.4 56.2,68.5 60.8,61.4 65.8,61.6 70.8,68.8 75.4,67.2 80.4,60.5 85.4,63.2 90.0,69.4 95.0,65.4 100.0,60.0 104.6,65.1 109.6,69.6 114.6,63.7 119.2,60.3 124.2,66.9 129.2,69.0 133.8,61.9 138.8,61.3 143.8,68.3 148.4,68.0 153.4,61.8 158.4,66.2 163.0,79.0 168.0,87.2 173.0,97.0 177.6,116.0 182.6,127.2 187.6,115.8 192.2,97.1 197.2,87.5 202.2,78.9 206.8,66.1 211.8,61.9 216.8,68.2 221.4,68.2 226.4,61.1 231.4,62.1 236.0,69.0 241.0,66.7 246.0,60.2 250.6,63.8 255.6,69.6 260.6,64.8 265.2,60.0 270.2,65.6 275.2,69.4 279.8,63.0 284.8,60.5 289.8,67.4 294.4,68.6 299.4,61.6 304.4,61.6 309.0,68.6 314.0,67.2" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,96.8 314.0,96.8" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="27.84" y="111.19999999999999">trigger level</text><text x="197.2" y="125.6">the dip</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>The scope waits until the signal crosses the trigger level. It then shows what came before and after.</figcaption></figure>

**Step by step**

1. Decide what marks the event.
2. Set the trigger on it.
3. The instrument waits, records and keeps the data from just before too.

**Example in the lab *(made up for teaching)***

A chip resets by itself twice a day. The trigger is set on the reset signal, and in the morning the screen shows the supply dip that came just before.

</details>

### What is a logic analyzer, and how is it different from a scope?

**Answer.** A logic analyzer records many digital signals at once as 0 or 1. A scope shows a few signals with their real shape.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Use the scope to ask "is this signal healthy?" and the logic analyzer to ask "what happened in which order?"

**Step by step**

1. Connect many wires.
2. The analyzer compares each one with a threshold and stores 0 or 1.
3. It shows them together over time and can decode buses.

**Example in the lab *(made up for teaching)***

Sixteen control signals must rise in a set order at power-up. A logic analyzer shows them all, and one comes 2 ms too early.

</details>

### What is a probe, and why must you be careful with it?

**Answer.** A probe connects the instrument to the circuit. It also becomes part of the circuit and can change the signal.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bad probing creates problems that aren't there, or hides ones that are.

**Step by step**

1. Choose a probe that suits the speed.
2. Use the shortest ground connection you can.
3. Check it on a known signal first.
4. Ask if the circuit behaves differently when you touch it.

**Example in the lab *(made up for teaching)***

A signal shows ugly ringing. With a short ground spring in place of the long wire, the ringing is gone. It came from the probe.

</details>

### What is a protocol analyzer?

**Answer.** It is an instrument that listens to a link and shows the messages on it, such as PCIe packets, in readable form.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

When the signals are fine and the devices still don't work together, it shows who said what.

**Step by step**

1. Put it between the two devices.
2. It copies the traffic.
3. It decodes bits into packets and marks errors.
4. You read the conversation around the failure.

**Example in the lab *(made up for teaching)***

A card and a server disagree about speed. The analyzer shows that the card asked for a change and the server never answered.

</details>

### What does a probe do to the circuit?

**Answer.** It adds resistance, which matters at DC, and capacitance, which matters at speed. It slows edges and can shift timing. The ground lead adds inductance, which causes ringing. So I keep grounds short and check whether the behaviour changes when I probe.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every probe becomes part of the circuit. Impedance is resistance that depends on frequency, and a probe's falls as frequency rises. A long ground wire and the probe's capacitance form a circuit that rings.

You never see a circuit without changing it a little, so know how much.

**Step by step**

1. The probe hangs on the wire.
2. It draws a little current.
3. It adds a small capacitor, which slows edges.
4. A long ground wire makes ringing.

**Example in the lab *(made up for teaching)***

With a 15 cm ground lead the clock seems to ring by 0.8 V. With a short spring it is 0.1.

</details>

### Sample rate or bandwidth: what is the difference?

**Answer.** Bandwidth is an analog limit at the front end. Sample rate is how often the result is digitized. Too little bandwidth rounds the signal. Too low a rate creates aliases. You need both, plus enough memory to hold the rate for the time you want.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A scope measures voltage at separate moments and joins the dots. Aliasing is when samples are too far apart and a fast signal appears as a slow one. Memory divided by sample rate gives the capture time.

People mix up the two numbers on a scope's front panel.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Too few samples: the dots are correct, and the slow wave that they draw is false."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,84.0 22.9,72.6 24.0,61.6 24.9,51.4 25.8,42.4 27.0,34.9 27.8,29.0 28.7,25.1 29.9,23.4 30.8,23.7 31.6,26.2 32.8,30.7 33.7,37.1 34.6,45.3 35.7,54.7 36.6,65.3 37.5,76.3 38.6,87.8 39.5,99.2 40.4,109.9 41.6,119.7 42.4,128.3 43.3,135.4 44.5,140.5 45.4,143.7 46.2,144.8 47.4,143.7 48.3,140.5 49.2,135.4 50.3,128.3 51.2,119.7 52.1,109.9 53.2,99.2 54.1,87.8 55.0,76.3 56.2,65.3 57.0,54.7 57.9,45.3 59.1,37.1 60.0,30.7 60.8,26.2 62.0,23.7 62.9,23.4 63.8,25.1 64.9,29.0 65.8,34.9 66.7,42.4 67.8,51.4 68.7,61.6 69.6,72.6 70.8,84.0 71.6,95.4 72.5,106.4 73.7,116.6 74.6,125.6 75.4,133.1 76.6,139.0 77.5,142.9 78.4,144.6 79.5,144.3 80.4,141.8 81.3,137.3 82.4,130.9 83.3,122.7 84.2,113.3 85.4,102.7 86.2,91.7 87.1,80.2 88.3,68.8 89.2,58.1 90.0,48.3 91.2,39.7 92.1,32.6 93.0,27.5 94.1,24.3 95.0,23.2 95.9,24.3 97.0,27.5 97.9,32.6 98.8,39.7 100.0,48.3 100.8,58.1 101.7,68.8 102.9,80.2 103.8,91.7 104.6,102.7 105.8,113.3 106.7,122.7 107.6,130.9 108.7,137.3 109.6,141.8 110.5,144.3 111.6,144.6 112.5,142.9 113.4,139.0 114.6,133.1 115.4,125.6 116.3,116.6 117.5,106.4 118.4,95.4 119.2,84.0 120.4,72.6 121.3,61.6 122.2,51.4 123.3,42.4 124.2,34.9 125.1,29.0 126.2,25.1 127.1,23.4 128.0,23.7 129.2,26.2 130.0,30.7 130.9,37.1 132.1,45.3 133.0,54.7 133.8,65.3 135.0,76.3 135.9,87.8 136.8,99.2 137.9,109.9 138.8,119.7 139.7,128.3 140.8,135.4 141.7,140.5 142.6,143.7 143.8,144.8 144.6,143.7 145.5,140.5 146.7,135.4 147.6,128.3 148.4,119.7 149.6,109.9 150.5,99.2 151.4,87.8 152.5,76.3 153.4,65.3 154.3,54.7 155.4,45.3 156.3,37.1 157.2,30.7 158.4,26.2 159.2,23.7 160.1,23.4 161.3,25.1 162.2,29.0 163.0,34.9 164.2,42.4 165.1,51.4 166.0,61.6 167.1,72.6 168.0,84.0 168.9,95.4 170.0,106.4 170.9,116.6 171.8,125.6 173.0,133.1 173.8,139.0 174.7,142.9 175.9,144.6 176.8,144.3 177.6,141.8 178.8,137.3 179.7,130.9 180.6,122.7 181.7,113.3 182.6,102.7 183.5,91.7 184.6,80.2 185.5,68.8 186.4,58.1 187.6,48.3 188.4,39.7 189.3,32.6 190.5,27.5 191.4,24.3 192.2,23.2 193.4,24.3 194.3,27.5 195.2,32.6 196.3,39.7 197.2,48.3 198.1,58.1 199.2,68.8 200.1,80.2 201.0,91.7 202.2,102.7 203.0,113.3 203.9,122.7 205.1,130.9 206.0,137.3 206.8,141.8 208.0,144.3 208.9,144.6 209.8,142.9 210.9,139.0 211.8,133.1 212.7,125.6 213.8,116.6 214.7,106.4 215.6,95.4 216.8,84.0 217.6,72.6 218.5,61.6 219.7,51.4 220.6,42.4 221.4,34.9 222.6,29.0 223.5,25.1 224.4,23.4 225.5,23.7 226.4,26.2 227.3,30.7 228.4,37.1 229.3,45.3 230.2,54.7 231.4,65.3 232.2,76.3 233.1,87.8 234.3,99.2 235.2,109.9 236.0,119.7 237.2,128.3 238.1,135.4 239.0,140.5 240.1,143.7 241.0,144.8 241.9,143.7 243.0,140.5 243.9,135.4 244.8,128.3 246.0,119.7 246.8,109.9 247.7,99.2 248.9,87.8 249.8,76.3 250.6,65.3 251.8,54.7 252.7,45.3 253.6,37.1 254.7,30.7 255.6,26.2 256.5,23.7 257.6,23.4 258.5,25.1 259.4,29.0 260.6,34.9 261.4,42.4 262.3,51.4 263.5,61.6 264.4,72.6 265.2,84.0 266.4,95.4 267.3,106.4 268.2,116.6 269.3,125.6 270.2,133.1 271.1,139.0 272.2,142.9 273.1,144.6 274.0,144.3 275.2,141.8 276.0,137.3 276.9,130.9 278.1,122.7 279.0,113.3 279.8,102.7 281.0,91.7 281.9,80.2 282.8,68.8 283.9,58.1 284.8,48.3 285.7,39.7 286.8,32.6 287.7,27.5 288.6,24.3 289.8,23.2 290.6,24.3 291.5,27.5 292.7,32.6 293.6,39.7 294.4,48.3 295.6,58.1 296.5,68.8 297.4,80.2 298.5,91.7 299.4,102.7 300.3,113.3 301.4,122.7 302.3,130.9 303.2,137.3 304.4,141.8 305.2,144.3 306.1,144.6 307.3,142.9 308.2,139.0 309.0,133.1 310.2,125.6 311.1,116.6 312.0,106.4 313.1,95.4 314.0,84.0" fill="none" stroke="var(--soft)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,84.0 51.2,119.7 80.4,141.8 109.6,141.8 138.8,119.7 168.0,84.0 197.2,48.3 226.4,26.2 255.6,26.2 284.8,48.3 314.0,84.0" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="22" cy="84" r="4" fill="var(--red)"/><circle cx="51.2" cy="119.68" r="4" fill="var(--red)"/><circle cx="80.4" cy="141.76" r="4" fill="var(--red)"/><circle cx="109.6" cy="141.76" r="4" fill="var(--red)"/><circle cx="138.8" cy="119.68" r="4" fill="var(--red)"/><circle cx="168" cy="84" r="4" fill="var(--red)"/><circle cx="197.2" cy="48.32000000000001" r="4" fill="var(--red)"/><circle cx="226.39999999999998" cy="26.24000000000001" r="4" fill="var(--red)"/><circle cx="255.60000000000002" cy="26.24000000000001" r="4" fill="var(--red)"/><circle cx="284.8" cy="48.32000000000001" r="4" fill="var(--red)"/><circle cx="314" cy="84" r="4" fill="var(--red)"/><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>Too few samples: the dots are correct, and the slow wave that they draw is false.</figcaption></figure>

**Step by step**

1. Bandwidth: how fast a change can get in.
2. Sample rate: how often it is written down.
3. Too few samples can draw a slow wave that isn't there.

**Example in the lab *(made up for teaching)***

A 900 MHz clock sampled at 1 GS/s shows up as a clean 100 MHz wave. It is false.

</details>

### When do you need a protocol analyzer instead of a scope?

**Answer.** When the signal is good but the conversation is wrong: a missing completion, wrong credits, or a link that keeps going back to Recovery. The scope shows whether bits are clean. The analyzer shows what they said.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A protocol analyzer decodes the bits into packets, commands and link states. Think of a phone call: the scope tells you if the line is clear, and the analyzer tells you what was said.

Using the wrong tool can cost a day.

**Step by step**

1. Are the bits clean? A scope tells you.
2. Is the conversation right? An analyzer tells you.
3. Choose by which one you doubt.

**Example in the lab *(made up for teaching)***

The eye looks good, and a read never finishes. The analyzer shows a reply with the wrong tag.

</details>

### The interviewer asks about a BERT, and you have never used one.

**Answer.** Say so in one sentence, then show the principle: what it does, how you would set a 95% confidence limit, and the nearest thing you have done. If you have measured BER another way, say exactly what generated and checked the pattern.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A BERT is a calibrated pattern source and error counter. The principle is the same as PRBS and loopback inside a chip. An honest gap followed by a clear method is a better answer than a vague claim.

Honesty and one clear idea are better than a bluff that breaks at the next question.

**Step by step**

1. "I haven't used one."
2. What it does, in one sentence.
3. How you would use it.
4. The nearest thing you have done.

**Example in the lab *(made up for teaching)***

"It sends a stressed pattern and counts errors. I'd start with a clean signal, prove that it counts errors, and then add stress."

</details>

### Which logic analyzer mode uses the chip's own clock?

**Answer.** State mode.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It shows what the receiver itself would have captured.

It shows what the receiving chip saw.

**Step by step**

1. Your circuit's clock arrives.
2. The analyzer writes down the data at that moment.

**Example in the lab *(made up for teaching)***

State mode shows one value for each clock, which is easy to compare with a log.

</details>

## Medium

### How do you choose scope bandwidth?

**Answer.** Start from the edge, not the clock rate. Bandwidth of the signal is about 0.35 divided by its rise time, and I want 3 to 5 times that from scope and probe together. For compliance work, the standard or its test procedure sets the bandwidth.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Rise time is how fast an edge goes from 10% to 90%. A scope with too little bandwidth rounds the edge off and shows a slower, smaller signal than the real one.

With too little bandwidth, the scope shows its own limit and not your signal.

**Step by step**

1. How fast is the edge? Say 100 ps.
2. 0.35 ÷ 100 ps = 3.5 GHz.
3. Times 3 to 5 gives 10 to 17 GHz.
4. Check the probe too.

**Example in the lab *(made up for teaching)***

A 100 ps edge looks like 364 ps on a 1 GHz scope. A 13 GHz scope shows about 104.

</details>

### When do you use state mode and when timing mode?

**Answer.** Timing mode for edges, glitches and the order of events between unrelated signals. State mode for what a synchronous receiver captured. If state mode shows wrong data while timing mode shows correct levels, suspect setup or hold.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A logic analyzer records many digital signals as 0 or 1. In timing mode it samples with its own clock. In state mode it samples with the clock of the system being tested.

Each shows a different truth, and the difference between them is the clue.

**Step by step**

1. Timing mode: the analyzer looks with its own clock.
2. State mode: it looks only at your circuit's clock edges.
3. Compare the two.

**Example in the lab *(made up for teaching)***

Timing mode shows 0x5A on the wires, and state mode shows 0x58. The data was still changing at the clock edge.

</details>

### What does a BERT give you that built-in PRBS doesn't?

**Answer.** Calibrated stress. It can add known jitter, noise and loss, so you find the receiver's margin and can compare with a specification. Built-in PRBS is free, runs on every lane at once, and works in the final system.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

BERT means bit error rate tester. It sends a known pattern, reads it back and counts wrong bits. Built-in PRBS is a small version of the same thing inside the chip.

It decides when a free test is enough and when you need the big box.

**Step by step**

1. Built in: sends a pattern and counts errors.
2. BERT: does this too, and makes the signal bad by a known amount.
3. So it shows the limit and not only a pass.

**Example in the lab *(made up for teaching)***

PRBS passes on all lanes. The BERT adds jitter until it fails at 0.35 UI, and the standard asks for 0.30, so there is some room.

</details>

### How do you read S21 and S11 for a channel?

**Answer.** S21 in dB is loss against frequency. I look at the value at Nyquist and at whether it falls smoothly. A sharp notch suggests a stub or resonance. High S11 means impedance mismatch, and evenly spaced ripples mean two reflections at a fixed distance.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

dB is a ratio on a log scale: −6 dB is half the voltage and −20 dB is a tenth. Nyquist is half the symbol rate. A via stub is an unused piece of a plated hole that reflects one frequency strongly.

A quick look at these two curves tells you if a path is good.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="S21: a smooth fall is normal. A sudden hole usually means a stub."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,16.8 27.0,17.9 31.6,19.0 36.6,20.2 41.6,21.3 46.2,22.4 51.2,23.5 56.2,24.6 60.8,25.8 65.8,26.9 70.8,28.0 75.4,29.1 80.4,30.2 85.4,31.4 90.0,32.5 95.0,33.6 100.0,34.7 104.6,35.8 109.6,37.0 114.6,38.1 119.2,39.2 124.2,40.3 129.2,41.4 133.8,42.6 138.8,43.7 143.8,44.8 148.4,45.9 153.4,47.0 158.4,48.2 163.0,49.3 168.0,50.4 173.0,51.5 177.6,52.6 182.6,53.8 187.6,54.9 192.2,56.0 197.2,57.1 202.2,58.2 206.8,59.4 211.8,60.5 216.8,61.6 221.4,62.7 226.4,63.8 231.4,65.0 236.0,66.1 241.0,67.2 246.0,68.3 250.6,69.4 255.6,70.6 260.6,71.7 265.2,72.8 270.2,73.9 275.2,75.0 279.8,76.2 284.8,77.3 289.8,78.4 294.4,79.5 299.4,80.6 304.4,81.8 309.0,82.9 314.0,84.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,16.8 25.2,17.6 28.4,18.2 31.6,19.0 34.8,19.8 38.4,20.5 41.6,21.3 44.8,22.1 48.0,22.7 51.2,23.5 54.4,24.3 57.6,25.0 60.8,25.8 64.0,26.6 67.6,27.2 70.8,28.0 74.0,28.8 77.2,29.4 80.4,30.2 83.6,31.0 86.8,31.7 90.0,32.5 93.2,33.3 96.8,33.9 100.0,34.7 103.2,35.5 106.4,36.2 109.6,37.0 112.8,37.8 116.0,38.4 119.2,39.2 122.4,40.0 126.0,40.6 129.2,41.4 132.4,42.2 135.6,42.9 138.8,43.7 142.0,44.5 145.2,45.1 148.4,45.9 151.6,46.7 155.2,47.4 158.4,48.2 161.6,49.0 164.8,49.8 168.0,50.7 171.2,51.8 174.4,53.8 177.6,56.8 180.8,61.9 184.4,69.9 187.6,81.6 190.8,96.5 194.0,112.8 197.2,128.0 200.4,138.4 203.6,141.6 206.8,136.8 210.0,125.6 213.6,111.0 216.8,96.5 220.0,84.2 223.2,75.5 226.4,70.2 229.6,67.5 232.8,66.6 236.0,66.6 239.2,67.0 242.8,67.7 246.0,68.3 249.2,69.1 252.4,69.8 255.6,70.6 258.8,71.4 262.0,72.0 265.2,72.8 268.4,73.6 272.0,74.2 275.2,75.0 278.4,75.8 281.6,76.5 284.8,77.3 288.0,78.1 291.2,78.7 294.4,79.5 297.6,80.3 301.2,81.0 304.4,81.8 307.6,82.6 310.8,83.2 314.0,84.0" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="86.24" y="20">good path</text><text x="214.72" y="132">hole</text><text x="314" y="181" text-anchor="end" class="q">Frequency →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">What gets through →</text></g></svg><figcaption>S21: a smooth fall is normal. A sudden hole usually means a stub.</figcaption></figure>

**Step by step**

1. S21: what gets through.
2. Smooth and falling: normal.
3. A sudden hole: a stub.
4. S11: what bounces back.
5. Even ripples: two bounces at a fixed distance.

**Example in the lab *(made up for teaching)***

There is a hole at 14 GHz. A via with 2.5 mm of unused length would do that, and the board has one.

</details>

### How do you measure 1 mΩ or a 0.1 A idle current accurately?

**Answer.** For small resistance, use a four-wire connection so lead resistance drops out, and reverse the current to cancel thermal offsets. For small current, choose a shunt big enough for the meter but small enough not to starve the load, and measure at the load.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Ohm's law: 10 A through 1 mΩ gives only 10 mV, and test leads can add more resistance than that. Four-wire measurement uses one pair for current and another for voltage, so the leads drop out.

Small values hide behind the resistance of your own wires.

**Step by step**

1. Two wires carry the current.
2. Two others measure the voltage at the part.
3. No current flows in those, so nothing is lost.
4. Reverse the current and average.

**Example in the lab *(made up for teaching)***

A 1 mΩ resistor reads 48 mΩ with two wires and 1.02 with four.

</details>

### You see ringing on a clock. How do you prove it is real and not the probe?

**Answer.** Shorten the ground first. If the ringing changes with the lead, it is the measurement. Calculate the resonance: 200 nH with 9.5 pF is about 115 MHz, so ringing near there is suspicious. Then use a different kind of probe at the receiver pins. What stays the same across probes is real.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Ringing is a decaying wave after an edge, caused by inductance and capacitance together. The resonant frequency is 1/(2π√LC). A long ground lead adds enough inductance to create ringing that isn't in the circuit.

Many "problems" are made by the probe, and showing that you check wins trust.

**Step by step**

1. Make the ground wire shorter.
2. Did the ringing change? Then it is the probe.
3. Calculate where the probe itself would ring.
4. Try another kind of probe.

**Example in the lab *(made up for teaching)***

The ringing at 115 MHz disappears with a short ground. A smaller one at 340 MHz stays, and that one is real.

</details>

### You have one scope and an error once an hour.

**Answer.** Make the chip tell the scope. Have firmware raise a GPIO at the first error and trigger on it, with most of the memory before the trigger. Use segmented memory to keep many events. Log temperature and rail voltage beside it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A trigger tells the scope when to capture. Pre-trigger memory shows what happened before the event, which is where the cause is. Segmented memory stores many short captures and skips the time between.

You can't watch a screen for an hour, so let the chip call you.

**Step by step**

1. Firmware raises a pin when it sees the error.
2. The scope waits for that pin.
3. It keeps what happened before.
4. Repeat for many events.

**Example in the lab *(made up for teaching)***

After six hours there are five captures. All show the same small dip 2 µs before the error.

</details>

### One lane has a BER of 1E-9 and the others are clean.

**Answer.** Swap the lane's cable or channel with a good lane. If it moves, it's the path: inspect, clean, then measure with a VNA or TDR. If it stays, it's the transmitter or receiver: compare equalizer settings, then look at the transmitter eye.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Lanes of one link share a design, so a single bad lane is a comparison built in. Moving one thing at a time shows if the fault belongs to the path or to the chip.

It is the standard first question for a bad lane, and one swap answers half of it.

**Step by step**

1. Swap the cable with a good lane's.
2. The errors move: the cable.
3. They stay: the chip or board.
4. Look there next.

**Example in the lab *(made up for teaching)***

The errors move with the cable. Under a microscope there is dust in the connector, and after cleaning the lane is clean.

</details>

### Your power number is 6% higher than another team's.

**Answer.** First compare definitions: which rails, before or after the regulator, what workload, what averaging, what temperature. Then put one board on both setups. Regulator loss is often the answer, because measuring at the regulator input includes it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Power depends on where it is measured. A regulator converts 12 V to under 1 V and wastes some as heat, so its input power is higher than its output. Averaging time and temperature change the number too.

Two honest teams can get two numbers, and it is usually about what each one included.

**Step by step**

1. Where did each of you measure?
2. What was running?
3. How hot was it?
4. Measure one board on both setups.

**Example in the lab *(made up for teaching)***

One team measures at the 12 V input and the other at the chip. The regulator loses 6% as heat, and that is the difference.

</details>

### What rise time does a 7 GHz scope have, roughly?

**Answer.** About 50 ps (0.35 / 7 GHz).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bandwidth times rise time is about 0.35 for a simple response.

No signal can look faster than this on that scope.

**Step by step**

1. 0.35 ÷ 7 GHz.
2. = 0.05 ns.
3. = 50 ps.

**Example in the lab *(made up for teaching)***

All edges look like 50 ps, on different boards. You are seeing the scope.

</details>

### A probe has 200 nH of ground inductance and 9.5 pF. Where does it ring?

**Answer.** About 115 MHz.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The formula is 1/(2π√LC). A short ground lead has less inductance.

Ringing near this value is suspicious.

**Step by step**

1. 1 ÷ (2π × √(L × C)).
2. L = 200 nH and C = 9.5 pF.
3. About 115 MHz.

**Example in the lab *(made up for teaching)***

A quarter of the wire length gives a quarter of L, and so twice the frequency.

</details>

### Which kind of scope needs a trigger tied to the data?

**Answer.** A sampling scope.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It builds the picture from many repeats, so they must line up.

It tells you when you need an extra clock cable.

**Step by step**

1. It takes one sample for each repeat.
2. So it must know when the pattern repeats.

**Example in the lab *(made up for teaching)***

With no clock connected, the screen shows only a cloud of dots.

</details>

### How many bits are needed for 1E-12 at 95% with zero errors?

**Answer.** 3E12.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The rule of three: 3 divided by the target error rate.

The same number is behind most link tests.

**Step by step**

1. 3 ÷ 10⁻¹².
2. = 3 × 10¹² bits.

**Example in the lab *(made up for teaching)***

At 10 Gb/s, that is five minutes.

</details>

### S21 is −20 dB. What fraction of the voltage arrives?

**Answer.** A tenth.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Voltage ratio is 10^(dB/20), so −20 dB is 0.1.

It turns decibels into something that you can picture.

**Step by step**

1. Every 20 dB is a factor of 10 in voltage.
2. −20 dB leaves one tenth.

**Example in the lab *(made up for teaching)***

800 mV goes in, and 80 mV comes out.

</details>

### What does SOLT stand for?

**Answer.** Short, open, load, thru.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

These four known standards remove the errors of the cables.

These are the known parts used to calibrate a VNA.

**Step by step**

1. Short: everything comes back upside down.
2. Open: everything comes back.
3. Load: nothing comes back.
4. Thru: straight across.

**Example in the lab *(made up for teaching)***

If one of them is dirty, all later measurements are wrong.

</details>

### What is the first thing to suspect when a passive cable shows gain?

**Answer.** The calibration.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A cable can't add energy, so the reference must be wrong.

A cable can't make a signal stronger.

**Step by step**

1. Gain from a passive part is impossible.
2. So the measurement is wrong.
3. Calibrate again.

**Example in the lab *(made up for teaching)***

The plot shows +0.8 dB. After a new calibration it shows −0.3.

</details>

### Why use separate sense wires on a shunt?

**Answer.** So the voltage drop in the current-carrying wires isn't included.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Almost no current flows in the sense wires, so they lose no voltage.

It is the same idea as the four-wire measurement.

**Step by step**

1. Large current drops voltage in its own wires.
2. Measure at the shunt with other wires.
3. Then you see only the shunt.

**Example in the lab *(made up for teaching)***

At 100 A, 0.2 mΩ of extra wire adds 20 mV and spoils the reading.

</details>

### Why might an infrared camera read a shiny lid wrong?

**Answer.** Low emissivity: it reflects its surroundings and radiates little itself.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The camera measures radiated heat, and shiny metal radiates poorly. A piece of matt tape helps.

A cool reading can hide a hot chip.

**Step by step**

1. Shiny metal acts like a mirror.
2. The camera sees the room in it.
3. Put on matt tape and measure again.

**Example in the lab *(made up for teaching)***

The lid reads 31 °C. With black tape it reads 74.

</details>

## Advanced

### Real-time scope or sampling scope for a 112G PAM4 transmitter?

**Answer.** Sampling scope for the clean transmitter eye, because its noise and jitter are lower and the pattern repeats. Real-time for a rare event, a burst or a link that won't stay up. A sampling scope needs a clock or clock recovery.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A real-time scope captures everything in one pass. A sampling scope takes one point per repeat and builds the picture slowly, so the signal must repeat. PAM4 levels are close together, so low noise matters.

Expensive tools have to be chosen by the question you ask.

**Step by step**

1. Clean, repeating signal, small details: sampling scope.
2. Something that happens once: real-time.
3. Is there a clock for the trigger?

**Example in the lab *(made up for teaching)***

A sampling scope measures the three eyes. For an error that comes twice an hour, only the real-time scope can catch it.

</details>

### Why calibrate a VNA, and what is de-embedding?

**Answer.** Cables and connectors have loss and reflections of their own. Calibration with known standards removes them up to the reference plane. De-embedding then subtracts a fixture that can't be calibrated out directly.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A VNA sends a known signal at each frequency and measures what passes and what returns. The reference plane is the point where the measurement starts, normally the end of the cable.

Otherwise you measure your cables and call it the board.

**Step by step**

1. Connect known parts and measure them.
2. The VNA learns what the cables add.
3. It takes that away.
4. If a fixture is left, subtract that too.

**Example in the lab *(made up for teaching)***

Without calibration a path shows 9 dB. With it, 6 dB. The cables were the other 3.

</details>

### The bug disappears when you attach the probe.

**Answer.** That is a clue. A few picofarads added delay or filtered noise, so suspect a race, a marginal edge or a floating node. Try a lower-capacitance probe, move to another point, or use internal trace. Then add a similar capacitor on purpose and see if it also "fixes" the bug.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A probe adds a few picofarads, which slows edges slightly. If that is enough to hide a bug, the bug is sensitive to small timing or noise changes. A floating node is a wire that nothing drives.

It feels like bad luck, and it is really a strong clue.

**Step by step**

1. The probe added a tiny capacitor.
2. That slowed or calmed something.
3. So the bug depends on speed or noise.
4. Add such a capacitor on purpose, to prove it.

**Example in the lab *(made up for teaching)***

A 5 pF capacitor has the same effect as the probe. The signal had been arriving too early, which is a hold problem.

</details>

### The analyzer shows a clean link, but the link fails without the analyzer.

**Answer.** Suspect the interposer. If it retimes the signal, it hides the loss. Compare in-chip margins with and without it. If they differ, stop using the analyzer for this bug, and use the LTSSM log and lane margining.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An interposer is a board that sits between card and slot to copy the traffic. Some regenerate the signal, which makes a weak link look strong. A measurement that changes the result must be checked.

The tool can repair the fault that you are hunting.

**Step by step**

1. The analyzer sits in the middle of the link.
2. It may clean the signal and send it on.
3. So each half is shorter and easier.
4. Without it, the full length is too much.

**Example in the lab *(made up for teaching)***

Margin is 15 steps with the analyzer and 3 without. The path is too long, and the tool was hiding it.

</details>
