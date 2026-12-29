---
title: "T13 \u2014 Power, thermal & performance validation"
description: "Power management, DVFS, switching power supplies, Bode/Nyquist, thermal testing, performance counters & KPIs"
sidebar:
  label: "T13 Power, thermal & performance validation"
  order: 13
---

:::note[What this guide covers]
Power management, DVFS, switching power supplies, Bode/Nyquist, thermal testing, performance counters & KPIs

Practice with the [T13 interview questions](../../questions/t13-power-thermal-performance/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 5 hours in all.** First sitting: sections 1 to 3.4 (power). Second: 3.5 to 3.8. Third: sections 4 and 5, then the questions. For AI silicon roles, start with power, throttling and the roofline. Bode and Nyquist matter mainly for NVIDIA #1.

1. **Power = dynamic + leakage.** Dynamic ≈ activity × C × V² × f. Leakage grows with voltage and, steeply, with temperature.
2. **Voltage is the strongest lever.** Lowering voltage and frequency together cuts dynamic power roughly with the cube ([Cambridge notes](https://www.cl.cam.ac.uk/teaching/1617/SysOnChip/materials.d/sp2-power/zhp32600611b.html)).
3. **DVFS order:** going up, raise voltage first, then frequency. Going down, lower frequency first.
4. **Droop has stages.** The first is on the die, at about 100 to 400 MHz ([UPC paper](https://www.cs.upc.edu/~jordicf/gavina/BIB/files/VoltageNoise_ISVLSI2017.pdf)), too fast for the regulator.
5. **Throttling explains many "slow chip" reports.** Read the reason bits before anything else.
6. **Average power isn't peak power.** One accelerator specification gives an example of twice TDP for up to 20 µs ([OCP](https://opencompute.org/documents/oai-oam-base-specification-r2-0-v0-75-2-pdf)).
7. **Regulator stability:** at least 45° phase margin and about 10 dB gain margin ([TI](https://www.ti.com/lit/slup340)).
8. **Junction temperature = reference temperature + power × thermal resistance.** Don't use datasheet θJA for a real system.
9. **Roofline:** attainable speed = min(peak compute, memory bandwidth × operations per byte).
10. **A number without its conditions is not a result.** State workload, voltage, clocks, temperature, firmware and averaging.

## 2. Why it matters

**14 of 21 jobs** name something in this guide: #1, 2, 3, 4, 5, 6, 9, 10, 11, 14, 18, 19, 20 and 21.

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| Power management and power validation | 10 jobs: #2, 3, 4, 5, 6, 9, 10, 19, 20, 21 |
| Performance validation and KPIs | 10 jobs: #3, 4, 5, 6, 9, 10, 11, 14, 18, 21 |
| Thermal testing and debug | #1, 4, 19 |
| Performance monitors and checkers | #3, 4 |
| Switching supplies, Bode and Nyquist | #1 |
| Control systems fundamentals | #2 |

## 3. Core concepts

### 3.0 The basics in plain words

- **Power** is energy per second. All of it becomes heat, so power and temperature are one problem.
- **A transistor uses energy when it switches** (dynamic power) and also leaks a little while idle (leakage).
- **Faster needs more voltage,** because transistors switch faster at higher voltage. That is why speed costs so much power.
- **A regulator** turns 12 V or 48 V into the low voltage the chip needs, and corrects itself all the time using feedback.
- **Throttling** is the chip slowing itself down to stay within a limit of power, current or temperature.
- **Performance** is useful work per second. **A KPI** (key performance indicator) is the performance number the team agreed to be judged on.

### 3.1 Where the power goes

  P = α × C × V² × f  +  V × I_leak(V, T)

α is the share of the chip that switches. α × C together is often called **Ceff**. It is the number that changes with the workload.

*Worked example (made-up chip, 180 nF Ceff, 45 W leakage at 0.75 V and 60 °C):*

| Point | Dynamic | Leakage | Total | MHz per W |
|---|---|---|---|---|
| 0.75 V, 1.8 GHz | 182 W | 45 W | 227 W | 7.9 |
| 0.65 V, 1.5 GHz | 114 W | 29 W | 143 W | 10.5 |

Frequency falls 17%, and power falls 37%. That is why data centers often run below the maximum clock.

**How to separate the two on silicon:** hold voltage and temperature, then sweep frequency. The slope gives Ceff. The value at zero frequency is leakage. Exercise 1 does this.

:::tip[Example: Splitting measured power into its two parts]
A chip draws 180 W running a workload and 60 W idle at the same voltage and temperature. The idle number is mostly leakage, so about 120 W is dynamic. When the team raises voltage by 10%, the dynamic part grows by about 21% (V²), while leakage grows even faster because it rises steeply with voltage and heat. Measuring idle at each voltage and temperature lets them model both parts separately.

```mermaid
flowchart LR
  P["Total power<br/>180 W"] --> D["Dynamic:<br/>α × C × V² × f<br/>about 120 W, depends on workload"]
  P --> L["Leakage:<br/>V × I_leak(V, T)<br/>about 60 W, rises with heat"]
```
:::

### 3.2 Power management features

| Feature | What it does | Typical bug |
|---|---|---|
| Clock gating | Stops the clock to idle logic | Block wakes late or loses a cycle |
| Power gating | Cuts supply to an idle block | State not restored, isolation missing, current surge at wake |
| DVFS | Moves between voltage/frequency pairs | Wrong order, or voltage not settled |
| AVFS | Adjusts voltage to each chip and its conditions | Sensor error sets voltage too low |
| Power capping | Keeps average power under a limit | Oscillates, or reacts too slowly |
| Sleep states | Deeper idle with slower wake | Hang on exit |

```
 Going UP                              Going DOWN
 1. raise voltage                      1. lower frequency
 2. wait until it has settled          2. confirm the new clock is in use
 3. raise frequency                    3. lower voltage

 Safe rule: the voltage is always enough for the clock that is running now.
```

**How to validate DVFS:** visit every allowed pair of states, not just neighbours. Do it under load, at voltage and temperature corners, thousands of times. Check data during the change, transition time, and that the final voltage and clock match the request.

:::tip[Example: Waking up from power gating]
A block works after cold boot but returns wrong results after its first power-gating cycle. Its configuration registers were not retention flops, so they came back at default values, and the driver never restored them. Adding a restore step to the wake-up flow fixes it. A second test now turns the block off and on a thousand times, checking results each time.

```mermaid
stateDiagram-v2
  [*] --> Active
  Active --> ClockGated: idle a few cycles
  ClockGated --> Active: work arrives
  Active --> PowerGated: idle a long time, save state
  PowerGated --> Active: wake, restore state, check results
```
:::

### 3.3 Droop and power delivery

When many circuits switch on at once, the supply dips. The dip comes in stages, each fed by a slower part of the network:

| Stage | Set by | Speed |
|---|---|---|
| First droop | Die capacitance and bump inductance | About 100 to 400 MHz, nanoseconds |
| Second droop | Package | Slower |
| Third droop | Board | Slowest; regulator response matters |

Source for the stages: [UPC](https://www.cs.upc.edu/~jordicf/gavina/BIB/files/VoltageNoise_ISVLSI2017.pdf). **IR drop** is different: a steady loss from resistance that follows current.

**Defences:** extra voltage (guardband), capacitance, slower ramp of activity, and **adaptive clocking**, which stretches the clock during a dip. On AMD's Steamroller, a first and second droop together could cost 10 to 15% of voltage. The clock stretched by 7% once voltage fell 2.5%, which allowed up to 9% lower minimum voltage at 4 GHz ([Real World Tech](https://www.realworldtech.com/steamroller-clocking/)).

**Load line:** some regulators lower the voltage on purpose as current rises. That leaves room for the spike when load is removed. *Example:* 97.5 µΩ × 240 A = 23.4 mV of planned drop ([Infineon](https://www.infineon.com/assets/row/public/documents/24/42/infineon-dcdc-fpga-load-line-applicationnotes-en.pdf)). Check for one before you report "voltage is low under load".

Board-side measurement, target impedance and capacitors are in [T18](../../topics/t18-boards-and-bench-measurement/).

:::tip[Example: Errors that follow a sudden load]
A compute test fails only at the moment all cores start together. A fast scope on the on-die sense pins shows the core rail dipping by 80 mV within a few nanoseconds: first droop. Slowly ramping the load, or enabling the chip's droop detector to lower the clock briefly, removes the failures. The rail's average voltage had looked perfectly fine all along.

```mermaid
flowchart LR
  LOAD["All cores start together"] --> D1["First droop<br/>ns: die capacitance, bumps"]
  D1 --> D2["Second droop<br/>package"]
  D2 --> D3["Third droop<br/>board and regulator"]
  D1 --> FAIL["Timing fails at the dip"]
  FIX["Ramp load slowly or<br/>let the droop detector slow the clock"] -.-> D1
```
:::

### 3.4 Limits and throttling

A high-power chip obeys several limits at once, and the lowest one wins:

```
 workload wants ──► min( voltage/frequency curve, power cap, current limit, temperature limit ) ──► actual clock
```

**Read the reason, don't guess it.** NVIDIA GPUs, for example, report why clocks are reduced ([NVML](https://docs.nvidia.com/deploy/nvml-api/group__nvmlClocksEventReasons.html)):

| Reason | Meaning |
|---|---|
| SW power cap | Clocks lowered to stay within the set power limit |
| SW thermal slowdown | Clocks lowered to stay within the maximum operating temperature |
| HW slowdown | Clocks cut by half or more: heat, an external power-brake signal or very high draw |
| HW power brake | The system power supply asked for it |

**Peaks matter as well as averages.** An example table in the OCP accelerator module draft allows 2 × TDP for 20 µs, 1.5 × for 5 ms and 1.1 × for 20 ms ([OCP OAM r2.0 v0.75](https://opencompute.org/documents/oai-oam-base-specification-r2-0-v0-75-2-pdf)). A meter that averages over 100 ms shows none of this.

:::tip[Example: Reading why the clock dropped]
A GPU benchmark runs 15% slower on one server. The clock is lower, and the engineer reads the throttle reason instead of guessing: it says "HW slowdown, thermal". The heatsink on that server was not seated well. On another server, the reason said "SW power cap", and the fix was a power-limit setting, not cooling.

```mermaid
flowchart TD
  L1["Power limit"] --> MIN{"Lowest limit wins"}
  L2["Temperature limit"] --> MIN
  L3["Current limit"] --> MIN
  L4["Reliability voltage limit"] --> MIN
  MIN --> CLK["Clock you get"]
  CLK --> R["Read the throttle reason,<br/>don't guess"]
```
:::

### 3.5 Switching regulators and control loops

A **buck converter** switches the input on and off quickly and smooths the result with an inductor and capacitors.

```
 12 V ──[switch]──┬──[ inductor ]──┬──► 0.75 V ──► chip
                  │                │
               [switch]        [capacitors]
                  │                │
 gnd ─────────────┴────────────────┘
        ▲                          │
        └── PWM ◄── compensator ◄──┘  feedback
```

- On-time share ≈ Vout / Vin: 0.75 / 12 = 6.25%.
- **Multiphase** regulators run several of these in turn. Ripple partly cancels, and each phase carries part of the current.

**Control theory in four lines**

1. Feedback compares the output with a target and corrects the error.
2. Every loop has delay. A correction that arrives half a cycle late *adds* to the error.
3. **Crossover** is the frequency where the loop's gain falls to 1 (0 dB). It sets how fast the loop reacts.
4. **Phase margin** is how far the delay is from half a cycle (180°) at crossover. **Gain margin** is how far the gain is below 1 when the delay reaches 180°.

*Software analogy:* a retry policy with stale metrics. If you react strongly to old data, you overshoot and oscillate.

| Measure | Usual goal | If it's too low |
|---|---|---|
| Phase margin | 45° or more ([TI](https://www.ti.com/lit/slup340)); 40° to 70° ([Analog Devices](https://www.analog.com/en/resources/technical-articles/power-supply-design-how-bode-plots-can-help.html)) | Ringing after a load step, then oscillation |
| Gain margin | 6 dB minimum, 10 dB good ([TI](https://www.ti.com/lit/slup340)) | Small part changes make it unstable |
| Crossover | A fifth to a tenth of switching frequency ([TI](https://www.ti.com/lit/slup340)) | Low: slow recovery, deep dips |

**Bode plot:** gain and phase against frequency on two charts. Read margins directly.
**Nyquist plot:** the same data as one curve. For a loop whose parts are each stable, the closed loop is unstable if the curve goes around the point −1. The closest distance to −1 is one honest measure of margin, and it catches cases where both classic margins look fine.

**How to measure it:** put a small resistor in the feedback path ([about 20 Ω](https://ti.com/lit/pdf/snva364)), inject a small sine across it, and compare the signal on the two sides while sweeping frequency. Start small: if the result changes with injection level, you are overdriving the loop.

**When you can't break the loop,** use a load step. Ringing suggests low phase margin. Or measure output impedance and look for a peak near crossover.

:::tip[Example: A regulator that rings after a load step]
A load step from 20 A to 80 A makes the core rail overshoot and ring for 50 µs. Its control loop has too little phase margin. A Bode plot measured with an injection transformer shows about 25° of phase margin. Changing the compensation raises it to about 55°, and the rail now settles with one small overshoot.

```mermaid
flowchart LR
  VIN["12 V input"] --> SW["Switches<br/>on-time about Vout / Vin"] --> LC["Inductor + capacitors"] --> VOUT["0.75 V rail"]
  VOUT --> FB["Feedback loop"] --> SW
  FB --> PM["Phase margin 25°: rings<br/>55° after compensation: settles"]
```
:::

### 3.6 Thermal

  T_junction = T_coolant or T_air + P × (sum of thermal resistances)

*Worked example (illustrative):* 700 W through 0.05 °C/W in total, with 35 °C coolant, gives 35 + 35 = **70 °C**. If the interface material degrades by 0.02 °C/W, it becomes 84 °C.

| Metric | Use | Don't use it for |
|---|---|---|
| θJA | Comparing packages | Predicting your system. TI says this gives ["extremely erroneous values"](https://e2e.ti.com/cfs-file/__key/communityserver-discussions-components-files/196/4075.spra953c.pdf) |
| θJC | Parts with a heat sink or cold plate | Bare packages |
| ΨJT | Junction from a thermocouple on the package top: Tj = Ttop + ΨJT × P | Parts with a heat sink |

- **Time constants differ:** the die changes in milliseconds, the heat sink in minutes. A short test never sees the hot state.
- **Hotspots:** one busy block can be much hotter than the average sensor.
- **Leakage feedback:** heat raises leakage, which raises heat. It settles if (extra watts per °C) × (°C per watt) is below 1. *Example:* 45 W growing 1.8% per °C is 0.8 W/°C. Times 0.05 °C/W is 0.04, so it's safe. Poor cooling pushes it up.
- **Liquid cooling** (TYLsemi #19): OCP guidance gives about 1.5 L/min per kW as a typical target, and a 10 °C coolant rise ([OCP](https://www.opencompute.org/documents/oai-system-liquid-cooling-guidelines-in-ocp-template-mar-3-2023-update-pdf)). Test low flow, warm coolant, pump failure, and leaks. The same guide suggests leak tests at 1.5 times design pressure.

:::tip[Example: A worn-out thermal interface]
A server's GPU now runs at 84 °C instead of the 70 °C it ran at last year, under the same load and coolant temperature. With 700 W and 35 °C coolant, the total thermal resistance has risen from 0.05 to 0.07 °C/W. The thermal interface material has degraded. Replacing it brings the GPU back to 70 °C.

```mermaid
flowchart LR
  C["Coolant 35 °C"] --> R1["Cold plate"] --> R2["Interface material<br/>degraded: +0.02 °C/W"] --> R3["Package and lid"] --> J["Junction<br/>35 + 700 W × 0.07 = 84 °C"]
```
:::

### 3.7 Performance: the roofline

Every kernel needs both compute and data. **Operations per byte** says which one it runs out of first ([Berkeley](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2008/EECS-2008-134.pdf)):

```
 speed │            ┌────────────── peak compute
       │          ╱ │
       │        ╱   │  right of the ridge: compute-bound
       │      ╱     │
       │    ╱ left: memory-bound (slope = bandwidth)
       └──────────────────────────── operations per byte
```

*Worked example:* a chip with 100 TFLOPS and 3.2 TB/s has its ridge at 31 operations per byte. A kernel at 12 can reach at most 38 TFLOPS. If you measure 36, the hardware is doing its job, and only more bandwidth or better data reuse will help.

**The two-knob test:** lower the core clock 20%, then the memory clock 20%. The one that slows the workload by about 20% is the limit. If neither does, look at the host, the network or synchronization.

:::tip[Example: A kernel that is near its roof]
A kernel runs at 36 TFLOPS on a chip with 100 TFLOPS peak and 3.2 TB/s of memory bandwidth. It does 12 operations per byte, so its ceiling is 12 × 3.2 = 38 TFLOPS. At 36, it is at 95% of what memory allows. More compute tuning won't help: only better data reuse, which raises the operations per byte, can make it faster.

```mermaid
flowchart LR
  K["Kernel: 12 ops per byte"] --> MB["Memory roof:<br/>12 × 3.2 TB/s = 38 TFLOPS"]
  K --> CP["Compute roof:<br/>100 TFLOPS"]
  MB --> MIN["Ceiling = smaller = 38"]
  CP --> MIN
  MIN --> M["Measured 36: 95% of the ceiling<br/>raise reuse, not compute"]
```
:::

### 3.8 Counters and KPIs

- **Counters** are hardware registers that count events: cycles, stalls, bytes, cache misses.
- **Validate the counter first.** Run a small kernel with a known answer, such as reading exactly 1 GB, and compare. A wrong counter misleads every later decision.
- **Multiplexing:** with more events than counters, tools take turns and scale up. Linux `perf` uses count × time enabled ÷ time running, and calls it [an estimate](https://perf.wiki.kernel.org/index.php/Tutorial).
- **A checker** compares counters with rules while tests run, such as "bytes in = bytes out" or "clock never above the table".

| KPI | Watch out for |
|---|---|
| Throughput | Peak or sustained? After warm-up? |
| Latency, average and p99 | The average hides the slow tail |
| Performance per watt | Chip, board or wall power? |
| Utilization | "Busy" can mean waiting. |
| Scaling efficiency | Speed on N chips ÷ (N × speed on one) |

:::tip[Example: Checking the counter before trusting it]
A memory-bandwidth counter says a kernel reads 1.6 GB, but the kernel reads exactly 1 GB. The engineer runs a tiny test that reads a known 1 GB and gets 1.6 GB again. The counter also counts prefetches, which the documentation mentioned only in a footnote. All earlier bandwidth numbers are corrected before anyone uses them for decisions.

```mermaid
flowchart LR
  T["Known test:<br/>reads exactly 1 GB"] --> C["Counter says 1.6 GB"]
  C --> Q{"Match?"}
  Q -- no --> F["Counter includes prefetches:<br/>correct earlier results"]
  Q -- yes --> USE["Use the counter"]
```
:::

## 4. How a validation engineer uses it

**Setting up a trustworthy measurement**

1. Fix what you can: firmware, clocks, power limit, fan or coolant, workload version.
2. Warm up until temperature is flat.
3. Record rails, clocks, temperature and throttle reasons beside the result, on one time base.
4. Repeat. Report the median and the spread.
5. Change one thing.

**Correlating silicon with the pre-silicon estimate**

| Step | Compare |
|---|---|
| 1 | Same workload, voltage, frequency and temperature? |
| 2 | Leakage alone, with clocks stopped |
| 3 | Clock tree power: clocks on, no work |
| 4 | One block at a time with a focused kernel |
| 5 | Full workload |

The first step where they part company is where the error is.

**Scenario: silicon power is 12% above the estimate (illustrative)**

| Step | Do | Finding |
|---|---|---|
| 1 | Check the setup | Estimate assumed 0.75 V at the die. The bench measured regulator input, so 4 points are regulator loss |
| 2 | Match temperature | Bench ran 15 °C hotter. That adds 2 points of leakage |
| 3 | Measure with clocks stopped | Leakage now matches for this part |
| 4 | Clocks on, no work | 5 points too high |
| 5 | Read clock-gating status | One block never gates its clock when idle |
| 6 | Force the gate by register | Power drops, and 1 point is left, within part-to-part spread |

**Conclusion:** half the gap was the comparison, half was a real bug. Say both.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| Fails only at high load | Droop, thermal, current limit | Raise voltage slightly, lower clock, read throttle reasons |
| Fails when load *starts* or *stops* | First droop, overshoot | Trigger on the load edge, ramp activity slowly |
| Slower than expected, no errors | Throttling, lower memory clock, link downgrade | Reason bits, all clocks, link width and speed |
| Clock hunts up and down | Power-cap loop unstable, or limit right at the edge | Log clock and power at a fast rate, move the limit |
| Hang after idle | Sleep exit, power-gate restore | Disable states one by one, then loop entry and exit |
| Idle power high | Block not gated, wrong state, debug feature left on | Per-rail current, gating status |
| Power varies between parts | Leakage spread | Compare at the same temperature, clocks stopped |
| Slowly gets hotter for an hour | Interface material, coolant flow, room | Thermal resistance over time, flow, inlet temperature |
| Sensor and thermocouple disagree | Location, calibration, attachment | Compare at zero power and uniform temperature |
| Rail rings after a step | Low phase margin, lost capacitance | Load step, loop measurement, capacitor bias and age |
| Benchmark varies 8% run to run | Not warmed up, other processes, memory placement | Pin processes, fix clocks, run 10 times |
| Counters disagree with the result | Multiplexing, wrong unit, overflow | Known kernel, fewer events at once |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| TDP | Power the cooling must handle continuously |
| Ceff | Effective switched capacitance; workload activity in one number |
| Leakage | Current that flows without switching |
| DVFS | Changing voltage and frequency together while running |
| AVFS | DVFS that adapts to the individual chip |
| P-state | A performance level: a voltage/frequency pair |
| Vmin | Lowest voltage that works at a given frequency |
| Guardband | Extra voltage or time kept for safety |
| Droop | Short dip in supply when current jumps |
| IR drop | Steady loss from resistance |
| Load line | Planned voltage drop as current rises |
| Power cap | Limit on average power over a time window |
| Excursion | Short peak above the rated power |
| Buck converter | Switching regulator that lowers voltage |
| Crossover | Frequency where loop gain is 1 |
| Phase margin | Phase left before 180° at crossover |
| Gain margin | Gain left before 1 when phase reaches 180° |
| Bode plot | Gain and phase against frequency |
| Nyquist plot | Loop gain drawn as a curve around −1 |
| Tj, Tcase | Junction and package surface temperature |
| Thermal resistance | Degrees of rise per watt |
| TIM | Thermal interface material |
| KPI | Agreed measure of success |
| Roofline | Limit set by compute and memory together |
| p99 | Value that 99% of results are below |

## 7. Hands-on practice

I ran all four programs on Python 3.13 with NumPy 2.5.3. For exercise 4, I tested the function on fake counter files, not on a real power counter.

- [ ] **Exercise 1: split dynamic power from leakage** (30 minutes)
  1. Run the code. It makes noisy measurements from a hidden chip model and recovers the parameters.
  2. Raise the noise from 0.005 to 0.03. How wrong does leakage get? Why is leakage hit harder than Ceff?
  3. Let temperature rise with power, as on a real bench. See how the fit goes wrong, then say how you would prevent it.

```python
import numpy as np

rng = np.random.default_rng(5)
CEFF, I0, TSLOPE = 180e-9, 60.0, 0.018     # the "truth" we try to recover


def measure(v, f, temp):
    """Fake 300 W-class chip: dynamic + leakage power, 0.5% meter noise."""
    dynamic = CEFF * v**2 * f
    leakage = v * I0 * np.exp(TSLOPE * (temp - 60)) * (v / 0.75) ** 2
    return (dynamic + leakage) * (1 + rng.normal(0, 0.005))


V, T = 0.75, 60.0
freqs = np.arange(0.6e9, 1.9e9, 0.2e9)
power = np.array([measure(V, f, T) for f in freqs])
slope, leak = np.polyfit(freqs, power, 1)
print(f"Ceff = {slope / V**2 * 1e9:.0f} nF, leakage at {T:.0f} C = {leak:.1f} W")

temps = np.array([40, 60, 80, 100])
idle = np.array([measure(V, 0, t) for t in temps])
print(f"leakage grows {100 * (np.exp(np.polyfit(temps, np.log(idle), 1)[0] * 10) - 1):.0f}% per 10 C")

for v, f in [(0.75, 1.8e9), (0.65, 1.5e9)]:
    p = CEFF * v**2 * f + v * I0 * (v / 0.75) ** 2
    print(f"{v:.2f} V {f/1e9:.1f} GHz: {p:.0f} W, {f/1e9/p*1000:.2f} MHz per W")
```

  Output:

```
Ceff = 181 nF, leakage at 60 C = 44.4 W
leakage grows 20% per 10 C
0.75 V 1.8 GHz: 227 W, 7.92 MHz per W
0.65 V 1.5 GHz: 143 W, 10.46 MHz per W
```

- [ ] **Exercise 2: find the edge of stability** (30 minutes)
  1. Run the code. It models a 12 V buck regulator with a type 3 compensator.
  2. The middle setting is a sensible design. The last has negative margins: it would oscillate.
  3. Halve `C`, as aging and DC bias might, and read the margins again.
  4. Plot `loop_gain` as real against imaginary parts. That is the Nyquist plot. Find −1.

```python
import numpy as np

f = np.logspace(2, 6, 20000)
s = 2j * np.pi * f
VIN, L, C, ESR, RL = 12.0, 0.47e-6, 1.0e-3, 0.5e-3, 0.05


def loop_gain(k, wz, wp):
    plant = VIN * (1 + s * C * ESR) / (1 + s * (L / RL + C * ESR) + s**2 * L * C)
    comp = k * (1 + s / wz) ** 2 / (s * (1 + s / wp) ** 2)     # type 3 compensator
    delay = np.exp(-s * 0.75 / 600e3)                          # 600 kHz PWM delay
    return plant * comp * delay


def margins(t):
    mag, phase = np.abs(t), np.degrees(np.unwrap(np.angle(t)))
    i = np.where(mag > 1)[0][-1]                  # last crossing of 0 dB
    j = np.where(phase < -180)[0][0]              # first crossing of -180 degrees
    gm = -20 * np.log10(mag[j])
    return f[i], 180 + phase[i], gm


for k in (9_000, 18_000, 60_000):
    fc, pm, gm = margins(loop_gain(k, 2 * np.pi * 6e3, 2 * np.pi * 300e3))
    print(f"gain {k:6d}: crossover {fc/1e3:5.0f} kHz, phase margin {pm:4.0f} deg, gain margin {gm:4.1f} dB")
```

  Output:

```
gain   9000: crossover    28 kHz, phase margin   55 deg, gain margin 15.3 dB
gain  18000: crossover    52 kHz, phase margin   47 deg, gain margin  9.2 dB
gain  60000: crossover   152 kHz, phase margin  -10 deg, gain margin -1.2 dB
```

- [ ] **Exercise 3: use a roofline to name the bottleneck** (15 minutes)
  1. Predict the output before you run it.
  2. Put in the published compute and bandwidth figures of a real accelerator.
  3. Say why a 20% memory slowdown doesn't touch the dense kernel.

```python
PEAK_TFLOPS = 100.0
BANDWIDTH_TB = 3.2

def attainable(ops_per_byte, clock=1.0, mem=1.0):
    return min(PEAK_TFLOPS * clock, BANDWIDTH_TB * mem * ops_per_byte)

print(f"ridge point: {PEAK_TFLOPS / BANDWIDTH_TB:.1f} ops/byte")
for name, oi in [("embedding lookup", 0.5), ("attention", 12), ("dense matmul", 80)]:
    base = attainable(oi)
    print(f"{name:17s} {base:6.1f} TFLOPS | core -20%: {attainable(oi, clock=0.8)/base-1:+.0%}"
          f" | memory -20%: {attainable(oi, mem=0.8)/base-1:+.0%}")
```

  Output (the operations-per-byte values are illustrative):

```
ridge point: 31.2 ops/byte
embedding lookup     1.6 TFLOPS | core -20%: +0% | memory -20%: -20%
attention           38.4 TFLOPS | core -20%: +0% | memory -20%: -20%
dense matmul       100.0 TFLOPS | core -20%: -20% | memory -20%: +0%
```

- [ ] **Exercise 4: read real CPU power on Linux** (20 minutes, needs a physical Linux PC)
  1. Look in `/sys/class/powercap/`. Folders such as `intel-rapl:0` hold `energy_uj`, a running energy count in microjoules ([kernel docs](https://docs.kernel.org/power/powercap/powercap.html)). Reading it usually needs root, and virtual machines often don't have it.
  2. Run the code as root: `sudo python3 rapl.py`
  3. Compare idle with a busy loop on one core, then on all cores.
  4. Explain why the code needs `max_energy_range_uj`.

```python
import time
from pathlib import Path


def average_watts(zone, seconds=1.0):
    """Average power of one powercap zone, allowing for counter wrap."""
    zone = Path(zone)
    start_uj = int((zone / "energy_uj").read_text())
    start = time.monotonic()
    time.sleep(seconds)
    end_uj = int((zone / "energy_uj").read_text())
    elapsed = time.monotonic() - start
    used = end_uj - start_uj
    if used < 0:                                   # the counter wrapped around
        used += int((zone / "max_energy_range_uj").read_text())
    return used / 1e6 / elapsed


if __name__ == "__main__":
    for zone in sorted(Path("/sys/class/powercap").glob("intel-rapl:?")):
        name = (zone / "name").read_text().strip()
        print(f"{name}: {average_watts(zone):.1f} W")
```

## 8. Interview questions

### Theory

**1. Where does a chip's power go?**
Dynamic power, from switching, proportional to activity, capacitance, voltage squared and frequency. And leakage, which flows all the time and rises with voltage and temperature. Regulator loss and memory add to board power, so I always say where I measured.

**2. Why does DVFS save so much?**
Voltage can fall along with frequency, so dynamic power falls roughly with the cube. Energy per operation falls with about the square. Below some point it stops helping, because voltage can't drop further and leakage runs for longer.

**3. In which order do you change voltage and frequency, and why?**
Up: voltage, wait, then frequency. Down: frequency, then voltage. At no moment may the clock be faster than the present voltage supports, or timing paths fail.

**4. What are first, second and third droop?**
Dips from resonances at the die, package and board, from fastest to slowest. The first is over in nanoseconds, so only on-die capacitance and circuits such as adaptive clocks help. The third can be improved with board capacitors and regulator tuning.

**5. What do phase margin and gain margin tell you?**
How much extra delay, or extra gain, the loop can take before it oscillates. I look for at least 45° and around 10 dB, across input voltage, load and temperature, because margins move with all of them.

**6. When would you use Nyquist instead of Bode?**
When the Bode plot crosses 0 dB or 180° more than once, the simple margins can mislead. Nyquist shows directly whether the curve goes around −1 and how close it comes.

**7. Why shouldn't you use θJA to predict junction temperature?**
It is measured on a standard test board, and most of the heat leaves through that board. Your board, airflow and heat sink differ. Use θJC with a heat sink, ΨJT without one, or best, the on-die sensor.

**8. Explain the roofline model.**
Performance is limited by compute or by memory bandwidth times operations per byte. The ridge point is the least intensity that can reach peak. It tells you the right target for a kernel, so you don't chase a limit that isn't there.

**9. How do you know a performance counter is right?**
Test it with a kernel whose count I can work out by hand, at several sizes. Check it against an independent source, such as a trace or link traffic. Check overflow and multiplexing too.

**10. How do you validate a power cap?**
Set several limits, run steady and bursty loads, and measure outside the chip. Check the average over the specified window, the overshoot and its duration, response time, stability, and that performance falls smoothly.

### Scenario

**11. Silicon power is 12% above the pre-silicon estimate. How do you explain the gap?**
First make it a fair comparison: same rail boundary, voltage at the die, temperature, workload and part type. Then split it: leakage with clocks stopped, clock tree, one block at a time. Each step either matches or shows the gap. Common real causes are missing clock gating, activity the model didn't have, and a leakier part.

**12. Performance drops 15% after 20 minutes.**
That time scale says heat. Plot clock, temperature, power and throttle reasons on one axis. If a thermal reason appears, look at the coolant, fan and interface material. If a power reason appears, leakage grew with heat and used up the budget. If neither, look at the workload itself.

**13. Ten accelerators, and one is 8% slower.**
Compare clocks and throttle reasons at the same moment. Swap its position. If the slowness stays in the slot, it's cooling or supply. If it moves with the card, look for higher leakage, poor thermal contact, or a memory or link downgrade.

**14. A model runs at 40% of the expected throughput.**
Ask where "expected" comes from, and compute the roofline for its main kernels. Then the two-knob test: core clock, memory clock. If neither matters, look for gaps between kernels, host input and communication. If you have a real case, name the workload and the bottleneck.

**15. A chip fails only when a big matrix job starts.**
The start is a current step, so suspect droop. Raise voltage 20 to 30 mV: if it passes, that supports droop. Then ramp the activity slowly at the original voltage. If that passes too, it's strong evidence. Capture the rail at the on-die sense point, triggered on the start.

**16. The regulator rings after a load step. What do you do?**
Count the ringing frequency and compare it with the loop's crossover. Measure the loop if there is an injection point. Check that the output capacitors are the right part and keep their value under bias. Then adjust compensation and repeat at all corners, not only at the one that failed.

**17. Leadership wants one number for performance per watt.**
Give one, with its conditions in the same sentence: workload, power boundary, clock setting, sample size. Offer the curve of performance against power as backup, because the best point depends on the limit they choose. Avoid quoting the single best run.

## 9. Self-check quiz

1. Voltage falls 10% at the same frequency. How much does dynamic power fall?
2. Which goes first when speeding up: voltage or frequency?
3. How do you isolate leakage on the bench?
4. Which droop can the regulator not help with?
5. What is the load-line drop at 200 A and 100 µΩ?
6. What phase margin is a common minimum goal?
7. 500 W, 0.06 °C/W, 30 °C coolant. What is the junction temperature?
8. A chip has 50 TFLOPS and 2 TB/s. Where is its ridge?
9. You lower the core clock by 20% and nothing changes. What does that rule out?
10. Why might a perf count be only an estimate?

<details>
<summary>Answers</summary>

1. About 19% (0.9² = 0.81).
2. Voltage.
3. Stop the clocks at fixed voltage and temperature, or extrapolate a frequency sweep to zero.
4. The first.
5. 20 mV.
6. 45°.
7. 60 °C.
8. 25 operations per byte.
9. Core compute as the bottleneck.
10. The counters were shared by turns and the count was scaled up.

</details>

## 10. Resources

- [Roofline paper](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2008/EECS-2008-134.pdf), Berkeley. Free PDF. Most useful single read for AI silicon roles.
- [Voltage noise overview](https://www.cs.upc.edu/~jordicf/gavina/BIB/files/VoltageNoise_ISVLSI2017.pdf), UPC. Free PDF.
- [Adaptive clocking in Steamroller](https://www.realworldtech.com/steamroller-clocking/), Real World Tech. Free, readable.
- [Bode plots for power supplies](https://www.analog.com/en/resources/technical-articles/power-supply-design-how-bode-plots-can-help.html), Analog Devices. Free.
- [Package thermal metrics](https://e2e.ti.com/cfs-file/__key/communityserver-discussions-components-files/196/4075.spra953c.pdf), Texas Instruments. Free PDF.
- [Linux perf tutorial](https://perf.wiki.kernel.org/index.php/Tutorial). Free.
- *Computer Architecture: A Quantitative Approach*, Hennessy and Patterson. Paid book, from memory. The first chapter covers power and performance measures.

*Statements without a link are standard engineering knowledge that I did not check against a source. The OCP module document is a draft (v0.75), so check the current one. Lab numbers in scenarios are made up to teach the method. Checked Dec 25, 2026.*
