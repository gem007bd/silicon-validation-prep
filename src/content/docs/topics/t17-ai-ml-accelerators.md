---
title: "T17 \u2014 AI/ML accelerator architecture"
description: "GPU, TPU, RDU, dataflow architectures, ML benchmarks, why validating them is different, graphics, media & display engines"
sidebar:
  label: "T17 AI/ML accelerator architecture"
  order: 17
---

:::note[What this guide covers]
GPU, TPU, RDU, dataflow architectures, ML benchmarks, why validating them is different, graphics, media & display engines

Practice with the [T17 interview questions](../../questions/t17-ai-ml-accelerators/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 to 5 hours in all.** First sitting: sections 1 and 3.0 to 3.4. Second: 3.5 to 3.9. Third: the questions and exercise 1.

1. **AI work is mostly matrix multiplication,** so accelerators are large arrays of multiply-add units, fed by fast memory.
2. **GPU:** many threads on flexible cores. **TPU:** large matrix units planned by a compiler. **RDU:** the program is laid out on the chip and data flows through it.
3. **Moving data costs more than computing with it,** in both time and energy.
4. **Compute-bound or memory-bound?** The roofline model answers this from one ratio: operations per byte moved.
5. **LLM serving has two phases.** Prefill reads the prompt and is compute-heavy. Decode writes tokens one by one and is usually memory-bound.
6. **Utilization can mislead.** 95% busy may mean 95% waiting on memory.
7. **Results may differ between chips and still be right,** because floating-point order changes the rounding. Validation needs a tolerance, or a deterministic mode.
8. **Silent data corruption** is the failure to fear. Checking for NaN finds only about 1% of cases in [one GPU fault study](https://arxiv.org/html/2605.04213v1).
9. **MLPerf** is the standard benchmark. Quote the version, the scenario and the system size.
10. **Display underrun:** the screen can't wait. If memory is late, the image breaks.

## 2. Why it matters

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| ML accelerators | 7: Google #5, 9, 10, 11, Etched #16, SambaNova #18, Annapurna Labs #21 |
| GPUs | 3: NVIDIA #2, Intel #3, Annapurna Labs #21 |
| AI benchmarks and neural-network workloads | 2: #3, #21 |
| Graphics, media and display | 2: Intel #3, Meta #6 |

## 3. Core concepts

### 3.0 The basics in plain words

- **A neural network** is layers of simple arithmetic. Each layer multiplies its input by a table of numbers (**weights**), adds, and applies a simple curve.
- **Training** finds the weights, using many chips for weeks. **Inference** uses them to answer.
- **A tensor** is a table of numbers with any number of dimensions.
- **A kernel** is one program that runs on the accelerator, such as "multiply these two matrices".
- **Why not a CPU?** A CPU is a few experts who can do anything. An accelerator is thousands of clerks doing the same sum at the same time.
- **Lower precision** (FP16, BF16, FP8) means smaller numbers, so more of them fit and move per second. The result is slightly less exact.

### 3.1 The shared shape

```
 Host CPU ──PCIe──> Command processor ──> Compute units (matrix + vector)
                                              │  on-chip SRAM: small, fastest
                                              │  HBM: large, fast
                                              └─ Links to other chips ──> scale-up network
```

:::tip[Example: Finding the bottleneck in the shared shape]
A new accelerator gives 40% of the expected throughput on one model. Its counters show the compute units idle half the time, waiting for data from on-chip memory, while the off-chip memory is far from busy. The problem is the data movement in between: the DMA engine was set to small transfers. Larger transfers bring throughput close to the target.

```mermaid
flowchart LR
  HBM["Off-chip memory<br/>HBM"] --> DMA["DMA / data movers"] --> SRAM["On-chip memory"] --> CU["Compute units<br/>matrix + vector"]
  CU --> SRAM
  DMA -. "small transfers:<br/>compute waits" .-> CU
```
:::

### 3.2 Three designs

| | GPU | TPU | RDU (SambaNova) |
|---|---|---|---|
| Idea | Thousands of threads | Large matrix units | The program becomes a pipeline on the chip |
| Who schedules | Hardware, at run time | Mostly the compiler | The compiler |
| On-chip memory | Caches plus shared local memory | Large software-managed buffers | Software-managed SRAM blocks |
| Strength | Flexible | Efficient on dense maths | Few trips to memory |
| Weakness | Overhead of moving data | Odd-shaped work fits poorly | Changing programs takes planning |
| Validation focus | Thread ordering, coherence, scheduling | Data patterns, compiler and hardware together | Network-on-chip, reconfiguration, tokens |

**Intel GPU vocabulary, for the current job:** in the Max series, an Xe-core has 8 vector engines, 8 matrix engines (XMX), 512 KB of L1 and 128 KB of shared local memory. The Max 1550 has two stacks with 64 Xe-cores each ([Intel](https://www.intel.com/content/www/us/en/docs/oneapi/optimization-guide-gpu/2025-2/intel-xe-gpu-architecture.html)). Rough translation for interviews: Xe-core ≈ NVIDIA SM, vector engine ≈ SIMD lane group, SLM ≈ shared memory.

**TPU, eighth generation:** 8t for training (216 GB HBM, 3D torus) and 8i for inference (288 GB HBM, 384 MB SRAM) ([Google](https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive?e=48754805)).

**RDU:** the SN40L has 1,040 compute units (PCU) and 1,040 memory units (PMU) per socket, joined by an on-chip network. Memory has three tiers: 520 MB SRAM, 64 GB HBM and up to 1.5 TB DDR ([paper](https://arxiv.org/html/2405.07518v2)).

:::tip[Example: Same model, three ways to fail]
The same model runs on a GPU, a TPU-like chip and a dataflow chip. On the GPU, a slow kernel shows up in hardware counters at run time. On the TPU-like chip and the dataflow chip, the compiler decides almost all scheduling, so a slow run usually traces back to the compiler's plan. Validation reads the compiler output there, not only the hardware counters.

```mermaid
flowchart TD
  M["Same model"] --> GPU["GPU:<br/>hardware schedules threads at run time"]
  M --> TPU["TPU:<br/>compiler schedules large matrix units"]
  M --> RDU["Dataflow chip:<br/>compiler maps the program to a pipeline"]
  GPU --> G2["Debug with run-time counters"]
  TPU --> T2["Debug the compiler's schedule"]
  RDU --> T2
```
:::

### 3.3 Systolic arrays

```
              weights are loaded and stay in place
               w11   w12   w13
 inputs ──>   [×+]─>[×+]─>[×+]
               │     │     │
 inputs ──>   [×+]─>[×+]─>[×+]        each cell: multiply, add, pass it on
               │     │     │
               ▼     ▼     ▼
              partial sums flow down to the outputs
```

A value is read from memory once and used by many cells. That saves energy. For validation it's also useful: each cell's effect on the output is known, so a wrong result can be traced to a cell (exercise 1).

:::tip[Example: One wrong cell in a 128 × 128 array]
A matrix multiply gives wrong values in one column of the output. Because each cell in a systolic array has a known effect on the output, the engineer feeds a pattern with one non-zero input row and one non-zero weight column. Only one output should be non-zero, and its value points to the cell at row 37, column 91, whose multiplier has a stuck bit.

```mermaid
flowchart LR
  W["Weights loaded in the cells"] --> ARR["Systolic array<br/>data flows across,<br/>partial sums flow down"]
  IN["Inputs flow in from the left"] --> ARR
  ARR --> OUT["Outputs at the bottom"]
  OUT --> ONE["One-hot test pattern:<br/>locates cell (37, 91)"]
```
:::

### 3.4 Roofline: compute or memory?

**Attainable speed = the smaller of:** peak compute, or memory bandwidth × operations per byte.

```
 speed │            ________________ peak compute
       │          /
       │        /   <- slope is memory bandwidth
       │      /
       └────┴────────────────────── operations per byte
         memory-bound │ compute-bound
```

The corner is the **balance point** ([NERSC](https://docs.nersc.gov/tools/performance/roofline/)). A chip with 100 TFLOP/s and 2 TB/s balances at 50 operations per byte. A kernel doing 2 per byte can reach only 4 TFLOP/s, 4% of peak, **and nothing is broken.** Always work this out before calling a slow result a bug.

:::tip[Example: Memory-bound, not compute-bound]
A kernel reaches only 4 TFLOP/s on a chip with 100 TFLOP/s peak. It does 2 operations per byte, and the chip has 2 TB/s, so its ceiling is 2 × 2 = 4 TFLOP/s. The kernel is running at its memory roof. Fusing it with the next kernel, so data is reused before it goes back to memory, raises its operations per byte and its speed.

```mermaid
flowchart LR
  K["Kernel: 2 ops per byte"] --> CEIL["Ceiling: 2 × 2 TB/s = 4 TFLOP/s"]
  CEIL --> MEAS["Measured: 4 TFLOP/s<br/>at the memory roof"]
  MEAS --> FUSE["Fuse kernels:<br/>more ops per byte"]
```
:::

### 3.5 LLM inference in one page

| Phase | Does | Usual limit | Measure |
|---|---|---|---|
| Prefill | Reads the whole prompt at once | Compute | Time to first token |
| Decode | Makes one token at a time, reading all weights each step | Memory bandwidth | Time per token |

- **KV cache** keeps earlier results so they aren't recomputed. It grows with the conversation and fills HBM.
- **Batching** serves many users per weight read, which raises throughput and also waiting time.
- **Mixture of experts** uses part of the model for each token. Traffic between chips becomes uneven.

:::tip[Example: First token fast, later tokens slow]
An LLM serving test shows a fast time to first token but slow time per token. Prefill reads the whole prompt at once and is limited by compute, which is fine. Decode reads all the weights for every token and is limited by memory bandwidth. A memory-bandwidth counter at 90% during decode confirms it, so the team tests a larger batch, which shares each weight read across more requests.

```mermaid
flowchart LR
  P["Prefill:<br/>whole prompt at once<br/>limit: compute<br/>metric: time to first token"] --> D["Decode:<br/>one token at a time,<br/>read all weights + KV cache<br/>limit: memory bandwidth<br/>metric: time per token"]
```
:::

### 3.6 Many chips together

- **Data parallel:** each chip has a copy, and they average results (**all-reduce**).
- **Tensor parallel:** one layer is split across chips. It needs very fast links.
- **Pipeline parallel:** different layers on different chips.

**The slowest chip sets the pace,** because all of them wait at each exchange. A chip that is 5% slow slows the whole job. So chip-to-chip variation is a validation result, not just a curiosity.

:::tip[Example: The slowest chip sets the pace]
Training on 64 chips is 20% slower than on 32, per chip. A per-chip timeline shows that each step waits for one chip, which finishes its compute late. That chip runs at a lower clock because it is hotter than the others. Fixing its cooling removes the wait, because all chips must finish before the all-reduce can complete.

```mermaid
flowchart LR
  C1["Chip 1: done"] --> AR["All-reduce:<br/>waits for everyone"]
  C2["Chip 2: done"] --> AR
  C3["Chip 3: late, hot and throttled"] --> AR
  AR --> NEXT["Next step starts"]
```
:::

### 3.7 Benchmarks

**MLPerf** has training and inference suites. Inference v6.1, [September 2026](https://mlcommons.org/2026/09/mlperf-inference-v6-1-results/), added end-to-end retrieval and edge agentic tests, with 30 submitters. For validation, small **micro-benchmarks** (one matrix size, one memory pattern, one all-reduce) are often more useful, because a miss points to one block.

:::tip[Example: A micro-benchmark points at the cause]
A full benchmark score is 8% lower on a new stepping, but it can't say why. The team runs micro-benchmarks: one matrix size, one memory pattern, one all-reduce. Matrix and all-reduce results match the old stepping, but the memory pattern is 15% slower. That narrows the regression to the memory path, which a full benchmark alone could not have shown.

```mermaid
flowchart LR
  FULL["Full benchmark:<br/>8% lower, cause unknown"] --> MB["Micro-benchmarks"]
  MB --> M1["Matrix multiply: same"]
  MB --> M2["All-reduce: same"]
  MB --> M3["Memory pattern: 15% slower"]
  M3 --> CAUSE["Look at the memory path"]
```
:::

### 3.8 Why validating these chips is different

| Difference | What to do about it |
|---|---|
| Huge regular arrays | Use patterns that isolate one unit |
| Wrong answers may look plausible | Compare with a golden result, bit-exact where possible |
| Rounding depends on order | Use a deterministic mode, or a justified tolerance |
| Power swings are large and sudden | Test sharp idle-to-full steps, synchronized across the chip |
| Hardware and compiler are designed together | Save the compiler version with every result |
| Jobs last weeks on thousands of chips | Rare errors matter: test for long, on many parts |

**Silent data corruption, some numbers.** In a [2026 fault-injection study](https://arxiv.org/html/2605.04213v1) of a data-center GPU model, only about 1% of corruptions were NaN or infinity. About half were results turned to zero, and most bit flips changed more than one bit. It used simulated stuck-at faults on a reduced model, so treat the percentages as a guide. The lesson: compare values, don't only look for NaN.

:::tip[Example: A plausible but wrong answer]
A model's accuracy drops from 76.1% to 75.9% on new silicon. That looks like normal noise, but the team compares outputs bit-exact against a golden run in a deterministic mode. One layer's outputs differ in the last bits on every run. A rounding mode in one unit was set wrong. Without a bit-exact comparison, it would have passed as "close enough".

```mermaid
flowchart LR
  RUN["Run on new silicon<br/>deterministic mode"] --> CMP["Compare bit-exact<br/>with golden result"]
  CMP --> D{"Identical?"}
  D -- no --> L["Find the first layer that differs"] --> U["Unit with wrong rounding mode"]
  D -- yes --> OK["Pass"]
```
:::

### 3.9 Graphics, media and display

- **Graphics pipeline:** vertices → triangles → pixels → shading → final image. Uses the same cores as compute, plus fixed-function blocks.
- **Media engine:** fixed hardware that encodes and decodes video. Validate with conformance streams and bit-exact output.
- **Display engine:** reads finished frames from memory and sends them to the screen at a fixed rate.

**Display is hard real-time.** For 4K at 60 Hz with 4 bytes per pixel, it needs about 2 GB/s without a break. A small FIFO covers short delays. If memory is late for longer than the FIFO lasts, it runs empty: an **underrun**, seen as flicker, lines or a blank screen. **Watermarks** tell the engine how early to ask for data. Intel's Linux driver reports underruns in the kernel log and calls them useful for debugging [watermark settings](https://docs.kernel.org/gpu/intel-display/fifo-underrun.html). It reports the first one, then turns the interrupt off until the next mode change, so **one message can hide many underruns**.

:::tip[Example: A display that tears at 120 Hz]
A display shows tearing at 120 Hz but not at 60 Hz. The display engine reads frames on a fixed schedule, and at 120 Hz the memory requests from a busy GPU delay it past its deadline. The fix is higher memory priority for the display engine. A conformance stream on the media engine is also checked bit-exact, since video output must match the reference exactly.

```mermaid
flowchart LR
  G["Graphics:<br/>vertices to pixels"] --> FB["Frame buffer in memory"]
  MED["Media engine:<br/>encode and decode"] --> FB
  FB --> DISP["Display engine:<br/>fixed deadline per frame"] --> SCR["Screen at 120 Hz"]
```
:::

## 4. How a validation engineer uses it

1. **Unit level:** directed patterns per compute unit, compared with a software model.
2. **Kernel level:** matrix multiply, convolution and memory copy at many sizes, for correctness and speed.
3. **Model level:** real networks, compared layer by layer with a reference.
4. **System level:** many chips, all links busy, long runs, hot.
5. **Power:** sharp load steps while checking results, not only voltage.

**Scenario: a model runs at 40% of expected throughput (illustrative)**

| Step | Finding |
|---|---|
| 1. Check the expectation with a roofline | 100% was never possible; about 70% was. The real gap is 40 against 70 |
| 2. Check clocks | Steady, no throttling |
| 3. Read the timeline | The accelerator is idle 35% of each step |
| 4. Look at what it waits for | The next batch from the host |
| 5. Replace input with synthetic data | Throughput rises to 66% |
| 6. Look at the host | Data preparation runs on too few CPU threads |

**Lesson:** the silicon was fine. Step 5 is the key experiment, because it removes the host from the picture.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | Steps |
|---|---|---|
| Loss becomes NaN | Overflow, bad data, software bug, hardware | Same step on another chip; if it repeats there, it's software or data |
| Slightly wrong result, no error | Marginal compute unit, memory path | Bit-exact replay, one-hot patterns, V/F sweep |
| Results differ from run to run | Order of additions, race, hardware | Deterministic mode first |
| One chip slower than others | Throttling, retries, weaker silicon | Clock, temperature and link counters |
| Good alone, slow in a cluster | Slow link or all-reduce | Bandwidth per link, all links active |
| Hang in a collective | One chip stopped; the others wait | Find who didn't arrive, not who is waiting |
| Crash when a kernel starts | di/dt droop | Ramp the load slowly; if fixed, look at power |
| Low utilization | Host input, small batches | Synthetic data, larger batch |
| High utilization, slow | Memory-bound, or retries | Memory counters, roofline |
| Display flicker | Underrun, link error, wrong timing | Kernel log, reduce memory load, lower resolution |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Accelerator | Chip built for one kind of work |
| MAC | Multiply-accumulate |
| Tensor | Multi-dimensional table of numbers |
| Kernel | Program that runs on the accelerator |
| SIMD, SIMT | One instruction on many data items or threads |
| Xe-core, SM | Intel and NVIDIA names for a GPU building block |
| SLM | Shared local memory |
| Systolic array | Grid that passes data from cell to cell |
| Dataflow | Data arriving triggers the work |
| PCU, PMU | SambaNova's compute and memory units |
| BF16, FP8 | Low-precision number formats |
| Quantization | Using smaller numbers in a trained model |
| Arithmetic intensity | Operations per byte moved |
| Roofline | Model of the best possible speed |
| Prefill, decode | The two phases of LLM serving |
| KV cache | Saved attention results |
| All-reduce | Combining results across all chips |
| Straggler | The slow chip that others wait for |
| SDC | Silent data corruption |
| Golden result | Trusted reference output |
| di/dt | Speed of current change |
| Throttling | Slowing down to stay within power or heat limits |
| Underrun | Buffer runs empty when data is late |
| Watermark | Level at which more data is requested |
| MLPerf | Industry AI benchmark suite |

## 7. Hands-on practice

I ran both programs. They need Python, and the first needs NumPy.

- [ ] **Exercise 1: locate a faulty cell in a matrix unit** (40 minutes)
  1. Run the code. One cell of an 8×8 grid adds 1 to its product.
  2. With random data, the errors all fall in output column 5. That gives the column, not the row.
  3. With an identity matrix, each input row uses one grid row, so the fault is pinned to cell (3, 5).
  4. Change the fault so that it fails only for products above 40. The identity test now misses it. Design a pattern that catches it.

```python
import numpy as np


def faulty_matmul(a, b, bad_cell=None, error=1):
    """Weight-stationary grid: cell (k, j) holds b[k, j] and adds a[i, k] * b[k, j] to column j."""
    n, k_size = a.shape
    out = np.zeros((n, b.shape[1]), dtype=np.int64)
    for k in range(k_size):
        for j in range(b.shape[1]):
            product = a[:, k] * b[k, j]
            if bad_cell == (k, j):
                product = product + error * (a[:, k] != 0)    # fails only on non-zero inputs
            out[:, j] += product
    return out


size, bad = 8, (3, 5)
rng = np.random.default_rng(0)
a, b = rng.integers(-9, 10, (size, size)), rng.integers(-9, 10, (size, size))

wrong = faulty_matmul(a, b, bad) != a @ b
print("random data, wrong output columns:", sorted(set(np.where(wrong)[1].tolist())))

identity = np.eye(size, dtype=np.int64)                       # one-hot rows isolate one grid row
wrong = faulty_matmul(identity, b, bad) != b
print("identity input, wrong (row, column):", [tuple(map(int, p)) for p in np.argwhere(wrong)])
```

- [ ] **Exercise 2: use a roofline** (15 minutes)
  1. Run the code with the made-up chip.
  2. Put in the TPU 8t figures: 12,600 TFLOP/s in FP4 and 6.528 TB/s. What is the balance point?
  3. Which common operations could ever reach peak on it?

```python
def attainable(peak_tflops, bandwidth_tb_s, flops_per_byte):
    return min(peak_tflops, bandwidth_tb_s * flops_per_byte)


PEAK, BANDWIDTH = 100.0, 2.0                      # made-up accelerator
print(f"balance point: {PEAK / BANDWIDTH:.0f} FLOP per byte")
for name, intensity in (("vector add", 0.08), ("LLM decode, batch 1", 2), ("large matrix multiply", 300)):
    speed = attainable(PEAK, BANDWIDTH, intensity)
    limit = "compute" if speed == PEAK else "memory"
    print(f"{name:22s} {speed:6.1f} TFLOP/s  {speed / PEAK:4.0%} of peak, {limit}-bound")
```

- [ ] **Exercise 3: profile a small model** (1 hour)
  1. Install PyTorch and run a small image model with its built-in profiler, on a CPU if needed.
  2. List the five most expensive operations.
  3. Double the batch size. Which operations slow down in proportion, and which don't? *I didn't run this one.*

## 8. Interview questions

### Theory

**1. How do a GPU and a TPU differ?**
A GPU schedules many threads in hardware and handles varied work. A TPU is built around large matrix units, with the compiler planning data movement. The GPU is more flexible. The TPU spends less energy on control for dense maths.

**2. What is a dataflow architecture?**
The program's operations are placed on the chip, and data streams from one to the next. Results go straight to the next unit instead of back to memory. The cost is compile time and less flexibility.

**3. What does compute-bound or memory-bound mean?**
Whether arithmetic or data movement sets the speed. Divide operations by bytes moved and compare with the chip's balance point. Below it, faster memory helps. Above it, faster compute helps.

**4. Why is LLM decode usually memory-bound?**
Each token needs a pass over the weights but only about two operations per weight. The chip can do far more arithmetic than memory can feed. Batching helps by sharing each weight read among users.

**5. Why use FP8 or BF16, and what must you validate?**
They cut memory traffic and power. Validate rounding, overflow and underflow, special values, conversions between formats, and whether model accuracy holds.

**6. Why can two correct chips give different answers?**
Floating-point addition isn't associative. If the order of a parallel sum changes, the last bits change. A deterministic mode fixes the order, so any difference then means a fault.

**7. What is all-reduce, and why does it matter for validation?**
Every chip contributes data and all receive the combined result. It uses all links at once and makes everyone wait for the slowest, so it exposes weak links and slow chips.

**8. Why is di/dt a bigger problem on AI chips?**
Thousands of units start together when a kernel begins. Current can jump by hundreds of amps very quickly, and the supply dips before the regulator reacts. The dip can cause timing errors, even wrong results without a crash.

**9. What is a display underrun?**
The display engine's FIFO runs empty because memory delivered pixels too late. The cause is usually latency, not average bandwidth. Watermarks set how early it asks.

### Scenario

**10. A model runs at 40% of expected throughput. Find the bottleneck from traces.**
First check the expectation with a roofline. Then split each step into compute, memory wait, communication, host wait and idle. Run one experiment per suspect: synthetic data removes the host, one chip removes the network, a lower memory clock shows memory sensitivity. Fix the largest part, then measure again.

**11. The display flickers only when a compute job runs. What is your theory?**
The compute job competes for memory, so display reads arrive late and the FIFO underruns. Check the kernel log for an underrun, remembering that only the first is reported. Then test: lower the resolution (needs less), slow the compute job's memory traffic, or raise the watermark or display priority. If flicker follows memory **latency** rather than power or temperature, the theory holds. If not, check the supply and the display link next.

**12. One chip out of 1,000 gives a wrong result about once a day.**
Take it out of production and keep it. Replay the failing step bit-exact in a loop. Narrow by unit using patterns, and by condition using voltage, frequency and temperature. Turn the most sensitive pattern into a screen, then run it on the other 999, because there may be more.

**13. GPU utilization shows 95%, but the job is slow.**
That counter often means only that something was running. Look at real operations per second, memory stalls and clock speed. A memory-bound kernel can look fully busy at 5% of peak.

**14. How would you validate a matrix unit on first silicon?**
Zeros, ones and identity to prove the wiring. One-hot patterns to test each cell. Extreme and special values for number handling. Random data against a software model for coverage. Then full-power runs with sharp load steps at voltage corners, checking every result.

**15. After a compiler update, one model is 10% slower. Is the hardware involved?**
Run the old binary on the same chip. If it's still fast, the compiler changed something. Compare the two for memory traffic and scheduling. If the old binary is slow too, look at clocks, firmware and temperature. This is why each result needs its full software version saved.

**16. An interviewer asks how a trace analyzer you built finds bottlenecks.**
Cover four things: what the trace contains, how you match start and end events, how you attribute waiting time to a cause, and how you checked that it was right. Then give one real bottleneck it found, within what the employer allows you to share.

## 9. Self-check quiz

1. What is the main operation in neural networks?
2. A chip has 200 TFLOP/s and 4 TB/s. What is its balance point?
3. Which LLM phase is usually memory-bound?
4. Who schedules work on a TPU, mostly?
5. Why is looking for NaN not enough?
6. In a hung collective, which chip do you look for?
7. What does synthetic input data rule out?
8. Why does an identity matrix help to locate a bad cell?
9. What does a watermark control?
10. Which three details must you give with an MLPerf score?

<details>
<summary>Answers</summary>

1. Matrix multiplication.
2. 50 operations per byte.
3. Decode.
4. The compiler.
5. Most corrupted values look like normal numbers.
6. The one that never arrived.
7. The host and the input pipeline.
8. Each input row exercises a single row of the grid.
9. How early the display engine asks for more data.
10. The version, the scenario and the system size.

</details>

## 10. Resources

- [Intel Xe GPU architecture](https://www.intel.com/content/www/us/en/docs/oneapi/optimization-guide-gpu/2025-2/intel-xe-gpu-architecture.html). Free. Use it to describe the current work in public terms.
- [TPU 8t and 8i deep dive](https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive?e=48754805), Google. Free. Read before a Google interview.
- [SN40L paper](https://arxiv.org/html/2405.07518v2), SambaNova. Free.
- [Roofline guide](https://docs.nersc.gov/tools/performance/roofline/), NERSC. Free.
- [GPU silent data corruption study](https://arxiv.org/html/2605.04213v1), 2026. Free.
- [Cores that don't count](https://research.google/pubs/pub50337/), Google, 2021. Free.
- [MLPerf results](https://results.mlcommons.org/). Free. Link found by search, not opened.
- *Computer Architecture: A Quantitative Approach*, Hennessy and Patterson. Has a chapter on domain-specific architectures, including the TPU. From memory.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
