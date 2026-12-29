---
title: "T04 \u2014 Post-silicon bring-up & debug methodology"
description: "First power-on, boot, triage, root-cause analysis, design of experiments (DOE), validation and test planning, test types, standards compliance and interoperability testing"
sidebar:
  label: "T04 Post-silicon bring-up & debug methodology"
  order: 4
---

:::note[What this guide covers]
First power-on, boot, triage, root-cause analysis, design of experiments (DOE), validation and test planning, test types, standards compliance and interoperability testing

Practice with the [T04 interview questions](../../questions/t04-bringup-and-debug/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 hours in all.** First sitting: sections 1 and 3. Second: sections 4, 5 and the scenario questions. Third: one exercise and the quiz.

1. **Order of first power-on:** rails, clocks, reset release, debug access (JTAG), boot ROM, memory, high-speed links, OS, workloads. Each step depends on the one before it.
2. **Before power, check for shorts.** Measure rail resistance to ground, set current limits, then power up in sequence.
3. **A failure goes through stages:** pre-sighting (seen once), sighting (repeatable), bug (confirmed, has an owner and plan), resolution ([UF survey](https://www.cise.ufl.edu/research/cad/Publications/dt17.pdf)).
4. **Reproduce first, then localize, then root-cause.** A fix without a reproducer can't be proven.
5. **Observability is the main limit.** Silicon shows about a hundred hardware signals per run, and trace buffers hold a few hundred signals for a few thousand cycles ([same survey](https://www.cise.ufl.edu/research/cad/Publications/dt17.pdf)).
6. **Ask what it follows:** the chip, the board, the slot, the firmware, the test or the lab station. Swap one at a time.
7. **Voltage, frequency and temperature are debug tools.** How a failure moves with each one points to a class of cause.
8. **Slow path:** worse at low voltage or high frequency. **Hold violation:** doesn't improve when you slow the clock.
9. **DOE changes several factors on purpose** so you can see interactions. A two-level full factorial needs 2^k runs ([NIST](https://itl.nist.gov/div898/handbook/pri/section3/pri3331.htm)).
10. **A workaround is not a root cause.** Close a bug with mechanism, proof, fix, and a test that would catch it next time.

## 2. Why it matters

Debug or root-cause work appears in **all 21 jobs**, and **15 of 21** name bring-up: #2, 5, 6, 7, 8, 9, 11, 12, 15, 16, 17, 18, 19, 20 and 21. (Counted from short job summaries, not the full postings.)

| What the posting asks | Jobs |
|---|---|
| Lead bring-up from first power-on to sign-off | NVIDIA #2, Google #5 and #9, Ayar Labs #17, TYLsemi #19 |
| Design of experiments | NVIDIA #1, Astera Labs #15 |
| Validation and test planning | 15 jobs, see [the 21 jobs](../../jobs/) |
| Reproduce silicon failures on emulation or FPGA | Qualcomm #20 |
| Boot and initialization firmware on first silicon | Etched #16 |

## 3. Core concepts

### 3.0 The basics in plain words

- **Validation** asks whether the real chip does its job in real conditions. **Verification** asks the same of the design before it is built. **Production test** checks each manufactured part for defects.
- **Bring-up** is the first stretch of validation: from a chip that has never had power to one that runs software.
- **A chip needs four things before it can do anything:** power at the right voltage, a clock to step it, a reset to put it in a known state, and code or a debugger to tell it what to do.
- **Debug** is a search. Each measurement should cut the list of possible causes, ideally in half. If a measurement can't change your mind, skip it.
- **Margin** is how far you are from failing. A chip that passes with no margin will fail on another board, on a hotter day or two years later.

### 3.1 The dependency chain

```
 Rails ──> Clocks ──> Reset ──> JTAG/ID ──> Boot ROM ──> Memory ──> PCIe/IO ──> OS ──> Workload
  PMIC      ref, PLL   released   IDCODE      UART text    training    link up     driver   stress
```

If a stage fails, don't debug anything to its right. If the PLL hasn't locked, a missing boot message tells you nothing new.

:::tip[Example: No boot message? Check the rails first]
A new board prints nothing on the UART. Instead of changing firmware, the engineer follows the chain from the left. The core rail measures 0.62 V instead of 0.75 V because the PMIC was set up with the wrong voltage code. After the PMIC is fixed, the clock and reset look right and the boot ROM prints its first message. Debugging firmware first would have wasted a day.

```mermaid
flowchart LR
  P["Power rails"] --> C["Clocks / PLL lock"] --> R["Reset release"] --> J["Debug port<br/>reads chip ID"] --> ROM["Boot ROM"] --> FW["Firmware"] --> OS["OS and drivers"]
  P -. "0.62 V instead of 0.75 V:<br/>stop here" .-> X["Fix before moving right"]
```
:::

### 3.2 Why reset is the classic first-silicon problem

Reset must stay asserted until the rails are in range and the clock is stable. Three ideas cover most questions:

- **Power-on reset (POR):** a circuit holds the chip in reset until the supply crosses a threshold. A slow or non-monotonic ramp can release it early or twice.
- **Assert asynchronously, release synchronously.** Asserting needs no clock. Releasing near a clock edge can make flops metastable, so the release goes through a synchronizer in each clock domain.
- **Reset domains have an order.** If block A leaves reset while block B is still held, A can wait forever for a reply, or can sample an unknown value.

Why simulation misses it: RTL simulation often has ideal supplies and optimistic handling of X (unknown) values. Real ramps, analog lock times and random power-up flop states only appear in silicon.

:::tip[Example: A reset that releases twice]
Some boards boot and some hang, at random. A scope triggered on the reset pin shows it going high, low and high again within a few milliseconds. The core rail dips during its ramp when a second rail turns on, so the power-on reset circuit releases, re-asserts and releases again. The chip starts booting on the first release and is cut off halfway. Delaying the second rail fixes it.

```mermaid
sequenceDiagram
  participant Rail as Core rail
  participant POR as Power-on reset
  participant Chip as Chip
  Rail->>POR: crosses threshold
  POR->>Chip: release reset (boot starts)
  Rail->>POR: dips when a second rail turns on
  POR->>Chip: assert reset again
  Rail->>POR: back above threshold
  POR->>Chip: release again (half-finished boot = hang)
```
:::

### 3.3 Kinds of post-silicon work

The [UF survey](https://www.cise.ufl.edu/research/cad/Publications/dt17.pdf) separates five activities:

| Activity | Question it answers |
|---|---|
| Power-on debug | Does it power up reliably? A stable recipe can take days to weeks |
| Basic logic validation | Do the blocks work together under directed and random tests? |
| HW/SW compatibility | Does it work across operating systems, applications and peripherals? |
| Electrical validation | Is there margin across process, voltage and temperature? |
| Speed-path validation | Which paths limit frequency? |

:::tip[Example: Placing a bug in the right activity]
A graphics driver works on Linux but hangs on Windows. Power-on debug and basic logic validation are long finished, so this is HW/SW compatibility work. Windows uses a low-power state between frames that the Linux driver never entered. The team adds that state to the stress suite, and it finds a wake-up bug in the hardware.

```mermaid
flowchart LR
  A["Power-on debug"] --> B["Basic logic validation"] --> C["HW/SW compatibility"] --> D["Electrical validation"] --> E["Speed and performance"]
  C -. "Windows hang: uses a power state Linux never entered" .-> BUG["New stress test finds a wake-up bug"]
```
:::

### 3.4 Reading a failure from its V/F/T behaviour

| Failure gets worse when... | Suspect first |
|---|---|
| Voltage drops or frequency rises | Setup-time (slow) path, or supply droop |
| Voltage rises | Hold violation, noise coupling, over-stress |
| Frequency has no effect | Hold violation, logic bug, clock-domain crossing |
| Hot | Slow paths, leakage, DRAM retention |
| Cold | Hold paths, analog start-up, and slow paths at very low voltage |
| Activity changes suddenly | Power delivery: di/dt droop |

*Simplification: these are starting points, not proof. At low voltage, cold can be slower than hot (temperature inversion).*

:::tip[Example: Reading a failure's fingerprint]
A memory test fails on a few parts. The engineer sweeps conditions: failures rise as voltage drops, rise as frequency goes up, and are worst when hot. That pattern points to a setup-time path or supply droop, not a logic bug. A second failure on another block does not change with frequency at all, which points to a hold or clock-crossing problem instead.

```mermaid
flowchart TD
  F["Failure"] --> Q1{"Worse at low voltage<br/>or high frequency?"}
  Q1 -- yes --> S["Suspect a setup path<br/>or supply droop"]
  Q1 -- no --> Q2{"Changes with frequency at all?"}
  Q2 -- no --> H["Suspect hold, a logic bug<br/>or a clock crossing"]
  Q2 -- yes --> T["Check temperature and<br/>other conditions"]
```
:::

### 3.5 Design of experiments

Changing one factor at a time misses **interactions**, where a factor only matters when another is at a certain level. A two-level full factorial runs every combination of low (−1) and high (+1).

```
 Run  Volt  Temp  Preset        Effect of Temp = mean(all Temp = +1) − mean(all Temp = −1)
  1    −     −      −           Interaction    = same sum, using the sign of Temp × Preset
  2    +     −      −
  3    −     +      −           3 factors -> 2^3 = 8 runs
  ...                           2 replicates -> 16 runs
```

- **Randomize** the order, so drift (such as the lab warming up) doesn't look like a factor.
- **Replicate**, so you can tell an effect from noise.
- **Block** by things you can't randomize, such as board or station.
- **Fractional factorial:** fewer runs, but some effects can't be told apart (aliasing). Good for screening many factors.

:::tip[Example: Finding an interaction with 8 runs]
Link errors seem random. The engineer picks three factors at two levels each: voltage (low, high), temperature (cold, hot) and board (A, B). That gives 2 × 2 × 2 = 8 runs, done in random order, each repeated three times. Errors appear only when voltage is low **and** temperature is hot. Changing one factor at a time from a "normal" setting would never have tested that combination.

```mermaid
flowchart LR
  V["Voltage: low or high"] --> RUN["8 runs<br/>random order<br/>3 repeats each"]
  T["Temperature: cold or hot"] --> RUN
  B["Board: A or B"] --> RUN
  RUN --> AN["Effects and interactions"]
  AN --> R["Result: fails only at<br/>low voltage AND hot"]
```
:::

### 3.6 Validation planning

A plan is an argument for why the chip is ready. Build it in this order:

1. **Scope:** features, modes, and what is left out, with the reason.
2. **Risk ranking:** score each feature by chance of a bug × damage if it escapes. New blocks, new process, clock and power crossings, and past escapes score high.
3. **Test type** for each risk (table below).
4. **Conditions:** voltage, temperature, speed, number of parts, firmware version.
5. **Pass criteria,** written before running. "Works" is not a criterion. "Zero uncorrectable errors in 24 h at 3 corners on 10 parts" is.
6. **Coverage:** requirement → test → result, so any gap is visible.
7. **Sign-off:** all planned tests run, open bugs reviewed, waivers signed by a named owner.

| Test type | Finds |
|---|---|
| Functional | Features that don't meet the specification |
| Stress | Races, droop, thermal and queue-full problems |
| Performance | Results below target |
| Characterization | Where the limits are, and the spread between parts |
| Compliance | Breaks with a published standard |
| Interoperability | Failures with other vendors' products, even when both comply |

**Escape rate** is usually bugs found after a stage ÷ all bugs found. Always state the stage, the time window and the baseline, because the number depends on all three.

**Compliance example, PCIe:** the test groups are transmitter, receiver with equalization, link layer, transaction layer, and lane margining. The receiver test targets a bit error rate of 1E-12 at 95% confidence, and lane margining is mandatory from 5.0 ([GRL](https://graniteriverlabs.com/en-us/technical-blog/pcie-electrical-link-protocol-design-test)). Passing compliance doesn't replace interoperability tests against real partners.

For boards, schematics and bench instruments see [T18](../../topics/t18-boards-and-bench-measurement/); for measurements see [T12](../../topics/t12-lab-equipment/).

:::tip[Example: Spending effort where the risk is]
The team scores each feature by chance of a bug × damage if it escapes. The new HBM memory PHY scores high: new IP, new process node, and a failure would stop the product. It gets margining at every corner and long stress runs. The UART is reused from three earlier chips and scores low, so it gets a smoke test. Exit criteria for each feature are written down before testing starts.

```mermaid
flowchart LR
  SC["Scope"] --> RK["Risk ranking<br/>chance × damage"] --> TT["Test type per feature"] --> CV["Coverage target"] --> EX["Exit criteria"]
  RK --> HI["HBM PHY: high<br/>full margining"]
  RK --> LO["UART: low<br/>smoke test"]
```
:::

## 4. How a validation engineer uses it

**Before silicon arrives:** write the power-on plan with pass criteria per step, test the scripts on emulation or an older chip, prepare known-good boards, and agree who is on call from each team.

**Scenario: first-silicon board won't boot (illustrative)**

| Step | Do | Finding |
|---|---|---|
| 1 | Check rails on a scope, not a multimeter | All rails reach their targets |
| 2 | Check reference clock and PLL lock | Clock clean, lock bit set |
| 3 | Read JTAG IDCODE | Correct, so the debug path and basic power are alive |
| 4 | Watch UART | Silent on 3 boots of 10 |
| 5 | Halt over JTAG, read the program counter | Stuck polling a "fabric ready" bit |
| 6 | Trigger the scope on reset, view with the I/O rail | On failing boots, reset releases while the I/O rail is still ramping |
| 7 | Delay reset by 5 ms in the board controller | 0 failures in 200 boots |
| 8 | Prove it: put the delay back and sweep it | Failure rate follows the delay |

Workaround: a longer reset delay. Root cause: reset release wasn't gated by that rail's power-good signal. Permanent fix: change the gating, and add a pre-silicon test with varied ramp times.

**How many boots prove the fix?** If the old rate was 30%, 200 clean boots is overwhelming. For a rare failure use the rule of three: zero failures in N runs means the rate is below about 3/N with 95% confidence ([UNH-IOL uses the same rule for bit errors](https://www.iol.unh.edu/sites/default/files/knowledgebase/ethernet/BER-How_Many_Bits_18Mar2003.pdf)). To claim under 0.1%, you need about 3,000 clean boots.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| Rail hits its current limit at power-on | Short, wrong part, latch-up | Resistance to ground, thermal camera, another board |
| No JTAG IDCODE | Test reset held, wrong voltage level, broken chain | Probe TCK/TMS/TDO, try 1 MHz, check chain order |
| JTAG works, UART silent | Boot ROM stuck, wrong straps, no clock, wrong baud rate | Program counter, strap register, clock output pin |
| Boots sometimes | Reset or power race, metastability, marginal PLL lock | Many-boot loop, trigger on reset, sweep ramp and delay |
| Memory training fails | Board routing, reference voltage, timing settings | Per-lane margins, lower speed, swap board |
| Hangs only under load | Droop, thermal limit, deadlock | Rail at the die sense point, raise voltage slightly, dump queue state |
| Wrong result, no error flagged | Silent data corruption from a marginal core | Compare against a reference result, repeat per core, sweep V/F |
| Fails on one station only | Cable, probe, supply, software version | Swap stations before blaming silicon |

**Silent corruption is a real fleet problem.** Google's "Cores that don't count" reports rare "mercurial" cores that compute wrong answers with no error signal ([summary](https://alastairreid.github.io/RelatedWork/papers/hochschild:hotos:2021)).

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Bring-up | Getting new silicon from first power to running software |
| A0, B0 | Silicon revisions; a letter change usually means a full-layer change |
| Respin | Manufacturing the chip again with fixes |
| Sighting | A repeatable failure not yet confirmed as a bug |
| Triage | Sorting failures by severity, owner and likely cause |
| Root cause | The mechanism that explains every observation |
| Errata | Published list of known chip bugs and workarounds |
| POR | Power-on reset |
| PLL lock | The clock generator has settled on its target frequency |
| Metastability | A flop output stuck between 0 and 1 for a short, random time |
| CDC | Clock-domain crossing |
| X-propagation | How unknown values spread in simulation |
| Strap | Pin level sampled at reset to choose a mode |
| IDCODE | JTAG register that identifies the chip |
| Trace buffer | On-chip memory that records selected signals |
| Scan dump | Reading flop states out through the scan chains |
| Setup time | How long data must be stable before the clock edge |
| Hold time | How long data must be stable after the clock edge |
| Droop | A brief dip in supply when current jumps |
| Shmoo | Pass/fail map across two conditions, usually voltage and frequency |
| PVT | Process, voltage, temperature |
| DOE | Design of experiments |
| Interaction | One factor's effect depends on another's level |
| Escape | A bug that a test stage should have caught and didn't |

## 7. Hands-on practice

- [ ] **Exercise 1: find an interaction with a 2³ design** (Python only, 20 minutes)
  1. Save the code below as `doe.py` and run `python3 doe.py`.
  2. Rank the effects. The preset matters, but mostly when hot. That is the interaction.
  3. Remove the `random.shuffle` line and add a drift term that grows with each run. See which effect becomes wrong.
  4. Say the result aloud in one sentence, as you would in a debug meeting.

```python
import itertools
import random
import statistics as st

random.seed(3)


def run_link_test(volts, temp, preset):
    """Fake DUT: returns errors per run. The preset only hurts when hot."""
    errors = 5 + 2 * volts + 6 * temp + 5 * preset + 5 * temp * preset
    return max(0, errors + random.gauss(0, 1))


runs = list(itertools.product([-1, 1], repeat=3)) * 2   # 2^3 design, 2 replicates
random.shuffle(runs)                                    # random order beats drift
data = [(v, t, p, run_link_test(v, t, p)) for v, t, p in runs]


def effect(sign):
    hi = [r[3] for r in data if sign(r) > 0]
    lo = [r[3] for r in data if sign(r) < 0]
    return st.mean(hi) - st.mean(lo)


print(f"voltage        {effect(lambda r: r[0]):6.1f}")
print(f"temperature    {effect(lambda r: r[1]):6.1f}")
print(f"preset         {effect(lambda r: r[2]):6.1f}")
print(f"temp x preset  {effect(lambda r: r[1] * r[2]):6.1f}")
```

  Output when I ran it: voltage 2.6, temperature 10.8, preset 9.9, temp × preset 8.8. Error counts stop at zero, which makes the effects smaller than the model's coefficients suggest.

- [ ] **Exercise 2: write a bring-up plan** (1 hour)
  1. Take the block diagram from any public development-board manual.
  2. List every rail, clock and reset, in order.
  3. For each step write: measurement, pass range, next action if it fails.
  4. Mark the point where software can first help you.

- [ ] **Exercise 3: rebuild a real debug story** (30 minutes)
  1. Pick a real failure you worked on, or one from a public write-up.
  2. Write the symptom, three hypotheses, and the measurement that killed each wrong one.
  3. Leave out anything confidential to the employer. Generic block names are enough.

## 8. Interview questions

### Theory

**1. What do you check before applying power for the first time?**
Rail-to-ground resistance, part placement, supply limits and sequence, and strap settings. Then power up with low current limits and compare current with the expected idle value.

**2. Why assert reset asynchronously and release it synchronously?**
Assertion must work with no clock. Release near a clock edge can break recovery or removal timing and cause metastability, so it passes through a synchronizer in each clock domain.

**3. Setup versus hold: how do you tell them apart on silicon?**
Slow the clock. A setup failure goes away because the data has more time. A hold failure stays, because it is a race on the same edge. Voltage and temperature sweeps add evidence.

**4. Why can't you debug silicon like simulation?**
You see few internal signals, they were chosen before tape-out, and a failure may take hours to appear. So you add checkers, use trace and scan dumps, and try to move the failure to emulation, where everything is visible.

**5. What is the difference between a sighting and a bug?**
A sighting is a repeatable failure. It becomes a bug once it is confirmed, with a team and a debug plan. Test errors and setup problems are filtered out on the way.

**6. When do you use DOE instead of one factor at a time?**
When factors may interact, or when runs are expensive and must answer several questions. For one obvious suspect, a simple sweep is quicker.

**7. What does an unusual shmoo shape tell you?**
A normal one passes at high voltage and low frequency. A vertical wall means a voltage-only limit. A hole inside the passing area suggests a resonance, a race or a test problem. A ceiling that voltage doesn't move suggests an interface or clock limit.

**8. How do you write a validation plan for a new block?**
Start from requirements and changes since the last chip. Rank by risk, choose a test type for each risk, set conditions and pass criteria before running, and map every requirement to a test. Finish with sign-off rules, including who can waive a failure.

### Scenario

**9. The chip boots 97 times out of 100. What do you do?**
Automate the boot loop and log rails, reset, temperature and the last boot stage. Check that all failures stop at the same place. Compare good and bad captures, then sweep the likeliest factor to raise the failure rate. A higher rate makes each later experiment faster.

**10. A test fails on silicon but passes in emulation. Why?**
Emulation has no analog behaviour, runs slower, and uses models for PHYs and memory. Suspects are timing, power, clock crossings, uninitialized state, and model differences. Capture the silicon conditions, replay the same stimulus, and then vary relative clock timing on the emulator.

**11. Ten parts, one fails. Is it the part or the design?**
Swap the part to a known-good board and a good part to the suspect board. If it follows the part, sweep V/F/T on it. If it passes with small extra voltage, the design may be marginal and more parts will fail at corners, so test more units before calling it a defect.

**12. Firmware says hardware, hardware says firmware. How do you settle it?**
Find one observation that both sides accept, such as the register write on a trace next to the block's response. Reduce the case to a minimal register sequence. If that fails without the firmware stack, it is hardware or its specification.

**13. The system hangs only during heavy matrix workloads.**
Separate power from logic. Hold activity constant and raise voltage: if it improves, look at droop. Lower the frequency too. If neither changes it, suspect deadlock, and dump the queue and credit state through JTAG.

**14. Release is in two days and you have a workaround but no root cause.**
State what is known, how much testing supports the workaround, its performance cost, and what could still go wrong. Recommend a choice with conditions, such as shipping with the workaround while the root-cause work keeps an owner and a date.

**15. Your fix passed 100 runs. Is the bug gone?**
It depends on the original rate. At 10%, 100 clean runs is strong evidence. At 0.5%, you would see 100 clean runs about 61% of the time even without a fix, so run about 600 or raise the failure rate first.

**16. A failure happens once in 200 boots. How do you make it reproducible, and when do you call design?**
Automate the loop on several boards at once, and sweep ramp rate, reset delay, voltage and temperature to find what raises the rate. Call design once you have a stage where it stops and one condition that changes the rate. Tell them earlier if it blocks other teams.

**17. You have half the time the plan needs. What do you cut?**
Cut by risk, not evenly. Keep new and changed features and anything that software can't work around. Drop repeated conditions on unchanged blocks. List what was cut and the risk, and have the owner accept it in writing.

**18. The chip draws current but shows no sign of life. Walk through your first hour.**
1. **Is it safe?** Compare the current with the expected value and check for hot spots. Power off if it's far too high.
2. **Rails:** measure each one at the chip, plus the order in which they came up.
3. **Clock:** right frequency and level at the input pin.
4. **Reset and straps:** is reset really released, and are the boot-mode pins correct?
5. **JTAG:** read the ID code. If it answers, the pins, power and test logic work, so read the PLL lock and boot status next. If it doesn't, check the adapter and cable on a known-good board.
6. **Compare:** try a second chip and a second board. That tells you whether to suspect the part, the board or the design.

The current itself is a clue. Steady low current suggests that clocks aren't running. Current that rises and then stops suggests that boot started and got stuck. Say what you'd send the team at the end of the hour: what works, the last good step and the next test.

**19. A resume line claims 20% fewer escapes. How would you show how that was measured, and against what baseline?**
Answer in this order: **definition, baseline, change, what else moved, your part.** Say what counted as an escape and which later stage found it, the period and count before, and the same after. Then name the coverage you added and anything else that changed, such as a more mature stepping.

Expect the follow-up "how many bugs is that?" Small counts make percentages jumpy: going from 5 to 4 is already 20%. If you don't have the exact count, say where the figure came from and don't guess.

## 9. Self-check quiz

1. What must be stable before reset is released?
2. JTAG IDCODE reads correctly. Name two things that proves.
3. A failure doesn't change with frequency. Which timing problem fits?
4. How many runs are in a 2⁴ design with two replicates?
5. Why randomize run order?
6. What is a pre-sighting?
7. Zero failures in 300 runs: what failure rate can you claim at 95%?
8. Why does droop appear when a workload starts?
9. What should you swap first when only one station fails?
10. What four things close a bug properly?

<details>
<summary>Answers</summary>

1. The power rails and the clock.
2. The debug path works, and the chip has at least basic power on that logic.
3. A hold violation. A logic bug also fits.
4. 32.
5. So slow drift isn't mistaken for a factor's effect.
6. A failure seen once and not yet repeatable.
7. Below about 1% (3/300).
8. Current jumps faster than the regulator and capacitors can respond.
9. Station parts: cable, probe, supply, software version.
10. Mechanism, proof, fix, and a test that would have caught it.

</details>

## 10. Resources

- [Post-silicon validation in the SoC era: a tutorial survey](https://www.cise.ufl.edu/research/cad/Publications/dt17.pdf) (free PDF, University of Florida). Best single read for this topic. The title is from memory; the content was checked.
- [Post-Silicon Validation and Debug](https://link.springer.com/978-3-319-98115-4), Mishra and Farahmandi, Springer. Paid book.
- [NIST Engineering Statistics Handbook, chapter 5](https://itl.nist.gov/div898/handbook/pri/pri.htm). Free, covers DOE.
- [IBM POWER8 bring-up lab paper](https://research.ibm.com/publications/debugging-post-silicon-fails-in-the-ibm-power8-bring-up-lab). Real debug from a CPU lab. Found by search, not read in full.
- [Cores that don't count](https://research.google/pubs/pub50337/), Google, 2021. Useful before a Google interview.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
