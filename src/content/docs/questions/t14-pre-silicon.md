---
title: "T14 questions \u2014 Pre-silicon: UVM and emulation"
description: "35 interview questions on pre-silicon: uvm and emulation, with answers."
sidebar:
  label: "T14 Pre-silicon: UVM and emulation"
  order: 14
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**35 questions**, from the basics up. 13 of the 21 jobs ask for this topic. Study guide: [T14 — Pre-silicon validation](../../topics/t14-pre-silicon/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What does pre-silicon mean?

**Answer.** It is all the checking done on the design before a real chip is made.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bugs are cheap to fix here. After manufacturing, the same fix can cost months.

**Step by step**

1. Engineers write the design as code.
2. They test it in simulation.
3. Bigger tests run on emulators or FPGAs.
4. When it is good enough, it goes to the factory.

**Example in the lab *(made up for teaching)***

A simulation shows that a queue loses an item when it is full. The designer changes one line, and no customer ever sees the bug.

</details>

### What is RTL?

**Answer.** RTL is the code that describes how a chip's logic works. RTL means register transfer level.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is the original of the design. When silicon misbehaves, engineers go back to it to see what the logic should do.

**Step by step**

1. The code says which registers exist.
2. It says what is calculated and stored at each clock.
3. Tools turn it into gates.

**Example in the lab *(made up for teaching)***

`if (enable) count <= count + 1;` means that at each clock, the counter goes up by one if it is enabled. That is RTL.

</details>

### What is Verilog, or SystemVerilog?

**Answer.** Verilog is a language for describing hardware. SystemVerilog is its newer version, with extra features for testing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Chip designs and their testbenches are written in it. Reading it helps you to talk with design teams.

**Step by step**

1. It looks like C but describes things that happen at the same time.
2. Each block runs in parallel, like real hardware.
3. Clock edges say when values are stored.

**Example in the lab *(made up for teaching)***

Two lines in C run one after the other. Two blocks in Verilog both act at the same clock edge, like two real circuits.

</details>

### What is simulation?

**Answer.** Simulation is a program that calculates what the design would do, step by step.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

You can see every signal at every moment. The price is speed: it is far slower than the real chip.

**Step by step**

1. Load the design and a testbench.
2. The testbench drives the inputs.
3. The simulator calculates every signal for each step.
4. A checker compares the results with what is expected.

**Example in the lab *(made up for teaching)***

One millisecond of chip time can take hours to simulate. So a full boot is out of reach, but a tricky reset can be studied in detail.

</details>

### What is a testbench?

**Answer.** A testbench is code around a design that feeds it inputs and checks its outputs. It is not part of the chip.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A design can't test itself. The quality of the testbench decides which bugs are found.

**Step by step**

1. Create inputs, simple or random.
2. Send them to the design.
3. Watch the outputs.
4. Compare them with the right answer and report.

**Example in the lab *(made up for teaching)***

A testbench sends 10,000 random writes and reads them all back. Number 7,312 is wrong, and it is a case that nobody had thought to write by hand.

</details>

### What is emulation?

**Answer.** Emulation loads the design into a large special machine that behaves like the chip. It runs much faster than simulation and slower than silicon.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It lets teams boot real software months before the chip exists.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Platform</th><th>Speed</th><th>What you can see</th></tr><tr><td>Simulation</td><td>very slow</td><td>every signal</td></tr><tr><td>Emulation</td><td>about 1 MHz</td><td>nearly everything</td></tr><tr><td>FPGA</td><td>tens of MHz</td><td>a few chosen signals</td></tr><tr><td class="hot">Real chip</td><td>full speed</td><td>pins, registers, trace</td></tr></table></div><figcaption>Typical values. They differ from project to project.</figcaption></figure>

**Step by step**

1. The design is translated for the machine.
2. It runs at around a million cycles per second.
3. Software teams run their real code on it.
4. Bugs are captured and studied in detail.

**Example in the lab *(made up for teaching)***

A driver is tested on an emulator in March. The chip arrives in September, and the driver works on the first day.

</details>

### What is an FPGA?

**Answer.** An FPGA is a chip whose logic can be programmed after it is made, so it can act as many different designs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Teams use it as a stand-in for a chip that doesn't exist yet. It is faster than emulation and harder to look inside.

**Step by step**

1. It holds many small logic blocks and wires.
2. A file tells it how to connect them.
3. After loading, it behaves like that design.

**Example in the lab *(made up for teaching)***

A new controller is loaded into an FPGA and connected to a real memory chip. A timing problem with that memory is found before tape-out.

</details>

### What is coverage?

**Answer.** Coverage measures how much of the design or plan has been tested.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It shows what has not been tried yet. It doesn't show that what was tried is correct.

**Step by step**

1. List the situations that matter.
2. Count which ones the tests reached.
3. Look at what is missing.
4. Write tests for the gaps.

**Example in the lab *(made up for teaching)***

Reads and writes are covered 100%. "A reset during a write" is at 0. A new test for it finds a hang on the first day.

</details>

### Simulation, emulation or FPGA prototype: when do you use each?

**Answer.** Simulation for block-level corner cases, where full visibility and quick changes matter. Emulation for the whole SoC with firmware, when you still need to debug hardware. Prototypes when the RTL is stable and software teams need speed or real I/O.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Simulation runs the design as software and is slowest. Emulation maps it onto special hardware and runs at around a MHz. An FPGA prototype is quicker still, but harder to look inside.

Each tool is good at one thing, and picking the right one saves weeks.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Platform</th><th>Speed</th><th>What you can see</th></tr><tr><td>Simulation</td><td>very slow</td><td>every signal</td></tr><tr><td>Emulation</td><td>about 1 MHz</td><td>nearly everything</td></tr><tr><td>FPGA</td><td>tens of MHz</td><td>a few chosen signals</td></tr><tr><td class="hot">Real chip</td><td>full speed</td><td>pins, registers, trace</td></tr></table></div><figcaption>Typical values. They differ from project to project.</figcaption></figure>

**Step by step**

1. Small block, many odd cases: simulation. You see everything, and it is slow.
2. Whole chip with real software: emulation.
3. Stable design, software teams need speed: FPGA.

**Example in the lab *(made up for teaching)***

Booting Linux would take years in simulation, a few hours on an emulator and minutes on an FPGA board.

</details>

### What does an emulator not model?

**Answer.** Voltage droop, jitter, crosstalk, real PHY and DRAM electrical behaviour, metastability and power-up randomness. Clock ratios and memory latency may also differ from silicon.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An emulator reproduces the logic at a lower speed, with every signal a clean 0 or 1. Anything that depends on voltage, temperature, noise or exact timing doesn't appear.

It tells you which bugs will always wait for real silicon.

**Step by step**

1. The emulator copies logic only.
2. Real voltage, noise and heat are missing.
3. Real memory chips and cables are replaced by simple models.
4. So plan those tests for the lab.

**Example in the lab *(made up for teaching)***

All boot tests pass on the emulator. On silicon the memory can't be set up, because the emulator had used a perfect one.

</details>

### This role uses Palladium or ZeBu, and you haven't used one. Can you do it?

**Answer.** Answer honestly and then connect it. A shape to use: "I haven't run an emulator myself. The nearest thing I have done is [simulation, FPGA or lab work]. I know what an emulator does and doesn't model, and I'd expect to learn the compile flow and transactors first." Don't claim more.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Palladium and ZeBu are commercial emulators. Compiling fits the design to the machine, and transactors connect a testbench to it. An honest gap and a plan is a normal answer at this level.

A clear "no, but" keeps trust and shows how fast you could learn.

**Step by step**

1. Say no once.
2. Say what you know about it.
3. Say what you have done nearby.
4. Say what you would do in the first week.

**Example in the lab *(made up for teaching)***

Practise it aloud until it takes 30 seconds. Then the question loses its danger.

</details>

### Which platform gives full visibility but runs slowest?

**Answer.** RTL or gate-level simulation. Gate-level is the slower of the two.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It calculates every signal in software.

You pay for seeing everything with speed.

**Step by step**

1. The simulator calculates every signal.
2. That takes much time.
3. Gates are more detailed than RTL, so slower still.

**Example in the lab *(made up for teaching)***

One second of real time can take months.

</details>

### How long do 2 billion cycles take at 2 MHz?

**Answer.** 1,000 seconds, about 17 minutes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

2 billion divided by 2 million per second.

This sum tells you what fits into a day.

**Step by step**

1. 2,000,000,000 ÷ 2,000,000.
2. = 1,000 seconds.
3. ÷ 60 is about 17 minutes.

**Example in the lab *(made up for teaching)***

The chip itself does this in one second at 2 GHz.

</details>

## Medium

### Walk me through a UVM testbench.

*Also asked as:* Name the main UVM components and what each does.

**Answer.** A sequence creates transactions, the sequencer passes them on, and the driver moves the pins. A monitor watches the pins and feeds a scoreboard that checks results and a collector that measures coverage.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

UVM is a library and a set of rules for building testbenches in SystemVerilog. A transaction is one operation, such as a bus write, described as data and not as pins. The scoreboard compares actual results with expected ones.

UVM is the usual way to build testbenches, so you should be able to draw this without notes.

<figure class="svp-fig"><div class="fr"><b>Send</b><div class="fl"><span><span class="bx">Sequence</span></span><span><i aria-hidden="true">→</i><span class="bx">Sequencer</span></span><span><i aria-hidden="true">→</i><span class="bx">Driver</span></span><span><i aria-hidden="true">→</i><span class="bx">Design</span></span></div></div><div class="fr"><b>Check</b><div class="fl"><span><span class="bx">Design</span></span><span><i aria-hidden="true">→</i><span class="bx">Monitor</span></span><span><i aria-hidden="true">→</i><span class="bx">Scoreboard and coverage</span></span></div></div><figcaption>A UVM testbench. The top row makes the traffic, and the bottom row checks it.</figcaption></figure>

**Step by step**

1. Sequence: decides what to send.
2. Driver: moves the wires.
3. Monitor: watches the wires.
4. Scoreboard: compares with what should happen.
5. Coverage: notes which cases were seen.

**Example in the lab *(made up for teaching)***

The driver sends "write 5 to address 8", then "read address 8". The scoreboard expects 5 and gets 0, so it reports an error.

**Longer answer for the interview**

A sequence creates transactions, the sequencer hands them to the driver, and the driver moves pins. A monitor rebuilds transactions from the pins and sends them to a scoreboard and a coverage collector. An agent groups these for one interface, the environment holds the agents, and the test configures it all.

**Asked as "Name the main UVM components and what each does."**

Sequence (creates transactions) → sequencer → driver (turns them into pin activity). Monitor (observes pins) → analysis port → scoreboard (checks) and coverage collector. An agent bundles sequencer, driver and monitor for one interface; the environment holds agents and the scoreboard; the test configures it.

What makes it **reusable**: active/passive agents, the config database, factory overrides, and no design-specific paths inside the agent.

</details>

### Why should the monitor be separate from the driver?

**Answer.** The driver knows what it meant to send. The monitor reports what really happened on the pins, so it catches driver bugs too. A separate monitor also works in passive mode, where another real block drives the interface.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Checking must be independent of creating. If the checker trusts the driver, a mistake in the driver is invisible. Passive mode means the agent only watches.

If the same piece sends and checks, it can't see its own mistakes.

**Step by step**

1. The driver knows what it wanted.
2. The monitor sees what happened.
3. If they differ, there is a bug.
4. The monitor also works when a real block does the sending.

**Example in the lab *(made up for teaching)***

The driver has a bug and sends each byte twice. The monitor reports two bytes, and the bug is found on the first day.

</details>

### How does a race happen in Verilog, and how do you avoid it?

**Answer.** Two blocks run at the same simulation time, one writes a variable and the other reads it, and the order isn't defined. Use non-blocking assignments in clocked logic, and drive testbench inputs away from the active edge or through a clocking block.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A blocking assignment (`=`) takes effect at once. A non-blocking one (`<=`) takes effect at the end of the time step, so every flop sees the old values, as real hardware does.

Races give results that change with the tool, so they are hard to trust.

**Step by step**

1. Two blocks wake up at the same clock edge.
2. One writes `a`, and the other reads it.
3. Nobody says who is first.
4. With `<=`, all read first and write after.

**Example in the lab *(made up for teaching)***

A test passes in one simulator and fails in another. Changing `=` to `<=` in one clocked block makes them agree.

</details>

### Code coverage and functional coverage: which do you trust?

**Answer.** Neither alone. Code coverage can't notice a missing feature. Functional coverage is only as good as the plan. Read them together, and check that the scoreboard compared something in each covered case.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Code coverage is automatic: which lines and branches ran. Functional coverage is written by people: which situations happened. Neither checks that the answer was correct. That is the scoreboard's job.

Each number has a blind spot, and the interviewer wants to hear both.

**Step by step**

1. Code coverage: was the line run? It can't see a missing feature.
2. Functional coverage: did the planned case happen? It can't see what nobody planned.
3. And did anything check the result?

**Example in the lab *(made up for teaching)***

Both are 100%. The checker had been turned off in one test, so 40 covered cases were never compared.

</details>

### Code coverage is 100% but functional coverage is 80%. Are you done?

**Answer.** No. Every line ran, but some planned situations never happened. Look at each missing bin and decide: impossible, blocked by constraints, or a real gap.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Code coverage counts lines and branches that ran. Functional coverage counts planned situations. A bin is one situation to be counted. Constraints limit what the random tests can create.

It shows that you know what each number means and don't trust a single one.

**Step by step**

1. Code coverage: did each line run?
2. Functional coverage: did each planned case happen?
3. 20% didn't.
4. Look at them one by one.

**Example in the lab *(made up for teaching)***

Ten cases are missing. Four can't happen, two are blocked by the test's own rules, and four are real gaps that need new tests.

**Longer answer for the interview**

No. Code coverage says lines ran, not that the right situations happened or were checked. Look at the missing functional bins: unreachable (justify and exclude), constraints too tight, or a real hole needing a directed test. The reverse case, high functional and low code coverage, suggests the coverage plan is missing features.

</details>

### Why can't you run your UVM testbench on real silicon? What carries over?

**Answer.** UVM needs a simulator and full signal visibility. The plan, scenarios and checks carry over, rewritten as software.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

UVM is software that runs inside a simulator and drives the design's pins directly. A real chip has no simulator around it. Silicon tests are programs that run on the chip or its host.

It connects the two worlds, and few people can explain both.

**Step by step**

1. UVM runs inside a simulator.
2. It touches and sees any signal.
3. Real silicon gives only pins and registers.
4. So keep the ideas and write them again as software.

**Example in the lab *(made up for teaching)***

A UVM test fills a queue and checks the order of replies. The silicon version does the same with a small C program and a counter.

**Longer answer for the interview**

UVM needs a simulator and full signal visibility. Silicon runs perhaps a million times faster, but you see only registers, trace buffers and pins. What carries over: the test plan, scenarios, coverage goals and checkers rewritten as software. Bugs found on silicon should go back as simulation or emulation tests.

This question checks whether pre- and post-silicon are clear in your mind.

</details>

### You have four weeks of emulator time before tape-out. What do you run?

**Answer.** Boot and the bring-up scripts first, since they block everything else. Then the main software paths with several blocks active, reset and power-state cycling, error injection, and the debug features themselves. Leave exhaustive block corner cases to simulation and formal.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Emulator time is limited and expensive. Use it for what nothing else can do: long runs with real software. A bug that blocks boot would stop everyone in the lab.

Time is short, so they want to hear what comes first and why.

**Step by step**

1. What would stop everybody on day one? Boot.
2. What do real programs do?
3. What can't software fix later?
4. Do the debug tools work?

**Example in the lab *(made up for teaching)***

In week one, the trace tool turns out to be connected wrongly. Finding this on silicon would have left the team blind.

</details>

### Which UVM component never drives pins?

**Answer.** The monitor.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It only watches, so it can judge what really happened.

It must only listen, or it would change what it checks.

**Step by step**

1. The driver moves wires.
2. The monitor reads them.

**Example in the lab *(made up for teaching)***

It can stay in place when a real block replaces the driver.

</details>

### In RTL, which branch does `if (x)` take?

**Answer.** The else branch.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An unknown isn't true, so the simulator treats it as false.

It hides missing resets.

**Step by step**

1. X isn't true.
2. So the `if` part is skipped.
3. The else part runs, as if all were fine.

**Example in the lab *(made up for teaching)***

A test passes with a register that never got a value.

</details>

### What does a cross-coverage bin record?

**Answer.** That two or more situations happened together.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Two features can each be tested and never meet.

Many bugs need two things at once.

**Step by step**

1. Queue full: seen.
2. Error: seen.
3. Both at the same time: a separate box to tick.

**Example in the lab *(made up for teaching)***

The box "full and error" is empty after 5,000 tests, so one is written for it.

</details>

### What does an ILA use to store samples?

**Answer.** Block RAM in the FPGA.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Longer captures need more memory, so watch fewer signals.

It limits how much you can record.

**Step by step**

1. Memory inside the FPGA is small.
2. More signals means fewer moments.

**Example in the lab *(made up for teaching)***

With 1,000 signals you get 4,000 moments. With 100 you get 40,000.

</details>

### Why put the trigger late in the capture window?

**Answer.** To see what happened before the failure.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The cause comes before the failure, never after it.

The cause comes before the error.

**Step by step**

1. The buffer holds a fixed time.
2. Put the trigger near the end.
3. Most of what you see is from before.

**Example in the lab *(made up for teaching)***

With 90% before the trigger, the bad request is visible 300 clocks earlier.

</details>

### Which assignment type belongs in clocked blocks?

**Answer.** Non-blocking, `<=`.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

All flops then see the old values, as real flops do.

It avoids races.

**Step by step**

1. All reads happen first.
2. All writes happen after.
3. So the order of blocks doesn't matter.

**Example in the lab *(made up for teaching)***

Two registers swap values correctly with `<=`. With `=`, both end up equal.

</details>

## Advanced

### What are X-optimism and X-pessimism?

**Answer.** In RTL, an `if` on an unknown value takes the else branch, so a missing reset can go unnoticed. In gates, an unknown can spread even when the hardware result would be certain. The first hides bugs, and the second creates false ones.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

X is the simulator's symbol for "unknown", such as a flop that was never reset. Real hardware has a 0 or 1 there, but you can't know which. Optimistic hides the unknown, and pessimistic spreads it too far.

One hides real bugs and the other makes false ones, so you must know which you have.

**Step by step**

1. X means "unknown".
2. In RTL, `if (X)` simply takes the else path, so it looks fine.
3. In gates, X spreads everywhere, even where real hardware would be sure.
4. Check what happens with 0 and with 1.

**Example in the lab *(made up for teaching)***

RTL tests pass. The first chip starts in the wrong mode one time in two, because a register had no reset.

</details>

### STA is clean. Why still run gate-level simulation?

**Answer.** STA checks timing on the paths it was told to check. GLS runs actual sequences, so it can expose a wrong false-path or multi-cycle setting, a reset problem, X spread, and errors in scan or power-up logic. Keep the set small, because it is slow.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

STA is static timing analysis: it adds up delays without running anything. Gate-level simulation runs the real netlist. A false path is one the engineer has told the tool to ignore, and that instruction can be wrong.

It asks if you know what each check can't see.

**Step by step**

1. STA checks every path that it was told to check.
2. If someone wrote "ignore this path" by mistake, it stays silent.
3. GLS really runs the design.
4. So the wrong path shows up.

**Example in the lab *(made up for teaching)***

One path was marked "has two clocks", and the design uses the value after one. STA was clean, and GLS failed in the first test.

</details>

### RTL simulation passes and gate-level simulation fails at reset. Where do you look?

**Answer.** Find the earliest X or wrong value and trace it back. If it starts at a flop without reset, decide whether the design tolerates any starting value: try forcing it to 0 and then 1. If both work, it may be X-pessimism. If one fails, it is a real bug that RTL optimism was hiding. If the run uses SDF, also check reset release against the clock edge, and memory initialization.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

RTL simulation has no real delays, while gate-level can use real ones from an SDF file. Reset is where unknown values disappear, so problems with unknowns show up there first.

It is a real daily task in gate-level work.

**Step by step**

1. Find the first X in time.
2. Which register does it come from?
3. Does it have a reset?
4. Try 0, then 1.
5. If either fails, the bug is real.

**Example in the lab *(made up for teaching)***

The first X is in a counter at 12 ns. With 0 the test passes, and with 1 it fails, so the counter needs a reset.

</details>

### You get a failing trace of 2 million cycles. How do you narrow it to the first bad cycle?

**Answer.** Don't start from the final error. Compare with a passing run and take the first difference. With no passing run, search for the first violation of an invariant, or bisect on known-good state. Then dump a small window with all signals and trace drivers back in Verdi. Expect some differences to be harmless, such as timestamps.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The visible failure is often far from the cause. An invariant is something that should always be true, such as a count never below zero. Bisecting checks the middle and keeps the half where things went wrong.

The last error is far from the cause, so the way you search matters.

**Step by step**

1. Take a run that passes.
2. Compare from the start.
3. Stop at the first difference.
4. Record a small window around it, with all signals.

**Example in the lab *(made up for teaching)***

The error appears at cycle 1,900,000. The first difference is at 1,204,331, where one request was given to the wrong queue.

</details>

### The bug disappears when you add the ILA core. What does that tell you?

**Answer.** The failure depends on timing or placement, not on pure logic. The suspects are an unconstrained or failing path, a clock crossing without a proper synchronizer, or a race with an external signal. Read the timing and clock-crossing reports. Then use fewer probes, add input pipeline stages, or bring one signal out to a pin. The bug isn't fixed; it has moved.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An ILA is a logic analyzer built inside an FPGA. Adding it changes where logic is placed and how long wires are. A pure logic bug wouldn't care, so a bug that moves depends on timing.

A bug that hides when you look is a clue about its kind.

**Step by step**

1. The probe moves parts of the design.
2. So wires get shorter or longer.
3. The bug depends on that, so it is about timing.
4. Read the timing and clock crossing reports.

**Example in the lab *(made up for teaching)***

The report lists one crossing without a synchronizer. After two flops are added, the bug is gone with or without the probe.

</details>

### A test hangs on silicon after 10 minutes. How do you reproduce it on an emulator?

**Answer.** Ten minutes at 1 GHz is 6E11 cycles, or about 3.5 days at 2 MHz, so replaying it all is no use. Find what the hang depends on, such as a queue level or a counter wrap. Then load the state just before it, shrink buffers and timers, and raise the rate of the suspicious traffic.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An emulator might run at 2 MHz and silicon at 1 GHz, 500 times faster. So you bring the design close to the failing state instead of waiting for it. Smaller buffers fill sooner.

The emulator is hundreds of times slower, so you can't just run it for longer.

**Step by step**

1. How many cycles is that? 6 × 10¹¹.
2. Days on the emulator, so don't replay.
3. What builds up slowly? A counter, a queue?
4. Start just before that point.

**Example in the lab *(made up for teaching)***

A 40-bit counter is close to its end when the chip hangs. Starting it near the end makes the hang appear in two seconds.

</details>

### The same test passes on the emulator and fails on silicon every time. What next?

**Answer.** "Every time" makes a rare race less likely. Compare configuration first: fuses, straps, firmware version, clock ratios. Then compare the first register or trace value that differs. If the logic state matches until one point, look at what the emulator models ideally there, such as a PHY, memory or a power domain.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A failure that happens every time follows from configuration or logic and not chance. Fuses and straps set options on real chips that an emulator may set differently.

"Every time" is good news, because you can compare step by step.

**Step by step**

1. Same settings, same firmware?
2. Compare the first value that differs.
3. Is it near something the emulator only imitates?
4. Test that part directly.

**Example in the lab *(made up for teaching)***

The first difference is a status bit of the memory interface. The emulator always says "ready", and the real one needs 40 µs.

</details>

### What does an SDF file contain?

**Answer.** Cell and wire delays, and timing checks.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

SDF means standard delay format. It gives the simulation real timing.

It makes a gate simulation use real delays.

**Step by step**

1. The layout is finished.
2. A tool calculates each delay.
3. It writes them to a file.
4. The simulator uses it.

**Example in the lab *(made up for teaching)***

Without the file a test passes. With it, one register gets its data too late.

</details>

### Name one bug that GLS can catch and STA can't.

**Answer.** A path wrongly marked false or multi-cycle. A reset or X problem also counts.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

STA trusts what the engineer told it. The simulation runs the real sequence.

It is a short way to show that the two checks differ.

**Step by step**

1. STA believes your list of exceptions.
2. GLS doesn't use it.
3. So a wrong line in the list shows up.

**Example in the lab *(made up for teaching)***

A path marked as "never used" is used at every start.

</details>
