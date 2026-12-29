---
title: "T01 \u2014 Digital logic & computer architecture basics"
description: "CPU, caches, memory hierarchy, buses, interrupts, digital logic"
sidebar:
  label: "T01 Digital logic & computer architecture basics"
  order: 1
---

:::note[What this guide covers]
CPU, caches, memory hierarchy, buses, interrupts, digital logic

Practice with the [T01 interview questions](../../questions/t01-computer-architecture/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 3 to 4 hours in all.** First sitting: sections 1 and 3.0 to 3.4 (logic, CPU, caches). Second: the rest of section 3, and section 5. Third: the questions and one exercise. Caches, coherence and ordering matter most for AI silicon roles.

1. **Digital logic is two things:** combinational logic, whose output follows its inputs, and flip-flops, which remember a value at each clock edge.
2. **A state machine is flops plus next-state logic.** Most hangs are a state machine waiting for something that never comes.
3. **A pipeline works on several instructions at once.** Hazards (data, control, structural) make it stall or guess.
4. **Memory gets slower as it gets bigger.** On one Intel core, about 4 cycles for L1, 12 for L2 and 42 for L3 ([Stanford CS149](https://gfxcourses.stanford.edu/cs149/fall25content/media/cachecoherence/14_coherence.pdf)). DRAM is around 100 ns.
5. **Caches move whole lines,** usually 64 bytes. Access pattern decides performance.
6. **Three kinds of miss:** compulsory (first touch), capacity (too much data), conflict (too many lines in one set).
7. **Coherence is about one address. Consistency is about the order between different addresses** ([Stanford CS149](https://gfxcourses.stanford.edu/cs149/fall25content/media/sync_consistency/15_consistency.pdf)).
8. **MESI:** Modified, Exclusive, Shared, Invalid. Only one core may hold a line in M or E.
9. **An interrupt** saves the program's place, runs a handler and returns. The handler must clear the source, or it fires again.
10. **Device registers must not be cached,** and reading them can change them.

## 2. Why it matters

**13 of 21 jobs** name at least one topic in this guide: #2, 3, 5, 6, 8, 9, 10, 11, 12, 16, 18, 20 and 21.

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| Computer architecture and microarchitecture | 11 jobs: #2, 3, 5, 8, 9, 10, 12, 16, 18, 20, 21 |
| Digital logic and digital design | 7 jobs: #2, 5, 6, 8, 9, 11, 18 |
| CPU architecture and cores | #8, 16, 20 |
| Caches and memory hierarchy; registers and interrupts; RISC-V | #16 |

Interviewers use this topic to see how you think. A clear answer about a cache or a race says more than a memorized definition.

## 3. Core concepts

### 3.0 The basics in plain words

- **A bit** is a wire that is high or low. **A gate** combines bits: AND, OR, NOT, XOR.
- **A flip-flop** copies its input to its output on the clock edge, and holds it until the next one. It is one bit of memory.
- **A register** is a row of flip-flops.
- **A processor** repeats one loop: fetch an instruction, work out what it means, do it, store the result.
- **A cache** is a small, fast copy of memory you used recently. It works because programs reuse the same data (*temporal locality*) and nearby data (*spatial locality*).
- **An interrupt** is a doorbell: the device rings, so the processor doesn't have to keep checking.
- **Latency** is how long one thing takes. **Bandwidth** is how much gets done per second. Improving one doesn't always improve the other.

### 3.1 Digital logic

```
          ┌──────────────┐      ┌──────┐
 inputs ─>│ combinational│─────>│ flops│──┬──> outputs
       ┌─>│    logic     │      └──┬───┘  │
       │  └──────────────┘        clk      │
       └───────────────────────────────────┘
                 state fed back: a finite state machine
```

- **Synchronous design:** everything changes on the clock edge. The logic between two flops must finish within one cycle, with the data stable around the edge (setup and hold, in [T02](../../topics/t02-soc-architecture/)).
- **Latch or flip-flop?** A latch is open for a whole clock level; a flop samples at one edge. An unplanned latch usually comes from a combinational block that doesn't assign an output in every case.
- **Moore or Mealy?** Moore outputs depend only on the state. Mealy outputs also depend on the inputs, so they react sooner but can glitch.
- **FIFO:** a queue between a producer and a consumer. It absorbs bursts. It can't fix a consumer that is slower on average.

:::tip[Example: A path that misses the clock edge]
A new block passes every test at 1.0 GHz. At 1.2 GHz one result is wrong about once per million operations. The logic between two flops takes 0.9 ns. At 1.0 GHz the cycle is 1.0 ns, so the data arrives in time. At 1.2 GHz the cycle is 0.83 ns, so the capturing flop sometimes samples before the data settles. The fix is a lower clock for that block, or splitting the logic over two cycles.

```mermaid
flowchart LR
  A["Flop A<br/>launches data"] --> L["Logic<br/>0.9 ns"] --> B["Flop B<br/>captures data"]
  B --> OK["1.0 GHz: cycle 1.0 ns<br/>data in time"]
  B --> BAD["1.2 GHz: cycle 0.83 ns<br/>setup violation"]
```
:::

### 3.2 The CPU pipeline

```
 cycle        1    2    3    4    5    6    7
 load  r1    IF   ID   EX   MEM  WB
 add   r2,r1      IF   ID   --   EX   MEM  WB      one-cycle stall: r1 arrives after MEM
```

| Hazard | Cause | Remedy |
|---|---|---|
| Data | Needs a result that isn't ready | Forwarding, or a stall |
| Control | The next instruction depends on a branch | Prediction; throw away work if wrong |
| Structural | Two instructions need the same unit | More units, or a stall |

**Performance:** time = instructions × cycles per instruction ÷ frequency.

*Example:* a base of 1.0 cycles per instruction, 20% branches, 5% mispredicted, 15-cycle penalty: 1.0 + 0.2 × 0.05 × 15 = 1.15.

**Modern cores go further:** *superscalar* starts several instructions per cycle, *out-of-order* runs whichever is ready, and *speculative* execution runs ahead of a branch. Results still take effect in program order, so the software sees a simple machine.

**Compared with a GPU:** a CPU spends its area on making one thread fast. A GPU spends it on many simple lanes running the same instruction, and hides memory latency by switching threads. See [T17](../../topics/t17-ai-ml-accelerators/).

:::tip[Example: Counters explain a slow loop]
A performance test on a new core runs 40% slower than the model predicted. The engineer reads the performance counters: cycles per instruction is 2.5, and branch mispredictions are high. The loop branches on random data, so the predictor guesses wrong half the time and the pipeline throws away work. Rewriting the loop without that branch brings CPI close to 1, which shows the core is fine and the test was the problem.

```mermaid
flowchart LR
  F[Fetch] --> D[Decode] --> E[Execute] --> M[Memory] --> W[Writeback]
  E -- "branch was mispredicted" --> FL["Flush younger instructions"]
  FL -- "refetch correct path" --> F
```
:::

### 3.3 Caches

An address splits into three parts. For a 32 KB, 8-way cache with 64-byte lines there are 64 sets:

```
 | tag (the rest)        | set index: 6 bits | offset: 6 bits |
   is it really my line?    where to look       which byte
```

- **Associativity:** how many lines can share a set. More ways mean fewer conflict misses, and more power.
- **Replacement:** which line leaves when a set is full, often close to least recently used.
- **Write-back** updates memory only when the line is evicted. **Write-through** updates it every time.
- **Average access time** = hit time + miss rate × miss penalty. *Example:* 4 cycles + 5% × 100 = 9 cycles. A small miss rate more than doubles the average.
- **Prefetching** fetches lines before you ask. It helps regular patterns and hides latency in badly written tests.

**Why validation cares:** a memory test that fits in the cache never touches the DRAM. Use buffers much larger than the last-level cache, bypass the cache, or check with performance counters.

:::tip[Example: The 4 KB stride cliff]
A bandwidth test reads several buffers in turn, each 4 KB apart. With 8 buffers it runs at full speed. With 9 it suddenly slows down. The cache is 32 KB, 8-way, with 64-byte lines, so it has 64 sets, and 64 sets × 64 bytes = 4 KB. Every buffer therefore maps to the same set, and a ninth line must evict one of the other eight on every pass. These are conflict misses, not capacity misses: moving each buffer by 64 bytes removes the cliff.

```mermaid
flowchart LR
  A["Address"] --> T["Tag<br/>upper bits"]
  A --> I["Index: 6 bits<br/>chooses 1 of 64 sets"]
  A --> O["Offset: 6 bits<br/>byte in a 64 B line"]
  I --> S["Stride 4096 changes only the tag<br/>so all buffers share one set"]
```
:::

### 3.4 Coherence and MESI

Each core has its own cache, so the same address can have several copies. The hardware keeps them in agreement one line at a time.

| State | Other copies? | Same as memory? | Can write at once? |
|---|---|---|---|
| Modified | No | No, this copy is newer | Yes |
| Exclusive | No | Yes | Yes, silently becomes M |
| Shared | Maybe | Yes | No, must invalidate the others first |
| Invalid | | | No |

```
 Core 0 writes X while core 1 holds it Shared:
   core 0 asks for ownership -> core 1 invalidates -> core 0 goes to M -> writes
 Core 1 reads X again:
   miss -> core 0 supplies the data, and memory is updated -> both Shared
```

- **Snooping** asks every cache. **A directory** remembers who has each line, which scales better.
- **False sharing:** two cores write different variables in the same line. The line bounces between them. The result is right but slow.
- **DMA:** a device may not be part of the coherent system. Then software must flush before the device reads, and invalidate before the CPU reads the result.

*Simplified. Real protocols add states, such as Owned or Forward, and many short-lived states in between. Those in-between states are where the bugs are.*

:::tip[Example: False sharing between two cores]
Two cores each increment their own counter, but both counters sit in the same 64-byte line. Throughput is a tenth of what one core alone reaches. Each write needs the line in Modified state, so the line moves back and forth and the other copy is invalidated every time. Padding each counter to its own line fixes it. Coherence stress tests use this same ping-pong on purpose to hunt for lost updates in the protocol.

```mermaid
stateDiagram-v2
  [*] --> Invalid
  Invalid --> Exclusive: read, no other copy
  Invalid --> Shared: read, other copies exist
  Exclusive --> Modified: local write
  Shared --> Modified: local write, others invalidated
  Modified --> Shared: another core reads
  Modified --> Invalid: another core writes
  Shared --> Invalid: another core writes
```
:::

### 3.5 Consistency: the order others see

```
 Start: A = 0, B = 0
 Core 0:  A = 1;  r1 = B            Core 1:  B = 1;  r2 = A
 Can both r1 and r2 be 0?   Yes, on real hardware.
```

Each write can wait in its core's **store buffer** while the read goes ahead ([Stanford CS149](https://gfxcourses.stanford.edu/cs149/fall25content/media/sync_consistency/15_consistency.pdf)). x86 allows only this kind of reordering in normal memory. Arm and RISC-V allow more. **A fence** makes earlier operations visible before later ones.

This test is called a **litmus test**. Validation teams run millions of them with varied timing and check that no forbidden result ever appears.

:::tip[Example: A litmus test on an Arm core]
Core 0 writes `data = 42`, then `flag = 1`. Core 1 waits for `flag == 1`, then reads `data`. In 10 million runs on an Arm test chip, core 1 sees `flag = 1` but `data = 0` a few dozen times. That is allowed on Arm, because the two writes can become visible out of order. Adding a barrier (`DMB`) between the writes on core 0 and between the reads on core 1 brings the count to zero. If the count is not zero with barriers, that is a real hardware bug.

```mermaid
sequenceDiagram
  participant C0 as Core 0
  participant M as Memory system
  participant C1 as Core 1
  C0->>M: write data = 42 (waits in store buffer)
  C0->>M: write flag = 1 (visible first)
  C1->>M: read flag
  M-->>C1: 1
  C1->>M: read data
  M-->>C1: 0, old value (allowed without a barrier)
```
:::

### 3.6 Virtual memory

Programs use virtual addresses. The **MMU** turns them into physical ones, a page at a time (often 4 KB). The **TLB** caches recent translations.

1. TLB hit: go straight on.
2. TLB miss: walk the page tables in memory.
3. No valid entry, or no permission: **page fault**, and the OS decides what to do.

If the OS changes a page table, stale TLB entries must be removed on every core. Forgetting one gives rare, strange corruption. Devices have the same machinery: see the SMMU in [T02](../../topics/t02-soc-architecture/).

:::tip[Example: A stale translation]
A test changes a page table entry so that a virtual page points to a new buffer, then tells another core to read it. The other core still reads the old buffer. The test updated the entry in memory but never invalidated the TLB on the other core, so that core kept using its cached translation. With a TLB invalidate and a barrier, the read sees the new buffer. A hardware bug looks different: the old translation survives even after a correct invalidate.

```mermaid
flowchart LR
  VA["Virtual address"] --> TLB{"In TLB?"}
  TLB -- yes --> PA["Physical address"]
  TLB -- no --> W["Walk page tables"]
  W --> V{"Valid and allowed?"}
  V -- yes --> F["Fill TLB"] --> PA
  V -- no --> PF["Page fault to the OS"]
```
:::

### 3.7 Buses, registers and interrupts

**Memory-mapped I/O:** a device's registers appear at addresses. A write can start an action, and a read can clear a flag. So this memory is marked uncached, and C code uses `volatile` ([T06](../../topics/t06-embedded-c-cpp/)).

**One interrupt, step by step**

1. The device sets a status bit and raises its line, or writes a message to memory (MSI).
2. The interrupt controller applies priority and masks, and signals a core.
3. The core finishes or drops current work, saves the return address and cause, and jumps to the handler.
4. The handler reads the status, clears it **at the device**, and does the minimum.
5. The core returns to the program.

| | Level-triggered | Edge-triggered |
|---|---|---|
| Fires | While the line is active | When it changes |
| Typical bug | Handler forgets to clear the source: endless interrupts | An event arrives at a bad moment and is lost |

**Polling or interrupts?** Polling is quick and simple when events are frequent. Interrupts save work when they are rare. **DMA** lets a device copy data by itself and interrupt once at the end.

:::tip[Example: An interrupt storm]
After a driver change, the CPU spends 100% of its time in one interrupt handler. The handler reads the status register and handles the event, but forgets to write 1 to the status bit to clear it (the bit is W1C). The device keeps its line raised, so the interrupt fires again as soon as the handler returns. Clearing the cause at the device before the end-of-interrupt fixes it.

```mermaid
sequenceDiagram
  participant D as Device
  participant IC as Interrupt controller
  participant CPU as CPU handler
  D->>IC: raise line (status bit set)
  IC->>CPU: interrupt
  CPU->>D: read STATUS
  CPU->>D: write 1 to clear the bit (W1C)
  CPU->>IC: end of interrupt
  Note over D,CPU: Skip the W1C write and the line stays high, so the interrupt repeats forever
```
:::

### 3.8 RISC-V in one paragraph

RISC-V is an open instruction set. A small base (RV32I or RV64I) is extended by letters: M multiply, A atomics, F and D floating point, C compressed, V vector. There are three main privilege modes: machine (M), supervisor (S) and user (U). On a trap, the `mcause` register says why and `mepc` says where. **Profiles** fix a set of extensions so that software can rely on them: RVA23 makes vector mandatory for applications and the hypervisor extension mandatory for supervisors ([RISC-V](https://docs.riscv.org/reference/rva23/v1.0/rva23-profiles.html)). AI chips often use small RISC-V cores as controllers, so expect to read their program counter over JTAG.

:::tip[Example: An illegal-instruction trap at bring-up]
A RISC-V test core boots its first program and lands in the trap handler straight away. `mcause` reads 2, which is "illegal instruction", and `mepc` points at a vector instruction. The program was compiled with `-march=rv64gcv`, but this core was built without the V extension. Rebuilding with `-march=rv64gc` lets the program run. Reading `mcause` and `mepc` first saves hours of guessing.

```mermaid
flowchart LR
  P["Program runs"] --> X["Unsupported instruction"] --> T["Trap to machine mode"]
  T --> C["mcause = 2<br/>illegal instruction"]
  T --> E["mepc = address<br/>of the instruction"]
  C --> FIX["Check -march against<br/>the core's extensions"]
  E --> FIX
```
:::

## 4. How a validation engineer uses it

| Lab question | The architecture behind it |
|---|---|
| Is this test reaching the DRAM? | Cache size, prefetching, uncached mappings |
| Where is the core stuck? | Program counter, cause register, pipeline state |
| Why does it fail only with two cores? | Coherence, ordering, shared queues |
| Why is performance 30% low? | Miss rate, mispredictions, stalls, frequency |
| Why did the driver miss an event? | Interrupt type, masks, clear order |

**Scenario: data corruption that appears only with several cores (illustrative)**

1. **Symptom:** a stress test passes on one core and fails about once an hour on eight. One 64-byte block holds old data.
2. **Read the evidence:** exactly 64 bytes, aligned to 64. That is a cache line, so think of coherence and not of DRAM bits.
3. **Rule out memory:** no ECC errors, and the failure doesn't move with DRAM speed or temperature.
4. **Rule out software:** the locking code is reviewed and passes on earlier silicon.
5. **Raise the rate:** shrink the buffer so that many cores fight for a few lines, and add evictions. Now it fails every minute.
6. **Narrow it:** it needs one core evicting a modified line at the moment another core asks for it.
7. **Hand it over:** a 40-line test, the failing address, both cores' traces and the timing window. Design finds that the request was answered from memory before the write-back arrived.
8. **Close it:** a register setting that delays the reply as a workaround, an RTL fix, and a directed eviction-against-request test in pre-silicon.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| Core hangs, no output | Waiting for a bus reply, stuck in a handler, waiting on a lock | Halt over JTAG and read the program counter several times |
| Core restarts or jumps to a strange address | Corrupt stack, bad return address, instruction memory error | Cause and exception address registers, stack contents |
| Old data, exactly one line long | Coherence bug, or missing flush or invalidate | Is a device involved? Repeat with the cache off |
| Single flipped bits | Memory or interface margin, weak SRAM cell | ECC logs, V/F sweep, same address or same bit? |
| Works with prints added, fails without | Race; the print changed the timing | Trace to memory instead of printing |
| Fails only with optimization on | Missing `volatile` or fence | Compare the machine code |
| Interrupt storm | Source not cleared, or cleared too late | Device status register at handler exit |
| Lost interrupt | Edge missed while masked, event during clear | Count events at the device and in the handler |
| Memory test passes too quickly | It runs from cache | Compare the time with DRAM bandwidth |
| Correct result, poor speed | False sharing, conflict misses, thermal throttling | Performance counters, frequency log |

**A quick trick:** look at the size and alignment of corrupt data. One bit suggests a cell or a lane. 64 bytes suggests a cache line. 4 KB suggests a page or a mapping.

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Combinational | Output depends only on present inputs |
| Sequential | Output depends on stored state |
| FSM | Finite state machine |
| ISA | Instruction set: the contract between software and processor |
| Microarchitecture | How one processor implements the ISA |
| Hazard | A reason the pipeline can't simply continue |
| Forwarding | Sending a result straight to the next instruction |
| CPI, IPC | Cycles per instruction, instructions per cycle |
| Speculation | Doing work before knowing it's needed |
| Cache line | Block moved between cache levels, usually 64 bytes |
| Set, way | Row in a cache, slots in that row |
| Write-back | Memory is updated when the line is evicted |
| Eviction | Removing a line to make room |
| MESI | Common coherence protocol |
| Snoop | Checking other caches for a line |
| False sharing | Cores fight over a line without sharing data |
| Store buffer | Queue that holds writes before they reach the cache |
| Fence, barrier | Instruction that enforces memory order |
| Litmus test | Tiny program that checks ordering rules |
| MMU, TLB | Address translator, and its cache of translations |
| MMIO | Device registers accessed through addresses |
| MSI | Interrupt sent as a memory write |
| DMA | Device copies data without the CPU |
| Trap | Transfer to a handler because of an error, call or interrupt |

## 7. Hands-on practice

I ran all three: Python 3.13, GCC on a Linux server, and Icarus Verilog 12.0.

- [ ] **Exercise 1: a cache simulator** (45 minutes, Python). A common live-coding question.
  1. Type `simulate` yourself before you look at mine.
  2. Run it. Row by row gives 6.25% misses, which is 1 in 16, because a 64-byte line holds sixteen 4-byte integers. Column by column misses every time.
  3. Look at the last three lines: nine lines that share one set in an 8-way cache miss 100% of the time. With one line fewer it is 1%.
  4. Add counters for compulsory misses and for write-backs.

```python
from collections import OrderedDict


def simulate(addresses, size=32 * 1024, line=64, ways=8):
    """Count misses in a set-associative cache with LRU replacement."""
    sets = size // (line * ways)
    cache = [OrderedDict() for _ in range(sets)]
    misses = 0
    for a in addresses:
        block = a // line
        s = cache[block % sets]
        if block in s:
            s.move_to_end(block)
        else:
            misses += 1
            s[block] = True
            if len(s) > ways:
                s.popitem(last=False)
    return misses


def rate(addresses, **kw):
    addresses = list(addresses)
    return 100 * simulate(addresses, **kw) / len(addresses)


N = 256                                                        # 256 x 256 array of 4-byte ints
rows = [4 * (r * N + c) for r in range(N) for c in range(N)]
cols = [4 * (r * N + c) for c in range(N) for r in range(N)]
print(f"row by row        {rate(rows):6.2f}% miss")
print(f"column by column  {rate(cols):6.2f}% miss")

same_set = [i * 4096 for i in range(9)] * 100                  # 9 lines, one set, 8 ways
print(f"9 lines, 1 set    {rate(same_set):6.2f}% miss (8-way)")
print(f"8 lines, 1 set    {rate([i * 4096 for i in range(8)] * 100):6.2f}% miss (8-way)")
print(f"9 lines, 1 set    {rate(same_set, ways=16):6.2f}% miss (16-way)")
```

- [ ] **Exercise 2: measure your own computer's caches** (30 minutes, C on Linux)
  1. Save as `chase.c`, then run `gcc -O2 chase.c -o chase && ./chase`.
  2. Plot size against time. Each step up is a cache level running out. Compare with `lscpu`.
  3. On the server I used, it took 1.6 ns up to 32 KB, 5 to 7 ns up to 1 MB, and about 165 ns at 16 MB and above. Some of that upper range is still L3 or TLB misses, so don't call it pure DRAM.
  4. Explain why the list is shuffled, and why each load depends on the one before.

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void) {
    for (size_t kb = 16; kb <= 131072; kb *= 2) {
        size_t n = kb * 1024 / 64;                 /* one pointer per 64-byte line */
        void **mem = aligned_alloc(64, n * 64);
        size_t *order = malloc(n * sizeof *order);
        for (size_t i = 0; i < n; i++) order[i] = i;
        for (size_t i = n - 1; i > 0; i--) {       /* shuffle, to defeat the prefetcher */
            size_t j = (((size_t)rand() << 31) | (size_t)rand()) % (i + 1);
            size_t t = order[i]; order[i] = order[j]; order[j] = t;
        }
        for (size_t i = 0; i < n; i++)             /* each line points to the next one */
            mem[order[i] * 8] = &mem[order[(i + 1) % n] * 8];
        void **p = &mem[order[0] * 8];
        for (size_t i = 0; i < n; i++) p = *p;     /* warm up */
        struct timespec a, b;
        long steps = 5000000;
        clock_gettime(CLOCK_MONOTONIC, &a);
        for (long i = 0; i < steps; i++) p = *p;   /* each load waits for the last */
        clock_gettime(CLOCK_MONOTONIC, &b);
        double ns = ((b.tv_sec - a.tv_sec) * 1e9 + (b.tv_nsec - a.tv_nsec)) / steps;
        printf("%7zu KB  %6.1f ns%s\n", kb, ns, p ? "" : " ");
        free(mem); free(order);
    }
    return 0;
}
```

- [ ] **Exercise 3: a state machine in Verilog** (45 minutes). Needs `sudo apt install iverilog`.
  1. Draw the states of a detector for the pattern 1011, where overlaps count.
  2. Write it, then compare with mine. Run `iverilog -g2012 -o s seq.v && vvp s`. It reports hits after bits 4, 7 and 11.
  3. Change `default` so that a 1 goes to S0. The hit at bit 7 disappears. Explain why.
  4. Say whether this output is Moore or Mealy. (`hit_next` is Mealy, and `hit` is a registered copy of it.)

```verilog
module det1011 (input clk, rst_n, din, output reg hit);
  localparam S0 = 0, S1 = 1, S10 = 2, S101 = 3;
  reg [1:0] state, next;
  reg hit_next;
  always @(*) begin                    // combinational: next state and output
    hit_next = 1'b0;
    case (state)
      S0:      next = din ? S1   : S0;
      S1:      next = din ? S1   : S10;
      S10:     next = din ? S101 : S0;
      default: begin                   // S101
        next = din ? S1 : S10;         // reuse the tail, so overlaps count
        hit_next = din;
      end
    endcase
  end
  always @(posedge clk or negedge rst_n)   // sequential: only flops here
    if (!rst_n) begin state <= S0; hit <= 1'b0; end
    else        begin state <= next; hit <= hit_next; end
endmodule

module tb;
  reg clk = 0, rst_n = 0, din = 0;
  wire hit;
  reg [11:0] bits = 12'b1011_0111_0110;    // sent left to right
  integer i, hits = 0;
  det1011 dut (clk, rst_n, din, hit);
  always #5 clk = ~clk;
  initial begin
    #12 rst_n = 1;
    for (i = 11; i >= 0; i = i - 1) begin
      @(negedge clk) din = bits[i];
      @(posedge clk) #1 if (hit) begin
        hits = hits + 1; $display("hit after bit %0d", 12 - i);
      end
    end
    $display("%0d hits", hits); $finish;
  end
endmodule
```

## 8. Interview questions

### Theory

**1. What is the difference between combinational and sequential logic?**
Combinational output depends only on the inputs now. Sequential logic also has stored state, updated on a clock edge. A state machine combines them: flops for the state, and combinational logic for the next state and outputs.

**2. Latch or flip-flop, and how do you get a latch by accident?**
A latch passes data for a whole clock level, and a flop samples on an edge. You get an unwanted latch when a combinational block leaves an output unassigned in some branch, because the hardware must then remember the old value. Assign a default at the top of the block.

**3. What are pipeline hazards?**
Data hazards, when an instruction needs a result that isn't ready. Control hazards, when the next address depends on a branch. Structural hazards, when two instructions need one unit. Forwarding, prediction and extra units reduce them, and stalls handle what remains.

**4. Why do we need several cache levels?**
A memory can be small and fast or large and slow. Levels give most accesses the speed of the small one and the capacity of the large one. It works only because programs have locality.

**5. A cache is 32 KB, 8-way, with 64-byte lines. How many sets, and how is an address split?**
32,768 ÷ (64 × 8) = 64 sets. Six bits of offset, six bits of index, and the rest is the tag.

**6. Explain MESI, and why it needs the E state.**
Modified is the only copy, and newer than memory. Exclusive is the only copy, and matches memory. Shared may exist elsewhere. Invalid is unusable. E lets a core write to a line that it alone holds without telling anyone, which saves traffic for private data.

**7. Coherence or consistency?**
Coherence: all cores agree on the order of writes to one address. Consistency: the rules for when writes to different addresses become visible. A system can be perfectly coherent and still let two cores each read an old value because of store buffers.

**8. What happens from an interrupt to the return?**
The device raises it, the controller prioritizes it, the core saves its place and jumps to the handler, the handler clears the source and does short work, and the core returns. Mention that clearing can take time to reach the device, so read the register back before you return.

**9. Level or edge interrupts: what goes wrong with each?**
Level: if the source isn't cleared, it fires again without end. Edge: if two events merge, or one arrives while masked, it can be lost. For edge types, the handler should loop until the status is empty.

**10. What does a TLB do, and what bug does it invite?**
It caches address translations. If a page table changes and some core keeps the old entry, that core uses the wrong page. The result is rare corruption at page granularity.

### Scenario

**11. A program gets much slower when an array grows from 1 MB to 100 MB. Explain.**
It no longer fits in the caches, so many accesses go to DRAM. It may also run out of TLB reach. Check miss counters for each level. If the access pattern is regular, prefetching hides part of the cost, so compare with a random pattern.

**12. Your memory stress test passes in 2 seconds on 64 GB. What do you think?**
That would be 32 GB/s for one pass, so compare it with the known bandwidth. If one pass alone is near the limit, a test that claims many passes can't be real. Then check whether the compiler removed the reads, whether the data stayed in cache, and whether errors are counted at all. Inject an error on purpose. A test that can't fail proves nothing.

**13. Two threads each update their own counter, and eight threads run slower than one. Why?**
Most likely false sharing: the counters sit in one cache line, which moves between cores on every write. Align each counter to its own line and measure again. If nothing changes, look at locks, memory bandwidth and frequency drop.

**14. A core is hung. You have JTAG. What do you read?**
The program counter, several times. If it moves in a small loop, find what it is polling. If it doesn't move, the core is probably waiting for a load that never returned, so find the outstanding bus request. Read the cause and exception address registers, the interrupt state and the stack. Then ask which block owes the answer.

**15. A driver writes a command to memory, then rings a device's doorbell register. The device sometimes reads an old command. Why?**
Either the doorbell became visible before the command, or the command was still in a cache that the device doesn't see. Put a barrier between the two writes, and use coherent memory or flush the line. A bus trace settles it: look at the order of the two writes. It may appear on Arm and not on x86, because Arm allows more reordering.

**16. How would you validate a new cache-coherent block after silicon arrives?**
Start with directed tests for each state change. Then run random traffic on a few lines from many cores, so that conflicts are common, with a checker that knows which values are legal. Add evictions, DMA, power-state changes and litmus tests. Vary clock ratios and voltage. Confirm with performance counters that the rare transitions really happened, and list those that didn't.

**17. Measured performance is 15% below the pre-silicon model. How do you find out why?**
First make them comparable: frequency, memory speed, firmware and workload. Then compare counters stage by stage, such as instructions, miss rates and memory latency, and find the first one that differs. Test with small programs that stress one thing. Remember that the model may be the one that's wrong.

## 9. Self-check quiz

1. How many bits does one flip-flop store?
2. Name the three kinds of hazard.
3. What is the usual size of a cache line?
4. Which miss type does higher associativity reduce?
5. In which MESI states can a core write without asking?
6. Hit time 4 cycles, 10% misses, 100-cycle penalty: average access time?
7. What makes two cores read old values even though caches are coherent?
8. What does the TLB hold?
9. A handler never clears a level interrupt. What happens?
10. Corrupt data is exactly 64 bytes and aligned. What do you suspect?

<details>
<summary>Answers</summary>

1. One.
2. Data, control and structural.
3. 64 bytes.
4. Conflict misses.
5. Modified and Exclusive.
6. 14 cycles.
7. Store buffers, or another allowed reordering.
8. Recent address translations.
9. It fires again as soon as the handler returns.
10. A cache line: coherence, or a missing flush.

</details>

## 10. Resources

- [Stanford CS149 cache coherence slides](https://gfxcourses.stanford.edu/cs149/fall25content/media/cachecoherence/14_coherence.pdf) and [memory consistency slides](https://gfxcourses.stanford.edu/cs149/fall25content/media/sync_consistency/15_consistency.pdf). Free PDFs. The best place to start for sections 3.4 and 3.5.
- [Arm memory barriers explained](https://devblogs.microsoft.com/oldnewthing/20220812-00/?p=106968/), Raymond Chen, Microsoft. Free, short.
- [RISC-V RVA23 profile](https://docs.riscv.org/reference/rva23/v1.0/rva23-profiles.html). Free. For Etched #16.
- [HDLBits](https://hdlbits.01xz.net), Verilog problems in the browser. Free, from memory, so check that it's still up.
- *Computer Organization and Design*, Patterson and Hennessy. The standard first book; there are Arm and RISC-V editions. From memory.
- *Computer Architecture: A Quantitative Approach*, Hennessy and Patterson. Deeper, for reference. From memory.
- *Digital Design and Computer Architecture*, Harris and Harris. Good if the logic basics feel rusty. From memory.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
