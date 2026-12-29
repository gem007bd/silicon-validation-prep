---
title: "T18 \u2014 Boards, schematics & bench measurement"
description: "Reading schematics, PCB basics, evaluation boards, power rails & decoupling, probing, board-level debug, TDR, spectrum analyzers, signal generators, PCB tools (Cadence, Altium)"
sidebar:
  label: "T18 Boards, schematics & bench measurement"
  order: 18
---

:::note[What this guide covers]
Reading schematics, PCB basics, evaluation boards, power rails & decoupling, probing, board-level debug, TDR, spectrum analyzers, signal generators, PCB tools (Cadence, Altium)

Practice with the [T18 interview questions](../../questions/t18-boards-and-bench-measurement/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 hours in all.** First sitting: sections 1 to 3.3. Second: 3.4 to 5. Third: the questions and one exercise. Read [T12](../../topics/t12-lab-equipment/) first or alongside, because it covers scopes and probes.

1. **Read a schematic in this order:** power tree, clocks, resets, straps, then the signal you care about.
2. **The schematic says what connects. The layout says how well.** Many high-speed and power bugs exist only in the layout.
3. **Every fast trace is a transmission line.** A change in impedance reflects part of the signal.
4. **PCIe add-in cards use 85 Ω differential**; the specification allows 70 to 100 Ω ([TI](https://ti.com/lit/pdf/snla426)).
5. **Via stubs are resonators.** The unused part of a via cuts a notch in the channel. Back-drilling removes it.
6. **Target impedance = allowed ripple ÷ current step.** The power network must stay below it at every frequency that matters.
7. **A ceramic capacitor loses value under DC voltage,** and stops being a capacitor above its self-resonance.
8. **Measure ripple** with a very short ground, a 20 MHz bandwidth limit, at the output capacitor.
9. **TDR:** ρ = (Z − Z0) / (Z + Z0). Up means higher impedance, down means lower.
10. **Spectrum analyzer:** each 10× cut in resolution bandwidth lowers the noise floor by about 10 dB ([Rohde & Schwarz](https://www.rohde-schwarz.com/nl/_256005.html)).

## 2. Why it matters

**7 of 21 jobs** name board-level debug, schematics or PCBs: #10, 11, 12, 13, 15, 17 and 19.

| What the posting asks | Jobs |
|---|---|
| Basic PCB concepts and reading schematics | Broadcom #12 (required) |
| Debug on evaluation boards | Google #11, Infineon #13 |
| Schematic and PCB tools (Cadence, Altium) | Astera Labs #15 (preferred) |
| Board debug over I2C/SPI and JTAG, signal generators | Ayar Labs #17 |
| Specify evaluation boards and the lab setup | TYLsemi #19 |
| TDR and spectrum analyzer | Infineon #13 |
| Board-level debug | Google #10 (preferred) |

## 3. Core concepts

### 3.0 The basics in plain words

- **A schematic** is the wiring diagram: parts, pins and the nets that join them. It says nothing about distance.
- **A PCB** (printed circuit board) is a stack of copper layers with insulator between them. **Traces** carry signals, **planes** carry power and ground, **vias** connect layers.
- **Current always returns.** Every signal needs a path back, normally in the plane under the trace. Break that path and you get noise.
- **A power rail** is one supply voltage and everything connected to it. A large chip may have dozens.
- **Decoupling capacitors** are small local energy stores. They feed the chip in the moment before the regulator can react.
- **An evaluation board (EVB)** carries the chip plus everything validation needs: test points, jumpers, connectors and current sensing.

### 3.1 Reading a schematic

| Mark | Meaning |
|---|---|
| U, R, C, L | Chip, resistor, capacitor, inductor |
| J, TP, Y | Connector, test point, crystal or oscillator |
| `_N`, `#`, or a bar | Active low: `RESET_N` = 0 means "in reset" |
| `_P` / `_N` on a pair | The two halves of a differential pair. Check the context |
| DNP, NC | Part not fitted; pin not connected |
| 0 Ω resistor | A removable link: a place to cut, or to insert a shunt |
| Net name on two pages | Same wire, even with no line drawn between them |

**Ten-minute method for a new board:**

1. Title page: board revision. Does it match the board in your hand?
2. Draw the **power tree** and note the power-good chain.
3. Find every clock source and where it goes.
4. Find the reset path: who drives it, who can hold it low.
5. List strap pins with their pull-ups or pull-downs, and what each selects.
6. Mark where you can measure: test points, sense resistors, headers.

```
 12 V ──► VR (multiphase) ──► 0.75 V core ──► power-good ─┐
    ├───► buck ─────────────► 1.1 V memory ─► power-good ─┼─► AND ─► delay ─► RESET_N ─► chip
    └───► buck ─► 3.3 V ─► LDO ─► 1.8 V I/O ► power-good ─┘
```

*Software analogy:* the power tree is a dependency graph, and power-good signals are health checks. Reset release is the "all services ready" event.

:::tip[Example: Reading an active-low reset on a schematic]
A chip never comes out of reset. On the schematic, its reset pin is `SYS_RESET_N`, so 0 means "in reset". A scope shows it at 0 V. Following the net, it goes to a supervisor chip whose enable is tied to a rail that is never turned on. Changing the strap resistor so the supervisor uses an always-on rail releases reset.

```mermaid
flowchart LR
  SUP["U12 supervisor"] -- "SYS_RESET_N<br/>active low: 0 = in reset" --> CHIP["U1 SoC"]
  RAIL["Rail never turned on"] -- "enable" --> SUP
  FIX["Move strap to an always-on rail"] -.-> SUP
```
:::

### 3.2 PCB basics for high-speed signals

- **Characteristic impedance** depends on trace width, distance to the plane and the board material. It is a ratio of voltage to current for a travelling wave, not a resistance you can read with a meter.
- **Loss** grows with frequency and length, from both copper and insulator. Better material costs more.
- **Differential pairs:** the receiver looks at the difference, so common noise cancels. The two halves must match in length. TI's PCIe guide asks for a mismatch [within 5 mils](https://ti.com/lit/pdf/snla426).
- **Return path:** a trace that crosses a gap in its plane forces the return current to detour. That causes reflection, crosstalk and emissions.
- **Via stub:** if a signal leaves a via partway down, the rest of the barrel hangs like an open branch. It reflects most strongly where it is a quarter of a wavelength long:

  f = c / (4 × length × √εr)

  *Worked example:* a 2 mm stub with εr = 4 gives about 19 GHz. That sits close to 16 GHz, the Nyquist frequency of PCIe Gen5. TI suggests [back-drilling stubs over 15 mils](https://ti.com/lit/pdf/snla426), which is about 0.4 mm.
- **AC coupling capacitors** block DC between two boards. TI lists 75 to 220 nF for PCIe, usually [220 nF](https://ti.com/lit/pdf/snla426). A missing or cracked one often kills a single lane.

:::tip[Example: A trace that loses too much at 16 GHz]
A Gen5 lane fails on a new board revision but not the old one. The new layout routed that lane on an inner layer with a cheaper material, and it is 4 inches longer. At 16 GHz, the extra loss exceeds the channel budget. Moving the lane to a lower-loss material and shortening the route brings it back within the budget.

```mermaid
flowchart LR
  TX["Transmitter"] --> TR["Trace:<br/>width and plane distance set impedance"] --> VIA["Via"] --> CON["Connector"] --> RX["Receiver"]
  TR -. "longer + lossier material<br/>= too much loss at 16 GHz" .-> FAIL["Lane fails"]
```
:::

### 3.3 Power rails and decoupling

**Target impedance** turns a noise limit into a number you can measure:

  Z_target = (rail voltage × allowed ripple) / current step

*Check against a vendor's figures:* 0.9 V, 5% ripple, 30 A with a 50% step gives 45 mV / 15 A = 3 mΩ, which matches [Intel's table](https://www.intel.com/content/www/us/en/docs/programmable/683155/current/calculating-ztarget.html). A modern AI chip steps far more current, so its target is well under 1 mΩ.

**Who supplies the current, by speed:**

```
 slow ◄──────────────────────────────────────────────────────────────► fast
 regulator   │   bulk capacitors   │   ceramics    │  package caps  │  on-die
 to ~10s kHz │   to ~100s kHz      │   to ~MHz     │  to ~10s MHz   │  above
```

*Simplification: the edges depend on the design.* Board capacitors can't fix the fastest droop, because the package inductance is in the way.

**Three capacitor traps:**

1. **DC bias.** Many ceramics lose a large share of their value near rated voltage. One trade article gives [35% to 65%](https://eepower.com/technical-articles/high-cv-mlcc-dc-bias-capacitance-loss-explained/), depending on the maker.
2. **Self-resonance.** 22 µF with 0.4 nH resonates near 1.7 MHz. Above that it is an inductor.
3. **Anti-resonance.** Two capacitor types in parallel can create an impedance *peak* between their dips. Adding capacitors can make one frequency worse.

:::tip[Example: Turning a noise limit into a number]
A 0.9 V rail may ripple by 5% and sees 15 A load steps. The target impedance is 0.9 × 0.05 / 15 = 3 mΩ. A measurement of the board's power network shows 6 mΩ around 20 MHz, twice the target. Adding a few capacitors chosen for that frequency range brings it under 3 mΩ, and the ripple under load drops below the limit.

```mermaid
flowchart LR
  V["0.9 V rail"] --> Z["Z_target = V × ripple / current step<br/>0.9 × 5% / 15 A = 3 mΩ"]
  Z --> MEAS["Measured: 6 mΩ near 20 MHz"]
  MEAS --> CAPS["Add capacitors for that range"] --> OK["Below 3 mΩ"]
```
:::

### 3.4 Measuring a power rail

| Goal | Setup |
|---|---|
| DC level | Multimeter at the chip's sense point, not at the regulator |
| Ripple | Scope, 20 MHz limit, tip and ground right on the output capacitor |
| Fast droop | Full bandwidth, power-rail probe or 50 Ω coax, on-die sense pins if they exist |
| Impedance | VNA, two-port shunt-through |

- **Why 20 MHz?** It is the [usual convention](https://www.belfuse.com/resource-library/blog/how-to-measure-ripple-and-transient-in-power-supplies) for ripple and noise, and it removes switching spikes. It also hides real fast droop, so turn it off for that test.
- **Ground:** use a [short spring clip](https://blog.teledynelecroy.com/2021/07/how-to-test-noisy-power-supply-outputs.html). A long lead picks up the regulator's magnetic field.
- **Why two ports for milliohms?** With one port, the reflection from 0.1 Ω and from 0.01 Ω look almost the same. With two, impedances of [about 1 mΩ](https://www.keysight.com/kr/ko/assets/7018-08474/application-notes/5989-5935.pdf) are routine. For small values Z ≈ 25 × S21, so 1 mΩ reads about −88 dB. Cable grounds add an error, which a [ground isolator](https://ti.com/lit/pdf/sluaai3) reduces.

:::tip[Example: Measuring ripple at the right place]
A rail shows 80 mV of noise, far over its 30 mV limit. The engineer was probing at the regulator with a long ground lead and full bandwidth. Moving the tip and a short ground to the output capacitor near the chip, with a 20 MHz bandwidth limit for ripple, the reading drops to 18 mV. A separate full-bandwidth measurement at the on-die sense pins checks fast droop.

```mermaid
flowchart TD
  G["What do you want?"] --> DC["DC level:<br/>meter at the chip's sense point"]
  G --> RIP["Ripple:<br/>scope, 20 MHz limit,<br/>short ground at the capacitor"]
  G --> DR["Fast droop:<br/>full bandwidth, rail probe<br/>or on-die sense pins"]
```
:::

### 3.5 TDR

A TDR sends a fast step down the line and watches the echoes. Time tells you **where**. Height tells you **what**.

| Trace shows | Meaning | Typical cause |
|---|---|---|
| Flat | Matched | Good routing |
| Step up, stays up | Higher impedance | Narrower trace, missing plane |
| Short dip | Extra capacitance | Via, pad, connector pin |
| Short bump | Extra inductance | Wire bond, gap in the plane |
| Rises to the top (ρ → +1) | Open | Broken trace, no solder |
| Falls to the bottom (ρ → −1) | Short | Solder bridge |

- Impedance: Z = Z0 × (1 + ρ) / (1 − ρ).
- Distance: speed × time ÷ 2, because the echo travels both ways.
- Resolution: two faults closer than **half the system rise time** merge into one ([Tektronix](https://sites.units.it/carrato/didatt/DSE_web/modulo_carrato/doc/other_stuff/tektronix_TDR.pdf)). A 20 ps system separates features about 0.75 mm apart on a typical board.
- Loss and earlier reflections distort what comes later, so trust the first fault most. A VNA can calculate the same view from its frequency data.

:::tip[Example: Finding a reflection with TDR]
A lane has a reflection, and a TDR trace shows a short dip in impedance about 0.6 ns after the start. Signals travel about 15 cm per ns on that board, and the echo makes a round trip, so the fault is about 4.5 cm away. That position matches a via with a long stub. A dip means lower impedance, which fits a stub's extra capacitance.

```mermaid
flowchart LR
  STEP["TDR sends a fast step"] --> LINE["Line"]
  LINE --> ECHO["Echo after 0.6 ns<br/>round trip"]
  ECHO --> POS["Distance: about 4.5 cm"]
  ECHO --> SHAPE["Dip = lower impedance<br/>via stub capacitance"]
```
:::

### 3.6 Spectrum analyzers and signal generators

A spectrum analyzer shows power against frequency. Use it when a problem has a **rhythm**: a regulator, a clock, a fan controller.

| Setting | Effect |
|---|---|
| Resolution bandwidth (RBW) | Narrower separates close signals and lowers the noise floor, but sweeps more slowly |
| Reference level | Set just above the largest signal, or you lose range |
| Attenuation | Protects the input. Too little creates false signals, too much hides small ones |

**Is it a real signal or made by the analyzer?** Add 10 dB of attenuation. A real one keeps its displayed level. One made inside the analyzer changes.

**Worked example, from spur to jitter:** a 100 MHz clock has sidebands at ±600 kHz, each −60 dBc. If it is phase modulation, the peak phase swing is 2 × 10^(−60/20) = 2 mrad. Divide by 2π × 100 MHz: about **3.2 ps** peak. If the regulator switches at 600 kHz, you have a suspect.

**Signal generators** provide a clean clock, a jittered clock or a test tone. Two traps: the display assumes a **50 Ω** load, so an open input sees twice the voltage. And check the generator's own phase noise before you blame the chip.

:::tip[Example: A spur with a rhythm]
A receiver's errors rise and fall in a regular cycle. A spectrum analyzer on the rail shows a spur at 500 kHz with side spurs every 2 kHz. The 500 kHz is a regulator's switching frequency, and the 2 kHz matches a fan controller's PWM. Filtering the fan controller's supply removes the side spurs and the error pattern.

```mermaid
flowchart LR
  SA["Spectrum analyzer on the rail"] --> S1["Spur at 500 kHz:<br/>regulator switching"]
  SA --> S2["Side spurs every 2 kHz:<br/>fan controller PWM"]
  S2 --> FIX["Filter the fan controller supply"]
```
:::

### 3.7 Evaluation boards and PCB tools

**What to ask for in an evaluation board:** a sense resistor and test point on every rail, remote voltage control, rails that can be fed externally, a way to inject a clock, coax or probe access to one lane, readable strap switches, I2C/SPI/JTAG/UART headers, board ID with revision, and space for a socket. A **socket** lets you swap chips but adds inductance and loss, so measure limits on soldered parts too.

**Tools:** Cadence (OrCAD and Allegro) and Altium are the common commercial ones. Validation engineers mostly *read* designs in them:

- **Cross-probe:** click a net in the schematic and see it in the layout.
- **Search a net** and list every pin on it.
- **Measure** a length, stub or spacing.
- **Compare revisions** before saying "same board".

Altium's [web viewer](https://www.altium.com/documentation/altium-365/standalone-viewer) is free and opens Altium, EAGLE and KiCad files without an account for basic viewing. Uploading sends the file to Altium, so never do it with an employer's design.

:::tip[Example: Asking for test access before the board is built]
Before an evaluation board is laid out, the validation engineer asks for a sense resistor and test point on every rail, coax access to one lane, and readable strap switches. In bring-up, the sense resistors let the team measure each rail's current at once, and the coax access lets them check one lane's eye without a custom fixture. Adding these after the board is built would have cost weeks.

```mermaid
flowchart LR
  ASK["Before layout:<br/>ask for test access"] --> SR["Sense resistor + test point<br/>on every rail"]
  ASK --> CX["Coax access to one lane"]
  ASK --> ST["Readable straps,<br/>debug headers, board ID"]
  SR --> BU["Bring-up goes faster"]
  CX --> BU
  ST --> BU
```
:::

## 4. How a validation engineer uses it

| Stage | Work |
|---|---|
| Before the board is built | Review the schematic: test points, straps, sense resistors, debug headers |
| Board arrives | Inspect, measure rail-to-ground resistance, power on without the chip if possible |
| Bring-up | Confirm rail values, order, clocks and reset at the chip |
| Characterization | Rail noise, power per rail, channel loss, margin against board revision |
| Debug | Decide between chip, package, socket and board |

**Scenario: one board of five loses lane 3 (illustrative)**

| Step | Do | Finding |
|---|---|---|
| 1 | Swap the chip with a good board | The fault stays with the board |
| 2 | Look at the schematic for lane 3 | TX → AC capacitor C312 → connector |
| 3 | Inspect under a microscope | C312 looks fine from above |
| 4 | TDR from the connector, compare with lane 2 | Lane 3 goes to open at the capacitor's distance |
| 5 | Power off, check continuity on each side | No connection under one pad |
| 6 | Reflow C312 | TDR matches lane 2, link trains x16 |
| 7 | Check the other four boards and the assembly record | One more has a weak joint |

**What made it fast:** a good lane next to the bad one. Always compare before you interpret.

**Safety and care:** wear a grounded wrist strap, power off before connecting probes to dense parts, never solder on a live board, and record every rework on a label and in the log. An unlabeled rework is tomorrow's mystery.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| Rail shorted to ground | Solder bridge, cracked capacitor, wrong part | Resistance, limited current plus infrared camera, remove parts in halves |
| Low resistance on core rail | May be normal on a large chip | Compare with a known-good board |
| Rail correct at regulator, low at chip | IR drop, sense line not connected | Measure at both ends under load, check the sense route |
| Reset never releases | One power-good missing, pull-up not fitted | Walk the chain from the last stage back |
| Wrong boot mode | Strap resistor or DNP option | Voltage at the strap pin at the moment reset releases |
| One lane dead | AC capacitor, connector, open via | Swap, TDR against a neighbour |
| All lanes weak | Reference clock, supply noise, material | Clock quality, rail noise, SDD21 against a good board |
| I2C device missing | Address strap, no pull-up, wrong voltage | Scope SDA and SCL, scan the bus |
| Works until touched or warmed | Cracked joint | Gentle pressure, freeze spray or hot air on one area |
| Noise at one fixed frequency | Regulator or clock coupling | Spectrum, then change that regulator's frequency and see if it moves |
| New board revision is worse | Changed part, stackup or routing | Compare parts list and layout before measuring |

**Finding a short:** set the supply to a low voltage and a safe current limit. The short is where the board gets warm, or where the millivolt drop along the plane reaches its lowest point.

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Net | A set of pins joined together |
| BOM | Bill of materials, the parts list |
| DNP | Do not populate: the part is left off |
| Stackup | The order and thickness of board layers |
| Reference plane | The layer that carries a trace's return current |
| Characteristic impedance | Voltage-to-current ratio of a travelling wave on a line |
| Via, stub | Hole joining layers; the unused end of it |
| Back-drill | Drilling away a stub |
| AC coupling | Series capacitor that blocks DC |
| PDN | Power delivery network, from regulator to transistors |
| Decoupling | Local capacitors that supply fast current |
| ESR, ESL | A capacitor's unwanted resistance and inductance |
| Self-resonance | Frequency above which a capacitor acts as an inductor |
| Anti-resonance | Impedance peak between two capacitor groups |
| VR, VRM | Voltage regulator (module) |
| LDO | Linear regulator: quiet but wasteful |
| Power-good | Signal saying that a rail is in range |
| Remote sense | Feedback taken at the load |
| TDR | Time-domain reflectometry |
| ρ (rho) | Reflection coefficient, −1 to +1 |
| RBW | Resolution bandwidth |
| Spur | Unwanted single-frequency signal |
| dBc | Level compared with the carrier |
| EVB | Evaluation board |
| Coupon | Test structure on the panel for checking impedance |

## 7. Hands-on practice

I ran exercises 1 and 2 on Python 3.13 with NumPy 2.5.3. I haven't run exercises 3 and 4.

- [ ] **Exercise 1: does this rail have enough capacitors?** (30 minutes)
  1. Run the code. It compares a 0.75 V rail with its target impedance.
  2. Look at the 20-capacitor rows. DC bias barely changes the worst value, but moves the start of the problem from 5.4 MHz to 0.7 MHz. Explain why.
  3. At 10 MHz, more capacitance doesn't help. Halve the inductance (`0.4e-9`) instead and compare.
  4. Find the smallest number of ceramics that meets the target with bias loss included.

```python
import numpy as np

f = np.logspace(3, 7, 4000)                 # 1 kHz to 10 MHz: the board's share
w = 2j * np.pi * f


def bank(count, c, esr, esl):
    """Impedance of `count` identical capacitors in parallel."""
    return (esr + w * esl + 1 / (w * c)) / count


V, RIPPLE, STEP = 0.75, 0.03, 45.0
target = V * RIPPLE / STEP
print(f"target {target * 1e3:.2f} mOhm")


def report(name, ceramics, bias_loss):
    paths = [
        0.1e-3 + w * 1e-9,                                  # regulator: fades as f rises
        bank(20, 470e-6, 5e-3, 1.5e-9),                     # bulk capacitors
        bank(ceramics, 22e-6 * (1 - bias_loss), 3e-3, 0.4e-9),
    ]
    z = abs(1 / sum(1 / p for p in paths))
    bad = f[z > target]
    span = f"{bad.min()/1e3:.0f}-{bad.max()/1e3:.0f} kHz" if len(bad) else "none"
    print(f"{name:32s} worst {z.max() * 1e3:.2f} mOhm, over target: {span}")


for count in (60, 40, 20):
    report(f"{count} ceramics, datasheet value", count, 0.0)
    report(f"{count} ceramics, half lost to bias", count, 0.5)
```

  Output:

```
target 0.50 mOhm
60 ceramics, datasheet value     worst 0.40 mOhm, over target: none
60 ceramics, half lost to bias   worst 0.44 mOhm, over target: none
40 ceramics, datasheet value     worst 0.54 mOhm, over target: 9311-10000 kHz
40 ceramics, half lost to bias   worst 0.55 mOhm, over target: 677-10000 kHz
20 ceramics, datasheet value     worst 0.96 mOhm, over target: 5419-10000 kHz
20 ceramics, half lost to bias   worst 0.94 mOhm, over target: 734-10000 kHz
```

  *Simplification: this covers the board only. Package and die take over at higher frequency.*

- [ ] **Exercise 2: read a TDR trace** (15 minutes)
  1. Cover the output, then calculate each impedance and distance by hand.
  2. Say what each feature probably is.
  3. Change `er_eff` to 3.0. The distances move, but the impedances don't. Why?

```python
def impedance(rho, z0=50.0):
    return z0 * (1 + rho) / (1 - rho)


def distance_mm(round_trip_ps, er_eff=4.0):
    speed = 299.792458 / er_eff ** 0.5        # mm per ns
    return speed * round_trip_ps / 1000 / 2   # halved: the echo goes there and back


trace = [("launch", 120, 0.02), ("via", 860, -0.09), ("connector", 1430, 0.06), ("open end", 2100, 0.98)]
for name, ps, rho in trace:
    print(f"{name:10s} {distance_mm(ps):6.1f} mm  {impedance(rho):7.1f} ohm")
print(f"20 ps edge separates features about {distance_mm(20 / 2):.2f} mm apart")
```

  Output:

```
launch        9.0 mm     52.0 ohm
via          64.5 mm     41.7 ohm
connector   107.2 mm     56.4 ohm
open end    157.4 mm   4950.0 ohm
20 ps edge separates features about 0.75 mm apart
```

- [ ] **Exercise 3: read a real schematic** (1 hour, free)
  1. Install [KiCad](https://docs.kicad.org/8.0/en/getting_started_in_kicad/getting_started_in_kicad.html) and open one of its demo projects, or take any open-hardware board.
  2. Follow the ten-minute method in 3.1 and draw the power tree on paper.
  3. Pick one net, find it in the layout, and count its vias.
  4. Write the first five measurements you would take on that board.

- [ ] **Exercise 4: review a board for testability** (30 minutes)
  1. Use the same design and the list in 3.7.
  2. Write three changes you would ask for, each with the debug problem it prevents.
  3. Practise saying them politely to the board designer. This is a real interview topic.

## 8. Interview questions

### Theory

**1. How do you approach a schematic you have never seen?**
Revision first, then the power tree, clocks, resets and straps. After that, the interface in question from pin to connector. I mark the test points as I go, so I leave with a measurement plan.

**2. Why does impedance matter on a trace?**
When the edge is short compared with the trace delay, the signal is a travelling wave. Any change in impedance reflects part of it. Reflections close the eye and can cause double clocking.

**3. What does a via stub do, and how do you fix it?**
It acts as an open branch and creates a notch where it is a quarter wavelength long. If that is near the signal's Nyquist frequency, the eye collapses. Fixes are back-drilling, routing on a deeper layer, or blind vias.

**4. Explain target impedance.**
It is the allowed voltage deviation divided by the current step. If the power network stays below it from DC up to the frequency where the package takes over, noise stays within limits. I check it with a model and then with a two-port VNA measurement.

**5. Why use several sizes of capacitor?**
Each covers a range of frequency. Bulk parts hold energy but are slow. Small ceramics are fast but hold little. The overlap needs checking, since two types can form an anti-resonance peak.

**6. How do you measure ripple correctly?**
At the output capacitor, with a tip-and-spring ground, a 20 MHz limit, and the right offset and scale. I also take a null reading with tip and ground on the same point. If that shows noise, it's my setup.

**7. What does a TDR show that a VNA doesn't?**
Location, directly. A VNA shows loss across frequency, which tells you how bad the channel is. They hold related information, and a VNA can convert to the time domain. I use TDR to find a fault and S-parameters to judge the budget.

**8. What does RBW do on a spectrum analyzer?**
It is the width of the filter that sweeps across the band. Narrow separates close signals and lowers the noise floor by 10 dB per decade, but it takes longer. Sweeping too fast for the filter gives wrong amplitudes.

**9. LDO or switching regulator?**
A switcher is efficient, so it feeds high-current rails, but it has ripple. An LDO is quiet and simple but burns the voltage difference as heat. A common pattern is a switcher followed by an LDO for PLL and analog supplies.

### Scenario

**10. A new board draws 3 A at 0.4 V on the core rail before reaching its target.**
Stop and compare with a known-good board, because leakage on a large chip can look like a short. If it's abnormal, check part orientation, then use a low-voltage, current-limited supply and an infrared camera. Try a board without the chip to split board from silicon.

**11. The rail is 0.75 V at the regulator and 0.71 V at the chip.**
That is 40 mV. At 200 A it means 0.2 mΩ in the path. First confirm I measured both at the same load and with a proper ground. Then check whether remote sense is connected at the load. It may also be a deliberate load line, so I check the regulator's settings before calling it a fault.

**12. PCIe margin is worse on board revision B than on A.**
Compare parts list, stackup and routing between revisions. Measure SDD21 and TDR on the same lane of both. If loss is the same, look at the reference clock and the rail noise. Swap chips to prove it's the board.

**13. A 600 kHz tone appears on the PLL output.**
Look for a source at 600 kHz, most likely a regulator. Change its frequency, or feed the PLL rail from a bench supply. If the tone moves or vanishes, it's coupling through the supply. Then measure ripple at the PLL pin and check the filter.

**14. You are asked to review an evaluation board before layout. What do you ask for?**
Sense and control on every rail, a clock input option, straps I can change without soldering, one lane with coax access, debug headers that work before firmware does, and a board ID. For each one I would name the debug hour it saves, since each costs area.

**15. The chip works in a socket but fails soldered down, or the reverse.**
Socketed fails first is the usual case: extra inductance, loss and contact resistance. Reseat, clean, and check the pressure. If soldered fails, look at the solder joints, warpage, heat path and whether it's the same board revision. Compare rail noise at the same point in both.

**16. Astera Labs prefers Cadence or Altium skills. You haven't designed a board.**
Be direct: "I haven't laid out boards. I use design files to find nets, lengths and test points." Say that only if it is true. Then offer an example of a fault found with a schematic. If you have none, do exercise 3 first and say so.

## 9. Self-check quiz

1. What does DNP mean?
2. `PERST_N` measures 0 V. Is the device in reset?
3. What is the target impedance for 1.0 V, 3% ripple and a 60 A step?
4. A TDR shows ρ = −0.09 on a 50 Ω line. What impedance is that?
5. Is a short dip on a TDR capacitive or inductive?
6. RBW goes from 1 MHz to 10 kHz. How far does the noise floor move?
7. What does the 20 MHz limit hide?
8. Which board part is in series on every PCIe lane and can fail open?
9. Above its self-resonance, what does a capacitor act like?
10. Which three swaps split chip, socket and board?

<details>
<summary>Answers</summary>

1. Do not populate: the part isn't fitted.
2. Yes, it's active low.
3. 0.5 mΩ (30 mV / 60 A).
4. About 42 Ω.
5. Capacitive.
6. Down by about 20 dB.
7. Fast droop and switching spikes.
8. The AC coupling capacitor.
9. An inductor.
10. Same chip in another socket, another chip in the same socket, and a soldered board with the same test.

</details>

## 10. Resources

- [PCIe layout guidelines](https://ti.com/lit/pdf/snla426), Texas Instruments. Free PDF. Real numbers for impedance, stubs and capacitors.
- [TDR primer](https://sites.units.it/carrato/didatt/DSE_web/modulo_carrato/doc/other_stuff/tektronix_TDR.pdf), Tektronix. Free PDF.
- [Applied TDR for signal integrity](https://cdn.rohde-schwarz.com/pws/campaigns/rsa/Rohde_Schwarz_AppliedTDRforSignalIntegrity_AppNote.pdf), Rohde & Schwarz. Free PDF. Checked by another thread of this project, not by me.
- [Spectrum analyzer basics](https://www.rohde-schwarz.com/nl/_256005.html), Rohde & Schwarz. Free.
- [Low-impedance measurement](https://ti.com/lit/pdf/sluaai3), Texas Instruments. Free PDF.
- *High-Speed Digital Design*, Johnson and Graham. The standard paid book, from memory.
- *Signal and Power Integrity, Simplified*, Eric Bogatin. Paid book, from memory. Easiest starting point.

*Statements without a link are standard engineering knowledge that I did not check against a source. Lab numbers in scenarios are made up to teach the method. Checked Dec 25, 2026.*
