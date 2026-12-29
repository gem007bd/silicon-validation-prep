---
title: "T15 \u2014 Production test & reliability"
description: "DFT, scan, DFD, ATE, SLT, PVT characterization, shmoo, margining, RAS, DPPM, RMA/failure analysis"
sidebar:
  label: "T15 Production test & reliability"
  order: 15
---

:::note[What this guide covers]
DFT, scan, DFD, ATE, SLT, PVT characterization, shmoo, margining, RAS, DPPM, RMA/failure analysis

Practice with the [T15 interview questions](../../questions/t15-production-test-reliability/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 to 5 hours in all.** First sitting: sections 1 to 3.4 (faults, scan, test flow). Second: the rest of section 3 and section 4. Third: the questions and one exercise. If this is new ground, learn the vocabulary first.

1. **Three different questions.** Verification: is the design right? Validation: does the real chip work in real use? **Production test: was this copy built correctly?**
2. **Scan** turns flops into a shift register so that a tester can set and read internal state: shift in, capture, shift out.
3. **Fault models stand in for defects.** Stuck-at finds hard defects, transition finds slow ones, and cell-aware targets defects inside cells.
4. **Coverage is not quality.** At 70% yield, 99% fault coverage still predicts about 3,600 bad parts per million shipped (Williams-Brown model, section 3.4).
5. **ATE is fast and precise. SLT is slow and realistic.** SLT boots software and catches interactions that structural tests miss.
6. **Characterization finds the limits, production test enforces them.** The gap between the two is the guard band.
7. **Read a shmoo by its shape.** A slope is normal speed limiting. A wall, ceiling or hole needs an explanation.
8. **HTOL:** 3 lots of 77 parts, 1,000 hours at a junction temperature of at least 125 °C, zero failures ([JESD47, revision G](https://designers-guide.org/forum/Attachments/JESD47G.pdf)).
9. **RAS:** detect, contain, correct, report. An error that is caught is far better than a silent one.
10. **Test escapes are a live industry problem.** A paper from Google and Stanford authors reports about 5,000 defective chips per million over a lifetime, against an expected 100 to 500 ([paper](https://arxiv.org/pdf/2508.01786)).

## 2. Why it matters

**11 of 21 jobs** name at least one topic in this guide: #2, 3, 5, 6, 8, 9, 11, 17, 18, 19 and 20.

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| Characterization | 8 jobs: #2, 5, 6, 9, 11, 17, 18, 19 |
| DFT and scan | 4 jobs: #2, 8, 9, 19 (all preferred) |
| ATE and tester vectors | 4 jobs: #8, 11, 19, 20 |
| Qualification | 4 jobs: #2, 9, 11, 19 |
| PVT, margining, shmoo | #11, 19, and probably #2 |
| Design for debug | #3, 19, 20 |
| RAS | #2, 9, 19 |
| Failure analysis and RMA | #6, 11 |
| SLT | #11 (required) |
| In-system test, fault models, DPPM | #2 (preferred) |

**Read this first for** Google #11, NVIDIA #2 and TYLsemi #19. Google #11 requires ATE test program debug and SLT experience.

## 3. Core concepts

### 3.0 The basics in plain words

- **A design bug** is in every chip. **A manufacturing defect** is in some chips: a broken wire, a short, a weak transistor. Production test hunts for defects.
- **Yield** is the share of chips that work. **An escape** is a bad chip that passed every test and shipped.
- **Overkill** is the opposite: a good chip thrown away by a test that is too strict.
- **DFT (design for test)** is extra hardware whose only job is to make defects visible from outside.
- **ATE** is the factory machine that applies patterns and measures pins. **SLT** puts the chip in something close to a real system and runs software.
- **Reliability** asks a later question: the chip works today, but will it work in five years?

*Software analogy: ATE is a fast unit-test suite with deep hooks into the code. SLT is an end-to-end test in a staging environment. You need both, because each misses things the other finds.*

### 3.1 The test flow

```
 Wafer ──> Wafer sort ──> Assembly ──> Final test ──> Burn-in ──> SLT ──> Ship ──> Field
           (probe card)   (package)    (socket, ATE)  (some        (board,          (in-system
            bad dies                                   products)    software)        test, RMA)
            dropped
```

*Simplification: order, temperatures and whether burn-in or SLT is used all vary by product.*

**Why test early?** Each stage adds cost to a bad part. Multi-die packages make this severe: one bad HBM stack among eight can cost the whole package. For a 12-high stack, the number of test insertions ranges from 3 to 12 ([Semiconductor Engineering](https://semiengineering.com/hbm-shifts-testing-left-to-preserve-ai-chip-yield/)). A die tested well enough to assemble with confidence is a **known good die**.

:::tip[Example: Catching a bad die before the package]
A package holds one GPU die and eight HBM stacks. Testing only after packaging would mean that one bad stack wastes the whole expensive package. So each die and stack is tested at wafer level first, and only known-good dies are assembled. Final test then checks the connections between them.

```mermaid
flowchart LR
  W["Wafer sort:<br/>test each die"] --> KGD["Known-good dies only"] --> PKG["Assemble package"] --> FT["Final test"] --> BI["Burn-in, if used"] --> SLT["System-level test"] --> SHIP["Ship"]
```
:::

### 3.2 Scan: how a tester sees inside

Normally you can only reach flops through logic. In scan mode, every scan flop gets a second input, and the flops link into long chains.

```
            scan enable = 1 (shift)            scan enable = 0 (capture)
 SI ──>[F1]──>[F2]──>[F3]──> ... ──> SO        logic ──>[F1]  logic ──>[F2]  logic ──>[F3]

 1. Shift in a known state     2. One or two functional clocks     3. Shift out, compare
```

- **ATPG** (automatic test pattern generation) software chooses the patterns.
- **Compression** feeds many short internal chains from a few pins, which cuts test time. The price is harder diagnosis, because outputs are mixed together.
- **Two ways to launch an at-speed test.** *Launch-off-capture:* two functional clock pulses. *Launch-off-shift:* the last shift creates the transition, so scan enable must switch at speed.
- **Scan is also a debug tool.** Stop the clocks at a failure and shift out the state. That is a **scan dump**.

:::tip[Example: Locating a defect with scan]
A part fails one scan pattern on the tester. The failing bits come out of chain 12 at specific positions. Diagnosis software maps those positions back to flops, and from the pattern works out which nets could cause that result. It points to one net near a block of SRAM, and failure analysis finds a short there.

```mermaid
flowchart LR
  IN["Scan in:<br/>load a pattern"] --> CAP["One functional clock:<br/>capture"] --> OUT["Scan out:<br/>compare with expected"]
  OUT --> FAILBITS["Failing bits on chain 12"] --> DIAG["Diagnosis:<br/>which nets could cause this?"] --> FA["Failure analysis at that net"]
```
:::

### 3.3 Fault models

| Model | Pretends that | Good at finding |
|---|---|---|
| Stuck-at | A net is always 0 or always 1 | Hard opens and shorts |
| Transition | A gate is too slow to rise or fall | Resistive defects, weak transistors |
| Path delay | A whole path is too slow in total | Spread-out small delays |
| Bridging | Two nets are shorted | Neighbouring-wire shorts |
| Cell-aware | A defect sits inside a library cell | What the gate-level models miss |

To detect a stuck-at fault you must **excite** it (drive the opposite value) and **propagate** the wrong value to an output or a scan flop ([Electronic Design](https://www.electronicdesign.com/home/article/21200841/applying-advanced-fault-models)). Stuck-at and transition models work at the cell boundary, while cell-aware patterns target the inside of the cell and use layout data ([Arm](https://developer.arm.com/community/arm-community-blogs/b/architectures-and-processors-blog/posts/beyond-traditional-atpg-a-test-methodology-targeting-in-cell-defects)).

**Other built-in tests**

- **MBIST:** a small engine writes and reads patterns through on-chip memories. With spare rows or columns, it can also repair them.
- **LBIST:** the chip makes its own pseudo-random scan patterns and compresses the results into a signature. It needs no tester, so it can run in the field.
- **Boundary scan:** tests board connections through JTAG. See [T08](../../topics/t08-low-speed-buses/).

:::tip[Example: Passing stuck-at, failing at speed]
A part passes every stuck-at pattern but fails in the system at full speed. Stuck-at tests only check that each net can be 0 and 1, not how fast it switches. A transition-fault test, which launches and captures at speed, catches it: one gate is too slow to rise because of a resistive via. The test program adds transition patterns for all parts.

```mermaid
flowchart LR
  SA["Stuck-at test:<br/>can it be 0 and 1? Pass"] --> SYS["System at full speed: fails"]
  TR["Transition test:<br/>does it switch in time? Fail"] --> CAUSE["Resistive via<br/>slow to rise"]
  SYS --> TR
```
:::

### 3.4 Coverage, yield and DPPM

**DPPM** is defective parts per million shipped. The Williams-Brown model links it to yield Y and fault coverage T ([worked notes](https://ahegazy.github.io/vlsi-notes/testing/4-yield-defect-level-fault-coverage.html)):

```
 defect level = 1 − Y^(1 − T)
```

| Yield | 95% coverage | 99% | 99.9% |
|---|---|---|---|
| 90% | 5,254 DPPM | 1,053 | 105 |
| 70% | 17,676 DPPM | 3,560 | 357 |
| 50% | 34,064 DPPM | 6,908 | 693 |

These are my calculations. **Two lessons:** the last 1% of coverage matters, and a low-yield product needs better tests to reach the same quality.

*Simplification: the model treats all faults as equal and independent. Real defects cluster and don't match the models exactly.*

:::tip[Example: What 1% more coverage is worth]
A product has 70% yield and 99% fault coverage, which the model puts at about 3,560 defective parts per million shipped. The customer wants under 500. Raising coverage to 99.9% brings it to about 357, which meets the target. That justifies the extra test time, while improving yield alone would take much longer.

```mermaid
flowchart LR
  Y["Yield 70%"] --> M["Williams-Brown model"]
  T1["Coverage 99%"] --> M
  M --> D1["About 3,560 DPPM"]
  T2["Coverage 99.9%"] --> M2["Same model"] --> D2["About 357 DPPM: meets target"]
  Y --> M2
```
:::

### 3.5 ATE and SLT

| | ATE | SLT |
|---|---|---|
| Applies | Scan, MBIST, I/O and analog tests | Boot, drivers, real workloads |
| Time per part | Usually seconds | [Several minutes](https://arxiv.org/pdf/2103.06656) |
| Strong at | Precise limits, diagnosis, speed | Interactions: clocks, power states, many cores at once |
| Weak at | Real use conditions | Coverage can't be measured, failures are hard to explain |

**Why SLT finds what ATE misses** ([survey](https://arxiv.org/pdf/2103.06656)): fault models are incomplete, automatic patterns leave gaps at clock-domain and analog boundaries, and some faults need software-controlled power states or shared-resource contention.

**ATE words worth knowing:** the *load board* connects the chip to the tester, a *test program* is the ordered list of tests and limits, *binning* sorts parts by result, and *multi-site* tests several parts at once.

**A vector that passes in simulation can fail on ATE** because of tester timing, load-board noise, an unmodelled reset state, or a non-deterministic interface. A PCIe link that trains in a different number of cycles each time can't be checked with a fixed cycle-by-cycle pattern.

:::tip[Example: A bug only system-level test sees]
Every part passes ATE in seconds. In SLT, a few parts hang when all cores leave a low-power state at once while the GPU is busy. ATE tests blocks in isolation and never creates that mix of activity. SLT catches it, and the failing parts' conditions are fed back to design and to a new ATE screen.

```mermaid
flowchart LR
  ATE["ATE<br/>seconds per part<br/>scan, MBIST, I/O"] --> PASS["All pass"]
  SLT["SLT<br/>minutes per part<br/>boot and real workloads"] --> HANG["A few hang:<br/>all cores wake while GPU is busy"]
  HANG --> BACK["Feed back to design<br/>and a new ATE screen"]
```
:::

### 3.6 Characterization, PVT and guard bands

**Characterization** measures how the chip behaves across its range, on enough parts to see the spread.

- **Process:** parts from slow, typical and fast corners. **Voltage** and **temperature:** the specified range, plus some beyond it.
- **Record numbers, not just pass/fail.** "Fails at 0.71 V" tells you the margin. "Pass at 0.75 V" doesn't.
- **Guard band:** the test limit is set tighter than the specification, to cover measurement error, aging and conditions you can't test.
- **Cpk** = distance from the mean to the nearest limit ÷ 3 standard deviations. At 1.33 the nearest limit is 4 sigma away.

```
             spec limit
   guard band   │
  test limit │<─>│
 ────────────┼───┼──────> Vmin
   ship      │ ? │ reject        "?" = in spec, but too close to trust the measurement
```

**Measurement error is part of the answer.** *Repeatability* is the same setup measuring the same part again. *Reproducibility* is a different tool or operator ([Electronic Design](https://www.electronicdesign.com/technologies/industrial/article/21208346/understanding-gauge-rr-in-a-semiconductor-context)). If those are larger than the effect you report, you have measured your bench.

:::tip[Example: Setting a guard band from data]
The team measures the maximum frequency of 300 parts across voltage and temperature. The slowest part at the worst corner reaches 2.15 GHz. They set the product frequency at 2.0 GHz, leaving a guard band for ageing, tester accuracy and parts they haven't seen. Recording the actual frequency of each part, not just pass at 2.0 GHz, shows how much room is really there.

```mermaid
flowchart LR
  PARTS["300 parts:<br/>slow, typical, fast"] --> SWEEP["Sweep V and T"] --> WORST["Worst corner:<br/>slowest part 2.15 GHz"] --> GB["Guard band"] --> SPEC["Product spec 2.0 GHz"]
```
:::

### 3.7 Shmoo and margining

A **shmoo** sweeps two conditions and marks pass or fail at each point. A 1997 HP Journal note names seven shapes: normal, curlback, ceiling, floor, wall, finger and breaking wave ([HP Journal](https://www.mrynet.com/FTP/operatingsystems/DEC/www.hpl.hp.com/hpjournal/97aug/aug97a4a.pdf)). The causes below are common interpretations, not from that note.

| Shape (voltage across, frequency up) | Think of |
|---|---|
| Diagonal edge, faster at higher voltage | Normal: setup-limited paths |
| Ceiling: frequency stops improving with voltage | An interface, a clock limit, or wire delay |
| Wall: fails past a voltage at any frequency | Hold violation, coupling, or a memory read/write limit |
| Hole or finger inside the pass region | Resonance, a PLL band change, or a race |
| Ragged edge | Noise, too short a test, or poor temperature control |

**Margining** is the same idea with one knob: move a voltage, clock phase or reference until it fails. PCIe lane margining does it to the receiver's sampling point.

:::tip[Example: A shmoo with a hole in it]
A voltage-frequency shmoo should pass everywhere below a smooth boundary. This one has a small island of failures at medium voltage and medium frequency, with passes all around it. That points away from a simple speed path and towards a resonance, such as supply noise hitting one frequency. A scope on the rail at that point confirms a large ripple.

```mermaid
flowchart TD
  S["Shmoo: voltage vs frequency"] --> N["Normal: fails only above a smooth boundary"]
  S --> H["This one: an island of failures<br/>inside the pass area"]
  H --> SUS["Suspect a resonance or noise<br/>at that frequency"]
  SUS --> CHK["Scope on the rail confirms ripple"]
```
:::

### 3.8 Reliability and qualification

```
 Failure
  rate   \                                       /
          \  early life      useful life       / wear-out
           \____________________________________/
           defects           random            aging
           burn-in, ELFR     FIT rate          HTOL, design rules
```

| Aging mechanism | In one line |
|---|---|
| BTI | Threshold voltage shifts under gate stress, so paths slow down |
| HCI | Energetic carriers damage the gate region during switching |
| Electromigration | Current slowly moves metal atoms until a wire opens or shorts |
| TDDB | The gate oxide breaks down after long voltage stress |

**Qualification** shows that the design, process and package last. From [JESD47G](https://designers-guide.org/forum/Attachments/JESD47G.pdf):

| Test | Condition | Sample | Pass |
|---|---|---|---|
| HTOL (operating life) | Junction ≥ 125 °C, at or above maximum supply | 3 lots × 77 | 1,000 h, 0 fails |
| HTSL (storage) | ≥ 150 °C, unpowered | 3 lots × 25 | 1,000 h, 0 fails |
| Temperature cycling | For example −55 to +125 °C | 3 lots × 25 | 700 cycles, 0 fails |
| Latch-up | 25 °C and maximum junction | 6 units | 0 fails |
| ESD (HBM and CDM) | 25 °C | 3 units each | Classified by level |

*Revision G is an older free copy. Newer revisions exist, so check the current one before quoting numbers at work.*

**From HTOL to FIT.** FIT is failures per billion device-hours. Heat speeds up aging by an **acceleration factor**. Analog Devices uses 0.7 eV, which gives 77× from 125 °C to 55 °C, and the formula rate = χ² / (2 × units × hours × acceleration) ([ADI](https://www.analog.com/en/support/quality-and-reliability/reliability/wafer-fabrication-data/details-of-reliability-calculations.html)).

Worked example (my calculation): zero failures in 231 parts for 1,000 hours gives **below 52 FIT at 60% confidence**, or below 129 FIT at 90%. Zero failures never means zero FIT.

:::tip[Example: Ageing found by stress]
Parts pass at time zero. After 1,000 hours of high-temperature operating life at raised voltage, the maximum frequency drops by 3% on average. That matches the BTI shift the model predicted, so the guard band holds. If the drop had been 8%, the team would have had to lower the product frequency or change the design.

```mermaid
flowchart LR
  T0["Time zero:<br/>Fmax measured"] --> HT["1,000 h at high temperature<br/>and raised voltage"] --> T1["Fmax again:<br/>3% lower"]
  T1 --> CMP{"Within the guard band?"}
  CMP -- yes --> OK["Qualified"]
  CMP -- no --> ACT["Lower frequency or fix design"]
```
:::

### 3.9 RAS: living with errors

| Step | Examples |
|---|---|
| Detect | Parity, ECC, CRC, timeouts, checkers |
| Contain | Mark data as poisoned, stop one process instead of the machine |
| Correct | SECDED ECC fixes one bit and detects two; link replay; retry |
| Report | Error registers, logs, counters |
| Repair | Spare rows, spare lanes, retire a page |

**A real example, NVIDIA data center GPUs:** every DRAM bank has spare rows. The hardware remaps a bad row to a spare, the change needs a GPU reset, and it lasts for the life of the GPU ([NVIDIA](https://docs.nvidia.com/deploy/a100-gpu-mem-error-mgmt/row-remapping.html)). Xid 63 means the remap was recorded, 64 means recording failed, 94 is a contained error, and 95 is an uncontained one ([NVIDIA](https://docs.nvidia.com/deploy/pdf/a100-gpu-mem-error-mgmt.pdf)).

**Validate RAS by injecting errors.** Check that each one is detected, logged with the right address and severity, contained, and recovered. An error path that has never been exercised should be assumed broken.

**In-system test** runs MBIST and LBIST in the finished product. NVIDIA's DRIVE platform does this at key-on ([NVIDIA](https://developer.nvidia.com/docs/drive/drive-os/7.0.3/public/drive-os-linux-sdk/core-concepts/IST.html)).

:::tip[Example: Poison keeps one error from crashing the server]
A memory controller detects an uncorrectable error in one cache line. Instead of crashing the whole server, it marks the data as poisoned. Only the process that later reads that line is stopped, and the OS retires the page. The error is logged with its address, and the operator sees one failed job instead of a full machine outage.

```mermaid
flowchart LR
  DET["Detect:<br/>ECC finds 2 bad bits"] --> CON["Contain:<br/>mark data poisoned"] --> COR["Correct where possible"] --> REP["Report:<br/>log address and type"] --> REC["Recover:<br/>stop one process, retire page"]
```
:::

### 3.10 RMA and failure analysis

```
 Return ──> Verify ──> Electrical ──> Locate ──> Physical ──> Root cause ──> Close the gap
            on ATE,    signature      emission,   cut and     defect, design,  new test,
            SLT, board  (V/F/T)       laser probe image       or misuse        screen or fix
```

Go from **non-destructive to destructive**, because you can only cut a part once. **"No trouble found"** is common and is a finding, not an answer. In the Google and Stanford paper, 36% of the analysed chips ended that way ([paper](https://arxiv.org/pdf/2508.01786)).

:::tip[Example: From returned part to cause]
A customer returns a part that fails at boot. The lab starts without damaging it: retest on the tester (still fails), X-ray (no broken bumps), and thermal imaging, which shows a hot spot. Only then do they remove layers at that spot and find a gate-oxide breakdown. Going destructive first would have lost the location.

```mermaid
flowchart LR
  RMA["Returned part"] --> RT["Retest: confirm the failure"] --> XR["X-ray, acoustic scan"] --> TH["Thermal imaging:<br/>hot spot"] --> DEL["De-layer at that spot"] --> SEM["Microscope: oxide breakdown"]
```
:::

### 3.11 Design for debug

Hardware added so that people can see inside a working chip: trace buffers, trigger logic, clock stop and single-step, scan dump, performance counters, spare observation muxes, and voltage and temperature sensors. It must be chosen before tape-out, so **validation engineers should ask for it during design**, using the last chip's hardest bugs as the argument.

:::tip[Example: A trace buffer that saved a respin]
Before tape-out, a validation engineer asked for a trace buffer on the coherence fabric. On silicon, a rare hang appears after hours of stress. The trace buffer, triggered by a timeout, holds the last 512 fabric messages before the hang and shows a missing snoop response. Without it, the team would have had only a frozen chip to look at.

```mermaid
flowchart LR
  ASK["Before tape-out:<br/>ask for a trace buffer"] --> SI["Silicon: rare hang"]
  SI --> TRG["Trigger: fabric timeout"] --> BUF["Last 512 messages saved"] --> CAUSE["Missing snoop response"]
```
:::

## 4. How a validation engineer uses it

| Stage | What you do |
|---|---|
| Before silicon | Ask for debug hooks, review the test plan, agree on what ATE, SLT and the bench each cover |
| Bring-up | Use ATE results to pick good parts; use scan dumps for hangs |
| Characterization | Shmoo across PVT, find the limiting tests, propose limits with guard bands |
| Ramp | Correlate bench, ATE and SLT; turn bench failures into production screens |
| Field | Reproduce returns, find the test gap |

**Scenario: SLT fails 0.8% of parts that passed ATE (illustrative)**

| Step | Do | Finding |
|---|---|---|
| 1 | Retest the failures on another SLT station | 80% fail again, so most are real and the rest need a station check |
| 2 | Pareto by test, lot, wafer position, station | One matrix workload; spread over lots; no station pattern |
| 3 | Shmoo failing and passing parts on the bench | Failing parts have a minimum voltage 30 mV higher, only when hot |
| 4 | Ask how ATE covers that block | Transition patterns run at nominal voltage, cool |
| 5 | Run the same patterns hot and at low voltage | ATE now catches 9 of 10 failing parts |
| 6 | Run the new condition on 2,000 good parts | 0.1% overkill, 0.4 s more test time |
| 7 | Decide with product engineering | Add the screen, keep the SLT workload for the rest |

**What makes this a strong story:** it ends with a test change that has a measured catch rate, a measured overkill rate and a cost.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| Every scan chain fails | Scan enable, test clock, power, load board | Chain test with a simple 0011 pattern before any logic patterns |
| One chain fails with data one bit early | Hold violation in the shift path | Change shift voltage; slowing the clock won't help |
| Patterns fail on ATE, pass in simulation | Tester timing, IR drop during capture, X values | Slow the clock, raise voltage, mask or trace the first failing cycle |
| Passes ATE, fails SLT | Coverage gap, wrong ATE conditions, software | V/F/T shmoo on both, compare the conditions |
| Bench and ATE disagree on minimum voltage | Voltage sensed at different points, temperature, test content | Same part on both, sense at the die, check junction temperature |
| Yield drops on one site only | Socket, probe card, calibration | Swap sites with a golden part |
| Yield drops on one lot | Process shift | Wafer map, process monitors, compare with the previous lot |
| Shmoo has a hole | Resonance, PLL range, test problem | Finer steps, second part, change the PLL setting |
| Correctable errors climb in the field | Weak memory cells, marginal link, aging | Same address or spread? Temperature trend, error log over time |
| Return shows no fault | Wrong conditions, system problem, intermittent defect | Customer's software and conditions, longer run, V/F/T sweep |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| ATE | Automated test equipment: the factory tester |
| ATPG | Software that generates scan patterns |
| BIST | Built-in self-test: MBIST for memory, LBIST for logic |
| Binning | Sorting parts by speed, power or working units |
| Burn-in | Running parts hot and at high voltage to expose early failures |
| Cell-aware | Fault model for defects inside library cells |
| Cpk | How many 3-sigma widths fit between the mean and the nearest limit |
| DFD / DFT | Design for debug / design for test |
| DPPM | Defective parts per million shipped |
| ELFR | Early-life failure rate |
| Escape | A bad part that passed every test |
| FIT | Failures per billion device-hours |
| Golden part | A well-known part used to check a setup |
| Guard band | Distance between the test limit and the specification |
| HTOL | High-temperature operating life test |
| Known good die | A die tested well enough to put in a multi-die package |
| Load board | The board between the tester and the chip |
| Overkill | Good parts rejected by a test |
| PVT | Process, voltage, temperature. In product schedules it can also mean production validation test |
| RAS | Reliability, availability, serviceability |
| RMA | Return merchandise authorization: a returned part |
| SECDED | ECC that corrects one bit and detects two |
| Shmoo | Pass/fail map over two swept conditions |
| SLT | System-level test |
| Vmin | Lowest voltage at which a part passes at a given speed |
| Wafer sort | Testing dies with probes before packaging |

## 7. Hands-on practice

- [ ] **Exercise 1: be the pattern generator** (Python only, 30 minutes)
  1. Save the code as `scan.py` and run `python3 scan.py`. It injects every stuck-at fault into a tiny circuit and picks patterns until all are caught.
  2. By hand, choose a pattern that detects "n1 stuck at 0". Say which part excites the fault and which part propagates it.
  3. Change the last line of `logic` to `return fix("y", n1 | n2 | a)`. Coverage now stops at 75%, because `b` no longer affects the output. Explain why redundant logic can't be fully tested.

```python
import itertools


def logic(a, b, c, fault=None):
    """y = (a AND b) OR (NOT c). `fault` = (net, stuck value)."""
    nets = {"a": a, "b": b, "c": c}
    def fix(name, value):
        return fault[1] if fault and fault[0] == name else value
    a, b, c = (fix(n, nets[n]) for n in "abc")
    n1 = fix("n1", a & b)
    n2 = fix("n2", 1 - c)
    return fix("y", n1 | n2)


faults = [(net, v) for net in ("a", "b", "c", "n1", "n2", "y") for v in (0, 1)]
patterns = list(itertools.product([0, 1], repeat=3))
detects = {p: {f for f in faults if logic(*p) != logic(*p, fault=f)} for p in patterns}

chosen, left = [], set(faults)
while left:
    best = max(patterns, key=lambda p: len(detects[p] & left))
    if not detects[best] & left:
        break
    chosen.append(best)
    left -= detects[best]
    print(f"pattern {best}: total coverage {1 - len(left) / len(faults):.0%}")
print("undetectable:", left or "none")
```

  Output when I ran it: four of the eight patterns reach 100%, with coverage growing 42%, 75%, 92%, 100%.

- [ ] **Exercise 2: read a shmoo** (Python only, 30 minutes)
  1. Save the code as `shmoo.py` and run it. The first plot has a normal diagonal edge. The second has a wall.
  2. Cover the code and explain aloud what each shape suggests and what you would measure next.
  3. Add a hole: make parts fail between 1,150 and 1,250 MHz at 0.90 V and above. What real problem could do that?

```python
def fmax(volts, temp_c):
    """Fake part: speed rises with voltage and falls a little when hot."""
    return 1000 + 2500 * (volts - 0.70) - 1.0 * (temp_c - 25)


def passes(volts, mhz, temp_c, coupling_bug=False):
    if coupling_bug and volts > 0.93:      # fault that ignores frequency
        return False
    return mhz <= fmax(volts, temp_c)


def shmoo(temp_c, coupling_bug=False):
    volts = [0.70 + 0.05 * i for i in range(7)]
    for mhz in range(1800, 900, -100):
        row = "".join("   P " if passes(v, mhz, temp_c, coupling_bug) else "   . " for v in volts)
        print(f"{mhz:5d} {row}")
    print("      " + "".join(f"{v:5.2f}" for v in volts) + "  V\n")


print("Hot, 105 C")
shmoo(105)
print("Hot, with a wall at high voltage")
shmoo(105, coupling_bug=True)
```

  Second plot when I ran it:

```text
Hot, with a wall at high voltage
 1800    .    .    .    .    .    .    . 
 1700    .    .    .    .    .    .    . 
 1600    .    .    .    .    .    .    . 
 1500    .    .    .    .    .    .    . 
 1400    .    .    .    .    P    .    . 
 1300    .    .    .    .    P    .    . 
 1200    .    .    .    P    P    .    . 
 1100    .    .    P    P    P    .    . 
 1000    .    P    P    P    P    .    . 
       0.70 0.75 0.80 0.85 0.90 0.95 1.00  V
```

- [ ] **Exercise 3: put numbers on quality** (Python only, 20 minutes)
  1. Save the code as `quality.py` and run it. It produces the DPPM table in 3.4 and the FIT example in 3.8.
  2. Find the coverage needed for 100 DPPM at 70% yield. (Answer: about 99.97%.)
  3. Repeat the FIT line with 77 parts instead of 231, and explain why small samples look bad.

```python
import math


def dppm(yield_, coverage):
    """Williams-Brown estimate of bad parts that pass, per million shipped."""
    return (1 - yield_ ** (1 - coverage)) * 1e6


for y in (0.9, 0.7, 0.5):
    print(f"yield {y:.0%}: " + ", ".join(f"{c:.1%} -> {dppm(y, c):6.0f}" for c in (0.95, 0.99, 0.999)))

# Zero-failure life test: chi-square(CL, 2) / 2 equals -ln(1 - CL)
units, hours, accel = 3 * 77, 1000, 77
for cl in (0.60, 0.90):
    fit = -math.log(1 - cl) / (units * hours * accel) * 1e9
    print(f"0 fails in {units} units x {hours} h, {cl:.0%} confidence: below {fit:.0f} FIT")
k = 8.617e-5
print("AF 125C to 55C at 0.7 eV:", round(math.exp(0.7 / k * (1 / 328.15 - 1 / 398.15)), 1))
```

## 8. Interview questions

### Theory

**1. How do verification, validation and production test differ?**
Verification checks the design before manufacture. Validation checks real silicon in real conditions, on a small number of parts. Production test checks every part for manufacturing defects, in seconds, against fixed limits.

**2. Explain scan to someone who has never seen it.**
In test mode the flops connect into shift registers. You shift in a known state, pulse the functional clock once or twice, and shift out the result. That turns a deep sequential problem into a simple one, because you can set and see the state directly.

**3. Stuck-at versus transition faults: why do you need both?**
Stuck-at patterns can run slowly and find hard opens and shorts. A resistive defect still reaches the right value, only late, so it passes a slow test. Transition patterns launch a change and capture it at speed.

**4. Fault coverage is 99%. Is that good?**
It depends on yield and on the fault model. With 70% yield, the Williams-Brown model predicts roughly 3,600 DPPM at 99%. It also says nothing about defects the model doesn't represent. I would ask about transition and cell-aware coverage and look at actual SLT and field fallout.

**5. Why do companies run SLT if ATE coverage is high?**
Structural tests rely on fault models and run in artificial conditions. SLT boots software and exercises shared resources, power states and clock crossings together. The cost is minutes per part, no clean coverage number, and harder diagnosis.

**6. What is the difference between characterization and qualification?**
Characterization measures where the limits are and how parts spread. Qualification is a formal set of stress tests with fixed samples and pass criteria, to show that the product will last.

**7. How do you set a production test limit?**
Start from the specification. Measure the distribution across process, voltage and temperature. Subtract a guard band for tester error, bench-to-ATE offset and aging. Then check both sides: how many bad parts escape and how many good parts are lost.

**8. HTOL ran 231 parts for 1,000 hours with no failures. What can you claim?**
Not zero failures. With an acceleration factor of 77, it is below about 52 FIT at 60% confidence. For the stress itself, 0 of 231 shows that less than about 1% would fail, at 90% confidence. The claim also depends on the activation energy being right for the mechanism.

**9. What is RAS, and how do you validate it?**
Detecting, containing, correcting and reporting errors, so a system stays available. I would inject each error type and check detection, severity, logged address, containment and recovery. I would also test storms, meaning many errors at once, and errors during recovery.

### Scenario

**10. SLT fails 1% of parts that passed ATE. What do you do?**
Retest first to remove station and handling problems. Pareto by test, lot, wafer position and station. Then shmoo failing and passing parts to find the condition that separates them. If ATE never tests that condition, add it, and measure the catch rate, overkill and time before proposing it.

**11. A part works on your bench but fails on ATE.**
Assume the setups differ before blaming either. Compare voltage at the die, junction temperature, clock source, reset sequence and test content. Run one golden part and one failing part on both. A constant offset points to sensing or calibration. A failure on one pattern points to timing or test content.

**12. The shmoo shows a hole in the middle of the passing region.**
Repeat it with finer steps and on a second part, and randomize the order so drift can't draw the shape. If it is real, ask what changes at that frequency: PLL band or divider, a clock ratio between domains, or a power-network resonance. Move one of those and see whether the hole moves.

**13. Vmin on one lot is 25 mV worse. Do you ship it?**
Check the measurement with a golden part first. If it is real, compare with the limit and the guard band, not with the previous lot. Look at process monitors and whether the whole distribution moved or only a tail. A tail suggests defects and is the bigger worry. Ship only parts that meet the limit, and involve reliability if the margin for aging is reduced.

**14. A customer returns 12 GPUs for wrong results with no logged errors.**
Treat it as possible silent data corruption. Collect workload, temperature, firmware and history. Reproduce with the customer's kernel and compare against a reference result, per core, across voltage, frequency and temperature. Check for common lots. Then ask two questions: why did the hardware not detect it, and which test should have caught it?

**15. You are told to cut test time by 30%. How?**
Order the tests by unique catches per second. Remove or sample tests that catch nothing unique over a large volume, run more in parallel, and stop at the first failure. Keep rare but serious screens. Prove it on historical data by counting the escapes the shorter program would have allowed. For scale, one second per part on a million parts is about 278 tester-hours.

**16. The customer wants proof of under 100 DPPM. How many parts?**
With zero failures, the rule of three needs about 30,000 parts for 95% confidence. That is rarely practical in validation, so combine coverage, SLT fallout, early-life data and field returns, and say clearly which part is measured and which is estimated.

**17. You come from post-silicon validation, not ATE. Why should we hire you for this?**
Be direct: "I haven't owned an ATE program. My work is the step before it: finding failures, reducing them to a condition, and proving the cause." Then connect one real example to a production screen. A failure you isolated by voltage, frequency or temperature works well. Don't claim tester experience you don't have.

## 9. Self-check quiz

1. What are the three steps of a scan test?
2. Which fault model finds a wire that is resistive but not broken?
3. Name one thing SLT exercises that scan does not.
4. What is overkill?
5. A shmoo fails above 0.95 V at every frequency. Name one likely cause.
6. Why is a test limit tighter than the specification?
7. What are the usual HTOL sample size, time and temperature?
8. Which part of the bathtub curve does burn-in target?
9. What does SECDED do?
10. Why does failure analysis start with non-destructive steps?

<details>
<summary>Answers</summary>

1. Shift in, capture, shift out.
2. Transition (or path delay).
3. Any of: software-controlled power states, shared-resource contention, clock-domain crossings under real traffic.
4. Rejecting good parts.
5. Hold violation, coupling, or a memory limit.
6. To cover measurement error, aging and untested conditions.
7. 3 lots × 77 parts, 1,000 hours, junction at least 125 °C.
8. Early life.
9. Corrects a single-bit error and detects a double-bit error.
10. Cutting a part destroys evidence, and you can only do it once.

</details>

## 10. Resources

- [Silent Data Corruption by 10× Test Escapes](https://arxiv.org/pdf/2508.01786) (free). Read before Google or any AI silicon interview.
- [Exploring the Mysteries of System-Level Test](https://arxiv.org/pdf/2103.06656) (free). The best explanation found of why SLT exists.
- [HBM test and AI chip yield](https://semiengineering.com/hbm-shifts-testing-left-to-preserve-ai-chip-yield/), Semiconductor Engineering (free).
- [NVIDIA GPU memory error management](https://docs.nvidia.com/deploy/pdf/a100-gpu-mem-error-mgmt.pdf) (free). A concrete RAS design to talk about.
- [TI reliability testing](https://www.ti.com/quality-reliability/reliability/testing.html) (free). Short definitions of each stress test.
- *Essentials of Electronic Testing*, Bushnell and Agrawal. The classic textbook, paid. Named from memory.

*Statements without a link are standard engineering knowledge that I did not check against a source. Sources were read as web extracts, not in full. Checked Dec 25, 2026.*
