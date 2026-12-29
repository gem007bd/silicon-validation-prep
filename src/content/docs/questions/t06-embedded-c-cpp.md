---
title: "T06 questions \u2014 C, C++ and firmware"
description: "35 interview questions on c, c++ and firmware, with answers."
sidebar:
  label: "T06 C, C++ and firmware"
  order: 6
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**35 questions**, from the basics up. 10 of the 21 jobs ask for this topic. Study guide: [T06 — C/C++ embedded & bare-metal](../../topics/t06-embedded-c-cpp/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is firmware?

**Answer.** Firmware is software that runs inside a device, close to the hardware. It starts the chip and controls it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

New silicon does nothing without it. Many "hardware" failures turn out to be firmware, and the reverse.

**Step by step**

1. Power comes on, and the chip runs its first code from a fixed place.
2. Firmware sets up clocks, memory and links.
3. It then waits for commands or starts a larger system.

**Example in the lab *(made up for teaching)***

A chip runs hot when idle. A firmware update turns off an unused clock, and the temperature drops by 8 degrees with no hardware change.

</details>

### Why is C used for hardware work?

**Answer.** C is small and fast, and it lets a program read and write exact memory addresses, which is how hardware is controlled.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Drivers and firmware are mostly in C, so you need to read it even if you write mostly Python.

**Step by step**

1. Hardware appears to software as addresses.
2. C has pointers, which hold addresses.
3. A program can write a value to one and make the hardware act.

**Example in the lab *(made up for teaching)***

To turn on an LED, the program writes 1 to address 0x40001000. In C it is one line.

</details>

### What is a pointer?

**Answer.** A pointer is a variable that holds an address. Through it, the program reads or writes whatever is stored there.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is how C reaches registers and memory. A wrong pointer is also one of the most common causes of crashes.

**Step by step**

1. `int *p = &x;` stores the address of x in p.
2. `*p` means "the value at that address".
3. `*p = 5;` changes x to 5.

**Example in the lab *(made up for teaching)***

A test corrupts random data. Its pointer moved one step past the end of an array, so it wrote into its neighbour's memory.

</details>

### What is a bit mask?

**Answer.** A bit mask is a number used to pick certain bits out of another number.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One register often holds many settings. A mask lets you change one and leave the others alone.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Step</th><th>Bits 7 to 4</th><th>Bits 3 to 0</th></tr><tr><td>Read 0x9A</td><td>1001</td><td>1010</td></tr><tr><td>Clear the field</td><td class="hot">0000</td><td>1010</td></tr><tr><td>Put in 5</td><td class="hot">0101</td><td>1010</td></tr><tr><td>Write 0x5A</td><td>0101</td><td>1010</td></tr></table></div><figcaption>Changing bits 7 to 4 to 5 and leaving the rest.</figcaption></figure>

**Step by step**

1. To test bit 3, use `value & (1 << 3)`.
2. To set it, use `value | (1 << 3)`.
3. To clear it, use `value & ~(1 << 3)`.

**Example in the lab *(made up for teaching)***

An engineer writes 0x08 to turn on one feature and turns off three others by mistake. Reading first and using a mask would have kept them.

</details>

### What is a memory-mapped register?

**Answer.** It is a hardware register that has an address like normal memory, so software controls hardware by reading and writing it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is the bridge between software and hardware. Most chip debugging involves reading these registers.

**Step by step**

1. The chip's address map gives each block a range.
2. Software writes to an address in that range.
3. The bus sends it to the block, and the block acts on it.

**Example in the lab *(made up for teaching)***

Reading address 0x5000 returns the temperature sensor's value. The same kind of instruction at another address reads ordinary memory.

</details>

### What does a driver do?

**Answer.** A driver is the software that knows how to operate one device, so that other programs don't have to.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

When a device fails, you need to know whether the driver or the hardware is at fault, and the driver's messages are the first clue.

**Step by step**

1. The operating system finds a device and loads its driver.
2. The driver sets up the device through its registers.
3. Programs ask the driver, and it talks to the hardware.

**Example in the lab *(made up for teaching)***

A program gets "device busy". The driver's log shows that the chip never answered the last command, so the problem is lower down.

</details>

### What is bare-metal code?

**Answer.** It is a program that runs directly on the chip, with no operating system under it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

On first silicon there is no operating system yet. Small bare-metal tests also remove many other suspects.

**Step by step**

1. The chip leaves reset and jumps to your code.
2. Your code sets up what it needs, such as a stack.
3. It runs the test and reports by a register, a pin or a serial port.

**Example in the lab *(made up for teaching)***

Linux crashes on a new chip. A 50-line bare-metal memory test fails too, so Linux isn't the cause.

</details>

### How strong is your C, and what have you written?

**Answer.** Be exact about the level: reading firmware, changing test content, or writing it from nothing. Name the largest piece you wrote or changed, and what it ran on. If another language is stronger, say so, then offer a small bare-metal program you wrote as evidence of learning.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Interviewers test claims about languages by asking for code. Reading, changing and writing code are different levels, and naming yours honestly keeps the follow-ups at a level you can answer.

An exact answer protects you from follow-ups that you can't handle.

**Step by step**

1. Say what you can do: read, change or write.
2. Give the largest real example.
3. Say which language is stronger.
4. Show that you are learning.

**Example in the lab *(made up for teaching)***

"I read and change C test content. My largest own piece is 300 lines. Python is my main language" is clear and safe.

</details>

### What do you check before reading a block's registers?

**Answer.** Its power, clock and reset.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A block without them can't answer, and the bus may hang.

Reading a sleeping block can hang the whole chip.

**Step by step**

1. Is it powered?
2. Does it have a clock?
3. Is it out of reset?
4. Then read.

**Example in the lab *(made up for teaching)***

A debug tool checks these three and prints "block asleep". It no longer hangs the chip.

</details>

### Why does every polling loop need a timeout?

**Answer.** So a dead block gives an error instead of a hang.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An error message with the last value read is something you can debug.

It turns silence into information.

**Step by step**

1. Check the bit.
2. Count or watch the time.
3. If it takes too long, stop and report the last value.

**Example in the lab *(made up for teaching)***

"Timeout: PLL status = 0x02" tells the reader that the PLL has power and no lock.

</details>

## Medium

### What does `volatile` do, and what doesn't it do?

**Answer.** It makes the compiler perform every access in the code, in order relative to other volatile accesses. It doesn't make an access atomic, and doesn't stop the CPU or bus from reordering. Use it for registers and for variables shared with an interrupt.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The compiler normally removes accesses that look useless. A hardware register can change by itself, so those accesses matter. Atomic means that an operation can't be interrupted halfway.

It is probably the most common embedded C question.

**Step by step**

1. The compiler sees two reads of the same place.
2. It thinks that nothing changed and keeps only one.
3. The hardware did change the value.
4. `volatile` says: always read again.

**Example in the lab *(made up for teaching)***

`while (!done);` never ends in the release build, though the interrupt sets `done`. Marking it `volatile` fixes it.

</details>

### How do you set bits 7:4 of a register to 5 and keep the rest?

**Answer.** Read, clear the field, OR in the new value, write: `r = (r & ~0xF0u) | (5u << 4)`. Then mention the traps: write-1-to-clear bits, reserved bits, and an interrupt that changes the same register in between.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bits 7:4 are the four bits from position 4 to 7, so the mask is `0xF0`. `& ~mask` clears the field and `|` puts in the new value. Write-1-to-clear means writing a 1 erases that status bit.

You do this every day in firmware, and small mistakes change other settings.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Step</th><th>Bits 7 to 4</th><th>Bits 3 to 0</th></tr><tr><td>Read 0x9A</td><td>1001</td><td>1010</td></tr><tr><td>Clear the field</td><td class="hot">0000</td><td>1010</td></tr><tr><td>Put in 5</td><td class="hot">0101</td><td>1010</td></tr><tr><td>Write 0x5A</td><td>0101</td><td>1010</td></tr></table></div><figcaption>Changing bits 7 to 4 to 5 and leaving the rest.</figcaption></figure>

**Step by step**

1. Say the register is 0x9A.
2. Clear bits 7:4: 0x9A & 0x0F = 0x0A.
3. Put in 5: 0x0A | 0x50 = 0x5A.
4. Write it back.

**Example in the lab *(made up for teaching)***

An engineer writes 0x50 directly. Bits 3:0 become zero, and that turns off the block's clock.

</details>

### What happens before `main()`?

**Answer.** The CPU loads the stack pointer and jumps to the reset handler, which copies `.data`, clears `.bss`, sets up clocks and memory, and in C++ runs global constructors. Then it calls `main()`.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`.data` holds variables with starting values, and `.bss` holds variables that start at zero. Values must be copied from flash to RAM first. If start-up skips a step, global variables hold garbage.

A failure in this code looks strange, because your program hasn't started yet.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Reset</span></span><span><i aria-hidden="true">→</i><span class="bx">Set the stack</span></span><span><i aria-hidden="true">→</i><span class="bx">Copy start values</span></span><span><i aria-hidden="true">→</i><span class="bx">Clear the rest to 0</span></span><span><i aria-hidden="true">→</i><span class="bx">Set the clock</span></span><span><i aria-hidden="true">→</i><span class="bx">main()</span></span></div><figcaption>What happens before your program starts.</figcaption></figure>

**Step by step**

1. Load the stack pointer.
2. Copy variables with start values from flash to RAM.
3. Fill the others with zero.
4. Set up the clock.
5. Call `main()`.

**Example in the lab *(made up for teaching)***

A counter should start at 0 and starts at 48,213. The step that clears `.bss` was missing from the start-up file.

</details>

### What belongs in an interrupt handler?

**Answer.** Read and clear the cause, take the data that would be lost, signal a task, return. No long loops, no blocking calls, no memory allocation. In FreeRTOS, only call functions whose names contain `FromISR` ([source](https://freertos.gitbook.io/mastering-the-freertos-tm-real-time-kernel/mastering.ch07)).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

While a handler runs, other work waits, so a long one can make the system miss events. Blocking inside it can lock up the whole system. The usual pattern is to signal a normal task to do the slow part.

Bad handlers cause rare problems that look like hardware faults.

**Step by step**

1. Find out why you were called.
2. Clear it.
3. Save what would be lost.
4. Tell a task to do the rest.
5. Leave.

**Example in the lab *(made up for teaching)***

A handler prints a message, which takes 5 ms. Data arriving in that time is lost. With only a flag set in the handler, nothing is lost.

</details>

### Polling or interrupts for a validation test?

**Answer.** Polling is simple and has the shortest reaction time for one event, but it uses the CPU. Interrupts scale to many events. Do both across the test plan, because the interrupt path is a feature that needs validation too.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Polling means asking again and again if something is done. An interrupt means the hardware tells you. Latency is the delay before you react.

There is no single right answer, so show that you know when each fits.

**Step by step**

1. One quick event and nothing else to do: poll.
2. Many events, or other work to do: interrupts.
3. Always add a time limit to a poll.

**Example in the lab *(made up for teaching)***

Polling for a reply takes 1 µs, and an interrupt takes 4. For a wait of 50 ms, polling would waste all 50.

</details>

### What is the difference between a mutex and a semaphore?

**Answer.** A mutex has an owner and protects data. A semaphore is a counter that signals events, and any task can give it. Use a mutex with priority inheritance for shared data, and never take one inside an interrupt.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An RTOS runs several tasks and always picks the most important one that is ready. Shared data must be protected so that two tasks don't change it at once. Mutex is short for mutual exclusion.

Using the wrong one can stop a whole system.

**Step by step**

1. Protecting data: take the lock, work, give it back. The same task does both.
2. Signalling: one task or interrupt says "it happened", and another waits for it.

**Example in the lab *(made up for teaching)***

Two tasks print at the same time, and the text is mixed up. With a mutex around the printing, each line comes out whole.

</details>

### What is a HAL, and why does it help before silicon?

**Answer.** It separates what the test does from how this platform does it. The same test source runs on simulation, emulation, FPGA and silicon, so a different result points to the platform or the chip, and not to a rewritten test.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

HAL stands for hardware abstraction layer. Tests call functions such as `clock_enable()`, and each platform has its own version underneath. It is the same idea as wrapping an instrument in a class.

It saves writing every test four times.

**Step by step**

1. Write the test with general functions.
2. Write a small layer for each platform.
3. Run the same test everywhere.
4. A different result is about the platform.

**Example in the lab *(made up for teaching)***

A memory test passes on the emulator and fails on silicon. The code is the same, so the difference is real.

</details>

### The chip hangs when you read one block's registers.

**Answer.** The bus is probably waiting for a reply that never comes, because the block has no clock, no power or is still in reset. Check those three before the read. If they are right, find out why the bus has no timeout that turns this into an error. That missing timeout is worth reporting even when software caused the hang.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A register read waits for an answer. A block that is unpowered, unclocked or in reset can't answer. A bus timeout ends the wait with an error, which is far easier to debug than a hang.

The CPU looks dead, but it is only waiting politely.

**Step by step**

1. The CPU asks the block.
2. The block can't answer without a clock.
3. The bus has no time limit.
4. The CPU waits for ever.

**Example in the lab *(made up for teaching)***

A register dump script hangs at block 7. Block 7 is asleep. The script now checks power and clock first.

</details>

### Does `volatile` make `count++` safe against an interrupt?

**Answer.** No. It is still a read, an add and a write.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An interrupt can arrive between those steps, and one count is lost.

Many people believe that it does, and this leads to counts that are slightly wrong.

**Step by step**

1. Read 5.
2. An interrupt adds one and writes 6.
3. Your code writes 5 + 1 = 6.
4. One count is lost.

**Example in the lab *(made up for teaching)***

After an hour, a counter shows 999,997 and not 1,000,000. Blocking the interrupt around the update fixes it.

</details>

### What are the first two words of a Cortex-M vector table?

**Answer.** The starting stack pointer and the reset handler's address.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The processor loads both by itself, before any code runs.

If these are wrong, the chip can't run even one line.

**Step by step**

1. The CPU reads word 0 as the stack address.
2. It reads word 1 as the place to start.
3. It jumps there.

**Example in the lab *(made up for teaching)***

A new board does nothing. Word 1 is 0xFFFFFFFF, so the flash is empty.

</details>

### Which section holds variables that start at zero?

**Answer.** `.bss`.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Start-up code clears it, so the zeros needn't be stored in flash.

It explains why these variables take no space in the program file.

**Step by step**

1. Only the size is stored.
2. The start-up code writes zeros.
3. Then `main()` runs.

**Example in the lab *(made up for teaching)***

A 1 MB buffer adds nothing to the file. Giving it one non-zero value adds the full 1 MB.

</details>

### How do you make sure that a posted write has arrived?

**Answer.** Read a register from the same device.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The read can't pass the earlier write, so its answer proves that the write arrived.

"I wrote it" and "it arrived" are two different moments.

**Step by step**

1. Write to the device.
2. Read any of its registers.
3. The read waits until the write is through.
4. Continue.

**Example in the lab *(made up for teaching)***

A test turns off an interrupt and returns, and one more interrupt comes. With a read-back, that stops.

</details>

### Bad data is 64 bytes long and 64-byte aligned. What do you suspect?

**Answer.** A cache line problem, often missing maintenance around DMA.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

64 bytes is one cache line. DMA doesn't look in the CPU's cache.

The size of the damage names the suspect.

**Step by step**

1. 64 bytes and aligned means one cache line.
2. Who shares data without the cache knowing? A DMA device.
3. Check clean and invalidate.

**Example in the lab *(made up for teaching)***

A received packet has 64 old bytes in the middle. One line of the buffer hadn't been invalidated.

</details>

### Which file decides where code goes in memory?

**Answer.** The linker script. The map file shows the result.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It lists memory areas and which sections go into each one.

When code lands in the wrong memory, this file is the place to look.

**Step by step**

1. The compiler makes pieces.
2. The linker script says where they go.
3. The map file shows the result.

**Example in the lab *(made up for teaching)***

A program doesn't start. The map file shows the vector table at 0x100, and the CPU expects it at 0.

</details>

## Advanced

### Why are C bit-fields risky for registers?

**Answer.** The order and packing of bits depends on the compiler, and changing one field makes a hidden read-modify-write of unknown width. Masks and shifts are portable and visible.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A bit-field names a group of bits in a C struct. The C standard leaves the layout to the compiler. Hardware registers have fixed bit positions, so a different compiler could write the wrong bits.

It works on your computer, which is why the mistake survives for a long time.

**Step by step**

1. You name fields in a struct.
2. The compiler decides where each one goes.
3. Another compiler may choose the other order.
4. Masks leave no doubt.

**Example in the lab *(made up for teaching)***

A driver works with one compiler. With another, "speed" and "mode" have swapped places in the register.

</details>

### What is priority inversion?

**Answer.** A high-priority task waits for a lock held by a low-priority task, while a middle-priority task keeps the low one from running. Priority inheritance raises the low task until it releases the lock. Also keep locked sections short.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Priority means the scheduler runs the more important task first. The trouble is that a lock can make an important task depend on an unimportant one. The Mars Pathfinder lander is the well-known example.

It explains delays that seem impossible when you look at each task alone.

**Step by step**

1. Low takes the lock.
2. High needs it and waits.
3. Middle doesn't need it, and runs before low.
4. So high waits for middle.
5. The cure: low borrows high's priority until it is done.

**Example in the lab *(made up for teaching)***

A task that must run every 10 ms is sometimes 300 ms late. A long logging task ran while a small one held the lock.

</details>

### When do you need a memory barrier?

**Answer.** When another observer (a core, DMA engine or device) must see accesses in a certain order. The classic case: write the descriptor in memory, **barrier**, then write the "go" register. Without it, the device may fetch an old descriptor.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Modern CPUs reorder memory accesses to run faster, and one core never notices for its own data. Other observers can. A barrier says that everything before it must be visible before anything after it.

A missing barrier fails rarely and only on some machines.

**Step by step**

1. Write the message.
2. Write "message ready".
3. Without a barrier, the second may be seen first.
4. The reader then takes an old message.

**Example in the lab *(made up for teaching)***

A device reads the previous command about once in 100,000. A barrier before the "go" write ends it.

</details>

### A register write has no effect in an optimised build but works in debug. Why?

**Answer.** Check the disassembly first. If the store is missing, `volatile` is missing. If it is there, suspect timing, then ordering.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Optimisation removes or reorders code that seems to have no effect, and makes the rest faster. Disassembly shows the real instructions. A posted write is one that the CPU sends without waiting for it to arrive.

It tests method: look at facts before you change code at random.

**Step by step**

1. Is the write in the machine code?
2. If not: `volatile`.
3. If yes: is it too early? Wait for the ready bit.
4. Is it out of order? Read back.
5. Prove which one it was.

**Example in the lab *(made up for teaching)***

The write is there. In the fast build it comes 3 µs after the clock is enabled, and the block needs 5. Waiting for the ready bit fixes it.

**Longer answer for the interview**

1. **Look at the disassembly first.** Is the store there? If it is missing or merged with another, the pointer isn't `volatile`.
2. **If the store is there, suspect time.** Optimised code runs faster, so it may write before the block's clock, reset or PLL is ready. Test by adding a wait on the ready bit, not just a delay.
3. **Then suspect order.** The write may still be posted, or may pass another one. Read back, or add a barrier.
4. **Prove the cause.** If adding a print "fixes" it, that supports timing but doesn't prove it.
5. Fix the cause and add a test that builds with the release settings.

</details>

### Your firmware prints nothing on first silicon. It worked on emulation.

**Answer.** Connect a debugger and read the program counter. If it never left reset, check power, clock and straps. If it runs, the UART path is suspect: the baud rate depends on a real clock that emulation may fake, and pin settings may differ. Toggle a pin as the first instruction, since it needs the least hardware. Then check anything that emulation skipped, such as PLL lock and memory training.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A UART is a simple serial text port. The baud rate is its speed, made by dividing a clock, so a wrong clock gives garbage or silence. Toggling a pin needs almost nothing to work, which makes it a good first test.

No output is the most common first-day problem for firmware.

**Step by step**

1. Is the CPU running? Read its program counter.
2. If it is, is the output path right?
3. Try something simpler, such as one pin.
4. List what the emulator left out.

**Example in the lab *(made up for teaching)***

The CPU is running. The pin toggles, but the text has the wrong speed, because the real clock is 100 MHz and the code assumed 50.

</details>

### A test passes with caches off and fails with caches on.

**Answer.** Suspect missing cache maintenance around DMA. Clean before the device reads, invalidate before the CPU reads what the device wrote. Check that buffers are aligned to a cache line and share no line with other data. If maintenance is correct, vary the timing: turning caches off also slows the code, so it can hide a race or a real coherency bug in hardware.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DMA moves data straight between a device and memory, so it can miss newer data in the CPU cache. Clean means write cache data out to memory. Invalidate means throw away the cached copy so the next read is fresh.

The quick conclusion "the cache is broken" is usually wrong.

**Step by step**

1. The CPU writes data into its cache.
2. The device reads memory and gets the old data.
3. Clean the cache first.
4. For the other direction, invalidate before reading.

**Example in the lab *(made up for teaching)***

The first 64 bytes of a buffer are sometimes wrong. The buffer shared its first cache line with another variable.

</details>

### An interrupt is lost about once an hour.

**Answer.** Count events at the source and in the handler, and compare. Read the handler for `|=` on a W1C status register, and for clearing after processing rather than before. Check edge or level triggering, and whether two events can merge into one. A handler should loop until the status reads empty. If the software is right, capture the interrupt line and the clear write together.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

With write-1-to-clear, `status |= BIT` reads all set bits and writes them all back, so it clears events you never handled. Clearing after processing can also erase an event that arrived in between.

Counting on both sides is the method, and it works for many "lost" problems.

**Step by step**

1. Count what the hardware sent.
2. Count what the software handled.
3. Find when the numbers part.
4. Read how the status is cleared.

**Example in the lab *(made up for teaching)***

The hardware counted 100,000 and the software 99,998. The handler cleared the status after its work and erased two new events.

</details>

### Reduce a failing driver to something the design team can use.

**Answer.** Log every register access from the failing run. Replay the log from a small bare-metal program. If it still fails, remove accesses by halves until nothing more can go. Deliver the short sequence, the expected and actual values, the failure rate, and the conditions. The team can run that in simulation.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A minimal reproducer has only the steps needed to fail. Halving the list each time is a binary search over the steps. Short sequences can run in simulation, where every signal is visible.

A short test gets a designer's help in hours, and a full driver may wait for weeks.

**Step by step**

1. Record all register accesses.
2. Replay them without the driver.
3. Remove half. Does it still fail?
4. Repeat until nothing more can go.

**Example in the lab *(made up for teaching)***

40,000 accesses shrink to 6. The designer runs those 6 in simulation and sees the bug the same afternoon.

</details>

### Live coding: a ring buffer between an interrupt and the main loop.

**Answer.** Give each index a single owner: the interrupt moves the head and the main loop moves the tail. Then no lock is needed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A ring buffer is a fixed array that wraps around, used as a queue. Head is where the next item goes in, and tail is where the next comes out. A power-of-two size makes wrapping a simple bit mask.

It is short enough to write live and has real traps: full, empty and wrap-around.

**Step by step**

1. Head counts what went in.
2. Tail counts what came out.
3. Equal means empty.
4. A difference equal to the size means full.
5. The mask turns the count into a position.

**Example in the lab *(made up for teaching)***

With a size of 8 and head at 10, the position is 10 & 7 = 2. If tail is 2, then 10 − 2 = 8, so the buffer is full.

**Longer answer for the interview**

One writer and one reader need no lock if each index has only one owner. Let the indexes run freely and mask them, so full and empty look different. This version passes its own checks, including counter wrap-around:

```c
#include <assert.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>

#define RING_SIZE 8u                         /* must be a power of two */

struct ring {
    volatile uint32_t head;                  /* written only by the producer (ISR) */
    volatile uint32_t tail;                  /* written only by the consumer */
    volatile uint8_t  data[RING_SIZE];
};

static bool ring_put(struct ring *r, uint8_t byte)
{
    if (r->head - r->tail == RING_SIZE)
        return false;                        /* full: caller counts the drop */
    r->data[r->head & (RING_SIZE - 1)] = byte;
    r->head = r->head + 1;                   /* publish after the data is stored */
    return true;
}

static bool ring_get(struct ring *r, uint8_t *byte)
{
    if (r->head == r->tail)
        return false;                        /* empty */
    *byte = r->data[r->tail & (RING_SIZE - 1)];
    r->tail = r->tail + 1;
    return true;
}

int main(void)
{
    struct ring r = { .head = UINT32_MAX - 2, .tail = UINT32_MAX - 2 };  /* test wrap */
    uint8_t b;

    assert(!ring_get(&r, &b));
    for (uint8_t i = 0; i < RING_SIZE; i++)
        assert(ring_put(&r, i));
    assert(!ring_put(&r, 99));
    for (uint8_t i = 0; i < RING_SIZE; i++)
        assert(ring_get(&r, &b) && b == i);
    assert(!ring_get(&r, &b));
    puts("ring buffer checks passed");
    return 0;
}
```

Say the limits aloud: this is safe for one interrupt and one loop on a simple single core. Between two cores, or on a CPU that reorders memory, use C11 atomics with release on the write and acquire on the read. Never overwrite silently when full. Count the drops.

</details>

### What does `status |= DONE` do to a write-1-to-clear register with three bits set?

**Answer.** It clears all three, because it writes back all the ones.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`|=` reads the register, so every bit that was set is written back as a 1, and a 1 means clear.

It silently throws away events.

**Step by step**

1. The register is 0b111: three events.
2. `|=` reads it, adds your bit and writes 0b111.
3. Every 1 clears its event.
4. Write only your own bit.

**Example in the lab *(made up for teaching)***

`status = DONE;` clears one event and leaves the other two for the next pass.

</details>

### What does priority inheritance fix?

**Answer.** Priority inversion.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The low-priority task gets a temporary boost until it lets go of the lock.

It keeps important work on time.

**Step by step**

1. A low task holds what a high one needs.
2. It gets the high priority for a moment.
3. It finishes and gives the lock back.

**Example in the lab *(made up for teaching)***

After it is turned on, the worst delay falls from 300 ms to 2.

</details>
