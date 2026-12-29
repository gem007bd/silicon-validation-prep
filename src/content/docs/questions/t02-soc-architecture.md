---
title: "T02 questions \u2014 SoC architecture"
description: "35 interview questions on soc architecture, with answers."
sidebar:
  label: "T02 SoC architecture"
  order: 2
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**35 questions**, from the basics up. 9 of the 21 jobs ask for this topic. Study guide: [T02 — SoC architecture](../../topics/t02-soc-architecture/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is an SoC?

**Answer.** SoC means system on chip: one chip that holds processors, memory controllers, accelerators and connections that used to be separate chips.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Putting everything together saves power and space. It also means that blocks share power, clocks and memory, so they can disturb each other.

<figure class="svp-fig"><div class="bx st">CPU cores, GPU, other engines<span>do the work</span></div><div class="bx st">On-chip network (fabric)<span>carries requests and answers</span></div><div class="bx st">Memory control, PCIe, USB, I2C<span>talk to the outside</span></div><figcaption>A simple picture of an SoC. All blocks talk through the network in the middle.</figcaption></figure>

**Step by step**

1. Blocks such as a CPU, a GPU and a PCIe controller each do one job.
2. An on-chip network connects them.
3. Shared memory lets them pass data to each other.

**Example in the lab *(made up for teaching)***

Video playback works, and AI processing works. Running both together makes the video stutter, because the two blocks compete for the same memory.

</details>

### What is an IP block?

**Answer.** An IP block is a ready-made piece of a chip design with a clear job, such as a USB controller. IP stands for intellectual property.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Teams reuse blocks and don't design everything again. Validation is usually divided by block, and each engineer owns some of them.

**Step by step**

1. A block is designed once, by your company or bought from another.
2. It connects to the rest through a standard bus.
3. It must be tested alone, and again inside the full chip.

**Example in the lab *(made up for teaching)***

A bought memory controller passed all its own tests. In the new chip it fails, because the clock it receives has more noise than its designers expected.

</details>

### What is an interconnect, or fabric?

**Answer.** It is the network inside a chip that carries requests and data between blocks.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Nearly every action crosses it, so a problem there can look like a problem in any block.

**Step by step**

1. A block sends a request with an address.
2. The fabric looks at the address and routes it to the owner.
3. The reply travels back to the block that asked.
4. If two requests want the same path, one waits.

**Example in the lab *(made up for teaching)***

Two engines each reach full speed alone and only 60% together. Counters show that both queue at the same point in the fabric.

</details>

### What is AXI?

**Answer.** AXI is a widely used set of rules for on-chip connections. It says which signals a read or write uses and when each one is valid.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Because so many blocks speak AXI, knowing its basic handshake lets you debug almost any chip bus.

<figure class="svp-fig"><svg viewBox="0 0 320 140" role="img" aria-label="The data moves at the clock edge where both signals are high."><path d="M242.4 2V140" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="0" y="22">Clock</text><path d="M66 28H91.2V8H116.4V28H141.6V8H166.8V28H192V8H217.2V28H242.4V8H267.6V28H292.79999999999995V8H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="56">VALID</text><path d="M66 62H91.2V62H116.4V62H141.6V42H166.8V42H192V42H217.2V42H242.4V42H267.6V62H292.79999999999995V62H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="90">READY</text><path d="M66 96H91.2V96H116.4V96H141.6V96H166.8V96H192V76H217.2V76H242.4V76H267.6V96H292.79999999999995V96H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="124">Data</text><rect x="67" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="78.6" y="124" text-anchor="middle" class="q">?</text><rect x="92.2" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="103.8" y="124" text-anchor="middle" class="q">?</text><rect x="117.4" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="129" y="124" text-anchor="middle" class="q">?</text><rect x="142.6" y="110" width="124" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="204.6" y="124" text-anchor="middle">D1</text><rect x="268.6" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="280.20000000000005" y="124" text-anchor="middle" class="q">?</text><rect x="293.79999999999995" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="305.4" y="124" text-anchor="middle" class="q">?</text></svg><figcaption>The data moves at the clock edge where both signals are high.</figcaption></figure>

**Step by step**

1. The requesting side is the manager, and the answering side is the subordinate.
2. The sender raises VALID when it has something.
3. The receiver raises READY when it can take it.
4. When both are high at a clock edge, the item moves.

**Example in the lab *(made up for teaching)***

A trace shows VALID high for thousands of cycles and READY low. The sender is fine, and the receiver is stuck.

</details>

### What is a reset?

**Answer.** Reset is a signal that forces the chip, or a part of it, into a known starting state.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

At power-up, storage bits hold random values. Without a good reset, the chip can start differently each time.

**Step by step**

1. Power comes up, and reset is held active.
2. The clock becomes stable.
3. Reset is released, and every block starts from known values.

**Example in the lab *(made up for teaching)***

A board boots 95 times out of 100. The scope shows reset being released before the clock is steady in the 5 failures.

</details>

### What is a clock domain?

**Answer.** A clock domain is a group of logic that runs from the same clock. Most chips have many.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A signal moving between two domains can arrive exactly when it is being read. That causes rare, random failures that are hard to catch.

**Step by step**

1. Each block runs at the speed it needs.
2. A signal leaving one domain isn't lined up with the other's clock.
3. A synchronizer circuit gives it time to settle before it is used.

**Example in the lab *(made up for teaching)***

A flag is missed about once a day. The design sends a short pulse from a fast clock to a slow one, and sometimes the pulse ends before the slow clock looks.

</details>

### What is a power domain?

**Answer.** A power domain is a part of the chip whose supply can be controlled separately, so it can be lowered or turned off.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Turning off idle parts saves energy. But every on and off is a moment when state can be lost or signals can float.

**Step by step**

1. Finish the work in progress.
2. Isolate the outputs so that they stay at safe values.
3. Turn off the supply.
4. To wake, turn it on, wait, reset or restore, then remove the isolation.

**Example in the lab *(made up for teaching)***

A block works for hours and then fails after its first sleep. One of its settings wasn't saved before the power went off.

</details>

### You join a team whose SoC you don't know. How do you learn it in the first week?

**Answer.** Get the block diagram, the address map and the clock, reset and power trees. Trace one boot and one data transfer end to end. Read the open bug list to see where it breaks. Then ask each block owner what worries them. If you have done this before, give that example.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Four maps explain most of a chip: blocks, addresses, clocks and power with resets. Following one real transaction shows how they connect and makes the document concrete.

It shows how you learn, which matters more than what you already know.

**Step by step**

1. Get the big picture: blocks, addresses, clocks, power.
2. Follow one real action from start to end.
3. Read the open bugs.
4. Ask each owner what worries them.

**Example in the lab *(made up for teaching)***

On day two, a new engineer follows a boot from power to login and writes down eight steps. On day four, a failure at step five already makes sense.

</details>

### Name the five AXI channels.

**Answer.** AW, W, B, AR, R.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Write address, write data, write response, read address and read data.

You need the names to read any AXI trace.

**Step by step**

1. Writes: AW, W, B.
2. Reads: AR, R.

**Example in the lab *(made up for teaching)***

A trace viewer shows a stuck signal called BVALID. The B tells you that it is about a write response.

</details>

## Medium

### Draw a typical SoC and follow one read from a CPU core.

**Answer.** The core checks its caches. On a miss, the request goes through the coherent fabric to the shared cache or to another core that holds the line, and then to the memory controller. The controller opens the DRAM row and returns data by the same path. Point out where it can queue: at the fabric arbiter and in the controller.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A system on chip puts processors, memory controllers, accelerators and I/O on one die. The fabric is the on-chip network that connects them. Coherent means it also keeps the caches in agreement.

If you can follow one read through a chip, you can place almost any failure on that path.

<figure class="svp-fig"><div class="fl"><span><span class="bx">CPU core</span></span><span><i aria-hidden="true">→</i><span class="bx">Caches</span></span><span><i aria-hidden="true">→</i><span class="bx">Fabric</span></span><span><i aria-hidden="true">→</i><span class="bx">Memory controller</span></span><span><i aria-hidden="true">→</i><span class="bx">DRAM</span></span></div><figcaption>The path of one read, and back again.</figcaption></figure>

**Step by step**

1. Core: is it in my caches?
2. Fabric: does another core have it?
3. Memory controller: queue the request.
4. DRAM: open the row and read.
5. The data returns the same way.

**Example in the lab *(made up for teaching)***

Reads take 90 ns when the chip is idle and 300 ns when it is busy. The extra time is in the controller's queue, not in the memory itself.

</details>

### Explain AXI channels, and why they are separate.

**Answer.** Three for writes (address, data, response) and two for reads (address, data). Each has its own handshake, so reads and writes run at the same time, addresses can go ahead of data, and long wires can be pipelined channel by channel.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AXI is the common on-chip bus from Arm. The initiator is called the manager, and the target is called the subordinate. The channels are AW (write address), W (write data), B (write response), AR (read address) and R (read data).

A trace is much easier to read when you treat it as five small conversations.

<figure class="svp-fig"><div class="fr"><b>Write</b><div class="fl"><span><span class="bx">AW: address</span></span><span><span class="bx">W: data</span></span><span><span class="bx">B: answer</span></span></div></div><div class="fr"><b>Read</b><div class="fl"><span><span class="bx">AR: address</span></span><span><span class="bx">R: data</span></span></div></div><figcaption>Five separate paths between a manager and a subordinate.</figcaption></figure>

**Step by step**

1. Write: send address on AW, data on W, get the result on B.
2. Read: send address on AR, get data on R.
3. Each has its own VALID and READY.

**Example in the lab *(made up for teaching)***

A trace shows AR and R moving normally while W is stuck. So reads work, writes don't, and the search is already half as big.

</details>

### Why must VALID not wait for READY?

**Answer.** READY is allowed to wait for VALID. If VALID also waited, both sides could wait forever. It's a deadlock that depends on two designs together, so each block can pass its own tests and still hang.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In a VALID/READY handshake, VALID means "my data is good" and READY means "I can take it". The transfer happens on the clock edge where both are high. Deadlock means each side is waiting for the other.

This one rule prevents a whole class of hangs, and interviewers ask it often.

<figure class="svp-fig"><svg viewBox="0 0 320 140" role="img" aria-label="The data moves at the clock edge where both signals are high."><path d="M242.4 2V140" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="0" y="22">Clock</text><path d="M66 28H91.2V8H116.4V28H141.6V8H166.8V28H192V8H217.2V28H242.4V8H267.6V28H292.79999999999995V8H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="56">VALID</text><path d="M66 62H91.2V62H116.4V62H141.6V42H166.8V42H192V42H217.2V42H242.4V42H267.6V62H292.79999999999995V62H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="90">READY</text><path d="M66 96H91.2V96H116.4V96H141.6V96H166.8V96H192V76H217.2V76H242.4V76H267.6V96H292.79999999999995V96H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="124">Data</text><rect x="67" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="78.6" y="124" text-anchor="middle" class="q">?</text><rect x="92.2" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="103.8" y="124" text-anchor="middle" class="q">?</text><rect x="117.4" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="129" y="124" text-anchor="middle" class="q">?</text><rect x="142.6" y="110" width="124" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="204.6" y="124" text-anchor="middle">D1</text><rect x="268.6" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="280.20000000000005" y="124" text-anchor="middle" class="q">?</text><rect x="293.79999999999995" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="305.4" y="124" text-anchor="middle" class="q">?</text></svg><figcaption>The data moves at the clock edge where both signals are high.</figcaption></figure>

**Step by step**

1. Side A says: "I'll offer when you are ready."
2. Side B says: "I'll be ready when you offer."
3. Nobody moves.
4. The rule breaks the circle: the offer must come first.

**Example in the lab *(made up for teaching)***

Two blocks from two suppliers pass their own tests and hang when connected. One of them waited for READY before raising VALID.

</details>

### What are AXI IDs for?

**Answer.** They mark ordering groups. Same ID means keep the order; different IDs may finish in any order. That lets a fast target answer while a slow one is still working. The cost is reorder logic, and bugs that need particular traffic to appear.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Outstanding transactions are requests sent before earlier ones have finished. They hide memory latency, because the bus isn't idle while it waits. IDs let the hardware match each reply to its request.

Ordering bugs appear only under certain traffic, so you must know what order is promised.

**Step by step**

1. Request 1 goes to slow memory with ID 0.
2. Request 2 goes to a fast register with ID 1.
3. Reply 2 may return first, because the IDs differ.
4. With the same ID, reply 2 would have to wait.

**Example in the lab *(made up for teaching)***

A program gets two answers swapped. Both requests used ID 0, and one bridge had returned them out of order.

</details>

### SLVERR or DECERR: what does each tell you?

**Answer.** SLVERR came from the target, so routing worked and the target refused, perhaps for a bad size or a protected register. DECERR came from the interconnect, so check the address and the address map.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The interconnect uses the address map, a table of which block owns which address range, to route each request. The response code tells the manager how it ended. OKAY is the normal result.

The error type tells you which team to ask first.

**Step by step**

1. DECERR: nobody lives at that address. Check the address.
2. SLVERR: someone lives there and refused. Check that block's rules.

**Example in the lab *(made up for teaching)***

A write gives SLVERR. The address is right, but the register is locked until a key is written first.

</details>

### How do you move data between clock domains?

**Answer.** A two-flop synchronizer for a single level. Convert pulses to levels first. Use an async FIFO with Gray-coded pointers for streams, or a handshake for occasional words. Synchronizing each bit of a bus separately is wrong, because the bits can land on different cycles.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Two clocks that aren't related can sample a signal just as it changes. The flop can then hover between 0 and 1, which is called metastability. A second flop gives it time to settle. Gray code changes only one bit per step, so a pointer is never read half-changed.

Crossing mistakes cause rare failures that simulation often doesn't show.

<figure class="svp-fig"><svg viewBox="0 0 320 140" role="img" aria-label="A signal from another clock passes two flip-flops before it is used. The first one may be unsure for a moment."><text x="0" y="22">Clock B</text><path d="M66 28H91.2V8H116.4V28H141.6V8H166.8V28H192V8H217.2V28H242.4V8H267.6V28H292.79999999999995V8H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="56">From A</text><path d="M66 62H91.2V62H116.4V42H141.6V42H166.8V42H192V42H217.2V42H242.4V42H267.6V42H292.79999999999995V42H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="90">Flop 1</text><rect x="142.6" y="76" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="154.2" y="90" text-anchor="middle" class="q">?</text><path d="M66 96H91.2V96H116.4V96H141.6M166.8 76H192V76H217.2V76H242.4V76H267.6V76H292.79999999999995V76H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="124">Flop 2</text><path d="M66 130H91.2V130H116.4V130H141.6V130H166.8V130H192V110H217.2V110H242.4V110H267.6V110H292.79999999999995V110H318" fill="none" stroke="var(--ink)" stroke-width="2"/></svg><figcaption>A signal from another clock passes two flip-flops before it is used. The first one may be unsure for a moment.</figcaption></figure>

**Step by step**

1. One slow signal: two flops.
2. A pulse: turn it into a level first.
3. A group of bits: never synchronize them one by one.
4. A stream: an async FIFO.

**Example in the lab *(made up for teaching)***

A counter goes from 7 (0111) to 8 (1000). All four bits change, and the other side once reads 15 (1111). Gray code would have changed only one bit.

</details>

### What is needed to power-gate a block safely?

**Answer.** Drain its traffic, stop the clock, isolate its outputs, save needed state, then switch off. Wake in reverse and wait for power good. Test each state change under traffic, and vary the timing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Power gating switches off the supply of an idle block to stop leakage. Outputs of a dead block float, so isolation cells hold them at a safe value. Retention cells keep selected state alive on a small separate supply.

Each step protects something, so a wrong order gives a specific failure.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Finish traffic</span></span><span><i aria-hidden="true">→</i><span class="bx">Isolate outputs</span></span><span><i aria-hidden="true">→</i><span class="bx">Save state</span></span><span><i aria-hidden="true">→</i><span class="bx">Power off</span></span><span><i aria-hidden="true">→</i><span class="bx">Power on</span></span><span><i aria-hidden="true">→</i><span class="bx">Reset, restore</span></span><span><i aria-hidden="true">→</i><span class="bx">Remove isolation</span></span></div><figcaption>Switching a block off, and on again. The order matters.</figcaption></figure>

**Step by step**

1. Finish traffic, or requests are lost.
2. Isolate, or floating outputs disturb others.
3. Save state, or it is gone.
4. Switch off.
5. On wake, wait for good power before releasing reset.

**Example in the lab *(made up for teaching)***

A block sometimes hangs its neighbour when it sleeps. The supply was cut 20 ns before isolation was on.

</details>

### Setup and hold: which one can you ship around?

**Answer.** Setup, by lowering frequency or raising voltage. A hold failure is there at every frequency, so it usually needs a design change, though voltage or temperature limits may avoid it on some parts.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Setup time is how long data must be stable before the clock edge. Hold time is how long it must stay stable after it. A slower clock gives more setup time, but the hold race happens around a single edge, so the period doesn't matter.

It is asked in nearly every hardware interview, because it separates a slow chip from a broken one.

<figure class="svp-fig"><svg viewBox="0 0 320 88" role="img" aria-label="Data must be steady from a little before the clock edge (setup) to a little after it (hold)."><rect x="129" y="16" width="42" height="70" fill="var(--mark)" opacity="1"/><text x="150" y="12" text-anchor="middle">setup</text><rect x="171" y="16" width="42" height="70" fill="var(--mark)" opacity="0.55"/><text x="192" y="12" text-anchor="middle">hold</text><text x="0" y="38">Clock</text><path d="M66 44H87V44H108V44H129V44H150V44H171V24H192V24H213V24H234V24H255V24H276V44H297V44H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="72">Data</text><rect x="67" y="58" width="19" height="20" rx="4" fill="var(--line)" /><text x="76.5" y="72" text-anchor="middle" class="q">?</text><rect x="88" y="58" width="19" height="20" rx="4" fill="var(--line)" /><text x="97.5" y="72" text-anchor="middle" class="q">?</text><rect x="109" y="58" width="19" height="20" rx="4" fill="var(--line)" /><text x="118.5" y="72" text-anchor="middle" class="q">?</text><rect x="130" y="58" width="82" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="171" y="72" text-anchor="middle">steady</text><rect x="214" y="58" width="19" height="20" rx="4" fill="var(--line)" /><text x="223.5" y="72" text-anchor="middle" class="q">?</text><rect x="235" y="58" width="19" height="20" rx="4" fill="var(--line)" /><text x="244.5" y="72" text-anchor="middle" class="q">?</text><rect x="256" y="58" width="19" height="20" rx="4" fill="var(--line)" /><text x="265.5" y="72" text-anchor="middle" class="q">?</text><rect x="277" y="58" width="19" height="20" rx="4" fill="var(--line)" /><text x="286.5" y="72" text-anchor="middle" class="q">?</text><rect x="298" y="58" width="19" height="20" rx="4" fill="var(--line)" /><text x="307.5" y="72" text-anchor="middle" class="q">?</text></svg><figcaption>Data must be steady from a little before the clock edge (setup) to a little after it (hold).</figcaption></figure>

**Step by step**

1. Setup: the data must win a race against the next clock edge. Slow the clock, and it wins.
2. Hold: the data must not arrive too early after this edge. The clock speed doesn't matter.

**Example in the lab *(made up for teaching)***

A chip fails at 2.0 GHz and works at 1.8. It can ship as a 1.8 GHz part. If it failed at every speed, there would be nothing to sell.

</details>

### What is harder about validating a multi-die chip?

**Answer.** You can't probe between dies, a fault could be in either die or in the link, and heat and supply are shared. So you want per-die tests, link pattern tests with margin, and a way to run each die alone.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chiplet is a smaller die designed to be combined with others in one package. Smaller dies yield better and can use different processes. The links between them are very short, dense and hidden inside the package.

More products use several dies each year, so this comes up at most AI chip companies.

**Step by step**

1. You can't reach the wires between dies.
2. A failure could be on either side or between.
3. The dies share heat and power.
4. So each die needs its own way to be tested.

**Example in the lab *(made up for teaching)***

A link between two dies has errors. A loopback inside each die passes, so both are healthy and the package wiring is the suspect.

</details>

### What are the AXI handshake rules, and how do they cause deadlock?

**Answer.** Data moves when VALID and READY are both high. VALID must not wait for READY, and must stay high until the transfer. If both sides wait for each other, the bus deadlocks.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A handshake lets two blocks with different speeds pass data safely. Stable payload means that data must not change while waiting. An assertion is a rule that the simulator checks on every clock.

Most bus hangs come down to this pair of wires.

<figure class="svp-fig"><svg viewBox="0 0 320 140" role="img" aria-label="The data moves at the clock edge where both signals are high."><path d="M242.4 2V140" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="0" y="22">Clock</text><path d="M66 28H91.2V8H116.4V28H141.6V8H166.8V28H192V8H217.2V28H242.4V8H267.6V28H292.79999999999995V8H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="56">VALID</text><path d="M66 62H91.2V62H116.4V62H141.6V42H166.8V42H192V42H217.2V42H242.4V42H267.6V62H292.79999999999995V62H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="90">READY</text><path d="M66 96H91.2V96H116.4V96H141.6V96H166.8V96H192V76H217.2V76H242.4V76H267.6V96H292.79999999999995V96H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="124">Data</text><rect x="67" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="78.6" y="124" text-anchor="middle" class="q">?</text><rect x="92.2" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="103.8" y="124" text-anchor="middle" class="q">?</text><rect x="117.4" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="129" y="124" text-anchor="middle" class="q">?</text><rect x="142.6" y="110" width="124" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="204.6" y="124" text-anchor="middle">D1</text><rect x="268.6" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="280.20000000000005" y="124" text-anchor="middle" class="q">?</text><rect x="293.79999999999995" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="305.4" y="124" text-anchor="middle" class="q">?</text></svg><figcaption>The data moves at the clock edge where both signals are high.</figcaption></figure>

**Step by step**

1. The sender puts data out and raises VALID.
2. It keeps both steady.
3. The receiver raises READY when it has room.
4. Both high at a clock edge: the data has moved.

**Example in the lab *(made up for teaching)***

A sender drops VALID after ten clocks because it got bored of waiting. The data is lost. The rule says that VALID must stay.

**Longer answer for the interview**

A transfer happens when VALID and READY are both high on a clock edge. Once VALID is high it must stay high, with stable payload, until the handshake. **A source must not wait for READY before raising VALID.** READY may wait for VALID. If both sides wait for each other, the bus deadlocks.

Also know: five independent channels (AW, W, B, AR, R); bursts must not cross a 4 KB boundary; responses with the same ID stay in order, different IDs may not.

**Follow-up to expect:** How would you write an assertion for VALID stability?

</details>

### Which signal may wait for the other: VALID or READY?

**Answer.** READY may wait for VALID.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

If VALID waited too, both sides could wait for ever.

It keeps two well-made blocks from waiting for each other.

**Step by step**

1. The sender shows its data first.
2. The receiver may look before it says ready.
3. When both are high, the data moves.

**Example in the lab *(made up for teaching)***

A slow memory keeps READY low until it sees VALID. That is allowed, and nothing hangs.

</details>

### AWLEN is 7. How many beats?

**Answer.** Eight.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AWLEN holds the number of beats minus one. A beat is one transfer of data.

Off-by-one mistakes here cause hangs or lost data.

**Step by step**

1. 0 means 1 beat.
2. 7 means 8 beats.
3. The receiver counts beats until WLAST.

**Example in the lab *(made up for teaching)***

A tester writes 8 into AWLEN to get 8 beats and sends only 8. The receiver waits for a ninth one for ever.

</details>

### What does DECERR usually mean?

**Answer.** No target at that address.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The interconnect couldn't find an owner for the address, so check the address map.

It points to the address and not to a broken block.

**Step by step**

1. The fabric compares the address with its map.
2. No range matches.
3. It answers with an error by itself.

**Example in the lab *(made up for teaching)***

A script uses last year's address list. Every access to one block gives DECERR, because the block moved.

</details>

### Why is Gray code used for FIFO pointers?

**Answer.** Only one bit changes per step, so a sample is either the old or the new value.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An ordinary binary count can change many bits at once and be read half-changed by the other clock.

It is the standard trick for passing a count between two clocks.

**Step by step**

1. Normal: 3 to 4 is 011 to 100, so three bits change.
2. Gray: 010 to 110, so one bit changes.
3. A read at a bad moment gives the old or the new value, both safe.

**Example in the lab *(made up for teaching)***

A queue sometimes reports 7 items when it holds 4. The design had passed a normal count between two clocks.

</details>

### What does an isolation cell do?

**Answer.** Holds a signal from an unpowered domain at a safe value.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An unpowered block's outputs float, which could upset logic that is still on.

Without it, a sleeping block can wake or confuse its neighbours.

**Step by step**

1. The block is about to lose power.
2. The cell holds its output at a safe value, such as 0.
3. Power goes off.
4. The neighbours see a steady 0.

**Example in the lab *(made up for teaching)***

An interrupt line floats high when a block sleeps, and the CPU wakes for no reason. The isolation cell was missing.

</details>

### Which timing check doesn't include the clock period?

**Answer.** Hold.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Hold is a race around a single clock edge, so slowing the clock doesn't help.

It is the fastest way to see why slowing the clock doesn't help.

**Step by step**

1. Setup: arrive before the next edge, so the period counts.
2. Hold: stay stable after this edge, so it doesn't.

**Example in the lab *(made up for teaching)***

A test fails the same way at 100 MHz and 2 GHz. Setup is ruled out.

</details>

### Why test a die before packaging it with others?

**Answer.** One bad die can scrap the whole package.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

After assembly, the good dies can't be recovered.

It explains why chiplet companies spend so much on testing before assembly.

**Step by step**

1. Test each die on the wafer.
2. Join only the good ones.
3. One missed bad die wastes all of the others.

**Example in the lab *(made up for teaching)***

Eight good dies and one bad one go into a package. All nine are thrown away.

</details>

### What should you read first when a device's DMA is blocked by an SMMU?

**Answer.** The event queue.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It records the faulting address, the reason and which device asked.

It gives the answer in seconds and saves guessing.

**Step by step**

1. Read the event queue.
2. Note the address, device and reason.
3. Compare with what the driver mapped.

**Example in the lab *(made up for teaching)***

The event says "write, not permitted". The buffer was mapped for reading only.

</details>

## Advanced

### What does an SMMU do, and why does validation care?

**Answer.** It translates and checks device addresses, so a faulty or hostile device can't touch other memory. Validation cares because it adds latency, adds page-table state that can be stale, and turns wrong addresses into logged faults. Test translation misses under load, invalidation during traffic, and fault reporting.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The SMMU is Arm's version of an IOMMU: an MMU for devices instead of for the CPU. A StreamID says which device made the request. It has its own TLB, so software must invalidate stale entries there too.

It protects memory, and a wrong setting in it can look like a broken device.

**Step by step**

1. A device asks for address A.
2. The SMMU looks up what A means for this device.
3. Allowed: it passes the real address on.
4. Not allowed: it blocks and records the event.

**Example in the lab *(made up for teaching)***

A network card stops after a driver update. The event queue shows blocked writes to one address, which the new driver forgot to map.

</details>

### A manager hangs after a write. The trace shows WVALID high and no BVALID. What are the possible causes?

**Answer.** WVALID still high usually means the target hasn't taken the data yet, so check WREADY first. If all the data was accepted and there is still no response, the fault is in the target or behind it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A write needs three things: an address (AW), data beats (W) and a response (B). WLAST marks the final beat, and AWLEN is the number of beats minus one. The response comes only after the last beat and its address are accepted.

It tests whether you read a trace carefully or jump to a favourite cause.

**Step by step**

1. WVALID high: the sender is offering.
2. Is READY high? If not, the receiver isn't taking it.
3. Has the address been accepted?
4. Has the last piece of data been sent?
5. Only then is a response due.

**Example in the lab *(made up for teaching)***

AWREADY never went high. The subordinate had no address, so it refused data. The real fault was one step before the place that looked stuck.

**Longer answer for the interview**

Look at **WREADY** first. WVALID still high means the current beat hasn't been accepted, so a missing response is expected.
- **WREADY low:** the subordinate's buffer is full, or it is unclocked, in reset or powered down. It may also be waiting for the address: check that AWVALID and AWREADY have completed. A manager that holds back AW until W is accepted makes a deadlock with such a subordinate. Earlier responses stuck because BREADY is low can also fill it.
- **WREADY high:** data is moving. Count the beats: has WLAST arrived, and does it match AWLEN?
- **All beats accepted and still no BVALID:** the fault is in the subordinate or behind it, or the response was lost in the interconnect.

Then compare with the last write that worked: address, length, ID and target.

</details>

### A block passes every test alone, and fails when three others are active.

**Answer.** Something is shared. List it: fabric queues, memory bandwidth, supply rail, heat, interrupts. Replace the other blocks with a traffic generator at the same load, which keeps the traffic without the logic. Raise voltage to test for droop. If only one particular neighbour causes it, look at arbitration and ID or credit sharing between the two.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Blocks that look independent share wires, memory, power and cooling. Arbitration decides who goes first when several want the same resource. A traffic generator is simple logic that creates load without the real block's behaviour.

Most late bugs are of this kind, because single tests can't find them.

**Step by step**

1. List what the blocks share.
2. Copy the load without the logic, using a traffic generator.
3. If it still fails, it is about load.
4. If it passes, it is about that particular neighbour.

**Example in the lab *(made up for teaching)***

The failure stays with the traffic generator and goes away with 30 mV more voltage. The cause is a supply dip, not a logic fight.

</details>

### DMA from a PCIe device corrupts memory about once a day. Where do you start?

**Answer.** Save the address, length and content of the corruption. The content often names the writer. Turn on the SMMU with tight mappings, so a stray write becomes a logged fault with a StreamID. If no fault appears, the address was valid, so suspect ordering or stale cache data: a missing barrier or flush. If it only happens with the SMMU on, suspect a stale translation.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DMA lets a device read and write memory without the CPU. If the address is wrong, it silently overwrites someone else's data. An SMMU with tight mappings turns that silent mistake into a reported fault.

Once-a-day corruption is where careful evidence matters most.

**Step by step**

1. Save the bad data. What does it look like?
2. Turn on address protection, so bad writes are reported.
3. If one is reported, you have the culprit.
4. If none, the address was allowed, so look at order and caches.

**Example in the lab *(made up for teaching)***

The bad data turns out to be a network packet header. The network card wrote it to a buffer that had been given back an hour earlier.

</details>

### The chip runs at 2.0 GHz in one test and fails at 1.8 GHz in another. Why, and what next?

**Answer.** The tests use different paths, or draw different current. Sweep voltage and frequency for the failing test. If more voltage fixes it, it's a speed path or droop. Separate them by placing the same instruction in a low-activity loop: if it still fails, the path itself is slow. Then narrow the clock domain and the cycle, and give design the failing flop.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A speed path is the slowest logic path, which limits the clock. Droop is a brief dip in supply voltage when current jumps, and lower voltage makes logic slower. So the same symptom can come from logic or from power.

It shows that "maximum speed" depends on the program and not only on the chip.

**Step by step**

1. Different programs use different paths.
2. They also draw different current, so the voltage at the chip differs.
3. Raise voltage: does it help?
4. Run the same instruction in a quiet loop: does it still fail?

**Example in the lab *(made up for teaching)***

The failing test uses wide multiply units. In a quiet loop it passes, so the path is fine and the supply dips when all the units start.

</details>

### After a warm reset, one block doesn't respond. After a cold reset, it's fine.

**Answer.** Something survived the warm reset. Compare register dumps after each kind of reset. Check for a transaction that was in flight when reset hit, a domain that wasn't reset, a clock mux left on a stopped source, or firmware that assumes cold values. Reproduce it by resetting under heavy traffic, then with traffic drained. If draining fixes it, you have the cause.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A cold reset starts from power off, so everything is cleared. A warm reset keeps power on, so any logic not connected to that reset keeps its old value. Comparing the two shows what was left behind.

The difference between two resets is a free experiment that points at leftover state.

**Step by step**

1. Cold: everything starts empty.
2. Warm: power stays, so old values may stay too.
3. Compare registers after both.
4. The one that differs is a suspect.

**Example in the lab *(made up for teaching)***

One register reads 0x3 after a warm reset and 0x0 after a cold one. It isn't connected to the warm reset, and the block starts in the wrong mode.

</details>

### A multi-die part has link errors only at high temperature. Which die is at fault?

**Answer.** Run the link's pattern test in each direction and read margin per lane. Errors in one direction point to that transmitter, that receiver or the wires between them. Heat one die more than the other by running load on one side. If the same lane fails on many units, it's design or package. If it is one unit, suspect assembly, and check whether spare lanes were already used.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A die-to-die link has a transmitter on one die, wires in the package and a receiver on the other die. Margin is how far the link can be moved from its ideal sampling point before errors start. Spare lanes can replace a bad one.

Two companies may own the two dies, so you need evidence and not opinions.

**Step by step**

1. Test each direction alone.
2. Compare lanes.
3. Heat one side more than the other.
4. Compare several packages.

**Example in the lab *(made up for teaching)***

Errors appear only from die A to die B, and only when die A is hot. Die A's transmitter is the first suspect.

</details>

### Which SMMU stage does a hypervisor usually control?

**Answer.** Stage 2.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Stage 1 belongs to the operating system. Stage 2 lets the hypervisor keep virtual machines apart.

It tells you whose tables to check when a translation is wrong.

**Step by step**

1. Stage 1: from the program's address to what the guest believes is real.
2. Stage 2: from there to the real address.

**Example in the lab *(made up for teaching)***

One virtual machine sees another's memory. That is a stage 2 mistake, because stage 2 keeps them apart.

</details>
