---
title: "Qualcomm"
description: "A CPU can run billions of instructions correctly and then fail once."
sidebar:
  label: "Qualcomm"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

A CPU can run billions of instructions correctly and then fail once. The team writes programs that provoke that failure, then finds the reason.

## The jobs

| No. | Job | Location |
|---|---|---|
| #20 | [CPU Post-Silicon Validation Engineer (multiple levels)](https://www.linkedin.com/jobs/view/4381365517/) | Santa Clara, CA |

:::note[Status when checked]
#20 is open with an [Apply button on Qualcomm's site](https://careers.qualcomm.com/careers/job/446717307122), ID 3087562. It hires at several levels.
:::

## Topics to review

The study guides that matter most for Qualcomm, in order:

- [T01 — Digital logic & computer architecture basics](../../topics/t01-computer-architecture/) · [questions](../../questions/t01-computer-architecture/)
- [T06 — C/C++ embedded & bare-metal](../../topics/t06-embedded-c-cpp/) · [questions](../../questions/t06-embedded-c-cpp/)
- [T14 — Pre-silicon validation](../../topics/t14-pre-silicon/) · [questions](../../questions/t14-pre-silicon/)
- [T04 — Post-silicon bring-up & debug methodology](../../topics/t04-bringup-and-debug/) · [questions](../../questions/t04-bringup-and-debug/)
- [T13 — Power, thermal & performance validation](../../topics/t13-power-thermal-performance/) · [questions](../../questions/t13-power-thermal-performance/)
- [T02 — SoC architecture](../../topics/t02-soc-architecture/) · [questions](../../questions/t02-soc-architecture/)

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
| First-silicon root cause | Bring-up is the team's name |
| Memory latency work | It shows memory-system thinking, which carries over to caches |
| UVM and gate-level simulation | It helps in reproducing silicon failures before silicon |

**Be honest about:** assembly, firmware and emulators. The job hires at several levels, so ask the recruiter which one fits.

</details>

### Basic

#### What is a CPU core?

**Answer.** The part of a processor that reads instructions and carries them out. A chip usually has several.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Everything a phone or laptop does runs through a core, so a rare fault in it can appear anywhere.

**Step by step**

1. Fetch the next instruction.
2. Work out what it means.
3. Do it.
4. Store the result.
5. Go on, billions of times a second.

**Example in the lab *(made up for teaching)***

A core adds 2 and 2 correctly for hours, and once gives 6 when it is cold. Repeating it millions of times shows it.

</details>

#### What is Arm?

**Answer.** A company that defines a set of instructions for processors. Chips that follow it are called Arm chips, and nearly all phones use them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A program must match the instruction set of the chip. Arm also has its own rules about memory order, which differ from a PC.

**Step by step**

1. Arm writes the rules.
2. Companies such as Qualcomm build cores that follow them.
3. Software for Arm then runs on all of them.

**Example in the lab *(made up for teaching)***

A test program from a PC must be built again for Arm. It then fails once a day, because it had relied on the PC's stricter order.

</details>

#### What is an instruction set?

**Answer.** The list of commands that a processor understands, such as add, load, store and jump.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is the contract between software and hardware. Validation checks that the chip keeps to it in every case.

**Step by step**

1. The programmer writes code.
2. The compiler turns it into these commands.
3. The core carries them out.

**Example in the lab *(made up for teaching)***

`ADD W0, W1, W2` must put the sum of W1 and W2 into W0. A test tries the largest and smallest numbers too.

</details>

### Medium

#### What is cache coherence, and what does MESI mean?

**Answer.** Coherence means that all cores agree on the value of each address. MESI names a line's state: Modified, Exclusive, Shared or Invalid. A write needs the line in Modified or Exclusive, so other copies are invalidated first. Test with several cores writing different words of the same line.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each core has its own cache, so copies of one address can exist in several places. The protocol makes sure that a write is seen by all. A line is usually 64 bytes, so different words share one.

With many cores, this is where the hard bugs are.

**Step by step**

1. Everyone must see the same value at one address.
2. Each line has a state.
3. To write, you must be the only owner.
4. So others lose their copy.

**Example in the lab *(made up for teaching)***

Core 1 writes 7. Core 2 still reads 5 a microsecond later, because the message to drop its copy was lost.

</details>

#### What does the MMU do, and how can it fail?

**Answer.** It turns virtual addresses into physical ones and checks permissions, keeping recent answers in the TLB. Typical failures: a stale TLB entry after a mapping changes, a wrong permission check, or a load crossing two pages when only the second one faults.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Virtual memory gives each program its own address space. The memory management unit translates each address in pages. A fault is how it reports that a page is missing or not permitted.

Each memory access passes through it, so its bugs hit everything.

**Step by step**

1. The program's address goes in.
2. The real address comes out.
3. Is this program allowed?
4. Old answers must be thrown away when the map changes.

**Example in the lab *(made up for teaching)***

A read that starts in one page and ends in the next uses the rights of only the first. That is a security bug.

</details>

#### What are Arm exception levels?

**Answer.** EL0 runs applications, EL1 the operating system, EL2 a hypervisor and EL3 secure firmware. Bring-up code often starts at the highest level implemented. Test every legal move between levels, and that a lower level can't read a higher level's registers.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Exception levels are layers of privilege, and higher numbers have more power. A hypervisor runs several operating systems on one chip. Moving up happens through an exception, and down through a return.

You need them to read any Arm crash.

**Step by step**

1. EL0: apps.
2. EL1: the system.
3. EL2: runs several systems.
4. EL3: the most trusted code.
5. Lower ones can't touch what belongs to higher ones.

**Example in the lab *(made up for teaching)***

An app tries to change a system setting. The core must refuse and jump to EL1, and the test checks both.

</details>

#### First power-on: the core doesn't fetch its first instruction.

**Answer.** Check rails, clock and reset at the core. Attach by JTAG and see whether the debug logic answers. If it does, halt and read the program counter. Then check that the reset address holds code: read that memory through the debugger. Try the smallest program possible, a branch to itself.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The core starts from a fixed address after reset. It needs power, clock, released reset and readable memory there. A branch to itself needs nothing else, so it isolates the core.

It is day one for a CPU, and each step cuts the problem in half.

**Step by step**

1. Power, clock, reset.
2. Does the debug port answer?
3. Where is the program counter?
4. Is there real code at that address?

**Example in the lab *(made up for teaching)***

The start address holds only 0xFF. The program was written to another place in the flash.

</details>

#### It fails on silicon but not on the emulator.

**Answer.** An emulator has no real timing, voltage or random power-up values. So first ask whether the failure moves with voltage or frequency. If it does, it is electrical, and the emulator will never show it. If not, match the initial state and the timing of outside events, and increase the overlap between them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Emulation copies logic, not physics. If voltage matters, the cause is timing or noise. If it doesn't, it may be logic plus a rare order of events, which the emulator can show once it is arranged.

One question decides whether the emulator can help at all.

**Step by step**

1. Change voltage or speed.
2. The failure moves: electrical. Stay on silicon.
3. It doesn't: logic. Make the emulator match.

**Example in the lab *(made up for teaching)***

Voltage changes nothing. With random start values, the emulator fails too, and now each signal can be seen.

</details>

#### What debug feature would you ask for in the next CPU?

**Answer.** Choose from real pain. Example: a small trace buffer of recent retired branches that survives a hang and can be read by JTAG. Say what it would have saved, what it costs in area and power, and how it is locked on production parts.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A trace buffer is a small memory that records recent events. Branches are enough to rebuild the program's path. It is locked on sold parts because it could leak secrets.

It shows whether you think about the next chip.

**Step by step**

1. Think of the worst debug you know.
2. What would have made it easy?
3. What does it cost?
4. Who may use it on sold chips?

**Example in the lab *(made up for teaching)***

A list of the last 32 jumps, readable after a hang, costs almost no space. It would have saved a three-week search.

</details>

### Advanced

#### Walk through what an out-of-order CPU does with an instruction.

**Answer.** Fetch, decode, rename its registers to remove false dependencies, wait in a scheduler until inputs are ready, execute, then retire in program order. Retiring in order is what makes exceptions precise. Bugs often hide where work is thrown away: a branch mispredict or an exception at the same moment as something else.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Out-of-order means that later instructions can run while earlier ones wait. Renaming gives each result its own hidden register, so reused names don't clash. Retire means make the result official.

Their job is about CPU cores, and this is the full tour.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Fetch</span></span><span><i aria-hidden="true">→</i><span class="bx">Decode</span></span><span><i aria-hidden="true">→</i><span class="bx">Rename registers</span></span><span><i aria-hidden="true">→</i><span class="bx">Wait for inputs</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Execute, in any order</span></span><span><i aria-hidden="true">→</i><span class="bx">Finish in order</span></span></div><figcaption>Instructions start in order, run in any order, and finish in order.</figcaption></figure>

**Step by step**

1. Fetch it, and work out what it is.
2. Give it its own registers.
3. Wait until its inputs are ready.
4. Do it, even if older ones still wait.
5. Finish in the original order.

**Example in the lab *(made up for teaching)***

A slow read from memory takes 300 clocks. Meanwhile 40 later instructions that don't need it are already done.

</details>

#### Coherence and memory ordering: what is the difference?

**Answer.** Coherence is about one address. Ordering is about the order in which different addresses become visible. Arm lets normal loads and stores be reordered, so software uses barriers or acquire/release instructions. A missing barrier is a software bug, and a barrier that doesn't work is a silicon bug.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

CPUs reorder memory accesses for speed. One core never sees the effect on its own data, but another core can. Acquire and release are lighter barriers tied to one load or store.

Arm allows more reordering than x86, so it matters at Qualcomm.

**Step by step**

1. Coherence: one address, one story.
2. Ordering: two addresses, whose change is seen first?
3. Arm may swap them.
4. A barrier keeps the order.

**Example in the lab *(made up for teaching)***

Code that worked for years on a PC fails on Arm once a day. One barrier was missing from the start.

</details>

#### What does a litmus test check?

**Answer.** A tiny program for two or more cores with a known list of allowed outcomes. Example: each core writes one variable, then reads the other's. Arm allows both to read the old value unless a barrier (`DMB`) sits between. Run it millions of times with varied timing. One forbidden outcome is a bug.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An allowed outcome is legal even if it is surprising. A forbidden one means that the hardware broke its own rules. `DMB` is Arm's data memory barrier. The bad case may need rare timing, hence millions of runs.

It is the standard way to test ordering between cores.

**Step by step**

1. Take two or three instructions for each core.
2. List all results that the rules allow.
3. Run it millions of times.
4. Any other result is a bug.

**Example in the lab *(made up for teaching)***

In 50 million runs three allowed results appear. A fourth one appears twice, and that is a hardware bug.

</details>

#### What is a speed path, and how do you find one?

**Answer.** The slowest timing path, which limits frequency. Raise the frequency until a test fails, then stretch one clock cycle at a time to see which cycle's stretch makes it pass. A scan dump then shows which registers captured wrong values. Real speed paths are data-dependent, so test content matters.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every clock cycle, signals must pass through logic to the next flop in time. The slowest route sets the limit. Stretching one cycle gives it more time, so if the test then passes, that is the cycle.

It is the job of a CPU silicon team in one question.

**Step by step**

1. Speed up until it fails.
2. Give one clock more time. Does it pass?
3. That is the clock with the slow path.
4. Read all registers there.

**Example in the lab *(made up for teaching)***

Stretching clock 1,204 makes it pass. Bit 31 of an adder arrives last, so that path is made faster.

</details>

#### Why do random instruction tests need checking built in?

**Answer.** On silicon there is no model running beside the core. Results are checked against a simulator's answer computed earlier, or by running the code twice in different ways and comparing. Checking often matters, because the longer an error travels, the harder it is to trace.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In simulation, a reference model checks each step. A real core only shows its final results. If an error is found a million cycles later, its origin is hard to trace.

A random program is useless if nobody knows the right answer.

**Step by step**

1. Calculate the answer before with a model.
2. Or do the work twice, in two ways.
3. Compare often.
4. The sooner you notice, the easier the search.

**Example in the lab *(made up for teaching)***

With a check each 100 instructions, only 100 are left to look at. With one at the end, there are 10 million.

</details>

#### What is Quick Error Detection (QED)?

**Answer.** A method that rewrites a test so that each instruction is duplicated on a second set of registers, with frequent comparisons. It shortens the time between a bug and its detection, which can otherwise reach [millions or billions of cycles](https://arxiv.org/pdf/1711.06541).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Error detection latency is the time between the bug and its first visible sign. Running everything twice on separate registers, then comparing, shows a mismatch within a few instructions.

It is a known method, and mentioning it shows reading.

**Step by step**

1. Do each instruction twice, with other registers.
2. Compare both results soon.
3. A difference shows up at once.

**Example in the lab *(made up for teaching)***

A bug that crashed the program after a second is now noticed within a few hundred clocks.

</details>

#### A failure appears on one core in fifty chips, only at high frequency and low voltage.

**Answer.** That suggests a speed path. Confirm that a little more voltage or less frequency clears it. Compare temperatures: at low voltage many modern circuits are slower when *cold*. Shrink the test, find the failing cycle, and ask whether it is one weak chip or the slow end of normal.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A speed path is slow logic that sets the maximum clock. High frequency gives less time, and low voltage makes logic slower. Chips vary, and a few are always at the slow end.

One core in fifty chips is a weak part, and also a warning for the design.

**Step by step**

1. More voltage helps? Speed path.
2. Colder is worse? Also typical at low voltage.
3. Make the test short.
4. Find the clock and the path.

**Example in the lab *(made up for teaching)***

It fails at 0.62 V and 5 °C, and passes at 0.64. The path turns out to be the slowest one on all chips.

</details>

#### Linux crashes after hours, in a different place each time.

**Answer.** Different places suggest corrupted memory or state, not one bad instruction. Look for a pattern in the damaged data: one bit, one cache line, one core. Turn features off one at a time (a prefetcher, a power state, a core). Then replace Linux with a small stress test built around the suspect.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

When memory is corrupted, the crash happens later, wherever the bad value is used. So the crash location tells you little, and the damaged data tells you more. A prefetcher loads data ahead of time.

A different crash each time means that something was already broken before.

**Step by step**

1. What does the damaged data look like?
2. One bit, one line, one core?
3. Switch features off, one by one.
4. Switch cores off.

**Example in the lab *(made up for teaching)***

It never crashes with core 3 off. With only core 3 on, it crashes within 20 minutes.

</details>

#### Live question: what does this loop do, and where is the off-by-one risk?

**Answer.** It sums `w1` 32-bit words starting at address `x0`. The check comes first, so a count of zero is safe. If the check came only at the end, a zero count would wrap round and run about four billion times.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`w` names are the 32-bit halves of the registers, and `x` are the full 64 bits. `cbz` jumps if a value is zero. `subs` subtracts and sets flags, and `b.ne` jumps back if the result wasn't zero.

Reading assembly is part of the job, so practise a few short loops.

**Step by step**

1. Is the count zero? Then leave at once.
2. Add one number.
3. Go to the next.
4. One less to do.
5. Again?

**Example in the lab *(made up for teaching)***

With a count of 0, the wrong version goes from 0 to 4,294,967,295 and runs on.

**Show the code**

```asm
        mov   w2, #0            // sum = 0
        cbz   w1, done          // nothing to add
loop:   ldr   w3, [x0], #4      // load a word, then move the pointer
        add   w2, w2, w3
        subs  w1, w1, #1        // count down and set flags
        b.ne  loop
done:   mov   w0, w2            // return value goes in w0
        ret
```

</details>

## Behavioral questions

The ones Qualcomm is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

### Tell me about a failure that was hard to reproduce.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

The skill is raising the failure rate. Say how often it failed, what you changed to make it fail more, and how that led to the cause.

**How to build your answer**

1. Say how rarely it failed.
2. Say how you made it fail more often.
3. Say which change moved the rate.
4. Say how that led to the cause.

**Example *(a made-up person, so don't use it as your own)***

"A printer lost its connection about once in 400 starts. I ran ten printers in a loop all night. In a cold room it became 1 in 15. So I looked at what is slow when cold, and found a clock that wasn't ready yet. A longer wait fixed it, and 5,000 starts passed."

</details>

### Tell me about working with the design team on a bug.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Designers trust evidence. Describe the smallest failing case you gave them and what convinced them.

**How to build your answer**

1. Say what you had seen.
2. Say how you made it small enough for them.
3. Say what they added.
4. Say how you proved the fix together.

**Example *(a made-up person, so don't use it as your own)***

"The designers couldn't repeat my failure, because my test took an hour. I cut it to eight register writes. They ran those in simulation, and saw the wrong state the same day. I then ran their fix on 20 boards overnight."

**How each company may ask it**

- **Qualcomm:** Working with design on a bug
- **SambaNova:** Helping the design team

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

### Tell me about test content that found real bugs.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Name how you chose the tests. One specific bug is more convincing than a percentage.

**How to build your answer**

1. Say what you were testing.
2. Say how you chose the tests.
3. Name one bug.
4. Say how bad it could have been.

**Example *(a made-up person, so don't use it as your own)***

"For a new camera I tested what happens when the cable is pulled out during a picture. Nobody had planned it, but people do it. The camera needed a full restart each time. We fixed it before the sale began, and it would have been our most common complaint."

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

### Tell me about a disagreement on root cause.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

The best answer is an experiment that both sides agreed would settle it.

**How to build your answer**

1. Say what each side believed.
2. Say which experiment both accepted.
3. Say what came out.
4. Say what you did next.

**Example *(a made-up person, so don't use it as your own)***

"I thought the cable was bad, and a colleague thought it was the plug. We agreed before the test: new plug on the old cable. If it works, it's the plug. It worked. I said, 'You were right', and we changed all plugs of that type."

</details>

## Questions to ask them

- How is the work split between writing test content and debugging failures?
- How much runs bare-metal, and when do you move to a full operating system?
- What share of silicon failures can you reproduce on the emulator?
- Which debug feature has paid for itself most often?
- At my level, how much CPU background do you expect on the first day?
