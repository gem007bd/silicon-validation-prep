---
title: "T04 questions \u2014 Bring-up and debug"
description: "39 interview questions on bring-up and debug, with answers."
sidebar:
  label: "T04 Bring-up and debug"
  order: 4
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**39 questions**, from the basics up. 21 of the 21 jobs ask for this topic. Study guide: [T04 — Post-silicon bring-up & debug methodology](../../topics/t04-bringup-and-debug/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is bring-up?

**Answer.** Bring-up is the first work on a new chip: applying power for the first time and getting it to run, step by step.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Nothing else can be tested until the chip is alive. A careful order also protects the few first samples.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Power right?</span></span><span><i aria-hidden="true">→</i><span class="bx">Clock running?</span></span><span><i aria-hidden="true">→</i><span class="bx">Reset released?</span></span><span><i aria-hidden="true">→</i><span class="bx">Chip ID reads?</span></span><span><i aria-hidden="true">→</i><span class="bx">Boots?</span></span><span><i aria-hidden="true">→</i><span class="bx">Links and memory?</span></span></div><figcaption>Bring-up goes from the simplest question to the hardest.</figcaption></figure>

**Step by step**

1. Check the board and power without risk.
2. Turn on power and check each voltage.
3. Check the clock, then release reset.
4. Talk to the chip through a simple debug port.
5. Boot, then try memory and fast links.

**Example in the lab *(made up for teaching)***

On day one the team reads the chip's ID through the debug port. That one number proves that power, clock and pins work, so they move on to boot.

</details>

### What is debugging?

**Answer.** Debugging is finding out why something fails, by making guesses and testing them until one explains everything.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Interviewers care about how you think here more than what you know. A clear method beats a lucky guess.

**Step by step**

1. Describe the failure exactly.
2. Make it happen again.
3. List possible causes.
4. Choose the test that removes the most of them.
5. Repeat until one cause is left, then prove it.

**Example in the lab *(made up for teaching)***

A card isn't found by the computer. Moving it to another computer shows the same failure, so the card is suspect and half of the possible causes are gone.

</details>

### What is a root cause?

**Answer.** The root cause is the first thing that went wrong and led to everything else. Fix it, and the failure can't happen again for that reason.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

If you fix only the symptom, the problem comes back in another form.

**Step by step**

1. Start from what you see: the system hangs.
2. Ask why: the memory didn't answer.
3. Ask again: it lost its settings after sleep.
4. Ask again: firmware never restored them. That is the root cause.

**Example in the lab *(made up for teaching)***

Restarting the board "fixes" a hang each time. The root cause is a setting that is lost in sleep, and restoring it ends the hangs for good.

</details>

### What does it mean to reproduce a failure?

**Answer.** It means making the failure happen again on purpose.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

If you can't make it fail, you can't test an idea or prove a fix.

**Step by step**

1. Record the exact conditions when it failed.
2. Repeat them in a loop and count failures.
3. Change one condition to see if it fails more often.
4. Use the setup that fails most for the rest of the work.

**Example in the lab *(made up for teaching)***

A crash happens once a week. At 0 °C it happens every 20 minutes, so the engineer can now try several ideas a day.

</details>

### What is a workaround?

**Answer.** A workaround is a way to avoid a bug without fixing the bug itself, usually in firmware or software.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

New silicon takes months, so a good workaround lets the project continue. It must be tested like any other change.

**Step by step**

1. Understand what triggers the bug.
2. Change software so that the trigger never happens.
3. Test that the failure is gone and nothing else broke.
4. Record the cost, and plan the real fix.

**Example in the lab *(made up for teaching)***

A block hangs if two commands arrive within 10 ns. Firmware adds a small wait between them. It costs 1% of speed, and the design is fixed in the next version.

</details>

### What is a test plan?

**Answer.** A test plan is a list of what will be tested, how, under which conditions, and what counts as a pass.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It stops a team from testing only what is easy. It is also the evidence that a chip is ready.

**Step by step**

1. List what the chip must do.
2. Rank by risk: new or complex parts first.
3. Choose tests, conditions and pass limits.
4. Run them, track results, and review what is missing.

**Example in the lab *(made up for teaching)***

For a new link, the plan says: every speed, every width, three temperatures, 20 chips, no uncorrected errors in one hour. Anyone can run it and reach the same answer.

</details>

### What are voltage, frequency and temperature corners?

**Answer.** Corners are the extreme combinations of conditions, such as lowest voltage, highest speed and hottest temperature.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip that works in the middle can still fail at the edges, and customers will use the whole range.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th></th><th>Cold</th><th>Hot</th></tr><tr><td>Low voltage</td><td class="hot">slowest at very low voltage</td><td class="hot">often slowest</td></tr><tr><td>High voltage</td><td class="hot">fastest, hold problems</td><td>most leakage, most heat</td></tr></table></div><figcaption>The four corners of voltage and temperature. The usual weak spots are marked.</figcaption></figure>

**Step by step**

1. Find the allowed range of each condition from the spec.
2. Combine the extremes, for example low voltage with high frequency.
3. Run important tests at each combination.
4. Look at which direction makes failures appear.

**Example in the lab *(made up for teaching)***

A test passes at 0.75 V and 25 °C. At 0.70 V and 95 °C it fails, which shows that the logic is only just fast enough.

</details>

### Why can't you debug silicon like simulation?

**Answer.** You see few internal signals, they were chosen before tape-out, and a failure may take hours to appear. So you add checkers, use trace and scan dumps, and try to move the failure to emulation, where everything is visible.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A simulator can show every signal at every moment. A real chip shows only pins, registers and whatever trace logic was built in. A scan dump stops the clock and shifts out the internal state.

It explains why silicon debug needs patience and clever experiments.

**Step by step**

1. In simulation, look at any signal.
2. On silicon, only a few are visible.
3. So choose what to watch, test, and narrow down.
4. Then repeat it where everything is visible.

**Example in the lab *(made up for teaching)***

A chip hangs after two hours. The trace buffer holds the last 1,000 events, and those are enough to build a short test for the emulator.

</details>

### What is the difference between a sighting and a bug?

**Answer.** A sighting is a repeatable failure. It becomes a bug once it is confirmed, with a team and a debug plan. Test errors and setup problems are filtered out on the way.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Triage is sorting new failures: real or not, known or new, and who owns it. Many first reports come from cables, scripts or settings, so repeating the failure comes before blaming the chip.

Calling everything a bug wastes the design team's time.

**Step by step**

1. Something failed once.
2. Does it fail again?
3. Is the setup right?
4. Only then is it a bug with an owner.

**Example in the lab *(made up for teaching)***

Of 20 sightings in a week, 9 were cables or scripts, 6 were known, and 5 became bugs.

</details>

### Is it silicon, firmware, board or test? How do you decide?

**Answer.** Swap one thing at a time and see what the failure follows: chip, board, firmware or test.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every failure sits in one of four layers. Swapping one item and watching where the failure goes is the fastest way to separate them. Changing two at once tells you nothing.

It is the first decision in nearly every debug, and a wrong guess sends the wrong team to work.

**Step by step**

1. Start with a good setup and a bad one.
2. Swap one item.
3. Did the fault move? Then it is in that item.
4. If not, swap it back and try the next one.

**Example in the lab *(made up for teaching)***

The failing chip works on another board. A good chip fails on the first board. So it is the board.

**Longer answer for the interview**

Swap one thing at a time. Fails on the same chip across boards: silicon. Stays with the board: board. Changes with firmware version: firmware, or a timing change that hides a silicon bug. Appears on known-good silicon: the test. State what evidence would change your mind.

</details>

### What must be stable before reset is released?

**Answer.** The power rails and the clock.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Logic can't start correctly without a supply and a steady clock.

Releasing too early gives a chip that starts only sometimes.

<figure class="svp-fig"><svg viewBox="0 0 320 106" role="img" aria-label="Good order at start: power, then clock, then reset is released."><text x="0" y="22">Power</text><path d="M66 28H91.2V28H116.4V8H141.6V8H166.8V8H192V8H217.2V8H242.4V8H267.6V8H292.79999999999995V8H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="56">Clock</text><path d="M66 62H91.2V62H116.4V62H141.6V62H166.8V42H192V62H217.2V42H242.4V62H267.6V42H292.79999999999995V62H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="90">Reset off</text><path d="M66 96H91.2V96H116.4V96H141.6V96H166.8V96H192V96H217.2V96H242.4V96H267.6V76H292.79999999999995V76H318" fill="none" stroke="var(--ink)" stroke-width="2"/></svg><figcaption>Good order at start: power, then clock, then reset is released.</figcaption></figure>

**Step by step**

1. Power must be up and steady.
2. The clock must run evenly.
3. Then release reset.

**Example in the lab *(made up for teaching)***

A scope shows the clock settling 3 ms after power. Reset is released after 1 ms, so it is moved to 5 ms.

</details>

### JTAG IDCODE reads correctly. Name two things that proves.

**Answer.** The debug path works, and the chip has at least basic power on that logic.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The ID needs very little to work, which is why it is read so early.

One small reading removes many suspects at once.

**Step by step**

1. The answer came back, so the wires work.
2. The number is right, so the logic works.
3. So that part has power.

**Example in the lab *(made up for teaching)***

The ID reads correctly but the chip doesn't boot. Time is now spent on boot and not on the board.

</details>

### What is a pre-sighting?

**Answer.** A failure seen once and not yet repeatable.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It needs repeating before anyone spends time on the cause.

It keeps single odd events from filling the bug list.

**Step by step**

1. Seen once: write it down.
2. Try to repeat it.
3. If it repeats, it becomes a sighting.

**Example in the lab *(made up for teaching)***

A test fails at 2:14 a.m. and passes 500 times after that. It stays on a watch list in case it returns.

</details>

### What should you swap first when only one station fails?

**Answer.** Station parts: cable, probe, supply, software version.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One failing station points to the setup and not to the chip.

Blaming the chip for a bench fault can waste weeks.

**Step by step**

1. Other stations pass with the same chip.
2. So the chip is fine.
3. Swap this station's parts one by one.

**Example in the lab *(made up for teaching)***

Station 4 always fails. Its probe cable moves to station 2, and now station 2 fails.

</details>

## Medium

### What do you check before applying power for the first time?

**Answer.** Rail-to-ground resistance, part placement, supply limits and sequence, and strap settings. Then power up with low current limits and compare current with the expected idle value.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every supply rail should measure some resistance to ground, not a dead short. Straps are pins read at power-up to choose modes such as the boot source. A current limit protects the chip if something is wrong.

A mistake here can destroy one of very few first chips.

**Step by step**

1. Look: are parts in the right place?
2. Measure resistance from each rail to ground.
3. Set low current limits.
4. Turn on, and compare the current with what you expect.

**Example in the lab *(made up for teaching)***

One rail measures 0.3 ohms where the reference board has 40. A capacitor is soldered across two pads, and it is found before power goes on.

</details>

### Why assert reset asynchronously and release it synchronously?

*Also asked as:* Why should reset assert asynchronously but release synchronously?

**Answer.** Assertion must work with no clock. Release near a clock edge can break recovery or removal timing and cause metastability, so it passes through a synchronizer in each clock domain.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Asynchronous means it acts at once, without waiting for a clock. Recovery and removal are the setup and hold rules for the reset pin. Breaking them can leave a flop undecided for a while, which is metastability.

Reset mistakes are a classic cause of a chip that starts sometimes and not always.

<figure class="svp-fig"><svg viewBox="0 0 320 106" role="img" aria-label="Good order at start: power, then clock, then reset is released."><text x="0" y="22">Power</text><path d="M66 28H91.2V28H116.4V8H141.6V8H166.8V8H192V8H217.2V8H242.4V8H267.6V8H292.79999999999995V8H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="56">Clock</text><path d="M66 62H91.2V62H116.4V62H141.6V62H166.8V42H192V62H217.2V42H242.4V62H267.6V42H292.79999999999995V62H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="90">Reset off</text><path d="M66 96H91.2V96H116.4V96H141.6V96H166.8V96H192V96H217.2V96H242.4V96H267.6V76H292.79999999999995V76H318" fill="none" stroke="var(--ink)" stroke-width="2"/></svg><figcaption>Good order at start: power, then clock, then reset is released.</figcaption></figure>

**Step by step**

1. To enter reset, don't wait for a clock, because there may be none.
2. To leave reset, wait for a clock edge, so that all parts start together.
3. A small circuit in each clock domain does this.

**Example in the lab *(made up for teaching)***

One part of a state machine leaves reset one clock before the rest, in 1 of 500 starts. With a synchronizer, 100,000 starts pass.

**Longer answer for the interview**

**Asked as "Why should reset assert asynchronously but release synchronously?"**

Assertion must work even with no clock. Release must meet recovery and removal timing, otherwise flops leave reset on different cycles or go metastable. A two-flop reset synchronizer per clock domain does both.

</details>

### Setup versus hold: how do you tell them apart on silicon?

**Answer.** Slow the clock. A setup failure goes away because the data has more time. A hold failure stays, because it is a race on the same edge. Voltage and temperature sweeps add evidence.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Setup: data must arrive before the clock edge. Hold: it must not change too soon after it. The clock period appears only in the setup rule, which is why frequency separates the two.

One quick experiment separates two very different problems.

**Step by step**

1. Run the failing test.
2. Lower the clock and run again.
3. Passes now: setup.
4. Still fails: hold, or a logic bug.
5. Use voltage and temperature to confirm.

**Example in the lab *(made up for teaching)***

It fails at 1.5 GHz, at 1.0 GHz and at 200 MHz. No signal is that slow, so setup isn't the cause.

</details>

### When do you use DOE instead of one factor at a time?

**Answer.** When factors may interact, or when runs are expensive and must answer several questions. For one obvious suspect, a simple sweep is quicker.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DOE stands for design of experiments. You change several factors in a planned pattern and use statistics to separate their effects. An interaction is when two factors together do something neither does alone, such as cold plus low voltage.

Two causes together can't be found by changing one thing at a time.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th></th><th>Warm</th><th>Cold</th></tr><tr><td>Normal voltage</td><td>0</td><td>0</td></tr><tr><td>Low voltage</td><td>0</td><td class="hot">12</td></tr></table></div><figcaption>Failures in 100 runs (made-up numbers). Only the combination fails.</figcaption></figure>

**Step by step**

1. List the possible factors.
2. Give each a low and a high value.
3. Run a planned set of combinations.
4. See which factor, or pair, changes the failure rate.

**Example in the lab *(made up for teaching)***

Cold alone: 0 failures. Low voltage alone: 0. Both together: 12 in 100. Only a combined test could show it.

</details>

### How do you write a validation plan for a new block?

**Answer.** Start from requirements and changes since the last chip. Rank by risk, choose a test type for each risk, set conditions and pass criteria before running, and map every requirement to a test. Finish with sign-off rules, including who can waive a failure.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Risk is the chance of a problem times the damage it causes. New or changed logic carries the most. Writing pass criteria before the test stops people from adjusting them to fit the result.

15 of the 21 jobs mention planning, so have a clear method ready.

**Step by step**

1. What must it do?
2. What is new since the last chip?
3. What would hurt most if it failed?
4. Which test shows each risk?
5. What counts as a pass?

**Example in the lab *(made up for teaching)***

A block is reused except for its new power mode. Half of the test time goes to entering and leaving that mode.

</details>

### The chip boots 97 times out of 100. What do you do?

**Answer.** Automate the boot loop and log rails, reset, temperature and the last boot stage. Check that all failures stop at the same place. Compare good and bad captures, then sweep the likeliest factor to raise the failure rate. A higher rate makes each later experiment faster.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An intermittent failure depends on something that varies: timing, voltage, temperature or leftover state. If a test fails 3% of the time, you need about 100 clean runs to believe a fix, so raising the rate saves days.

It is a realistic problem, and the method matters more than the cause.

**Step by step**

1. Run the boot in a loop and record everything.
2. Do all failures stop at the same step?
3. Compare good and bad runs.
4. Change one condition to make it fail more.

**Example in the lab *(made up for teaching)***

All three failures stop at "memory init". At 0 °C it fails 40 times in 100, so each idea can now be tested in minutes.

</details>

### A test fails on silicon but passes in emulation. Why?

**Answer.** Emulation has no analog behaviour, runs slower, and uses models for PHYs and memory. Suspects are timing, power, clock crossings, uninitialized state, and model differences. Capture the silicon conditions, replay the same stimulus, and then vary relative clock timing on the emulator.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Emulation copies the logic, not the physics. It has no real voltage, heat or cable. So a failure seen only on silicon points to something physical, or to a difference in setup or initial state.

It shows that you know what each platform leaves out.

**Step by step**

1. What does silicon have that emulation doesn't? Voltage, heat, real speed, random start values.
2. Which of these moves the failure?
3. Copy that condition as closely as you can.

**Example in the lab *(made up for teaching)***

The emulator starts memory at zero. Filling it with random values makes the same failure appear there too.

</details>

### Ten parts, one fails. Is it the part or the design?

**Answer.** Swap the part to a known-good board and a good part to the suspect board. If it follows the part, sweep V/F/T on it. If it passes with small extra voltage, the design may be marginal and more parts will fail at corners, so test more units before calling it a defect.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A swap test moves one item at a time and watches where the failure goes. V/F/T means voltage, frequency and temperature. A single bad part may be a defect, or simply the first part at the weak end of normal.

The answer decides between scrapping one chip and changing the design.

**Step by step**

1. Move the bad chip to a good board.
2. Move a good chip to the suspect board.
3. Does the failure follow the chip?
4. If yes, test it at different voltages.
5. Then test more chips near the limit.

**Example in the lab *(made up for teaching)***

It follows the chip, and 15 mV more fixes it. At the low corner, 3 of 40 other chips fail in the same way, so it is the design's margin.

</details>

### Firmware says hardware, hardware says firmware. How do you settle it?

**Answer.** Find one observation that both sides accept, such as the register write on a trace next to the block's response. Reduce the case to a minimal register sequence. If that fails without the firmware stack, it is hardware or its specification.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Firmware controls hardware by reading and writing registers. That sequence is the contract between the teams. A minimal sequence removes most of the firmware from the discussion.

It tests teamwork as much as skill.

**Step by step**

1. Leave opinions aside.
2. Find a fact that both teams accept.
3. Record the register writes and the hardware's reaction together.
4. Compare with the spec.

**Example in the lab *(made up for teaching)***

The trace shows firmware writing "start" 2 µs before "ready" was set. The spec says to wait, so firmware fixes it, and both teams agree.

</details>

### Your fix passed 100 runs. Is the bug gone?

**Answer.** It depends on the original rate. At 10%, 100 clean runs is strong evidence. At 0.5%, you would see 100 clean runs about 61% of the time even without a fix, so run about 600 or raise the failure rate first.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The rule of three: with zero failures in N runs, the true failure rate is below about 3/N at 95% confidence. So to show that a 1-in-200 failure is gone, you need about 600 clean runs.

"It passed many times" means nothing until you know how often it failed before.

**Step by step**

1. Take the old failure rate.
2. Multiply the chance of passing by itself for each run.
3. If that number is still large, you need more runs.
4. Three divided by the rate is a good target.

**Example in the lab *(made up for teaching)***

At 1 in 200, passing 100 times by luck has a 61% chance. Passing 600 times by luck has only 5%.

</details>

### A resume line claims 20% fewer escapes. How would you show how that was measured, and against what baseline?

*Also asked as:* You cut defect escapes by 20%. How was that measured?

**Answer.** Give the definition, the baseline, what you changed, what else changed, and which part was yours. If you don't have the exact count, say where the number came from.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An escape is a bug that one test stage missed and a later stage or a customer found. A percentage means little without the count behind it, which is why the baseline is the first follow-up question.

Any number on a resume will be questioned, so prepare the story behind it.

**Step by step**

1. Define an escape.
2. Give the count before and after.
3. Say what you changed.
4. Say what else changed.
5. Say which part was yours.

**Example in the lab *(made up for teaching)***

A made-up answer in the right shape: "Five bugs reached the next team in the first half of the year and four in the second. I added the reset tests, and two people added others."

**Longer answer for the interview**

Answer in this order: **definition, baseline, change, what else moved, your part.** Say what counted as an escape and which later stage found it, the period and count before, and the same after. Then name the coverage you added and anything else that changed, such as a more mature stepping.

Expect the follow-up "how many bugs is that?" Small counts make percentages jumpy: going from 5 to 4 is already 20%. If you don't have the exact count, say where the figure came from and don't guess.

**Asked as "You cut defect escapes by 20%. How was that measured?"**

Structure for your own answer: what counted as an escape (found by whom, after which stage), the baseline period and count, what coverage you added, what else changed at the same time, and which part was yours. If the number came from a team report, say that.

</details>

### One chip in ten fails to boot, only when cold. Where do you look?

**Answer.** Suspect timing or sequencing at power-up. Capture rails, clock, PLL lock and reset together on a good and a bad unit, then stretch the reset delay to see if the failure goes away.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Cold changes transistor speed, oscillator start-up and supply behaviour. A race is when the result depends on which of two events comes first. A reset must wait for a stable clock and supply.

Cold changes how fast circuits start, so "only when cold" is already half an answer.

**Step by step**

1. Watch power, clock, PLL lock and reset on one screen.
2. Compare a good and a bad chip, both cold.
3. Find the first signal that comes in a different order.
4. Make the reset wait longer and try again.

**Example in the lab *(made up for teaching)***

At −10 °C, the bad chip's PLL locks 200 µs later than the good one's, after reset was already released. A longer wait fixes all ten chips.

**Longer answer for the interview**

"Cold and intermittent" points to timing or sequencing. Candidates: a supply that ramps differently cold, reset released before a PLL locks, an oscillator slow to start, a reset crossing clock domains without a synchronizer, or a hold-time problem.

Capture rails, clock, PLL lock and reset together on one scope trigger, for a good and a bad unit. Then stretch the reset delay: if the failure vanishes you have a race, not a dead block. Confirm the cause in RTL; a longer delay alone is a workaround.

**Follow-up to expect:** Tell me about a reset problem you worked on: symptom, first wrong guess, evidence, root cause, fix.

</details>

### A failure doesn't change with frequency. Which timing problem fits?

**Answer.** A hold violation. A logic bug also fits.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Hold doesn't depend on the clock period. Frequency changes only setup.

It saves you from searching for a slow path that isn't there.

**Step by step**

1. Setup failures depend on the clock.
2. This one doesn't.
3. So it is hold, or a mistake in the logic.

**Example in the lab *(made up for teaching)***

The failure rate is 2% at every speed. Changing the voltage moves it, which supports hold.

</details>

### How many runs are in a 2⁴ design with two replicates?

**Answer.** 32.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

2⁴ is 16 combinations, and each one runs twice.

Knowing the number of runs tells you if an experiment fits in your time.

**Step by step**

1. Four factors with two values: 2 × 2 × 2 × 2 = 16.
2. Twice each: 32.
3. Multiply by the time for one run.

**Example in the lab *(made up for teaching)***

At 10 minutes per run, 32 runs take a bit over 5 hours, so it fits into one night.

</details>

### Why randomize run order?

**Answer.** So slow drift isn't mistaken for a factor's effect.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Drift, such as slow warming, would otherwise line up with the order of the settings.

Without it, you can blame the wrong thing with full confidence.

**Step by step**

1. The board warms up all morning.
2. If all low-voltage runs come first, they are also the cool ones.
3. Mixing the order breaks that link.

**Example in the lab *(made up for teaching)***

In order, low voltage looks better. In random order, the difference disappears, because it was the warm-up.

</details>

### Zero failures in 300 runs: what failure rate can you claim at 95%?

**Answer.** Below about 1% (3/300).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is the rule of three: 3 divided by the number of clean runs.

It lets you say exactly how much a clean run proves.

**Step by step**

1. Count the clean runs: 300.
2. Divide 3 by it: 0.01.
3. Say: "below about 1%, with 95% confidence".

**Example in the lab *(made up for teaching)***

A manager asks if the bug is gone. "It is rarer than 1 in 100" is an honest answer, and "yes" isn't.

</details>

### Why does droop appear when a workload starts?

**Answer.** Current jumps faster than the regulator and capacitors can respond.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The nearest charge is on the die, and it is small. The supply sags until the rest catches up.

It explains why chips fail at the start of a job and not in the middle.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Work starts, and the voltage dips three times: chip, package, board. Each dip is slower than the one before. (Not to scale.)"><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,32.8 23.8,32.8 25.5,32.8 27.5,32.8 29.3,32.8 31.1,32.8 33.1,32.8 34.8,32.8 36.6,32.8 38.4,32.8 40.1,32.8 42.1,32.8 43.9,32.8 45.7,32.8 47.7,32.8 49.4,32.8 51.2,32.8 53.0,32.8 54.7,32.8 56.7,32.8 58.5,36.8 60.3,40.8 62.3,44.8 64.0,50.6 65.8,59.4 67.6,72.2 69.3,88.2 71.3,104.2 73.1,115.7 74.9,118.7 76.9,112.2 78.6,98.6 80.4,82.4 82.2,67.8 83.9,57.4 85.9,51.2 87.7,48.2 89.5,46.9 91.5,46.6 93.2,46.7 95.0,47.2 96.8,48.0 98.5,49.0 100.5,50.4 102.3,52.0 104.1,54.2 106.1,56.8 107.8,59.8 109.6,63.2 111.4,67.2 113.1,71.2 115.1,75.5 116.9,79.8 118.7,83.8 120.7,87.4 122.4,90.2 124.2,92.3 126.0,93.4 127.7,93.6 129.7,92.6 131.5,90.9 133.3,88.2 135.3,84.6 137.0,80.8 138.8,76.6 140.6,72.5 142.3,68.3 144.3,64.5 146.1,61.1 147.9,58.1 149.9,55.5 151.6,53.4 153.4,51.8 155.2,50.7 156.9,49.8 158.9,49.3 160.7,49.0 162.5,49.0 164.5,49.0 166.2,49.3 168.0,49.6 169.8,49.9 171.5,50.4 173.5,51.0 175.3,51.7 177.1,52.3 179.1,53.1 180.8,53.9 182.6,54.7 184.4,55.7 186.1,56.6 188.1,57.6 189.9,58.6 191.7,59.7 193.7,60.6 195.4,61.8 197.2,62.9 199.0,64.0 200.7,65.1 202.7,66.2 204.5,67.2 206.3,68.2 208.3,69.1 210.0,70.1 211.8,70.9 213.6,71.7 215.3,72.5 217.3,73.0 219.1,73.4 220.9,73.9 222.9,74.2 224.6,74.4 226.4,74.4 228.2,74.4 229.9,74.2 231.9,73.9 233.7,73.4 235.5,73.0 237.5,72.5 239.2,71.7 241.0,70.9 242.8,70.1 244.5,69.1 246.5,68.2 248.3,67.2 250.1,66.2 252.1,65.1 253.8,64.0 255.6,62.9 257.4,61.8 259.1,60.6 261.1,59.7 262.9,58.6 264.7,57.6 266.7,56.6 268.4,55.7 270.2,54.7 272.0,53.9 273.7,53.1 275.7,52.3 277.5,51.7 279.3,51.0 281.3,50.4 283.0,49.9 284.8,49.3 286.6,49.0 288.3,48.5 290.3,48.2 292.1,47.8 293.9,47.5 295.9,47.2 297.6,47.0 299.4,46.7 301.2,46.6 302.9,46.4 304.9,46.4 306.7,46.2 308.5,46.1 310.5,46.1 312.2,45.9 314.0,45.9" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,116.0 314.0,116.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="80.4" y="135.2">first</text><text x="118.36" y="106.4">second</text><text x="208.88" y="90.39999999999999">third</text><text x="179.68" y="151.2">below the line: too low</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>Work starts, and the voltage dips three times: chip, package, board. Each dip is slower than the one before. (Not to scale.)</figcaption></figure>

**Step by step**

1. The job starts, and current jumps.
2. The regulator needs microseconds to react.
3. The voltage falls meanwhile.
4. Logic slows down.

**Example in the lab *(made up for teaching)***

The voltage falls from 0.80 to 0.73 V for 100 ns at each start. Starting the units in steps keeps it above 0.77.

</details>

### What four things close a bug properly?

**Answer.** Mechanism, proof, fix, and a test that would have caught it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without the test, the same bug can come back in the next chip.

A bug closed without all four often comes back.

**Step by step**

1. Why did it fail?
2. How do we know?
3. What did we change?
4. What will catch it next time?

**Example in the lab *(made up for teaching)***

A bug is closed with "can't reproduce any more". Two months later a customer finds it.

</details>

## Advanced

### What does an unusual shmoo shape tell you?

**Answer.** A normal one passes at high voltage and low frequency. A vertical wall means a voltage-only limit. A hole inside the passing area suggests a resonance, a race or a test problem. A ceiling that voltage doesn't move suggests an interface or clock limit.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A shmoo plot runs the same test over a grid of voltage and frequency and marks pass or fail. Higher voltage makes logic faster, so the pass region normally grows with voltage.

The shape is evidence that costs nothing extra to read.

<figure class="svp-fig"><svg viewBox="0 0 320 206" role="img" aria-label="A failing column at one speed, at every voltage. Something special happens at that speed, such as a clock setting."><rect x="30" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="0" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="18" text-anchor="middle" class="on">×</text><rect x="180" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="30" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="30" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="48" text-anchor="middle" class="on">×</text><rect x="180" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="30" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="48" text-anchor="middle" class="on">×</text><rect x="30" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="78" text-anchor="middle" class="on">×</text><rect x="180" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="78" text-anchor="middle" class="on">×</text><rect x="240" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="78" text-anchor="middle" class="on">×</text><rect x="30" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="108" text-anchor="middle" class="on">×</text><rect x="180" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="108" text-anchor="middle" class="on">×</text><rect x="210" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="108" text-anchor="middle" class="on">×</text><rect x="240" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="108" text-anchor="middle" class="on">×</text><rect x="30" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="138" text-anchor="middle" class="on">×</text><rect x="180" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="138" text-anchor="middle" class="on">×</text><rect x="210" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="138" text-anchor="middle" class="on">×</text><rect x="240" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="138" text-anchor="middle" class="on">×</text><rect x="30" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="133.5" y="168" text-anchor="middle" class="on">×</text><rect x="150" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="168" text-anchor="middle" class="on">×</text><rect x="180" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="168" text-anchor="middle" class="on">×</text><rect x="210" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="168" text-anchor="middle" class="on">×</text><rect x="240" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="168" text-anchor="middle" class="on">×</text><text x="150" y="197" text-anchor="middle">Speed →</text><g transform="translate(14 90) rotate(-90)"><text x="0" y="0" text-anchor="middle">Voltage →</text></g><text x="274" y="16" class="q">pass</text><text x="274" y="168" class="q">× fail</text></svg><figcaption>A failing column at one speed, at every voltage. Something special happens at that speed, such as a clock setting.</figcaption></figure>

**Step by step**

1. Expect failures at low voltage and high speed.
2. Look for anything that breaks this.
3. A straight wall: a fixed limit.
4. A hole: something special at that point.
5. Repeat it, to be sure that it is real.

**Example in the lab *(made up for teaching)***

Parts pass at 1.4 and 1.6 GHz and fail at 1.5. The PLL uses a different setting between 1.45 and 1.55, and that setting is wrong.

</details>

### The system hangs only during heavy matrix workloads.

**Answer.** Separate power from logic. Hold activity constant and raise voltage: if it improves, look at droop. Lower the frequency too. If neither changes it, suspect deadlock, and dump the queue and credit state through JTAG.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Heavy compute draws large, sudden current, which makes the voltage dip. Deadlock is when blocks wait for each other for ever. Credits are permits to send, and if they are lost the traffic stops.

Two very different causes look the same, and one experiment separates them.

**Step by step**

1. Raise the voltage a little. Better? Suspect power.
2. Lower the clock. Better? Also power or timing.
3. No change? Suspect blocks that wait for each other.
4. Read the queues through the debug port.

**Example in the lab *(made up for teaching)***

More voltage changes nothing. The dump shows queue A full and waiting for B, and B full and waiting for A.

</details>

### Release is in two days and you have a workaround but no root cause.

**Answer.** State what is known, how much testing supports the workaround, its performance cost, and what could still go wrong. Recommend a choice with conditions, such as shipping with the workaround while the root-cause work keeps an owner and a date.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Root cause means you can explain the mechanism, turn it on and off, and show that the fix removes it. A workaround only avoids the symptom, so the same cause may appear another way.

It checks honesty under pressure.

**Step by step**

1. What do we know?
2. How well is the workaround tested?
3. What could still go wrong?
4. What do I recommend, and on what condition?

**Example in the lab *(made up for teaching)***

"It has passed 5,000 cycles on 20 boards. We don't know the cause yet. I recommend shipping with it, and Maya owns the root cause until 12 June."

</details>

### A failure happens once in 200 boots. How do you make it reproducible, and when do you call design?

**Answer.** Automate the loop on several boards at once, and sweep ramp rate, reset delay, voltage and temperature to find what raises the rate. Call design once you have a stage where it stops and one condition that changes the rate. Tell them earlier if it blocks other teams.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Ramp rate is how fast a supply rises. Finding a condition that changes the failure rate is the key step, because it gives a clue to the cause and makes every later test quicker.

It checks if you know when to go on alone and when to involve others.

**Step by step**

1. Run many boards at once.
2. Change one condition at a time.
3. Find where it stops and what makes it worse.
4. Bring those two facts to the design team.

**Example in the lab *(made up for teaching)***

Ten boards run all night. Shorter reset delay raises the rate from 0.5% to 20%, and the design team recognizes the circuit at once.

</details>

### You have half the time the plan needs. What do you cut?

**Answer.** Cut by risk, not evenly. Keep new and changed features and anything that software can't work around. Drop repeated conditions on unchanged blocks. List what was cut and the risk, and have the owner accept it in writing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Risk-based testing spends time where a bug is likely and damaging. Unchanged blocks were proved on the last chip, so they need less. A written record shows that the gap was a choice, not an oversight.

Every real project runs short of time, so they want to see your priorities.

**Step by step**

1. Mark what is new or changed.
2. Mark what software can't work around.
3. Keep both.
4. Cut repeats on old blocks.
5. Write down the cuts and get them accepted.

**Example in the lab *(made up for teaching)***

A 10-week plan becomes 5 weeks. USB, unchanged for three chips, goes from 80 tests to 10. The new link keeps all of its tests.

</details>

### The chip draws current but shows no sign of life. Walk through your first hour.

*Also asked as:* What is your order of checks when first silicon arrives and shows no life?

**Answer.** Check safety first, then the dependency chain in order: rails, clock, reset and straps, JTAG, then boot. Finish by comparing with a second chip and board.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each step needs the one before it. Logic needs power, flops need a clock, and boot needs reset released. A PLL makes the fast internal clock from a slow reference and signals "lock" when it is stable. JTAG ID is an early sign of life because it needs very little to work.

It is the classic bring-up question. A calm, ordered answer is worth more than a clever one.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Power right?</span></span><span><i aria-hidden="true">→</i><span class="bx">Clock running?</span></span><span><i aria-hidden="true">→</i><span class="bx">Reset released?</span></span><span><i aria-hidden="true">→</i><span class="bx">Chip ID reads?</span></span><span><i aria-hidden="true">→</i><span class="bx">Boots?</span></span><span><i aria-hidden="true">→</i><span class="bx">Links and memory?</span></span></div><figcaption>Bring-up goes from the simplest question to the hardest.</figcaption></figure>

**Step by step**

1. Safe?
2. Power right?
3. Clock running?
4. Reset released?
5. Debug port answers?
6. Compare with another chip and board.

**Example in the lab *(made up for teaching)***

All rails are fine, and the current is low and steady. The scope shows no clock at the pin, because the clock chip was never set up.

**Longer answer for the interview**

1. **Is it safe?** Compare the current with the expected value and check for hot spots. Power off if it's far too high.
2. **Rails:** measure each one at the chip, plus the order in which they came up.
3. **Clock:** right frequency and level at the input pin.
4. **Reset and straps:** is reset really released, and are the boot-mode pins correct?
5. **JTAG:** read the ID code. If it answers, the pins, power and test logic work, so read the PLL lock and boot status next. If it doesn't, check the adapter and cable on a known-good board.
6. **Compare:** try a second chip and a second board. That tells you whether to suspect the part, the board or the design.

The current itself is a clue. Steady low current suggests that clocks aren't running. Current that rises and then stops suggests that boot started and got stuck. Say what you'd send the team at the end of the hour: what works, the last good step and the next test.

**Asked as "What is your order of checks when first silicon arrives and shows no life?"**

1. **Power:** shorts, rail voltages, sequencing, current draw against expectation.
2. **Clocks:** reference present, PLLs locked.
3. **Reset:** released, in the right order, after power and clocks are stable.
4. **Access:** JTAG IDCODE reads back.
5. **Boot:** straps and fuses, boot ROM progress, first firmware messages.
6. **Then** memory, then high-speed links.

Each step depends on the one before. Reading the JTAG ID early is valuable because it proves power, basic reset and pins together.

</details>

### A failure happens once in 500 runs, and tape-out for the next stepping is in two weeks.

**Answer.** Judge the severity, raise the failure rate, work on hardware and simulation at the same time, and report early with a decision date.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Tape-out is the deadline for changing the design, so the question is what to decide with incomplete facts. The rule of three: about 3 × 500 clean runs are needed to believe a fix.

It tests judgment, because you must act before you know everything.

**Step by step**

1. How bad is it for a user?
2. Make it fail more often, so tests are quick.
3. Let one person work on the chip and one on the simulation.
4. Tell the managers now, with a date for the decision.

**Example in the lab *(made up for teaching)***

At high temperature, 1 in 500 becomes 1 in 20. The cause is found in six days, and the fix goes into the next version with a week to spare.

**Longer answer for the interview**

1. Judge severity: hang and silent data corruption outrank a recoverable error.
2. Raise the failure rate: more units, tighter loops, voltage and temperature corners, only the suspicious traffic.
3. Know your statistics: at 1 in 500, you need about **1,500 clean runs** for 95% confidence that a fix worked.
4. Run hardware and simulation or emulation efforts in parallel.
5. Report early with facts, unknowns, a workaround option and the decision date.

</details>
