---
title: "Intel"
description: "#4 finds out before the chip exists whether it will be too hot, too slow or too hungry, while the design can still change."
sidebar:
  label: "Intel"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

#4 finds out before the chip exists whether it will be too hot, too slow or too hungry, while the design can still change. #3 validates GPU features and debugs silicon.

## The jobs

| No. | Job | Location |
|---|---|---|
| #3 | [GPU Validation Engineer](https://www.linkedin.com/jobs/view/4479670050/) | Folsom, CA (+ Hillsboro, others) |
| #4 | [Pre-si Power and Performance System Validation Engineer](https://www.linkedin.com/jobs/view/4486526869/) | Austin, TX (+ Hillsboro, Santa Clara) |

:::note[Status when checked]
#4 is open with an [Apply button on Intel's site](https://intel.wd1.myworkdayjobs.com/en-US/External/job/US-Texas-Austin/Pre-si-Power-and-Performance-System-Validation-Engineer_JR0288345-1), JR0288345. It lists Santa Clara as well as Austin and is an **18-month contract with no Intel immigration sponsorship**. #3 is **unconfirmed**: it is missing from Intel's own search, though LinkedIn still shows it. The nearest live role is [Mixed Signal Validation Engineer IOs](https://intel.wd1.myworkdayjobs.com/en-US/External/job/US-California-Folsom/Mixed-Signal-Validation-Engineer-IOs_JR0289831), Folsom or Santa Clara, covering high-speed PHYs.
:::

There is also a [deep dive for the Intel GPU Validation Engineer job](../intel-gpu-validation/) with 136 questions, including 30 scenarios.

## Topics to review

The study guides that matter most for Intel, in order:

- [T14 — Pre-silicon validation](../../topics/t14-pre-silicon/) · [questions](../../questions/t14-pre-silicon/)
- [T17 — AI/ML accelerator architecture](../../topics/t17-ai-ml-accelerators/) · [questions](../../questions/t17-ai-ml-accelerators/)
- [T09 — High-speed interfaces](../../topics/t09-high-speed-interfaces/) · [questions](../../questions/t09-high-speed-interfaces/)
- [T13 — Power, thermal & performance validation](../../topics/t13-power-thermal-performance/) · [questions](../../questions/t13-power-thermal-performance/)
- [T01 — Digital logic & computer architecture basics](../../topics/t01-computer-architecture/) · [questions](../../questions/t01-computer-architecture/)
- [T11 — Memory subsystems](../../topics/t11-memory-subsystems/) · [questions](../../questions/t11-memory-subsystems/)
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
| Power and performance validation | It is the job in #4 |
| Trace analysis of AI workloads | It links performance to its cause |
| RTL and gate-level simulation | It is close to pre-silicon power work |

**Be honest about:** emulation and thermal measurement.

</details>

### Basic

#### What does "power and performance" mean for a chip?

**Answer.** Performance is how much work it does in a second. Power is how much energy it uses in a second.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip that is fast and too hot can't be sold. So teams look at both together, as work for each watt.

**Step by step**

1. Choose a real program.
2. Measure its speed.
3. Measure its power.
4. Divide one by the other.
5. Compare with the goal.

**Example in the lab *(made up for teaching)***

Chip A does 100 units at 200 W and chip B 90 at 150 W. B is slower and does more for each watt.

</details>

#### What is an emulator?

**Answer.** A large machine that behaves like a chip before the chip exists.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Real software can run on the design while it can still be changed.

**Step by step**

1. The design is loaded into the machine.
2. It runs hundreds of times slower than the real chip.
3. Engineers can stop it and look inside.

**Example in the lab *(made up for teaching)***

The start of Linux takes an afternoon. It stops at one point, and the team finds the bug eight months before the first chip.

</details>

#### What is throttling?

**Answer.** Slowing a chip down on purpose, to keep it within its limits for heat, power or current.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It protects the chip. It also explains many "why is it slow?" questions.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="When the temperature reaches the limit, the chip slows down to protect itself."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,135.2 27.0,127.4 31.6,120.2 36.6,113.3 41.6,107.0 46.2,101.3 51.2,96.0 56.2,90.9 60.8,86.4 65.8,82.1 70.8,78.1 75.4,74.4 80.4,71.0 85.4,67.8 90.0,65.0 95.0,62.2 100.0,59.7 104.6,57.3 109.6,55.2 114.6,53.1 119.2,51.4 124.2,49.6 129.2,48.0 133.8,46.6 138.8,45.1 143.8,43.8 148.4,42.7 153.4,41.6 158.4,40.6 163.0,39.7 168.0,39.2 173.0,39.2 177.6,39.2 182.6,39.2 187.6,39.2 192.2,39.2 197.2,39.2 202.2,39.2 206.8,39.2 211.8,39.2 216.8,39.2 221.4,39.2 226.4,39.2 231.4,39.2 236.0,39.2 241.0,39.2 246.0,39.2 250.6,39.2 255.6,39.2 260.6,39.2 265.2,39.2 270.2,39.2 275.2,39.2 279.8,39.2 284.8,39.2 289.8,39.2 294.4,39.2 299.4,39.2 304.4,39.2 309.0,39.2 314.0,39.2" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,74.4 165.1,74.4 173.8,100.0 314.0,100.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,36.0 314.0,36.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="30.759999999999998" y="26.400000000000006">limit</text><text x="97.92" y="61.599999999999994">temperature</text><text x="226.39999999999998" y="116">speed</text><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>When the temperature reaches the limit, the chip slows down to protect itself.</figcaption></figure>

**Step by step**

1. Sensors measure all the time.
2. A limit is reached.
3. The clock is lowered.
4. When it is cooler, the clock goes up again.

**Example in the lab *(made up for teaching)***

A test is fast for eight minutes and then 20% slower. The log says "thermal limit", because a fan had stopped.

</details>

#### What is thermal resistance?

**Answer.** Temperature rise per watt. At 0.1 °C/W and 350 W, the chip sits 35 °C above its coolant or air reference. It is an average, and hot spots run higher. Sensor position therefore matters as much as sensor accuracy.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It works like electrical resistance, with temperature in place of voltage and power in place of current. 0.1 × 350 = 35. A hot spot is a small area that uses more power than the average.

It is one short sum, and it is used every day.

**Step by step**

1. Degrees for each watt.
2. 0.1 × 350 = 35.
3. Add the air: 25 + 35 = 60 °C.
4. Hot spots are higher.

**Example in the lab *(made up for teaching)***

The sensor shows 60 and a corner is at 78. The sensor sits in the coolest part.

</details>

### Medium

#### How can you estimate power before silicon?

**Answer.** Run a workload in simulation or emulation, record how often signals switch, and combine that activity with the capacitance and leakage from the design libraries. RTL estimates come early and are rough. Gate-level estimates come late, are closer, and are slow. Use the same workload window each time, or the numbers can't be compared.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A signal uses energy when it switches, so activity times capacitance gives switching power. A design library describes each gate's capacitance and leakage. Gate-level has real gates, so it is closer.

It is the heart of role #4, so be able to explain the steps.

**Step by step**

1. Run a program on the model.
2. Count how often each signal changes.
3. Multiply by the energy for each change.
4. Add leakage.
5. Early numbers are rough.

**Example in the lab *(made up for teaching)***

The early estimate says 280 W, the later one 305, and the chip 312. The team learns by how much to correct.

</details>

#### What are the parts of chip power?

**Answer.** Switching power (C × V² × f × activity), short-circuit power during transitions, and leakage, which flows even when nothing switches. Leakage rises steeply with temperature. That creates a loop: heat raises leakage, which raises heat.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

C is capacitance, V is voltage and f is frequency. Activity is the share of the circuit that switches each clock. Voltage counts twice, which makes it the strongest lever.

It is the base for all other power questions there.

**Step by step**

1. Changing bits: voltage² counts most.
2. A very short leak during each change.
3. A constant leak that grows with heat.
4. More heat, more leak, more heat.

**Example in the lab *(made up for teaching)***

At 60 °C it leaks 30 W, and at 95 °C 70. Better cooling therefore also saves power.

</details>

#### Average, peak and transient power: who cares about each?

**Answer.** Average sets heat and energy cost. Peak over milliseconds sets the regulator and power-limit design. Transients over nanoseconds to microseconds set voltage droop. A workload with a modest average can still fail on droop, so report the time window with every power number.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Heat changes slowly, so it follows the average. A regulator reacts in microseconds. Below that, only capacitors help. Each time scale has its own limit and its own owner.

One word, "power", means three things to three people.

**Step by step**

1. Average: heat and the bill.
2. Peak for milliseconds: the supply.
3. Jumps in nanoseconds: the voltage at the chip.

**Example in the lab *(made up for teaching)***

A program averages only 200 W and still crashes, because it jumps from 80 to 400 in 50 ns.

</details>

#### What is a good performance KPI?

**Answer.** One that a customer would recognise, can be measured the same way before and after silicon, and names its conditions. "Tokens per second per watt, for this model at this batch size and power limit" is good. "Utilization" is weak, because a stalled unit can look busy.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

KPI means key performance indicator. A number is comparable only if the model, batch size and power limit are the same. A batch is how many inputs are processed together.

A bad number leads the whole team the wrong way.

**Step by step**

1. Would a customer care?
2. Can you measure it before and after silicon?
3. Does it name its conditions?

**Example in the lab *(made up for teaching)***

"95% busy" says nothing. "1,200 words per second at 300 W for this model" can be checked by anyone.

</details>

#### Simulation, emulation, FPGA or virtual platform: when do you use each?

**Answer.** Simulation: full visibility, very slow, for small blocks. Emulation: a whole SoC running real firmware, with good visibility. FPGA: faster, less visibility, harder to build. Virtual platform: a software model, available earliest, for software work, but not accurate on timing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

These are four ways to run a design before the chip exists. The faster ones show less detail. You choose the slowest one that still finishes, because it shows the most.

Role #4 lives in these four places.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Platform</th><th>Speed</th><th>What you can see</th></tr><tr><td>Simulation</td><td>very slow</td><td>every signal</td></tr><tr><td>Emulation</td><td>about 1 MHz</td><td>nearly everything</td></tr><tr><td>FPGA</td><td>tens of MHz</td><td>a few chosen signals</td></tr><tr><td class="hot">Real chip</td><td>full speed</td><td>pins, registers, trace</td></tr></table></div><figcaption>Typical values. They differ from project to project.</figcaption></figure>

**Step by step**

1. Simulation: small and exact.
2. Emulation: the whole chip, slow, visible.
3. FPGA: faster, harder to look into.
4. Virtual platform: only for software, very early.

**Example in the lab *(made up for teaching)***

A driver team starts on the virtual platform a year before silicon. The emulator later finds the timing bugs that it couldn't show.

</details>

#### How does a power-management controller decide the frequency?

**Answer.** It takes requests from software and activity counters, then applies limits: temperature, total power, current and voltage. The lowest limit wins. So when frequency is lower than expected, ask first *which limit is active*. A register usually says.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Several limits work at the same time, and the strictest one sets the clock. The controller is a small processor inside the chip. Reading its status register saves hours of guessing.

"Why isn't it faster?" is asked every week.

**Step by step**

1. Software asks for a speed.
2. Then come the limits: heat, power, current, voltage.
3. The lowest one wins.
4. So ask which one it is.

**Example in the lab *(made up for teaching)***

It asks for 2.5 GHz and gets 2.1. The register says "current limit", so nobody needs to look at cooling.

</details>

#### Performance sags after ten minutes on a prototype system.

**Answer.** Plot frequency, temperature, power and active limit over time. If frequency falls as temperature reaches its limit, it is throttling. Check cooling contact, fan control and sensor offsets. If frequency stays constant, look at software: memory growth, logging or a background task.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Minutes are the time scale of heat, not of electronics. Throttling lowers the clock to protect the chip. One graph with all signals shows which changed first.

Ten minutes sounds like heat, and one plot shows it.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="When the temperature reaches the limit, the chip slows down to protect itself."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,135.2 27.0,127.4 31.6,120.2 36.6,113.3 41.6,107.0 46.2,101.3 51.2,96.0 56.2,90.9 60.8,86.4 65.8,82.1 70.8,78.1 75.4,74.4 80.4,71.0 85.4,67.8 90.0,65.0 95.0,62.2 100.0,59.7 104.6,57.3 109.6,55.2 114.6,53.1 119.2,51.4 124.2,49.6 129.2,48.0 133.8,46.6 138.8,45.1 143.8,43.8 148.4,42.7 153.4,41.6 158.4,40.6 163.0,39.7 168.0,39.2 173.0,39.2 177.6,39.2 182.6,39.2 187.6,39.2 192.2,39.2 197.2,39.2 202.2,39.2 206.8,39.2 211.8,39.2 216.8,39.2 221.4,39.2 226.4,39.2 231.4,39.2 236.0,39.2 241.0,39.2 246.0,39.2 250.6,39.2 255.6,39.2 260.6,39.2 265.2,39.2 270.2,39.2 275.2,39.2 279.8,39.2 284.8,39.2 289.8,39.2 294.4,39.2 299.4,39.2 304.4,39.2 309.0,39.2 314.0,39.2" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,74.4 165.1,74.4 173.8,100.0 314.0,100.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,36.0 314.0,36.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="30.759999999999998" y="26.400000000000006">limit</text><text x="97.92" y="61.599999999999994">temperature</text><text x="226.39999999999998" y="116">speed</text><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>When the temperature reaches the limit, the chip slows down to protect itself.</figcaption></figure>

**Step by step**

1. Speed, heat, power and limit on one plot.
2. Speed falls when heat hits its limit?
3. Check cooling.
4. Speed stays? Look at the software.

**Example in the lab *(made up for teaching)***

The speed stays the same, and the program still slows. Its memory is getting full, so heat isn't the cause.

</details>

#### Hardware wants a new power feature. Software says it slows their code.

**Answer.** Agree on the workloads and the measure first. Test with the feature on, off and tuned, and report both energy and latency, including the slowest cases. Often the answer is a different threshold or a software hint. Show the trade as a curve, so the decision is about a point on it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Entering and leaving a power state takes time, which adds latency. A threshold decides when to enter. A trade-off curve shows every option, so nobody argues about only two of them.

Both teams are right about their own side, so agree on the measure first.

**Step by step**

1. Which programs count?
2. With, without, and adjusted.
3. Show energy and the slowest cases.
4. Often the switching point is the answer.

**Example in the lab *(made up for teaching)***

With a wait of 50 µs before sleeping, and not 5, it saves 8% energy and nobody notices a delay.

</details>

#### The design changes late. How do you update the validation plan?

**Answer.** Ask which assumptions changed, then map them to tests: which are still valid, which must run again, and which are new. Include power and performance, since a functional fix can cost both. Give the project lead the added days and the risk of skipping each item.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A plan rests on assumptions about the design. When one changes, the tests built on it may prove nothing. Impact analysis means tracing the change to each affected test.

Late changes are normal, so show a method and not annoyance.

**Step by step**

1. What changed?
2. Which tests depended on it?
3. Still valid, again, or new?
4. Tell the lead what it costs.

**Example in the lab *(made up for teaching)***

A late fix touches 1 block. 40 tests run again, 6 are new and 300 stay valid. That costs four days.

</details>

### Advanced

#### The emulated design misses its performance-per-watt target by 12%.

**Answer.** Check the measurement first: right workload, clocks and power model. Then split the gap: is it slower, hungrier or both? Rank blocks by energy per unit of useful work. Look for blocks toggling while idle, since missing clock gating is a cheap fix before tape-out. Bring options with estimated savings.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Performance per watt is work divided by power, so either part can be wrong. Clock gating stops the clock to idle logic. After tape-out, the same fix would need a new chip.

It is the main task of role #4 as a question.

**Step by step**

1. Is the measurement right?
2. Too slow, too hungry, or both?
3. Which block costs most for each result?
4. Is something working while it should rest?

**Example in the lab *(made up for teaching)***

One block uses 9% of all power while it has nothing to do. Switching its clock off closes most of the gap.

</details>

#### A workload is too long to run on the emulator. What do you do?

**Answer.** Find its phases with a fast model or existing silicon, and pick short windows that represent each. Weight the results by how often each phase occurs. Check the method on a short workload that you can run in full, and state the error.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Programs repeat a few kinds of behaviour, called phases. Measuring one window of each and weighting them gives a good estimate of the whole. The short full run shows how large the error is.

An emulator is slow, so you must pick the right minutes.

**Step by step**

1. Which phases does the program have?
2. Take a short piece of each.
3. Weight them by how often they come.
4. Try the method on something short, to check it.

**Example in the lab *(made up for teaching)***

Five pieces of 2 ms stand for 40 seconds. For a short program, the result was within 3% of the full run.

</details>

#### A display glitch appears only when a compute job runs.

**Answer.** Display needs data on a strict schedule, so suspect memory bandwidth or latency. Watch the display buffer level while the job runs. If it empties, look at memory priority and power-state changes in the fabric. Reproduce with a synthetic traffic generator in place of the job, then tune its rate.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A screen needs new pixels at a fixed rate and can't wait. A buffer covers short delays. When it runs empty, you see a flicker. A compute job can take the memory time it needs.

It is a typical GPU bug and close to daily work.

**Step by step**

1. The screen can't wait.
2. The other job fills the memory queue.
3. Watch the screen's buffer.
4. Empty? Change who goes first.

**Example in the lab *(made up for teaching)***

The buffer runs empty exactly at each glitch. With higher priority for the screen, it never falls below 40%.

</details>

#### How would you check that a PLL is healthy on silicon?

**Answer.** Lock time, output frequency across its range, and jitter, over voltage and temperature. Then disturb it: add supply noise and step the temperature. Look for lock that is lost and quietly regained. A PLL that locks at room temperature with a clean supply has proved very little.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A PLL makes a fast clock by following a slow reference. Locked means it is following correctly. Jitter is small variation in its edges. Losing lock for a moment can upset everything it feeds.

Every clock in the chip comes from a PLL.

**Step by step**

1. How fast does it lock?
2. Does it reach every frequency?
3. How steady is it?
4. Disturb it. Does it lose its lock for a moment?

**Example in the lab *(made up for teaching)***

It locks in 20 µs at room temperature. A 10 °C jump makes it lose the lock for 2 µs, and nobody had looked for that.

</details>

#### A PHY passes compliance but has poor margin on one board design.

**Answer.** Compliance uses a defined channel, and the board may be worse. Compare margin per lane against routing length, layer and via count. Try the equalization settings by hand. If one setting recovers the margin, the adaptation isn't finding it. If none does, the board needs to change.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A PHY is the circuit that drives the pins. Compliance tests use a standard path, not yours. Adaptation is the receiver finding its own best settings, and it can stop at a poor one.

"It passed the standard" doesn't mean "it works on every board".

**Step by step**

1. The standard uses its own path.
2. This board may be worse.
3. Compare lanes by length and layer.
4. Try settings by hand.

**Example in the lab *(made up for teaching)***

With a value set by hand, the room doubles. The automatic choice had stopped too early.

</details>

## Behavioral questions

The ones Intel is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

### Tell me about working across teams.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They are checking if you share facts early and avoid blame. Name the teams, the disagreement and the one piece of evidence that everyone accepted.

**How to build your answer**

1. Name the teams and what each believed.
2. Say which fact you collected.
3. Say how you shared it.
4. Say what was decided.

**Example *(a made-up person, so don't use it as your own)***

"Firmware thought it was hardware, and hardware thought it was firmware. I put both logs on one time axis and showed it to both teams at once. Everyone could see a write that came 2 ms too early. Firmware changed it, and we kept that shared log for later bugs."

**How each company may ask it**

- **Astera Labs:** Working across teams
- **Meta:** Working across teams
- **Intel:** Working across groups

</details>

### Tell me about a performance bottleneck you found.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

A bottleneck is the slowest step, which limits everything. Say how you proved it, for example by changing one thing and seeing the result move.

**How to build your answer**

1. Say what was slow.
2. Say how you measured where the time went.
3. Say what you changed, one thing only.
4. Say how the result moved.

**Example *(a made-up person, so don't use it as your own)***

"Copying a file took 40 seconds. I measured each part, and 31 seconds were spent waiting for one confirmation after each small block. With larger blocks it took 9 seconds. I changed only that, so we knew that it was the reason."

</details>

### Tell me about making a team more efficient.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Give the measure, the starting point and what you changed. Without a starting point, a percentage means little.

**How to build your answer**

1. Say how it was at the start, with a number.
2. Say what you changed.
3. Give the number after.
4. Say what else may have helped.

**Example *(a made-up person, so don't use it as your own)***

"Setting up a test took each of us 40 minutes. I labelled the cables and wrote a checklist of one page. After that it was 12. We also got a second table at that time, so part of the gain came from that."

</details>

### Tell me about designing for the worst case.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Worst case isn't just heavy traffic. It is several slow events landing together. Explain how you made them meet.

**How to build your answer**

1. Say what "worst" means for this product.
2. List the slow or hard events.
3. Say how you made them happen together.
4. Say what you measured.

**Example *(a made-up person, so don't use it as your own)***

"For a door sensor the worst case was cold, an empty battery and a weak radio signal together. Each alone was fine. I put it in a freezer with a battery at 10% and a metal box around it. The answer took 4 seconds, and only 2 were allowed."

</details>

### How would you leave your current team well?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They will be colleagues either way. Show documents, training and clear dates.

**How to build your answer**

1. Say what only you know now.
2. Say how you would write it down.
3. Say whom you would train.
4. Give a time.

**Example *(a made-up person, so don't use it as your own)***

"I'd list everything that only I do. For each point I'd write one page and let someone else do it once while I watch. I'd finish open work or hand it over with a name. In my last job this took three weeks."

</details>

### Why do you want to move to this team?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Give a reason that looks forward. Don't complain about the current team, because they may talk to each other.

**How to build your answer**

1. Say what draws you there.
2. Say what you bring.
3. Speak well of your team now.

**Example *(a made-up person, so don't use it as your own)***

"I like my present team, and I've learned a lot there. The new role is about problems before the chip exists, and I've only seen them afterwards. I know what goes wrong later, and I'd like to use that earlier."

</details>

## Questions to ask them

- What happens at the end of the 18 months, and how often do people convert to permanent roles?
- Is the Santa Clara location a real option for this position?
- How closely did the last pre-silicon power estimates match silicon, and why?
- How much emulator time does this team get, compared with functional verification?
- Which decisions has this team changed before tape-out?
