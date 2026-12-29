---
title: "T11 questions \u2014 Memory: DDR and HBM"
description: "37 interview questions on memory: ddr and hbm, with answers."
sidebar:
  label: "T11 Memory: DDR and HBM"
  order: 11
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**37 questions**, from the basics up. 6 of the 21 jobs ask for this topic. Study guide: [T11 — Memory subsystems](../../topics/t11-memory-subsystems/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is DRAM?

**Answer.** DRAM is the main memory of computers. It stores each bit as a tiny electric charge.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is large and cheap for its size, but the charge leaks, so it needs constant care. That is what makes memory testing interesting.

**Step by step**

1. A charged cell means 1, and an empty one means 0.
2. Reading senses the charge, then writes it back.
3. Every cell is rewritten many times a second, which is called refresh.

**Example in the lab *(made up for teaching)***

With refresh turned off on purpose, a test finds wrong bits within seconds, and sooner when the chip is hot.

</details>

### What is the difference between SRAM and DRAM?

**Answer.** SRAM holds a bit in a small circuit, is fast and needs no refresh. DRAM holds it as charge, is slower and needs refresh, but fits far more in the same space.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

That is why caches use SRAM and main memory uses DRAM. Each also fails in its own way.

**Step by step**

1. SRAM needs about six transistors for a bit.
2. DRAM needs one transistor and one capacitor.
3. So SRAM costs more space and DRAM needs more care.

**Example in the lab *(made up for teaching)***

At low voltage, a chip's cache gives wrong bits while its DRAM is fine. SRAM cells are often the first to fail when voltage drops.

</details>

### What is DDR?

**Answer.** DDR means double data rate. It is the family of standard main memory, such as DDR4 and DDR5. It moves data on both the rising and the falling clock edge.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is the memory in almost every server and PC, so its controller must work with modules from many makers.

**Step by step**

1. The controller sends a command and an address.
2. The memory opens the right row.
3. Data moves in a burst, two transfers for each clock.

**Example in the lab *(made up for teaching)***

A board runs with one brand of module and fails with another. Both follow the standard, but one needs slightly different timing, which training should find.

</details>

### What is HBM?

**Answer.** HBM means high bandwidth memory. It is DRAM stacked in layers and placed right beside the processor in the same package.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AI chips need far more data per second than normal memory gives. HBM provides it with a very wide connection.

<figure class="svp-fig"><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">Base die<span>control and tests</span></div><div class="bx st">Silicon base (interposer)<span>1,024 data wires to the processor</span></div><figcaption>One HBM stack stands beside the processor. A thin silicon base joins them with very many short wires.</figcaption></figure>

**Step by step**

1. Several memory dies are stacked and joined by vertical wires.
2. The stack sits next to the processor on a base with very fine wiring.
3. Over a thousand data wires work at the same time.

**Example in the lab *(made up for teaching)***

An accelerator has six stacks. One stack gives 20% less speed than the rest. The engineer compares it with the others, because it can't be taken out and swapped.

</details>

### What is a memory controller?

**Answer.** It is the block in the processor that talks to memory. It turns reads and writes into the exact commands that DRAM understands.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DRAM has strict timing rules. The controller must obey them and still keep the memory busy.

**Step by step**

1. It receives requests from the chip.
2. It decides the best order.
3. It sends commands with the right waiting times.
4. It handles refresh and returns the data.

**Example in the lab *(made up for teaching)***

One wait time is set one clock too short. Most reads still work, and a few fail when hot. The rule was broken only slightly, so the failure is rare.

</details>

### What are banks, rows and columns?

**Answer.** They are how DRAM is organized. A bank is a large grid. A row is one line of the grid, and a column is a position in that line.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Reading from a row that is already open is fast. Changing rows is slow. Most memory speed questions come back to this.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Row</th><th>Col 0</th><th>Col 1</th><th>Col 2</th><th>Col 3</th></tr><tr><td>0</td><td></td><td></td><td></td><td></td></tr><tr><td>1, open</td><td class="hot">data</td><td class="hot">data</td><td class="hot">data</td><td class="hot">data</td></tr><tr><td>2</td><td></td><td></td><td></td><td></td></tr></table></div><figcaption>A bank is a table. Open one row first, then read any column in it.</figcaption></figure>

**Step by step**

1. Open the row you need (activate).
2. Read or write columns in it.
3. Close it (precharge) before opening another row in the same bank.
4. Other banks can work meanwhile.

**Example in the lab *(made up for teaching)***

A program that reads memory in order gets 90% of the top speed. One that jumps around gets 20%, because it keeps opening new rows.

</details>

### What is ECC?

**Answer.** ECC means error-correcting code. Extra bits are stored with the data so that a wrong bit can be found and repaired.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

With billions of memory cells, a few errors are certain. Servers must survive them.

**Step by step**

1. On a write, extra check bits are calculated and stored.
2. On a read, they are calculated again and compared.
3. A mismatch shows which bit is wrong, and it is flipped back.

**Example in the lab *(made up for teaching)***

A server runs for a month without a crash. Its log shows 400 corrected errors, all in one memory module, so that module is replaced before it fails badly.

</details>

### How do you test memory in a simple way?

**Answer.** Write known values to every address, read them back, and compare.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is the base of every memory test. More complex tests only change the patterns, the order and the conditions.

**Step by step**

1. Write a pattern, such as all zeros, then all ones.
2. Read back and compare.
3. Use address-based values to catch wrong addressing.
4. Repeat hot, cold and at low voltage.

**Example in the lab *(made up for teaching)***

All zeros and all ones pass. Writing each address's own number fails, because two addresses share one location. Only the last pattern could show it.

</details>

### Why does DRAM need refresh, and what does it cost?

**Answer.** Charge leaks from the capacitor. Each refresh rewrites rows, and the bank can't serve requests for tRFC. The cost is lost bandwidth and, more importantly, long waits for unlucky requests.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A DRAM cell stores a bit as charge on a tiny capacitor, and it leaks away. Every cell must be rewritten, normally within tens of milliseconds. tRFC is the time that one refresh command keeps the memory busy.

It is the D in DRAM, and it affects both speed and reliability.

<figure class="svp-fig"><svg viewBox="0 0 320 58" role="img" aria-label="Now and then a refresh blocks the bank, and a read has to wait."><text x="0" y="13">Bank</text><rect x="0" y="20" width="35.5" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="17.75" y="38" text-anchor="middle">read</text><rect x="43.75" y="20" width="35.5" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="61.5" y="38" text-anchor="middle">read</text><rect x="87.5" y="20" width="73" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="124" y="38" text-anchor="middle">refresh</text><rect x="168.75" y="20" width="35.5" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="186.5" y="38" text-anchor="middle">read</text><rect x="212.5" y="20" width="35.5" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="230.25" y="38" text-anchor="middle">read</text></svg><figcaption>Now and then a refresh blocks the bank, and a read has to wait.</figcaption></figure>

**Step by step**

1. A bit is a tiny charge.
2. The charge leaks away.
3. Read each row and write it back before it is lost.
4. While that happens, the bank is busy.

**Example in the lab *(made up for teaching)***

Most reads take 80 ns. A few take 400, because they arrived just after a refresh had started.

</details>

### How does HBM get so much bandwidth at a lower pin rate?

**Answer.** Width. It uses 1,024 or 2,048 data pins, which is possible because the interposer allows very fine, short wires. Short wires also need less energy per bit.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

HBM stacks DRAM dies on top of each other and sits next to the processor on an interposer, a base with very fine wiring. Bandwidth is width times pin rate, so a wide bus can run slowly and still win.

HBM is in almost every AI chip, so this is likely at those companies.

<figure class="svp-fig"><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">Base die<span>control and tests</span></div><div class="bx st">Silicon base (interposer)<span>1,024 data wires to the processor</span></div><figcaption>One HBM stack stands beside the processor. A thin silicon base joins them with very many short wires.</figcaption></figure>

**Step by step**

1. Speed = number of wires × speed of each.
2. A normal module has 64 data wires.
3. An HBM stack has 1,024 or more.
4. They are very short, because the stack sits beside the chip.

**Example in the lab *(made up for teaching)***

64 wires at 6.4 Gb/s give 51 GB/s. 1,024 wires at only 3.6 give 460.

</details>

### How would you explain JEDEC compliance work in two minutes?

**Answer.** Structure: which limits, how they were checked, at which corners, and one finding. For example: "Assertions checked each timing in simulation. On silicon, we stressed the limits with worst-case traffic and checked counters and data." Use only details from the real work.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

JEDEC writes the memory standards. Each timing parameter is a minimum or maximum time between commands. Compliance means showing that the controller never breaks them, even under the worst traffic.

Memory roles often ask for it, and a clear two-minute story is easy to prepare.

**Step by step**

1. Which limits?
2. How were they checked before silicon?
3. How on silicon?
4. What did you find?

**Example in the lab *(made up for teaching)***

A made-up answer in the right shape: "I checked 12 timing limits with assertions, and at two temperatures on silicon. One was missed after a refresh, and the setting was changed."

</details>

### How many subchannels does a DDR5 module have?

**Answer.** Two.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each is 32 bits wide, with its own commands.

It changes how you test a module, since each half works alone.

**Step by step**

1. One module has two halves.
2. Each is 32 data bits wide.
3. Each takes its own commands.

**Example in the lab *(made up for teaching)***

Errors in only one half point to that half's own wires.

</details>

### What is the peak bandwidth of a 1,024-bit stack at 6.4 Gb/s per pin?

**Answer.** About 819 GB/s.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

1,024 × 6.4 ÷ 8.

It is a quick sum that you may be asked to do aloud.

**Step by step**

1. 1,024 × 6.4 = 6,554 Gb/s.
2. ÷ 8 = 819 GB/s.

**Example in the lab *(made up for teaching)***

Six such stacks give about 4.9 TB/s.

</details>

### Why does refresh double at high temperature?

**Answer.** Cells leak faster when hot.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The charge must be rewritten before it is lost.

It explains why hot memory is slower memory.

**Step by step**

1. Heat makes the charge leak faster.
2. So refresh comes sooner.
3. There is less time for reads.

**Example in the lab *(made up for teaching)***

Bandwidth falls by about 4% above 85 °C.

</details>

### Why can't you probe an HBM interface?

**Answer.** The wires are inside the package and the bumps are only 20 to 25 µm wide.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

So you depend on test logic inside the chips.

It explains why HBM needs so many built-in tests.

**Step by step**

1. The wires are inside the package.
2. The contacts are thinner than a hair.
3. So the chip must test itself.

**Example in the lab *(made up for teaching)***

A built-in test finds a broken wire in stack 2 and moves the signal to a spare one.

</details>

## Medium

### Explain a row conflict.

**Answer.** The bank has a different row open. The controller must precharge, activate the new row and then read: tRP + tRCD + CL. It can cost two to three times a row hit.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A bank is a grid of cells that can have one row open at a time. Activate opens a row, and precharge closes it. A row hit reads from the open row and is much faster.

It explains why the same memory can feel fast or slow.

<figure class="svp-fig"><svg viewBox="0 0 320 130" role="img" aria-label="Reading a row that is open, and one that is not (about 15 ns for each part)."><text x="0" y="13">Right row open</text><rect x="0" y="20" width="81.33333333333333" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="40.666666666666664" y="38" text-anchor="middle">read</text><text x="0" y="71">Wrong row open</text><rect x="0" y="78" width="81.33333333333333" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="40.666666666666664" y="96" text-anchor="middle">close</text><rect x="83.33333333333333" y="78" width="81.33333333333333" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="124" y="96" text-anchor="middle">open</text><rect x="166.66666666666666" y="78" width="81.33333333333333" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="207.33333333333331" y="96" text-anchor="middle">read</text><text x="0" y="124" class="q">Time in ns, left to right</text></svg><figcaption>Reading a row that is open, and one that is not (about 15 ns for each part).</figcaption></figure>

**Step by step**

1. Right row open: read at once.
2. No row open: open it, then read.
3. Wrong row open: close it, open the right one, then read.

**Example in the lab *(made up for teaching)***

Reading in order hits the open row 95% of the time. Random reads hit it 5% of the time and take almost three times as long.

</details>

### What does DDR5 change that matters for validation?

**Answer.** Two subchannels mean two independent command streams to test. Burst length 16 changes the data patterns. On-die ECC hides array errors. Power management moves onto the module, so there is a new supply to check. Equalization in the DRAM adds more training.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DDR5 is the current main memory for servers and PCs. Burst length is how many transfers follow one command. ECC stores extra bits so that errors can be found and corrected.

A new version changes what you test, so linking feature to test is the skill they want.

**Step by step**

1. Take each change.
2. Ask what could now go wrong.
3. Name one test for it.

**Example in the lab *(made up for teaching)***

Power moved onto the module, so there is a new supply that can dip. A new test loads the module while its voltage is measured.

</details>

### What does memory training do?

*Also asked as:* What is memory training, and what does it look like when it goes wrong?

**Answer.** It sweeps delay and reference voltage so each group of signals is sampled in the middle of its eye. When it goes wrong, boot hangs at memory init, one byte lane always fails, or the part passes cold and fails hot.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A strobe is a timing signal sent with the data. Boards and chips differ slightly, so fixed settings would miss the middle of the eye. Vref is the voltage that separates a 0 from a 1.

When a system hangs early in boot, this step is a common place.

<figure class="svp-fig"><svg viewBox="0 0 320 70" role="img" aria-label="Training tries each delay step and marks what works. It then stands in the middle."><rect x="5" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="13.6875" y="40" text-anchor="middle" class="on">×</text><rect x="24.375" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="33.0625" y="40" text-anchor="middle" class="on">×</text><rect x="43.75" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="52.4375" y="40" text-anchor="middle" class="on">×</text><rect x="63.125" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="71.8125" y="40" text-anchor="middle" class="on">×</text><rect x="82.5" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="101.875" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="121.25" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="140.625" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="160" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="179.375" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="198.75" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="218.125" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="237.5" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="256.875" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="265.5625" y="40" text-anchor="middle" class="on">×</text><rect x="276.25" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="284.9375" y="40" text-anchor="middle" class="on">×</text><rect x="295.625" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="304.3125" y="40" text-anchor="middle" class="on">×</text><path d="M168.6875 20v30" stroke="var(--ink)" stroke-width="3"/><text x="168.6875" y="13" text-anchor="middle">chosen point</text><text x="5" y="64" class="q">early</text><text x="313" y="64" text-anchor="end" class="q">late</text></svg><figcaption>Training tries each delay step and marks what works. It then stands in the middle.</figcaption></figure>

**Step by step**

1. Send a known pattern.
2. Try many delays and voltages.
3. Mark which ones work.
4. Choose the middle.

**Example in the lab *(made up for teaching)***

Delays 14 to 34 work, so the chip picks 24. A lane where only 22 to 25 work is close to failing.

**Longer answer for the interview**

It adjusts delay and reference voltage so that each group of signals is sampled in the centre of its eye. It corrects for differences in board, package and silicon.

**Asked as "What is memory training, and what does it look like when it goes wrong?"**

The controller sweeps delays and reference voltages to centre each strobe in its data eye: command/address, write leveling, read gate, read and write data, Vref.

Failure signs: boot hangs at memory init, one byte lane always fails, passes cold but fails hot, or trained values sitting at the edge of their range. Compare trained values across units; an outlier is a clue even when it passes.

</details>

### How do on-die ECC and system ECC differ?

**Answer.** On-die ECC fixes single-bit array errors inside the DRAM and often doesn't report them. System ECC also covers the bus and gives you counts. Relying only on the second can hide a DRAM that is already correcting heavily.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

ECC means error-correcting code. The common kind fixes one wrong bit and detects two. Where the code sits decides what it protects: only the cells, or the wires as well.

It changes what a clean error log really means.

**Step by step**

1. On-die: the DRAM fixes itself, and usually nobody is told.
2. System: the controller checks what arrived, and counts.
3. So zero in the log can still hide a weak DRAM.

**Example in the lab *(made up for teaching)***

The log shows zero errors for a month. A special mode reveals that one DRAM had been fixing thousands a day.

</details>

### What is Vmin, and why does it matter on a large chip?

**Answer.** It's the lowest voltage at which all SRAM cells work. More cells means a weaker worst cell, so large chips have higher Vmin. That limits how much power you can save.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

SRAM is the fast memory used for caches and buffers. Every cell varies slightly. A big chip has billions, so the weakest one is further from average, and it sets the lowest safe voltage.

It decides how much power a chip can save.

**Step by step**

1. Lower the voltage step by step.
2. The weakest cell fails first.
3. More cells means that the weakest one is weaker.
4. That sets the limit for the whole chip.

**Example in the lab *(made up for teaching)***

A small test chip works down to 0.60 V. The large chip, with 100 times more memory, stops at 0.68.

</details>

### How do you calculate peak HBM bandwidth, and why don't you reach it?

**Answer.** Width × pin rate ÷ 8. For HBM2E, 1,024 × 3.6 ÷ 8 is about 460 GB/s. You lose some to refresh, row conflicts, read/write turnarounds and uneven channel use.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Divide by eight to change bits into bytes. Peak assumes a transfer on every clock. Turnaround is the pause when the bus changes from reading to writing.

Both the sum and the reasons are asked, and the reasons matter more.

**Step by step**

1. 1,024 wires × 3.6 Gb/s = 3,686 Gb/s.
2. ÷ 8 = 460 GB/s.
3. Take away refresh, wrong rows and changes between read and write.
4. 80 to 90% is a good real result.

**Example in the lab *(made up for teaching)***

A test reaches 405 GB/s, which is 88%. Another program gets 210, because it keeps changing rows.

</details>

### How does HBM2e differ from DDR5, and what does that change for validation?

**Answer.** HBM2e is very wide, runs in the package and can't be probed. DDR5 is narrower and faster per pin, and crosses a board and connector. So HBM relies on on-die tests, and DDR5 on signal integrity.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Both are DRAM, so cells, rows, banks and refresh work the same way. The difference is packaging: HBM is a stack beside the processor, and DDR5 sits on modules in slots.

Many AI and server chips use one or both, so be ready to compare them.

**Step by step**

1. HBM: very wide, very short, inside the package.
2. You can't probe it, so the chip tests itself.
3. DDR5: narrow, faster on each wire, over a board.
4. You can probe it, and the board matters.

**Example in the lab *(made up for teaching)***

A DDR5 lane is checked with a scope at the module. For an HBM lane, the engineer reads the built-in test and the training results.

**Longer answer for the interview**

| | HBM2e | DDR5 DIMM |
|---|---|---|
| Interface | Very wide: 1024 bits per stack, as 128-bit channels split into two 64-bit pseudo-channels ([source](https://www.synopsys.com/articles/hbm3-ip-dwtb.html)) | Narrow: two independent 32-bit subchannels, plus ECC on server DIMMs |
| Top rate per pin | About 3.6 Gb/s ([source](https://www.synopsys.com/articles/hbm3-ip-dwtb.html)) | Higher per pin |
| Connection | Interposer, inside the package | Board traces and a connector |

HBM signals can't easily be probed, so you depend on on-die test logic, training results and error counters. DDR5 can be probed with an interposer, but has harder signal integrity: the DRAM itself includes DFE. HBM also heats with the GPU beside it, so thermal conditions matter more.

</details>

### Does ECC make memory validation easier or harder?

**Answer.** Both. It protects users, and it can hide a weak part. So record corrected errors and test the ECC itself by injecting faults.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

ECC stores extra check bits so that a wrong bit can be corrected. Correction keeps the system running but also hides the fault. Counting corrections shows a problem while it is still harmless.

It shows that you don't take a clean result at face value.

**Step by step**

1. ECC repairs a bit, and the program sees good data.
2. Your test passes too.
3. So count the repairs.
4. Break a bit on purpose, to see that ECC works.

**Example in the lab *(made up for teaching)***

All tests pass on 20 parts. Part 14 has 6,000 repairs and the others under 5, so it is set aside.

**Longer answer for the interview**

Both. It protects users but can hide marginal behaviour. DDR5 on-die ECC corrects inside the DRAM, so the controller may never see the error. Record corrected-error counts as failures to explain, and test the ECC path itself by injecting errors.

</details>

### A single-bit error appears once every few hours.

*Also asked as:* a single-bit error appears once every few hours in a memory stress test. How do you classify it?

**Answer.** Log address, bit, data, temperature and time, then see what the errors share. The same cell means a weak cell. The same pin at many addresses means the interface. No pattern suggests soft errors, noise or a timing bug.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A soft error is a bit flipped by radiation, with no damage to the cell. Reading again separates two cases: if the second read is right, the read path was at fault. If it is still wrong, the stored value is bad.

Every error carries clues, and a few hours of good logging beats guessing.

**Step by step**

1. Write down address, bit, time and temperature.
2. Same place each time? A weak cell.
3. Same wire, many places? The connection.
4. Nothing in common? Noise or a random event.

**Example in the lab *(made up for teaching)***

Nine errors at nine addresses, all on bit 37. So it is one wire and not the storage.

**Longer answer for the interview**

Log address, bit, data, temperature and time. Same cell each time means a weak cell. Same pin at different addresses means the interface. Different places at a steady rate could be soft errors from radiation. Raise the rate with heat, patterns and margin, and check that the test program itself isn't at fault.

**Asked as "a single-bit error appears once every few hours in a memory stress test. How do you classify it?"**

Log address, data expected and read, bank, row, temperature and time. Then:
- **Same address or bit every time:** weak cell or a stuck path.
- **Same data bit, many addresses:** lane or PHY margin.
- **Same row neighbourhood:** disturbance or refresh.
- **Random:** supply noise, or a controller timing bug.

Read the address again. If it is now correct, the read path is suspect; if still wrong, the write or the cell is. Then vary voltage, temperature, frequency and refresh rate to see what moves the failure rate. Check whether ECC is hiding more errors than you see.

</details>

### Which three timings add up in a row conflict?

**Answer.** tRP, tRCD and CL.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Close the old row, open the new one, then wait for the data.

It is the slowest normal case, so it sets your expectation.

**Step by step**

1. Close the old row: tRP.
2. Open the new one: tRCD.
3. Read: CL.

**Example in the lab *(made up for teaching)***

With about 15 ns each, a wrong row costs 45 ns and a right one 15.

</details>

### Doubling the refresh rate removes the errors. What kind of fault is it?

**Answer.** Retention.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Cells were losing charge before they were refreshed.

One cheap experiment can name the kind of fault.

**Step by step**

1. Refresh more often.
2. Errors stop.
3. So the cells were losing charge too early.

**Example in the lab *(made up for teaching)***

At 95 °C, 40 errors an hour become zero with double refresh.

</details>

### Which ECC can hide errors from you?

**Answer.** On-die ECC.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It repairs errors inside the DRAM and often doesn't report them.

A clean log is not always a clean memory.

**Step by step**

1. The DRAM repairs a bit inside.
2. It doesn't tell the system.
3. The log stays at zero.

**Example in the lab *(made up for teaching)***

The team asks the supplier for the mode that shows these counts.

</details>

### An error is always on data pin 5, at any address. Array or interface?

**Answer.** Interface.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A pin is a wire. A weak cell would show at one address only.

It tells you where to look without opening anything.

**Step by step**

1. Many addresses means many cells.
2. They can't all be bad at one bit.
3. The shared part is the wire.

**Example in the lab *(made up for teaching)***

Pin 5 has a cracked solder joint.

</details>

## Advanced

### What is row hammer?

**Answer.** Opening one row many times disturbs charge in nearby rows and can flip bits. Newer standards count activations and refresh the neighbours. Test it by hammering at the maximum legal rate, then checking the neighbours.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Rows sit very close together. Switching one on and off disturbs charge in its neighbours. If that happens enough times before the next refresh, a neighbour can lose its value without ever being accessed.

It is both a reliability and a security problem, so it comes up often.

**Step by step**

1. Open the same row again and again.
2. Each time disturbs the rows beside it.
3. After enough times, a bit there flips.
4. The cure is to refresh the neighbours in time.

**Example in the lab *(made up for teaching)***

A test opens one row 100,000 times and then reads the rows on both sides. With protection off, 3 bits flipped. With it on, none.

</details>

### What creates worst-case latency in a DRAM controller?

**Answer.** Row conflicts, read/write turnarounds, refresh and queue starvation, all landing on the same request. A worst-case test has to create them on purpose.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A bank can have only one row open. Changing rows costs time (precharge, then activate). The controller queues and reorders requests to avoid that, so the worst case is traffic it can't reorder well.

Average speed can look good while one slow request breaks a real-time task.

**Step by step**

1. Start with a normal read.
2. Add a wrong row.
3. Add a change from write to read.
4. Add a refresh.
5. Add a full queue in front of it.

**Example in the lab *(made up for teaching)***

The average is 85 ns and the worst is 1.9 µs. A display that needs its data within 1.5 µs flickers once a minute.

**Longer answer for the interview**

Row conflicts in one bank (precharge, activate, then read), read/write turnaround, refresh blocking a bank, the four-activate window limit, and queue starvation when priorities compete.

So a worst-case test isn't just "heavy traffic". It is directed traffic: same bank with different rows, alternating reads and writes, timed to collide with refresh, with several requesters competing.

**Follow-up to expect:** Which of these does your test create, and how do you know the scenario was really hit?

</details>

### Errors appear only at high temperature, on one byte lane. What do you check first?

**Answer.** One byte lane points to the **interface**, not the array, because leaking cells would spread across all lanes. I'd retrain at high temperature. If the errors go, the trained point had drifted. Then margin that lane against its neighbours, hot and cold, and check its strobe, routing and local supply. Changing the refresh rate alone should make no difference, which confirms it isn't retention.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Retention faults are cells that lose charge, and they get worse when hot. Interface faults are errors on the wires between the chips. A byte lane is eight data bits with their strobe, so an error in just one lane points to wires.

It checks that you use the pattern of the failure before you choose a cause.

**Step by step**

1. One group of wires, so it isn't the storage.
2. Only hot, so something moved with temperature.
3. Set the timing again while hot.
4. If it works, that was it.

**Example in the lab *(made up for teaching)***

The best delay is 24 when cold and 29 when hot. The chip had kept 24. Setting it again every few seconds fixes it.

</details>

### Bandwidth is 20% under target on one HBM stack. Controller or stack?

**Answer.** Run identical traffic on all stacks and compare counters. More refreshes points to stack temperature. More conflicts points to address mapping. Retries point to link errors. Then, if the design allows it, map the slow traffic to another controller: if the slowness follows the traffic, it isn't the stack. You can't swap a stack, so compare the same position on several parts.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Address mapping decides which stack, bank and row an address goes to. Bad mapping can send too many requests to one bank. Hot DRAM is refreshed more often, which takes time from traffic.

You can't swap an HBM stack, so you need another way to separate the suspects.

**Step by step**

1. Same traffic to all stacks.
2. Compare the counters.
3. More refresh: the stack is hot.
4. More row changes: addresses.
5. Retries: the link.

**Example in the lab *(made up for teaching)***

The slow stack refreshes twice as often. It sits beside the hottest part of the chip, so cooling is the answer.

</details>

### Build a traffic pattern for worst-case latency, and prove that it worked.

**Answer.** Use the address map to alternate rows in one bank, mix writes to force turnarounds, fill the queues from several masters, and run long enough to meet refresh. Prove it with counters for conflicts, turnarounds and refresh stalls, plus the latency histogram. Then compare the maximum with a hand-calculated bound. If the measured maximum is far below the bound, the pattern missed something.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Latency is the wait for one request. Bandwidth is the total moved. The worst wait happens when several delays line up, so the test must create them together. A histogram shows the rare slow cases that an average hides.

A stress test without proof of stress shows nothing.

**Step by step**

1. Choose addresses that need a new row each time.
2. Mix reads and writes.
3. Fill the queue.
4. Read counters: did it really happen?
5. Compare the result with your own sum.

**Example in the lab *(made up for teaching)***

The counter shows only 10% wrong rows. The address map had spread the requests, so the pattern is changed and it rises to 98%.

</details>

### The memory passes every pattern test, but a real AI workload shows corrupted results.

**Answer.** Real workloads mix heavy compute power noise with memory traffic. Run the patterns while the processor is at full load. Check the whole path, not only the DRAM: caches, fabric and the compute units can corrupt data too. Add end-to-end checksums to find where the data changes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Pattern tests load the memory but not the compute units. Real work changes the supply and heat. A checksum is a small number calculated from data, so a changed checksum shows where the data was damaged.

Real work combines things that simple tests do one at a time.

**Step by step**

1. The pattern test uses only memory.
2. The real job also loads the compute units, and the supply shakes.
3. Run both together.
4. Add checks at each step of the data's path.

**Example in the lab *(made up for teaching)***

The checks show good data leaving memory and bad data after the multiply unit. The memory was never at fault.

</details>

### Training passes, but margin is half of what the last stepping had.

**Answer.** Compare settings and per-lane eyes between steppings on the same board. If all lanes lost margin, look at clock, supply and PHY settings. If some did, look at routing or package. Check that the firmware is the same. Report it even though tests pass, because margin loss becomes field failures.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Margin is the distance between where you run and where it fails. A pass only says you are inside the limit. Parts age and vary, so lost margin today is a failure later.

It shows that you care about how well something passes.

**Step by step**

1. Same board, both versions.
2. Is every lane worse, or only some?
3. All: something shared.
4. Some: their own path.
5. Same firmware?

**Example in the lab *(made up for teaching)***

All lanes went from 20 steps to 10. The new firmware sets a lower drive strength, and the old value brings the margin back.

</details>

### What does tFAW protect?

**Answer.** The DRAM's internal supply, by limiting how fast rows open.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

FAW means four-activate window: at most four rows may open in that time.

It shows that a timing rule can protect power and not speed.

**Step by step**

1. Opening a row takes a burst of current.
2. Four at once is the limit.
3. The fifth must wait.

**Example in the lab *(made up for teaching)***

With tFAW set too short, errors appear when many banks are opened quickly.

</details>

### What does a march test find that a simple write-then-read doesn't?

**Answer.** Coupling between cells, because it reads each cell just before writing it, in both directions and with both values.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Coupling is when changing one cell disturbs another. The order of the steps makes it visible.

It explains why memory tests are more than "write and read".

**Step by step**

1. Go up: read 0, write 1 in each cell.
2. If a neighbour changed it earlier, the read shows it.
3. Go down and do it again.

**Example in the lab *(made up for teaching)***

Writing cell 100 flips cell 101. A simple test hides it, because cell 101 is written again right after.

</details>
