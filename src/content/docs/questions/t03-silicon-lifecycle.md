---
title: "T03 questions \u2014 Silicon lifecycle"
description: "32 interview questions on silicon lifecycle, with answers."
sidebar:
  label: "T03 Silicon lifecycle"
  order: 3
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**32 questions**, from the basics up. 6 of the 21 jobs ask for this topic. Study guide: [T03 — Silicon lifecycle](../../topics/t03-silicon-lifecycle/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### How is a chip made, from idea to product?

**Answer.** A team writes what the chip should do, designs it, checks it, sends it to a factory, tests the first samples, then makes it in volume.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Knowing the stages tells you what can still be changed. Before the factory, a fix is an edit. Afterwards it can cost months.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Idea and spec</span></span><span><i aria-hidden="true">→</i><span class="bx">Design (RTL)</span></span><span><i aria-hidden="true">→</i><span class="bx">Check in simulation</span></span><span><i aria-hidden="true">→</i><span class="bx">Layout</span></span><span><i aria-hidden="true">→</i><span class="bx">Tape-out</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Bring-up and validation</span></span><span><i aria-hidden="true">→</i><span class="bx">Qualification</span></span><span><i aria-hidden="true">→</i><span class="bx">Production</span></span></div><figcaption>The main stages. Validation starts when the first chips arrive.</figcaption></figure>

**Step by step**

1. Specification: what must it do?
2. Design: write the logic as code.
3. Verification: check the design by simulation.
4. Layout and tape-out: turn it into shapes and send it to the factory.
5. Bring-up and validation: test the real chip.
6. Production: make and test many.

**Example in the lab *(made up for teaching)***

A wrong register value found in simulation is fixed the same day. The same bug found on silicon needs a workaround in software for a year.

</details>

### What does "silicon" mean when engineers say it?

**Answer.** It means the real, manufactured chip, as opposed to a design in a computer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

"It works in simulation" and "it works on silicon" are very different claims. Real chips have heat, noise and variation.

**Step by step**

1. Pre-silicon is all the work before the chip exists.
2. First silicon is the first batch back from the factory.
3. Post-silicon is all the work on real chips.

**Example in the lab *(made up for teaching)***

An engineer says, "We see it on silicon but not in simulation." That tells the team to think about voltage, temperature and timing.

</details>

### What is silicon validation?

**Answer.** It is testing real chips to prove that they work correctly under real conditions, and finding out why when they don't.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is the last chance to find design bugs before customers do. It is also the job this preparation is for.

**Step by step**

1. Bring the chip up for the first time.
2. Test each function against its specification.
3. Repeat at different voltages, temperatures and speeds, on many chips.
4. Debug failures to their root cause.
5. Report what is safe to ship.

**Example in the lab *(made up for teaching)***

A memory interface passes at room temperature. The validation engineer repeats the test at 95 °C, finds errors on one lane, and traces them to a wrong setting.

</details>

### What is a wafer, and what is a die?

**Answer.** A wafer is a thin round slice of silicon on which many chips are made together. A die is one of those chips before it is packaged.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip's position on the wafer and its batch can affect how it behaves, so engineers record both.

**Step by step**

1. The factory prints many copies of the design on one wafer.
2. Each die is tested while still on the wafer.
3. The wafer is cut, and good dies are put into packages.

**Example in the lab *(made up for teaching)***

Slow chips turn out to come mostly from the edge of the wafer. That points to manufacturing variation and not a design bug.

</details>

### What is a specification?

**Answer.** A specification, or spec, is the written description of what the chip must do and the limits it must meet.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without it, nobody can say whether a result is right. A "bug" is a difference between the chip and its spec, or a mistake in the spec itself.

**Step by step**

1. It lists functions, such as "supports x16 links".
2. It lists limits, such as "works from 0 to 95 °C".
3. Each line becomes one or more tests.

**Example in the lab *(made up for teaching)***

A chip draws 12 W in sleep. Is that bad? The spec says 10 W maximum, so yes. Without that line, it would only be an opinion.

</details>

### What is a bug, and why do bugs cost more later?

**Answer.** A bug is a mistake that makes the chip behave wrongly. It costs more later because more things are already built on top of it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is why teams work hard to test early. It also explains why a silicon bug gets so much attention.

**Step by step**

1. In design, change a line of code.
2. After layout, redo weeks of work.
3. After manufacturing, make new masks or find a workaround.
4. After shipping, deal with customers and returns.

**Example in the lab *(made up for teaching)***

A counter is one bit too small. Found in simulation, it takes ten minutes to fix. Found on silicon, firmware must reset the counter every hour for the chip's whole life.

</details>

### Take me from an idea to a chip in production.

**Answer.** Specification and architecture, RTL with verification alongside, synthesis and physical design, sign-off and tape-out. After fabrication: bring-up, validation, characterization, qualification, then ramp. Mention that stages overlap, then say where you have worked. Keep it under two minutes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

RTL is the code that describes the logic. Synthesis turns it into gates, and physical design places and wires them. Tape-out sends the layout to the factory, and first silicon usually returns months later. The ramp is the rise to volume production.

It is often the first question, and it shows if you see your job as part of a whole.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Idea and spec</span></span><span><i aria-hidden="true">→</i><span class="bx">Design (RTL)</span></span><span><i aria-hidden="true">→</i><span class="bx">Check in simulation</span></span><span><i aria-hidden="true">→</i><span class="bx">Layout</span></span><span><i aria-hidden="true">→</i><span class="bx">Tape-out</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Bring-up and validation</span></span><span><i aria-hidden="true">→</i><span class="bx">Qualification</span></span><span><i aria-hidden="true">→</i><span class="bx">Production</span></span></div><figcaption>The main stages. Validation starts when the first chips arrive.</figcaption></figure>

**Step by step**

1. Say each stage in one sentence.
2. Say what goes in and what comes out.
3. Say where you worked.
4. Stop within two minutes.

**Example in the lab *(made up for teaching)***

"I join when the first chips arrive. My results decide what goes into the next version" links your job to the whole path.

</details>

### What is the difference between verification, validation and test?

*Also asked as:* What is the difference between verification and validation? / How do verification, validation and production test differ?

**Answer.** Verification checks the design against its specification before manufacture. Validation checks that real silicon works in real use. Test checks each manufactured part for defects.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A quick way to remember it: "Did we build it right?" is verification, "Did we build the right thing, and does it really work?" is validation, and "Is this particular part good?" is production test. Verification compares the design with its specification. Validation compares the real product with its real use. Formal methods prove a property mathematically instead of running tests. A wafer holds many chips, and each can have its own defects from dust or process variation. That is why every part is tested, even when the design is perfect.

People mix up these words, and the wrong one makes an answer confusing.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Word</th><th>On what?</th><th>Question</th></tr><tr><td>Verification</td><td>The design, in a computer</td><td>Does it match the spec?</td></tr><tr><td class="hot">Validation</td><td>A few real chips</td><td>Does it work in real use?</td></tr><tr><td>Production test</td><td>Every chip made</td><td>Is this one good?</td></tr></table></div><figcaption>Three words that sound alike.</figcaption></figure>

**Step by step**

1. Verification: compare the design with its spec, in a computer.
2. Validation: use the real chip in a real system.
3. Test: check each chip that is made.

**Example in the lab *(made up for teaching)***

A chip follows its spec exactly, but no real memory module works with it. Verification passed, and validation failed.

**Longer answer for the interview**

**Asked as "What is the difference between verification and validation?"**

Verification shows that the design matches its specification before it is built, mostly by simulation, formal methods and emulation. Post-silicon validation shows that the real chip works in real conditions, including analog behaviour, software and manufacturing spread.

**Asked as "How do verification, validation and production test differ?"**

Verification checks the design before manufacture. Validation checks real silicon in real conditions, on a small number of parts. Production test checks every part for manufacturing defects, in seconds, against fixed limits.

</details>

### If verification is so thorough, why does silicon still have bugs?

**Answer.** Simulation covers a tiny amount of real time, and coverage measures only what someone thought to include. Analog behaviour, power noise and real software are poorly modelled. The 2026 Siemens survey also points to more complex systems, with firmware, power, security and clocking all adding ways to fail.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Simulation is so slow that a few seconds of real chip time can take years to simulate. Coverage measures whether planned situations occurred. It can't tell you about a situation nobody planned.

It explains why your job exists.

**Step by step**

1. Simulation is slow, so it sees only moments.
2. It uses models of memory, power and cables.
3. It tests only what someone thought of.
4. Real use goes beyond all three.

**Example in the lab *(made up for teaching)***

A bug needs 40 minutes of real traffic. Simulating 40 minutes would take centuries, so only the chip could show it.

</details>

### What does tape-out mean?

**Answer.** The final layout is released for manufacture.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The name comes from the days when the design left on magnetic tape.

It is the point after which changes become slow and expensive.

**Step by step**

1. The design is finished and checked.
2. The files go to the factory.
3. Chips return some months later.

**Example in the lab *(made up for teaching)***

Tape-out is on 1 March. The first chips arrive in June, and the lab must be ready by then.

</details>

### Which stage asks "will it last?"

**Answer.** Qualification.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It uses heat, voltage and humidity to age parts quickly.

Working today and working for years are separate questions.

**Step by step**

1. Stress parts with heat and voltage.
2. Measure them again.
3. Count failures against a limit.

**Example in the lab *(made up for teaching)***

All chips pass on day one. After 1,000 hot hours two are slower than allowed, so the design limit is changed.

</details>

### What are the two meanings of PVT?

**Answer.** Process/voltage/temperature, and production validation test.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One is about test conditions, and the other is a build stage before volume.

The same letters mean two things, and guessing wrong is embarrassing.

**Step by step**

1. With voltage and temperature near it, it means corners.
2. With EVT and DVT near it, it means a build stage.

**Example in the lab *(made up for teaching)***

"PVT starts in May" is a build stage. "Test across PVT" is about corners.

</details>

## Medium

### What happens at tape-out sign-off?

**Answer.** Timing is met at all corners, the netlist matches the RTL, layout rules pass, the layout matches the netlist, and power delivery is checked. Verification coverage is reviewed, and open issues are fixed or waived by a named owner.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Timing analysis checks that signals arrive in time. A netlist is the list of gates and connections. DRC checks layout rules, and LVS checks that the layout matches the netlist. A corner is a combination of process, voltage and temperature.

After this point, mistakes cost months, so a team wants proof and signatures.

**Step by step**

1. Is it fast enough at every corner?
2. Do the gates match the code?
3. Do the shapes match the gates?
4. Can the factory make the shapes?
5. Are the open problems accepted by someone?

**Example in the lab *(made up for teaching)***

One check shows two wires 1 nm too close. Fixing it takes a day now, and it would have ruined the first batch.

</details>

### Metal-only or full respin: what is the difference?

**Answer.** Metal-only changes wiring and uses spare cells already on the die. It needs fewer masks, and held wafers can finish quickly. A full respin can change transistors, memories and cell sizes, but it needs new wafers and the whole fabrication cycle.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip is built from the bottom up: transistors first (base layers), then the metal wiring. A mask is the pattern for one layer, and a full advanced set is very expensive. Spare cells are unused gates placed in advance for later fixes.

The difference is weeks against months, and it decides which bugs get fixed.

**Step by step**

1. Transistors are at the bottom, and wires are on top.
2. If only wires change, wafers with finished bottoms can be used.
3. If transistors change, start from an empty wafer.

**Example in the lab *(made up for teaching)***

A reset signal needs one more gate. A spare gate sits nearby, so two metal layers change and new chips come in weeks.

</details>

### What does shift-left mean in practice?

**Answer.** Moving a check to the earliest platform that can do it. Examples are booting firmware on emulation, running the bring-up scripts before silicon, and sharing test content between simulation and the lab. The gain is that silicon time goes to problems only silicon can show.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

"Left" means earlier on the project timeline. A bug costs far more to fix after manufacturing, because a fix can need new masks and months of waiting. Emulation runs the design on special hardware, much faster than simulation.

It is a common word in postings, and an example proves that you understand it.

**Step by step**

1. Take a check that is done late.
2. Ask what earliest platform could do it.
3. Move it there.
4. Keep only what truly needs silicon for later.

**Example in the lab *(made up for teaching)***

Lab scripts were first run on silicon and needed two weeks of fixes. Next time they run on the emulator, and day one starts with tests.

</details>

### What is NPI, and what does validation contribute?

**Answer.** It is the path from first working units to volume. Validation supplies proof that the design works, characterization data for the test limits, errata and workarounds, and fast debug when production finds something new.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

NPI stands for new product introduction. Errata are published descriptions of known bugs. Characterization measures how far the chip works beyond its limits, which is needed to set safe test limits.

It shows that your work continues after "the chip works".

**Step by step**

1. Prove the design.
2. Measure how parts vary.
3. Help to set test limits.
4. Write down known problems.
5. Support the factory when something new appears.

**Example in the lab *(made up for teaching)***

Validation shows that the slowest parts need 0.74 V. Production uses that number to set its limit.

</details>

### How do you decide that validation is finished?

**Answer.** Against exit criteria written at the start: planned tests complete at agreed conditions and sample sizes, no open critical bugs, the bug-discovery rate has dropped and stayed low, and waivers are signed. "We ran out of time" is a risk decision for a named owner, not completion.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Exit criteria are the conditions agreed at the start for calling the work finished. A waiver is a signed decision to accept a known gap. Without written criteria, the schedule decides instead of the evidence.

"No more bugs" can't be proved, so you need another definition of done.

**Step by step**

1. Write the conditions at the start.
2. Run the plan.
3. Check for open serious bugs.
4. Look at how fast new bugs still appear.
5. Get a named person to accept what is left.

**Example in the lab *(made up for teaching)***

In week 10 the team found nine bugs, in week 14 one, and in week 16 none. With the plan complete, that supports finishing.

</details>

### The metal fix came back. What do you test?

**Answer.** The original failing case first, with enough runs to prove the fix. Then the neighbours of the change, then the full regression, because timing and wiring moved. Rerun critical characterization points and compare with the old stepping on the same bench. Confirm the revision ID reads correctly, so results can't be mixed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A fix can add delay or change coupling between wires, so it can break something nearby. A regression is a repeat of all earlier tests to show that nothing that worked is now broken.

A fix is a change, and every change can break something.

**Step by step**

1. Prove that the original failure is gone.
2. Test what is next to the change.
3. Run everything else again.
4. Compare speed and power with the old version.

**Example in the lab *(made up for teaching)***

The fix works, but a nearby path is now slower. The full regression finds it at high temperature.

</details>

### Silicon arrives in six weeks. What must be ready?

**Answer.** Boards tested with an older or dummy part, a power-on plan with pass criteria, and scripts proven on emulation. Also firmware builds, debug tools and licences, spare parts, a bug process, and named contacts from design, firmware and packaging. Rehearse the first day.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Silicon time is short and expensive, so avoidable problems must be found before the parts arrive. A dry run on an older or dummy part tests the board, scripts and tools, leaving only the chip as the unknown.

First silicon time is precious, and nearly all delays on day one can be avoided.

**Step by step**

1. Boards: tested.
2. Scripts: run on emulation.
3. Tools: installed, with licences.
4. People: named and available.
5. Rehearsal: done once from start to finish.

**Example in the lab *(made up for teaching)***

In the rehearsal, a debug cable turns out to have the wrong connector. It costs one day now and would have cost three with silicon waiting.

</details>

### You have worked on both UVM and post-silicon. How did one help the other?

**Answer.** The structure: a silicon failure, how knowing the testbench helped to reproduce it before silicon, and what was added so it would be caught next time. Use one real example.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

UVM is the standard way to build testbenches in SystemVerilog. The link between the two worlds is a small reproducer: silicon shows that a problem exists, and simulation shows every signal while it happens.

Few people have done both sides, so a clear link between them stands out.

**Step by step**

1. Name a failure on silicon.
2. Say what the testbench knowledge let you see.
3. Reproduce it in simulation.
4. Add the check that was missing.

**Example in the lab *(made up for teaching)***

A bus hang on silicon is turned into a 200-line simulation test. It fails in seconds, shows the cause, and stays in the test set for the next chip.

</details>

### Which sign-off check compares the layout with the netlist?

**Answer.** LVS.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

LVS means layout versus schematic. It proves that what is drawn is what was designed.

A drawing mistake here would make a perfect design fail.

**Step by step**

1. Read the shapes.
2. Work out which gates and wires they form.
3. Compare with the intended list.

**Example in the lab *(made up for teaching)***

LVS reports one wire that touches its neighbour. In the real chip, that would be a short.

</details>

### What do spare cells make possible?

**Answer.** Logic fixes by changing only the metal layers.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

They are unused gates placed in advance. New wiring can turn them into a fix.

They turn some bugs from a full redesign into a small one.

**Step by step**

1. Unused gates are placed all over the chip.
2. A bug is found.
3. New wiring connects the nearest spare ones.

**Example in the lab *(made up for teaching)***

A missing inverter is fixed with a spare gate 20 µm away.

</details>

### Under the common convention, what changed between A1 and B0?

**Answer.** Base layers: a full respin.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A letter change means new transistor layers. A number change usually means metal only.

The name on the chip tells you how much has changed, and so how much to test again.

**Step by step**

1. Letter up: the bottom layers changed.
2. Number up: usually only wires changed.
3. Companies differ, so check.

**Example in the lab *(made up for teaching)***

A1 needs a short test plan. B0 gets the full one again.

</details>

### Why hold some wafers before the metal layers?

**Answer.** So a metal-only fix can finish them quickly.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The base layers take weeks, so those wafers have already finished the slow part.

It is a cheap way to save weeks.

**Step by step**

1. Make the bottom layers of extra wafers.
2. Stop and store them.
3. When a fix is ready, add the new wires.

**Example in the lab *(made up for teaching)***

Six held wafers become fixed chips in four weeks and not in twelve.

</details>

### Name two things emulation doesn't model.

**Answer.** Any two of: analog behaviour, real timing, power noise, temperature.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It copies the logic, not the physics.

It tells you which failures you can never study on an emulator.

**Step by step**

1. Emulators copy logic.
2. Heat, noise and exact delays aren't logic.
3. So failures that depend on them don't appear.

**Example in the lab *(made up for teaching)***

A failure appears only below 0.72 V. An emulator has no voltage to lower, so silicon must be used.

</details>

### Why not tape out a fix the day after finding the first bug?

**Answer.** More bugs are probably hidden, and each respin is slow and expensive.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Collecting several fixes in one stepping saves months.

Patience here can save a whole version.

**Step by step**

1. The first bug hides others behind it.
2. Work around it and keep testing.
3. Fix all of them together.

**Example in the lab *(made up for teaching)***

Bug 1 stops the link from starting. With a workaround in place, three more bugs appear within a week.

</details>

### What makes a waiver acceptable?

**Answer.** Known mechanism and rate, understood impact, and a named owner who signs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A waiver accepts a known gap. Without facts and an owner, it is only an ignored bug.

It makes accepting risk a clear decision and not an accident.

**Step by step**

1. Know why it fails.
2. Know how often.
3. Know what the user sees.
4. Have someone sign.

**Example in the lab *(made up for teaching)***

"Display flickers once when waking, 1 in 5,000, accepted by the product manager on 3 May" is a good waiver.

</details>

## Advanced

### A bug is found two weeks after first silicon. Workaround, metal fix or respin?

**Answer.** First get facts: is it reproducible on all parts, what is the damage, and is the root cause proven? Silent data corruption or a security hole needs a silicon fix unless a workaround removes it completely. Use a workaround now so that validation continues. Ask design whether spare cells can fix it. Don't tape out the fix at once, because two weeks in, more bugs are likely. Set a cut-off date and combine them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A stepping is a revision of the chip, such as A0, A1 or B0. A respin is making a new one. A workaround avoids the bug in firmware or software, often at some cost in speed or features.

There is no perfect answer. They want to see how you weigh cost, risk and time.

**Step by step**

1. Is it real, and how bad?
2. Can software avoid it? Use that now.
3. Can spare gates fix it?
4. Will more bugs come? Probably, so wait and combine them.

**Example in the lab *(made up for teaching)***

A bug slows one mode by 3%. The team ships a workaround, collects four more fixes over two months, and makes one new version.

</details>

### Management wants to skip emulation to tape out a month earlier.

**Answer.** Turn it into a risk they can weigh. Show what emulation would cover that simulation can't, such as boot, drivers and long runs, and which past bugs it caught. Compare a month now with a respin of several months. Offer a middle option: a shorter emulation plan on new and high-risk blocks. Then let the owner decide in writing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An emulator maps the design onto special hardware, so it can boot real firmware before the chip exists. Simulation is too slow for that. The argument is about risk: cost of the delay against chance and cost of a respin.

It checks whether you can talk to managers in terms of risk and not only in technical terms.

**Step by step**

1. What would we lose?
2. Which past bugs did emulation find?
3. What does one respin cost in months?
4. Is there a smaller plan that keeps most of the value?

**Example in the lab *(made up for teaching)***

Last time, emulation found six boot bugs. One of them would have cost a respin of four months, so saving one month is a poor trade.

</details>

### Validation passes, but production yield is 20 points below plan.

**Answer.** Validation proved the design, and yield is about the spread of parts. Split the failures by test, wafer position and lot. If they cluster on one parametric limit, check whether the limit or the design margin is wrong. If they are scattered defects, it is the process. Compare characterization data with production data to see what the small sample missed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Yield is the share of manufactured parts that pass. Parts vary because the process isn't perfectly uniform. A parametric failure misses a measured limit, and a defect failure is caused by physical damage or dirt.

It shows that you know the difference between a good design and a good product.

**Step by step**

1. Validation used 30 chips. The factory made 10,000.
2. Which test fails most?
3. Do failures group on the wafer?
4. One limit, or many random defects?

**Example in the lab *(made up for teaching)***

Most failures are 5 mV over one limit. The limit was set from 30 typical chips and is too tight for the full spread.

</details>

### A bug reached silicon although functional coverage was 100%.

*Also asked as:* A bug reached silicon although functional coverage was 100%. How is that possible, and what do you change?

**Answer.** Coverage shows that listed cases were hit, not that the list was complete or that the checker would notice. Find which failed: a missing cover point, a missing check, or a wrong model. Fix that, then look for the same gap in similar blocks.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Functional coverage counts how often listed situations happened. A checker, or scoreboard, decides if the result was right. Hitting a situation without checking the result proves nothing. A cross checks that two situations happened together, such as "queue full" and "reset". Constraints limit the random values, and can forbid the very case you need.

It is a favourite question, because "100%" sounds like "finished".

**Step by step**

1. Was the case on the list?
2. Was the combination on the list?
3. Did anything check the result?
4. Can simulation show this effect at all?

**Example in the lab *(made up for teaching)***

"Queue full" was covered, and "reset" was covered. Both at once was never on the list, and that is where the chip hangs.

**Longer answer for the interview**

**Asked as "A bug reached silicon although functional coverage was 100%. How is that possible, and what do you change?"**

Possible reasons: the situation wasn't in the plan, only its parts were covered and not the combination, the bin was hit but no checker looked, constraints blocked the case, or the cause is outside what simulation models. First reproduce the bug on a pre-silicon platform. Then add the missing bin or cross, a checker that would have fired, and a review question so that similar blocks get the same treatment.

</details>

### Design wants to waive a failure that occurs once in 10,000 hours.

**Answer.** Put it in fleet terms. With 10,000 chips, that is about one failure every hour. Then ask what happens each time. A corrected and logged error may be fine. A hang or wrong result isn't. A waiver needs the mechanism, the rate with its confidence, the user impact and an owner.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Large fleets turn rare events into daily ones: rate per hour times number of chips gives failures per hour. Silent errors are worse than crashes, because nobody knows the result is wrong.

Rare for one chip can be constant for a customer with thousands.

**Step by step**

1. Rate per chip: once in 10,000 hours.
2. Times 10,000 chips: once every hour.
3. What does each failure do?
4. Can the customer live with that?

**Example in the lab *(made up for teaching)***

If each failure is a retry that takes a microsecond, nobody notices. If it stops a training job on 1,000 chips, nobody will buy it.

</details>
