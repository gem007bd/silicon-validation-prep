---
title: "Google"
description: "Google designs its own AI chips and runs them in its own data centers."
sidebar:
  label: "Google"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

Google designs its own AI chips and runs them in its own data centers. The team gets each chip from first power-on to working reliably in very large numbers.

## The jobs

| No. | Job | Location |
|---|---|---|
| #5 | [Silicon Validation Engineer, Google Cloud](https://www.linkedin.com/jobs/view/4494307837/) | Sunnyvale, CA |
| #9 | [Staff Silicon Validation Engineer](https://www.google.com/about/careers/applications/jobs/results/102101136483197638-staff-silicon-validation-engineer) | Sunnyvale, CA |
| #10 | [Senior TPU Validation Engineer](https://www.google.com/about/careers/applications/jobs/results/112992800957440710-senior-tpu-validation-engineer) | Mountain View, CA |
| #11 | [Silicon Validation Product Engineer, Google Cloud](https://www.google.com/about/careers/applications/jobs/results/92264119482098374-silicon-validation-product-engineer-google-cloud) | Sunnyvale, CA |

:::note[Status when checked]
#9 and #11 are open, #10 is closed, and #5 no longer appears in Google's own search. One more role, not in the 21, is [Silicon Validation Engineer, Sunnyvale](https://www.google.com/about/careers/applications/jobs/results/112707541040800454-silicon-validation-engineer), posted Dec 22, 2026, which asks for 4 years of post-silicon validation. The answers call it the new role.
:::

## Topics to review

The study guides that matter most for Google, in order:

- [T17 — AI/ML accelerator architecture](../../topics/t17-ai-ml-accelerators/) · [questions](../../questions/t17-ai-ml-accelerators/)
- [T04 — Post-silicon bring-up & debug methodology](../../topics/t04-bringup-and-debug/) · [questions](../../questions/t04-bringup-and-debug/)
- [T09 — High-speed interfaces](../../topics/t09-high-speed-interfaces/) · [questions](../../questions/t09-high-speed-interfaces/)
- [T11 — Memory subsystems](../../topics/t11-memory-subsystems/) · [questions](../../questions/t11-memory-subsystems/)
- [T15 — Production test & reliability](../../topics/t15-production-test-reliability/) · [questions](../../questions/t15-production-test-reliability/)
- [T14 — Pre-silicon validation](../../topics/t14-pre-silicon/) · [questions](../../questions/t14-pre-silicon/)
- [T05 — Python for lab automation](../../topics/t05-python-lab-automation/) · [questions](../../questions/t05-python-lab-automation/)
- [T06 — C/C++ embedded & bare-metal](../../topics/t06-embedded-c-cpp/) · [questions](../../questions/t06-embedded-c-cpp/)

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
| HBM or DDR validation | HBM is named in the new role and in #5 |
| First-silicon bring-up | It is the first duty listed in the new role |
| Pre-silicon **and** post-silicon work | The team works from pre-silicon through production |
| Analysis of AI workloads | It shows an interest in the workload, not just the chip |

**Be honest about:** emulators, production test, and TPU programming. For each one you haven't used, name the nearest thing you have done.

</details>

### Basic

#### What is a TPU?

**Answer.** A Tensor Processing Unit, Google's own chip for AI calculations.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AI is mostly the multiplication of large tables of numbers. A chip built only for that does it with less power than a general one.

**Step by step**

1. The compiler turns an AI model into a plan.
2. Numbers flow from memory into a large grid of multipliers.
3. The results flow out at the other side.
4. Many TPUs are joined for large models.

**Example in the lab *(made up for teaching)***

Before running a real model, an engineer multiplies by a table that should give back the input. Any difference shows a fault.

</details>

#### What is a data center?

**Answer.** A building full of computers that work day and night, with its own power and cooling.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Chips here run at full load for years, and thousands work on one job. So a rare fault in one chip can disturb many others.

**Step by step**

1. Chips sit on boards, boards in servers and servers in racks.
2. Fast networks join them.
3. Programs watch each machine and take out bad ones.

**Example in the lab *(made up for teaching)***

A fault that comes once in 10,000 hours seems rare. With 10,000 chips it happens about every hour.

</details>

#### What is a silent error?

**Answer.** A wrong result with no alarm. The chip gives a wrong number and reports that all is well.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A crash is easy to notice. A wrong number can spread through a long calculation for days.

**Step by step**

1. One circuit is sometimes a little too slow.
2. It gives a wrong bit.
3. Nothing checks that place.
4. The wrong value is used further on.

**Example in the lab *(made up for teaching)***

The same calculation runs on two chips. One gives 4.1250 and the other 4.1172, so one of them is wrong.

</details>

#### How is a TPU different from a GPU?

**Answer.** A GPU runs many threads on flexible cores. A TPU centres on large matrix units, where data flows through a grid of multiply-accumulate cells, and the compiler plans most of the movement. For validation, that means fewer thread races, but heavy dependence on data patterns, memory bandwidth and chip-to-chip links.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A tensor is a multi-dimensional array, and TPU stands for tensor processing unit. Multiply-accumulate is the basic step of matrix maths. With the timing planned in advance, results repeat more exactly.

The TPU is Google's own chip, so this is almost certain to come up.

**Step by step**

1. GPU: many small workers, and the chip decides who does what.
2. TPU: large multiplying blocks, and the compiler decides before.
3. So test the blocks and the data path most.

**Example in the lab *(made up for teaching)***

The same program gives the same timing on a TPU each time, to within a tiny amount. A run that is 5% slower is therefore a clue.

</details>

### Medium

#### What is a systolic array, and how would you test one?

**Answer.** A grid where each cell multiplies, adds and passes values to its neighbour, so each value fetched is used many times. Test with known results: identity, all ones, extreme values and random matrices checked against a software model. Choose patterns so that a single bad cell can be located from the wrong outputs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Data moves through the grid step by step, like blood pumped by the heart, which is where "systolic" comes from. One fetch feeds many cells, which saves memory traffic.

It is the heart of a TPU, and a drawing helps a lot here.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th></th><th>Column 1</th><th>Column 2</th><th>Column 3</th></tr><tr><td>Row 1 in</td><td>× +</td><td>× +</td><td>× +</td></tr><tr><td>Row 2 in</td><td>× +</td><td>× +</td><td>× +</td></tr><tr><td>Row 3 in</td><td>× +</td><td>× +</td><td>× +</td></tr><tr><td>Out</td><td>sum 1</td><td>sum 2</td><td>sum 3</td></tr></table></div><figcaption>Numbers move one cell to the right at each clock. Each cell multiplies, adds and passes on.</figcaption></figure>

**Step by step**

1. Picture a grid of small multipliers.
2. Numbers move from cell to cell at each clock.
3. Each cell multiplies, adds and passes on.
4. So one read from memory is used many times.

**Example in the lab *(made up for teaching)***

A matrix with one single 1 sends a number through one cell only. If the answer is wrong, you know which cell.

</details>

#### Explain HBM from the bottom up.

**Answer.** DRAM dies are stacked, joined by through-silicon vias, and placed beside the processor on an interposer. The bus is very wide and fairly slow per pin. HBM2E runs up to 3.6 Gb/s per pin on 1,024 bits, about 460 GB/s per stack. Each 128-bit channel splits into two pseudo channels ([Synopsys](https://www.synopsys.com/designware-ip/technical-bulletin/hbm3-ip-dwtb.html)).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A through-silicon via is a vertical wire through a die. The interposer is a base with very fine wiring. Many short wires allow a wide bus with low energy per bit.

HBM is named in Google's posting.

<figure class="svp-fig"><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">DRAM die</div><div class="bx st">Base die<span>control and tests</span></div><div class="bx st">Silicon base (interposer)<span>1,024 data wires to the processor</span></div><figcaption>One HBM stack stands beside the processor. A thin silicon base joins them with very many short wires.</figcaption></figure>

**Step by step**

1. Memory dies are stacked like floors.
2. Tiny vertical wires join them.
3. The stack stands beside the chip on a silicon base.
4. 1,024 wires make it fast.

**Example in the lab *(made up for teaching)***

An error report names stack 2, channel 5, bank 3. Knowing the structure, you can say how large the fault can be.

</details>

#### What changes from HBM2e to HBM3?

**Answer.** Rates go to 6.4 Gb/s per pin. The same 1,024 bits become 16 channels and 32 pseudo channels. On-die ECC becomes mandatory, and refresh management is added against row hammer ([Synopsys](https://www.synopsys.com/designware-ip/technical-bulletin/hbm3-ip-dwtb.html)). On-die ECC can hide weak cells, so also read the correction logs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A channel is an independent path into the stack, so more channels means more requests in parallel. Row hammer is when opening one row many times disturbs its neighbours.

It turns "I know the older one" into "I know what changed".

**Step by step**

1. Faster wires: 3.6 to 6.4.
2. More and narrower channels.
3. The memory repairs itself, so look at the repairs.
4. Protection against row hammer.

**Example in the lab *(made up for teaching)***

An HBM2E test expects 8 channels. For HBM3 it must count 16, or it silently tests only half.

</details>

#### What does memory training do?

**Answer.** It finds the timing and voltage point where each group of signals is sampled in the middle of its eye. A trained point can go stale as temperature moves, so test at the temperature extremes after training at one of them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Signals arrive at slightly different times because wires differ. The eye is the safe window for sampling. Training finds its centre, but heat can move the window later.

Many hot-or-cold failures end here.

<figure class="svp-fig"><svg viewBox="0 0 320 70" role="img" aria-label="Training tries each delay step and marks what works. It then stands in the middle."><rect x="5" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="13.6875" y="40" text-anchor="middle" class="on">×</text><rect x="24.375" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="33.0625" y="40" text-anchor="middle" class="on">×</text><rect x="43.75" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="52.4375" y="40" text-anchor="middle" class="on">×</text><rect x="63.125" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="71.8125" y="40" text-anchor="middle" class="on">×</text><rect x="82.5" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="101.875" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="121.25" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="140.625" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="160" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="179.375" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="198.75" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="218.125" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="237.5" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="256.875" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="265.5625" y="40" text-anchor="middle" class="on">×</text><rect x="276.25" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="284.9375" y="40" text-anchor="middle" class="on">×</text><rect x="295.625" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="304.3125" y="40" text-anchor="middle" class="on">×</text><path d="M168.6875 20v30" stroke="var(--ink)" stroke-width="3"/><text x="168.6875" y="13" text-anchor="middle">chosen point</text><text x="5" y="64" class="q">early</text><text x="313" y="64" text-anchor="end" class="q">late</text></svg><figcaption>Training tries each delay step and marks what works. It then stands in the middle.</figcaption></figure>

**Step by step**

1. Try many timings.
2. Keep those that work.
3. Stand in the middle.
4. When it gets hotter, the middle moves.

**Example in the lab *(made up for teaching)***

Set at 25 °C, the link has 10 steps of room. At 95 °C it has 3 on one side and 17 on the other.

</details>

#### What limits real HBM bandwidth?

**Answer.** Row misses, bank conflicts, read-to-write turnarounds, refresh, and uneven spread across channels. Sequential reads can come close to peak and random small accesses fall far below it. Compare against the expected figure for each pattern, not against peak.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A row must be opened before it is read, and each bank has one open at a time. Turnaround is the gap when the bus changes direction. Refresh rewrites cells so that they keep their data.

Peak is a number for a data sheet. Real programs get less, and you must say why.

**Step by step**

1. Changing rows costs time.
2. Changing between read and write costs time.
3. Refresh costs time.
4. Some channels are busy while others sleep.

**Example in the lab *(made up for teaching)***

In order: 88% of peak. Random small reads: 22%. Both are normal for their kind.

</details>

#### What is RAS, and how do you test it?

**Answer.** Reliability, availability and serviceability: detect, correct, contain and report errors. Inject errors at each point, then check that the right counter moves, the right severity is reported, and bad data never reaches software as if it were good.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Reliability is failing rarely, availability is staying up, and serviceability is being easy to repair. Poisoned data is data marked as bad so that nobody uses it by mistake.

With tens of thousands of chips, errors happen each day, so handling them is a feature.

**Step by step**

1. Find it.
2. Repair it or stop it.
3. Count it.
4. Tell someone.
5. Test by making errors on purpose.

**Example in the lab *(made up for teaching)***

A bad bit is sent into a link. The link repairs it, and the counter moves by one. If the counter stays at zero, that is a bug.

</details>

#### ATE, SLT and validation: who catches what?

**Answer.** ATE checks each chip quickly with structural patterns. System Level Test runs real software on each chip for longer. Validation studies a few chips deeply to find design problems. Moving a test earlier in this chain saves cost, if the earlier stage can see the fault.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Structural patterns check that gates and wires work. A defect is a problem in one chip, and a design bug is in all of them. Validation looks for bugs, and test looks for defects.

It shows that you know the whole chain and your place in it.

**Step by step**

1. Validation: is the design good? A few chips, for months.
2. ATE: is this chip good? Seconds.
3. SLT: does this chip do its job? Minutes.
4. Catch it as early as you can.

**Example in the lab *(made up for teaching)***

One fault is found by SLT 40 times a week. A new 50 ms test at ATE finds 38 of them, and that is much cheaper.

</details>

#### A model runs 15% slower on silicon than predicted.

**Answer.** Check that clocks aren't being throttled. Use counters to find what the matrix unit waits for: memory, chip-to-chip links or the host. Reproduce it with the smallest kernel. Then decide whether the hardware misses its specification, or the model assumed something wrong, such as page hits.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Throttling is the chip slowing down to limit heat or power. A counter shows what the unit waits for. A page hit is a read from an open DRAM row, and a model may assume too many.

The gap can be in the chip or in the prediction, and both happen.

**Step by step**

1. Is the clock as fast as planned?
2. What does the big unit wait for?
3. Find a tiny program that shows it.
4. Compare with the specification.

**Example in the lab *(made up for teaching)***

The unit waits for memory 25% of the time. The model had assumed that all memory channels are used equally, and they aren't.

</details>

#### The first board draws current but the host can't see the chip.

**Answer.** Compare the current with the expected idle value. Check rails, clocks and reset, then the chip's ID over JTAG. If the chip is alive, read the boot stage and the PCIe LTSSM state. The host sees nothing until boot has configured PCIe and the link has trained.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Current shows that something is powered, not that it runs. The chain is power, clock, reset, boot, link. The host sees the chip only after the last step.

"The host can't see it" can have ten reasons, so go in order.

**Step by step**

1. Is the current normal?
2. Power, clock, reset.
3. Does it answer over JTAG?
4. How far did it boot?
5. In which state is the link?

**Example in the lab *(made up for teaching)***

JTAG answers. The boot code stopped at step 3, waiting for a memory chip that isn't soldered on this board.

</details>

### Advanced

#### How do you compare power on silicon with pre-silicon estimates?

**Answer.** Match the conditions first: same workload window, voltage, temperature and process corner. Separate leakage, measured with clocks stopped, from switching power. Then compare block by block to find where the activity assumption was wrong.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Leakage flows even when nothing switches. Switching power depends on activity. A process corner is a chip from the fast or slow end of manufacturing, and it leaks differently.

Power decides how many chips fit into a data center.

**Step by step**

1. Same program, voltage and heat.
2. Leakage alone, with no clocks.
3. Then each block.
4. Where does the estimate start to be wrong?

**Example in the lab *(made up for teaching)***

The model had assumed that the network block is idle 70% of the time. On the chip it is idle 20%.

</details>

#### One chip in a large training job gives slightly wrong numbers, with no error flagged.

**Answer.** Treat it as silent data corruption. Re-run the same step on that chip and on another, and compare exactly. If it follows the chip, narrow by unit with targeted patterns, and sweep voltage, frequency and temperature. Remove it from service, and turn the failing pattern into a screen. Google has published on this in [Cores that don't count](https://research.google/pubs/pub50337/).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Silent data corruption means a wrong answer without a warning. In training, one chip's error spreads to all through shared results. A screen is a test that finds other weak chips.

Google and others have written about this, so it is a real worry and not a puzzle.

**Step by step**

1. Do the same step again on this chip and on another.
2. Compare every bit.
3. It follows the chip: find the unit.
4. Find the voltage and heat that make it worse.
5. Make a test for all others.

**Example in the lab *(made up for teaching)***

One chip gives 0.99998 and all others 1.0. It happens only above 75 °C, in one of its multiply units.

</details>

#### HBM errors appear on one stack, only when hot.

**Answer.** Map them by channel, pseudo channel, bank and pin. One pin suggests the interposer or a marginal lane. One bank suggests the DRAM. A whole stack suggests supply or heat. Then retrain hot, and separate retention from interface faults by changing the refresh rate and the speed one at a time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Heat makes DRAM cells lose charge faster, which is a retention fault and improves with more refresh. It also moves signal timing, which is an interface fault and improves with retraining or lower speed.

HBM is named in the posting, and this shows the method step by step.

**Step by step**

1. Draw a map: channel, bank, pin.
2. One pin: a connection.
3. One bank: the memory.
4. All: heat or supply.
5. Refresh more often. Better? Then cells lose charge.

**Example in the lab *(made up for teaching)***

All errors are in bank 6 of one channel, and double refresh removes them. So it is weak cells and not the link.

</details>

#### Write a test plan for the HBM subsystem. You have ten chips.

**Answer.** Rank the risks: training, bandwidth, thermal, ECC and error handling. Run everything on two chips and the critical tests on all ten, at voltage and temperature corners. Set pass limits first, for example no uncorrectable errors in a fixed soak time. State what ten chips can't prove: rare defects across a full process spread.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Risk decides what gets the most time. Soak means running for a long time. With zero failures in 10 chips, the true failure rate could still be as high as about 26% at 95% confidence.

It checks that you choose under limits and say what you leave out.

**Step by step**

1. What could go wrong, and how bad?
2. Two chips get every test.
3. Ten get the most important ones.
4. Decide what "pass" means before you start.

**Example in the lab *(made up for teaching)***

With 10 chips you can see problems that hit 1 in 4. You can't see 1 in 1,000, and the plan says so.

</details>

#### Live coding (Python): given log lines `time,chip,event`, return the chips with more than N errors in any 60-second window.

**Answer.** Keep a queue of error times per chip. For each new error, drop times older than 60 seconds, then check the length. Say that it assumes sorted input, and that each time enters and leaves the queue once, so the work grows with the number of lines.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is a sliding window. A `deque` is a list that is quick to change at both ends, so new times go in on the right and old ones leave on the left. Each chip gets its own.

It is a typical live task: small, with one idea that must be right.

**Step by step**

1. Keep a list of times for each chip.
2. A new error comes: add it.
3. Remove all that are older than 60 seconds.
4. More than N left? Report the chip.

**Example in the lab *(made up for teaching)***

With N = 2 and times 0, 30, 59 and 200, the chip is reported at 59. At 200 only one is left.

**Show the code**

```python
from collections import defaultdict, deque

def noisy_chips(lines, limit, window=60.0):
    recent, noisy = defaultdict(deque), set()
    for line in lines:
        ts, chip, event = line.strip().split(",", 2)
        if event != "ERROR":
            continue
        times = recent[chip]
        times.append(float(ts))
        while times[0] <= times[-1] - window:   # keep only the last 60 seconds
            times.popleft()
        if len(times) > limit:
            noisy.add(chip)
    return noisy

log = ["0,A,ERROR", "10,A,ERROR", "20,B,ERROR", "50,A,ERROR", "90,B,ERROR", "95,B,OK"]
assert noisy_chips(log, limit=2) == {"A"}
```

</details>

## Behavioral questions

The ones Google is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

### Tell me about a problem with no clear owner.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want someone who picks up a problem without waiting to be told, and still keeps the right people informed.

**How to build your answer**

1. Say what the problem was and why nobody had it.
2. Say why you picked it up.
3. Say whom you told.
4. Say how it ended, and who owns it now.

**Example *(a made-up person, so don't use it as your own)***

"The lab's shared test machine failed every Monday, and everybody just restarted it. I told my manager that I'd give it four hours. A weekly backup filled the disk. I moved the backup, wrote a short note, and the lab manager now owns it."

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

### Tell me about a decision you made with data.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show the choice you had, the data you used and what you decided not to do.

**How to build your answer**

1. Say which options you had.
2. Say what data you had, and what you didn't.
3. Say what you chose and why.
4. Say what you gave up.

**Example *(a made-up person, so don't use it as your own)***

"I had time for either more temperatures or more boards. Past data showed that boards differed far more than temperatures. So I tested 20 boards at two temperatures, and not 5 at eight. We found two weak boards. I wrote down that the middle temperatures weren't tested."

</details>

### Tell me about working with limited time.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They are checking how you rank work. Say what you did first, what you dropped and who agreed.

**How to build your answer**

1. Say how much time you had and how much you needed.
2. Say how you ranked the work.
3. Say what you left out.
4. Say who agreed.

**Example *(a made-up person, so don't use it as your own)***

"I had three days for five days of tests. I sorted them by what a customer would notice first. The colour test went out, and the safety test stayed in. My manager agreed by email. We did the colour test a week later, and it passed."

</details>

### Tell me about disagreeing with a colleague.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Two things are checked: that you speak up with reasons, and that you support the decision once it is made.

**How to build your answer**

1. Say what each of you wanted.
2. Say how you listened.
3. Say what decided it.
4. Say how you work together now.

**Example *(a made-up person, so don't use it as your own)***

"I wanted to test every board, and my colleague only one in ten. I asked for the reason, and it was the deadline. We tested all of the first 100 and found no fault. So we went to one in ten. My colleague was right about the time, and I was glad to have the data."

**How each company may ask it**

- **Google:** Disagreeing with a colleague
- **Annapurna Labs (AWS):** Have Backbone; Disagree and Commit

</details>

### Tell me about a time you were wrong.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want honesty and speed. Say what you believed, what proved it wrong, how soon you said so, and what you check now.

**How to build your answer**

1. Say what you believed.
2. Say what showed you that it was wrong.
3. Say how fast you told others.
4. Say what you do differently now.

**Example *(a made-up person, so don't use it as your own)***

"I told the team that a battery was the cause, and we ordered 50 new ones. The fault came back the next day. I told everyone the same morning. The real cause was a loose screw. Now I test an idea on one device before I spend money."

**How each company may ask it**

- **Google:** Being wrong
- **NVIDIA:** A wrong call

</details>

## Questions to ask them

- Which subsystem would this person own first: HBM, interconnect, power or compute?
- How do failures found in the data center get back into the lab's test plan?
- Which bugs do you still find only on silicon, that emulation should have caught?
- How do you screen for silent data corruption, and where in the flow?
- How does the work split between validation, product engineering and the platform team during bring-up?
