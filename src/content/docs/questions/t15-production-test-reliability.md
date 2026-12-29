---
title: "T15 questions \u2014 Production test and reliability"
description: "33 interview questions on production test and reliability, with answers."
sidebar:
  label: "T15 Production test and reliability"
  order: 15
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**33 questions**, from the basics up. 11 of the 21 jobs ask for this topic. Study guide: [T15 — Production test & reliability](../../topics/t15-production-test-reliability/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is production test?

**Answer.** It is the quick test that every single chip must pass before it is sold.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Even with a perfect design, some chips have manufacturing damage. Customers must not get those.

**Step by step**

1. Test each die on the wafer.
2. Package the good ones.
3. Test again, at chosen voltage and temperature.
4. Sort by result: good, slower grade, or scrap.

**Example in the lab *(made up for teaching)***

Of 1,000 chips, 920 pass. The other 80 have defects from the factory, and the test finds them in a few seconds each.

</details>

### What is the difference between a defect and a design bug?

**Answer.** A defect is damage in one chip. A design bug is a mistake that every chip has.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The question "one part or all parts?" decides who fixes it: the factory, or the design team.

**Step by step**

1. Test several chips under the same conditions.
2. If only one fails, suspect a defect.
3. If all fail in the same way, suspect the design.
4. If a few fail at the edge of conditions, suspect a design with too little margin.

**Example in the lab *(made up for teaching)***

One chip in 50 has a dead memory bank. The other 49 are fine at every corner. That is a defect.

</details>

### What is yield?

**Answer.** Yield is the share of manufactured chips that work.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It decides the cost of each good chip. A big drop also warns that something in the process or the test has changed.

**Step by step**

1. Count the good chips.
2. Divide by all the chips made.
3. Follow it by batch and by test, to see where parts are lost.

**Example in the lab *(made up for teaching)***

Yield falls from 90% to 78% in one week. All of the extra failures are in one test, and the tester has a worn socket.

</details>

### What is margin?

**Answer.** Margin is the distance between where you run and where it stops working.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip with no margin passes today and fails when it is hotter, older or on another board.

**Step by step**

1. Run at normal conditions.
2. Move one condition until it fails.
3. The difference is the margin.
4. Compare it between chips, lanes and temperatures.

**Example in the lab *(made up for teaching)***

A chip runs at 0.80 V and fails at 0.70 V, so it has 100 mV of margin. Another fails at 0.78 V. Both pass, but the second is at risk.

</details>

### What is reliability?

**Answer.** Reliability is how likely a chip is to keep working for its whole life.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip can be perfect on day one and wear out too soon. Customers expect years of use.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="How often parts fail over their life."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,23.2 25.2,40.6 28.4,55.4 31.6,68.0 34.8,78.9 38.4,88.0 41.6,95.8 44.8,102.6 48.0,108.3 51.2,113.3 54.4,117.4 57.6,121.0 60.8,124.0 64.0,126.6 67.6,128.8 70.8,130.7 74.0,132.3 77.2,133.6 80.4,134.7 83.6,135.8 86.8,136.6 90.0,137.3 93.2,137.9 96.8,138.6 100.0,138.9 103.2,139.4 106.4,139.7 109.6,140.0 112.8,140.2 116.0,140.3 119.2,140.5 122.4,140.6 126.0,140.8 129.2,140.8 132.4,141.0 135.6,141.0 138.8,141.1 142.0,141.1 145.2,141.1 148.4,141.1 151.6,141.1 155.2,141.1 158.4,141.1 161.6,141.1 164.8,141.1 168.0,141.1 171.2,141.0 174.4,141.0 177.6,141.0 180.8,140.8 184.4,140.8 187.6,140.6 190.8,140.5 194.0,140.5 197.2,140.3 200.4,140.2 203.6,139.8 206.8,139.7 210.0,139.4 213.6,139.2 216.8,138.9 220.0,138.4 223.2,138.1 226.4,137.6 229.6,137.1 232.8,136.5 236.0,135.8 239.2,135.0 242.8,134.2 246.0,133.3 249.2,132.2 252.4,130.9 255.6,129.4 258.8,127.8 262.0,126.1 265.2,124.0 268.4,121.8 272.0,119.0 275.2,116.2 278.4,112.8 281.6,109.0 284.8,104.8 288.0,99.8 291.2,94.4 294.4,88.2 297.6,81.1 301.2,73.3 304.4,64.3 307.6,54.1 310.8,42.6 314.0,29.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="57.04" y="68">early</text><text x="132.96" y="125.6">normal use</text><text x="232.23999999999998" y="68">wearing out</text><text x="314" y="181" text-anchor="end" class="q">Age →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Failures →</text></g></svg><figcaption>How often parts fail over their life.</figcaption></figure>

**Step by step**

1. Use heat and voltage to make parts age faster.
2. Test them before and after.
3. Calculate how many would fail in normal use.

**Example in the lab *(made up for teaching)***

231 chips run hot for 1,000 hours, which is like years of normal use. If none fail, the team can state a limit for the failure rate.

</details>

### What is a shmoo plot?

**Answer.** It is a table of pass and fail results, usually with voltage on one side and frequency on the other.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One picture shows where a chip works, how much margin it has, and often what kind of problem it has.

<figure class="svp-fig"><svg viewBox="0 0 320 206" role="img" aria-label="Each square is one test. The slanted edge is normal: more voltage allows more speed."><rect x="30" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="30" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="30" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="48" text-anchor="middle" class="on">×</text><rect x="30" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="78" text-anchor="middle" class="on">×</text><rect x="240" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="78" text-anchor="middle" class="on">×</text><rect x="30" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="108" text-anchor="middle" class="on">×</text><rect x="210" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="108" text-anchor="middle" class="on">×</text><rect x="240" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="108" text-anchor="middle" class="on">×</text><rect x="30" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="138" text-anchor="middle" class="on">×</text><rect x="180" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="138" text-anchor="middle" class="on">×</text><rect x="210" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="138" text-anchor="middle" class="on">×</text><rect x="240" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="138" text-anchor="middle" class="on">×</text><rect x="30" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="133.5" y="168" text-anchor="middle" class="on">×</text><rect x="150" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="168" text-anchor="middle" class="on">×</text><rect x="180" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="168" text-anchor="middle" class="on">×</text><rect x="210" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="168" text-anchor="middle" class="on">×</text><rect x="240" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="168" text-anchor="middle" class="on">×</text><text x="150" y="197" text-anchor="middle">Speed →</text><g transform="translate(14 90) rotate(-90)"><text x="0" y="0" text-anchor="middle">Voltage →</text></g><text x="274" y="16" class="q">pass</text><text x="274" y="168" class="q">× fail</text></svg><figcaption>Each square is one test. The slanted edge is normal: more voltage allows more speed.</figcaption></figure>

**Step by step**

1. Choose a list of voltages and frequencies.
2. Run the test at each pair.
3. Mark pass or fail.
4. Look at the shape of the border.

**Example in the lab *(made up for teaching)***

The plot passes everywhere except one frequency in the middle. That is strange, and it leads the team to a clock setting used only there.

</details>

### What is scan testing?

**Answer.** Scan joins the chip's flip-flops into long chains in a test mode, so a tester can load and read their values.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without it, most of the logic deep inside couldn't be reached from the pins.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Pattern goes in</span></span><span><i aria-hidden="true">→</i><span class="bx">Flop</span></span><span><i aria-hidden="true">→</i><span class="bx">Flop</span></span><span><i aria-hidden="true">→</i><span class="bx">Flop</span></span><span><i aria-hidden="true">→</i><span class="bx">Result comes out</span></span></div><figcaption>In test mode the flip-flops form one long line.</figcaption></figure>

**Step by step**

1. Shift test values into the chain.
2. Let the logic work for one clock.
3. Shift the results out.
4. Compare them with the expected values.

**Example in the lab *(made up for teaching)***

Bit 4,817 of a chain is wrong on one chip. The tools turn that position into a small group of gates where the damage must be.

</details>

### Explain scan to someone who has never seen it.

**Answer.** In test mode the flops connect into shift registers. You shift in a known state, pulse the functional clock once or twice, and shift out the result. That turns a deep sequential problem into a simple one, because you can set and see the state directly.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Scan is part of DFT, design for test. A test tool generates the patterns automatically. The two steps are called shift (moving data through the chain) and capture (one normal clock).

It is how each made chip is checked in seconds, so any test job will ask it.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Pattern goes in</span></span><span><i aria-hidden="true">→</i><span class="bx">Flop</span></span><span><i aria-hidden="true">→</i><span class="bx">Flop</span></span><span><i aria-hidden="true">→</i><span class="bx">Flop</span></span><span><i aria-hidden="true">→</i><span class="bx">Result comes out</span></span></div><figcaption>In test mode the flip-flops form one long line.</figcaption></figure>

**Step by step**

1. Join all flip-flops into a long line.
2. Push in a known pattern.
3. Let the logic work for one clock.
4. Push the result out and compare.

**Example in the lab *(made up for teaching)***

Bit 412 comes out as 0 and should be 1. That names the few gates in front of flip-flop 412.

</details>

### What is the difference between characterization and qualification?

**Answer.** Characterization measures where the limits are and how parts spread. Qualification is a formal set of stress tests with fixed samples and pass criteria, to show that the product will last.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Characterization is asking "where does it break?" Qualification is asking "will it survive?" Qualification uses heat, voltage, humidity and temperature cycling to speed up ageing.

The words sound alike, and postings use both.

**Step by step**

1. Characterization: "Where is the limit?"
2. Qualification: "Does it pass the standard stress?"
3. The first gives curves, and the second gives yes or no.

**Example in the lab *(made up for teaching)***

First: this chip works from 0.68 to 0.95 V. Second: 231 chips ran hot for 1,000 hours, and none failed.

</details>

### You come from post-silicon validation, not ATE. Why should we hire you for this?

**Answer.** Be direct: "I haven't owned an ATE program. My work is the step before it: finding failures, reducing them to a condition, and proving the cause." Then connect one real example to a production screen, such as a failure you isolated by voltage, frequency or temperature. Don't claim tester experience you don't have.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

ATE turns the knowledge that validation gains into a test of a few milliseconds. The skill that carries over is reducing a failure to a condition: which voltage, frequency, temperature and pattern.

Validation ends where production test begins, and that is a good argument.

**Step by step**

1. Say what you haven't done.
2. Say what you do: find the condition that makes a chip fail.
3. Say how it helps: a test needs exactly that.

**Example in the lab *(made up for teaching)***

A made-up answer in the right shape: "I found that parts failed only below 0.72 V and cold. The test team turned that into a check."

</details>

### What are the three steps of a scan test?

**Answer.** Shift in, capture, shift out.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Capture is the only step where the real logic is tested.

These three steps are the whole idea of scan.

**Step by step**

1. In.
2. One clock of real work.
3. Out and compare.

**Example in the lab *(made up for teaching)***

1,000 flip-flops need about 1,000 clocks in, 1 or 2 to work and 1,000 out.

</details>

### What is overkill?

**Answer.** Rejecting good parts.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is the opposite of an escape, where a bad part passes.

Each good chip thrown away is lost money.

**Step by step**

1. The limit is too strict.
2. A good chip fails.
3. It goes in the bin.

**Example in the lab *(made up for teaching)***

Moving a limit by 5 mV saves 2% of the chips.

</details>

### Which part of the bathtub curve does burn-in target?

**Answer.** Early life.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The curve shows failures over time: high at first, then low, then rising with wear.

Weak chips usually fail soon, so let them fail at the factory.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="How often parts fail over their life."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,23.2 25.2,40.6 28.4,55.4 31.6,68.0 34.8,78.9 38.4,88.0 41.6,95.8 44.8,102.6 48.0,108.3 51.2,113.3 54.4,117.4 57.6,121.0 60.8,124.0 64.0,126.6 67.6,128.8 70.8,130.7 74.0,132.3 77.2,133.6 80.4,134.7 83.6,135.8 86.8,136.6 90.0,137.3 93.2,137.9 96.8,138.6 100.0,138.9 103.2,139.4 106.4,139.7 109.6,140.0 112.8,140.2 116.0,140.3 119.2,140.5 122.4,140.6 126.0,140.8 129.2,140.8 132.4,141.0 135.6,141.0 138.8,141.1 142.0,141.1 145.2,141.1 148.4,141.1 151.6,141.1 155.2,141.1 158.4,141.1 161.6,141.1 164.8,141.1 168.0,141.1 171.2,141.0 174.4,141.0 177.6,141.0 180.8,140.8 184.4,140.8 187.6,140.6 190.8,140.5 194.0,140.5 197.2,140.3 200.4,140.2 203.6,139.8 206.8,139.7 210.0,139.4 213.6,139.2 216.8,138.9 220.0,138.4 223.2,138.1 226.4,137.6 229.6,137.1 232.8,136.5 236.0,135.8 239.2,135.0 242.8,134.2 246.0,133.3 249.2,132.2 252.4,130.9 255.6,129.4 258.8,127.8 262.0,126.1 265.2,124.0 268.4,121.8 272.0,119.0 275.2,116.2 278.4,112.8 281.6,109.0 284.8,104.8 288.0,99.8 291.2,94.4 294.4,88.2 297.6,81.1 301.2,73.3 304.4,64.3 307.6,54.1 310.8,42.6 314.0,29.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="57.04" y="68">early</text><text x="132.96" y="125.6">normal use</text><text x="232.23999999999998" y="68">wearing out</text><text x="314" y="181" text-anchor="end" class="q">Age →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Failures →</text></g></svg><figcaption>How often parts fail over their life.</figcaption></figure>

**Step by step**

1. Many fail early.
2. Then few fail for years.
3. Then they wear out.
4. Burn-in passes the first part quickly.

**Example in the lab *(made up for teaching)***

After a few hours in a hot oven, 5 of 10,000 fail and never reach a customer.

</details>

## Medium

### Stuck-at versus transition faults: why do you need both?

**Answer.** Stuck-at patterns can run slowly and find hard opens and shorts. A resistive defect still reaches the right value, only late, so it passes a slow test. Transition patterns launch a change and capture it at speed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A fault model is a simple stand-in for a physical defect. Stuck-at means a wire is always 0 or 1. Transition means it changes too slowly. At speed means at the real clock frequency.

A chip can be right and too slow, and one kind of test can't see that.

**Step by step**

1. Stuck-at: is a wire fixed at 0 or 1? A slow test is enough.
2. Transition: does it change in time?
3. This needs full speed.
4. So run both.

**Example in the lab *(made up for teaching)***

A thin connection passes every slow test. At full speed the signal comes 80 ps late, and the transition test finds it.

</details>

### Why do companies run SLT if ATE coverage is high?

**Answer.** Structural tests rely on fault models and run in artificial conditions. SLT boots software and exercises shared resources, power states and clock crossings together. The cost is minutes per part, no clean coverage number, and harder diagnosis.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

ATE is the big automatic tester that checks each chip in seconds. SLT is system-level test: the chip runs real software on a board like the product. Fallout is parts that fail.

It shows that finding all bad chips takes two different views.

**Step by step**

1. ATE looks at parts of the chip, quickly.
2. SLT lets it do its real job.
3. Some faults appear only then.
4. It costs minutes for each chip.

**Example in the lab *(made up for teaching)***

0.4% pass all quick tests and then fail while starting Linux. Those would have gone to customers.

</details>

### How do you set a production test limit?

**Answer.** Start from the specification. Measure the distribution across process, voltage and temperature. Subtract a guard band for tester error, bench-to-ATE offset and aging. Then check both sides: how many bad parts escape and how many good parts are lost.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A guard band is extra strictness added to a limit. Overkill is throwing away good parts, and escape is letting bad ones pass. Moving the limit trades one against the other.

Too loose lets bad chips out, and too tight throws good ones away.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Most chips are far from the limit. The test limit is stricter than the promise, to allow for errors and aging."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,164.0 27.0,164.0 31.6,164.0 36.6,163.8 41.6,163.8 46.2,163.7 51.2,163.4 56.2,162.9 60.8,162.1 65.8,160.8 70.8,158.7 75.4,155.8 80.4,151.7 85.4,146.1 90.0,138.7 95.0,129.3 100.0,118.2 104.6,105.4 109.6,91.4 114.6,77.0 119.2,63.2 124.2,50.9 129.2,41.1 133.8,34.9 138.8,32.8 143.8,34.9 148.4,41.1 153.4,50.9 158.4,63.2 163.0,77.0 168.0,91.4 173.0,105.4 177.6,118.2 182.6,129.3 187.6,138.7 192.2,146.1 197.2,151.7 202.2,155.8 206.8,158.7 211.8,160.8 216.8,162.1 221.4,162.9 226.4,163.4 231.4,163.7 236.0,163.8 241.0,163.8 246.0,164.0 250.6,164.0 255.6,164.0 260.6,164.0 265.2,164.0 270.2,164.0 275.2,164.0 279.8,164.0 284.8,164.0 289.8,164.0 294.4,164.0 299.4,164.0 304.4,164.0 309.0,164.0 314.0,164.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="214.7,164.0 214.7,29.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="255.6,164.0 255.6,29.6" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="173.84" y="16.799999999999983">test limit</text><text x="261.44" y="36">promise</text><text x="314" y="181" text-anchor="end" class="q">Lowest working voltage →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Chips →</text></g></svg><figcaption>Most chips are far from the limit. The test limit is stricter than the promise, to allow for errors and aging.</figcaption></figure>

**Step by step**

1. Start with what was promised.
2. How exact is the tester?
3. How much does a chip age?
4. Move the limit by that much.
5. Count the losses on both sides.

**Example in the lab *(made up for teaching)***

The promise is 0.75 V. With 10 mV for the tester and 15 for aging, the limit is 0.725. 1.2% of good chips are lost.

</details>

### What is RAS, and how do you validate it?

**Answer.** Detecting, containing, correcting and reporting errors, so a system stays available. I would inject each error type and check detection, severity, logged address, containment and recovery. I would also test storms, meaning many errors at once, and errors during recovery.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

RAS means reliability, availability and serviceability. Containment stops bad data from spreading. You can't wait for natural errors, so special logic injects them on purpose.

Big systems will have errors, so they must handle them well.

**Step by step**

1. Notice the error.
2. Keep it from spreading.
3. Repair it if possible.
4. Report it with the address.
5. Test each step by causing errors on purpose.

**Example in the lab *(made up for teaching)***

The engineer flips one bit in memory. It is repaired, but the log names the wrong address, and that is a bug.

</details>

### A part works on your bench but fails on ATE.

**Answer.** Assume the setups differ before blaming either. Compare voltage at the die, junction temperature, clock source, reset sequence and test content. Run one golden part and one failing part on both. A constant offset points to sensing or calibration. A failure on one pattern points to timing or test content.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The same chip can see a different voltage in two setups because of sockets and cables. A golden part is a reference with known results, so any difference comes from the setup.

The chip is the same, so something around it is different.

**Step by step**

1. Compare voltage at the chip.
2. Compare temperature.
3. Compare clock and start order.
4. Run a good chip on both.

**Example in the lab *(made up for teaching)***

The tester shows 0.75 V, and at the chip it is 0.72. The socket loses the rest.

</details>

### You are told to cut test time by 30%. How?

**Answer.** Order the tests by unique catches per second. Remove or sample tests that catch nothing unique over a large volume, run more in parallel, and stop at the first failure. Keep rare but serious screens. Prove it on historical data by counting the escapes the shorter program would have allowed. For scale, one second per part on a million parts is about 278 tester-hours.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Test time is money, because testers are expensive. A test that never catches anything another test misses adds cost and no quality. A screen is a test meant to remove one kind of bad part.

Test time is money, and so is a missed bad chip.

**Step by step**

1. Which test catches chips that no other catches? Keep it.
2. Which never does? Check it on samples only.
3. Run tests side by side.
4. Prove it with old data.

**Example in the lab *(made up for teaching)***

Two tests caught nothing in 500,000 chips. Moving them to samples saves 18%, and running more side by side saves the rest.

</details>

### Which fault model finds a wire that is resistive but not broken?

**Answer.** Transition (or path delay).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The value arrives, only late, so a slow test misses it.

It is the reason why slow tests aren't enough.

**Step by step**

1. The wire still conducts.
2. The signal arrives, only late.
3. So test at full speed.

**Example in the lab *(made up for teaching)***

At 50 MHz the chip passes, and at 1.5 GHz it fails.

</details>

### Name one thing SLT exercises that scan does not.

**Answer.** Any of: software-controlled power states, shared-resource contention, clock-domain crossings under real traffic.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Scan tests logic in pieces, and SLT runs the whole chip with software.

It shows why a chip can pass every quick test and still fail.

**Step by step**

1. Scan checks still pictures.
2. SLT runs real programs.
3. Many parts then work together.

**Example in the lab *(made up for teaching)***

A chip fails when the network and the memory are busy at the same moment.

</details>

### Why is a test limit tighter than the specification?

**Answer.** To cover measurement error, aging and untested conditions.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The gap is called the guard band.

The promise must hold on the customer's worst day.

**Step by step**

1. The tester isn't perfect.
2. Chips get slower with age.
3. Keep some distance.

**Example in the lab *(made up for teaching)***

A chip measured at 0.749 V with a promise of 0.750 is not safe to ship.

</details>

### What are the usual HTOL sample size, time and temperature?

**Answer.** 3 lots × 77 parts, 1,000 hours, junction at least 125 °C.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

HTOL uses heat to imitate years of use in weeks.

These numbers come up in every reliability talk.

**Step by step**

1. 3 × 77 = 231 chips.
2. 1,000 hours is about 6 weeks.
3. Heat makes them age faster.

**Example in the lab *(made up for teaching)***

Three different lots show that the result isn't one lucky batch.

</details>

### What does SECDED do?

**Answer.** Corrects a single-bit error and detects a double-bit error.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The letters mean single error correction, double error detection.

It is the basic memory protection in servers.

**Step by step**

1. One wrong bit: repaired.
2. Two wrong bits: noticed and reported.
3. Three may slip through.

**Example in the lab *(made up for teaching)***

A test flips two bits, and the system must stop and report it.

</details>

### Why does failure analysis start with non-destructive steps?

**Answer.** Cutting a part destroys evidence, and you can only do it once.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

X-ray and electrical tests come first, because they change nothing.

There is only one failing chip, and you can't put it back together.

**Step by step**

1. Look and measure from outside.
2. X-ray and heat pictures.
3. Only then open it.

**Example in the lab *(made up for teaching)***

The X-ray shows a crack in a solder ball. If the chip had been cut first, the crack could be blamed on the cut.

</details>

## Advanced

### Fault coverage is 99%. Is that good?

**Answer.** It depends on yield and on the fault model. With 70% yield, the Williams-Brown model predicts roughly 3,600 DPPM at 99%. It also says nothing about defects the model doesn't represent. I would ask about transition and cell-aware coverage and look at actual SLT and field fallout.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DPPM is defective parts per million shipped. Coverage says how many modelled faults the test can see. The lower the yield, the more bad parts exist, so the more slip through the same test.

99% sounds excellent, and for millions of chips it may not be.

**Step by step**

1. Coverage counts only the faults that you listed.
2. Low yield means more bad chips to catch.
3. Some always slip through.
4. So look at real returns too.

**Example in the lab *(made up for teaching)***

With 1 million chips, 3,600 bad ones reach customers. The team wanted 100, so more tests are needed.

</details>

### HTOL ran 231 parts for 1,000 hours with no failures. What can you claim?

**Answer.** Not zero failures. With an acceleration factor of 77, it is below about 52 FIT at 60% confidence. For the stress itself, 0 of 231 shows that less than about 1% would fail, at 90% confidence. The claim also depends on the activation energy being right for the mechanism.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

HTOL is high-temperature operating life. Heat speeds up ageing, and the acceleration factor says by how much. FIT is failures in a billion device-hours. Activation energy describes how strongly heat speeds a mechanism.

"None failed" never means "none will fail", and they want to hear a careful claim.

**Step by step**

1. How many chips, for how long?
2. How much faster does heat age them?
3. That equals many normal hours.
4. With no failures, calculate the highest rate that still fits.

**Example in the lab *(made up for teaching)***

231 chips × 1,000 hours × 77 is about 18 million hours. No failure in that time gives a limit of about 52 FIT.

</details>

### SLT fails 1% of parts that passed ATE. What do you do?

**Answer.** Retest first to remove station and handling problems. Pareto by test, lot, wafer position and station. Then shmoo failing and passing parts to find the condition that separates them. If ATE never tests that condition, add it, and measure the catch rate, overkill and time before proposing it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A Pareto sorts causes by count, so the biggest comes first. A shmoo shows pass and fail over voltage and frequency. The goal is to find a cheap early test that catches what the long one finds.

It asks for an orderly search through many chips.

**Step by step**

1. Test them again.
2. Do they share a wafer, a lot or a station?
3. Under what condition do they fail?
4. Can the quick test copy that condition?

**Example in the lab *(made up for teaching)***

70% of them fail only when two blocks wake together. A short test for that is added, and it catches 9 of 10.

</details>

### The shmoo shows a hole in the middle of the passing region.

**Answer.** Repeat it with finer steps and on a second part, and randomize the order so drift can't draw the shape. If it is real, ask what changes at that frequency: PLL band or divider, a clock ratio between domains, or a power-network resonance. Move one of those and see whether the hole moves.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A shmoo is a pass/fail map. Passing should be continuous, so a hole means that something special happens there. Resonance is when a circuit responds strongly at one frequency.

It is rare and looks impossible, so a calm method matters.

<figure class="svp-fig"><svg viewBox="0 0 320 206" role="img" aria-label="A hole: one spot fails although everything around it passes."><rect x="30" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="30" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="30" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="48" text-anchor="middle" class="on">×</text><rect x="30" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="133.5" y="78" text-anchor="middle" class="on">×</text><rect x="150" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="78" text-anchor="middle" class="on">×</text><rect x="240" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="78" text-anchor="middle" class="on">×</text><rect x="30" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="108" text-anchor="middle" class="on">×</text><rect x="210" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="108" text-anchor="middle" class="on">×</text><rect x="240" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="108" text-anchor="middle" class="on">×</text><rect x="30" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="138" text-anchor="middle" class="on">×</text><rect x="180" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="138" text-anchor="middle" class="on">×</text><rect x="210" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="138" text-anchor="middle" class="on">×</text><rect x="240" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="138" text-anchor="middle" class="on">×</text><rect x="30" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="133.5" y="168" text-anchor="middle" class="on">×</text><rect x="150" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="168" text-anchor="middle" class="on">×</text><rect x="180" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="168" text-anchor="middle" class="on">×</text><rect x="210" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="168" text-anchor="middle" class="on">×</text><rect x="240" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="168" text-anchor="middle" class="on">×</text><text x="150" y="197" text-anchor="middle">Speed →</text><g transform="translate(14 90) rotate(-90)"><text x="0" y="0" text-anchor="middle">Voltage →</text></g><text x="274" y="16" class="q">pass</text><text x="274" y="168" class="q">× fail</text></svg><figcaption>A hole: one spot fails although everything around it passes.</figcaption></figure>

**Step by step**

1. Is it real? Measure again in a random order.
2. Does another chip have it too?
3. What changes at that speed?
4. Move that thing and see if the hole moves.

**Example in the lab *(made up for teaching)***

The hole is at 1.5 GHz. The clock generator changes its range there, and with another setting the hole moves to 1.7.

</details>

### Vmin on one lot is 25 mV worse. Do you ship it?

**Answer.** Check the measurement with a golden part first. If it is real, compare with the limit and the guard band, not with the previous lot. Look at process monitors and whether the whole distribution moved or only a tail. A tail suggests defects and is the bigger worry. Ship only parts that meet the limit, and involve reliability if the margin for aging is reduced.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Vmin is the lowest voltage at which a part works. A lot is a group of wafers made together. A shift moves every part a little, while a tail is a few parts that are much worse.

It checks that you decide by the limit and look at the shape of the data.

**Step by step**

1. Is the tester right? Use the golden part.
2. Are the chips inside the limit?
3. Did all move, or only a few?
4. A few very bad ones are a bigger worry.

**Example in the lab *(made up for teaching)***

All chips moved by 25 mV and are still 20 mV inside the limit. They ship, and the factory is asked what changed.

</details>

### A customer returns 12 GPUs for wrong results with no logged errors.

**Answer.** Treat it as possible silent data corruption. Collect workload, temperature, firmware and history. Reproduce with the customer's kernel and compare against a reference result, per core, across voltage, frequency and temperature. Check for common lots. Then ask two questions: why did the hardware not detect it, and which test should have caught it?

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Silent data corruption is a wrong answer with no error report. RMA is the process for returned parts. The two closing questions lead to two fixes: better detection and a better screen.

Wrong answers with no error are the worst kind for a customer.

**Step by step**

1. Take it seriously.
2. Run the customer's own calculation.
3. Compare each part of the chip with the right answer.
4. Vary voltage and heat.
5. Ask why nothing raised an alarm.

**Example in the lab *(made up for teaching)***

One multiply unit of one card is wrong once in 10 million at 85 °C. A new test for it finds 3 more cards in stock.

</details>

### The customer wants proof of under 100 DPPM. How many parts?

**Answer.** With zero failures, the rule of three needs about 30,000 parts for 95% confidence. That is rarely practical in validation, so combine coverage, SLT fallout, early-life data and field returns, and say clearly which part is measured and which is estimated.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DPPM is defective parts per million. The rule of three gives 3/N as the upper limit when nothing fails, so proving 100 per million needs 3 / 0.0001 = 30,000 parts.

It is a sum with a practical message: some claims can't be tested directly.

**Step by step**

1. 100 in a million is 1 in 10,000.
2. The rule of three: 3 × 10,000 = 30,000.
3. All of them must pass.
4. So use other evidence too.

**Example in the lab *(made up for teaching)***

The lab has 300 chips. Zero failures there shows only "below 1%", so the claim needs factory data.

</details>

### A shmoo fails above 0.95 V at every frequency. Name one likely cause.

**Answer.** Hold violation, coupling, or a memory limit.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Extra voltage normally helps, so failing there means something became too fast or too noisy.

High voltage makes circuits fast, and too fast can be wrong as well.

**Step by step**

1. It fails at all clock speeds.
2. So it isn't about being slow.
3. Signals arrive too early.

**Example in the lab *(made up for teaching)***

At 0.97 V a signal comes 20 ps too soon and spoils the previous value.

</details>
