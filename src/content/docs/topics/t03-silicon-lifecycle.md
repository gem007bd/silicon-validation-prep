---
title: "T03 \u2014 Silicon lifecycle"
description: "Architecture \u2192 RTL \u2192 DV \u2192 emulation \u2192 tape-out \u2192 bring-up \u2192 characterization \u2192 qualification \u2192 production; NPI"
sidebar:
  label: "T03 Silicon lifecycle"
  order: 3
---

:::note[What this guide covers]
Architecture → RTL → DV → emulation → tape-out → bring-up → characterization → qualification → production; NPI

Practice with the [T03 interview questions](../../questions/t03-silicon-lifecycle/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 3 hours in all.** First sitting: sections 1 and 3. Second: section 4 and the questions. Validation engineers live in the middle of this story, so the ends, architecture and production, are where questions may surprise.

1. **The order:** specification, architecture, RTL, verification, synthesis, place and route, sign-off, tape-out, fabrication, bring-up, validation, characterization, qualification, ramp, production.
2. **Tape-out** sends the finished layout to the foundry. After it, a change costs masks and months.
3. **Verification runs before tape-out and validation after it.** The first asks "does it match the specification?", and the second asks "does it work in the real world?"
4. **First-silicon success is rare.** In the 2026 Siemens/Wilson survey, 5% of chip projects reported it, down from 14.4% in 2024 ([Siemens](https://blogs.sw.siemens.com/verificationhorizons/2026/09/08/the-2026-functional-verification-study/)).
5. **Four ways to fix a silicon bug,** cheapest first: software workaround, fuse or configuration change, metal-only respin, full respin.
6. **Metal-only** changes wiring and uses spare cells. **Full** can change anything, but repeats the whole fabrication cycle.
7. **Stepping names** often show which one it was: A0 to A1 is metal, A1 to B0 is full ([one common convention](https://chipverify.com/physical-design/first-silicon-and-respins)).
8. **Shift-left** means finding problems earlier: boot firmware on emulation, reuse tests, write bring-up scripts before silicon.
9. **NPI** takes a working chip to volume. It adds yield, test time, supply and quality to the question "does it work?"
10. **"PVT" has two meanings:** process/voltage/temperature, and production validation test. Ask which one is meant.

## 2. Why it matters

Validation is the subject of **all 21 jobs**. These parts of the lifecycle are named separately:

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| NPI, productization, production ramp | 6 jobs: NVIDIA #2, Google #5, #9 and #11, Astera Labs #15, TYLsemi #19 |
| Shift-left | NVIDIA #2, and probably Google #9 |
| ASIC design flow | Google #11 (required) |
| Pre-silicon validation in general | 12 jobs, covered in [T14](../../topics/t14-pre-silicon/) |

NVIDIA #2 owns new silicon "from first power-on through PVT sign-off", and Google #11 follows a chip from emulation to field returns. Both need someone who can describe the whole path.

## 3. Core concepts

### 3.0 The basics in plain words

- **A chip starts as code.** RTL, written in SystemVerilog, describes what happens on each clock.
- **Synthesis** turns that code into logic gates. **Place and route** decides where each gate sits and how the wires run.
- **Masks** are the stencils used to print each layer. A modern chip needs dozens.
- **Tape-out** is the moment the design is final. The name comes from the magnetic tapes once used to deliver it.
- **First silicon** is the first batch back from the factory. **A respin** is another try with a fix.
- **NPI (new product introduction)** is the planned path from first working units to mass production.

*Software analogy: tape-out is a release that you can't hotfix, on hardware you must buy again to change. That is why so much effort goes in before it.*

### 3.1 The whole path

```
 PRE-SILICON                                    │ POST-SILICON
                                                │
 Spec ─> Architecture ─> RTL ─> Synthesis ─>    │   Bring-up ─> Validation ─> Characterization
                          │     place & route ─> TAPE-OUT ─> fab ─>   │              │
                          v     sign-off        │             └── bugs: workaround or respin
                 Verification                   │                                    v
                 Emulation, FPGA                │              Qualification ─> Ramp ─> Production ─> Field
```

*Simplification: the stages overlap heavily. Verification continues after tape-out, and validation planning starts before RTL is finished.*

| Stage | Question it answers | Main output | Validation's part |
|---|---|---|---|
| Architecture | What should we build? | Specification, performance targets | Ask how each feature will be tested and seen |
| RTL design | How does it work each cycle? | Code | Review debug hooks and registers |
| Verification | Does the code match the specification? | Coverage, bug list | Share tests; learn the weak areas |
| Emulation, FPGA | Does real software run on it? | Booted firmware, early performance | Write and test bring-up scripts |
| Physical design | Can it be built at speed? | Layout | Learn the critical paths to test later |
| Fabrication | | Wafers | Finish boards, plan and lab |
| Bring-up | Is it alive? | A booting system | Lead |
| Validation | Does it work in real use? | Bug reports, sign-off | Lead |
| Characterization | Where are its limits? | V/F/T data, proposed limits | Lead or share |
| Qualification | Will it last? | Stress results | Support with failure debug |
| Ramp and production | Can we build many good ones? | Yield, test program, quality data | Turn failures into screens |

:::tip[Example: Asking for visibility at the start]
At the architecture review for a new low-power state, the validation lead asks: "How will we know the chip really entered it?" The designers add a small counter that increments on each entry and exit. In bring-up, the counter shows the chip never entered the state because firmware set one bit wrong. Without it, the team would only have seen higher power, with no clue why.

```mermaid
flowchart LR
  AR["Architecture"] --> RTL["RTL"] --> DV["Verification"] --> TO["Tape-out"] --> BU["Bring-up"] --> CH["Characterization"] --> QU["Qualification"] --> PR["Production"]
  AR -. "validation asks: how will we observe it?" .-> BU
```
:::

### 3.2 From RTL to tape-out

1. **Synthesis:** RTL plus timing constraints becomes a netlist of library gates.
2. **DFT insertion:** scan chains and built-in tests are added ([T15](../../topics/t15-production-test-reliability/)).
3. **Floorplan, placement, clock tree, routing:** gates get positions, the clock gets a balanced network, and wires get metal layers.
4. **Timing closure:** repeat until every path meets setup and hold at every corner.
5. **Sign-off:** the last checks before release.

| Sign-off check | Confirms |
|---|---|
| Static timing analysis | Every path meets setup and hold at each corner |
| Formal equivalence | The netlist does the same as the RTL |
| DRC | The layout follows the foundry's manufacturing rules |
| LVS | The layout matches the schematic or netlist |
| IR drop, electromigration | Power reaches every cell, and wires survive the current |
| Gate-level simulation | Reset and timing behave with real delays |

**Why silicon still surprises you after a clean sign-off:** the checks are only as good as their inputs. A wrong constraint, a missing corner, a poor package model or an untested use case passes every tool.

:::tip[Example: A false path that wasn't false]
A path between two blocks was marked as a false path in the timing constraints, so timing tools ignored it. On silicon, one mode really does use that path in a single cycle, and it fails at full speed. The netlist and layout were correct. The constraint was wrong. Teams now review false-path and multicycle constraints with the designers of both blocks before sign-off.

```mermaid
flowchart LR
  RTL["RTL + timing constraints"] --> SY["Synthesis"] --> DFT["DFT insertion"] --> PR["Place, clock tree, route"] --> STA["Timing sign-off"] --> GDS["Tape-out"]
  STA -. "a wrong false-path constraint hides a real path" .-> BUG["Fails on silicon at speed"]
```
:::

### 3.3 Where bugs can be found, and what each place is good at

| Platform | Rough speed | Sees inside | Misses |
|---|---|---|---|
| RTL simulation | Hz to kHz for a full chip | Everything | Long software runs |
| Emulation | Around 1 MHz | Almost everything | Analog behaviour, real timing |
| FPGA prototype | Tens of MHz | Little | Exact design (it is partitioned and changed) |
| Silicon | GHz | Very little | Nothing real, but it's hard to see why |

*Speeds are commonly quoted orders of magnitude, not measurements.* One second of a 1 GHz chip takes about 17 minutes at 1 MHz and about 12 days at 1 kHz. That is why some bugs can only be found on silicon.

**Shift-left** uses this table. Move each check to the earliest platform that can do it: firmware and driver work to emulation, bring-up scripts to a virtual or emulated chip, and test-content reuse from simulation to silicon.

:::tip[Example: From silicon back to the emulator]
A hang appears on silicon after about 2 billion cycles of a Linux workload, which simulation could never reach. On silicon it reproduces in minutes, but there is no way to see inside. The team captures the state just before the hang with the chip's trace buffer, replays a short test from that point on the emulator, and gets a full waveform. The waveform shows a missing acknowledgement in the cache controller.

```mermaid
flowchart LR
  S["Silicon:<br/>fails in minutes, little visibility"] --> T["Trace buffer:<br/>last events before the hang"]
  T --> E["Emulator:<br/>replay a short test with full waveforms"]
  E --> R["Root cause"]
  R --> SIM["Simulation:<br/>unit test of the fix"]
```
:::

### 3.4 Steppings and respins

```
 Masks:  [ base layers: transistors ] [ metal layers: wiring ]
           full respin changes these    metal-only changes just these
```

- **Spare cells** are unconnected gates and flops spread across the chip. A metal fix wires them in ([ChipVerify](https://chipverify.com/physical-design/first-silicon-and-respins)).
- **Held wafers** are stopped before the metal layers. If a metal fix works, they finish in a fraction of the full cycle ([same source](https://chipverify.com/physical-design/first-silicon-and-respins)).
- **FIB edit:** an ion beam cuts or adds a wire on a few dies, to prove a fix before buying masks.
- **Cost and time:** one industry site estimates $5M to $8M for a 5 nm mask set and $10M to $20M at 3 nm, with 14 to 16 weeks in the fab at 3 nm ([Silicon Analysts](https://siliconanalysts.com/guide/foundry-engagement)). They label these as estimates, so use them for scale only.

**Choosing a fix**

| Question | Pushes towards |
|---|---|
| Is there data corruption, a security hole or a safety risk? | A silicon fix |
| Can firmware avoid it with a small performance loss? | Workaround |
| Is the root cause proven? | Without it, don't buy masks |
| Can spare cells and wiring fix it? | Metal-only |
| Does it need new logic, larger cells or a memory change? | Full respin |
| Are other fixes waiting? | Combine them into one stepping |
| How much stock and schedule is at risk? | Workaround now, fix in the next stepping |

:::tip[Example: Metal fix or full respin?]
On A0 silicon, PCIe Gen5 sometimes drops to Gen4. Firmware can work around it, but it costs bandwidth. The fix needs only a few gates, so designers use spare cells and change only metal layers. Wafers held before metal finish in weeks, and the result is called A1. A larger bug in the memory controller needs new transistors, so it waits for a full respin, B0, months later.

```mermaid
flowchart LR
  A0["A0 silicon"] --> BUG{"Fix needs new transistors?"}
  BUG -- "no, spare cells are enough" --> A1["A1: metal-only fix<br/>held wafers, weeks"]
  BUG -- yes --> B0["B0: full respin<br/>months"]
```
:::

### 3.5 From working chip to product

| Stage | Typical build | Purpose |
|---|---|---|
| EVT, engineering validation | About 20 to 50 units | Does the design work? |
| DVT, design validation | About 50 to 200 units | Does it meet every requirement? |
| PVT, production validation | 500 or more | Can the real production line build it? |
| MP, mass production | 5,000 or more | Ship |

Those numbers come from a [general hardware guide](https://formlabs.com/blog/validation-testing-product-development-poc-evt-dvt-pvt-mp/). Large server boards are built in smaller quantities. These stage names describe boards and systems, while steppings (A0, B0) describe the chip. A project tracks both.

**Ramp adds new questions:** is yield stable, does the test program catch bad parts without rejecting good ones, is test time affordable, do bench and factory results agree, and are the errata written down?

**Exit criteria** keep the stages honest. "Validation done" should mean planned tests run at agreed conditions, no open critical bugs, and every waiver signed by a named owner.

:::tip[Example: A board problem found in DVT]
In EVT, with 30 boards, everything works. In DVT, with 200 boards, 2 boards fail memory training at −5 °C. Both come from the same PCB panel, and a cross-section shows a memory trace narrower than designed. The PCB maker fixes the process before PVT, where the question changes from "does it work?" to "can the line build it every time?".

```mermaid
flowchart LR
  EVT["EVT<br/>about 20 to 50 units<br/>does it work?"] --> DVT["DVT<br/>about 50 to 200 units<br/>does it meet every requirement?"] --> PVT["PVT<br/>500 or more<br/>can the line build it?"] --> MP["Mass production"]
```
:::

## 4. How a validation engineer uses it

**A rough calendar for the months around first silicon**

| When | Do |
|---|---|
| RTL in progress | Ask for debug hooks, write the validation plan, flag features that can't be tested |
| Before tape-out | Run bring-up scripts on emulation, review gate-level reset results |
| Wafers in the fab | Finish boards and fixtures, rehearse power-on, agree the bug process |
| Weeks 1 to 4 | Bring-up, sort failures, feed early bugs to design |
| Months 2 to 5 | Full validation and characterization, fix decisions |
| After | Qualification support, errata, ramp, lessons for the next chip |

*Illustrative. Real schedules vary a lot.*

**Scenario: a bug found two weeks after first silicon (illustrative)**

A DMA engine sometimes returns stale data when two queues wrap at the same time.

| Step | Do | Finding |
|---|---|---|
| 1 | Reproduce with a small test, on several parts | All parts fail, at any voltage: it is logic, not a defect or timing |
| 2 | Replay on emulation | Fails there too, and the waveform shows a missing comparison |
| 3 | Rate the damage | Silent wrong data, so it can't ship as it is |
| 4 | Look for a workaround | Limiting one queue avoids it, with 6% lower throughput |
| 5 | Ask design for fix options | Four gates; spare cells are nearby, so metal-only is possible |
| 6 | Decide | Workaround now, so validation continues. Metal fix in A1, held for three weeks to collect other bugs |
| 7 | Close the gap | New simulation test and coverage point for both queues wrapping together |

**The key judgement:** the workaround isn't the end of the bug. It buys time to keep validating, because **bugs hide behind bugs**, and a respin that fixes only the first one is wasted.

## 5. Common failures & how they're debugged

| What goes wrong | Why | What to do |
|---|---|---|
| Bug escapes to silicon although coverage was 100% | The coverage plan didn't include that case | Add the case, then ask what else the plan assumed |
| Silicon is slower than timing sign-off | Wrong constraint, IR drop, process shift | Compare ring oscillators and critical paths with the models |
| Works on emulation, fails on silicon | Analog, reset, clock crossing or power, none of which are modelled | Sweep V/F/T, look at reset and crossings first |
| Metal fix works, and a new bug appears | The fix disturbed timing, or the old bug was hiding it | Rerun the full regression on the new stepping, not only the failed test |
| Bring-up is late | Boards, firmware or scripts weren't ready | Rehearse on emulation, with an exit check before silicon arrives |
| Bench passes, factory fails | Different voltage, temperature or test content | Correlate with the same parts on both ([T15](../../topics/t15-production-test-reliability/)) |
| Same bug on the next chip | The lesson was never written down | Close each bug with a test and a design rule |
| Two teams disagree on "done" | No exit criteria | Agree and write them before testing starts |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Architecture | What the chip does and how fast, before any code |
| RTL | Register-transfer level code that describes the logic |
| Netlist | The design as connected gates |
| DV | Design verification, before tape-out |
| Emulation | Running the design on special hardware, much faster than simulation |
| Synthesis | Turning RTL into gates |
| Place and route | Positioning gates and wiring them |
| Timing closure | Reaching the point where every path meets its timing |
| STA | Static timing analysis |
| DRC / LVS | Layout rule check / layout against schematic check |
| Sign-off | Final checks and approvals before release |
| Tape-out | Releasing the layout for manufacture |
| MPW, shuttle | Several designs sharing one set of masks to cut cost |
| Stepping | A silicon revision, such as A0 or B0 |
| ECO | Engineering change order: a small late change |
| Spare cells | Unconnected gates kept for metal fixes |
| FIB | Focused ion beam, used to edit or cut a die |
| Errata | Published list of known bugs and workarounds |
| Waiver | A signed decision to accept a known failure |
| NPI | New product introduction |
| EVT / DVT / PVT | Engineering, design and production validation builds |
| Yield | Share of manufactured parts that work |
| Ramp | Raising production from small to full volume |
| Shift-left | Doing a check earlier in the schedule |

## 7. Hands-on practice

- [ ] **Exercise 1: show why schedules slip** (Python only, 30 minutes)
  1. Save the code as `respin.py` and run it. All durations are made up. The point is the shape of the result.
  2. Change `P_RESPIN` to 0.2 and compare (the median drops from 69 weeks to 54). How would you use that to argue for more verification?
  3. Change `P_FULL` to 0. How much do spare cells and held wafers buy?

```python
import random
import statistics as st

random.seed(1)
N = 20000

# Made-up plan, in weeks: (low, most likely, high)
FIRST = {"fab and package": (14, 16, 20), "bring-up": (2, 4, 10), "validation": (12, 16, 26),
         "qualification": (10, 12, 16)}
METAL = (8, 10, 14)      # metal-only respin
FULL = (18, 22, 28)      # all-layer respin
P_RESPIN, P_FULL = 0.8, 0.3


def draw(rng):
    low, mode, high = rng
    return random.triangular(low, high, mode)


def one_project():
    weeks = sum(draw(r) for r in FIRST.values())
    if random.random() < P_RESPIN:
        weeks += draw(FULL if random.random() < P_FULL else METAL)
        weeks += draw((4, 6, 8))          # re-validate the new stepping
    return weeks


runs = sorted(one_project() for _ in range(N))
plan = sum(r[1] for r in FIRST.values())
print(f"plan with no respin   {plan} weeks")
print(f"median                {st.median(runs):.0f} weeks")
print(f"90% chance done by    {runs[int(0.9 * N)]:.0f} weeks")
print(f"chance of hitting plan {sum(r <= plan for r in runs) / N:.0%}")
```

  Output when I ran it: the plan without a respin is 48 weeks, the median is 69, and 90% of runs finish by week 82. Only 2% meet the original plan.

- [ ] **Exercise 2: follow one real chip's bugs** (45 minutes)
  1. Search for the public errata document ("specification update") of any processor or microcontroller.
  2. Pick five entries. For each, note the workaround, whether a later stepping fixed it, and whether it looks like a metal or a full fix.
  3. For one entry, write the test that would have caught it before tape-out.

- [ ] **Exercise 3: map your own work to the lifecycle** (30 minutes)
  1. Draw the path in 3.1 on paper.
  2. Mark each stage where you have done real work, with one example per stage.
  3. Mark the stages with none, and prepare one honest sentence for each.
  4. Practise a 90-second version aloud. It answers "tell me about your background" well.

- [ ] **Optional: watch code become a layout.** [OpenROAD](https://github.com/The-OpenROAD-Project/OpenROAD) is a free, open-source tool set that runs from RTL to layout. *Not run here. Set-up takes hours, so do it only if there is spare time.*

## 8. Interview questions

### Theory

**1. Take me from an idea to a chip in production.**
Specification and architecture, RTL with verification alongside, synthesis and physical design, sign-off and tape-out. After fabrication: bring-up, validation, characterization, qualification, then ramp. Mention that stages overlap, then say where you have worked. Keep it under two minutes.

**2. What is the difference between verification, validation and test?**
Verification checks the design against its specification before manufacture. Validation checks that real silicon works in real use. Test checks each manufactured part for defects.

**3. What happens at tape-out sign-off?**
Timing is met at all corners, the netlist matches the RTL, layout rules pass, the layout matches the netlist, and power delivery is checked. Verification coverage is reviewed, and open issues are fixed or waived by a named owner.

**4. Metal-only or full respin: what is the difference?**
Metal-only changes wiring and uses spare cells already on the die. It needs fewer masks, and held wafers can finish quickly. A full respin can change transistors, memories and cell sizes, but it needs new wafers and the whole fabrication cycle.

**5. If verification is so thorough, why does silicon still have bugs?**
Simulation covers a tiny amount of real time, and coverage measures only what someone thought to include. Analog behaviour, power noise and real software are poorly modelled. The 2026 Siemens survey also points to more complex systems, with firmware, power, security and clocking all adding ways to fail.

**6. What does shift-left mean in practice?**
Moving a check to the earliest platform that can do it. Examples are booting firmware on emulation, running the bring-up scripts before silicon, and sharing test content between simulation and the lab. The gain is that silicon time goes to problems only silicon can show.

**7. What is NPI, and what does validation contribute?**
It is the path from first working units to volume. Validation supplies proof that the design works, characterization data for the test limits, errata and workarounds, and fast debug when production finds something new.

**8. How do you decide that validation is finished?**
Against exit criteria written at the start: planned tests complete at agreed conditions and sample sizes, no open critical bugs, the bug-discovery rate has dropped and stayed low, and waivers are signed. "We ran out of time" is a risk decision for a named owner, not completion.

### Scenario

**9. A bug is found two weeks after first silicon. Workaround, metal fix or respin?**
First get facts: is it reproducible on all parts, what is the damage, and is the root cause proven? Silent data corruption or a security hole needs a silicon fix unless a workaround removes it completely. Use a workaround now so that validation continues. Ask design whether spare cells can fix it. Don't tape out the fix at once, because two weeks in, more bugs are likely. Set a cut-off date and combine them.

**10. The metal fix came back. What do you test?**
The original failing case first, with enough runs to prove the fix. Then the neighbours of the change, then the full regression, because timing and wiring moved. Rerun critical characterization points and compare with the old stepping on the same bench. Confirm the revision ID reads correctly, so results can't be mixed.

**11. Management wants to skip emulation to tape out a month earlier.**
Turn it into a risk they can weigh. Show what emulation would cover that simulation can't, such as boot, drivers and long runs, and which past bugs it caught. Compare a month now with a respin of several months. Offer a middle option: a shorter emulation plan on new and high-risk blocks. Then let the owner decide in writing.

**12. Silicon arrives in six weeks. What must be ready?**
Boards tested with an older or dummy part, a power-on plan with pass criteria, and scripts proven on emulation. Also firmware builds, debug tools and licences, spare parts, a bug process, and named contacts from design, firmware and packaging. Rehearse the first day.

**13. Validation passes, but production yield is 20 points below plan.**
Validation proved the design, and yield is about the spread of parts. Split the failures by test, wafer position and lot. If they cluster on one parametric limit, check whether the limit or the design margin is wrong. If they are scattered defects, it is the process. Compare characterization data with production data to see what the small sample missed.

**14. A bug reached silicon although functional coverage was 100%.**
Coverage shows that listed cases were hit, not that the list was complete or that the checker would notice. Find which failed: a missing cover point, a missing check, or a wrong model. Fix that, then look for the same gap in similar blocks.

**15. Design wants to waive a failure that occurs once in 10,000 hours.**
Put it in fleet terms. With 10,000 chips, that is about one failure every hour. Then ask what happens each time. A corrected and logged error may be fine. A hang or wrong result isn't. A waiver needs the mechanism, the rate with its confidence, the user impact and an owner.

**16. You have worked on both UVM and post-silicon. How did one help the other?**
The structure: a silicon failure, how knowing the testbench helped to reproduce it before silicon, and what was added so it would be caught next time. Use one real example.

## 9. Self-check quiz

1. What does tape-out mean?
2. Which sign-off check compares the layout with the netlist?
3. Which stage asks "will it last?"
4. What do spare cells make possible?
5. Under the common convention, what changed between A1 and B0?
6. Why hold some wafers before the metal layers?
7. Name two things emulation doesn't model.
8. What are the two meanings of PVT?
9. Why not tape out a fix the day after finding the first bug?
10. What makes a waiver acceptable?

<details>
<summary>Answers</summary>

1. The final layout is released for manufacture.
2. LVS.
3. Qualification.
4. Logic fixes by changing only the metal layers.
5. Base layers: a full respin.
6. So a metal-only fix can finish them quickly.
7. Any two of: analog behaviour, real timing, power noise, temperature.
8. Process/voltage/temperature, and production validation test.
9. More bugs are probably hidden, and each respin is slow and expensive.
10. Known mechanism and rate, understood impact, and a named owner who signs.

</details>

## 10. Resources

- [ChipVerify: first silicon and respins](https://chipverify.com/physical-design/first-silicon-and-respins) (free). The best short read for this topic.
- [Siemens 2026 functional verification study](https://blogs.sw.siemens.com/verificationhorizons/2026/09/08/the-2026-functional-verification-study/) (free). The source of the 5% figure. It is a survey, so quote it as one.
- [First-time silicon success plummets](https://semiengineering.com/first-time-silicon-success-plummets), Semiconductor Engineering, March 2025 (free). It covers the 2024 results: 75% of projects were behind schedule.
- [Post-silicon validation in the SoC era](https://www.cise.ufl.edu/research/cad/Publications/dt17.pdf) (free). Also used in [T04](../../topics/t04-bringup-and-debug/).

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
