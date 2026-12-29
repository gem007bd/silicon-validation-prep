---
title: "T12 \u2014 Lab equipment"
description: "Oscilloscopes, logic analyzers, protocol analyzers, BERT, power supplies/analyzers, VNA, thermal data loggers"
sidebar:
  label: "T12 Lab equipment"
  order: 12
---

:::note[What this guide covers]
Oscilloscopes, logic analyzers, protocol analyzers, BERT, power supplies/analyzers, VNA, thermal data loggers

Practice with the [T12 interview questions](../../questions/t12-lab-equipment/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 to 5 hours in all.** First sitting: sections 1 to 3.3. Second: the rest of section 3 and section 5. Third: the questions and one exercise. Scopes matter most, so start there. Study it alongside [T18](../../topics/t18-boards-and-bench-measurement/).

1. **Pick the instrument by the question.** Shape: scope. Many digital lines: logic analyzer. Packets: protocol analyzer. Error rate: BERT. Channel loss: VNA. Power: supply, shunt and meter.
2. **Rise time and bandwidth:** rise time ≈ 0.35 / bandwidth ([Fluke](https://www.fluke.com/en-us/learn/blog/oscilloscopes/what-is-the-relationship-between-oscilloscope-bandwidth-and-waveform-rise-time)). A 1 GHz scope can't show an edge faster than about 350 ps.
3. **Rule of thumb:** scope and probe bandwidth 3 to 5 times the signal's ([Analog Devices](https://www.analog.com/en/resources/analog-dialogue/articles/hgh-speed-time-domain-measurements.html)).
4. **The probe is part of the circuit.** A 10 MΩ probe with 9.5 pF is only about 170 Ω at 100 MHz.
5. **A long ground lead makes ringing that isn't there.** It can pull a 500 MHz probe's resonance down to 115 MHz ([Teledyne LeCroy](https://www.teledynelecroy.com/doc/passive-probe-ground-lead-effects)).
6. **Logic analyzer:** timing mode samples on its own clock, state mode samples on the chip's clock.
7. **Real-time scope** catches one-off events. **Sampling scope** needs a synchronous trigger, but has lower noise and jitter ([Keysight](https://helpfiles.keysight.com/scopes/FlexDCA-PG/Content/Topics/Quick-Start/theory_sampling_scope.htm)).
8. **BERT:** zero errors in 3/BER bits gives 95% confidence. One error means you need about 4.7/BER.
9. **VNA:** S21 is what gets through, S11 is what bounces back. Calibration decides where the measurement starts.
10. **Before you blame the chip,** check calibration, cables, probe grounding, trigger and settings. Then swap one of them.

## 2. Why it matters

**12 of 21 jobs** name at least one instrument in this guide: #1, 2, 4, 8, 12, 13, 15, 16, 17, 18, 19 and 21. Hands-on lab work in general appears in 16.

| Instrument | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| Oscilloscope | 9 jobs: #1, 2, 8, 13, 15, 17, 18, 19, 21 |
| Logic analyzer | 7 jobs: #2, 8, 12, 13, 16, 19, 21 |
| Protocol analyzer or exerciser | 6 jobs: #12, 15, 16, 18, 19, 21 |
| BERT | #15, 17, 18 |
| Power supply or power analyzer | #2, 13, 19 |
| Thermal probe or data logger | #4, 13, 19 |
| Sampling scope / DCA | #15, 17 |
| VNA | #13, 15 |

Astera Labs #15 and Ayar Labs #17 use most of these, so know what each one proves, even without hands-on time.

## 3. Core concepts

### 3.0 The basics in plain words

- **Voltage over time** is the raw truth of a signal. Every other view is worked out from it: bits, packets, error rates, frequency content.
- **Bandwidth** is how fast a signal the instrument can follow. Too little bandwidth rounds off edges and hides glitches.
- **Sample rate** is how often it takes a reading. **Memory depth** is how many readings it can keep. Record time = memory ÷ sample rate.
- **Trigger** is the condition that says "keep this moment". A good trigger is most of the skill in debug.
- **Loading** means the instrument changes what it measures. Every probe does this a little.
- **Calibration** makes the reading agree with a known standard, at a known point.

### 3.1 Which instrument answers which question

```
 Question                                  Instrument            Sees
 ─────────────────────────────────────────────────────────────────────────────
 Is the edge clean? Is the rail quiet?     Oscilloscope          volts vs time, 1-8 channels
 What order did 30 signals change in?      Logic analyzer        1s and 0s, many channels
 Which packet went missing?                Protocol analyzer     decoded packets, link states
 How often is a bit wrong?                 BERT                  sent vs received pattern
 How much does this channel lose?          VNA                   loss and reflection vs frequency
 Where along the trace is the fault?       TDR (see T18)         impedance vs distance
 How much power, how hot?                  Shunt + DMM, logger   slow, accurate values
```

:::tip[Example: Choosing the right instrument first]
A new board has three open problems: a rail that may be noisy, an I2C bus that sometimes hangs, and a link with low margin. The engineer picks a scope for the rail, a logic analyzer with protocol decode for I2C, and a BERT for the link margin. Using a scope for all three would have meant hours of looking at analog waveforms to answer digital questions.

```mermaid
flowchart TD
  Q["What do you need to know?"] --> A["Analog shape: noise, ringing<br/>Oscilloscope"]
  Q --> B["Order of many digital signals<br/>Logic analyzer"]
  Q --> C["Packets and link states<br/>Protocol analyzer"]
  Q --> D["Error rate and margin<br/>BERT"]
  Q --> E["Channel loss and reflections<br/>VNA / TDR"]
```
:::

### 3.2 Oscilloscopes

**Rise times combine as a root sum of squares:**
measured² = signal² + scope² + probe²

*Worked example:* a 100 ps edge on a 1 GHz scope (350 ps) reads √(100² + 350²) ≈ 364 ps. You measured the scope. On an 8 GHz scope (44 ps) it reads 109 ps.

| Setting | Why it matters | Common mistake |
|---|---|---|
| Bandwidth | Limits the edges you can see | Leaving the 20 MHz limit on from a ripple test |
| Sample rate | Needs margin over twice the bandwidth; 2.5 times or more is usual | Rate falls when you use a slow time base |
| Memory depth | Sets how long you can record at full rate | A long capture that quietly drops the rate |
| Vertical scale | An 8-bit scope has 256 levels over the full range | A 1 V range gives about 4 mV steps, too coarse for a 5 mV ripple |
| Input impedance | 50 Ω for coax and fast signals, 1 MΩ for passive probes | 1 MΩ on a 50 Ω cable causes reflections |
| Acquisition mode | Averaging hides rare events; peak detect finds them | Averaging away the glitch you are hunting |

**Triggers worth knowing:** edge, pulse width (too short or too long), runt (edge that doesn't reach full level), setup/hold, timeout (signal stopped), serial pattern, and an external trigger from a GPIO that firmware toggles on error. The last one is often the best.

:::tip[Example: Measuring the scope instead of the signal]
An engineer measures a 100 ps edge as 364 ps on a 1 GHz scope and worries the driver is too weak. A 1 GHz scope has a rise time of about 350 ps, and √(100² + 350²) ≈ 364 ps, so she measured the scope. On an 8 GHz scope (44 ps), the same edge reads 109 ps, which is close to the real value.

```mermaid
flowchart LR
  S["Signal: 100 ps"] --> M1["1 GHz scope, 350 ps<br/>reads about 364 ps"]
  S --> M2["8 GHz scope, 44 ps<br/>reads about 109 ps"]
  M1 --> RULE["measured² = signal² + scope² + probe²"]
  M2 --> RULE
```
:::

### 3.3 Probes

A passive 10X probe is a resistor and a small capacitor on your node. The ground lead adds inductance in series, and the two form a resonant circuit:

```
   node ──┬──[ tip ]──► scope         f_ring = 1 / (2π √(L_ground × C_tip))
          │   C ≈ 9.5 pF
   gnd ───┴──[ L of ground lead ]──   long clip ≈ 200 nH,  spring or blade ≈ 10-20 nH
```

The inductance and capacitance figures are from [Teledyne LeCroy](https://www.teledynelecroy.com/doc/passive-probe-ground-lead-effects), which advises staying below about 35 MHz with a long lead if you want under 10% error.

| Probe | Use it for | Watch out for |
|---|---|---|
| Passive 10X | General digital, slow clocks, resets | Compensation, ground length |
| Passive 1X | Small, slow signals | Low bandwidth, heavy loading |
| Active single-ended | Fast signals, about 1 pF or less | Small input range, easily damaged |
| Differential | PCIe, clocks, DDR strobes | Common-mode range |
| Power-rail | Millivolt ripple on a DC rail | Built for large offset and low noise |
| Current clamp | Current without cutting the wire | Zero and degauss before use |

:::tip[Example: Ringing that came from the probe]
A 3.3 V clock looks like it rings by 1 V on every edge. The engineer swaps the long ground lead for a short spring tip on the same probe, and the ringing almost disappears. The long lead's inductance and the probe's capacitance were resonating. The signal on the board had been fine all along.

```mermaid
flowchart LR
  N["Board node"] --> P["Probe tip"]
  P --> GL["Long ground lead:<br/>inductance + probe capacitance<br/>= fake ringing"]
  P --> GS["Short spring ground:<br/>clean edge"]
```
:::

### 3.4 Real-time or sampling scope?

A **real-time** scope records the whole waveform in one pass. A **sampling** scope (Keysight calls it a DCA) takes one sample per trigger, moves a little later each time, and builds the picture from many repeats.

| | Real-time | Sampling / DCA |
|---|---|---|
| One-off events | Yes | No |
| Needs a trigger tied to the data | No | Yes, a clock or a clock-recovery module |
| Noise and jitter of the instrument | Higher | Lower |
| Best for | Debug, glitches, protocol decode | Clean transmitter and optical eye measurements |

Source: [Keysight](https://helpfiles.keysight.com/scopes/FlexDCA-PG/Content/Topics/Quick-Start/theory_sampling_scope.htm). PAM4 eyes are a third as tall as NRZ eyes, so the lower noise matters more there.

:::tip[Example: A one-off glitch needs a real-time scope]
A sampling scope shows a clean eye on a 25 Gb/s lane, yet the link drops once a day. A sampling scope builds the picture from many repeats, so a single rare event can vanish into it. The engineer uses a real-time scope with a trigger on a protocol error, and catches a power-rail glitch that arrives just before each drop.

```mermaid
flowchart LR
  RT["Real-time scope<br/>records one pass<br/>catches one-off events"] --> G["Rare glitch caught"]
  SA["Sampling scope / DCA<br/>one sample per trigger<br/>builds a picture from repeats"] --> EYE["Clean average eye<br/>misses the rare event"]
```
:::

### 3.5 Logic analyzers

It compares each input with a threshold voltage you set, and stores only 1 or 0.

| Mode | Clocked by | Answers |
|---|---|---|
| **Timing** (asynchronous) | The analyzer's own clock | When did each edge happen? Was there a glitch? |
| **State** (synchronous) | The chip's clock | What did the receiver actually capture? |

[Tektronix's primer](https://engineering.case.edu/sites/default/files/Tektronix%20Logic%20Analyzer%20-%20Fundamentals.pdf) uses the same split. *Software analogy:* timing mode is a profiler that samples on a timer. State mode is a log line written on every clock.

A wrong threshold gives confident nonsense. When a capture looks strange, check one line on a scope.

:::tip[Example: Timing mode finds a glitch]
A reset signal seems clean, but a block sometimes starts early. In state mode, the logic analyzer samples on the chip's clock and shows nothing odd. In timing mode, sampling faster than the chip's clock, it shows a 3 ns glitch on the reset line between clock edges. The glitch comes from a long unbuffered trace next to a busy bus.

```mermaid
flowchart LR
  LA["Logic analyzer"] --> ST["State mode:<br/>sampled on the chip's clock<br/>sees what the chip saw"]
  LA --> TM["Timing mode:<br/>own fast clock<br/>sees edges and glitches"]
  TM --> GL["3 ns glitch found"]
```
:::

### 3.6 Protocol analyzers and exercisers

- An **analyzer** sits in the link, usually through an interposer, and records packets and link states from both directions.
- An **exerciser** takes the place of one end. It creates traffic, including errors, on demand. A current PCIe 5.0 model can act as a root complex or endpoint, walk LTSSM transitions and inject errors ([Teledyne LeCroy Summit Z58](https://teledynelecroy.com/protocolanalyzer/pci-express/summit-z58-analyzer)).
- **The catch:** the interposer adds loss and changes the channel. A marginal link may get worse, or a retiming interposer may make it better. Confirm that the failure still happens with it installed.
- **Trigger on the failure, not the start.** Use "completion timeout" or "entry to Recovery" and keep the memory before the trigger.

:::tip[Example: An exerciser that injects errors]
The team needs to prove that a new endpoint recovers from a corrupted packet. A real host never sends bad packets on purpose, so they replace the host with a PCIe exerciser. It sends a TLP with a bad LCRC, and an analyzer on the same link records the NAK and the replay. The endpoint recovers as the spec requires, and the trace becomes evidence for the report.

```mermaid
sequenceDiagram
  participant EX as Exerciser (acts as host)
  participant AN as Analyzer
  participant EP as New endpoint
  EX->>EP: TLP with bad LCRC (on purpose)
  AN-->>AN: records it
  EP->>EX: NAK
  EX->>EP: replay TLP
  EP->>EX: ACK
  AN-->>AN: trace saved as evidence
```
:::

### 3.7 BERT

A pattern generator sends a known pattern (PRBS), and an error detector counts differences. A full BERT also adds **controlled stress:** jitter, noise and channel loss, to test a receiver.

| Errors seen | Bits needed to claim BER ≤ 1E-12 (95%) | Time at 32 Gb/s |
|---|---|---|
| 0 | 3.0E12 | 94 s |
| 1 | 4.7E12 | 148 s |
| 3 | 7.8E12 | 242 s |
| 10 | 17E12 | 530 s |

I calculated these with the code in exercise 3. The point: **an error doesn't mean the test failed**. It means you need more bits. Restarting until you get a clean run is cheating.

- **Jitter tolerance (JTOL):** add sinusoidal jitter at each frequency and find the most the receiver survives. It tolerates a lot at low frequency, where the CDR follows, and little above the CDR bandwidth.
- **Built-in PRBS** in the chip does the same counting without a BERT. It can't apply calibrated stress. More in [T10](../../topics/t10-serdes-signal-integrity/).

:::tip[Example: Stressing a receiver with a BERT]
A receiver must work with a certain amount of jitter and loss. The BERT sends PRBS31 through a channel with set loss and adds jitter in steps. At each step it counts errors for long enough to claim 1E-12. The receiver passes up to the required jitter and fails just above it, so the margin is small but positive.

```mermaid
flowchart LR
  PG["Pattern generator<br/>PRBS31"] --> STRESS["Add jitter, noise<br/>and channel loss"] --> RX["Receiver under test"] --> ED["Error detector<br/>counts errors"]
  ED --> R["Pass up to required jitter,<br/>fail just above"]
```
:::

### 3.8 VNA

It sends a sine wave into each port, sweeps the frequency, and measures what comes back and what gets through.

| Term | Meaning | Rough feel |
|---|---|---|
| S21 | Transmission, port 1 to port 2 | −6 dB = half the voltage, −20 dB = a tenth |
| S11 | Reflection at port 1 | −10 dB = 10% of the power comes back |
| SDD21 | Differential insertion loss | The number a SerDes budget uses |
| SDC, SCD | Conversion between differential and common mode | Skew inside a pair, a cause of EMI |

**Calibration** measures known standards, commonly **S**hort, **O**pen, **L**oad and **T**hru (SOLT), and removes the instrument's own errors. The two-port model has [12 error terms](https://www.nuance.northwestern.edu/documents/2024-04-22-keysight-network-analysis-fundamentals.pdf). It moves the **reference plane** to the cable ends. If a test fixture sits beyond that, **de-embed** it, or you report fixture loss as channel loss.

**Quick check on a channel:** read SDD21 at the Nyquist frequency, which is half the baud rate. That is 16 GHz for PCIe Gen5.

:::tip[Example: Comparing two cables with a VNA]
Two cables both pass a quick link test, but one has more errors in the field. On a VNA, cable B's S21 at the link's main frequency is −18 dB, while cable A's is −12 dB. That is about half the voltage at the receiver for cable B. Its S11 also shows more reflection at the connector. The team qualifies only cable A.

```mermaid
flowchart LR
  VNA["VNA sweeps frequency"] --> A["Cable A<br/>S21 = −12 dB"]
  VNA --> B["Cable B<br/>S21 = −18 dB, worse S11"]
  B --> R["About half the signal left:<br/>do not qualify"]
```
:::

### 3.9 Power and thermal instruments

- **Bench supply:** set voltage, current limit and over-voltage protection *before* turning the output on. Use **remote sense** so it regulates at the board. With 10 mΩ of leads, 20 A loses 0.2 V.
- **Current by shunt:** a known small resistor in series, read with a separate pair of sense wires (a **Kelvin** connection). *Example:* 200 A through 0.25 mΩ gives 50 mV and burns 10 W.
- **Electronic load:** draws a programmed current, so you can test a regulator without the chip.
- **Power analyzer:** samples voltage and current together. Useful when both change quickly.
- **Data logger:** many slow channels for hours. A 1 Hz logger can't see a 5 ms power spike.

| Sensor | Strength | Weakness |
|---|---|---|
| Thermocouple | Wide range, cheap, rugged | Needs cold-junction compensation, least stable |
| RTD | Most accurate and stable | Needs excitation, costs more |
| Thermistor | Most sensitive | Narrow range, heats itself |
| Infrared camera | Whole board at once, finds shorts | Shiny metal reads wrong; use tape or paint of known emissivity |

The first three rows follow [NI's comparison](https://www.ni.com/en/shop/data-acquisition/sensor-fundamentals/measuring-temperature-with-thermocouples-rtds-and-thermistors.html). None of these reads the junction. For that you use the on-die sensor, covered in [T13](../../topics/t13-power-thermal-performance/).

:::tip[Example: Remote sense saves 0.2 V]
A chip that needs 0.75 V behaves oddly under load, even though the supply shows 0.75 V. At 20 A, the 10 mΩ of leads drops 0.2 V, so the chip actually sees 0.55 V. Connecting the supply's remote sense wires at the board makes it regulate at the chip, and the problem disappears. The engineer also set the current limit and over-voltage protection before turning the output on.

```mermaid
flowchart LR
  PS["Bench supply<br/>shows 0.75 V"] -- "leads: 10 mΩ" --> B["Board<br/>at 20 A, only 0.55 V"]
  B -- "remote sense wires" --> PS
  PS --> FIX["Supply regulates at the board:<br/>0.75 V where it matters"]
```
:::

## 4. How a validation engineer uses it

| Stage | Instruments and purpose |
|---|---|
| First power-on | Supply with current limit, multimeter, scope on rail sequence, infrared camera |
| Bring-up | Scope on clocks and reset, logic analyzer on SPI/I2C boot traffic, JTAG |
| Interface work | Protocol analyzer for behaviour, BERT and scope for electrical margin |
| Characterization | All of it under script control, across voltage, temperature and parts |
| Customer issue | The smallest setup that reproduces it |

**Before every important measurement:** warm up the instrument, check the calibration date, compensate or zero the probe, measure a known signal, and save the settings with the data.

**Scenario: ringing on a 100 MHz clock (illustrative)**

| Step | Do | Finding |
|---|---|---|
| 1 | Measure with a 10X probe and its ground clip | 40% overshoot, ringing at about 120 MHz |
| 2 | Move the clip to another ground and move the lead | The ringing changes shape. Real signals don't care where the lead lies |
| 3 | Replace the clip with a ground spring | Overshoot drops to 8% |
| 4 | Repeat with an active differential probe at the receiver pins | 6% overshoot, so a small part is real |
| 5 | Probe near the source instead | Different shape, as expected from a reflection |
| 6 | Check the receiver's limit and the source resistor | Within limits; board is fine |

**Conclusion to report:** most of it was the probe, 6% is real, and the receiver allows it. Attach both captures.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| Ringing on every edge | Ground lead too long | Spring tip, move the lead |
| Edges look slow | Bandwidth limit on, wrong probe, under-compensated | Settings, compensation signal, known fast edge |
| Failure vanishes when probed | Probe capacitance or ground adds load or delay | Lower-capacitance probe, another test point, internal trace |
| Voltage reads half or double | 50 Ω or 1 MΩ set wrong, probe ratio wrong | Input impedance, probe setting |
| Logic analyzer shows impossible states | Threshold, sampling too slow, or skew | Scope one line, change threshold, state mode |
| Analyzer trace starts after the failure | Trigger too late, buffer too short | More pre-trigger memory, narrower filter |
| Link fails only with the interposer | Extra loss | Lower speed, fewer connectors, in-chip margining |
| BER worse on one station | Dirty connector, cable, clock | Clean, torque, swap cable, loop back the BERT |
| VNA shows gain in a passive cable | Bad calibration | Recalibrate, then measure the thru: it should be flat at 0 dB |
| Two stations differ on power | Sense wiring, averaging, temperature | Same part on both, swap leads and meter |
| Temperature reads low | Sensor loosely attached, or it carries heat away | Re-attach, thinner wire, compare with on-die sensor |

**A habit that saves days: the null test.** Connect the instrument to something you already know: a short, a loopback, the calibration output. If the answer is wrong there, stop debugging the chip.

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Bandwidth | Frequency at which the instrument shows about 70% of the true amplitude (−3 dB) |
| Rise time | Time from 10% to 90% of an edge |
| ENOB | Effective number of bits, after noise and distortion |
| Aliasing | A false slow signal caused by sampling too slowly |
| Compensation | Matching a 10X probe to the scope input |
| Loading | Change the probe causes in the circuit |
| Runt | Pulse that doesn't reach a valid level |
| Persistence | Overlaying many captures to see rare ones |
| Eye diagram | All bits overlaid on one symbol period |
| DCA | Digital communications analyzer, a sampling scope for eyes |
| Clock recovery | Extracting a clock from the data itself |
| Interposer | Adapter that taps a link for an analyzer |
| Exerciser | Instrument that generates protocol traffic and errors |
| PRBS | Known pseudo-random pattern |
| BER | Wrong bits ÷ total bits |
| JTOL | Jitter tolerance of a receiver |
| S-parameters | Ratios of waves leaving and entering each port |
| Return loss | Reflection expressed in dB |
| Insertion loss | Loss through the channel in dB |
| Reference plane | Point where a calibrated measurement begins |
| De-embedding | Removing the fixture from the result by calculation |
| Kelvin connection | Separate wires for current and sensing |
| Remote sense | Supply regulates at the load, not at its terminals |
| Emissivity | How well a surface radiates heat, compared with ideal |

## 7. Hands-on practice

I ran all three programs on Python 3.13 with NumPy 2.5.3. Exercise 4 needs hardware, and I haven't tried it.

- [ ] **Exercise 1: see a ground lead create ringing** (20 minutes)
  1. Run the code. It models the probe as an inductor and a capacitor.
  2. Change `RISE` to 10 ns and run it again. The ringing almost disappears, which is why slow signals forgive bad probing.
  3. Try 5 pF for a better probe.
  4. Explain aloud why the ringing frequency doesn't depend on the signal.

```python
import numpy as np

# 10X probe model: ground-lead inductance L in series with tip capacitance C.
C = 10e-12                       # farads at the probe tip
R = 50.0                         # ohms: source plus damping
RISE = 1e-9                      # 0-100% input ramp, seconds

for name, L in [("15 cm ground clip", 150e-9), ("spring tip", 10e-9)]:
    f_ring = 1 / (2 * np.pi * np.sqrt(L * C))
    dt, n = 1e-12, 60_000
    v = i = 0.0
    out = np.empty(n)
    for k in range(n):           # small-step integration of the L-R-C loop
        vin = min(k * dt / RISE, 1.0)
        i += dt * (vin - v - R * i) / L
        v += dt * i / C
        out[k] = v
    print(f"{name:18s} rings at {f_ring/1e6:4.0f} MHz, overshoot {100*(out.max()-1):4.0f}%")
```

  Output:

```
15 cm ground clip  rings at  130 MHz, overshoot   51%
spring tip         rings at  503 MHz, overshoot    1%
```

- [ ] **Exercise 2: catch a glitch, or miss it** (15 minutes)
  1. Run the code. One 4 ns glitch, two analyzer modes, four sample rates.
  2. State mode never sees it, because no clock edge falls inside it.
  3. 8 ns sampling catches it by luck. Change `glitch_start` to 105 and see.
  4. Work out the slowest sample period that *always* catches a 4 ns glitch.

```python
def glitch_capture(sample_ns, glitch_start=103.0, glitch_width=4.0, clock_ns=20.0):
    """Return (timing_mode_sees_it, state_mode_sees_it) for one short glitch."""
    def level(t):
        return 1 if glitch_start <= t < glitch_start + glitch_width else 0
    timing = any(level(k * sample_ns) for k in range(int(400 / sample_ns)))
    state = any(level(k * clock_ns) for k in range(int(400 / clock_ns)))
    return timing, state


for sample_ns in (0.5, 2, 8, 10):
    print(sample_ns, "ns sampling:", glitch_capture(sample_ns))
```

  Output, as (timing mode, state mode):

```
0.5 ns sampling: (True, False)
2 ns sampling: (True, False)
8 ns sampling: (True, False)
10 ns sampling: (False, False)
```

- [ ] **Exercise 3: put a confidence level on a BER** (20 minutes)
  1. Run the code and compare with the table in 3.7.
  2. Change the rate to 112 Gb/s and the target to 1E-15. How many hours is that?
  3. Say the result as a sentence: "With one error in 3E12 bits, I can claim..."

```python
import math


def ber_upper_limit(bits, errors, confidence=0.95):
    """Largest BER still consistent with the result (Poisson, by bisection)."""
    def prob_this_few(mean):
        return sum(math.exp(-mean + k * math.log(mean) - math.lgamma(k + 1))
                   for k in range(errors + 1))
    lo, hi = 1e-9, 10.0 * (errors + 5)
    for _ in range(200):
        mid = (lo + hi) / 2
        if prob_this_few(mid) > 1 - confidence:
            lo = mid
        else:
            hi = mid
    return hi / bits


for errors in (0, 1, 3, 10):
    limit = ber_upper_limit(3e12, errors)
    seconds = limit * 3e12 / 1e-12 / 32e9
    print(f"{errors:2d} errors in 3e12 bits: BER < {limit:.2e}; "
          f"proving 1e-12 needs {seconds:4.0f} s at 32 Gb/s")
```

- [ ] **Exercise 4: a $20 logic analyzer** (1 hour, needs hardware)
  1. Get an 8-channel, 24 MHz USB analyzer and install PulseView, the free sigrok software ([SparkFun guide](https://learn.sparkfun.com/tutorials/using-the-usb-logic-analyzer-with-sigrok-pulseview)).
  2. Capture UART output from an Arduino or Raspberry Pi and add the decoder.
  3. Lower the sample rate until the decoder fails. Compare that rate with the baud rate.
  4. Check input voltage limits first. Many of these units accept 5 V at most.

## 8. Interview questions

### Theory

**1. How do you choose scope bandwidth?**
Start from the edge, not the clock rate. Bandwidth of the signal is about 0.35 divided by its rise time, and I want 3 to 5 times that from scope and probe together. For compliance work, the standard or its test procedure sets the bandwidth.

**2. What does a probe do to the circuit?**
It adds resistance, which matters at DC, and capacitance, which matters at speed. It slows edges and can shift timing. The ground lead adds inductance, which causes ringing. So I keep grounds short and check whether the behaviour changes when I probe.

**3. Sample rate or bandwidth: what is the difference?**
Bandwidth is an analog limit at the front end. Sample rate is how often the result is digitized. Too little bandwidth rounds the signal. Too low a rate creates aliases. You need both, plus enough memory to hold the rate for the time you want.

**4. When do you use state mode and when timing mode?**
Timing mode for edges, glitches and the order of events between unrelated signals. State mode for what a synchronous receiver captured. If state mode shows wrong data while timing mode shows correct levels, suspect setup or hold.

**5. Real-time scope or sampling scope for a 112G PAM4 transmitter?**
Sampling scope for the clean transmitter eye, because its noise and jitter are lower and the pattern repeats. Real-time for a rare event, a burst or a link that won't stay up. A sampling scope needs a clock or clock recovery.

**6. What does a BERT give you that built-in PRBS doesn't?**
Calibrated stress. It can add known jitter, noise and loss, so you find the receiver's margin and can compare with a specification. Built-in PRBS is free, runs on every lane at once, and works in the final system.

**7. How do you read S21 and S11 for a channel?**
S21 in dB is loss against frequency. I look at the value at Nyquist and at whether it falls smoothly. A sharp notch suggests a stub or resonance. High S11 means impedance mismatch, and evenly spaced ripples mean two reflections at a fixed distance.

**8. Why calibrate a VNA, and what is de-embedding?**
Cables and connectors have loss and reflections of their own. Calibration with known standards removes them up to the reference plane. De-embedding then subtracts a fixture that can't be calibrated out directly.

**9. How do you measure 1 mΩ or a 0.1 A idle current accurately?**
For small resistance, use a four-wire connection so lead resistance drops out, and reverse the current to cancel thermal offsets. For small current, choose a shunt big enough for the meter but small enough not to starve the load, and measure at the load.

**10. When do you need a protocol analyzer instead of a scope?**
When the signal is good but the conversation is wrong: a missing completion, wrong credits, or a link that keeps going back to Recovery. The scope shows whether bits are clean. The analyzer shows what they said.

### Scenario

**11. You see ringing on a clock. How do you prove it is real and not the probe?**
Shorten the ground first. If the ringing changes with the lead, it is the measurement. Calculate the resonance: 200 nH with 9.5 pF is about 115 MHz, so ringing near there is suspicious. Then use a different kind of probe at the receiver pins. What stays the same across probes is real.

**12. The bug disappears when you attach the probe.**
That is a clue. A few picofarads added delay or filtered noise, so suspect a race, a marginal edge or a floating node. Try a lower-capacitance probe, move to another point, or use internal trace. Then add a similar capacitor on purpose and see if it also "fixes" the bug.

**13. You have one scope and an error once an hour.**
Make the chip tell the scope. Have firmware raise a GPIO at the first error and trigger on it, with most of the memory before the trigger. Use segmented memory to keep many events. Log temperature and rail voltage beside it.

**14. One lane has a BER of 1E-9 and the others are clean.**
Swap the lane's cable or channel with a good lane. If it moves, it's the path: inspect, clean, then measure with a VNA or TDR. If it stays, it's the transmitter or receiver: compare equalizer settings, then look at the transmitter eye.

**15. The analyzer shows a clean link, but the link fails without the analyzer.**
Suspect the interposer. If it retimes the signal, it hides the loss. Compare in-chip margins with and without it. If they differ, stop using the analyzer for this bug, and use the LTSSM log and lane margining.

**16. Your power number is 6% higher than another team's.**
First compare definitions: which rails, before or after the regulator, what workload, what averaging, what temperature. Then put one board on both setups. Regulator loss is often the answer, because measuring at the regulator input includes it.

**17. The interviewer asks about a BERT, and you have never used one.**
Say so in one sentence, then show the principle: what it does, how you would set a 95% confidence limit, and the nearest thing you have done. If you have measured BER another way, say exactly what generated and checked the pattern.

## 9. Self-check quiz

1. What rise time does a 7 GHz scope have, roughly?
2. A probe has 200 nH of ground inductance and 9.5 pF. Where does it ring?
3. Which logic analyzer mode uses the chip's own clock?
4. Which kind of scope needs a trigger tied to the data?
5. How many bits are needed for 1E-12 at 95% with zero errors?
6. S21 is −20 dB. What fraction of the voltage arrives?
7. What does SOLT stand for?
8. What is the first thing to suspect when a passive cable shows gain?
9. Why use separate sense wires on a shunt?
10. Why might an infrared camera read a shiny lid wrong?

<details>
<summary>Answers</summary>

1. About 50 ps (0.35 / 7 GHz).
2. About 115 MHz.
3. State mode.
4. A sampling scope.
5. 3E12.
6. A tenth.
7. Short, open, load, thru.
8. The calibration.
9. So the voltage drop in the current-carrying wires isn't included.
10. Low emissivity: it reflects its surroundings and radiates little itself.

</details>

## 10. Resources

- [Passive probe ground lead effects](https://www.teledynelecroy.com/doc/passive-probe-ground-lead-effects), Teledyne LeCroy. Free. Best short read here.
- [High-speed time-domain measurements](https://www.analog.com/en/resources/analog-dialogue/articles/hgh-speed-time-domain-measurements.html), Analog Devices. Free.
- [Logic analyzer fundamentals](https://engineering.case.edu/sites/default/files/Tektronix%20Logic%20Analyzer%20-%20Fundamentals.pdf), Tektronix. Free PDF; the models are old, the ideas aren't.
- [Network analysis fundamentals](https://www.nuance.northwestern.edu/documents/2024-04-22-keysight-network-analysis-fundamentals.pdf), Keysight slides. Free PDF.
- [How a sampling scope works](https://helpfiles.keysight.com/scopes/FlexDCA-PG/Content/Topics/Quick-Start/theory_sampling_scope.htm), Keysight. Free.
- *The Art of Electronics*, Horowitz and Hill. Paid book, from memory. The appendix on oscilloscopes and probes suits this topic.

*Statements without a link are standard engineering knowledge that I did not check against a source. Lab numbers in scenarios are made up to teach the method. Checked Dec 25, 2026.*
