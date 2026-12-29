---
title: "T01 questions \u2014 Computer architecture"
description: "35 interview questions on computer architecture, with answers."
sidebar:
  label: "T01 Computer architecture"
  order: 1
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**35 questions**, from the basics up. 13 of the 21 jobs ask for this topic. Study guide: [T01 — Digital logic & computer architecture basics](../../topics/t01-computer-architecture/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is a transistor, and what is a logic gate?

**Answer.** A transistor is a tiny electrical switch. A logic gate is a few transistors connected so that they make a simple decision, such as AND, OR or NOT.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Everything in a chip is built from these switches. It matters because most chip problems come down to switches being too slow, too leaky or wired wrongly.

**Step by step**

1. A voltage on the transistor's control pin turns it on or off.
2. Two or more transistors together form a gate. An AND gate gives 1 only if both inputs are 1.
3. Thousands of gates make an adder, and billions of transistors make a GPU.

**Example in the lab *(made up for teaching)***

A chip works at 0.80 V and fails at 0.65 V. The logic didn't change. The switches simply became too slow at the lower voltage.

</details>

### What is a clock in a chip?

**Answer.** A clock is a signal that goes up and down at a steady rate. It tells every part of the chip when to take its next step.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without a shared beat, parts would read data before it is ready. The clock rate, such as 2 GHz, also sets how many steps happen per second.

<figure class="svp-fig"><svg viewBox="0 0 320 72" role="img" aria-label="Each rising edge of the clock starts one step."><text x="0" y="22">Clock</text><path d="M66 28V8h21V28h21V8h21V28h21V8h21V28h21V8h21V28h21V8h21V28h21V8h21V28h21" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="56">Step</text><rect x="67" y="42" width="40" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="87" y="56" text-anchor="middle">1</text><rect x="109" y="42" width="40" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="129" y="56" text-anchor="middle">2</text><rect x="151" y="42" width="40" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="171" y="56" text-anchor="middle">3</text><rect x="193" y="42" width="40" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="213" y="56" text-anchor="middle">4</text><rect x="235" y="42" width="40" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="255" y="56" text-anchor="middle">5</text><rect x="277" y="42" width="40" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="297" y="56" text-anchor="middle">6</text></svg><figcaption>Each rising edge of the clock starts one step.</figcaption></figure>

**Step by step**

1. At a clock edge, storage elements save their inputs.
2. Logic then has one clock period to calculate the next value.
3. At the next edge, the new value is saved, and the cycle repeats.

**Example in the lab *(made up for teaching)***

At 1 GHz, each step has 1 nanosecond. A signal that needs 1.1 ns fails at 1 GHz and works when an engineer lowers the clock to 900 MHz.

</details>

### What is a flip-flop?

**Answer.** A flip-flop is a one-bit memory. It saves its input at the clock edge and holds it until the next edge.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Flip-flops let a chip remember things. They also divide logic into steps, so timing can be checked piece by piece.

<figure class="svp-fig"><svg viewBox="0 0 320 106" role="img" aria-label="The output copies the input only at a rising clock edge. The short pulse on the input between two edges is ignored."><text x="0" y="22">Clock</text><path d="M66 28H81.75V28H97.5V8H113.25V8H129V28H144.75V28H160.5V8H176.25V8H192V28H207.75V28H223.5V8H239.25V8H255V28H270.75V28H286.5V8H302.25V8H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="56">Input</text><path d="M66 62H81.75V62H97.5V62H113.25V62H129V42H144.75V42H160.5V42H176.25V42H192V42H207.75V62H223.5V62H239.25V62H255V42H270.75V62H286.5V62H302.25V62H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="90">Output</text><path d="M66 96H81.75V96H97.5V96H113.25V96H129V96H144.75V96H160.5V76H176.25V76H192V76H207.75V76H223.5V96H239.25V96H255V96H270.75V96H286.5V96H302.25V96H318" fill="none" stroke="var(--ink)" stroke-width="2"/></svg><figcaption>The output copies the input only at a rising clock edge. The short pulse on the input between two edges is ignored.</figcaption></figure>

**Step by step**

1. The input can change freely between clock edges.
2. At the edge, the value present is copied to the output.
3. The output stays the same until the next edge, whatever the input does.

**Example in the lab *(made up for teaching)***

A counter that should show 5 shows 4. The input arrived just after the clock edge, so the flip-flop saved the old value.

</details>

### What does a CPU do?

**Answer.** A CPU reads instructions from memory and carries them out one after another: add, compare, load, store, jump.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every program becomes a list of such small steps. Validation engineers use small CPU programs to test the rest of the chip.

**Step by step**

1. Fetch: read the next instruction from memory.
2. Decode: work out what it asks for.
3. Execute: do the calculation or the memory access.
4. Write back: save the result, then move to the next one.

**Example in the lab *(made up for teaching)***

An engineer writes a ten-line program that writes a number to memory and reads it back. If it returns the same number, the CPU, bus and memory all work at a basic level.

</details>

### What is memory, and what is an address?

**Answer.** Memory is a long row of storage boxes. An address is the number of one box.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every read or write names an address. Many bugs are really "right data, wrong address", so it helps to look at both.

**Step by step**

1. The CPU puts an address on the bus.
2. For a read, memory returns what is stored there.
3. For a write, memory replaces it with new data.

**Example in the lab *(made up for teaching)***

A test writes 0xA5 to address 0x1000 and finds it at 0x3000 as well. One address wire is stuck, so two addresses reach the same box.

</details>

### What is a cache?

**Answer.** A cache is a small, fast memory next to the CPU. It keeps copies of data that was used recently.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Main memory is a hundred times slower than the CPU. Without a cache, the CPU would spend most of its time waiting.

<figure class="svp-fig"><div class="bx st" style="width:58%">L1 cache<span>tens of KB, about 1 ns</span></div><div class="bx st" style="width:72%">L2 cache<span>about 1 MB, a few ns</span></div><div class="bx st" style="width:86%">L3 cache<span>tens of MB, about 10 to 20 ns</span></div><div class="bx st" style="width:100%">Main memory<span>many GB, about 100 ns</span></div><figcaption>Look at the top first. Each step down is larger and slower. Times are typical, not exact.</figcaption></figure>

**Step by step**

1. The CPU asks for an address.
2. If a copy is in the cache, it is a hit and takes a few cycles.
3. If not, it is a miss, so the data comes from main memory and a copy is kept.

**Example in the lab *(made up for teaching)***

Reading a small table takes 1 ns per item. Reading a huge one takes 90 ns per item, because it doesn't fit in the cache and most reads go to main memory.

</details>

### What is a bus?

**Answer.** A bus is a shared set of wires and rules that parts of a system use to exchange data.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Parts from different teams work together only if they follow the same rules. When a system hangs, one part is often waiting for a reply on a bus.

**Step by step**

1. One part sends an address and says read or write.
2. The part that owns that address answers.
3. The rules say when each signal is valid, so both sides agree.

**Example in the lab *(made up for teaching)***

A read of a disabled block never returns. The bus is fine, but the block has no clock, so nobody answers.

</details>

### What is a register?

**Answer.** A register is a small storage location inside the chip. Some hold numbers for the CPU, and others control or report on hardware.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Control registers are how software operates hardware. In the lab, reading them is usually the first way to see what a chip is doing.

**Step by step**

1. Each hardware register has an address.
2. Writing certain bits turns features on or sets a mode.
3. Reading other bits gives status, such as "ready" or "error".

**Example in the lab *(made up for teaching)***

A link won't start. An engineer reads its control register and sees that the enable bit is still 0. The software never turned it on.

</details>

### What is the difference between combinational and sequential logic?

**Answer.** Combinational output depends only on the inputs now. Sequential logic also has stored state, updated on a clock edge. A state machine combines them: flops for the state, and combinational logic for the next state and outputs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A flip-flop is a one-bit memory that copies its input at the clock edge. Everything between two rows of flip-flops is combinational logic, and it must settle before the next edge. That settling time is what sets the maximum clock speed.

Knowing which kind you face tells you what to check: the logic itself, or the moment when values are saved.

**Step by step**

1. Combinational: change an input and the output follows after a short delay.
2. Sequential: the output changes only at a clock edge.
3. Real designs alternate: storage, logic, storage.

**Example in the lab *(made up for teaching)***

An adder gives the right sum but the stored result is wrong. The logic is fine, and the value was saved before the sum was ready.

</details>

### Why do we need several cache levels?

**Answer.** A memory can be small and fast or large and slow. Levels give most accesses the speed of the small one and the capacity of the large one. It works only because programs have locality.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Locality means programs reuse the same data soon (temporal) and use nearby data next (spatial). Typical access times are a few cycles for L1, tens for L2 and L3, and hundreds for DRAM.

This is the reason why the same program can be fast or slow depending on how it uses memory.

<figure class="svp-fig"><div class="bx st" style="width:58%">L1 cache<span>tens of KB, about 1 ns</span></div><div class="bx st" style="width:72%">L2 cache<span>about 1 MB, a few ns</span></div><div class="bx st" style="width:86%">L3 cache<span>tens of MB, about 10 to 20 ns</span></div><div class="bx st" style="width:100%">Main memory<span>many GB, about 100 ns</span></div><figcaption>Look at the top first. Each step down is larger and slower. Times are typical, not exact.</figcaption></figure>

**Step by step**

1. Look in L1: small and very fast.
2. If it isn't there, look in L2, then L3.
3. Only then go to main memory.
4. Keep copies on the way back for next time.

**Example in the lab *(made up for teaching)***

With 95% hits in L1, most reads take 4 cycles. A program that jumps around gets 60% hits and runs several times slower.

</details>

### What happens from an interrupt to the return?

**Answer.** The device raises it, the controller prioritizes it, the core saves its place and jumps to the handler, the handler clears the source and does short work, and the core returns. Mention that clearing can take time to reach the device, so read the register back before you return.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An interrupt is a signal that makes the CPU stop its current work and run a short function called a handler. Saving registers first lets the original program continue afterwards as if nothing happened.

Interrupts let the CPU do useful work and still react quickly.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Device asks</span></span><span><i aria-hidden="true">→</i><span class="bx">CPU saves its place</span></span><span><i aria-hidden="true">→</i><span class="bx">Handler clears the source</span></span><span><i aria-hidden="true">→</i><span class="bx">CPU returns</span></span></div><figcaption>One interrupt, from start to end.</figcaption></figure>

**Step by step**

1. The device raises its signal.
2. The controller picks the most urgent one.
3. The CPU saves where it was.
4. The handler clears the source and does a little work.
5. The CPU returns to where it was.

**Example in the lab *(made up for teaching)***

A handler clears the source and returns at once, and it is entered a second time for nothing. The clearing write hadn't arrived yet. Reading the register back fixes it.

</details>

### How many bits does one flip-flop store?

**Answer.** One.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It copies its input at the clock edge and holds it until the next one.

It is the unit in which all state in a chip is counted.

**Step by step**

1. One flip-flop holds a 0 or a 1.
2. Eight together hold a byte.

**Example in the lab *(made up for teaching)***

A 32-bit register is 32 flip-flops that share one clock.

</details>

### What is the usual size of a cache line?

**Answer.** 64 bytes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The line is the smallest block that a cache moves or tracks.

Bugs that come in pieces of 64 bytes point to caches.

**Step by step**

1. The CPU asks for 4 bytes.
2. The cache fetches the full 64 around them.
3. The next reads nearby are then fast.

**Example in the lab *(made up for teaching)***

Reading every byte or every 64th byte causes the same number of misses.

</details>

### What does the TLB hold?

**Answer.** Recent address translations.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A translation turns a virtual address into a physical one. Remembering it avoids a slow table walk.

Without it, each memory access would need several more.

**Step by step**

1. The program uses a virtual address.
2. The TLB gives the real one at once.
3. If it isn't there, the page tables are read.

**Example in the lab *(made up for teaching)***

A program that touches one byte in each of 100,000 pages is slow, because the TLB can't hold that many entries.

</details>

### A handler never clears a level interrupt. What happens?

**Answer.** It fires again as soon as the handler returns.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Level means the request stays active until its source is cleared, so the system seems to hang.

It is a common reason why a new driver freezes a machine.

**Step by step**

1. The device holds its request.
2. The handler returns without clearing it.
3. The CPU sees the request again at once.

**Example in the lab *(made up for teaching)***

A counter in the handler reaches 2 million in a second. One missing line that clears the status bit was the cause.

</details>

## Medium

### Latch or flip-flop, and how do you get a latch by accident?

**Answer.** A latch passes data for a whole clock level, and a flop samples on an edge. You get an unwanted latch when a combinational block leaves an output unassigned in some branch, because the hardware must then remember the old value. Assign a default at the top of the block.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A latch is level-sensitive: while its enable is high, the output follows the input. A flop is edge-sensitive, so its output changes only once per clock. Most digital chips use flops because timing is easier to check.

An unwanted latch can make a design behave differently in simulation and on silicon, so tools warn about it.

**Step by step**

1. Logic must give an output for every possible input.
2. If one case is left out, the only way to obey the code is to keep the old value.
3. Keeping a value needs memory, so the tool adds a latch.

**Example in the lab *(made up for teaching)***

A block sets `y` when `mode` is 0 or 1 and says nothing about 2. In mode 2 it keeps showing the last result.

</details>

### What are pipeline hazards?

**Answer.** Data hazards, when an instruction needs a result that isn't ready. Control hazards, when the next address depends on a branch. Structural hazards, when two instructions need one unit. Forwarding, prediction and extra units reduce them, and stalls handle what remains.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A pipeline splits each instruction into stages such as fetch, decode, execute, memory and write-back, so several instructions are in progress at once. A stall inserts an empty slot until the needed result is ready. Forwarding passes a result straight to the next instruction before it is written back.

Hazard handling is complex logic with rare cases, so CPU bugs often hide there.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Clock</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>Instr. 1</td><td>F</td><td>D</td><td class="hot">E</td><td>M</td><td>S</td><td></td></tr><tr><td>Instr. 2</td><td></td><td>F</td><td>D</td><td class="hot">E</td><td>M</td><td>S</td></tr></table></div><figcaption>F fetch, D decode, E execute, M memory, S save. Instruction 2 needs the result of instruction 1. It is ready after E, so forwarding hands it over in time.</figcaption></figure>

**Step by step**

1. Instruction 1 calculates A.
2. Instruction 2 needs A one clock later.
3. Without help, it would read the old A.
4. Forwarding hands the new A over directly, or the pipeline waits.

**Example in the lab *(made up for teaching)***

A test runs each pair of instructions with 0, 1, 2 and 3 empty steps between them. Only one pair with no gap gives a wrong result.

</details>

### A cache is 32 KB, 8-way, with 64-byte lines. How many sets, and how is an address split?

**Answer.** 32,768 ÷ (64 × 8) = 64 sets. Six bits of offset, six bits of index, and the rest is the tag.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A line is the block of bytes the cache moves at once. The index picks a set, the tag says which address is stored there, and the offset picks the byte in the line. "8-way" means each set can hold eight different lines.

Interviewers use this to check that you understand how a cache finds data, not only what it is for.

<figure class="svp-fig"><div class="sp"><div class="bx" style="flex:20 1 0">Tag<small>20 bits</small></div><div class="bx" style="flex:6 1 0">Set<small>6 bits</small></div><div class="bx" style="flex:6 1 0">Byte<small>6 bits</small></div></div><figcaption>A 32-bit address, cut into three fields.</figcaption></figure>

**Step by step**

1. One set holds 8 lines × 64 bytes = 512 bytes.
2. 32,768 ÷ 512 = 64 sets.
3. 64 bytes need 6 offset bits, because 2⁶ = 64.
4. 64 sets need 6 index bits.
5. The remaining bits are the tag.

**Example in the lab *(made up for teaching)***

Addresses 0x0000 and 0x1000 are 4,096 bytes apart, which is 64 × 64. They land in the same set, so a test can use that step to fill one set on purpose.

</details>

### Explain MESI, and why it needs the E state.

**Answer.** Modified is the only copy, and newer than memory. Exclusive is the only copy, and matches memory. Shared may exist elsewhere. Invalid is unusable. E lets a core write to a line that it alone holds without telling anyone, which saves traffic for private data.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

When cores each have a cache, the same address can exist in several places. A coherence protocol makes sure nobody keeps using an old copy after another core writes. MESI is named after the four states a cache line can be in.

If the protocol fails, a core works with an old value and gives a wrong answer with no error message.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>What happens</th><th>Core 1</th><th>Core 2</th></tr><tr><td>Core 1 reads</td><td>Exclusive</td><td>Invalid</td></tr><tr><td>Core 1 writes</td><td class="hot">Modified</td><td>Invalid</td></tr><tr><td>Core 2 reads</td><td>Shared</td><td>Shared</td></tr><tr><td>Core 2 writes</td><td>Invalid</td><td class="hot">Modified</td></tr></table></div><figcaption>The state of one cache line in two cores.</figcaption></figure>

**Step by step**

1. Core 1 reads a line that nobody else has: Exclusive.
2. Core 1 writes it: Modified, with no message needed.
3. Core 2 reads it: core 1 supplies the data and both become Shared.
4. Core 2 writes: core 1's copy becomes Invalid.

**Example in the lab *(made up for teaching)***

Two cores take turns adding 1 to a counter a million times. The final value is 3 too low, so three updates were made on an old copy.

</details>

### Level or edge interrupts: what goes wrong with each?

**Answer.** Level: if the source isn't cleared, it fires again without end. Edge: if two events merge, or one arrives while masked, it can be lost. For edge types, the handler should loop until the status is empty.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Level-triggered means the request stays active while the line is held. Edge-triggered means only the change is noticed. Level is harder to lose, and edge is easier to miss.

Lost or endless interrupts look like hangs, and this difference explains many of them.

**Step by step**

1. Level: the line stays active until the cause is gone.
2. Forget to clear it, and the CPU never gets out.
3. Edge: only the change counts.
4. Two changes close together can look like one.

**Example in the lab *(made up for teaching)***

A device finishes two jobs almost together. The handler runs once and handles one job. After it is changed to loop until nothing is left, no job is lost.

</details>

### What does a TLB do, and what bug does it invite?

**Answer.** It caches address translations. If a page table changes and some core keeps the old entry, that core uses the wrong page. The result is rare corruption at page granularity.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Programs use virtual addresses, and page tables translate them to physical ones, usually in 4 KB pages. Walking the tables is slow, so the TLB remembers recent translations. After a mapping changes, software must invalidate the old entry on every core.

A stale entry gives rare corruption far from its cause, which is hard to debug.

**Step by step**

1. A program uses address V.
2. The TLB says that V means page P.
3. The system moves the data to page Q and updates the table.
4. If a core still has "V means P", it uses the wrong page.

**Example in the lab *(made up for teaching)***

Corrupt data always comes in 4 KB pieces, starting at multiples of 4 KB. That is the size of a page, so the engineer checks who should have cleared the TLB.

</details>

### A program gets much slower when an array grows from 1 MB to 100 MB. Explain.

**Answer.** It no longer fits in the caches, so many accesses go to DRAM. It may also run out of TLB reach. Check miss counters for each level. If the access pattern is regular, prefetching hides part of the cost, so compare with a random pattern.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Average access time is hit time plus miss rate times miss penalty. When data no longer fits in the cache, the miss rate jumps, and each miss costs hundreds of cycles. Prefetching means fetching lines before they are asked for.

It shows whether you can connect a symptom to the memory system.

**Step by step**

1. 1 MB fits in the L2 or L3 cache, so most reads are fast.
2. 100 MB doesn't, so most reads go to DRAM.
3. The time for each item rises from a few cycles to hundreds.
4. Check with miss counters.

**Example in the lab *(made up for teaching)***

Plot time per item against array size. The line jumps at 32 KB, 1 MB and 30 MB, which are the sizes of the three caches.

</details>

### Name the three kinds of hazard.

**Answer.** Data, control and structural.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Data: a result isn't ready. Control: the next address isn't known. Structural: two instructions need the same unit.

Each kind has its own cure, so naming it is half of the answer.

**Step by step**

1. Is a value missing? Data.
2. Is the next instruction unknown? Control.
3. Is a unit busy? Structural.

**Example in the lab *(made up for teaching)***

A loop with many unpredictable branches runs slowly. That is the control kind.

</details>

### Which miss type does higher associativity reduce?

**Answer.** Conflict misses.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Associativity is how many places in the cache one address may use, so fewer addresses push each other out.

It tells you which change would help a program that misses too often.

**Step by step**

1. First use of data: a compulsory miss.
2. Too much data: a capacity miss.
3. Too many addresses for one set: a conflict miss, and more ways help.

**Example in the lab *(made up for teaching)***

Five addresses that share a set always miss in a 4-way cache and always hit in an 8-way one.

</details>

### In which MESI states can a core write without asking?

**Answer.** Modified and Exclusive.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In both states no other core has a copy, so nobody needs to be told.

It explains why private data is cheap to write and shared data isn't.

**Step by step**

1. Modified and Exclusive both mean "only I have it".
2. Shared means that others may have it, so they must be told first.

**Example in the lab *(made up for teaching)***

Writing data that only one core uses takes 4 cycles. If another core also holds it, the same write takes about 100.

</details>

### Hit time 4 cycles, 10% misses, 100-cycle penalty: average access time?

**Answer.** 14 cycles.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Hit time + miss rate × penalty = 4 + 0.1 × 100.

This small formula predicts most memory speed effects.

**Step by step**

1. Every access pays 4 cycles.
2. One in ten also pays 100.
3. 4 + 0.1 × 100 = 14.

**Example in the lab *(made up for teaching)***

Cutting misses from 10% to 5% gives 9 cycles. That is a bigger gain than a faster cache would bring.

</details>

### Corrupt data is exactly 64 bytes and aligned. What do you suspect?

**Answer.** A cache line: coherence, or a missing flush.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

64 bytes is the usual line size, so damage of that shape matches how caches move data.

The shape of bad data is one of the best free clues in debug.

**Step by step**

1. 64 bytes: a cache line.
2. 4 KB: a page.
3. 512 bytes: a disk block.
4. One bit: a cell or a wire.

**Example in the lab *(made up for teaching)***

Bad data starts at 0x...40 and ends at 0x...7F. That is exactly one line, so the engineer looks for a missing flush.

</details>

## Advanced

### Coherence or consistency?

**Answer.** Coherence: all cores agree on the order of writes to one address. Consistency: the rules for when writes to different addresses become visible. A system can be perfectly coherent and still let two cores each read an old value because of store buffers.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A store buffer holds a core's writes briefly so that the core doesn't have to wait for the cache. Other cores can't see those writes yet. A memory barrier forces the order when software depends on it.

Mixing up the two sends you to the wrong place: the cache protocol, or a missing barrier.

**Step by step**

1. Take one address: do all cores agree on its history? That is coherence.
2. Take two addresses: must others see my writes in the order I made them? That is consistency.
3. Many CPUs relax the second one for speed.

**Example in the lab *(made up for teaching)***

Core 1 writes data, then sets a flag. Core 2 sees the flag but reads old data. Each address is coherent, and the order between them was not guaranteed.

</details>

### Your memory stress test passes in 2 seconds on 64 GB. What do you think?

**Answer.** That would be 32 GB/s for one pass, so compare it with the known bandwidth. If one pass alone is near the limit, a test that claims many passes can't be real. Then check whether the compiler removed the reads, whether the data stayed in cache, and whether errors are counted at all. Inject an error on purpose. A test that can't fail proves nothing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A stress test writes patterns and reads them back to find wrong bits. If the reads are served from the cache, the DRAM is never tested. Compilers can also delete a read whose result is never used.

A test that can't fail gives false safety, which is worse than no test.

**Step by step**

1. 64 GB in 2 seconds is 32 GB/s for one pass.
2. Write and read back is two passes, so 64 GB/s.
3. Compare with what the memory can do.
4. If it is impossible, something was skipped.

**Example in the lab *(made up for teaching)***

The engineer flips one bit on purpose after the write. The test still says PASS, because the reads came from the cache.

</details>

### Two threads each update their own counter, and eight threads run slower than one. Why?

**Answer.** Most likely false sharing: the counters sit in one cache line, which moves between cores on every write. Align each counter to its own line and measure again. If nothing changes, look at locks, memory bandwidth and frequency drop.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Coherence works on whole lines, usually 64 bytes, not on single variables. Two unrelated variables in one line therefore look shared to the hardware, and each write takes the line away from the other core.

It is a classic case where correct code runs slowly for a hardware reason.

<figure class="svp-fig"><div class="sp"><div class="bx" style="flex:5 1 0">Counter A<small>core 1</small></div><div class="bx" style="flex:5 1 0">Counter B<small>core 2</small></div><div class="bx" style="flex:5 1 0">Rest of the line</div></div><figcaption>Two counters in one 64-byte line. Each write takes the whole line away from the other core.</figcaption></figure>

**Step by step**

1. Counter A and counter B are neighbours in one 64-byte line.
2. Core 1 writes A and takes the line.
3. Core 2 writes B and must take it back.
4. The line travels all the time, and both cores wait.

**Example in the lab *(made up for teaching)***

Eight threads need 9 seconds. After each counter gets its own 64 bytes, the same work takes 1.1 seconds.

</details>

### A core is hung. You have JTAG. What do you read?

**Answer.** The program counter, several times. If it moves in a small loop, find what it is polling. If it doesn't move, the core is probably waiting for a load that never returned, so find the outstanding bus request. Read the cause and exception address registers, the interrupt state and the stack. Then ask which block owes the answer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

JTAG gives access to a core's debug logic even when the program is stuck. The program counter is the address of the current instruction. A load is a read from memory or a register, and it can block the core for ever if no reply comes.

A hung core is a common first-silicon problem, and this order gets the most from few readings.

**Step by step**

1. Read the program counter three times.
2. Changing inside a small loop: it is waiting for a condition, so find which.
3. Not changing: it waits for the bus.
4. Read the cause registers to see if an error happened first.

**Example in the lab *(made up for teaching)***

The counter stays at a load from address 0x4002_0010. That address belongs to a block whose clock is off, so the load will never finish.

</details>

### A driver writes a command to memory, then rings a device's doorbell register. The device sometimes reads an old command. Why?

**Answer.** Either the doorbell became visible before the command, or the command was still in a cache that the device doesn't see. Put a barrier between the two writes, and use coherent memory or flush the line. A bus trace settles it: look at the order of the two writes. It may appear on Arm and not on x86, because Arm allows more reordering.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A doorbell is a device register that means "new work is ready". Memory and device writes travel by different paths, so the second can arrive first. A barrier tells the CPU to finish the earlier writes before starting the later ones.

It works on one machine and fails on another, so people often blame the device by mistake.

**Step by step**

1. The CPU writes the command into memory.
2. It writes the doorbell register.
3. The two take different paths, and the second can win.
4. The device reads memory too early.
5. A barrier makes the first finish before the second starts.

**Example in the lab *(made up for teaching)***

On an x86 host there are no failures in a week. On an Arm host there are ten an hour. Adding one barrier brings it to zero.

</details>

### How would you validate a new cache-coherent block after silicon arrives?

**Answer.** Start with directed tests for each state change. Then run random traffic on a few lines from many cores, so that conflicts are common, with a checker that knows which values are legal. Add evictions, DMA, power-state changes and litmus tests. Vary clock ratios and voltage. Confirm with performance counters that the rare transitions really happened, and list those that didn't.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Coherence bugs need several agents to touch the same line at almost the same moment, so random traffic concentrated on a few lines finds more than spread-out traffic. An eviction is when a cache throws out a line to make room.

It is an open question about method: how you move from simple checks to hard ones and prove that you reached the hard cases.

**Step by step**

1. Simple first: one core writes, another reads.
2. Every state change once, on purpose.
3. Random traffic from many cores on a few lines.
4. Add trouble: evictions, DMA, sleep.
5. Check counters to see what was never reached.

**Example in the lab *(made up for teaching)***

After a million tests, one counter is still zero: "write to a line that is being evicted". A new test is written for that case, and it finds the bug.

</details>

### Measured performance is 15% below the pre-silicon model. How do you find out why?

**Answer.** First make them comparable: frequency, memory speed, firmware and workload. Then compare counters stage by stage, such as instructions, miss rates and memory latency, and find the first one that differs. Test with small programs that stress one thing. Remember that the model may be the one that's wrong.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A performance counter is a hardware register that counts events such as cycles, instructions or cache misses. Comparing counters turns "it is slow" into "it is waiting here". A model is a simulation of the chip with simplifying assumptions.

It checks if you compare fairly before you blame the hardware.

**Step by step**

1. Use the same clock, memory speed, firmware and program.
2. Compare instruction counts first. If they differ, it isn't the same work.
3. Compare miss rates and memory latency.
4. The first number that differs is the lead.

**Example in the lab *(made up for teaching)***

Everything matches except memory latency: 80 ns in the model and 110 ns on the chip. The model assumed a faster memory setting than the board uses.

</details>

### What makes two cores read old values even though caches are coherent?

**Answer.** Store buffers, or another allowed reordering.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A store buffer holds a core's writes for a moment before others can see them. A barrier forces the order.

It surprises people who think that caches alone explain everything.

**Step by step**

1. Core 1 writes X into its store buffer.
2. Core 2 writes Y into its own.
3. Each reads the other's variable before the buffers empty.
4. Both see old values.

**Example in the lab *(made up for teaching)***

In 10 million runs it happens 400 times. With a barrier after each write, it never does.

</details>
