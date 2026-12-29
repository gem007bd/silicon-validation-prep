---
title: "NVIDIA"
description: "#2 is about *how* silicon gets validated across GPU, SoC and CPU programs: the methods, tools and playbooks other engineers use."
sidebar:
  label: "NVIDIA"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

#2 is about *how* silicon gets validated across GPU, SoC and CPU programs: the methods, tools and playbooks other engineers use. The PCIe role is about proving one interface works.

## The jobs

| No. | Job | Location |
|---|---|---|
| #1 | [Senior Validation Engineer](https://www.linkedin.com/jobs/view/4410873497/) | Hillsboro, OR |
| #2 | [Post-Silicon Validation and Methodology Engineer](https://www.linkedin.com/jobs/view/4416352228/) | Santa Clara, CA |

:::note[Status when checked]
#1 (Hillsboro) is **closed**. #2 is open, but NVIDIA only guaranteed applications until Nov 29, 2026. A third role, not in the 21, is [Senior PCIe Post-Silicon Validation Engineer](https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/US-CA-Santa-Clara/Senior-PCIe-Post-Silicon-Validation-Engineer_JR2009405), JR2009405. Its guaranteed window also ended Nov 29.
:::

## Topics to review

The study guides that matter most for NVIDIA, in order:

- [T04 — Post-silicon bring-up & debug methodology](../../topics/t04-bringup-and-debug/) · [questions](../../questions/t04-bringup-and-debug/)
- [T12 — Lab equipment](../../topics/t12-lab-equipment/) · [questions](../../questions/t12-lab-equipment/)
- [T08 — Low-speed buses](../../topics/t08-low-speed-buses/) · [questions](../../questions/t08-low-speed-buses/)
- [T09 — High-speed interfaces](../../topics/t09-high-speed-interfaces/) · [questions](../../questions/t09-high-speed-interfaces/)
- [T13 — Power, thermal & performance validation](../../topics/t13-power-thermal-performance/) · [questions](../../questions/t13-power-thermal-performance/)
- [T18 — Boards, schematics & bench measurement](../../topics/t18-boards-and-bench-measurement/) · [questions](../../questions/t18-boards-and-bench-measurement/)
- [T16 — Validation infrastructure & CI/CD](../../topics/t16-validation-infrastructure/) · [questions](../../questions/t16-validation-infrastructure/)
- [T15 — Production test & reliability](../../topics/t15-production-test-reliability/) · [questions](../../questions/t15-production-test-reliability/)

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
| PCIe validation | It is the whole of the PCIe role |
| Lab automation tools | #2 asks for automation that other people rely on |
| Pre-silicon **and** post-silicon work | #2 wants coverage moved earlier |
| First-silicon debug | It shows hardware and software root cause |

**Be honest about:** PAM4, Gen6, AI-assisted triage, and the 8+ years in #2.

If you work for a competitor, describe methods and never unreleased products or internal data.

</details>

### Basic

#### What is a GPU?

**Answer.** A graphics processing unit: a chip with thousands of small calculating units that work at the same time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It was made for pictures and turned out to be very good for AI, because both need many simple sums at once.

**Step by step**

1. A CPU does a few hard tasks one after another.
2. A GPU splits one large task into thousands of small ones.
3. All run together, with very fast memory beside them.

**Example in the lab *(made up for teaching)***

Adding two lists of a million numbers takes a CPU core about a millisecond. A GPU does it many times faster, if the data is already in its memory.

</details>

#### What is a PCIe generation, such as Gen5 or Gen6?

**Answer.** A version of the PCIe standard. Each new one roughly doubles the speed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

GPUs get their data through PCIe, so a faster version means less waiting. It also makes the signal harder to keep clean.

**Step by step**

1. Gen4 runs at 16 GT/s on each lane.
2. Gen5 runs at 32.
3. Gen6 runs at 64, with four voltage levels in place of two.

**Example in the lab *(made up for teaching)***

A Gen5 card in a Gen4 slot runs at Gen4. The two agree on the fastest speed that both know.

</details>

#### What is a bring-up playbook?

**Answer.** A written list of steps for the first days with a new chip: what to do, what to expect and when to stop.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

First chips are few and time is short. With a list, nobody has to think from zero at midnight.

**Step by step**

1. Write the steps in order.
2. Write the expected value beside each.
3. Write what to do if it is different.
4. Try the list before the chip arrives.

**Example in the lab *(made up for teaching)***

Step 2 says "expect 0.8 to 1.2 A". The board draws 4 A, so the team stops there and saves the chip.

</details>

#### How do you read a shmoo plot?

**Answer.** It maps pass and fail over two variables, usually voltage and frequency. A clean diagonal edge is a normal speed limit. A vertical wall suggests a fixed limit such as a PLL range. Holes inside the passing area are the interesting part: noise at one frequency, or an unstable test.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each cell of the plot is one run of the test. Low voltage makes logic slow and high frequency gives less time, so failures gather in one corner. Anything that breaks this picture is a clue.

You will read many of these plots, and an interviewer may show you one.

<figure class="svp-fig"><svg viewBox="0 0 320 206" role="img" aria-label="A hole: one spot fails although everything around it passes."><rect x="30" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="30" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="30" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="48" text-anchor="middle" class="on">×</text><rect x="30" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="133.5" y="78" text-anchor="middle" class="on">×</text><rect x="150" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="78" text-anchor="middle" class="on">×</text><rect x="240" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="78" text-anchor="middle" class="on">×</text><rect x="30" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="108" text-anchor="middle" class="on">×</text><rect x="210" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="108" text-anchor="middle" class="on">×</text><rect x="240" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="108" text-anchor="middle" class="on">×</text><rect x="30" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="138" text-anchor="middle" class="on">×</text><rect x="180" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="138" text-anchor="middle" class="on">×</text><rect x="210" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="138" text-anchor="middle" class="on">×</text><rect x="240" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="138" text-anchor="middle" class="on">×</text><rect x="30" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="133.5" y="168" text-anchor="middle" class="on">×</text><rect x="150" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="168" text-anchor="middle" class="on">×</text><rect x="180" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="168" text-anchor="middle" class="on">×</text><rect x="210" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="168" text-anchor="middle" class="on">×</text><rect x="240" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="168" text-anchor="middle" class="on">×</text><text x="150" y="197" text-anchor="middle">Speed →</text><g transform="translate(14 90) rotate(-90)"><text x="0" y="0" text-anchor="middle">Voltage →</text></g><text x="274" y="16" class="q">pass</text><text x="274" y="168" class="q">× fail</text></svg><figcaption>A hole: one spot fails although everything around it passes.</figcaption></figure>

**Step by step**

1. One axis is voltage, and the other is speed.
2. Green passes and red fails.
3. A slanted edge is normal.
4. A straight wall or a hole needs an explanation.

**Example in the lab *(made up for teaching)***

There is a red spot at 1.8 GHz inside the green. The chip next to it has the same one, so it is the design.

</details>

### Medium

#### What changes from PCIe Gen5 to Gen6?

**Answer.** Speed doubles to 64 GT/s, but the symbol rate stays the same because PAM4 carries two bits per symbol. The eye height drops to about a third. Raw errors become normal, so data moves in fixed 256-byte FLITs with light error correction, a CRC and a fast retry ([Synopsys](https://www.synopsys.com/articles/pcie-6-designs.html)).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

NRZ sends one bit per symbol with two voltage levels, and PAM4 sends two bits with four levels. Closer levels mean more raw errors. A FLIT is a fixed-size block, which error correction needs. CRC is a check value that detects damage.

The best-fitting job here is a PCIe one, so Gen6 is home ground.

**Step by step**

1. Twice the data with the same number of symbols.
2. So four levels.
3. So more errors.
4. So repair, check, and resend if needed.
5. This works on blocks of a fixed size.

**Example in the lab *(made up for teaching)***

On Gen5 a repaired error is worth a look. On Gen6 there are many each second, so the test sets a limit and not zero.

</details>

#### How do you measure coverage after silicon arrives?

**Answer.** You can't see every signal, so count what you can: features by operating mode, performance-counter events, on-chip monitors, and which states and error paths were actually entered. Cross these with voltage, temperature and firmware version. Then run the same tests in emulation, where full coverage can be read, to estimate what the silicon run reaches.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Coverage means knowing what has been tested. Simulation can record everything, and silicon can't. Running the same content on both lets you read coverage in one place and trust it in the other.

On silicon you can't see each signal, so you need another way to say "we tested enough".

**Step by step**

1. List features and modes.
2. Count which were used.
3. Read which states were really entered.
4. Cross them with voltage and heat.
5. Look for empty boxes.

**Example in the lab *(made up for teaching)***

The table shows zero runs for "low power, cold". One night fills the box and finds a bug.

</details>

#### Explain DVFS, and where it goes wrong.

**Answer.** The chip moves between voltage and frequency points to match its load. Switching power follows C × V² × f, so 10% less voltage saves about 19%. Bugs sit in the transitions: raising frequency before the voltage settles, a clock switch during a reset, or two controllers asking for different points.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DVFS is dynamic voltage and frequency scaling. A chip needs a certain voltage for each frequency. 0.9² is 0.81, hence the 19%. Most trouble is in the moment of change, not at either end.

All modern GPUs change speed many times a second.

<figure class="svp-fig"><div class="br"><span>Speed</span><i class="" style="width:100%"></i><span>80%</span><span>Voltage</span><i class="" style="width:100%"></i><span>80%</span><span>Power</span><i class="h" style="width:63.74999999999999%"></i><span>51%</span></div><figcaption>Switching power when speed and voltage both go down by 20%.</figcaption></figure>

**Step by step**

1. Less work: slower clock and less voltage.
2. More work: more voltage first, then the clock.
3. The risk is in the change.

**Example in the lab *(made up for teaching)***

100,000 changes run overnight. Three hangs all happen when a change starts during another one.

</details>

#### What is voltage droop, and how do you look for it?

**Answer.** A sudden rise in current makes the supply dip before the regulator can respond. Timing paths slow down and may fail. Create it with workloads that switch quickly between idle and full power. Look at an on-die sensor or sense point, because a probe on the board misses the fastest dips.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Wires resist fast changes in current, so nearby capacitors must supply it for the first nanoseconds. If they can't, voltage drops. Logic slows at lower voltage, so data can arrive too late.

Large GPUs change their current by hundreds of amps, so this is daily work.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Work starts, and the voltage dips three times: chip, package, board. Each dip is slower than the one before. (Not to scale.)"><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,32.8 23.8,32.8 25.5,32.8 27.5,32.8 29.3,32.8 31.1,32.8 33.1,32.8 34.8,32.8 36.6,32.8 38.4,32.8 40.1,32.8 42.1,32.8 43.9,32.8 45.7,32.8 47.7,32.8 49.4,32.8 51.2,32.8 53.0,32.8 54.7,32.8 56.7,32.8 58.5,36.8 60.3,40.8 62.3,44.8 64.0,50.6 65.8,59.4 67.6,72.2 69.3,88.2 71.3,104.2 73.1,115.7 74.9,118.7 76.9,112.2 78.6,98.6 80.4,82.4 82.2,67.8 83.9,57.4 85.9,51.2 87.7,48.2 89.5,46.9 91.5,46.6 93.2,46.7 95.0,47.2 96.8,48.0 98.5,49.0 100.5,50.4 102.3,52.0 104.1,54.2 106.1,56.8 107.8,59.8 109.6,63.2 111.4,67.2 113.1,71.2 115.1,75.5 116.9,79.8 118.7,83.8 120.7,87.4 122.4,90.2 124.2,92.3 126.0,93.4 127.7,93.6 129.7,92.6 131.5,90.9 133.3,88.2 135.3,84.6 137.0,80.8 138.8,76.6 140.6,72.5 142.3,68.3 144.3,64.5 146.1,61.1 147.9,58.1 149.9,55.5 151.6,53.4 153.4,51.8 155.2,50.7 156.9,49.8 158.9,49.3 160.7,49.0 162.5,49.0 164.5,49.0 166.2,49.3 168.0,49.6 169.8,49.9 171.5,50.4 173.5,51.0 175.3,51.7 177.1,52.3 179.1,53.1 180.8,53.9 182.6,54.7 184.4,55.7 186.1,56.6 188.1,57.6 189.9,58.6 191.7,59.7 193.7,60.6 195.4,61.8 197.2,62.9 199.0,64.0 200.7,65.1 202.7,66.2 204.5,67.2 206.3,68.2 208.3,69.1 210.0,70.1 211.8,70.9 213.6,71.7 215.3,72.5 217.3,73.0 219.1,73.4 220.9,73.9 222.9,74.2 224.6,74.4 226.4,74.4 228.2,74.4 229.9,74.2 231.9,73.9 233.7,73.4 235.5,73.0 237.5,72.5 239.2,71.7 241.0,70.9 242.8,70.1 244.5,69.1 246.5,68.2 248.3,67.2 250.1,66.2 252.1,65.1 253.8,64.0 255.6,62.9 257.4,61.8 259.1,60.6 261.1,59.7 262.9,58.6 264.7,57.6 266.7,56.6 268.4,55.7 270.2,54.7 272.0,53.9 273.7,53.1 275.7,52.3 277.5,51.7 279.3,51.0 281.3,50.4 283.0,49.9 284.8,49.3 286.6,49.0 288.3,48.5 290.3,48.2 292.1,47.8 293.9,47.5 295.9,47.2 297.6,47.0 299.4,46.7 301.2,46.6 302.9,46.4 304.9,46.4 306.7,46.2 308.5,46.1 310.5,46.1 312.2,45.9 314.0,45.9" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,116.0 314.0,116.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="80.4" y="135.2">first</text><text x="118.36" y="106.4">second</text><text x="208.88" y="90.39999999999999">third</text><text x="179.68" y="151.2">below the line: too low</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>Work starts, and the voltage dips three times: chip, package, board. Each dip is slower than the one before. (Not to scale.)</figcaption></figure>

**Step by step**

1. Work starts, and current jumps.
2. The supply dips.
3. Circuits are slow for a moment.
4. Make it happen on purpose, by switching work on and off.

**Example in the lab *(made up for teaching)***

Switching at 200 kHz gives the deepest dip, because it matches the board. Other speeds are harmless.

</details>

#### Where would you trust AI in the debug flow, and where not?

**Answer.** Good uses: grouping similar failures, summarising long logs, ranking likely owners and flagging unusual telemetry. Keep a person on root cause, waivers and anything that writes to hardware. Measure it like any tool: labelled past failures, precision, and how many real bugs it missed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AI tools are good at finding similar text and poor at proving a cause. Precision is how many of its suggestions are right. Cheap mistakes are acceptable, and costly ones need a person.

NVIDIA uses its own AI tools, and wants people who know their limits.

**Step by step**

1. Sorting and summarizing: yes.
2. Deciding the cause: a person.
3. Changing hardware: a person.
4. Measure how often it is right.

**Example in the lab *(made up for teaching)***

The tool sorts 300 failures into 12 groups in a minute. One group mixes two bugs, and an engineer sees it.

</details>

#### New silicon arrives in six weeks. What goes in the bring-up playbook?

**Answer.** The order of steps, with an expected value and a stop condition for each: rails and idle current, clocks, reset, ID over JTAG, boot stages, link-up, memory. Add an owner and a fallback for each step, scripts already tested on emulation, and a log format agreed in advance. A playbook is good if someone new can run it at night.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A playbook turns one expert's knowledge into steps anyone can follow. The expected value makes each check objective, and the stop condition prevents damage from carrying on after a bad result.

A playbook lets anyone act well at 2 a.m.

**Step by step**

1. List the steps in order.
2. What should you see at each?
3. When must you stop?
4. Whom do you call?
5. Try it all on the emulator first.

**Example in the lab *(made up for teaching)***

Step 4 says: "ID must be 0x2B8, or stop and call Ana." On the day, it takes 20 seconds to decide.

</details>

#### A regression has 4,000 tests and 300 fail overnight. Go.

**Answer.** Group by failure signature before reading any single log. Remove known issues and lab faults, such as one bad host. Take the largest new group and the most severe one. Find the last good build and bisect. Report groups with owners, not 300 tickets.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One cause usually makes many tests fail with the same message, which is its signature. Bisecting tries the middle build between good and bad, and halves the range each time.

Reading 300 logs one by one would take all week.

**Step by step**

1. Put equal failures together.
2. Take out what is known.
3. Take out broken machines.
4. Start with the largest new group and the worst one.

**Example in the lab *(made up for teaching)***

300 failures become 9 groups. One bad machine explains 140 of them.

</details>

#### Bring-up debug takes too long. How would you shorten it?

**Answer.** Measure first: where do the hours go, between waiting for hardware, reproducing, and analysing? Fix the largest. Common wins are automatic state capture on every failure, a shared known-issue list and remote access to setups. Report the median time to root cause before and after.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

You can only improve what you measure. A median is the middle value, so one very long case doesn't distort it. Time waiting for access or for a repeat is often larger than time spent thinking.

Debug time decides how fast a chip ships, so have a true story ready if you have one.

**Step by step**

1. Where does the time go?
2. Fix the largest part first.
3. Measure again.
4. Show the difference.

**Example in the lab *(made up for teaching)***

Half of the time went to repeating the failure to collect data. Saving the data at the first failure removed that.

</details>

### Advanced

#### Why doesn't Gen6 use the strong FEC that Ethernet uses?

**Answer.** Latency. Strong FEC adds roughly 100 ns, which is too slow for a load/store bus. Gen6 targets a first-bit error rate of 1e-6 and uses FEC costing about 2 ns, and the CRC and retry catch the rest ([Synopsys](https://www.synopsys.com/articles/pcie-6-designs.html)).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

FEC adds extra bits so the receiver can repair errors itself. Stronger codes need to collect longer blocks first, and that waiting is the latency. PCIe can resend a block, so it can use a light code.

It asks why, and the why is about waiting.

**Step by step**

1. Strong repair needs a large block.
2. Waiting for the block takes time, about 100 ns.
3. A processor waiting for memory can't afford it.
4. So repair a little, quickly, and resend the rest.

**Example in the lab *(made up for teaching)***

A read takes 200 ns. With 100 more each way it would take 400, so twice as slow.

</details>

#### At a bit error rate of 1e-6, how often does a FLIT see an error?

**Answer.** A FLIT is 2,048 bits, so about 0.2% of FLITs contain one. On a x16 link a FLIT takes about 2 ns, so corrections happen constantly. The pass criterion must therefore be a rate of corrected FLITs and retries, not "zero errors".

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

2,048 bits × 1e-6 is about 0.002, or 0.2%. When errors are expected, a test can't demand none. It must check that they stay within the rate the correction was designed for.

A quick sum tells you what "normal" looks like.

**Step by step**

1. 256 bytes = 2,048 bits.
2. × 1 in a million.
3. = 0.002, or 0.2%.
4. 500 million blocks a second, so about a million with an error.

**Example in the lab *(made up for teaching)***

A test that expects zero corrections fails on every good board. The limit is set to "less than 0.5% of blocks".

</details>

#### What is L0p, and what would you test?

**Answer.** It lets a FLIT-mode link turn off some lanes to save power while traffic continues on the rest ([Synopsys](https://www.synopsys.com/articles/pcie-6-designs.html)). Test width changes under load, changes requested by both ends at once, a change during error recovery, and that no data is lost or reordered.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

L0 is the normal working state of a link. Older power saving meant stopping the link or retraining it to change width, which interrupts traffic. L0p changes the width while data keeps flowing.

New power features change the link while it works, and that is where bugs hide.

**Step by step**

1. Little traffic: some lanes sleep.
2. Traffic grows: they wake.
3. The data must never stop.
4. Test the change itself, at bad moments.

**Example in the lab *(made up for teaching)***

Going from 16 to 4 lanes works 10,000 times. With an error at the same moment, it hangs once in 300.

</details>

#### A Gen6-capable device runs at Gen5 on one platform only.

**Answer.** Check that both ends advertise 64 GT/s and FLIT mode. Then read whether the link tried and fell back, or never tried. "Never tried" points to configuration or firmware. "Tried and fell back" points to equalization or channel. Compare per-lane margin on a good platform, and swap card, riser and slot in turn.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A link runs at the highest speed both ends support and can sustain. If training at the top speed fails, it settles lower. A riser is an extension board between slot and card, and it adds loss.

One question splits it in two: did it try, or didn't it?

**Step by step**

1. Do both ends say "I can do Gen6"?
2. Did the link try?
3. Never tried: settings.
4. Tried and failed: signal.

**Example in the lab *(made up for teaching)***

The link never tried. This platform's BIOS has Gen6 switched off for that slot.

</details>

#### A chip hangs only when a power state exit meets a PCIe interrupt.

**Answer.** Record both events on one clock. Then force the overlap: sweep the delay between them in small steps rather than waiting for luck. If one window always hangs, disable each feature in turn to see which side matters. Send the window to the RTL team so that it can be reproduced in simulation.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is a race: two events are harmless apart and harmful together. The bad window may be nanoseconds wide, so random runs rarely hit it. Sweeping the delay visits every overlap on purpose.

Two events that rarely meet make the hardest bugs, so you have to force the meeting.

**Step by step**

1. Record both on the same clock.
2. Move one against the other in tiny steps.
3. Find the moment that always fails.
4. Give that moment to the designers.

**Example in the lab *(made up for teaching)***

With a gap of 40 to 55 ns it hangs each time. The design team repeats it in simulation the same day.

</details>

#### Live coding (Python): flag runs whose measurement is far from normal, without letting the outliers hide themselves.

**Answer.** Use the median and the median absolute deviation instead of the mean and standard deviation, because one extreme value moves those. Mention the edge case where all values are equal.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The mean and standard deviation are pulled by extreme values, so a big outlier can make itself look normal. Median absolute deviation measures typical distance from the middle and ignores extremes. 0.6745 scales it to match a standard deviation.

One huge value can hide itself if you use a normal average.

**Step by step**

1. Sort, and take the middle value.
2. How far is each one from it?
3. Take the middle of those distances.
4. Mark what is many times farther.

**Example in the lab *(made up for teaching)***

For 10, 11, 10, 12 and 90, the average is 26.6, and the middle is 11. With the middle, 90 stands out at once.

**Show the code**

```python
from statistics import median

def outliers(runs, k=3.5):
    """runs: {name: value}. Returns names far from the median."""
    if not runs:
        return []
    mid = median(runs.values())
    mad = median(abs(v - mid) for v in runs.values())
    if mad == 0:
        return [n for n, v in runs.items() if v != mid]
    return [n for n, v in runs.items() if 0.6745 * abs(v - mid) / mad > k]

assert outliers({"r1": 10.1, "r2": 10.0, "r3": 9.9, "r4": 14.0, "r5": 10.2}) == ["r4"]
assert outliers({"a": 1, "b": 1, "c": 1}) == []
```

</details>

## Behavioral questions

The ones NVIDIA is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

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

### Tell me about a process you redesigned.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

The question is about change and not code. Explain what was wrong with the old way and how people moved to the new one.

**How to build your answer**

1. Say what was wrong with the old way.
2. Say whom you asked.
3. Say what you tried first, in small.
4. Say how people changed over.
5. Say what got better.

**Example *(a made-up person, so don't use it as your own)***

"Test requests came by email and got lost. I asked four people what they needed and tried a simple shared list with one team for two weeks. They liked seeing the order. Then all teams moved to it, and the waiting time fell from nine days to three."

</details>

### Tell me about a gap in test coverage that you found and closed.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Know your numbers: what counted as an escape, the period, the count before and after, and your part.

**How to build your answer**

1. Say how you found the gap.
2. Say why it hadn't been seen.
3. Say what you added.
4. Say what it found.
5. Know your numbers.

**Example *(a made-up person, so don't use it as your own)***

"All our tests started from power-on. A customer always restarted without switching off. I saw that we never did this, and added a restart test. It failed on the first day, 3 times in 100. We fixed a register that wasn't cleared."

**How each company may ask it**

- **Astera Labs:** Improving test coverage
- **NVIDIA:** A coverage gap you found

</details>

### Tell me about catching quality problems earlier.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

This is "shift-left": finding a bug before silicon is much cheaper than after. Show what moved earlier.

**How to build your answer**

1. Say where bugs were found before.
2. Say what you moved earlier.
3. Say what it found there.
4. Say what that saved.

**Example *(a made-up person, so don't use it as your own)***

"We tested the display only on finished devices. I set up a test with only the board and the display, three weeks earlier. It found a wrong plug on the first day. On finished devices we would have had to open 200 of them."

</details>

### Tell me about changing another team's mind without authority.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Explain what the other team cared about, and how your data spoke to that.

**How to build your answer**

1. Say what you needed and why they said no.
2. Say what they cared about.
3. Say which data fitted that.
4. Say what they did.

**Example *(a made-up person, so don't use it as your own)***

"The software team didn't want to add a log, because it slows the device. I measured it: 0.2% slower. And I showed that our last three bugs had cost them two weeks each. They added it, and could switch it off themselves."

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

- For PCIe, which part of the test plan is hardest to cover on real silicon today?
- How do you decide that a test should move from the lab back to emulation?
- Which AI-assisted workflows are in daily use, and which didn't survive contact with the lab?
- What does PVT sign-off need: which corners, how many parts, and who signs?
- When a bug escapes to a customer, how does it change the methodology?
