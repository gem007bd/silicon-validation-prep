---
title: "Ayar Labs"
description: "The chiplet sits beside a processor and turns its electrical signals into light."
sidebar:
  label: "Ayar Labs"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

The chiplet sits beside a processor and turns its electrical signals into light. The team proves that the electrical side, the optical side and the control loops between them all work, over temperature and over many parts.

## The jobs

| No. | Job | Location |
|---|---|---|
| #17 | [Sr. Engineer, Silicon Validation](https://www.linkedin.com/jobs/view/4483821068/) | San Jose, CA |

:::note[Status when checked]
Listed on [Ayar Labs' careers page](https://ayarlabs.com/careers/) under San Jose, with its [own page](https://ayarlabs.com/careers/job/?jobID=8a78879ea15447f701a17e9b132f4510&gnk=job&gni=8a78879ea15447f701a17e9b132f4510). It has been up for about two months, and the Apply button could not be seen.
:::

## Topics to review

The study guides that matter most for Ayar Labs, in order:

- [T10 — SerDes & signal integrity](../../topics/t10-serdes-signal-integrity/) · [questions](../../questions/t10-serdes-signal-integrity/)
- [T12 — Lab equipment](../../topics/t12-lab-equipment/) · [questions](../../questions/t12-lab-equipment/)
- [T04 — Post-silicon bring-up & debug methodology](../../topics/t04-bringup-and-debug/) · [questions](../../questions/t04-bringup-and-debug/)
- [T05 — Python for lab automation](../../topics/t05-python-lab-automation/) · [questions](../../questions/t05-python-lab-automation/)
- [T08 — Low-speed buses](../../topics/t08-low-speed-buses/) · [questions](../../questions/t08-low-speed-buses/)

## Technical questions

22 questions, from the basics up.

### About you

#### Tell me about yourself.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**

"I'm a [role] and I work on [the area closest to this job]. One result I can explain in detail is [result]. I also [a second skill the posting names]. I'd like to join this team because [one true reason]."

**What they are looking for**

This is a summary in about 30 seconds: what you do now, the part closest to this job, and why this team. Fill the brackets with true details and say it aloud until it sounds natural.

**How to build your answer**

1. Say what you do now, in one sentence.
2. Name the part of your work that is closest to this job.
3. Give one result that you can explain in detail.
4. Say why this team, in one sentence.
5. Stop after about 30 seconds.

**Example *(a made-up person, so don't use it as your own)***

"I test sensors for a company that makes smoke detectors. For three years I have looked after the radio part. Last year I found out why some lost their connection in winter. I would like to do the same for a product with much faster links, and that is your main work."

**What to lead with, and what to be honest about**

| Lead with, if you have it | Because |
|---|---|
| Optics or device physics | Few validation engineers can follow both sides |
| High-speed stress and BER tests | It is the same measurement thinking |
| First-silicon bring-up | It is the first duty in the posting |
| Python automation | The company is scaling up its test capacity |

**Be honest about:** photonic test. If you have worked with lasers, spectrometers or optical setups, say so. Don't imply it otherwise.

</details>

### Basic

#### What is silicon photonics?

**Answer.** Using silicon chips to guide and control light, much as normal chips control electricity.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Light carries data further and with less energy than copper. If it is made with chip technology, it can sit right beside a processor.

**Step by step**

1. A laser gives steady light.
2. Tiny paths in silicon guide it.
3. A small device switches it on and off very quickly.
4. A detector turns it back into an electrical signal.

**Example in the lab *(made up for teaching)***

An engineer connects a fibre, turns the laser on and measures the light that comes out. Too little light usually means a dirty or badly placed fibre.

</details>

#### What is a chiplet?

**Answer.** A small chip that is made to be joined with others in one package.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Very large chips are hard to make without a fault. Several small ones are easier, and each can use the technology that fits it best.

**Step by step**

1. Make each chiplet alone and test it.
2. Put them close together in one package.
3. Join them with thousands of tiny wires.

**Example in the lab *(made up for teaching)***

A package holds one processor and two optical chiplets. If one chiplet fails, a self-test shows which.

</details>

#### What do dB and dBm mean?

**Answer.** dB compares two amounts of power. dBm gives an amount of power compared with 1 milliwatt.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Signals change by huge factors. In dB, you add and subtract and don't need to multiply, so everyone in optics and high-speed work uses it.

**Step by step**

1. 10 dB is ten times, and 3 dB is about twice.
2. 0 dBm is 1 mW, and 10 dBm is 10 mW.
3. Start with dBm and take away the losses in dB.

**Example in the lab *(made up for teaching)***

A laser gives 3 dBm, and the path loses 6 dB. So −3 dBm arrives, about 0.5 mW.

</details>

#### Why put optics inside the package?

**Answer.** Copper loses more signal as speed and distance rise, so long electrical paths need power-hungry equalization. Optical loss over a few metres of fibre is almost nothing. Converting next to the chip keeps the electrical part to millimetres.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Copper loss grows with frequency, and equalization costs power to fight it. Light in fibre loses very little. An electrical signal still has to reach the converter, so the converter is moved next to the chip.

It is the reason why this company exists.

**Step by step**

1. Electrical signals weaken quickly on copper.
2. Light in glass hardly weakens.
3. So change to light as early as possible, right beside the chip.

**Example in the lab *(made up for teaching)***

1 m of copper at 100 Gb/s may lose 20 dB or more. 1 m of fibre loses far less than 0.01.

</details>

#### Received power is 3 dB low on every lane.

**Answer.** That is half the power, and it is common to all lanes. Check shared causes first: the laser, the connector and whether the fibre end is clean.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

3 dB is a factor of two. When every lane changes by the same amount, the cause must be something they all share, not eight separate faults.

What all lanes share is where you look.

**Step by step**

1. 3 dB is half.
2. All lanes lose the same.
3. So look at the shared parts.
4. Clean the plug first.

**Example in the lab *(made up for teaching)***

After cleaning, the power is back to normal. It took two minutes.

</details>

### Medium

#### How does a microring modulator work?

**Answer.** A ring beside a waveguide traps light at wavelengths that fit a whole number of times around it. A voltage shifts that resonance slightly. When the resonance sits on the laser wavelength, light is removed (a zero). When it moves off, light passes (a one).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A waveguide is a path that carries light inside silicon. A ring stores light only if a whole number of waves fits around it, and that is resonance. Moving the resonance on and off the laser's colour switches the light.

It is the key part of their product.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The ring removes one colour of light. A small voltage moves the dip, so light at the laser colour is blocked or passes."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,23.2 25.2,23.2 28.4,23.2 31.6,23.2 34.8,23.2 38.4,23.2 41.6,23.2 44.8,23.2 48.0,23.2 51.2,23.2 54.4,23.2 57.6,23.2 60.8,23.2 64.0,23.2 67.6,23.2 70.8,23.2 74.0,23.2 77.2,23.2 80.4,23.2 83.6,23.2 86.8,23.2 90.0,23.2 93.2,23.2 96.8,23.2 100.0,23.4 103.2,23.7 106.4,24.2 109.6,25.4 112.8,27.7 116.0,31.7 119.2,38.2 122.4,48.2 126.0,61.6 129.2,78.4 132.4,97.3 135.6,116.2 138.8,132.0 142.0,142.2 145.2,144.6 148.4,138.9 151.6,126.2 155.2,108.8 158.4,89.6 161.6,71.4 164.8,55.7 168.0,43.7 171.2,35.4 174.4,29.9 177.6,26.6 180.8,24.8 184.4,24.0 187.6,23.5 190.8,23.4 194.0,23.2 197.2,23.2 200.4,23.2 203.6,23.2 206.8,23.2 210.0,23.2 213.6,23.2 216.8,23.2 220.0,23.2 223.2,23.2 226.4,23.2 229.6,23.2 232.8,23.2 236.0,23.2 239.2,23.2 242.8,23.2 246.0,23.2 249.2,23.2 252.4,23.2 255.6,23.2 258.8,23.2 262.0,23.2 265.2,23.2 268.4,23.2 272.0,23.2 275.2,23.2 278.4,23.2 281.6,23.2 284.8,23.2 288.0,23.2 291.2,23.2 294.4,23.2 297.6,23.2 301.2,23.2 304.4,23.2 307.6,23.2 310.8,23.2 314.0,23.2" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,23.2 25.2,23.2 28.4,23.2 31.6,23.2 34.8,23.2 38.4,23.2 41.6,23.2 44.8,23.2 48.0,23.2 51.2,23.2 54.4,23.2 57.6,23.2 60.8,23.2 64.0,23.2 67.6,23.2 70.8,23.2 74.0,23.2 77.2,23.2 80.4,23.2 83.6,23.2 86.8,23.2 90.0,23.2 93.2,23.2 96.8,23.2 100.0,23.2 103.2,23.2 106.4,23.2 109.6,23.2 112.8,23.2 116.0,23.2 119.2,23.2 122.4,23.2 126.0,23.2 129.2,23.2 132.4,23.2 135.6,23.2 138.8,23.2 142.0,23.2 145.2,23.2 148.4,23.2 151.6,23.2 155.2,23.2 158.4,23.4 161.6,23.7 164.8,24.2 168.0,25.4 171.2,27.7 174.4,31.7 177.6,38.2 180.8,48.2 184.4,61.6 187.6,78.4 190.8,97.3 194.0,116.2 197.2,132.0 200.4,142.2 203.6,144.6 206.8,138.9 210.0,126.2 213.6,108.8 216.8,89.6 220.0,71.4 223.2,55.7 226.4,43.7 229.6,35.4 232.8,29.9 236.0,26.6 239.2,24.8 242.8,24.0 246.0,23.5 249.2,23.4 252.4,23.2 255.6,23.2 258.8,23.2 262.0,23.2 265.2,23.2 268.4,23.2 272.0,23.2 275.2,23.2 278.4,23.2 281.6,23.2 284.8,23.2 288.0,23.2 291.2,23.2 294.4,23.2 297.6,23.2 301.2,23.2 304.4,23.2 307.6,23.2 310.8,23.2 314.0,23.2" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><polyline points="144.6,164.0 144.6,4.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="33.68" y="132">0: blocked</text><text x="220.56" y="132">1: passes</text><text x="147.56" y="159.2">laser</text><text x="314" y="181" text-anchor="end" class="q">Colour of the light →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Light that passes →</text></g></svg><figcaption>The ring removes one colour of light. A small voltage moves the dip, so light at the laser colour is blocked or passes.</figcaption></figure>

**Step by step**

1. Light runs past a tiny ring.
2. One colour fits the ring and is caught in it.
3. A voltage changes which colour fits.
4. So the light is blocked or passes: 0 or 1.

**Example in the lab *(made up for teaching)***

With the ring on the laser's colour the detector sees 5 µW, and beside it 50. That is a clear 0 and 1.

</details>

#### Why is temperature such a problem for microrings?

**Answer.** Silicon's refractive index rises with temperature, so the resonance drifts to longer wavelengths. A change of more than about 1 K can make a ring unusable without compensation ([review in Nanophotonics](https://www.degruyterbrill.com/document/doi/10.1515/nanoph-2013-0013/html?lang=de)). A heater and a feedback loop hold it in place.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Refractive index says how much a material slows light. When it changes, the ring's fitting wavelength changes too. A chip's temperature moves by tens of degrees, far more than the ring can accept.

Chips get hot, and rings hate it. That is the central problem of this technology.

**Step by step**

1. Heat changes the silicon.
2. The ring now fits another colour.
3. The laser's colour hasn't moved.
4. So the ring must be corrected all the time.

**Example in the lab *(made up for teaching)***

When the chip next door starts work, it is 8 °C warmer. Without correction the link is lost within a second.

</details>

#### What is WDM, and what does it add to the test plan?

**Answer.** Wavelength-division multiplexing sends many colours down one fibre, each with its own data. It adds crosstalk between neighbouring channels. So measure each wavelength alone, then with all neighbours on. The difference is the crosstalk penalty.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each colour of light is a separate channel, like radio stations on one antenna. Filters separate them at the far end. No filter is perfect, so a little of the neighbour leaks through as crosstalk.

It multiplies the data on one fibre, and it adds a new kind of disturbance.

**Step by step**

1. Each colour is its own channel.
2. All share one fibre.
3. Neighbours leak into each other a little.
4. Test alone, then together.

**Example in the lab *(made up for teaching)***

Alone, colour 4 needs −12 dBm. With 3 and 5 on, it needs −11. So the neighbours cost 1 dB.

</details>

#### Define extinction ratio, insertion loss and receiver sensitivity.

**Answer.** Extinction ratio is the light level of a one over that of a zero, in dB. Insertion loss is the power lost through the path. Sensitivity is the lowest optical power at which the receiver still meets its BER target.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Decibels turn ratios into numbers you can add: 3 dB is about a factor of two, and 10 dB is ten. A bigger extinction ratio makes a one easier to tell from a zero.

These three words are in every optical data sheet.

**Step by step**

1. Extinction ratio: how different are bright and dark?
2. Insertion loss: how much light is lost on the way?
3. Sensitivity: how little light is enough?

**Example in the lab *(made up for teaching)***

Bright is 100 µW and dark is 20. That is 5 to 1, or about 7 dB.

</details>

#### What is an optical link budget?

**Answer.** Laser power, minus every loss (couplers, modulator, fibre, connectors, demultiplexer), must stay above receiver sensitivity, with margin for ageing and temperature. Work in dBm and dB, so it is simple addition. Example: 5 dBm in, 12 dB of losses and a sensitivity of -10 dBm leaves 3 dB of margin.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

dBm is power compared with one milliwatt: 0 dBm is 1 mW. Losses in dB subtract. In the example, 5 − 12 = −7 dBm arrives, which is 3 dB above −10 dBm.

In decibels it is only adding and taking away.

<figure class="svp-fig"><div class="br"><span>Available</span><i class="" style="width:100%"></i><span>15 dB</span><span>Lost on the way</span><i class="" style="width:80%"></i><span>12 dB</span><span>Left over</span><i class="h" style="width:20%"></i><span>3 dB</span></div><figcaption>A link budget in dB (made-up numbers). What is left over is the safety.</figcaption></figure>

**Step by step**

1. Start with the laser.
2. Take away each loss.
3. Compare with what the receiver needs.
4. The rest is your safety.

**Example in the lab *(made up for teaching)***

5 − 12 = −7 dBm arrives. The receiver needs −10, so 3 dB are left.

</details>

#### How is a UCIe link different from a PCIe link?

**Answer.** UCIe joins dies millimetres apart: up to 25 mm on a standard package and 2 mm on an advanced one. It is wide and simple per wire, sends a clock beside the data, and trains over a separate low-speed sideband ([UCIe slides, SNIA](https://www.snia.org/sites/default/files/2025-05/SNIA-SDC22-Sharma-Universal-Chiplet-Interconnect-Express.pdf)). It can't be probed, so loopback and on-die eye tests matter.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

PCIe sends no separate clock and must cover boards and connectors, so it needs heavy equalization. UCIe is so short that simple signals work. A sideband is a slow extra link used for setup.

Their chiplet talks to other chips through UCIe.

<figure class="svp-fig"><div class="bx st">Protocol layer<span>PCIe, CXL or a plain stream</span></div><div class="bx st">Die-to-die adapter<span>checks and sends again</span></div><div class="bx st">Physical layer<span>many short wires and a clock</span></div><div class="bx st">Sideband<span>slow extra channel for setup</span></div><figcaption>The layers of UCIe.</figcaption></figure>

**Step by step**

1. PCIe: long way, few wires, each very fast.
2. UCIe: a few millimetres, many simple wires.
3. A clock runs beside the data.
4. A slow extra channel does the setup.

**Example in the lab *(made up for teaching)***

A PCIe lane needs strong correction for 30 cm. A UCIe wire of 2 mm needs almost none and uses far less energy.

</details>

#### What is a DCA, and how does it differ from a real-time scope?

**Answer.** A DCA is a sampling scope. It builds an eye from many repeats of a signal, using a trigger or recovered clock, with very low noise and high bandwidth. It can't catch a one-off event. A real-time scope can, with more noise.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DCA stands for digital communication analyzer. Sampling means taking one point per repeat, so the picture needs a repeating signal. Averaging many repeats lowers the noise.

It is the main instrument for looking at optical signals.

**Step by step**

1. It takes one point in each repeat.
2. After many repeats it draws a very clean picture.
3. It misses what happens only once.

**Example in the lab *(made up for teaching)***

The DCA shows a clean eye. An error twice an hour never appears there, and an error counter finds it.

</details>

#### First chiplet, first day. What order do you bring it up in?

**Answer.** Electrical before optical. Rails, idle current, clocks, reset and register access. Then electrical loopback on the SerDes. Then the laser at low power, and find each ring's resonance by sweeping its heater. Lock one wavelength, check its BER, then add the others. Follow laser safety rules throughout, since the light is invisible.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bring-up goes from what depends on nothing to what depends on everything. The optical part needs working electronics to control it. Infrared laser light can hurt eyes without being seen.

It shows that you build on what is already proved.

**Step by step**

1. Electrical part first.
2. Then a little light.
3. Find each ring's colour.
4. Lock one.
5. Then the next.

**Example in the lab *(made up for teaching)***

With the laser at low power, 7 of 8 rings are found. Ring 6 is outside the heater's range, and it is known on day one.

</details>

#### Two test stations disagree by 1 dB on the same part.

**Answer.** Measure one reference part on both, several times, reconnecting the fibre each time. That separates repeatability from station offset. Clean and inspect connectors first, because they are the usual cause. Then check calibration and path loss correction. No limits should be set until the stations agree.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Repeatability is the spread when you repeat the same measurement. Offset is a fixed difference between stations. A speck of dust on a fibre end can easily cost a decibel.

Without a trusted measurement you can't judge any part.

**Step by step**

1. One part on both stations.
2. Connect it again several times.
3. How much does each station vary?
4. Clean the plugs first.

**Example in the lab *(made up for teaching)***

Station A varies by 0.1 dB and station B by 0.8. There is dust on B's fibre end.

</details>

#### You need to characterize 50 chiplets, 16 wavelengths, three temperatures and three voltages. How?

**Answer.** That is 7,200 combinations. At one minute each it is 5 days of non-stop running, so change temperature least often, because it is slowest. Measure wavelengths in parallel where possible, and run full detail on a few parts and a short set on the rest. Save raw data so it never needs repeating.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

50 × 16 × 3 × 3 = 7,200 minutes, or 5 days. A chamber needs many minutes per temperature change, so that loop goes outside. Sampling gives the spread without measuring everything everywhere.

It is a planning sum that decides whether a test takes days or weeks.

**Step by step**

1. 50 × 16 × 3 × 3 = 7,200.
2. × 1 minute = 5 days.
3. Change heat rarely, because it is slow.
4. Do several colours at once.

**Example in the lab *(made up for teaching)***

Measuring 4 colours at once brings 5 days down to 1¼.

</details>

#### BER climbs as the chiplet warms up. Where do you look?

**Answer.** Track wavelength and optical power against temperature. If the wavelength drifts, suspect the tuning loop. If power falls, suspect the laser or coupling. If neither changes, look at the electrical side.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

BER is the share of wrong bits. Optical parts change with temperature, and a control loop corrects for it. Plotting each quantity against temperature shows which one follows the errors.

It is their main problem in one sentence.

**Step by step**

1. Watch colour, light and errors while it warms.
2. Colour moves: the correction.
3. Light falls: the laser or the plug.
4. Neither: the electrical side.

**Example in the lab *(made up for teaching)***

The colour stays, and the light falls by 2 dB at 60 °C. The laser gets weaker when it is hot.

</details>

#### One lane out of eight has a poor eye. Is it optical or electrical?

**Answer.** Use loopbacks to split the path, then swap fibres and see whether the fault follows the fibre or stays with the lane.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A loopback sends the signal back early, so only part of the path is tested. A swap shows whether the fault moves with the item. An eye is the picture of all bits laid over each other.

It is the first split in any optical debug.

**Step by step**

1. Send the signal back inside the chip. Good?
2. Then the electrical part is fine.
3. Swap the fibre.
4. Does the fault move?

**Example in the lab *(made up for teaching)***

The inside loop is clean, and the fault moves with fibre 5. It is bent too sharply.

</details>

### Advanced

#### How does a wavelength-locking loop work, and how would you test one?

**Answer.** A photodiode watches the ring's optical power, and a controller adjusts a heater to hold the operating point. Test the time to lock from cold, the range before the heater runs out, the response to a fast temperature step, and whether it can lock to the *wrong* wavelength.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is a feedback loop like a thermostat: measure, compare, adjust. A photodiode turns light into current. A heater can only add heat, so the loop needs room in both directions.

It joins electronics, optics and control, which suits a physicist.

**Step by step**

1. Measure the light in the ring.
2. Too far off? Heat a little more or less.
3. Do that all the time.
4. Test it with fast changes and at the end of its range.

**Example in the lab *(made up for teaching)***

The heater can move by 40 °C. A test at 70 °C shows that only 3 are left, so there is no room on a hot day.

</details>

#### BER is good for each wavelength alone, and poor with all of them on.

**Answer.** Suspect crosstalk, heat or power supply. Turn neighbours on one at a time. If only adjacent channels matter, it is optical crosstalk or a ring off its centre. If any channels matter equally, suspect total heat or supply noise. Re-lock with all channels on and see whether it recovers.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Alone good and together bad means that something is shared or leaking. Neighbour-only effects point to filtering between colours. An effect from any channel points to heat or supply, which they all share.

"Alone good, together bad" means that something is shared.

**Step by step**

1. Turn neighbours on one by one.
2. Only the closest matter? Colours leak.
3. Any of them matters? Heat or supply.
4. Lock again with all on.

**Example in the lab *(made up for teaching)***

Any four extra channels make it worse, near or far. The supply drops by 15 mV, and fixing that fixes the link.

</details>

#### A link loses lock once every few hours.

**Answer.** Log heater setting, photodiode current, temperature and BER on one timeline. A heater drifting to its limit before each event means the tuning range ran out. A sudden step without drift suggests a mode hop in the laser, a connector or a supply event. Then recreate it with a controlled temperature ramp.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One shared timeline shows what moved first. A slow drift and a sudden jump have different causes. A mode hop is a laser jumping suddenly to a slightly different colour.

Rare events need a record that is already running when they come.

**Step by step**

1. Record heater, light, heat and errors together.
2. Slow drift before the event? The range ran out.
3. A sudden jump? The laser or a plug.

**Example in the lab *(made up for teaching)***

The heater climbs to 100% over three hours, and then the lock is lost. The room gets warmer each afternoon.

</details>

#### Live coding (Python): how many bits must run, with E errors seen, to claim a BER at 95% confidence?

**Answer.** With zero errors it is about 3 divided by the BER. With errors, find the expected count at which seeing E or fewer has only a 5% chance.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Rare random errors follow the Poisson distribution, which depends only on the expected count. With zero errors the answer is −ln(0.05) = 3.0. Each error seen means you need more bits for the same claim.

It connects statistics and code, and a physicist should enjoy it.

**Step by step**

1. No errors: 3 ÷ BER.
2. One error: about 4.7 ÷ BER.
3. More errors allowed means more bits needed.

**Example in the lab *(made up for teaching)***

For 1E-12 with no errors, 3E12 bits. With one error, 4.7E12.

**Show the code**

```python
from math import exp

def bits_needed(ber, errors=0, confidence=0.95):
    def chance(mean):                       # chance of seeing `errors` or fewer
        term = total = exp(-mean)
        for k in range(1, errors + 1):
            term *= mean / k
            total += term
        return total

    low, high = 0.0, 10.0 * (errors + 3)
    for _ in range(100):
        mid = (low + high) / 2
        low, high = (mid, high) if chance(mid) > 1 - confidence else (low, mid)
    return high / ber

assert round(bits_needed(1e-12) / 1e12, 2) == 3.00
assert round(bits_needed(1e-12, errors=1) / 1e12, 2) == 4.74
```

</details>

## Behavioral questions

The ones Ayar Labs is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

### Tell me about a bring-up you owned.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Bring-up means the first days with new silicon. They want to hear the order you worked in, and which part was yours.

**How to build your answer**

1. Say what the product was and how long you had.
2. List your first steps in order.
3. Name one thing that went wrong.
4. Say what was yours and what was the team's.
5. Give the result.

**Example *(a made-up person, so don't use it as your own)***

"I brought up a new network card. On day one I checked power, clock and the ID, in that order. The ID was missing, and I found a reset pin that was wired the wrong way. I asked the board team for a wire fix, and we had a link by day three. Two colleagues did the driver."

</details>

### Tell me about a slow manual job that you automated.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Compare before and after with a real time. Say how you knew that the tool's answers were right.

**How to build your answer**

1. Say what the job was and how long it took.
2. Say how often it was done.
3. Say what you automated.
4. Say how you checked the results.
5. Give the time after.

**Example *(a made-up person, so don't use it as your own)***

"Each week I copied 60 readings into a table by hand, about three hours. I wrote a script that reads the meter directly. For two weeks I did both and compared them. It found one typing mistake of mine. Now it takes five minutes."

**How each company may ask it**

- **Ayar Labs:** Automating a slow job
- **NXP:** Automating a manual job
- **Infineon:** Starting automation from scripts

</details>

### Tell me how you decided that a part was good enough.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

A pass limit needs a reason and a confidence level. For a BER claim, about 3 divided by the BER in bits, with zero errors, gives 95%.

**How to build your answer**

1. Say what "good" had to mean.
2. Say where the limit came from.
3. Say how many you tested.
4. Say what you decided and how sure you were.

**Example *(a made-up person, so don't use it as your own)***

"We needed to know if a glue was strong enough. The product pulls with 20 N at most, so we set the limit at 40. All 30 samples held, and the weakest broke at 52. I said that it's fine at room temperature, and that we hadn't tested heat."

</details>

### Tell me about learning something new quickly.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want your method and not only the result. Name the people you asked, what you read, and the first real thing you did with it.

**How to build your answer**

1. Say what you had to learn and why.
2. Say how you began.
3. Say whom you asked.
4. Say what you did with it first.
5. Say how long it took.

**Example *(a made-up person, so don't use it as your own)***

"I had two weeks to learn a new scope language. On day one I ran the examples. On day two I asked a colleague what beginners get wrong. By day five I had a small script that measured one real board. By the end it did the whole test."

**How each company may ask it**

- **Astera Labs:** Learning something fast
- **Ayar Labs:** Learning a new field
- **Etched:** Learning a skill the job needed
- **NXP:** Learning a new area
- **Qualcomm:** Learning something deep, quickly

</details>

### Tell me about a very careful measurement.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Good experimenters check the instrument first. Explain how you separated a real effect from an error.

**How to build your answer**

1. Say what you measured and why it was hard.
2. Say what could go wrong.
3. Say how you checked the instrument.
4. Say how sure you were.

**Example *(a made-up person, so don't use it as your own)***

"I had to measure a 0.1 °C difference. First I measured the same cup of water with both sensors, and they differed by 0.3. So I swapped them after each reading and took the average. The real difference was 0.12, plus or minus 0.03."

**How each company may ask it**

- **Ayar Labs:** A careful measurement
- **Infineon:** A careful measurement

</details>

### Tell me about working with little structure.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Say what you set up first, and why that and not something else.

**How to build your answer**

1. Say what was missing.
2. Say what you set up first.
3. Say why that.
4. Say what came next.

**Example *(a made-up person, so don't use it as your own)***

"In my new job there was no list of open bugs. I began with that, because we couldn't rank what we couldn't see. A simple table was enough. After two weeks we knew what to fix first, and only then did we talk about tools."

</details>

## Questions to ask them

- How much of a chiplet can you test before it is attached to fibre, and what has to wait?
- Which limits yield or test time more today: the electrical side, the rings or the coupling?
- How does the control firmware get validated: with the silicon, or separately?
- As you scale to volume, which lab measurements must become production tests?
- When a customer sees a failing link, how do you split their chip from your chiplet?
