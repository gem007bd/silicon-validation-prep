---
title: "T11 \u2014 Memory subsystems"
description: "DDR/LPDDR, HBM, SRAM, memory training & testing, JEDEC timing & worst-case latency"
sidebar:
  label: "T11 Memory subsystems"
  order: 11
---

:::note[What this guide covers]
DDR/LPDDR, HBM, SRAM, memory training & testing, JEDEC timing & worst-case latency

Practice with the [T11 interview questions](../../questions/t11-memory-subsystems/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 to 5 hours in all.** First sitting: sections 1 and 3.0 to 3.3. Second: 3.4 to 3.8 and section 5. Third: the questions and exercise 1.

1. **DRAM stores a bit as charge on a capacitor.** It leaks, so it must be refreshed. **SRAM** holds a bit in a latch: faster, bigger, no refresh.
2. **Three access cases:** row hit (fast), empty bank (medium), row conflict (slow, because the old row must be closed first).
3. **tRCD** opens a row, **CL** reads a column, **tRP** closes the row.
4. **Refresh blocks the memory** for tRFC, about every tREFI. It's a main cause of worst-case latency.
5. **DDR5** splits each module into two 32-bit subchannels, uses burst length 16 and adds on-die ECC.
6. **HBM** is wide and slow per pin: 1,024 bits at 3.6 Gb/s gives about 460 GB/s per HBM2E stack.
7. **Training** finds the best sampling point for each group of signals. It is only valid near the conditions where it ran.
8. **On-die ECC hides errors.** System ECC reports them. Don't confuse the two.
9. **Classify errors by pattern:** pin, byte lane, row, column, bank or whole device. The pattern points to the cause.
10. **Hot is the hard corner for retention,** because leakage grows with temperature.

## 2. Why it matters

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| HBM | 5: Google #5 and #9, Etched #16, SambaNova #18, Annapurna Labs #21 |
| DDR | 2: Intel #4, Etched #16 |
| SRAM | 1: Google #9 |

Every AI chip on the list depends on memory bandwidth, so HBM is worth more than its count suggests.

## 3. Core concepts

### 3.0 The basics in plain words

- **DRAM is like a filing cabinet.** You pull out one drawer (a **row**) onto the desk (the **row buffer**), then read folders (**columns**) from it. Another folder in the same drawer is quick. A different drawer means putting the first one back.
- **A bank** is one cabinet with its own desk. Many banks let you work on several drawers at once.
- **Refresh** is rewriting every drawer before the ink fades.
- **The controller** decides the order of requests. The **PHY** sends the electrical signals. The **DRAM** stores the data. A failure can be in any of them.
- **Bandwidth** is how much per second. **Latency** is how long one request waits. You can have plenty of one and little of the other.

### 3.1 How a DRAM read works

```
 ACTIVATE row ──tRCD──> READ column ──CL──> data burst ──> PRECHARGE ──tRP──> bank ready
 └──────────────── tRAS (minimum time open) ───────────────┘
 └──────────────────────────── tRC = tRAS + tRP ─────────────────────────────┘
```

| Case | Commands | Example cost |
|---|---|---|
| Row hit | READ | CL = 20 ns |
| Bank empty | ACT, READ | tRCD + CL = 40 ns |
| Row conflict | PRE, ACT, READ | tRP + tRCD + CL = 60 ns |

The example values are from [an IIT Kanpur lecture](https://www.cse.iitk.ac.in/users/biswap/CS698Y/lectures/L16.pdf).

:::tip[Example: Row hits versus row conflicts]
Two memory tests move the same amount of data, but one is three times slower. The fast one reads addresses in order, so most reads hit an open row and cost only CL. The slow one jumps between rows in the same bank, so every read needs PRE, ACT and READ. Spreading the slow test's addresses over more banks brings it close to the fast one.

```mermaid
flowchart LR
  REQ["Read request"] --> Q{"Row already open?"}
  Q -- "yes: row hit" --> R1["READ<br/>about 20 ns"]
  Q -- "bank empty" --> R2["ACT, READ<br/>about 40 ns"]
  Q -- "other row open" --> R3["PRE, ACT, READ<br/>about 60 ns"]
```
:::

### 3.2 Timing parameters worth knowing

| Parameter | Limits | If violated |
|---|---|---|
| tRCD | Time from opening a row to reading it | Wrong data, weak bits first |
| CL | Read command to data | Data captured at the wrong time |
| tRP | Time to close a row | Next row reads wrong |
| tRAS | Minimum time a row stays open | Cell not fully restored |
| tCCD | Gap between column commands | Bus collision |
| tRRD, tFAW | How often rows may open | Supply droop inside the DRAM |
| tWTR, tRTW | Turning the bus between write and read | Lost or mixed data |
| tRFC | Time a refresh takes | Command arrives during refresh |
| tREFI | Average gap between refreshes | Cells leak: retention errors |

**How to test JEDEC compliance:** check that the controller never breaks a limit, with assertions before silicon and a protocol analyzer or on-chip monitor after. Passing data tests isn't proof, because most parts work slightly outside the limits.

:::tip[Example: Shrinking tRCD until it breaks]
During characterization, the team reduces tRCD one step at a time on several parts. At the default value nothing fails. Two steps shorter, single-bit errors appear in a few weak cells, always at hot. This gives the real margin for that timing, and the hot, weak-cell pattern matches what tRCD protects.

```mermaid
flowchart LR
  D["Default tRCD:<br/>0 errors"] --> S1["One step shorter:<br/>0 errors"] --> S2["Two steps shorter:<br/>weak bits fail at hot"]
  S2 --> MARGIN["Margin = 2 steps"]
```
:::

### 3.3 DDR4, DDR5 and LPDDR

| | DDR4 | DDR5 |
|---|---|---|
| Module data width | One 64-bit channel | Two independent 32-bit subchannels |
| Burst length | 8 | 16 |
| Bytes per access | 64 | 64 |
| Voltage | 1.2 V | 1.1 V |
| On-die ECC | No | Yes, 8 bits per 128 |
| Refresh window | 64 ms | 32 ms, and 16 ms above 85°C |
| Refresh commands | All banks | All banks, or the same bank in each group |

Sources: [Synopsys](https://www.synopsys.com/designware-ip/technical-bulletin/ddr5-features.html), [Wikipedia](https://en.wikipedia.org/wiki/DDR5_SDRAM). Two subchannels let two requests run at once, and same-bank refresh lets other banks keep working.

**LPDDR** is for phones and low power, and increasingly for AI servers. LPDDR6 has two subchannels per die with 12 data lines each, plus on-die ECC and per-row activation counting ([JEDEC](https://www.businesswire.com/news/home/20250709315796/en/JEDEC-Releases-New-LPDDR6-Standard-to-Enhance-Mobile-and-AI-Memory-Performance)). It matters most for mobile and laptop chip roles.

:::tip[Example: Errors that only appear above 85 °C]
A DDR5 system shows rare single-bit errors only when the memory runs above 85 °C. The refresh setting was left at the normal rate, but DDR5 needs to refresh twice as often above 85 °C. Enabling the high-temperature refresh mode in the controller removes the errors. On-die ECC had been hiding most of them, so the errors that got through were only the tip of it.

```mermaid
flowchart LR
  T["Temperature"] --> N{"Above 85 °C?"}
  N -- no --> R1["Normal refresh"]
  N -- yes --> R2["Refresh twice as often"]
  R2 -. "left at normal rate" .-> ERR["Rare bit errors"]
```
:::

### 3.4 HBM

```
      ┌──────── DRAM die ───────┐
      ├──────── DRAM die ───────┤   joined by TSVs (vertical wires)
      ├──────── DRAM die ───────┤
      └─ base die (logic, PHY) ─┘   ┌──────── GPU / TPU ────────┐
 ═══════════════ interposer: thousands of short, fine wires ══════════════
 ─────────────────────────── package substrate ───────────────────────────
```

| | HBM2E | HBM3 | HBM4 |
|---|---|---|---|
| Interface width | 1,024 | 1,024 | 2,048 |
| Rate per pin | 3.6 Gb/s | 6.4 Gb/s | up to 8 Gb/s |
| Bandwidth per stack | about 460 GB/s | about 819 GB/s | up to 2 TB/s |
| Channels | 8 × 128-bit | 16 × 64-bit | 32 |
| Pseudo channels | 16 | 32 | 64 |
| Reliability | Sideband ECC | On-die ECC is mandatory, plus ECC pins | Adds directed refresh management |

Sources: [Synopsys](https://www.synopsys.com/designware-ip/technical-bulletin/hbm3-ip-dwtb.html) and [Tom's Hardware on HBM4](https://www.tomshardware.com/pc-components/ram/jedec-finalizes-hbm4-memory-standard-with-major-bandwidth-and-efficiency-upgrades). Bandwidth is width × rate ÷ 8. These are the standards' figures, and products can run faster.

**What makes HBM hard to validate:**
- **You can't probe it.** Microbumps are 20 to 25 µm wide, so you depend on built-in self-test and monitors ([Semiconductor Engineering](https://semiengineering.com/hbm-becomes-testbed-for-3d-assembly-yield/)).
- **Heat.** The stack sits beside a hot processor, and heat from the lower dies must pass through the others.
- **Lane repair.** Spare lanes can replace a bad one through the IEEE 1500 test port ([same article](https://semiengineering.com/hbm-becomes-testbed-for-3d-assembly-yield/)). Always log repairs. A part that needed one may be an early warning.
- **No swap test.** A module can be moved to another board. A stack is soldered into the package for good.

:::tip[Example: One channel slower than the rest]
An HBM3 stack delivers 10% less bandwidth than expected. Per-channel counters show 15 channels at full rate and one at about a third. That channel's training results show a narrow read window, and it retrained at a lower data rate. The cause is one weak microbump in that channel's path, so the issue is in the package, not the controller.

```mermaid
flowchart TD
  CTRL["Memory controller<br/>on the GPU"] --> PHY["HBM PHY"]
  PHY --> CH["16 channels to the stack"]
  CH --> OK["15 channels at full rate"]
  CH --> SLOW["Channel 7: narrow read window<br/>trained at a lower rate"]
```
:::

### 3.5 Training

Each signal arrives at a slightly different time, so the PHY tunes delays and reference voltage at start-up.

| Step | Aligns |
|---|---|
| Command/address training | Commands to the clock |
| Write leveling | Write strobe to the clock at the DRAM |
| Read gate training | When to start listening for the read strobe |
| Read and write data training | Strobe to the centre of the data eye |
| Vref training | Voltage threshold to the middle of the eye |

*Simplification: names and order differ between DDR4, DDR5, LPDDR and HBM.*

**A trained value drifts** as voltage and temperature change. Some systems retrain or track it while running. So test this: train cold, then run hot, and the reverse.

:::tip[Example: Training passes, but with a thin margin]
Memory training reports "pass" on every board. The engineer also logs the trained read eye width per byte lane. One byte lane on some boards has half the width of the rest. Those boards fail memory tests later at cold. The test now fails any board whose trained width is below a set limit, not only boards where training fails.

```mermaid
flowchart LR
  CA["Command / address training"] --> WL["Write leveling"] --> RG["Read gate training"] --> RE["Read eye: delay and Vref"] --> WE["Write eye"]
  RE --> LOG["Log eye width<br/>per byte lane"]
  LOG --> CHK{"Width above limit?"}
```
:::

### 3.6 Worst-case latency

A request waits longest when these stack up:

1. The queue is full of earlier requests.
2. The bank has another row open: tRP + tRCD + CL.
3. tFAW blocks another activate.
4. The bus is turning from write to read.
5. A refresh has just started: up to tRFC.
6. The arbiter prefers other traffic.

**How to build it:** pick addresses that share a bank but not a row (this needs the controller's address map), add writes to force turnarounds, and fill the queue from several masters. **How to prove you hit it:** use controller counters for row conflicts, refresh stalls and queue depth, and record the full latency histogram, not only the average. Compare the maximum with a calculated bound.

:::tip[Example: A latency spike once every few microseconds]
A real-time video engine drops a frame once a minute. Its memory latency is usually 100 ns, but a histogram shows rare peaks near 500 ns. They line up with refresh, which blocks the bank for tRFC, while the engine's request also hit a row conflict behind a full queue. Giving the engine higher priority and smaller bursts from others keeps the worst case under its limit.

```mermaid
flowchart LR
  Q["Full queue"] --> RC["Row conflict:<br/>tRP + tRCD + CL"] --> RF["Refresh in progress:<br/>up to tRFC"] --> ARB["Arbiter prefers<br/>other traffic"] --> WC["Worst case:<br/>about 500 ns"]
```
:::

### 3.7 SRAM

A cell has six transistors: two cross-coupled inverters and two access switches. It's a balance:
- **Read stability:** reading must not flip the cell.
- **Writeability:** writing must be able to flip it.

Strengthening one weakens the other. **Vmin** is the lowest voltage at which all cells work. With hundreds of megabytes on an AI chip, the rare weakest cell sets the limit for the whole array, so designs use **redundancy** (spare rows and columns), **ECC** and assist circuits.

:::tip[Example: Finding an SRAM's Vmin]
The team lowers the core voltage step by step while running a march test on the caches. All parts pass down to 0.65 V. At 0.62 V, a few bits fail on some parts, always the same cells. That sets the cache's Vmin, and the lowest operating voltage gets a guard band above it. Parts with unusually high Vmin are kept for failure analysis.

```mermaid
flowchart LR
  V1["0.75 V: pass"] --> V2["0.70 V: pass"] --> V3["0.65 V: pass"] --> V4["0.62 V: same cells fail"]
  V4 --> VMIN["Vmin about 0.63 V"] --> GB["Set minimum voltage<br/>with a guard band above it"]
```
:::

### 3.8 Memory test patterns

| Pattern | Finds |
|---|---|
| Walking ones and zeros | Stuck or shorted data lines |
| Address as data | Address decoding faults |
| Checkerboard | Leakage between neighbouring cells |
| March tests | Stuck, transition and coupling faults, in time proportional to size |
| Row hammer | Bits flipped by opening a nearby row many times |
| Retention: write, wait hot, read | Weak cells |
| PRBS on the bus | Signal quality, not storage |

**MBIST** is hardware on the chip that runs march tests at full speed.

:::tip[Example: Picking the pattern for the fault]
A board fails a memory test, and the engineer wants to know why. Walking ones on the data bus passes, so no data lines are stuck or shorted. An address-as-data test fails: two addresses read back each other's values. That means an address line is stuck or shorted, which the schematic and an X-ray of the solder joint confirm.

```mermaid
flowchart TD
  F["Memory test fails"] --> W{"Walking ones<br/>and zeros pass?"}
  W -- no --> DL["Data line stuck or shorted"]
  W -- yes --> A{"Address-as-data passes?"}
  A -- no --> AL["Address line fault"]
  A -- yes --> M["March tests and checkerboard<br/>for cell faults"]
```
:::

### 3.9 Kinds of ECC

| | On-die ECC | Sideband or system ECC |
|---|---|---|
| Where | Inside the DRAM | Controller |
| Fixes | Single-bit errors in the array | Array **and** bus errors |
| Visible to you | Often not | Yes, counted and located |

Most system ECC is **SECDED**: it corrects one bit and detects two. Three or more can slip through or be "corrected" wrongly.

:::tip[Example: ECC counts as a health signal]
A server fleet logs corrected ECC errors. One server shows a steady rise in corrected errors, always on the same DIMM and the same rank. Nothing has crashed, because SECDED fixes single-bit errors. The DIMM is replaced before a second bit fails in the same word, which SECDED could only detect, not fix.

```mermaid
flowchart LR
  E["Memory word read"] --> D{"How many bad bits?"}
  D -- "1" --> C["Corrected: count it"]
  D -- "2" --> U["Detected, not fixed:<br/>machine check"]
  D -- "3 or more" --> S["May go unnoticed"]
  C --> TR["Rising count on one DIMM:<br/>replace it early"]
```
:::

## 4. How a validation engineer uses it

1. **Bring-up:** clocks and power, access to the training firmware, train at low speed, simple data test, then raise the speed.
2. **Functional:** all addresses, sizes, masks, power states, refresh modes, error injection.
3. **Margin:** shift timing and voltage away from the trained point until errors appear, on each lane and corner.
4. **Performance:** bandwidth and latency for each pattern against the model.
5. **Stress:** worst patterns, hot, for days, with the processor at full power.

**Scenario: one HBM stack is 20% slow (illustrative)**

| Step | Result | Meaning |
|---|---|---|
| Run the same traffic on every stack | Only stack 3 is slow | Not the workload |
| Read its clock and training result | Same speed as the others | Not a lower rate |
| Read controller counters | Twice as many refreshes | Lost time is refresh |
| Read stack temperature | 12°C hotter, over the double-refresh limit | Cause of the refresh rate |
| Improve cooling on that stack | Bandwidth returns | Confirmed |
| Check the assembly | Poor thermal contact at that corner | Root cause |

If the counters had matched, the next checks would be address mapping (is traffic spread evenly?) and ECC retries.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | Steps |
|---|---|---|
| Training fails on one byte lane | Routing, solder, wrong delay range | Read the eye per bit, lower the speed, swap the module |
| Training fails everywhere | Clock, Vref, supply, reset order | Scope the basics, compare with a good board |
| Errors on one data pin | Lane fault | PRBS on the bus; for HBM, try lane repair |
| Errors in one row or its neighbours | Weak cells, row hammer | Repeat with and without heavy activity nearby |
| Errors only hot | Retention, or trained point drifted | Double the refresh rate; separately, retrain hot |
| Errors only at full speed | Signal integrity, supply noise | Margin test, change one timing at a time |
| Errors only under load | Supply droop, simultaneous switching | Scope the supply, change the data pattern |
| Bandwidth low, no errors | Conflicts, extra refresh, uneven channels | Controller counters |
| Random hang | Lost request, queue deadlock, refresh starvation | Dump queue state |
| Correctable errors slowly rise | A cell or lane is wearing out | Track by address, plan repair or replacement |

**Two clean experiments** that separate storage from interface:
- **Change the refresh rate only.** If errors follow, the array is losing charge.
- **Change the bus speed only.** If errors follow, it's the interface.

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Bank | Independent array with its own row buffer |
| Bank group | Set of banks sharing some wiring |
| Row buffer | Holds the open row |
| Rank | Set of chips that answer together |
| Channel | Independent path with its own commands |
| Pseudo channel | Half of an HBM channel, with shared commands |
| Page policy | Whether to leave a row open after use |
| Strobe (DQS) | Clock sent along with the data |
| Vref | Threshold between 0 and 1 |
| Write leveling | Aligns the write strobe with the clock |
| Read gate | Window in which the PHY expects the strobe |
| tREFI, tRFC | Refresh interval and refresh duration |
| Retention | How long a cell keeps its charge |
| Row hammer | Repeated opening of a row disturbs its neighbours |
| TSV | Vertical connection through a die |
| Interposer | Silicon layer that joins dies side by side |
| Microbump | Tiny solder joint between dies |
| Lane repair | Moving a signal to a spare lane |
| MBIST | Memory built-in self-test |
| March test | Ordered read and write sequence over all addresses |
| SECDED | Corrects one bit, detects two |
| Scrubbing | Reading and correcting memory in the background |
| Vmin | Lowest working voltage |
| CoWoS | TSMC packaging that puts HBM beside logic |

## 7. Hands-on practice

I ran both programs. They need only standard Python.

- [ ] **Exercise 1: see row conflicts cost time** (30 minutes)
  1. Run the code. Average latency is 17 ns for one row and 45 ns for two rows in one bank.
  2. Note that random traffic is just as slow here: almost every access is a conflict.
  3. Add a closed-page policy (always precharge after use). Random traffic becomes faster, and the single-row case slower. Explain why.
  4. Add a refresh that blocks everything for 300 ns every 3,900 ns. Compare the average with the maximum.

```python
import random

T_RCD, T_RP, T_CL, BURST = 14, 14, 14, 3          # ns, round numbers for teaching
BANKS, ROWS = 16, 4096


def average_latency(accesses):
    """One request at a time, open-page policy. Real controllers reorder and overlap."""
    open_row, total, kinds = {}, 0, {"hit": 0, "miss": 0, "conflict": 0}
    for bank, row in accesses:
        if open_row.get(bank) == row:
            kind, cost = "hit", T_CL + BURST
        elif bank not in open_row:
            kind, cost = "miss", T_RCD + T_CL + BURST
        else:
            kind, cost = "conflict", T_RP + T_RCD + T_CL + BURST
        open_row[bank] = row
        kinds[kind] += 1
        total += cost
    return total / len(accesses), kinds


random.seed(1)
n = 10000
patterns = {
    "same row, one bank": [(0, 7)] * n,
    "random":             [(random.randrange(BANKS), random.randrange(ROWS)) for _ in range(n)],
    "two rows, one bank": [(0, i % 2) for i in range(n)],
}
for name, accesses in patterns.items():
    avg, kinds = average_latency(accesses)
    print(f"{name:20s} {avg:5.1f} ns  {kinds}")
```

- [ ] **Exercise 2: find faults with March C−** (30 minutes)
  1. Run the code. It finds a stuck cell and both directions of coupling.
  2. Replace the list with a simple test: write all 0, read all 0, write all 1, read all 1. Now "5 disturbs 20" escapes, because cell 20 is overwritten before anyone reads it. Explain why the read-then-write order of March C− catches it.
  3. Add a retention fault: a cell that drops to 0 after 500 operations. March C− may miss it. What would you add?

```python
import random

SIZE = 64


class FaultyMemory:
    def __init__(self, stuck=None, coupling=None):
        self.cells = [random.randrange(2) for _ in range(SIZE)]
        self.stuck = stuck                        # (address, value)
        self.coupling = coupling                  # (aggressor, victim): a 0->1 write flips the victim

    def write(self, addr, value):
        rising = self.cells[addr] == 0 and value == 1
        self.cells[addr] = value
        if self.coupling and rising and addr == self.coupling[0]:
            self.cells[self.coupling[1]] ^= 1
        if self.stuck:
            self.cells[self.stuck[0]] = self.stuck[1]

    def read(self, addr):
        return self.cells[addr]


UP, DOWN = range(SIZE), range(SIZE - 1, -1, -1)
MARCH_C_MINUS = [
    (UP, None, 0), (UP, 0, 1), (UP, 1, 0),
    (DOWN, 0, 1), (DOWN, 1, 0), (UP, 0, None),
]


def march(mem):
    failures = set()
    for order, expect, write in MARCH_C_MINUS:
        for addr in order:
            if expect is not None and mem.read(addr) != expect:
                failures.add(addr)
            if write is not None:
                mem.write(addr, write)
    return sorted(failures)


print("good memory:    ", march(FaultyMemory()))
print("cell 9 stuck 1: ", march(FaultyMemory(stuck=(9, 1))))
print("5 disturbs 20:  ", march(FaultyMemory(coupling=(5, 20))))
print("20 disturbs 5:  ", march(FaultyMemory(coupling=(20, 5))))
```

- [ ] **Exercise 3: measure your own machine** (20 minutes)
  1. In Python, sum a large NumPy array in order, then in random order using a shuffled index.
  2. Compare the times. Cache misses and row conflicts both contribute, so don't credit it all to DRAM.

## 8. Interview questions

### Theory

**1. Why does DRAM need refresh, and what does it cost?**
Charge leaks from the capacitor. Each refresh rewrites rows, and the bank can't serve requests for tRFC. The cost is lost bandwidth and, more importantly, long waits for unlucky requests.

**2. Explain a row conflict.**
The bank has a different row open. The controller must precharge, activate the new row and then read: tRP + tRCD + CL. It can cost two to three times a row hit.

**3. What does DDR5 change that matters for validation?**
Two subchannels mean two independent command streams to test. Burst length 16 changes the data patterns. On-die ECC hides array errors. Power management moves onto the module, so there is a new supply to check. Equalization in the DRAM adds more training.

**4. How does HBM get so much bandwidth at a lower pin rate?**
Width. It uses 1,024 or 2,048 data pins, which is possible because the interposer allows very fine, short wires. Short wires also need less energy per bit.

**5. What does memory training do?**
It adjusts delay and reference voltage so that each group of signals is sampled in the centre of its eye. It corrects for differences in board, package and silicon.

**6. How do on-die ECC and system ECC differ?**
On-die ECC fixes single-bit array errors inside the DRAM and often doesn't report them. System ECC also covers the bus and gives you counts. Relying only on the second can hide a DRAM that is already correcting heavily.

**7. What is Vmin, and why does it matter on a large chip?**
It's the lowest voltage at which all SRAM cells work. More cells means a weaker worst cell, so large chips have higher Vmin. That limits how much power you can save.

**8. What is row hammer?**
Opening one row many times disturbs charge in nearby rows and can flip bits. Newer standards count activations and refresh the neighbours. Test it by hammering at the maximum legal rate, then checking the neighbours.

**9. How do you calculate peak HBM bandwidth, and why don't you reach it?**
Width × pin rate ÷ 8. For HBM2E, 1,024 × 3.6 ÷ 8 is about 460 GB/s. You lose some to refresh, row conflicts, read/write turnarounds and uneven channel use.

### Scenario

**10. Errors appear only at high temperature, on one byte lane. What do you check first?**
One byte lane points to the **interface**, not the array, because leaking cells would spread across all lanes. I'd retrain at high temperature. If the errors go, the trained point had drifted. Then margin that lane against its neighbours, hot and cold, and check its strobe, routing and local supply. Changing the refresh rate alone should make no difference, which confirms it isn't retention.

**11. Bandwidth is 20% under target on one HBM stack. Controller or stack?**
Run identical traffic on all stacks and compare counters. More refreshes points to stack temperature. More conflicts points to address mapping. Retries point to link errors. Then, if the design allows it, map the slow traffic to another controller: if the slowness follows the traffic, it isn't the stack. You can't swap a stack, so compare the same position on several parts.

**12. Build a traffic pattern for worst-case latency, and prove that it worked.**
Use the address map to alternate rows in one bank, mix writes to force turnarounds, fill the queues from several masters, and run long enough to meet refresh. Prove it with counters for conflicts, turnarounds and refresh stalls, plus the latency histogram. Then compare the maximum with a hand-calculated bound. If the measured maximum is far below the bound, the pattern missed something.

**13. A single-bit error appears once every few hours.**
Log address, bit, data, temperature and time. Same cell each time means a weak cell. Same pin at different addresses means the interface. Different places at a steady rate could be soft errors from radiation. Raise the rate with heat, patterns and margin, and check that the test program itself isn't at fault.

**14. The memory passes every pattern test, but a real AI workload shows corrupted results.**
Real workloads mix heavy compute power noise with memory traffic. Run the patterns while the processor is at full load. Check the whole path, not only the DRAM: caches, fabric and the compute units can corrupt data too. Add end-to-end checksums to find where the data changes.

**15. Training passes, but margin is half of what the last stepping had.**
Compare settings and per-lane eyes between steppings on the same board. If all lanes lost margin, look at clock, supply and PHY settings. If some did, look at routing or package. Check that the firmware is the same. Report it even though tests pass, because margin loss becomes field failures.

**16. How would you explain JEDEC compliance work in two minutes?**
Structure: which limits, how they were checked, at which corners, and one finding. For example: "Assertions checked each timing in simulation. On silicon, we stressed the limits with worst-case traffic and checked counters and data." Use only details from the real work.

## 9. Self-check quiz

1. Which three timings add up in a row conflict?
2. How many subchannels does a DDR5 module have?
3. What is the peak bandwidth of a 1,024-bit stack at 6.4 Gb/s per pin?
4. Doubling the refresh rate removes the errors. What kind of fault is it?
5. Which ECC can hide errors from you?
6. What does tFAW protect?
7. Why does refresh double at high temperature?
8. An error is always on data pin 5, at any address. Array or interface?
9. What does a march test find that a simple write-then-read doesn't?
10. Why can't you probe an HBM interface?

<details>
<summary>Answers</summary>

1. tRP, tRCD and CL.
2. Two.
3. About 819 GB/s.
4. Retention.
5. On-die ECC.
6. The DRAM's internal supply, by limiting how fast rows open.
7. Cells leak faster when hot.
8. Interface.
9. Coupling between cells, because it reads each cell just before writing it, in both directions and with both values.
10. The wires are inside the package and the bumps are only 20 to 25 µm wide.

</details>

## 10. Resources

- [HBM3 compared with HBM2E](https://www.synopsys.com/designware-ip/technical-bulletin/hbm3-ip-dwtb.html), Synopsys. Free and short. Read this first, given the HBM2e background.
- [DDR5 features](https://www.synopsys.com/designware-ip/technical-bulletin/ddr5-features.html), Synopsys. Free.
- [HBM assembly and test](https://semiengineering.com/hbm-becomes-testbed-for-3d-assembly-yield/), Semiconductor Engineering. Free.
- [DRAM lecture slides](https://www.cse.iitk.ac.in/users/biswap/CS698Y/lectures/L16.pdf), IIT Kanpur. Free PDF.
- JEDEC standards: DDR5 is JESD79-5, HBM3 is JESD238 and HBM4 is JESD270-4. JEDEC sells or restricts some of them, so check with your employer.
- *Memory Systems: Cache, DRAM, Disk*, Jacob, Ng and Wang. The standard book, older than DDR5. From memory.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
