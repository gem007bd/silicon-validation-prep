---
title: "T14 \u2014 Pre-silicon validation"
description: "Reading RTL, SystemVerilog/UVM basics, emulation (ZeBu/Palladium/Veloce), FPGA prototyping, simulation, gate-level simulation, Verdi, ChipScope/ILA"
sidebar:
  label: "T14 Pre-silicon validation"
  order: 14
---

:::note[What this guide covers]
Reading RTL, SystemVerilog/UVM basics, emulation (ZeBu/Palladium/Veloce), FPGA prototyping, simulation, gate-level simulation, Verdi, ChipScope/ILA

Practice with the [T14 interview questions](../../questions/t14-pre-silicon/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 hours in all.** First sitting: sections 1 and 3. Second: sections 4 and 5, and the first two exercises. Third: the questions and the quiz.

1. **Verification checks the design before it is built. Post-silicon validation checks the real chip.** Simulation, emulation and FPGA prototyping are the pre-silicon platforms.
2. **The trade is speed against visibility.** Simulation shows every signal and is slowest. Silicon is fastest and shows almost nothing.
3. **UVM flow:** sequence, sequencer, driver, pins. The monitor watches the pins and feeds the scoreboard and coverage.
4. **A scoreboard decides right or wrong. Coverage only says what was exercised.** You need both.
5. **100% functional coverage means you hit everything you thought of.** It says nothing about what you left out.
6. **RTL simulation can hide unknowns:** an `if` on X quietly takes the else branch. Gates can do the opposite and show X where hardware would be fine ([DVCon paper](https://dvcon-proceedings.org/wp-content/uploads/x-propagation-woes-masking-bugs-at-rtl-and-unnecessary-debug-at-the-netlist.pdf)).
7. **Gate-level simulation finds** reset and X problems, wrong timing exceptions, and netlist or scan problems. It is slow, so run a short, chosen set.
8. **An emulator runs the RTL's logic, not its physics.** No droop, no jitter, no real PHY.
9. **An ILA is a logic analyzer built into the FPGA.** It uses block RAM, and it changes placement and timing.
10. **When a silicon bug is found, reproduce it on a pre-silicon platform.** That proves the cause, tests the fix, and leaves a regression behind.

## 2. Why it matters

**13 of 21 jobs** name at least one topic in this guide: #2, 3, 4, 5, 6, 9, 10, 11, 12, 16, 19, 20 and 21.

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| Pre-silicon validation in general | 12 jobs: #2, 3, 4, 5, 9, 10, 11, 12, 16, 19, 20, 21 |
| Emulation (ZeBu, Palladium, Veloce) | 9 jobs: #3, 4, 9, 10, 11, 12, 16, 20, 21 |
| Design verification | 6 jobs: #4, 6, 10, 11, 20, 21 |
| FPGA prototyping | 5 jobs: #3, 4, 12, 16, 20 |
| SystemVerilog, reading RTL | #6, 11, 21 and #4, 16, 21 |
| UVM; logic simulation | #11, 21 and #4, 21 |
| In-circuit emulation, virtual platforms | #4 |

**Why companies care:** in the Siemens study, only 5% of ASIC projects reported first-silicon success in 2026, down from 14.4% in 2024 ([Siemens](https://blogs.sw.siemens.com/verificationhorizons/2026/09/08/the-2026-functional-verification-study/)). Most first silicon reaches the lab with something still to fix.

Emulation is worth extra time, because nine jobs name it.

## 3. Core concepts

### 3.0 The basics in plain words

- **RTL** is source code that describes hardware: which registers exist, and what each one becomes on the next clock edge.
- **Synthesis** turns RTL into a **netlist**, a list of real gates and flip-flops. Place and route puts them on the chip.
- **Simulation** is a program that pretends to be the chip, one event at a time.
- **A testbench** surrounds the design, sends inputs and checks outputs. **UVM** is a standard way to organize one so its parts can be reused.
- **Emulation** loads the design into special hardware, so it runs far faster than a program could.
- **FPGA prototyping** loads it onto reprogrammable chips. That is faster again, but harder to see into.
- **Shift-left** means finding problems earlier, on these platforms, when a fix is a code change and not a new chip.

### 3.1 The platforms compared

| | RTL simulation | Emulation | FPGA prototype | Silicon |
|---|---|---|---|---|
| Typical design clock | Hz to kHz | [1 to 5 MHz](https://aldec.com/en/company/blog/191--the-convergence-of-emulation-and-prototyping) | [above 10 MHz](https://aldec.com/en/company/blog/191--the-convergence-of-emulation-and-prototyping) | GHz |
| 2 billion cycles takes | 231 days at 100 Hz | 17 minutes at 2 MHz | 100 s at 20 MHz | 1 s at 2 GHz |
| Visibility | Everything | Nearly everything | Probes you chose | Registers, trace, pins |
| Turnaround after a change | Minutes | Hours | Hours to days | Months |
| Real analog behaviour | No | No | No (the FPGA's own) | Yes |
| Best for | Block bugs, corner cases | Full SoC, firmware, long tests | Software teams, real I/O | Everything that is left |

*The run times are my calculation. Speeds vary a lot with design size, and turnaround times are rough.*

**Names to recognise:** Synopsys [ZeBu](https://www.synopsys.com/verification/emulation/) (ZeBu Server 5, ZeBu-200) and HAPS for prototyping; Cadence [Palladium](https://www.cadence.com/en_US/home/tools/system-design-and-verification/emulation-and-prototyping/palladium.html) Z3 with Protium for prototyping; Siemens [Veloce](https://www.siemens.com/fi-fi/products/ic/hav/veloce-cs/) Strato CS, with Primo CS and proFPGA CS for prototyping.

:::tip[Example: Choosing a platform for a 2-billion-cycle bug]
A bug appears only after Linux boots and runs a workload: about 2 billion cycles. In RTL simulation at 100 Hz that would take 231 days. On the emulator at 2 MHz it takes 17 minutes, with almost full visibility. The team reproduces it there, then writes a short directed test that recreates the bug in simulation for the fix.

```mermaid
flowchart LR
  SIM["RTL simulation<br/>Hz to kHz<br/>2B cycles: 231 days"] --> EMU["Emulator<br/>1 to 5 MHz<br/>2B cycles: 17 min"]
  EMU --> FPGA["FPGA<br/>tens of MHz<br/>less visibility"]
  FPGA --> SI["Silicon<br/>GHz<br/>little visibility"]
```
:::

### 3.2 Reading RTL: the few patterns you need

```systemverilog
always_ff @(posedge clk or negedge rst_n)   // a register with asynchronous reset
  if (!rst_n)              credits <= 4'd8;
  else if (take && !give)  credits <= credits - 1;
  else if (give && !take)  credits <= credits + 1;

assign stall = (credits == 0) && req;       // combinational logic, no clock
```

- `<=` in a clocked block: every register updates together, using the old values.
- `=` in a combinational block: evaluated in order, like ordinary code.
- **To answer "why is this signal wrong?"** find the line that drives it, look at the inputs to that line at that time, and step back again.
- Look for registers with no reset, counters that can wrap, two events in the same cycle, and signals from another clock.

:::tip[Example: Tracing a wrong signal back through RTL]
In a waveform, `data_out` has the wrong value at 1,250 ns. The engineer finds the line that drives it: a register updated with `<=` from `sel ? a : b`. At the clock edge before 1,250 ns, `sel` was 1, which picks `a`. But the spec says `b` in that mode. The bug is in the logic that drives `sel`, two blocks upstream, so he follows `sel` next.

```mermaid
flowchart RL
  OUT["data_out wrong at 1,250 ns"] --> LINE["Driven by: data_out <= sel ? a : b"]
  LINE --> SEL["sel was 1 at the edge before"]
  SEL --> UP["Follow sel upstream<br/>to its driver"]
```
:::

### 3.3 The UVM testbench

```
 test
  └─ env
      ├─ agent (one per interface)
      │    sequencer ──> driver ──────> DUT pins
      │    monitor  <────────────────── DUT pins
      │       │ analysis port
      ├─ scoreboard   compares with a reference model
      └─ coverage     records which situations happened
```

| Part | Job |
|---|---|
| Sequence item | One transaction, such as an AXI write |
| Sequence | Creates a series of items |
| Sequencer | Arbitrates between sequences and passes items to the driver |
| Driver | Turns items into pin activity |
| Monitor | Turns pin activity back into transactions. Never drives |
| Scoreboard | Compares results with a predictor |
| Agent | Groups sequencer, driver and monitor. **Active** drives; **passive** only watches |

The roles are described in the [UVM 1.2 user's guide](https://uvm-python.readthedocs.io/en/stable/uvm_users_guide_1.2.html).

**What makes it reusable:** the factory lets a test replace a component without editing the environment. The configuration database passes settings and interfaces down. Passive agents let block-level checkers run again at SoC level.

**Constrained random:** you describe legal transactions, and the solver picks many of them. You write fewer tests and reach cases you wouldn't have written, but only if the constraints allow them.

:::tip[Example: The scoreboard catches a reordered write]
A UVM test sends 10,000 random AXI writes to a memory controller. The monitor records what comes out, and the scoreboard compares it with a reference model. At write 7,412 the scoreboard flags a mismatch: two writes to the same address arrived in the wrong order. The sequence that produced it is saved with its seed, so the failure can be replayed exactly.

```mermaid
flowchart LR
  SEQ["Sequence<br/>random AXI writes"] --> SQR["Sequencer"] --> DRV["Driver<br/>to pins"] --> DUT["Design under test"]
  DUT --> MON["Monitor<br/>pins to transactions"] --> SB["Scoreboard<br/>vs reference model"]
  SB --> MIS["Mismatch at write 7,412"]
```
:::

### 3.4 Coverage and assertions

- **Code coverage** (line, branch, toggle, FSM) is automatic. It finds code that never ran.
- **Functional coverage** is written by you from the plan. It finds situations that never happened.
- **Neither one checks results.** That is the job of scoreboards and assertions.

An assertion states a rule that must always hold. This one says that a stalled transfer must not change:

```systemverilog
assert property (@(posedge clk) disable iff (!rst_n)
  valid && !ready |=> valid && $stable(data));
```

:::tip[Example: 100% code coverage, a missed case]
All lines and branches of a FIFO ran, so code coverage is 100%. A functional coverage point the plan asked for, "write and read in the same cycle when full", was never hit. A new test targets it, and an assertion checks that a full FIFO never accepts a write. The assertion fails at once: the FIFO overwrote its oldest entry.

```mermaid
flowchart LR
  CC["Code coverage 100%<br/>every line ran"] --> GAP["Not every situation happened"]
  FC["Functional coverage:<br/>full + write + read same cycle<br/>never hit"] --> GAP
  GAP --> T["New targeted test"] --> A["Assertion: no write when full<br/>fails: bug found"]
```
:::

### 3.5 X: the value that means "unknown"

Real flops power up as 0 or 1. Simulators use **X** to say "we don't know which".

| | What happens | Risk |
|---|---|---|
| **X-optimism**, in RTL | `if (x)` takes the else branch, and `case (x)` may match nothing. A clean value comes out | A real bug is hidden |
| **X-pessimism**, in gates | A mux with both inputs at 1 and select at X gives X, though hardware gives 1 | Time lost on a problem that isn't real |

Both examples are in the [DVCon paper by Piper and Vimjam](https://dvcon-proceedings.org/wp-content/uploads/x-propagation-woes-masking-bugs-at-rtl-and-unnecessary-debug-at-the-netlist.pdf). Simulators offer X-propagation modes that make RTL less optimistic. Exercise 1 shows the effect in 30 lines.

:::tip[Example: X-optimism hides a reset bug]
In RTL simulation a state machine always starts in IDLE and works. Its state register has no reset, so it starts as X, and `case (state)` falls to a default that happens to go to IDLE. In gate-level simulation the X spreads and the design locks up. On silicon, the register powers up as a random value. Adding a reset to the register fixes all three.

```mermaid
flowchart TD
  X["State register starts as X<br/>no reset"] --> RTL["RTL: case falls to default<br/>looks fine (optimism)"]
  X --> GLS["Gate level: X spreads<br/>locks up (pessimism)"]
  X --> SI["Silicon: random value<br/>sometimes hangs"]
  RTL --> FIX["Add a reset"]
  GLS --> FIX
  SI --> FIX
```
:::

### 3.6 Gate-level simulation (GLS)

It runs the same tests on the netlist after synthesis or layout. Two flavours:

- **Zero-delay or unit-delay:** checks function, reset and X behaviour.
- **With timing:** an **SDF** file adds the real delay of each cell and wire, and the simulator reports setup and hold violations.

Static timing analysis (STA) already checks every path, so why run GLS? Because STA believes what it is told. If someone marked a path as false or multi-cycle by mistake, STA skips it, and a timed GLS run that uses the path can catch it. GLS also covers reset, scan logic and power-up sequences, which STA doesn't execute.

:::tip[Example: A hold violation found in timing simulation]
RTL simulation passes. Gate-level simulation with SDF timing reports a hold violation on a path between two flops that sit very close together, with no logic between them. In silicon this path would fail at any frequency, because it is a hold problem, not a speed problem. Layout adds a delay buffer, and the GLS rerun is clean.

```mermaid
flowchart LR
  RTL["RTL simulation:<br/>pass"] --> NET["Netlist after layout"] --> SDF["Add SDF delays"] --> GLS["Timing GLS:<br/>hold violation"]
  GLS --> FIX["Add a delay buffer"] --> RE["Rerun: clean"]
```
:::

### 3.7 How a simulator runs: Xcelium, VCS and Verdi

1. **Compile (analyze):** parse each file and check syntax.
2. **Elaborate:** build the hierarchy, connect ports, set parameters.
3. **Simulate:** process events. All events at one time finish in **delta cycles** before time moves on.

Xcelium normally does all three through `xrun`. VCS builds an executable, `simv`, which you then run. Verdi reads the waveform database and connects it to the source, so you can click from a wrong value to the line that drove it. Synopsys also lists [waveform comparison, temporal flow views and UVM transaction views](https://synopsys.com/verification/debug/verdi.html).

:::tip[Example: Two runs, two results]
A test passes on one simulator version and fails on another. The difference is a race: two processes read and write the same signal at the same time step, and the order of delta cycles is not fixed between tools. Changing the write to a non-blocking `<=` removes the race, and both simulators agree. Verdi's waveform of the delta cycles shows the exact order.

```mermaid
flowchart LR
  C["Compile:<br/>parse and check"] --> E["Elaborate:<br/>build hierarchy"] --> S["Simulate:<br/>events and delta cycles"]
  S --> RACE["Race: two processes<br/>same signal, same time"]
  RACE --> FIX["Use non-blocking writes"]
```
:::

### 3.8 Ways to use an emulator

| Mode | How the design gets its inputs | Good for |
|---|---|---|
| In-circuit (ICE) | Real hardware on a cable, through a rate adapter because the design runs slowly | Real devices and traffic |
| Transaction-based | A testbench or software on a host sends whole transactions | Repeatable tests, remote use |
| Hybrid | CPU runs as a fast software model, the rest is emulated | Booting an OS quickly |
| Standalone | Code already loaded in the emulated memory | Long self-checking tests |

A **virtual platform** goes further: the whole chip is a software model. Firmware can start before the RTL is ready. It has no real timing, so it can't show races or performance.

:::tip[Example: Picking the emulator mode]
The team wants to test a USB controller with a real USB device and also run 10,000 random transactions overnight. For the real device, they use in-circuit mode with a speed adapter, because the emulated design runs at about 1 MHz. For the random tests, they use transaction-based mode, where a testbench on a host sends whole transactions, which runs much faster.

```mermaid
flowchart LR
  EMU["Emulator<br/>design at about 1 MHz"]
  ICE["In-circuit mode:<br/>real device through a speed adapter"] --> EMU
  TBX["Transaction-based mode:<br/>testbench on a host"] --> EMU
  EMU --> R1["Real USB device test"]
  EMU --> R2["10,000 random transactions overnight"]
```
:::

### 3.9 FPGA prototypes and the ILA (ChipScope)

ChipScope is AMD's name for its FPGA debug tools. In Vivado, the capture core is the **Integrated Logic Analyzer (ILA)**.

- You choose the probes before the build. Changing them normally means building again.
- It stores 1,024 samples by default and up to 131,072, using block RAM ([AMD](https://docs.amd.com/r/2025.1-English/ug908-vivado-programming-debugging/Modifying-Properties-on-the-Debug-Cores)).
- The trigger can sit anywhere in the window. Put it late to see what led up to a failure.
- **Capture control** stores a sample only when a condition is true, which stretches a small buffer over a long time.
- The ILA clock must be free-running and synchronous to the probed signals. Wide probes and deep buffers make timing harder, so AMD advises closing timing before you add the core ([AMD](https://docs.amd.com/r/en-US/ug908-vivado-programming-debugging/ILA-Core-and-Timing-Considerations)).

This is the same bargain as an on-chip trace buffer in silicon: few signals, short history, chosen in advance.

:::tip[Example: Not enough ILA samples]
An FPGA prototype hangs, and the ILA captures 1,024 samples around the trigger. The cause happened earlier than that window. The engineer rebuilds with 16,384 samples and adds a trigger on the first error flag instead of the hang. The new capture shows a FIFO overflow about 9,000 cycles before the hang.

```mermaid
flowchart LR
  BUILD["Choose probes<br/>and depth before the build"] --> RUN["Run on the FPGA"] --> TRIG["Trigger on the first error flag"]
  TRIG --> CAP["16,384 samples:<br/>FIFO overflow 9,000 cycles before the hang"]
```
:::

## 4. How a validation engineer uses it

| When | Pre-silicon work that pays off in the lab |
|---|---|
| Before tape-out | Run bring-up scripts and firmware on the emulator. Review debug features: can you see enough when it hangs? |
| Waiting for silicon | Rehearse the power-on plan. Record expected register values, and performance counts to compare later |
| Bring-up | Run the same test on both platforms. The first difference is the clue |
| Debug | Replay the failing sequence on the emulator with full visibility |
| After the fix | Test the fix before the respin, then add the case to regression |

**Scenario: silicon hangs, simulation never did (illustrative)**

1. **In the lab:** a DMA test hangs about once an hour. JTAG shows a FIFO that reports full while its occupancy counter looks one too high.
2. **Shrink it:** the hang needs back-to-back traffic with a slow consumer. The failing test drops from an hour to 40 seconds.
3. **Move it:** 40 seconds at 1 GHz is 4E10 cycles, which would take over 5 hours at 2 MHz. Start the emulator with the FIFO nearly full, and it hits in minutes.
4. **Look back:** with full visibility, find the first cycle where the counter and the real contents differ. A push and a pop arrived together while the FIFO was full.
5. **Ask why it escaped:** the coverage plan had "full" and "push with pop" as separate bins, and no bin for both at once.
6. **Close it:** RTL fix, a workaround that limits occupancy, a new cross-coverage bin, and an assertion on the counter.

Exercise 2 contains this bug, so you can find it yourself.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| RTL passes, gates fail at reset | Register without reset, X-pessimism, reset release near a clock edge, missing memory initialization | First X in time, then trace back to its source |
| Gates fail only with SDF | Real timing violation, wrong timing exception, or a synchronizer that is meant to violate | Read the first violation message and look up the path in STA |
| Passes in one simulator, fails in another | Race between blocks, a blocking assignment in clocked code | Search for `=` in clocked blocks and for testbench inputs that change on the clock edge |
| Test passes, but nothing was checked | Scoreboard not connected, or it saw no transactions | Count compared items. Zero should be a failure |
| Emulator passes, silicon fails | Analog, timing, power, clock ratios, memory model too ideal | Vary clock ratios and model latency on the emulator |
| Emulator fails, simulation passes | X became 0 or 1, different clock model, a longer run | Compare initial state and the first difference |
| FPGA prototype fails, RTL simulation passes | Clock crossing, unconstrained path, FPGA memory behaviour, multi-chip split | Timing report first, then the ILA |
| Bug vanishes when the ILA is added | Timing or placement sensitive | Timing report and clock-crossing report |

**Finding the first bad cycle in a long trace**

1. Start from the error message, and don't trust it. It is usually a late consequence.
2. If you have a passing run, compare the two and find the first difference.
3. If not, pick a rule that should always hold, such as "credits never exceed 8", and search for the first violation.
4. Bisect. Is the state good at half time? Move to the half where it turns bad.
5. Dump waveforms only around that window, with full depth, and trace the driver back.

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| RTL | Code describing registers and the logic between them |
| Netlist | The design as gates and wires |
| DUT | Design under test |
| UVM | Universal Verification Methodology, a SystemVerilog class library |
| Agent | UVM component for one interface |
| Scoreboard | Checker that compares actual with expected |
| Constrained random | Random stimulus limited to legal cases |
| Covergroup | SystemVerilog construct that counts chosen situations |
| Cross coverage | Counts combinations of two or more situations |
| Assertion (SVA) | A rule checked on every clock |
| Formal verification | Mathematical proof of a property, without stimulus |
| X | Unknown value in simulation |
| GLS | Gate-level simulation |
| SDF | File of cell and wire delays |
| STA | Static timing analysis: checks all paths without simulating |
| False path | Path that timing tools are told to ignore |
| Delta cycle | Simulator step that takes no simulated time |
| Elaboration | Building the full design hierarchy before running |
| Emulator | Dedicated hardware that runs a design at MHz speed |
| ICE | In-circuit emulation, connected to real hardware |
| Transactor | Block that converts between messages and pins |
| Virtual platform | Software model of a chip for early firmware |
| ILA | On-chip logic analyzer core in an FPGA |
| Shift-left | Moving test work earlier in the project |

## 7. Hands-on practice

Install the free simulator first: `sudo apt install iverilog`. I ran everything below with Icarus Verilog 12.0 and Python 3.13. Free tools don't run a full commercial UVM flow, so Exercise 2 uses the same ideas in plain SystemVerilog.

- [ ] **Exercise 1: watch RTL hide a reset bug** (20 minutes)
  1. Save as `xopt.v`, then run `iverilog -g2012 -o x xopt.v && vvp x`.
  2. Both modules have the same bug: `fast` is never reset. At 25 ns the RTL version shows `busy=1`, which looks right. The gate version shows `busy=x`.
  3. On silicon, `fast` powers up as 0 or 1. If it is 1, `busy` never rises. Say in one sentence why RTL simulation passed.
  4. Add `fast <= 1'b0` to both reset branches and run again.

```verilog
`timescale 1ns/1ns
module mode_rtl (input clk, rst_n, input start, output reg busy);
  reg fast;                         // BUG: never reset
  always @(posedge clk or negedge rst_n)
    if (!rst_n)      busy <= 1'b0;  // fast is missing here
    else if (fast)   busy <= 1'b0;  // X in an if() is treated as false
    else             busy <= start;
endmodule

module mode_gate (input clk, rst_n, input start, output reg busy);
  reg fast;                         // same bug, written as gates
  wire d;
  and (d, ~fast, start);            // X & 1 = X, so the X gets through
  always @(posedge clk or negedge rst_n)
    if (!rst_n) busy <= 1'b0;
    else        busy <= d;
endmodule

module tb;
  reg clk = 0, rst_n = 0, start = 0;
  wire busy_rtl, busy_gate;
  mode_rtl  r (clk, rst_n, start, busy_rtl);
  mode_gate g (clk, rst_n, start, busy_gate);
  always #5 clk = ~clk;
  initial begin
    $monitor("%4t ns  start=%b  rtl busy=%b  gates busy=%b",
             $time, start, busy_rtl, busy_gate);
    #12 rst_n = 1;
    #10 start = 1;
    #20 $finish;
  end
endmodule
```

- [ ] **Exercise 2: find a bug with random tests, a scoreboard and coverage** (1 hour)
  1. Save as `fifo_tb.sv` and run `iverilog -g2012 -o f fifo_tb.sv`.
  2. Run `vvp f +push=5 +pop=60`. It passes 2,000 cycles. Now read the coverage line: the FIFO was never full.
  3. Run `vvp f +push=80 +pop=40`. It fails within a few cycles.
  4. Read the message, find the bug and fix it. The fix is one extra condition. With it, my second run passed and hit "push and pop while full" 317 times.
  5. Explain aloud why the first run was a false comfort.

```systemverilog
module fifo #(parameter DEPTH = 4) (
  input  logic clk, rst_n, push, pop,
  input  logic [7:0] din,
  output logic [7:0] dout,
  output logic full, empty);
  logic [7:0] mem [0:DEPTH-1];
  logic [1:0] wp, rp;
  logic [2:0] count;
  assign full  = (count == DEPTH);
  assign empty = (count == 0);
  assign dout  = mem[rp];
  always @(posedge clk or negedge rst_n)
    if (!rst_n) begin wp <= 0; rp <= 0; count <= 0; end
    else begin
      if (push && !full)  begin mem[wp] <= din; wp <= wp + 1; end
      if (pop  && !empty) rp <= rp + 1;
      // BUG: a push refused because the FIFO is full still cancels the pop
      if (push && pop && !empty) count <= count;
      else if (push && !full)    count <= count + 1;
      else if (pop && !empty)    count <= count - 1;
    end
endmodule

module tb;
  logic clk = 0, rst_n = 0, push = 0, pop = 0, full, empty;
  logic [7:0] din = 0, dout;
  fifo dut (.*);
  always #5 clk = ~clk;

  logic [7:0] model [$];                    // scoreboard: the reference model
  logic do_push, do_pop;
  int push_pct = 30, pop_pct = 30;          // stimulus knobs
  int n_full = 0, n_both = 0, n_full_both = 0;   // functional coverage

  initial begin
    void'($value$plusargs("push=%d", push_pct));
    void'($value$plusargs("pop=%d", pop_pct));
    repeat (2) @(negedge clk);
    rst_n = 1;
    for (int cyc = 0; cyc < 2000; cyc++) begin
      @(negedge clk);                       // driver: change inputs mid-cycle
      push = ($urandom_range(99) < push_pct);
      pop  = ($urandom_range(99) < pop_pct);
      din  = $urandom_range(255);
      #1;                                   // monitor: sample before the edge
      if (full) n_full++;
      if (push && pop) n_both++;
      if (full && push && pop) n_full_both++;
      if (empty !== (model.size() == 0) || full !== (model.size() == 4)) begin
        $display("FAIL cycle %0d: model holds %0d, dut full=%b empty=%b",
                 cyc, model.size(), full, empty);
        report(); $finish;
      end
      if (!empty && dout !== model[0]) begin
        $display("FAIL cycle %0d: expected %h, got %h", cyc, model[0], dout);
        report(); $finish;
      end
      // update the model using its own state, never the DUT's flags
      do_push = push && model.size() < 4;
      do_pop  = pop  && model.size() > 0;
      if (do_pop)  void'(model.pop_front());
      if (do_push) model.push_back(din);
    end
    $display("PASS 2000 cycles"); report(); $finish;
  end
  task report();
    $display("coverage: full=%0d  push&pop=%0d  push&pop while full=%0d",
             n_full, n_both, n_full_both);
  endtask
endmodule
```

- [ ] **Exercise 3: find the first bad cycle among two million** (30 minutes, Python only)
  1. Save as `first_diff.py` and run it. It takes a few seconds.
  2. The interrupt fires about 90,000 cycles after the real cause. Note that the first difference is in `credits`, not in the signal that raised the alarm.
  3. `state` goes wrong at bug + 40, but the script reports bug + 41. Work out why. (By chance, the correct value was also 3 for one cycle.)
  4. Extend it to print the ten cycles before the first difference.

```python
import random

N = 2_000_000
SIGNALS = ["req", "grant", "credits", "state", "irq"]


def trace(bug_at=None):
    """Yield (cycle, values). After the bug, damage spreads from signal to signal."""
    rng = random.Random(1)
    for cyc in range(N):
        v = [rng.getrandbits(1), rng.getrandbits(1), rng.randrange(8), rng.randrange(4), 0]
        if bug_at is not None:
            if cyc >= bug_at:
                v[2] = (v[2] + 1) % 8                 # root cause: one credit too many
            if cyc >= bug_at + 40:
                v[3] = 3                              # later: state machine sticks
            if cyc >= bug_at + 90_000:
                v[4] = 1                              # much later: error interrupt
        yield cyc, v


def first_differences(good, bad):
    seen = {}
    for (cyc, g), (_, b) in zip(good, bad):
        for name, x, y in zip(SIGNALS, g, b):
            if x != y and name not in seen:
                seen[name] = (cyc, x, y)
        if len(seen) == 3:
            break
    return sorted((c, n, x, y) for n, (c, x, y) in seen.items())


for cyc, name, want, got in first_differences(trace(), trace(bug_at=1_234_567)):
    print(f"cycle {cyc:>9,}  {name:8} expected {want} got {got}")
```

## 8. Interview questions

### Theory

**1. What is the difference between verification and validation?**
Verification shows that the design matches its specification before it is built, mostly by simulation, formal methods and emulation. Post-silicon validation shows that the real chip works in real conditions, including analog behaviour, software and manufacturing spread.

**2. Simulation, emulation or FPGA prototype: when do you use each?**
Simulation for block-level corner cases, where full visibility and quick changes matter. Emulation for the whole SoC with firmware, when you still need to debug hardware. Prototypes when the RTL is stable and software teams need speed or real I/O.

**3. Walk me through a UVM testbench.**
A sequence creates transactions, the sequencer hands them to the driver, and the driver moves pins. A monitor rebuilds transactions from the pins and sends them to a scoreboard and a coverage collector. An agent groups these for one interface, the environment holds the agents, and the test configures it all.

**4. Why should the monitor be separate from the driver?**
The driver knows what it meant to send. The monitor reports what really happened on the pins, so it catches driver bugs too. A separate monitor also works in passive mode, where another real block drives the interface.

**5. What are X-optimism and X-pessimism?**
In RTL, an `if` on an unknown value takes the else branch, so a missing reset can go unnoticed. In gates, an unknown can spread even when the hardware result would be certain. The first hides bugs, and the second creates false ones.

**6. STA is clean. Why still run gate-level simulation?**
STA checks timing on the paths it was told to check. GLS runs actual sequences, so it can expose a wrong false-path or multi-cycle setting, a reset problem, X spread, and errors in scan or power-up logic. Keep the set small, because it is slow.

**7. How does a race happen in Verilog, and how do you avoid it?**
Two blocks run at the same simulation time, one writes a variable and the other reads it, and the order isn't defined. Use non-blocking assignments in clocked logic, and drive testbench inputs away from the active edge or through a clocking block.

**8. Code coverage and functional coverage: which do you trust?**
Neither alone. Code coverage can't notice a missing feature. Functional coverage is only as good as the plan. Read them together, and check that the scoreboard compared something in each covered case.

**9. What does an emulator not model?**
Voltage droop, jitter, crosstalk, real PHY and DRAM electrical behaviour, metastability and power-up randomness. Clock ratios and memory latency may also differ from silicon.

### Scenario

**10. A bug reached silicon although functional coverage was 100%. How is that possible, and what do you change?**
Possible reasons: the situation wasn't in the plan, only its parts were covered and not the combination, the bin was hit but no checker looked, constraints blocked the case, or the cause is outside what simulation models. First reproduce the bug on a pre-silicon platform. Then add the missing bin or cross, a checker that would have fired, and a review question so that similar blocks get the same treatment.

**11. RTL simulation passes and gate-level simulation fails at reset. Where do you look?**
Find the earliest X or wrong value and trace it back. If it starts at a flop without reset, decide whether the design tolerates any starting value: try forcing it to 0 and then 1. If both work, it may be X-pessimism. If one fails, it is a real bug that RTL optimism was hiding. If the run uses SDF, also check reset release against the clock edge, and memory initialization.

**12. You get a failing trace of 2 million cycles. How do you narrow it to the first bad cycle?**
Don't start from the final error. Compare with a passing run and take the first difference. With no passing run, search for the first violation of an invariant, or bisect on known-good state. Then dump a small window with all signals and trace drivers back in Verdi. Expect some differences to be harmless, such as timestamps.

**13. The bug disappears when you add the ILA core. What does that tell you?**
The failure depends on timing or placement, not on pure logic. The suspects are an unconstrained or failing path, a clock crossing without a proper synchronizer, or a race with an external signal. Read the timing and clock-crossing reports. Then use fewer probes, add input pipeline stages, or bring one signal out to a pin. The bug isn't fixed; it has moved.

**14. A test hangs on silicon after 10 minutes. How do you reproduce it on an emulator?**
Ten minutes at 1 GHz is 6E11 cycles, or about 3.5 days at 2 MHz, so replaying it all is no use. Find what the hang depends on, such as a queue level or a counter wrap. Then load the state just before it, shrink buffers and timers, and raise the rate of the suspicious traffic.

**15. The same test passes on the emulator and fails on silicon every time. What next?**
"Every time" makes a rare race less likely. Compare configuration first: fuses, straps, firmware version, clock ratios. Then compare the first register or trace value that differs. If the logic state matches until one point, look at what the emulator models ideally there, such as a PHY, memory or a power domain.

**16. You have four weeks of emulator time before tape-out. What do you run?**
Boot and the bring-up scripts first, since they block everything else. Then the main software paths with several blocks active, reset and power-state cycling, error injection, and the debug features themselves. Leave exhaustive block corner cases to simulation and formal.

**17. This role uses Palladium or ZeBu, and you haven't used one. Can you do it?**
Answer honestly and then connect it. A shape to use: "I haven't run an emulator myself. The nearest thing I have done is [simulation, FPGA or lab work]. I know what an emulator does and doesn't model, and I'd expect to learn the compile flow and transactors first." Don't claim more.

## 9. Self-check quiz

1. Which platform gives full visibility but runs slowest?
2. Which UVM component never drives pins?
3. In RTL, which branch does `if (x)` take?
4. What does an SDF file contain?
5. Name one bug that GLS can catch and STA can't.
6. What does a cross-coverage bin record?
7. How long do 2 billion cycles take at 2 MHz?
8. What does an ILA use to store samples?
9. Why put the trigger late in the capture window?
10. Which assignment type belongs in clocked blocks?

<details>
<summary>Answers</summary>

1. RTL or gate-level simulation. Gate-level is the slower of the two.
2. The monitor.
3. The else branch.
4. Cell and wire delays, and timing checks.
5. A path wrongly marked false or multi-cycle. A reset or X problem also counts.
6. That two or more situations happened together.
7. 1,000 seconds, about 17 minutes.
8. Block RAM in the FPGA.
9. To see what happened before the failure.
10. Non-blocking, `<=`.

</details>

## 10. Resources

- [X-propagation woes](https://dvcon-proceedings.org/wp-content/uploads/x-propagation-woes-masking-bugs-at-rtl-and-unnecessary-debug-at-the-netlist.pdf), DVCon. Free, short. Best single read for the GLS questions.
- [UVM 1.2 user's guide](https://accellera.org/images/downloads/standards/uvm/uvm_users_guide_1.2.pdf), Accellera. Free PDF. Chapter 1 is enough for interviews. I read the online copy, not this PDF.
- [AMD UG908: Vivado programming and debugging](https://docs.amd.com/r/en-US/ug908-vivado-programming-debugging/ILA). Free. Read the ILA pages.
- [The convergence of emulation and prototyping](https://aldec.com/en/company/blog/191--the-convergence-of-emulation-and-prototyping), Aldec. Free, and a vendor's view. An older post, so treat its speeds as rough.
- [Siemens 2026 functional verification study](https://blogs.sw.siemens.com/verificationhorizons/2026/09/08/the-2026-functional-verification-study/). Free.
- [HDLBits](https://hdlbits.01xz.net), small Verilog problems in the browser. Free, from memory, so check that it's still up.
- *Writing Testbenches Using SystemVerilog*, Janick Bergeron. Paid book, from memory.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
