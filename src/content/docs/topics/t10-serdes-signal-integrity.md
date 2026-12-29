---
title: "T10 \u2014 SerDes & signal integrity"
description: "NRZ/PAM4, Tx/Rx equalization, CDR, eye diagrams, jitter, BER, EMI/EMC"
sidebar:
  label: "T10 SerDes & signal integrity"
  order: 10
---

:::note[What this guide covers]
NRZ/PAM4, Tx/Rx equalization, CDR, eye diagrams, jitter, BER, EMI/EMC

Practice with the [T10 interview questions](../../questions/t10-serdes-signal-integrity/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 to 5 hours in all.** First sitting: sections 1 and 3.0 to 3.4. Second: 3.5 to 3.8 and section 5. Third: the questions and one exercise.

1. **A SerDes** turns wide, slow data into one fast serial stream and back again.
2. **ISI is the main enemy:** each bit smears into the next ones, because copper loses more at high frequency.
3. **Nyquist frequency** is half the symbol rate. PCIe Gen5 at 32 GT/s NRZ has a Nyquist of 16 GHz.
4. **Loss is quoted in dB at Nyquist.** PCIe 5.0 allows about 36 dB end to end ([Synopsys](https://www.synopsys.com/articles/accelerating-32gtps-pcie5-designs.html)).
5. **Three equalizers:** FFE (usually in the transmitter), CTLE (analog, boosts noise too), DFE (no noise boost, but errors can spread).
6. **CDR** recovers the clock from data edges. It follows slow jitter and can't follow fast jitter.
7. **PAM4** sends 2 bits per symbol. Its three eyes are each a third as tall, which costs about 9.5 dB.
8. **Random jitter has no limit,** so total jitter only has meaning at a stated BER: TJ = DJ(δδ) + 14.07 × RJ at 1E-12 ([Teledyne LeCroy](https://teledynelecroy.com/doc/understanding-dj-ddj-pj-jitter-calculations)).
9. **Zero errors in 3/BER bits** gives 95% confidence.
10. **An open eye at the wrong place proves little.** Ask where it was measured: at the pin, after the equalizer, or in a simulation.

## 2. Why it matters

| Topic | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| SerDes | 4: Astera Labs #15, Etched #16, Ayar Labs #17, SambaNova #18 |
| NRZ and PAM4 | 2: #15, #17 |
| Jitter, eye diagrams, BER | 2: #15, #17 |
| Tx/Rx equalization, adaptation, CDR | 1: #15 |
| Signal integrity and noise | 3: NVIDIA #1 (wording unclear) and #2, Astera Labs #15 |
| EMI/EMC debug | 1: NVIDIA #1 |

The counts are small, but for Astera Labs and Ayar Labs this **is** the job.

## 3. Core concepts

### 3.0 The basics in plain words

- **Think of shouting down a long tunnel.** Each word echoes and blurs into the next. Talk faster and it blurs more. Equalization is speaking more sharply at one end and listening more cleverly at the other.
- **A differential pair** carries a signal and its opposite. The receiver takes the difference, so noise that hits both wires cancels.
- **An eye diagram** lays every bit on top of the others. A clear gap in the middle means that the receiver can tell 1 from 0. **Height** is voltage margin and **width** is timing margin.
- **Jitter** is edges arriving early or late.
- **BER** is wrong bits divided by total bits.
- **A unit interval (UI)** is the time of one symbol. At 32 Gb/s NRZ it is 31.25 ps.

### 3.1 The whole path

```
 Tx digital ─> FFE ─> driver ─> package ─> board, vias, connector ─> package ─> CTLE ─> DFE ─> slicer ─> data
                                 └──────── the channel: loss, ISI, reflections ────────┘          ^
                                                                                       CDR ───────┘ clock
```

:::tip[Example: Following one bit from end to end]
An engineer traces a single lane: the transmitter serializes and shapes the signal, it crosses 30 cm of board and a connector, and the receiver equalizes, recovers the clock and decides each bit. When the link fails, she checks each block in this order instead of changing settings at random, and finds the connector's loss is higher than the channel budget.

```mermaid
flowchart LR
  TX["Tx: serializer<br/>+ FFE"] --> CH["Channel:<br/>board, vias, connector, cable"] --> CTLE["Rx: CTLE"] --> CDR["CDR"] --> DFE["DFE + slicer"] --> D["Data"]
```
:::

### 3.2 What the channel does

| Effect | Cause | What you see |
|---|---|---|
| Insertion loss | Skin effect and dielectric loss, worse at high frequency | Eye closes evenly |
| Reflection | Impedance change: via stub, connector, bad solder | Ripple in S21, a bump on a TDR |
| Crosstalk | Neighbouring lanes couple in | Margin falls only when neighbours are active |
| Skew | The two wires of a pair differ in length | Slower edges, more common-mode noise |

Doubling the data rate doubles the Nyquist frequency. A 16-inch FR4 trace goes from 19.34 dB at 8 GHz to 33.44 dB at 16 GHz ([Synopsys](https://www.synopsys.com/articles/accelerating-32gtps-pcie5-designs.html)), which is why Gen5 boards use better material or retimers.

*Scale to remember: every 20 dB of loss is a factor of 10 in voltage. At 36 dB, only about 1.6% of the voltage is left at that frequency.*

:::tip[Example: A bump on the TDR]
One lane has much less margin than its neighbours. Its insertion loss looks normal, but S21 has a ripple and the TDR shows a dip at the position of a via. The via has a long unused stub that reflects part of the signal back. Back-drilling the stub on the next board revision removes the ripple and the margin returns.

```mermaid
flowchart LR
  L["Insertion loss<br/>eye closes evenly"] --- E["What the channel does"]
  R["Reflection: via stub<br/>ripple in S21, dip on TDR"] --- E
  X["Crosstalk from neighbours<br/>margin falls when they toggle"] --- E
```
:::

### 3.3 Equalizers

| | FFE | CTLE | DFE |
|---|---|---|---|
| Where | Mostly Tx | Rx, analog | Rx, after the slicer |
| How | Weighted sum of neighbouring symbols | Boosts high frequency | Subtracts the smear of bits already decided |
| Fixes | Pre- and post-cursor ISI | Smooth loss | Post-cursor ISI and reflections within its taps |
| Cost | Lowers the peak swing | Amplifies noise and crosstalk | One wrong decision can cause more: error bursts |

**Cursor words:** the *main cursor* is the bit you want. *Post-cursors* are its smear onto later bits, and *pre-cursors* onto earlier ones. A DFE can't fix pre-cursors, because it only knows the past.

**Adaptation** is the receiver tuning these settings itself. It can settle on a poor answer, so a link that trains well nine times and badly once may have an adaptation problem, not a channel problem.

:::tip[Example: Too much CTLE boost]
After a firmware update, a link has fewer errors on long channels but more on short ones. The new default raised the CTLE boost for every channel. On short channels the boost amplifies high-frequency noise more than it helps. Letting adaptation choose the boost per channel, within limits, fixes both cases.

```mermaid
flowchart LR
  TX["Tx FFE<br/>pre and post-cursor"] --> CH["Channel loss"] --> CTLE["Rx CTLE<br/>boost high frequency"] --> DFE["Rx DFE<br/>subtract smear of earlier bits"]
  CTLE -. "too much boost on a short channel<br/>= more noise" .-> N["Errors rise"]
```
:::

### 3.4 CDR and jitter

The CDR is a feedback loop that keeps the sampling clock in the middle of the eye.

- **Jitter slower than the loop bandwidth** is followed, so it does no harm.
- **Jitter faster than the loop bandwidth** eats into the eye.
- **Long runs without edges** starve the loop. Scrambling and encoding such as 128b/130b keep edges coming.

| Jitter type | Limited? | Typical source |
|---|---|---|
| Random (RJ) | No, it is Gaussian | Thermal noise |
| Data-dependent (DDJ) | Yes | ISI |
| Periodic (PJ) | Yes | Switching regulator, other clocks |
| Duty-cycle distortion (DCD) | Yes | Uneven rise and fall, offset |
| Bounded uncorrelated (BUJ) | Yes | Crosstalk |

**Worked example.** RJ = 0.5 ps rms, DJ(δδ) = 8 ps, 32 Gb/s:
TJ at 1E-12 = 8 + 14.07 × 0.5 = **15.0 ps**, so about 52% of the 31.25 ps UI is left.

Every extra 0.1 ps of RJ costs 1.4 ps of eye. That is why reference clock quality matters so much. DJ(δδ) is a fitted model value, not the true peak-to-peak, so it can come out smaller than the parts you measure.

:::tip[Example: Jitter the CDR could not follow]
A link passes at room temperature but fails when a nearby fan speeds up. A jitter measurement shows a strong component at about 30 MHz, coming from a switching regulator. The CDR loop bandwidth is a few MHz, so it follows slow wander but not 30 MHz. Better filtering on the regulator's output removes the component and the failures.

```mermaid
flowchart LR
  J["Jitter"] --> SLOW["Slower than CDR bandwidth<br/>followed: harmless"]
  J --> FAST["Faster than CDR bandwidth<br/>eats the eye"]
  FAST --> SRC["30 MHz from a regulator"] --> FIX["Filter the regulator"]
```
:::

### 3.5 BER and the bathtub

```
 BER
 1e-3 |\                        /
 1e-6 | \                      /      Sweep the sampling point across the eye.
 1e-9 |  \                    /       The gap between the walls at your target
 1e-12|   \__________________/        BER is the real timing margin.
        0        UI/2        1 UI
```

| Target BER | Bits for 95%, zero errors | Time at 32 Gb/s, one lane |
|---|---|---|
| 1E-9 | 3E9 | 0.1 s |
| 1E-12 | 3E12 | 94 s |
| 1E-15 | 3E15 | 26 h |

If you see errors, you need more bits: one error needs about 4.7/BER for the same confidence.

:::tip[Example: How long to run for a BER claim]
A team must show BER below 1E-12 on a 32 Gb/s lane. With zero errors, they need about 3 × 10¹² bits for 95% confidence, which takes about 94 seconds. They run for two minutes, see no errors and record the claim. When another lane shows one error, they extend that run to about 4.7 × 10¹² bits instead of calling it a failure right away.

```mermaid
flowchart LR
  T["Target BER 1E-12"] --> B["Zero errors in<br/>3E12 bits = 95% confidence"]
  B --> TIME["At 32 Gb/s:<br/>about 94 s"]
  E["One error seen"] --> MORE["Need about 4.7E12 bits<br/>for the same confidence"]
```
:::

### 3.6 PAM4 and FEC

```
 NRZ               PAM4
 ─────── 1         ─────── 3 (10)
                   ─────── 2 (11)     Gray coding: neighbours differ by one bit,
                   ─────── 1 (01)     so one level error is one bit error.
 ─────── 0         ─────── 0 (00)
```

- Same symbol rate as NRZ, twice the bits. 106.25 Gb/s runs at 53.125 GBaud.
- **Linearity matters.** If the four levels aren't evenly spaced, the smallest eye sets the limit.
- Raw error rates are high by design, and FEC corrects them. KP4 FEC fixes up to 15 wrong 10-bit symbols in a 544-symbol codeword ([Viavi](https://www.viavisolutions.com/en-uk/literature/test-and-validate-fec-implementations-white-paper-en.pdf)).
- **Precoding** turns a long DFE error burst into fewer errors, which helps FEC.

:::tip[Example: The smallest eye sets the limit]
A PAM4 link has higher errors than its NRZ neighbour at the same symbol rate. The scope shows three eyes, and the top one is much smaller than the other two because the transmitter's levels are not evenly spaced. Adjusting the transmitter's linearity settings evens them out, and pre-FEC errors drop by a factor of ten.

```mermaid
flowchart TD
  L3["Level 3"] --- E3["Top eye: small<br/>sets the limit"]
  E3 --- L2["Level 2"]
  L2 --- E2["Middle eye"]
  E2 --- L1["Level 1"]
  L1 --- E1["Bottom eye"]
  E1 --- L0["Level 0"]
```
:::

### 3.7 Patterns and loopbacks

- **PRBS** patterns are pseudo-random and known to both ends. PRBS7 is short and gentle. PRBS31 has long runs that stress the CDR and low-frequency response.
- **Loopbacks split the problem:**

```
 [Digital]──[Tx]──►──channel──►──[Rx]──[Digital]
      └─ near-end digital    └─ near-end analog     └─ far-end
```

If near-end loopback passes and the full link fails, look at the channel or the far side.

:::tip[Example: Loopbacks split the problem]
A link fails with PRBS31 but passes with PRBS7. The engineer tries loopbacks: near-end loopback inside the transmitter's own chip passes, and the full link fails. So the SerDes itself works and the problem is in the channel or the far side. PRBS31's long runs then point to low-frequency loss, which a CTLE setting improves.

```mermaid
flowchart LR
  subgraph A["Chip A"]
    TXA["Tx"] --> RXA["Rx"]
  end
  TXA -. "near-end loopback: passes" .-> RXA
  TXA -- "channel" --> FAR["Chip B<br/>far-end loopback"]
  FAR -- "back through the channel: fails" --> RXA
```
:::

### 3.8 EMI and EMC

**EMI** is unwanted emission. **EMC** is behaving well with others: not emitting too much, and surviving what others emit.

- **Conducted** noise travels along cables. **Radiated** noise travels through the air.
- **Method:** scan with a magnetic near-field loop to find the hot area, then an electric-field probe to find the part, and re-scan after each change ([Rohde & Schwarz](https://cdn.rohde-schwarz.com/pws/campaigns/rsa/Rohde_Schwarz_Precompliance_EMI_Debug_AppNote_V1.pdf)).
- **The frequency is the clue.** A peak at a multiple of 100 MHz points to the reference clock, and one at the regulator's frequency points to power.
- **Common-mode current is the usual radiator.** Skew in a differential pair creates it.
- **Spread-spectrum clocking** moves the clock slightly, so the peak is lower and wider. PCIe allows a down-spread of up to 0.5%. It doesn't remove energy, and the CDR must track it.

:::tip[Example: Finding the noisy spot on a board]
A product fails a radiated emissions test at 640 MHz. The engineer scans the board with a magnetic near-field loop and finds the strongest signal near a clock line running beside the board edge. Moving the clock trace away from the edge and adding a ground stitch removes the peak in the next scan.

```mermaid
flowchart LR
  FAIL["Emissions test fails<br/>at 640 MHz"] --> H["Magnetic loop scan:<br/>find the hot area"] --> E["Electric probe:<br/>narrow it down"] --> SRC["Clock trace near<br/>the board edge"] --> FIX["Move trace,<br/>add ground stitching"] --> RE["Re-scan"]
```
:::

## 4. How a validation engineer uses it

1. **Bring-up:** power, PLL lock, internal loopback with PRBS, external loopback, then a real partner.
2. **Characterization:** eye margin and BER for each lane over voltage, temperature, process and channel length.
3. **Receiver stress:** calibrate a deliberately bad eye with a BERT, then check that the receiver still meets its BER.
4. **Debug:** find what the errors follow.

**Scenario: one lane has poor margin (illustrative)**

| Step | Result | Conclusion |
|---|---|---|
| Margin all 16 lanes | Lane 11 has 40% of the typical width | One lane, not a shared clock or supply |
| Swap the card | Stays with the board | Not the chip |
| Stop traffic on lanes 10 and 12 | Margin improves by a little | Some crosstalk, not the main cause |
| Try all Tx presets | More de-emphasis helps slightly | Loss isn't the main cause |
| TDR the lane | Dip in impedance at the connector via | Reflection |
| Compare with the layout | That via wasn't back-drilled | Root cause: a manufacturing miss |

**What makes it convincing:** after back-drilling one board, lane 11 matches its neighbours.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | Steps |
|---|---|---|
| All lanes poor | Reference clock, supply noise, wrong global setting | Measure clock jitter, compare supply noise spectrum |
| One lane poor | Solder, via, connector, lane routing | Swap ends, TDR, compare with a neighbour |
| Fine alone, bad with neighbours | Crosstalk | Turn off aggressors one at a time |
| Errors in bursts | DFE error propagation, supply events | Error timing histogram, reduce the first DFE tap |
| Errors at regular intervals | Periodic jitter | Turn the interval into a frequency, look for a source |
| Fails after warm-up | Adaptation frozen when cold | Re-adapt when hot, compare settings |
| Good short channel, bad long | Not enough equalization | Sweep Tx FFE, check CTLE at its limit |
| Good long channel, bad short | Over-equalized, receiver saturated | Lower swing and boost |
| Post-FEC clean, then collapses | Pre-FEC close to the limit | Trend pre-FEC and the corrected-symbol histogram |
| Scope eye looks fine, link fails | Scope measured a different point or filtered it | Match probe point, bandwidth and CDR model |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| SerDes | Serializer and deserializer |
| PHY | The physical-layer block, which contains the SerDes |
| UI | Unit interval, the time of one symbol |
| Baud | Symbols per second |
| Nyquist | Half the symbol rate |
| ISI | Inter-symbol interference |
| Insertion loss, S21 | Signal lost through the channel |
| Return loss, S11 | Signal reflected back |
| NEXT, FEXT | Crosstalk seen at the near end and the far end |
| Pre-cursor, post-cursor | Smear onto earlier and later symbols |
| De-emphasis | Lowering repeated bits so that transitions stand out |
| FFE, CTLE, DFE | The three equalizers |
| Slicer | Circuit that decides 1 or 0 |
| CDR | Clock and data recovery |
| RJ, DJ, TJ | Random, deterministic and total jitter |
| Bathtub curve | BER against sampling position |
| Stressed eye | A calibrated bad signal for receiver tests |
| Jitter tolerance | How much jitter the receiver survives at each frequency |
| PRBS | Pseudo-random test pattern |
| RLM | Measure of how evenly PAM4 levels are spaced |
| Gray coding | Adjacent levels differ by one bit |
| FEC | Forward error correction |
| Back-drilling | Removing the unused part of a via |
| SSC | Spread-spectrum clocking |

## 7. Hands-on practice

I ran all three programs. They need only Python and NumPy.

- [ ] **Exercise 1: open a closed eye with a DFE** (40 minutes)
  1. Run the code. The eye height goes from 0.22 to 0.90.
  2. Raise the first post-cursor from 0.25 to 0.45. The raw eye closes. Update the DFE taps to match and see what comes back.
  3. Raise the noise to 0.25. Now wrong decisions feed back. Count errors and check whether they come in groups.
  4. Explain why the 0.05 pre-cursor is still there afterwards.

```python
import numpy as np

rng = np.random.default_rng(1)
bits = rng.integers(0, 2, 20000)
tx = 2.0 * bits - 1                               # NRZ levels: -1 and +1
channel = np.array([0.05, 0.60, 0.25, 0.10])      # one sample per bit, main cursor is 0.60
rx = np.convolve(tx, channel)[1:len(tx) + 1]      # line up with the main cursor
rx += rng.normal(0, 0.03, len(rx))


def eye_height(signal, sent):
    """Lowest '1' minus highest '0'. Negative means that the eye is closed."""
    return signal[sent == 1].min() - signal[sent == 0].max()


def dfe(signal, taps):
    """Subtract the smear from bits that were already decided."""
    past = np.zeros(len(taps))
    out = np.empty_like(signal)
    for i, sample in enumerate(signal):
        out[i] = sample - np.dot(taps, past)
        past = np.r_[1.0 if out[i] > 0 else -1.0, past[:-1]]
    return out


fixed = dfe(rx, np.array([0.25, 0.10]))
trim = slice(5, -5)
print(f"eye height before DFE: {eye_height(rx[trim], bits[trim]):.2f}")
print(f"eye height after DFE:  {eye_height(fixed[trim], bits[trim]):.2f}")
```

- [ ] **Exercise 2: build a jitter budget** (20 minutes)
  1. Run the code and check the 14.07 factor.
  2. Find the RJ at which only 30% of the UI is left at 1E-12.
  3. Repeat for 64 Gb/s NRZ. This shows why the industry moved to PAM4.

```python
from statistics import NormalDist


def q_scale(ber):
    """Number of sigmas from the mean to the point where the tail equals BER."""
    return -NormalDist().inv_cdf(ber)


def total_jitter(rj_rms, dj_dd, ber):
    return dj_dd + 2 * q_scale(ber) * rj_rms


ui_ps = 1000 / 32                                 # 32 Gb/s NRZ: 31.25 ps per bit
for ber in (1e-6, 1e-12, 1e-15):
    tj = total_jitter(rj_rms=0.5, dj_dd=8.0, ber=ber)
    print(f"BER {ber:.0e}: 2Q = {2 * q_scale(ber):5.2f}, TJ = {tj:5.2f} ps, "
          f"eye left = {(ui_ps - tj) / ui_ps:.0%}")
```

- [ ] **Exercise 3: read an eye diagram** (30 minutes, no tools)
  1. Find three published eye diagrams in vendor application notes.
  2. For each, write down height, width, which jitter type dominates, and where it was measured.
  3. Say what you would test next.

## 8. Interview questions

### Theory

**1. Why do we need equalization?**
Copper loses high frequencies more than low ones. Fast transitions shrink while long runs keep full height, so bits run into each other. Equalization restores the balance.

**2. Compare FFE, CTLE and DFE.**
FFE pre-shapes the signal, at the cost of swing. CTLE boosts high frequency, including noise and crosstalk. DFE subtracts known post-cursor ISI without boosting noise, but it can't fix pre-cursors, and it can spread errors.

**3. What is the difference between random and deterministic jitter?**
Random jitter is Gaussian and has no peak limit, so you quote rms. Deterministic jitter is bounded and has a cause you can find. At low BER, random jitter is multiplied by about 14, so small amounts matter.

**4. Why must total jitter have a BER attached?**
The random part keeps growing the longer you look. At 1E-12 the multiplier is 14.07 and at 1E-15 it is about 15.9, so the same link has two different total jitter values.

**5. What is CDR loop bandwidth, and what is the trade-off?**
It is the highest jitter frequency the loop can follow. A wide loop tracks more jitter, including spread spectrum, but passes more noise to the sampling clock. A narrow loop is quieter but can lose lock.

**6. Why did the industry choose PAM4 instead of faster NRZ?**
Doubling the NRZ rate doubles the Nyquist frequency, where the channel may lose too much. PAM4 stays at the same Nyquist and accepts about 9.5 dB less signal-to-noise, repaired with FEC.

**7. What is a stressed-eye test?**
You build a signal with known loss, jitter, noise and crosstalk, calibrate it at a defined point, and confirm that the receiver meets its BER. Calibration is the hard part. If it's wrong, the result means nothing.

**8. What is the difference between lane margining and a scope eye?**
Margining uses the chip's own sampler after equalization, on a live system, with no probe. A scope sees the signal at the pin or a test point with better detail. Margining finds which lane, and the scope helps explain why.

**9. What does an S-parameter plot tell you before you have silicon?**
S21 gives loss at Nyquist, which tells you if the budget can work. Ripple shows reflections, S11 shows mismatch, and cross terms show coupling. Together they let you simulate the eye.

### Scenario

**10. You saw zero errors in ten minutes. Can you claim 1E-12?**
At 32 Gb/s, ten minutes is 1.9E13 bits. One lane needs 3E12, so **yes, for that lane, under those conditions,** at well over 95% confidence. I'd then ask: was the checker proven by injecting an error? Was the pattern hard enough? Were neighbours active? What about hot, cold and low voltage, more parts, and the longest channel? A BER claim covers only the conditions tested.

**11. BER gets worse when the regulator load changes.**
Capture supply noise and error times together. If errors line up with load steps, inject a small known ripple on the supply and measure how BER responds. That gives a sensitivity number. Then fix either side: less noise, or better supply rejection in the PLL.

**12. Two chips pass alone and fail together.**
Each may be inside its limit, but on opposite sides. Check transmit swing and presets, jitter transfer, spread-spectrum settings and AC coupling. Test each against a reference partner, then sweep one side to find how much margin the pair has.

**13. Errors appear every 1.6 microseconds.**
That is 625 kHz, which looks like a switching regulator. Confirm by changing the regulator's frequency, if possible, and seeing the interval move. Then find the path: PLL supply, reference clock or ground return.

**14. A link passes with PRBS7 and fails with PRBS31.**
PRBS31 has longer runs without edges, so it stresses baseline wander, AC coupling size and CDR drift. Look at errors after long runs. Real scrambled traffic behaves more like PRBS31, so the failure is relevant.

**15. The product fails radiated emissions at 8 GHz.**
Relate the frequency to a source: 8 GHz is the Nyquist of 16 GT/s and twice 4 GHz, so check PCIe first. Change link speed or disable the link and watch the peak. Scan with a near-field probe around the connector and cable. Likely fixes are skew, shield bonding or a gap in the ground plane.

**16. You have never worked on PAM4. How would you test a PAM4 receiver next month?**
Say so, then give the plan. Reuse the method from Gen5: loopback, PRBS, margin per lane, corners. Then add what's new: level spacing, three eyes, pre-FEC BER as the main measure, corrected-symbol histograms, and burst behaviour. Name what you'd ask an experienced colleague first.

## 9. Self-check quiz

1. What is the Nyquist frequency of a 32 GT/s NRZ link?
2. Which equalizer amplifies noise?
3. Which equalizer can't fix pre-cursor ISI?
4. RJ is 1 ps rms and DJ(δδ) is 5 ps. What is TJ at 1E-12?
5. How many eyes does PAM4 have?
6. Which jitter does a CDR follow: slow or fast?
7. One lane is bad and stays with the board. What do you suspect?
8. What does Gray coding achieve?
9. How long is 1E-12 at 95% confidence on one 32 Gb/s lane?
10. Does spread spectrum reduce total emitted energy?

<details>
<summary>Answers</summary>

1. 16 GHz.
2. CTLE.
3. DFE.
4. 5 + 14.07 = about 19.1 ps.
5. Three.
6. Slow, below its loop bandwidth.
7. The channel: via, connector, solder or routing.
8. One level error causes only one bit error.
9. About 94 seconds with zero errors.
10. No. It spreads the energy over a wider band.

</details>

## 10. Resources

- [Jitter analysis: the basic classification](https://people.engr.tamu.edu/spalermo/ecen689/jitter_analysis_ber_serial_data_agilent.pdf), Agilent, hosted by Texas A&M. Free PDF, good on bathtub curves.
- [Understanding Dj, DDj and Pj](https://teledynelecroy.com/doc/understanding-dj-ddj-pj-jitter-calculations), Teledyne LeCroy. Free.
- [32 GT/s PCIe 5.0 design challenges](https://www.synopsys.com/articles/accelerating-32gtps-pcie5-designs.html), Synopsys. Free.
- [EMI debug note](https://cdn.rohde-schwarz.com/pws/campaigns/rsa/Rohde_Schwarz_Precompliance_EMI_Debug_AppNote_V1.pdf), Rohde & Schwarz. Free PDF.
- Texas A&M ECEN 689/720, high-speed links lectures by Sam Palermo. Named from memory; I didn't check that they are still posted.
- *High-Speed Digital Design*, Johnson and Graham, and *Signal and Power Integrity: Simplified*, Bogatin. Standard books, from memory.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
