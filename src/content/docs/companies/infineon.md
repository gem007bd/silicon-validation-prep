---
title: "Infineon"
description: "Cars now carry camera and radar data over a single thin pair of wires."
sidebar:
  label: "Infineon"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

Cars now carry camera and radar data over a single thin pair of wires. The team proves that the chips at each end work in a hot, cold and electrically noisy vehicle.

## The jobs

| No. | Job | Location |
|---|---|---|
| #13 | [Post-Silicon Validation – Senior Engineer](https://www.linkedin.com/jobs/view/4427011305/) | San Jose, CA |

:::note[Status when checked]
#13 is open with an [Apply button on Infineon's site](https://jobs.infineon.com/careers/job/563808971128421), HRC1666849. The [Dice copy](https://www.dice.com/job-detail/8cb5c923-df77-4118-b302-7f1054a90083) shows it as gone. Infineon's own page is the better guide, so confirm there.
:::

## Topics to review

The study guides that matter most for Infineon, in order:

- [T05 — Python for lab automation](../../topics/t05-python-lab-automation/) · [questions](../../questions/t05-python-lab-automation/)
- [T12 — Lab equipment](../../topics/t12-lab-equipment/) · [questions](../../questions/t12-lab-equipment/)
- [T08 — Low-speed buses](../../topics/t08-low-speed-buses/) · [questions](../../questions/t08-low-speed-buses/)
- [T09 — High-speed interfaces](../../topics/t09-high-speed-interfaces/) · [questions](../../questions/t09-high-speed-interfaces/)
- [T16 — Validation infrastructure & CI/CD](../../topics/t16-validation-infrastructure/) · [questions](../../questions/t16-validation-infrastructure/)
- [T18 — Boards, schematics & bench measurement](../../topics/t18-boards-and-bench-measurement/) · [questions](../../questions/t18-boards-and-bench-measurement/)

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
| Python automation | It is the longest part of the posting |
| Link training and BER | The ideas carry over to Ethernet training |
| Testing against a written standard | Compliance is a large part of the work |
| Careful records | Traceability matters in automotive |

**Be honest about:** automotive standards, Ethernet, PAM4 and Jenkins.

**Expect to be asked:** why automotive. Have a true answer.

</details>

### Basic

#### What is Ethernet?

**Answer.** The most common way to join computers with a cable.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The same idea now joins the computers and cameras in a car, with lighter cables and harder conditions.

**Step by step**

1. Data is cut into packets.
2. Each has an address and a check code.
3. The receiver throws away damaged ones.

**Example in the lab *(made up for teaching)***

A cable is bent sharply, and the counter of damaged packets starts to rise. That shows the problem before the link fails.

</details>

#### What is a PHY?

**Answer.** The part of a chip that turns bits into real electrical signals on a wire, and back.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is the border between the digital world and the cable, so most cable problems show up here.

**Step by step**

1. Bits come from the chip.
2. The PHY sends them as voltages.
3. At the other end, a PHY reads the voltages.
4. It gives bits to its chip.

**Example in the lab *(made up for teaching)***

The first test is to read the PHY's ID. If that works, power, clock and the control bus are fine.

</details>

#### Why do car chips need harder tests?

**Answer.** Because they must work for 15 years, in heat and frost, with shaking and electrical noise, and people's safety can depend on them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A phone that restarts is annoying. A car camera that stops can be dangerous.

**Step by step**

1. Test from about −40 °C up to over 100 °C.
2. Add electrical noise.
3. Repeat for long times.
4. Keep proof of each test.

**Example in the lab *(made up for teaching)***

A link is perfect at room temperature. At −40 °C it needs three times as long to start, which breaks a rule.

</details>

#### How is automotive Ethernet different from office Ethernet?

**Answer.** It uses one twisted pair instead of four, both directions at once on the same pair, to save weight and cost. The cable run is short. Demands on temperature, electrical noise and start-up time are much harder.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Ethernet is the standard for wired networks. A twisted pair cancels much of the noise because both wires pick it up equally. Less copper matters in a car, where the wiring is heavy.

This job is about car networks, so start with the difference.

**Step by step**

1. Office: four pairs of wires.
2. Car: one pair, lighter and cheaper.
3. Both ends talk on it at once.
4. Heat, cold and noise are much worse.

**Example in the lab *(made up for teaching)***

An office link starts in 3 seconds, and nobody minds. The camera of a car must be ready in a fraction of a second.

</details>

#### EMI and EMC: what is the difference?

**Answer.** EMI is the interference itself. EMC is the ability to work without causing trouble or being troubled. In a car, both directions are tested: what the link emits, and whether it survives strong injected noise. The Ethernet link must not drop while that noise is applied.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

EMI is electromagnetic interference, and EMC is electromagnetic compatibility. Cars have motors and ignition close to cables. Immunity tests inject noise on purpose to see if the system survives.

Two similar words, and both are in the posting.

**Step by step**

1. EMI: the noise itself.
2. EMC: can everything live together?
3. Do I disturb others?
4. Do others disturb me?

**Example in the lab *(made up for teaching)***

The car radio crackles when the camera is on: EMI. The team changes the design until it passes the EMC test.

</details>

#### Your script and the lab notebook disagree about a result.

**Answer.** Check the raw file before trusting either. Look for units, a wrong channel, an average taken over a settling period, or a different board number. Then have the script save its raw data, settings and software version with every result, so that it can't happen silently again.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Raw data is the original reading before any processing. Mistakes usually happen in the later steps. Storing settings next to the data means that the test can be repeated exactly.

Trust the raw data, and make sure that it is always kept.

**Step by step**

1. Open the raw file.
2. Units? Channel? Board number?
3. Was it steady when measured?
4. Save all of this next time.

**Example in the lab *(made up for teaching)***

The notebook says 3.2 and the script 32. The probe was set to ×10, and the script didn't know.

</details>

### Medium

#### Why have an asymmetric standard for cameras?

**Answer.** A camera sends a lot of video and receives only small control messages. A slow return path allows a simpler, cooler and cheaper chip in the camera. For validation, the two directions need separate limits, and the low-rate direction needs as much attention, because losing control also loses the camera.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Asymmetric means different speeds in each direction. A receiver for fast data needs heavy processing, which costs power. A camera needs it only on the slow side, so it stays small and cool.

It shows that you understand why a standard looks as it does.

**Step by step**

1. A camera sends a lot.
2. It receives only small commands.
3. So one direction can be slow.
4. That makes the chip cheap and cool.

**Example in the lab *(made up for teaching)***

10 Gb/s go one way and 100 Mb/s come back. Each direction gets its own test limits.

</details>

#### What is MDIO?

**Answer.** A two-wire bus, clock and data, that a controller uses to read and write registers in an Ethernet transceiver. It is the first thing to check in bring-up: if you can't read the device ID, nothing else matters. Clause 45 adds more register space than the older Clause 22.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The transceiver chip is called a PHY. MDIO is separate from the fast data path, so it works even when the link doesn't. Clauses are chapters of the IEEE 802.3 standard.

It is the first wire to try on a new Ethernet chip.

**Step by step**

1. Two wires: clock and data.
2. Ask for the ID.
3. Right answer: the chip lives.
4. No answer: power, reset or address.

**Example in the lab *(made up for teaching)***

The ID comes back as 0xFFFF. The address pins were set to 1, and the script asked 0.

</details>

#### How does a TDR find a cable fault?

**Answer.** It sends a fast edge and times the reflection. Distance is speed × time ÷ 2. At about 0.2 m per nanosecond, a reflection after 10 ns is 1 m away. A reflection upwards means higher impedance, such as an open. Downwards means lower, such as a short.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

TDR means time-domain reflectometry, and it works like an echo. The signal travels there and back, so you divide by two. Signals in cable move at about two thirds of the speed of light.

It works like an echo in the mountains, and the sum is short.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="A TDR trace. A step up means higher impedance, a short dip means extra capacitance. The time gives the place."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,84.0 24.3,84.0 27.0,84.0 29.3,84.0 31.6,84.0 34.3,84.0 36.6,84.0 38.9,84.0 41.6,84.0 43.9,84.0 46.2,84.0 48.9,84.0 51.2,84.0 53.5,84.0 56.2,84.0 58.5,84.0 60.8,84.0 63.5,84.0 65.8,84.0 68.1,84.0 70.8,84.0 73.1,84.0 75.4,84.0 78.1,84.0 80.4,84.0 82.7,84.0 85.4,84.0 87.7,84.0 90.0,84.0 92.7,84.0 95.0,84.0 97.3,84.0 100.0,84.2 102.3,84.3 104.6,85.0 107.3,86.6 109.6,89.9 111.9,95.5 114.6,103.2 116.9,111.4 119.2,117.4 121.9,119.0 124.2,115.5 126.5,108.2 129.2,100.0 131.5,93.0 133.8,88.3 136.5,85.8 138.8,84.6 141.1,84.2 143.8,84.0 146.1,84.0 148.4,84.0 151.1,84.0 153.4,84.0 155.7,84.0 158.4,84.0 160.7,84.0 163.0,84.0 165.7,84.0 168.0,84.0 170.3,84.0 173.0,84.0 175.3,84.0 177.6,84.0 180.3,84.0 182.6,84.0 184.9,84.0 187.6,84.0 189.9,84.0 192.2,84.0 194.9,84.0 197.2,84.0 199.5,84.0 202.2,84.0 204.5,84.0 206.8,84.0 209.5,84.0 211.8,84.0 214.1,84.0 216.8,84.0 219.1,84.0 221.4,84.0 224.1,84.0 226.4,84.0 228.7,84.0 231.4,84.0 233.7,84.0 236.0,84.0 238.7,84.0 241.0,84.0 243.3,84.0 246.0,29.6 248.3,29.6 250.6,29.6 253.3,29.6 255.6,29.6 257.9,29.6 260.6,29.6 262.9,29.6 265.2,29.6 267.9,29.6 270.2,29.6 272.5,29.6 275.2,29.6 277.5,29.6 279.8,29.6 282.5,29.6 284.8,29.6 287.1,29.6 289.8,29.6 292.1,29.6 294.4,29.6 297.1,29.6 299.4,29.6 301.7,29.6 304.4,29.6 306.7,29.6 309.0,29.6 311.7,29.6 314.0,29.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,84.0 243.9,84.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="30.759999999999998" y="72.80000000000001">50 Ω</text><text x="132.96" y="125.6">pad too wide</text><text x="191.35999999999999" y="20">open end</text><text x="314" y="181" text-anchor="end" class="q">Time, so distance →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Impedance →</text></g></svg><figcaption>A TDR trace. A step up means higher impedance, a short dip means extra capacitance. The time gives the place.</figcaption></figure>

**Step by step**

1. Send a step.
2. Wait for the echo.
3. Time × speed ÷ 2 is the distance.
4. Up: open. Down: short.

**Example in the lab *(made up for teaching)***

The echo comes after 35 ns. 35 × 0.2 ÷ 2 = 3.5 m, and there the cable is broken.

</details>

#### When do you use a spectrum analyzer instead of a scope?

**Answer.** When you care about how much energy sits at each frequency: emissions, clock spurs or an interfering radio. A scope shows when something happened. To hunt emissions, find the frequency first, then ask which clock or regulator has that frequency or a multiple of it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A scope shows voltage against time, and a spectrum analyzer shows power against frequency. A square clock also has energy at multiples of its frequency, called harmonics.

Cars have strict limits for radio noise.

**Step by step**

1. Scope: when did it happen?
2. Spectrum analyzer: at which frequency?
3. Find the frequency, then ask who makes it.

**Example in the lab *(made up for teaching)***

A peak at 125 MHz is five times a 25 MHz clock, so that clock's wire is the suspect.

</details>

#### Which device statistics tell you that a link is healthy?

**Answer.** Signal quality or signal-to-noise estimate, corrected and uncorrected error counts, link-drop count, and time to link. Link up is a weak pass. The margin, and how it changes with temperature, says whether the link will stay up.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Signal-to-noise ratio compares the wanted signal with the unwanted. A higher number is better. A link can be up with almost no room to spare, and the counters show it.

"The link is up" says very little.

**Step by step**

1. How good is the signal?
2. How many repaired errors?
3. How often did it drop?
4. How does that change with heat?

**Example in the lab *(made up for teaching)***

Two chips have a link. One has 9 dB of room and the other 1. Only the first survives a hot day.

</details>

#### A link takes too long to come up when the board is at -40 °C.

**Answer.** Split the time into power-up, firmware load, training and link-ready. Compare each with room temperature. Cold can slow a crystal's start-up, change a supply ramp or need more training attempts. Fix the step that grew, and check that hot hasn't become worse.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A total time is hard to debug, and its parts are easy to compare. Training is when both ends adjust to the cable. A crystal is the source of the clock, and it starts more slowly when cold.

Cars start in the cold, so this is a real requirement.

**Step by step**

1. Cut the time into parts.
2. Compare each with room temperature.
3. Which one grew?
4. Fix that.

**Example in the lab *(made up for teaching)***

The total goes from 90 to 210 ms. 110 of the extra 120 come from the crystal, which starts slowly.

</details>

#### A supply rail reads 3.3 V on a multimeter, but the chip resets at random.

**Answer.** A multimeter averages. Put a scope on the rail near the chip, with a short ground, and trigger on a dip. Look at the moment of reset for a brief drop when the load rises. Check decoupling, the regulator's response and the reset threshold.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A multimeter shows a slow average, so a dip of a microsecond is invisible. A scope with a trigger waits for the dip. Capacitors near the chip should supply current during it.

A classic trap: the slow tool says that all is well.

**Step by step**

1. A multimeter shows an average.
2. A dip of 1 µs doesn't change it.
3. Use a scope, close to the chip.
4. Let it wait for a dip.

**Example in the lab *(made up for teaching)***

The scope shows 2.6 V for 3 µs when a motor starts. The meter still says 3.30.

</details>

#### Turn a folder of one-person scripts into automation for the team.

**Answer.** Pick the test that is run most often. Separate instrument control, test steps and limits. Put it in Git with a small check, run it from Jenkins on one bench, and save results in one format. Add the second test only when the first runs unattended for a week.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Small working steps build trust and show problems early. Jenkins is a program that starts jobs automatically. Unattended means that it runs, cleans up and reports with nobody there.

It asks for a small first step and not a big plan.

**Step by step**

1. Which test is run most?
2. Separate instrument, steps and limits.
3. One shared place, one bench.
4. Only then the next test.

**Example in the lab *(made up for teaching)***

After three weeks, one test runs each night without anyone. That convinces the team more than a plan.

</details>

#### An auditor asks how you know that a test from last March was valid.

**Answer.** Show the test version, limits, instrument calibration dates, board and chip ID, raw data, and who approved it. If one of these is missing, say so and repeat the test. In automotive work, a result that can't be traced counts as no result.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Traceability means being able to follow a result back to its conditions. Calibration compares an instrument with a known standard. Car makers may need these records years later.

In cars, a result without proof doesn't count.

**Step by step**

1. Which version, which limits?
2. Was the instrument checked in time?
3. Which board?
4. Where is the raw data?
5. Missing? Say so and do it again.

**Example in the lab *(made up for teaching)***

The scope's check had run out on 1 March, and the test was on the 9th. It is repeated.

</details>

#### Live coding (Python): read `temp_c,snr_db` lines and report the worst value at each temperature, skipping bad lines but counting them.

**Answer.** The interviewer is checking whether you hide bad data. Return the count, so that a log full of errors can't look like a pass.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`float()` raises `ValueError` when the text isn't a number, so bad lines are caught there. A dictionary keeps one value per temperature. A silent skip could hide a broken test.

They look at what you do with bad lines more than at the maths.

**Step by step**

1. Read a line.
2. Broken? Count it, and go on.
3. Good? Keep the lowest for that temperature.
4. Give back both.

**Example in the lab *(made up for teaching)***

"−40 °C: 18.2 dB, 25 °C: 24.9 dB, bad lines: 3."

**Show the code**

```python
def worst_snr(lines):
    worst, bad = {}, 0
    for line in lines:
        try:
            temp, snr = (float(x) for x in line.split(","))
        except ValueError:
            bad += 1
            continue
        worst[temp] = min(snr, worst.get(temp, snr))
    return worst, bad

log = ["-40,21.5", "-40,19.0", "25,24.1", "garbage", "125,"]
assert worst_snr(log) == ({-40.0: 19.0, 25.0: 24.1}, 2)
```

</details>

### Advanced

#### How can both ends send at the same time on one pair?

**Answer.** Each end knows what it is sending, so it subtracts its own signal and its echoes from what it receives. The remainder is the other end's signal. Poor echo cancellation looks like noise, and connectors that reflect make it worse.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is called full duplex on one pair. An echo is your own signal coming back from a connector. It can be much stronger than the far signal, so it must be removed precisely.

It sounds impossible, and it is a nice idea to explain.

**Step by step**

1. I know what I say.
2. I hear myself and you together.
3. I take away my own voice and its echoes.
4. You are left.

**Example in the lab *(made up for teaching)***

A bad plug makes a new echo that the chip doesn't expect. It sounds like noise, and errors appear.

</details>

#### Errors appear only when the engine-noise test is running.

**Answer.** Find the injection frequency where errors begin, and the level. Try another cable, connector and shield connection. If shielding changes the result, noise is entering through the cable or connector. If not, look at the supply and ground. Record level against frequency, so that improvements can be compared.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Injected noise only disturbs at frequencies where something picks it up. That frequency is a clue to the entry point. A shield works only if it is connected well at the ends.

It is a typical car problem: noise gets in, but where?

**Step by step**

1. At which frequency does it start?
2. Change the cable or shield.
3. Better? It comes in there.
4. Not? Look at supply and ground.

**Example in the lab *(made up for teaching)***

With the shield connected on both ends, the errors are gone. It had been connected on one.

</details>

## Behavioral questions

The ones Infineon is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

### Tell me about a slow manual job that you automated.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Compare before and after with a real time. Say how you knew that the tool's answers were right.

**How to build your answer**

1. Say what the job was and how long it took.
2. Say how often it was done.
3. Say what you automated.
4. Say how you checked the results.
5. Give the time after.

**Example *(a made-up person, so don't use it as your own)***

"Each week I copied 60 readings into a table by hand, about three hours. I wrote a script that reads the meter directly. For two weeks I did both and compared them. It found one typing mistake of mine. Now it takes five minutes."

**How each company may ask it**

- **Ayar Labs:** Automating a slow job
- **NXP:** Automating a manual job
- **Infineon:** Starting automation from scripts

</details>

### Tell me about following a standard strictly.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show the path from a line in the standard to a test and its result. That is called traceability.

**How to build your answer**

1. Name the standard.
2. Say how you turned its lines into tests.
3. Give one example.
4. Say how you kept the proof.

**Example *(a made-up person, so don't use it as your own)***

"A safety standard said that the case must stay below 60 °C. I wrote one test for that line, with the place and the time of the measurement. The table had the line, the test, the result and the date. When the auditor asked, I found the answer in a minute."

</details>

### Tell me about a very careful measurement.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Good experimenters check the instrument first. Explain how you separated a real effect from an error.

**How to build your answer**

1. Say what you measured and why it was hard.
2. Say what could go wrong.
3. Say how you checked the instrument.
4. Say how sure you were.

**Example *(a made-up person, so don't use it as your own)***

"I had to measure a 0.1 °C difference. First I measured the same cup of water with both sensors, and they differed by 0.3. So I swapped them after each reading and took the average. The real difference was 0.12, plus or minus 0.03."

**How each company may ask it**

- **Ayar Labs:** A careful measurement
- **Infineon:** A careful measurement

</details>

### Tell me about a safety or quality concern you raised.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show that you spoke up with evidence and to the right person, even if it cost time.

**How to build your answer**

1. Say what you saw.
2. Say why it was a risk.
3. Say whom you told and with what evidence.
4. Say what was done.

**Example *(a made-up person, so don't use it as your own)***

"I saw that a test table had a damaged power cable. I switched it off, took a photo and told the lab manager. It stopped our tests for half a day, and not everyone was happy. We then checked all cables and found two more."

</details>

### How do you handle repetitive work?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Automate the steps, but keep looking at the raw results sometimes. A script can repeat a mistake perfectly.

**How to build your answer**

1. Say what the work was.
2. Say what you automated.
3. Say what you still look at yourself.
4. Say why.

**Example *(a made-up person, so don't use it as your own)***

"I had to check 200 devices in the same way. After ten I wrote a script. I still looked at every twentieth one by hand. On the third day this showed a scratched display that the script couldn't see."

</details>

### Tell me about reporting to a wide audience.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Put the conclusion first and the detail later. Say which decision it led to.

**How to build your answer**

1. Say who listened.
2. Say your first sentence.
3. Say what you kept for later.
4. Say what was decided.

**Example *(a made-up person, so don't use it as your own)***

"I had five minutes in front of 60 people. I began with, 'It is safe to start on Monday.' Then I gave three reasons. The details were on a last page, for questions. They decided at once."

</details>

## Questions to ask them

- How much of the work today is on 802.3ch parts, and how much on 802.3dm?
- Which tests are still manual, and which one hurts the most?
- How does the San Jose team share work with the teams in Europe?
- Where does validation end and automotive qualification begin?
- Is there a path from this role into high-speed SerDes characterization?
