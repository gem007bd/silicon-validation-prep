---
title: "Etched"
description: "Before customer software exists, someone has to write small programs that switch on each part of the chip and prove it works."
sidebar:
  label: "Etched"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

Before customer software exists, someone has to write small programs that switch on each part of the chip and prove it works. That is this job.

## The jobs

| No. | Job | Location |
|---|---|---|
| #16 | [Silicon Validation Engineer, Software](https://www.linkedin.com/jobs/view/4462814243/) | San Jose, CA |

:::note[Status when checked]
#16 is open with an [Apply option on Etched's job board](https://jobs.ashbyhq.com/etched/82622c6f-9b8f-44d1-b8fc-2d4634f5abbf). The board titles it **Silicon Validation Firmware Engineer**, which describes it better than the LinkedIn title.
:::

## Topics to review

The study guides that matter most for Etched, in order:

- [T06 — C/C++ embedded & bare-metal](../../topics/t06-embedded-c-cpp/) · [questions](../../questions/t06-embedded-c-cpp/)
- [T02 — SoC architecture](../../topics/t02-soc-architecture/) · [questions](../../questions/t02-soc-architecture/)
- [T14 — Pre-silicon validation](../../topics/t14-pre-silicon/) · [questions](../../questions/t14-pre-silicon/)
- [T07 — Linux for validation](../../topics/t07-linux-for-validation/) · [questions](../../questions/t07-linux-for-validation/)
- [T16 — Validation infrastructure & CI/CD](../../topics/t16-validation-infrastructure/) · [questions](../../questions/t16-validation-infrastructure/)
- [T09 — High-speed interfaces](../../topics/t09-high-speed-interfaces/) · [questions](../../questions/t09-high-speed-interfaces/)
- [T11 — Memory subsystems](../../topics/t11-memory-subsystems/) · [questions](../../questions/t11-memory-subsystems/)

## Technical questions

19 questions, from the basics up.

### About you

#### Tell me about yourself.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**

"I'm a [role] and I work on [the area closest to this job]. One result I can explain in detail is [result]. I also [a second skill the posting names]. I'd like to join this team because [one true reason]."

**What they are looking for**

This is a summary in about 30 seconds: what you do now, the part closest to this job, and why this team. Fill the brackets with true details and say it aloud until it sounds natural.

**How to build your answer**

1. Say what you do now, in one sentence.
2. Name the part of your work that is closest to this job.
3. Give one result that you can explain in detail.
4. Say why this team, in one sentence.
5. Stop after about 30 seconds.

**Example *(a made-up person, so don't use it as your own)***

"I test sensors for a company that makes smoke detectors. For three years I have looked after the radio part. Last year I found out why some lost their connection in winter. I would like to do the same for a product with much faster links, and that is your main work."

**What to lead with, and what to be honest about**

| Lead with, if you have it | Because |
|---|---|
| Debug together with firmware teams | It is close to this job |
| PCIe, HBM or DDR | You already know what the drivers must do |
| Reading RTL | It is listed as useful |
| Python automation | It is a must-have |

**Be honest about:** firmware. If you haven't shipped any, write a small driver first: a UART or timer driver running in the QEMU emulator is enough to show the pattern.

**Weigh this before applying:** the job is firmware every day.

</details>

### Basic

#### What does Etched make?

**Answer.** A chip that is built for one kind of AI model, the transformer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Most of today's language models are transformers. A chip made only for them can leave out everything else and use the space for calculating.

**Step by step**

1. A general chip can run any program.
2. A special one does one thing.
3. It is faster at that, and can't do much else.

**Example in the lab *(made up for teaching)***

Tests can concentrate on a few operations. Matrix multiplication, memory and links get most of the time.

</details>

#### What is firmware?

**Answer.** Software that sits close to the hardware and starts and controls it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A new chip does nothing until firmware sets up its clocks, memory and links. Many first-day problems are firmware problems.

**Step by step**

1. Power comes on.
2. The first firmware starts from a fixed place.
3. It sets up each block by writing registers.
4. Then larger programs can start.

**Example in the lab *(made up for teaching)***

The chip is silent. The firmware had waited for a memory that this board doesn't have.

</details>

#### What is bare-metal code?

**Answer.** A program that runs straight on the chip, with no operating system below it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

On a new chip there is no Linux yet. Small bare-metal programs are the first tests that can run.

**Step by step**

1. The program starts at a fixed address.
2. It sets up what it needs by itself.
3. It does the test.
4. It writes the result to a register or a serial port.

**Example in the lab *(made up for teaching)***

Twenty lines of C write a pattern to memory, read it back and turn on a light if it is right.

</details>

#### Polling or interrupts in validation firmware?

**Answer.** Polling with a timeout is simpler and easier to debug, so start there. Use interrupts when testing the interrupt path itself, or when the core must do other work. Every poll needs a timeout that reports the last value read.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Polling asks repeatedly, and an interrupt is the hardware calling you. Without a timeout, a dead block leaves the firmware waiting for ever, and the last value read is lost.

Simple code has fewer bugs, and on day one you want no extra ones.

**Step by step**

1. Ask again and again: polling.
2. Or be called: interrupt.
3. Start with the first.
4. Always stop after a time limit.

**Example in the lab *(made up for teaching)***

"Timeout after 100 ms, status 0x04" appears on the screen. Without the limit, the board would only look dead.

</details>

### Medium

#### What does `volatile` do in firmware, and what does it not do?

**Answer.** It tells the compiler that a value can change by itself, so every read and write must really happen, in order with other volatile accesses. It does **not** make an operation atomic, and it doesn't stop the processor or bus from reordering. For that you need a barrier.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Compilers remove or merge memory accesses that look repeated. A hardware register can change without the program touching it. Atomic means that nothing can interrupt the operation halfway.

Etched writes much of its test code in C, and this is the classic opener.

**Step by step**

1. The compiler removes reads that look useless.
2. Hardware registers change by themselves.
3. `volatile` says: do each read.
4. It doesn't make two steps into one.

**Example in the lab *(made up for teaching)***

Without it, a loop reads the status once and waits for ever. With it, the loop ends after 3 µs.

</details>

#### What happens between reset and `main()`?

**Answer.** The core fetches from a fixed address. Startup code sets the stack pointer, copies initialized data from ROM to RAM, clears the zero-initialized section, sets the interrupt vector table, and calls `main()`. If a global variable has a wrong value at start, suspect the copy or clear step.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

RAM holds random values at power-up, so variables must be filled in first. The stack is memory for function calls. The vector table lists the address of each interrupt handler.

Your first code on a new chip runs here, where nothing is ready yet.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Reset</span></span><span><i aria-hidden="true">→</i><span class="bx">Set the stack</span></span><span><i aria-hidden="true">→</i><span class="bx">Copy start values</span></span><span><i aria-hidden="true">→</i><span class="bx">Clear the rest to 0</span></span><span><i aria-hidden="true">→</i><span class="bx">Set the clock</span></span><span><i aria-hidden="true">→</i><span class="bx">main()</span></span></div><figcaption>What happens before your program starts.</figcaption></figure>

**Step by step**

1. The core reads its start address.
2. It sets the stack.
3. It copies and clears variables.
4. Then it calls `main()`.

**Example in the lab *(made up for teaching)***

A global variable starts with rubbish. The step that sets variables to zero had the wrong end address.

</details>

#### What belongs in a HAL, and what doesn't?

**Answer.** The hardware layer holds register addresses, bit fields and safe sequences, behind functions such as `hbm_init()`. Tests call those functions. Test logic stays out of it, so the same test runs on emulation, FPGA and silicon with only the HAL's platform settings changed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

HAL means hardware abstraction layer. It is a translator between "what I want" and "how this chip does it". Keeping test logic out means only one layer changes for a new platform.

It decides whether tests can be used again on the next chip.

**Step by step**

1. Below: addresses and bits.
2. Above: what to test.
3. Between them: simple functions.
4. Only the lower part changes for a new chip.

**Example in the lab *(made up for teaching)***

A new chip moves 200 registers. One file changes, and 300 tests stay as they are.

</details>

#### What are the rules for an interrupt handler?

**Answer.** Keep it short, don't block, clear the source before returning, and mark data shared with the main code as volatile, with a guard around multi-step updates. If the source isn't cleared, the handler runs again at once and the system looks hung.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

While the handler runs, normal code is stopped. Shared data can be seen half-updated if an interrupt lands in the middle of a change, so the update is protected.

Mistakes here look like hardware bugs.

**Step by step**

1. Do little.
2. Never wait.
3. Clear the cause.
4. Protect what you share.

**Example in the lab *(made up for teaching)***

A handler forgets to clear its source. The main program stops, though the chip is fine.

</details>

#### Why might a register write seem to have no effect?

**Answer.** The block has no clock or is still in reset. The write is sitting in a buffer. The address or width is wrong. The register is locked or read-only. Or the bit clears itself. Read it back first: that also pushes the write out on many buses.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A write passes through a bus and buffers before it reaches the block. A block without a clock can't store anything. A read forces earlier writes to finish first on many buses.

It happens in the first hour with every new block.

**Step by step**

1. Does the block have a clock, and is it out of reset?
2. Has the write arrived? Read it back.
3. Is the address right?
4. May this register be written at all?

**Example in the lab *(made up for teaching)***

The value reads back as 0. The block's clock was off, and turning it on solves it.

</details>

#### What changes when firmware moves from emulation to silicon?

**Answer.** Emulation runs perhaps a thousand times slower or worse, so timeouts and delays need scaling. Analog blocks such as PHYs are usually replaced by models, so real training runs for the first time on silicon. Visibility drops from every signal to registers and trace.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Emulation runs the real design on special hardware at around a MHz. A PHY is the analog part that drives the pins. It can't be emulated, so its first true test is on silicon.

You will do exactly this step here, so name what surprises people.

**Step by step**

1. The real chip is far faster, so waits are wrong.
2. Real analog parts must be set up.
3. Memory starts with random values.
4. You can see much less.

**Example in the lab *(made up for teaching)***

A wait of 1,000 loops was long enough on the emulator. On silicon it lasts 1 µs, and the block needs 50.

</details>

#### You have three chip generations in progress. How do you stop the test code splitting into three copies?

**Answer.** One repository, with shared tests and a thin layer per chip, chosen at build time. Generate register headers from the design's register description, never by hand. Run a small suite for all three on every change, so that a change for one chip can't silently break another.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Copies drift apart, and a fix in one is forgotten in the others. A thin layer per chip holds only the differences. Generated headers always match the design.

They build chips quickly, so this problem is real for them.

**Step by step**

1. One place for the code.
2. Shared tests.
3. A thin part for each chip.
4. Make the register lists from the design files.
5. Test all three on each change.

**Example in the lab *(made up for teaching)***

A fix for chip B breaks chip A. The automatic check shows it in ten minutes and not in three weeks.

</details>

### Advanced

#### How do caches and DMA interact?

**Answer.** A DMA engine reads memory, while the CPU's newest data may still be in its cache. Clean the cache before the device reads, and invalidate it before the CPU reads what the device wrote. Forgetting this gives stale data that appears only sometimes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DMA moves data without the CPU. The cache is the CPU's private copy, so the two can disagree. Clean pushes the CPU's copy out to memory, and invalidate throws it away.

AI chips move huge amounts of data this way.

**Step by step**

1. The CPU's new data sits in its cache.
2. The device looks only in memory.
3. So push it out first.
4. In the other direction, throw away old copies before reading.

**Example in the lab *(made up for teaching)***

Results are wrong only in the first run after a change. The device had read the data of the run before.

</details>

#### Why does low-voltage operation make validation harder?

**Answer.** Close to the transistor threshold, small changes in voltage, temperature or process change speed a lot. Margins shrink, droop matters more, and SRAM cells often fail before logic does. So shmoo each block separately, and test cold as well as hot.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Threshold voltage is where a transistor starts to conduct. Near it, speed changes sharply with small voltage changes. Unusually, circuits there can be slower when cold.

Low voltage saves power, and everything becomes more sensitive.

**Step by step**

1. Near its limit, a transistor slows a lot for a small change.
2. So noise and cold matter more.
3. Memory cells often fail first.
4. Test each block alone.

**Example in the lab *(made up for teaching)***

At 0.75 V, 10 mV changes the speed by 2%. At 0.55 V, the same 10 mV changes it by 8.

</details>

#### First silicon is powered, and the UART prints nothing.

**Answer.** Read the chip ID over JTAG. If that works, halt the core and look at the program counter. At the reset address: it never started. In a fault handler: read the fault cause. Running normally: the problem is the UART pins, clock or baud rate. One JTAG read splits the problem in three.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A UART is the simplest text output, but it still needs clock, pins and baud rate. JTAG needs much less. The program counter says which instruction the core is on.

It is the most likely first-day problem for this job.

**Step by step**

1. Does the chip answer over JTAG?
2. Where is the program?
3. At the start: it never ran.
4. In an error handler: read why.
5. Running: look at the output pin.

**Example in the lab *(made up for teaching)***

The program runs in a normal loop. The text goes to UART1, and the cable is on UART0.

</details>

#### An HBM test passes with printf debugging and fails without it.

**Answer.** The print changes timing. Replace it with writes to a memory buffer, which are far quicker. Suspect a missing wait, a missing barrier, or a training step that needs more time. Look for a status bit that should have been polled.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Printing over a UART takes milliseconds, which is a very long wait for a chip. If a bug disappears when code gets slower, the code was probably too early for something.

Printing takes time, and that time can hide the bug.

**Step by step**

1. With print: slow, and it passes.
2. Without: fast, and it fails.
3. So something needs more time.
4. Find the status bit to wait for.

**Example in the lab *(made up for teaching)***

One line waits for "training done", and the test passes at full speed with no print.

</details>

#### The same firmware passes on emulation and hangs on silicon.

**Answer.** Find the last completed step from a progress code written to a register. Compare what differs there: real PHY, real clocks, uninitialized memory. Emulators often start memory at zero and silicon doesn't, so an uninitialized read is a leading suspect.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A progress code is a number written at each step, so the last one shows where it stopped. Uninitialized memory holds random values on silicon, and code that reads it behaves differently.

It uses what you know about both worlds.

**Step by step**

1. How far did it get? Write a number after each step.
2. What is different at that step?
3. Real parts, real clocks, random memory.
4. Test the most likely one.

**Example in the lab *(made up for teaching)***

The last number is 7. Step 8 uses a variable that was never set. On the emulator it happened to be 0.

</details>

#### A compute block gives one wrong result in ten million.

**Answer.** Save inputs, expected and actual output, and compare which bits differ. Repeat on the same unit, another unit and another chip. Then vary voltage and frequency. If more voltage fixes it, it is a timing margin. If it never moves with voltage, look for a logic or software race.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A wrong result without a crash is silent data corruption. Higher voltage makes logic faster, so if it helps, data was arriving late. Which bits differ can show which part of the circuit is slow.

One in ten million sounds small, and an AI chip makes that many sums in a blink.

**Step by step**

1. Save input and output.
2. Which bits are wrong?
3. Same unit, another unit, another chip?
4. More voltage: does it help?

**Example in the lab *(made up for teaching)***

It is always bit 23 in one unit, and 15 mV more removes it. So one path is slightly too slow.

</details>

#### Live coding (C): wait for a status bit, with a timeout, then update one field without disturbing the rest.

**Answer.** Talk through `volatile`, the unsigned mask, and what the caller learns on failure. The loop counts reads. On hardware, use a timer instead, because a count changes with clock speed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A mask selects the bits to change. Read-modify-write keeps the others as they were. `UINT32_C(1)` makes an unsigned constant, because shifting a signed number into the top bit isn't safe in C.

It has three small traps: the time limit, the mask and `volatile`.

**Step by step**

1. Read the status.
2. Ready? Go on.
3. Too long? Return an error.
4. Then read the register, change only your bits, and write it back.

**Example in the lab *(made up for teaching)***

The register is 0xF3, and you set bits 5:4 to 01. The result must be 0xD3, with all others unchanged.

**Show the code**

```c
#include <assert.h>
#include <stdbool.h>
#include <stdint.h>

static bool wait_bit(const volatile uint32_t *reg, unsigned bit, uint32_t tries) {
    while (tries--) {
        if (*reg & (UINT32_C(1) << bit)) return true;
    }
    return false;                     /* the caller logs the register value */
}

static void set_field(volatile uint32_t *reg, unsigned shift, unsigned width, uint32_t value) {
    uint32_t mask = (width >= 32 ? UINT32_MAX : (UINT32_C(1) << width) - 1) << shift;
    *reg = (*reg & ~mask) | ((value << shift) & mask);
}

int main(void) {
    volatile uint32_t reg = 0xFFFF00F0;            /* stands in for a real register */
    assert(wait_bit(&reg, 4, 10) && !wait_bit(&reg, 0, 10));
    set_field(&reg, 8, 4, 0xA);
    assert(reg == 0xFFFF0AF0);
    return 0;
}
```

</details>

## Behavioral questions

The ones Etched is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

### Tell me about the hardest bug you have solved, one that crossed hardware and firmware.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Can you work through layers in order and rule each one out with evidence? Give the symptom, your first wrong guess, the measurement that decided it, and the fix. Say "I" for your part and "we" for the team's.

**How to build your answer**

1. Say in one line what was broken and why it mattered.
2. Say what you thought first, even if it was wrong.
3. Name the measurement that settled it.
4. Say what you did and what others did.
5. End with the fix and what changed afterwards.

**Example *(a made-up person, so don't use it as your own)***

"Our camera board froze once a day. I first blamed the firmware. Then I recorded the supply and the log together and saw a dip just before each freeze. A motor started at that moment. I proved it by running the motor from another supply, and the freezes stopped. The board team added a filter, and we now test with the motor on."

**How each company may ask it**

- **Astera Labs:** Tell me about a hard bug
- **NVIDIA:** Your hardest hardware/firmware bug
- **Annapurna Labs (AWS):** Dive Deep: a root cause others missed
- **Etched:** A bug that crossed layers
- **Broadcom:** A system-level bug
- **Apple:** Debugging between hardware and software
- **NXP:** A bug between two parties

</details>

### Tell me about a tool you built that other people used.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Building is half of it, and adoption is the other half. Say who used it, what they did before, and how you kept it working.

**How to build your answer**

1. Say what people did before.
2. Say what your first version did.
3. Say who used it.
4. Say what you changed because of them.
5. Say how you kept it working.

**Example *(a made-up person, so don't use it as your own)***

"People compared log files by eye. I wrote a small script that marked the first difference. Two colleagues tried it and couldn't install it, so I made it one file with one command. Six people used it by summer. I added five tests, so a change couldn't break it quietly."

**How each company may ask it**

- **Astera Labs:** A tool that others used
- **Annapurna Labs (AWS):** Invent and Simplify: a tool you built
- **Apple:** A tool that people adopted
- **Etched:** Code that others depend on
- **Broadcom:** Automation that lasted
- **Google:** Making others more effective
- **Qualcomm:** Improving how others debug

</details>

### Tell me about learning something new quickly.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want your method and not only the result. Name the people you asked, what you read, and the first real thing you did with it.

**How to build your answer**

1. Say what you had to learn and why.
2. Say how you began.
3. Say whom you asked.
4. Say what you did with it first.
5. Say how long it took.

**Example *(a made-up person, so don't use it as your own)***

"I had two weeks to learn a new scope language. On day one I ran the examples. On day two I asked a colleague what beginners get wrong. By day five I had a small script that measured one real board. By the end it did the whole test."

**How each company may ask it**

- **Astera Labs:** Learning something fast
- **Ayar Labs:** Learning a new field
- **Etched:** Learning a skill the job needed
- **NXP:** Learning a new area
- **Qualcomm:** Learning something deep, quickly

</details>

### Tell me about moving fast with little process.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

What you refused to cut says more than what you cut.

**How to build your answer**

1. Say why it had to be quick.
2. Say what you left out.
3. Say what you never leave out.
4. Give the result.

**Example *(a made-up person, so don't use it as your own)***

"We had five days for a show device. I left out the manual and the nice case. I kept the check of the power supply, because people would touch it. It ran for three days at the show without a problem."

</details>

### Tell me about pressure during a bring-up.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want calm habits: notes, clear handovers and rest. Avoid a hero story.

**How to build your answer**

1. Say what was at stake.
2. Say what you did to stay calm.
3. Say how you shared the work.
4. Say how it ended.

**Example *(a made-up person, so don't use it as your own)***

"The first device didn't start, and visitors were coming on Friday. We wrote each step on a board and changed people every six hours, so nobody guessed when tired. On Thursday the night team found it. I had slept, and could present it on Friday."

</details>

### Why do you want to join a startup?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Give a true reason and a true cost. Owning more of the chip usually means less process and support.

**How to build your answer**

1. Give a true reason.
2. Give a true cost.
3. Say why you accept it.

**Example *(a made-up person, so don't use it as your own)***

"In a small company I'd see a product from the first idea to the customer. I know that it means less help and less certainty. I've talked about that with a friend who works in one, and I still want it."

</details>

## Questions to ask them

- Which parts of validation firmware are reused in the production firmware?
- How early does the validation team get an emulation image, and how complete is it?
- At low voltage, what has been hardest to screen for?
- With three generations in parallel, how are engineers split between them?
- When a rack fails at a customer, who debugs it first?
