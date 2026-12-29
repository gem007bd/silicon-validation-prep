---
title: "T02 \u2014 SoC architecture"
description: "Cores, interconnect/fabric, IP blocks, clocks, resets, power domains, AXI, chiplets & multi-die, mixed-signal blocks, physical design & speed paths"
sidebar:
  label: "T02 SoC architecture"
  order: 2
---

:::note[What this guide covers]
Cores, interconnect/fabric, IP blocks, clocks, resets, power domains, AXI, chiplets & multi-die, mixed-signal blocks, physical design & speed paths

Practice with the [T02 interview questions](../../questions/t02-soc-architecture/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 hours in all.** First sitting: sections 1 and 3.0 to 3.5 (blocks, fabric, AXI, clocks and resets). Second: the rest of section 3, and section 5. Third: the questions and one exercise. AXI comes up most, so know it best.

1. **An SoC is a set of IP blocks joined by a fabric.** Cores, accelerators, memory controllers and I/O all send reads and writes to addresses.
2. **AXI has five channels:** AW, W, B for writes; AR, R for reads. A transfer happens when VALID and READY are both high on a clock edge.
3. **A source must never wait for READY before raising VALID.** READY may wait for VALID.
4. **AXI bursts can't cross a 4 KB boundary,** and transactions with the same ID stay in order ([Arm AXI spec](https://documentation-service.arm.com/static/64256e84314e245d086bc88f)).
5. **SLVERR:** the access reached the target, and the target refused it. **DECERR:** nothing lives at that address.
6. **Clock crossings need synchronizers.** Two flops for one bit; an async FIFO or a handshake for many bits.
7. **Power domains need three helpers:** isolation cells, level shifters and retention registers.
8. **Setup limits speed; hold doesn't depend on speed.** The slowest path sets the maximum frequency.
9. **Chiplets move bugs into places you can't probe.** Test each die first, then rely on built-in test, margin data and spare lanes.
10. **For any hang, ask which transaction is outstanding, who owes the next step, and whether that block has clock, reset and power.**

## 2. Why it matters

**9 of 21 jobs** name at least one topic in this guide: #2, 8, 10, 11, 12, 16, 17, 19 and 20.

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| SoC architecture | #8, 10, 16 |
| On-chip interconnect and coherent fabric | #10, 16, and probably 19 |
| Clocks, resets and power domains | #2, 17, 19 |
| Physical design, timing and speed paths | #2, 11, 20 |
| ARM architecture; SMMU | #10, 12; #10 |
| Chiplets and multi-die | #17, 19 |
| Mixed-signal blocks | #17 |

AXI itself isn't named in any of the job summaries. It still matters: Google #10 and Etched #16 ask for interconnect knowledge, and AXI is the way to show it.

## 3. Core concepts

### 3.0 The basics in plain words

- **SoC** means system on chip: what used to be a whole board, on one piece of silicon.
- **An IP block** is a reusable part with one job, such as a PCIe controller.
- **The fabric** is the road network between blocks. A block doesn't know where the memory is. It sends out an address, and the fabric delivers the request.
- **The address map** is the postal code list. Each range belongs to memory or to the registers of one block.
- **A clock domain** is the set of flops that share a clock. **A power domain** is the set of blocks that switch on and off together. **A reset domain** is the set that resets together.
- **Most SoC bugs live at borders:** between two blocks, two clocks, two supplies or two teams.

### 3.1 The map of a chip

```
   CPU cores      GPU / AI cores     Display, DMA, video
       │                │                   │
       │                │                 SMMU (address translation)
 ══════╪════════════════╪═══════════════════╪══════════  main fabric
       │                │                   │
  Shared cache     Memory controllers    PCIe, die-to-die
                        │
                    DDR / HBM
 ─────────────── slow bus: UART, SPI, I2C, GPIO, timers ───────────────
 Always-on: power manager, clocks and PLLs, reset control, fuses, JTAG
```

*Simplified. Real chips have several fabrics, and separate paths for debug and register access.*

**Two kinds of traffic:** software uses **control** accesses to registers, which are small and must stay in order. Engines move **data** in large bursts, where bandwidth matters.

:::tip[Example: Walking the address map]
The first test on a new SoC reads the ID register of every block in the address map. All blocks answer except one, which returns an error response. The block's clock was still gated by default, so nothing was there to answer. Enabling its clock in the clock controller makes it answer. One small register read per block checks the map, the clocks and the fabric routing at once.

```mermaid
flowchart LR
  CPU["CPU"] -- "control: small ordered register reads" --> F["Fabric"]
  DMA["DMA engine"] -- "data: large bursts" --> F
  F --> A["Block A<br/>ID ok"]
  F --> B["Block B<br/>ID ok"]
  F --> C["Block C<br/>error response:<br/>clock gated"]
  F --> MEM["Memory"]
```
:::

### 3.2 The fabric

| Shape | Idea | Limit |
|---|---|---|
| Shared bus | One transfer at a time | Doesn't scale |
| Crossbar | Every source can reach every target at once | Wiring grows quickly |
| Mesh or ring network | Packets hop between routers | Latency depends on distance |

- **Arbitration** decides who goes next when two sources want one target. **Quality of service (QoS)** gives urgent traffic, such as display, a higher priority.
- **Backpressure:** when a target is full, everything behind it waits. One slow block can stall others that never talk to it.
- **A coherent fabric** also keeps caches in agreement, by tracking or asking who holds each line. See [T01](../../topics/t01-computer-architecture/) for MESI.

:::tip[Example: The display that flickers under load]
The screen flickers only while a large DMA copy runs. The display engine reads pixels from memory at a fixed rate and must never run dry. With plain round-robin arbitration, the DMA engine's long bursts delay the display's requests, and its buffer underflows. Giving the display a higher QoS priority at the arbiter stops the flicker without slowing the copy much.

```mermaid
flowchart LR
  DMA["DMA engine<br/>long bursts"] --> ARB["Arbiter<br/>with QoS"]
  GPU["GPU"] --> ARB
  DIS["Display engine<br/>needs a steady rate"] -- "high priority" --> ARB
  ARB --> MC["Memory controller"]
```
:::

### 3.3 AXI in one page

```
 Manager (was "master")                         Subordinate (was "slave")
   AW: write address, length, ID   ───────────>
   W : write data, WLAST on last   ───────────>
   B : write response              <───────────
   AR: read address, length, ID    ───────────>
   R : read data + response, RLAST <───────────
```

**The handshake**

```
 clk     _/‾\_/‾\_/‾\_/‾\_/‾\_
 VALID   ____/‾‾‾‾‾‾‾‾‾‾‾\____     once high, stays high until accepted
 DATA    ----<     D0     >---     and must not change
 READY   ____________/‾‾‾\____     may come before, with or after VALID
                       ^ transfer happens on this clock edge
```

**Rules worth knowing by heart**

| Rule | Why |
|---|---|
| VALID can't wait for READY | If both sides wait, nothing moves |
| The write response comes after the last data beat is accepted. AXI4 also requires the address to be accepted first ([Arm community](https://community.arm.com/developer/ip-products/system/f/soc-design-forum/44318/axi3-write-response-dependencies)) | The manager may treat B as "done" |
| No burst crosses a 4 KB boundary | Keeps a burst inside one target |
| Same ID stays in order; different IDs may be reordered | Lets fast targets answer first |
| AWLEN and ARLEN hold beats minus one. AXI4 allows [up to 256 beats](https://cis.upenn.edu/~cis5710/current/slides/13_axi.pdf) | A classic off-by-one |
| Every beat is completed, even after an error | An early stop would hang the bus |

**Outstanding transactions** are requests sent but not yet answered. They hide latency: with 64-byte reads and 500 ns latency, one at a time gives 128 MB/s, and 32 at a time gives about 4 GB/s. Too few outstanding reads is a common cause of low bandwidth.

**The AMBA family:** APB for simple registers, AXI-Lite for registers without bursts, AXI for data, AXI-Stream for data with no addresses, ACE and CHI for coherent traffic.

:::tip[Example: A handshake that deadlocks]
A new IP block hangs the bus on its first write. A bus monitor shows `AWVALID` and `AWREADY` both low forever. The block was designed to wait for `READY` before raising `VALID`, and the interconnect waits for `VALID` before raising `READY`. AXI forbids exactly this: a source must not wait for `READY` before asserting `VALID`. Changing the block to raise `VALID` as soon as it has an address fixes the hang.

```mermaid
sequenceDiagram
  participant M as Manager (new block)
  participant S as Subordinate (interconnect)
  Note over M,S: Wrong: each side waits for the other
  M--xS: waits for AWREADY before AWVALID
  S--xM: waits for AWVALID before AWREADY
  Note over M,S: Right: VALID first, transfer on the edge where both are high
  M->>S: AWVALID = 1 with address
  S->>M: AWREADY = 1
```
:::

### 3.4 Clocks and clock crossings

A **PLL** multiplies a slow, clean reference into fast clocks. Dividers and muxes then make the clock for each domain. **Clock gating** stops the clock of idle blocks to save power.

**Metastability:** if data changes just as a flop samples it, the output can hover before it settles. You can't remove the risk, but you can give it time to settle:

`MTBF = e^(t / τ) / (T0 × f_clock × f_data)`, where t is the settling time available ([UBC lecture](https://people.ece.ubc.ca/edc/7660.jan2018/lec11.pdf)).

Because t is in the exponent, one more flop changes seconds into longer than the age of the universe (Exercise 3).

| Crossing | Use |
|---|---|
| One slow-changing bit | Two-flop synchronizer |
| A short pulse | Turn it into a level or toggle first |
| A counter or pointer | Gray code, so only one bit changes per step |
| A data word | Async FIFO, or a request and acknowledge handshake |

**Never put a synchronizer on each bit of a bus.** The bits can arrive on different cycles, and you read a value that never existed.

:::tip[Example: A counter that crosses clocks badly]
A timestamp counter runs in one clock domain and is read from another. Now and then software reads a value far too large. All 32 bits were passed through ordinary two-flop synchronizers, so when several bits change at once, some arrive one cycle before the others. The error shows up more when the two clocks are close in frequency. Sending the count as Gray code, where only one bit changes per step, removes the bad reads.

```mermaid
flowchart LR
  subgraph A["Clock domain A"]
    CNT["Binary counter<br/>0111 to 1000: 4 bits change"]
  end
  subgraph B["Clock domain B"]
    SYNC["Two-flop synchronizer per bit"] --> R["Reader sees a mix<br/>such as 1111"]
  end
  CNT --> SYNC
  G["Fix: Gray code<br/>one bit changes per step"] -.-> SYNC
```
:::

### 3.5 Resets

Reset asserts at once and releases on a clock edge, through a synchronizer in each domain. The order matters, and [T04](../../topics/t04-bringup-and-debug/) covers it with the power-on sequence. At SoC level, add two questions:

- **What happens to traffic in flight?** If one block resets while the fabric waits for its answer, the fabric hangs. Blocks should be drained or isolated first.
- **What survives?** A warm reset may keep memory, sticky error registers and power settings that a cold reset clears. That is why some bugs appear only after one kind of reset.

:::tip[Example: Resetting a block with traffic in flight]
Resetting the network block while it is busy hangs the whole chip. The fabric had sent the block a read, and the block lost the request in reset, so the fabric waits for a response that never comes. The driver now stops new traffic, waits for outstanding requests to finish, and only then asserts reset. Some fabrics also have a "drain" or "quiesce" bit for this.

```mermaid
sequenceDiagram
  participant SW as Driver
  participant F as Fabric
  participant N as Network block
  F->>N: read request
  SW->>N: assert reset (too early)
  Note over F,N: The request is lost and the fabric waits forever
  Note over SW,N: Fix: stop traffic, drain, then reset
  SW->>F: block new requests to N
  F-->>SW: outstanding count = 0
  SW->>N: assert reset
```
:::

### 3.6 Power domains

| Helper | What it does | If it's wrong |
|---|---|---|
| Isolation cell | Holds outputs of an off domain at a safe 0 or 1 | The live domain sees garbage |
| Level shifter | Converts a signal between voltages | Weak or wrong logic levels |
| Retention register | Keeps state on a small always-on supply | State is lost after wake |
| Power switch | Connects the domain to its rail | Inrush current if it closes too fast |

**Power-down order:** stop traffic, stop the clock, isolate, save state, switch off. **Power-up reverses it:** switch on, wait for power good, reset, restore state, remove isolation, start the clock and traffic. *The exact order varies between designs.*

The power intent is written in a separate file (**UPF**, IEEE 1801), so ordinary RTL simulation doesn't show these bugs. Power-aware simulation does.

:::tip[Example: A spurious interrupt on power-down]
Every time the GPU power domain turns off, the CPU gets one unexplained interrupt. The GPU's interrupt line crosses into the always-on domain, and its isolation cell was enabled one cycle after the power started to drop. For that cycle the line floated and looked like a pulse. Enabling isolation before removing power, as the sequence requires, removes the interrupt.

```mermaid
flowchart LR
  G["GPU domain<br/>switchable"] -- "interrupt line" --> ISO["Isolation cell<br/>holds a safe 0"] --> AON["Always-on domain"]
  S1["1. Enable isolation"] --> S2["2. Save state"] --> S3["3. Remove power"]
```
:::

### 3.7 Arm and the SMMU

- **Exception levels** are Arm's privilege levels. Applications usually run at EL0, the OS at EL1, a hypervisor at EL2 and firmware at EL3 ([Arm](https://documentation-service.arm.com/static/67ac57fb091bfc3e0a9479cc)). Secure and non-secure worlds are separate from this.
- **Memory ordering is weak.** Another observer can see your writes in a different order unless you add a barrier. `DMB` orders accesses, `DSB` waits until they complete, and `ISB` flushes the instruction pipeline ([summary](https://devblogs.microsoft.com/oldnewthing/20220812-00/?p=106968/)). A driver that works on x86 can fail on Arm for this reason.
- **The interrupt controller** is the GIC. Devices can also raise interrupts by writing to memory (MSI).

**The SMMU** is an MMU for devices. A device sends DMA to a virtual address, and the SMMU translates and checks it.

```
 Device ── StreamID + address ──> SMMU ──> stage 1 (set by the OS) ──> stage 2 (set by the hypervisor) ──> memory
                                   └─ no valid mapping: record an event, then abort or stall
```

- The **StreamID** says which device is asking, and picks the page tables.
- Either stage can be used alone ([SMMUv3 introduction](https://smmu-docs.pages.dev/ch02)).
- Faults are recorded in the **event queue**, and the transaction is terminated or stalled ([Arm SMMUv3 spec, copy](https://kib.kiev.ua/x86docs/ARM/SMMU/IHI_0070_A_SMMUv3.pdf)).
- **In debug, read the event queue first.** It names the StreamID, the address and the kind of fault. On x86 the same job is done by Intel VT-d or AMD-Vi.

:::tip[Example: A DMA blocked by the SMMU]
A network card's DMA writes fail and the driver times out. The SMMU event queue shows a translation fault for the card's StreamID at the buffer's address. The driver had allocated the buffer but never mapped it for that device. After the mapping is added the DMA works. If the fault shows an unexpected StreamID instead, the routing or firmware tables are wrong, not the driver.

```mermaid
flowchart LR
  DEV["Device DMA<br/>with StreamID"] --> SMMU["SMMU"]
  SMMU --> CT{"Context for<br/>this StreamID?"}
  CT --> PT{"Page mapped?"}
  PT -- yes --> MEM["Memory"]
  PT -- no --> EQ["Event queue:<br/>translation fault"]
```
:::

### 3.8 Chiplets and multi-die

**Why split a chip?** Small dies yield better, big designs exceed the largest printable die, and each part can use the process that suits it.

| Package | Connection | Note |
|---|---|---|
| Ordinary substrate (2D) | Package wiring | Cheapest, lowest density |
| Interposer or bridge (2.5D) | Silicon wiring under or between dies | Used to place HBM beside a GPU |
| Stacked (3D) | Dies on top of each other | Densest, hardest to cool |

**A real example:** Intel's Data Center GPU Max is built from separate compute, L2 cache, base, HBM and Xe Link tiles. The two-stack version joins the stacks with an EMIB bridge ([Intel](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-data-center-gpu-max-series-overview.html?wapkw=XMX)). It's a good public example to discuss.

**What changes for validation**

- **Known good die:** one bad die can scrap the whole package, so each is tested before assembly.
- **No probe points:** you depend on built-in pattern tests, margin readings and error counters.
- **Repair:** UCIe for advanced packages has up to 8 spare pins per direction, and failed lanes are rerouted to them ([Synopsys](https://synopsys.com/articles/kgd-ucie-ip-article.html)). Log how many spares each unit has used.
- **Heat:** one die warms its neighbour, so test them together.
- **More combinations:** die revisions, vendors and firmware can be mixed.

See [T09](../../topics/t09-high-speed-interfaces/) for UCIe itself.

:::tip[Example: One die-to-die link fails at cold]
A package with four chiplets boots fine at room temperature, but at −10 °C one die-to-die link fails to train. Lane margining shows one lane with a much smaller eye than the rest, on all cold parts from one package lot. Failure analysis finds a weak bump connection on that lane. The test plan now margins every die-to-die lane at cold, not only the whole link.

```mermaid
flowchart LR
  C0["Chiplet 0"] <-- "D2D link: all lanes ok" --> C1["Chiplet 1"]
  C1 <-- "D2D link: lane 5 low margin at cold" --> C2["Chiplet 2"]
  C2 <-- "D2D link ok" --> C3["Chiplet 3"]
```
:::

### 3.9 Mixed-signal blocks

These are part analog, part digital: PLLs, SerDes and memory PHYs, voltage regulators, ADCs, DACs and temperature sensors.

- They vary with process, voltage and temperature, so most have **trim** or **calibration** codes, set at test or at start-up.
- **Read the code, not just the pass bit.** A code at the end of its range means the loop ran out of room.
- Digital simulation replaces them with simple models. First silicon is often the first real test.
- Digital noise reaches analog circuits through shared supplies and the substrate. If a PLL jitters only when the cores are busy, think of that.

:::tip[Example: A calibration code at the edge]
A PLL reports "locked" on every part, so the test passes. The engineer also logs its calibration code. On most parts it sits around 15 of a 0 to 31 range, but on a few hot, slow parts it reads 30 or 31. Those parts have almost no room left, so a little more heat or ageing could break lock. The parts are flagged, and the design team adjusts the trim range for the next stepping.

```mermaid
flowchart LR
  R["Trim range 0 to 31"] --> N["Typical parts: about 15<br/>plenty of room"]
  R --> E["Hot, slow parts: 30 or 31<br/>almost no room"]
  E --> ACT["Flag now<br/>before they fail"]
```
:::

### 3.10 Physical design, timing and speed paths

**The two checks on every path between flops**

```
 Setup:  clock-to-Q + logic delay + setup time  ≤  clock period + skew
 Hold:   clock-to-Q + logic delay               ≥  hold time + skew       (no period in it)
```

*Here skew = capture clock arrival minus launch clock arrival.*

- **A speed path** is a path that limits frequency on real silicon. It may not be the one timing analysis predicted, because of local droop, crosstalk or process variation.
- **Finding one:** find the highest passing frequency for a failing test. Then change the clock phase of one domain at a time, or shrink a single cycle, to learn where and when it fails.
- **Then localize it:** scan dumps show the wrong flop. **LADA** scans a laser across the back of the chip to speed up or slow down transistors until the failure changes. An Intel paper describes both steps, and says one failure can take hours to weeks to isolate ([Kaiss and Kalechstain](https://cs.utexas.edu/~hunt/FMCAD/FMCAD14/proceedings/23_kaiss.pdf)).
- **Fixes:** more voltage or lower frequency now, faster cells or a shorter path in the next revision. For how failures move with voltage, frequency and temperature, see the table in [T04](../../topics/t04-bringup-and-debug/).

:::tip[Example: A speed path that timing analysis missed]
Static timing analysis predicted 2.4 GHz, but one part fails above 2.1 GHz. The team finds the highest passing frequency, then stretches single clock cycles on the tester to see which cycle fails. The failing cycle points to a path through a multiplier near a busy area of the die, where local supply droop slows the gates. Timing analysis had not modelled that droop, so the margin was smaller than it looked.

```mermaid
flowchart LR
  A["Raise frequency<br/>until it fails"] --> B["Stretch one cycle<br/>at a time"] --> C["Find the failing cycle<br/>and path"] --> D["Compare with<br/>timing reports"] --> E["Cause: local droop<br/>near the multiplier"]
```
:::

## 4. How a validation engineer uses it

| Situation | The architecture knowledge you use |
|---|---|
| Writing a test plan | List every master, target, clock crossing and power state, then test the borders |
| First register read fails | Is the block powered, clocked, out of reset and at that address? |
| System hang | Which transactions are outstanding, and where did each stop? |
| Low bandwidth | Outstanding count, burst size, arbitration, memory page hits |
| Fails only after idle | Power-gating sequence, retention, clock restart |

**Scenario: hang after the display engine wakes (illustrative)**

1. **Symptom:** about 1 resume in 300, the screen stays black and the driver times out reading a display register.
2. **Is the block alive?** Power good is set and the PLL is locked. The reset status bit shows it is released.
3. **What is outstanding?** The fabric debug register shows one read to the display block, address accepted and no data returned.
4. **Who owes the next step?** The display block. Its bus clock is running, but its internal state shows a request sent to its pixel-clock side with no reply.
5. **Compare good and bad resumes:** in bad ones, the first register read arrives while the pixel clock is still switching from the bypass source to the PLL.
6. **Hypothesis:** a request pulse was lost at the clock crossing while the clock was stopped.
7. **Prove it:** a delay before the first access gives 0 failures in 3,000 resumes. A forced early access fails far more often.
8. **Close it:** the driver polls a clock-ready bit as a workaround. The fix is a handshake that holds the request until it is seen. The new test sweeps access time against the clock switch.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| Register read returns all ones or an error | Wrong address, block off, in reset or not clocked, security setting | Address map, then power, clock and reset status |
| Read of one block hangs the whole chip | Target never answers and there is no timeout | Fabric outstanding-transaction registers over JTAG |
| Write is accepted, data is wrong | Byte enables, wrong burst type, endianness, stale cache | Read back through another path |
| DMA fails, CPU access works | SMMU mapping, missing cache flush, address width | SMMU event queue, then physical address |
| Data is wrong very rarely | Clock crossing, weak memory ordering | Vary clock ratios; add a barrier and see |
| Fails after sleep only | Retention, isolation, reset order | Dump registers before and after, and compare |
| Block B fails when block A is busy | Shared queue, shared rail, thermal coupling | Same traffic at higher voltage; same power with no traffic |
| Fails above one frequency on a few parts | Speed path | V/F sweep, then clock shrink by domain |
| PLL won't lock, or drifts | Reference, supply noise, trim | Probe reference and rail, read the calibration code |
| Die-to-die link has errors when hot | Marginal lane, package stress | Per-lane margin, spare lanes used, both dies' temperatures |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| IP block | Reusable design unit with one function |
| Fabric, NoC | The network that joins blocks on a chip |
| Address map | Which block owns each address range |
| Manager, subordinate | AXI side that starts, side that responds |
| Beat | One data transfer in a burst |
| Outstanding | Sent but not yet answered |
| Backpressure | Refusing new work because a queue is full |
| QoS | Priority rules for traffic |
| CDC | Clock-domain crossing |
| Synchronizer | Flops in series that let a signal settle |
| Gray code | Counting in which one bit changes per step |
| Isolation | Holding the outputs of an unpowered block at a safe value |
| Retention | Keeping state while the main supply is off |
| UPF | File format that describes power intent |
| EL0 to EL3 | Arm privilege levels |
| SMMU | Address translation and protection for devices |
| StreamID | Tag that identifies the device to the SMMU |
| Interposer | Silicon layer that wires dies together |
| EMIB | Intel's small silicon bridge between dies |
| Known good die | Die tested before packaging |
| Trim | Stored code that corrects an analog circuit |
| Slack | Time left over on a path; negative means failure |
| Skew | Difference in clock arrival between two flops |
| Speed path | Path that limits frequency on silicon |
| LADA | Laser method for locating a speed path |

## 7. Hands-on practice

All three use Python only. I ran them on Python 3.13.

- [ ] **Exercise 1: find out why an AXI write hangs** (40 minutes)
  1. Save as `axi_check.py` and run it. It says ID 2 is stuck, with 1 of 2 beats accepted and WREADY low.
  2. Change `WREADY` to 1 and `WVALID` to 0 in the last state. The suspect moves from the subordinate to the manager.
  3. Add the line `107 W  last=1` after `106`, and keep `WVALID` at 0. Now the subordinate owes a response.
  4. Change the first address to `0x1FF0` and check that the 4 KB rule fires.
  5. Extend it: report the longest time between the last data beat and B.

```python
"""Find why an AXI write hangs. One line per completed handshake, plus the final pin state."""
TRACE = """\
100 AW id=1 addr=0x1000 len=3
101 W  last=0
102 AW id=2 addr=0x2000 len=1
103 W  last=0
104 W  last=0
105 W  last=1
106 W  last=0
112 B  id=1 resp=OKAY
"""
PINS_AT_END = {"WVALID": 1, "WREADY": 0, "BVALID": 0, "BREADY": 1}

writes, beats_done = [], 0        # AXI4: write data follows address order, no interleaving
for line in TRACE.splitlines():
    t, channel, *fields = line.split()
    f = dict(x.split("=") for x in fields)
    if channel == "AW":
        beats = int(f["len"]) + 1                 # AWLEN holds beats minus one
        writes.append({"id": f["id"], "beats": beats, "sent": 0, "resp": None})
        start, end = int(f["addr"], 16), int(f["addr"], 16) + beats * 8 - 1
        if start // 4096 != end // 4096:
            print(f"{t}: burst crosses a 4 KB boundary")
    elif channel == "W":
        w = next(w for w in writes if w["sent"] < w["beats"])
        w["sent"] += 1
        if (f["last"] == "1") != (w["sent"] == w["beats"]):
            print(f"{t}: WLAST wrong for id {w['id']}, beat {w['sent']} of {w['beats']}")
    elif channel == "B":
        w = next(w for w in writes if w["id"] == f["id"] and w["resp"] is None)
        if w["sent"] < w["beats"]:
            print(f"{t}: response before the last data beat, id {w['id']}")
        w["resp"] = f["resp"]

for w in writes:
    if w["resp"] is None:
        print(f"id {w['id']} is stuck: {w['sent']} of {w['beats']} beats accepted")
        if PINS_AT_END["WVALID"] and not PINS_AT_END["WREADY"]:
            print("  the data channel is blocked: ask why the subordinate holds WREADY low")
        elif w["sent"] == w["beats"]:
            print("  all data accepted: ask why the subordinate never raised BVALID")
        else:
            print("  the manager stopped sending: look upstream")
```

- [ ] **Exercise 2: see why a bus needs more than synchronizers** (15 minutes)
  1. Run the code. About a third of the samples of a binary counter are values that never existed. With Gray code there are none.
  2. Explain why 7 to 8 is the worst step in binary.
  3. Explain why Gray code works for FIFO pointers but not for ordinary data. (Data can change many bits at once.)

```python
import random

random.seed(1)
N = 200_000


def gray(n):
    return n ^ (n >> 1)


def ungray(g):
    n = 0
    while g:
        n ^= g
        g >>= 1
    return n


def worst_error(encode, decode):
    """Sample a 4-bit counter while it changes. Each changing bit lands old or new."""
    bad = 0
    for _ in range(N):
        old = random.randrange(16)
        new = (old + 1) % 16
        a, b = encode(old), encode(new)
        mask = random.getrandbits(4)               # which bits have already arrived
        seen = decode((a & ~mask) | (b & mask))
        if seen not in (old, new):
            bad += 1
    return 100 * bad / N


print(f"binary counter: {worst_error(lambda n: n, lambda n: n):.1f}% of samples were a value that never existed")
print(f"gray counter:   {worst_error(gray, ungray):.1f}%")
```

- [ ] **Exercise 3: timing slack and synchronizer lifetime** (20 minutes)
  1. Run the code. The long path has zero setup slack at 2,000 MHz, and passes with 55.6 ps to spare at 1,800 MHz.
  2. The short path has −2 ps of hold slack at **both** speeds. Slowing the clock didn't help.
  3. Change the skew to 0. Hold is fixed and setup gets worse. That is the trade designers make.
  4. Look at the MTBF lines: 1.6 seconds with one flop, over 1E19 seconds with two. The device values are invented, but the shape is real.

```python
import math

# setup: clk_to_q + logic + setup <= period + skew      (skew = capture clock - launch clock)
# hold:  clk_to_q + logic          >= hold + skew       (no period in it)
CLK_Q, SETUP, HOLD, SKEW = 40, 30, 20, 25      # picoseconds, made-up values

for name, slowest, fastest in [("long path", 455, 300), ("short path", 60, 3)]:
    print(name)
    for mhz in (2000, 1800):
        period = 1e6 / mhz
        setup_slack = period + SKEW - (CLK_Q + slowest + SETUP)
        hold_slack = CLK_Q + fastest - (HOLD + SKEW)
        print(f"  {mhz} MHz: setup slack {setup_slack:6.1f} ps, hold slack {hold_slack:6.1f} ps")
    fmax = 1e6 / (CLK_Q + slowest + SETUP - SKEW)
    print(f"  setup limit alone allows {fmax:.0f} MHz")

# two-flop synchronizer: MTBF = exp(t_resolve / tau) / (T0 * f_clk * f_data)
tau, T0, f_clk, f_data = 20e-12, 20e-12, 1e9, 100e6
for flops in (1, 2, 3):
    # flop 1 leaves 0.3 ns for settling before logic uses it; each extra flop adds 0.9 ns
    t = 0.3e-9 + (flops - 1) * 0.9e-9
    print(f"{flops} flop(s): MTBF {math.exp(t / tau) / (T0 * f_clk * f_data):.1e} s")
```

## 8. Interview questions

### Theory

**1. Draw a typical SoC and follow one read from a CPU core.**
The core checks its caches. On a miss, the request goes through the coherent fabric to the shared cache or to another core that holds the line, and then to the memory controller. The controller opens the DRAM row and returns data by the same path. Point out where it can queue: at the fabric arbiter and in the controller.

**2. Explain AXI channels, and why they are separate.**
Three for writes (address, data, response) and two for reads (address, data). Each has its own handshake, so reads and writes run at the same time, addresses can go ahead of data, and long wires can be pipelined channel by channel.

**3. Why must VALID not wait for READY?**
READY is allowed to wait for VALID. If VALID also waited, both sides could wait forever. It's a deadlock that depends on two designs together, so each block can pass its own tests and still hang.

**4. What are AXI IDs for?**
They mark ordering groups. Same ID means keep the order; different IDs may finish in any order. That lets a fast target answer while a slow one is still working. The cost is reorder logic, and bugs that need particular traffic to appear.

**5. SLVERR or DECERR: what does each tell you?**
SLVERR came from the target, so routing worked and the target refused, perhaps for a bad size or a protected register. DECERR came from the interconnect, so check the address and the address map.

**6. How do you move data between clock domains?**
A two-flop synchronizer for a single level. Convert pulses to levels first. Use an async FIFO with Gray-coded pointers for streams, or a handshake for occasional words. Synchronizing each bit of a bus separately is wrong, because the bits can land on different cycles.

**7. What is needed to power-gate a block safely?**
Drain its traffic, stop the clock, isolate its outputs, save needed state, then switch off. Wake in reverse and wait for power good. Test each state change under traffic, and vary the timing.

**8. What does an SMMU do, and why does validation care?**
It translates and checks device addresses, so a faulty or hostile device can't touch other memory. Validation cares because it adds latency, adds page-table state that can be stale, and turns wrong addresses into logged faults. Test translation misses under load, invalidation during traffic, and fault reporting.

**9. Setup and hold: which one can you ship around?**
Setup, by lowering frequency or raising voltage. A hold failure is there at every frequency, so it usually needs a design change, though voltage or temperature limits may avoid it on some parts.

**10. What is harder about validating a multi-die chip?**
You can't probe between dies, a fault could be in either die or in the link, and heat and supply are shared. So you want per-die tests, link pattern tests with margin, and a way to run each die alone.

### Scenario

**11. A manager hangs after a write. The trace shows WVALID high and no BVALID. What are the possible causes?**
Look at **WREADY** first. WVALID still high means the current beat hasn't been accepted, so a missing response is expected.
- **WREADY low:** the subordinate's buffer is full, or it is unclocked, in reset or powered down. It may also be waiting for the address: check that AWVALID and AWREADY have completed. A manager that holds back AW until W is accepted makes a deadlock with such a subordinate. Earlier responses stuck because BREADY is low can also fill it.
- **WREADY high:** data is moving. Count the beats: has WLAST arrived, and does it match AWLEN?
- **All beats accepted and still no BVALID:** the fault is in the subordinate or behind it, or the response was lost in the interconnect.

Then compare with the last write that worked: address, length, ID and target.

**12. A block passes every test alone, and fails when three others are active.**
Something is shared. List it: fabric queues, memory bandwidth, supply rail, heat, interrupts. Replace the other blocks with a traffic generator at the same load, which keeps the traffic without the logic. Raise voltage to test for droop. If only one particular neighbour causes it, look at arbitration and ID or credit sharing between the two.

**13. DMA from a PCIe device corrupts memory about once a day. Where do you start?**
Save the address, length and content of the corruption. The content often names the writer. Turn on the SMMU with tight mappings, so a stray write becomes a logged fault with a StreamID. If no fault appears, the address was valid, so suspect ordering or stale cache data: a missing barrier or flush. If it only happens with the SMMU on, suspect a stale translation.

**14. The chip runs at 2.0 GHz in one test and fails at 1.8 GHz in another. Why, and what next?**
The tests use different paths, or draw different current. Sweep voltage and frequency for the failing test. If more voltage fixes it, it's a speed path or droop. Separate them by placing the same instruction in a low-activity loop: if it still fails, the path itself is slow. Then narrow the clock domain and the cycle, and give design the failing flop.

**15. After a warm reset, one block doesn't respond. After a cold reset, it's fine.**
Something survived the warm reset. Compare register dumps after each kind of reset. Check for a transaction that was in flight when reset hit, a domain that wasn't reset, a clock mux left on a stopped source, or firmware that assumes cold values. Reproduce it by resetting under heavy traffic, then with traffic drained. If draining fixes it, you have the cause.

**16. A multi-die part has link errors only at high temperature. Which die is at fault?**
Run the link's pattern test in each direction and read margin per lane. Errors in one direction point to that transmitter, that receiver or the wires between them. Heat one die more than the other by running load on one side. If the same lane fails on many units, it's design or package. If it is one unit, suspect assembly, and check whether spare lanes were already used.

**17. You join a team whose SoC you don't know. How do you learn it in the first week?**
Get the block diagram, the address map and the clock, reset and power trees. Trace one boot and one data transfer end to end. Read the open bug list to see where it breaks. Then ask each block owner what worries them. If you have done this before, give that example.

## 9. Self-check quiz

1. Name the five AXI channels.
2. Which signal may wait for the other: VALID or READY?
3. AWLEN is 7. How many beats?
4. What does DECERR usually mean?
5. Why is Gray code used for FIFO pointers?
6. What does an isolation cell do?
7. Which SMMU stage does a hypervisor usually control?
8. Which timing check doesn't include the clock period?
9. Why test a die before packaging it with others?
10. What should you read first when a device's DMA is blocked by an SMMU?

<details>
<summary>Answers</summary>

1. AW, W, B, AR, R.
2. READY may wait for VALID.
3. Eight.
4. No target at that address.
5. Only one bit changes per step, so a sample is either the old or the new value.
6. Holds a signal from an unpowered domain at a safe value.
7. Stage 2.
8. Hold.
9. One bad die can scrap the whole package.
10. The event queue.

</details>

## 10. Resources

- [Arm: understanding the AXI interface](https://developer.arm.com/community/arm-community-blogs/b/soc-design-and-simulation-blog/posts/introduction-to-axi-protocol-understanding-the-axi-interface). Free, short. Start here.
- [AMBA AXI protocol specification](https://documentation-service.arm.com/static/64256e84314e245d086bc88f), Arm. Free PDF. An older issue, but the handshake chapter is the one to read.
- [AXI lecture slides](https://cis.upenn.edu/~cis5710/current/slides/13_axi.pdf), University of Pennsylvania. Free.
- [AArch64 exception model](https://documentation-service.arm.com/static/67ac57fb091bfc3e0a9479cc), Arm. Free guide.
- [Post-silicon timing diagnosis](https://cs.utexas.edu/~hunt/FMCAD/FMCAD14/proceedings/23_kaiss.pdf), Kaiss and Kalechstain, Intel. Free PDF. The best read here for Qualcomm #20.
- [Known good die and UCIe](https://synopsys.com/articles/kgd-ucie-ip-article.html), Synopsys. Free, and a vendor's view.
- *CMOS VLSI Design*, Weste and Harris. Standard textbook for timing and power. From memory.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
