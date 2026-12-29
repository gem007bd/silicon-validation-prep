---
title: "Astera Labs"
description: "At 100 or 200 Gb/s per lane, a signal can't travel far through copper before it is unreadable."
sidebar:
  label: "Astera Labs"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

At 100 or 200 Gb/s per lane, a signal can't travel far through copper before it is unreadable. These chips sit in the path, recover the signal and send it on clean. The team proves that this works with every switch, network card and cable that customers use.

## The jobs

| No. | Job | Location |
|---|---|---|
| #15 | [Senior System Validation Engineer](https://www.linkedin.com/jobs/view/4492509990/) | San Jose, CA |

:::note[Status when checked]
Open when checked.
:::

## Topics to review

The study guides that matter most for Astera Labs, in order:

- [T10 — SerDes & signal integrity](../../topics/t10-serdes-signal-integrity/) · [questions](../../questions/t10-serdes-signal-integrity/)
- [T09 — High-speed interfaces](../../topics/t09-high-speed-interfaces/) · [questions](../../questions/t09-high-speed-interfaces/)
- [T12 — Lab equipment](../../topics/t12-lab-equipment/) · [questions](../../questions/t12-lab-equipment/)
- [T18 — Boards, schematics & bench measurement](../../topics/t18-boards-and-bench-measurement/) · [questions](../../questions/t18-boards-and-bench-measurement/)
- [T05 — Python for lab automation](../../topics/t05-python-lab-automation/) · [questions](../../questions/t05-python-lab-automation/)

## Technical questions

19 questions, from the basics up.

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
| High-speed link work: training and BER | It is the closest match to retimer work |
| Python tools | The team sits in Software Engineering |
| First-silicon bring-up | It is named in the posting |

**Be honest about:** PAM4 and Ethernet. PCIe Gen5 is NRZ, so PCIe Gen5 work alone is not PAM4 experience.

</details>

### Basic

#### What does Astera Labs make?

**Answer.** Chips and cables that keep data links working inside AI servers and between them. Their best-known product is the retimer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AI servers join many processors with very fast links, and fast signals become weak after a short distance. Astera's parts make those links longer and more reliable.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Along a long path the signal shrinks. A redriver makes it larger, noise included. A retimer reads the bits and sends a new, clean signal."><rect x="22" y="138.4" width="292" height="25.599999999999994" fill="var(--mark)"/><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,16.8 168.0,109.6 168.0,71.2 314.0,141.6" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><polyline points="22.0,16.8 168.0,109.6 168.0,16.8 314.0,109.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="173.84" y="10.400000000000006">retimer</text><text x="173.84" y="63.2">redriver</text><text x="30.759999999999998" y="132">too weak below</text><text x="314" y="181" text-anchor="end" class="q">Distance →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Signal quality →</text></g></svg><figcaption>Along a long path the signal shrinks. A redriver makes it larger, noise included. A retimer reads the bits and sends a new, clean signal.</figcaption></figure>

**Step by step**

1. A processor sends data over a board or cable.
2. The signal gets weaker and less clear on the way.
3. A retimer in the middle reads it and sends a fresh copy.
4. The other end gets a clean signal.

**Example in the lab *(made up for teaching)***

A server works with short cables and fails with 2 m ones. With a cable that has a retimer in its plug, the long one works too.

</details>

#### What is an active cable?

**Answer.** A copper cable with a chip in its plug that cleans up the signal. A plain copper cable has no chip.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Plain cables are cheap and stop working after 1 to 3 m at high speed. Active ones reach further and are thinner, which helps in a full rack.

**Step by step**

1. The signal enters the plug.
2. The chip corrects it and sends it into the cable.
3. At the other end, a second chip does the same again.

**Example in the lab *(made up for teaching)***

A 5 m plain cable shows errors all the time. The 5 m active cable shows none, and its chip can report its own temperature.

</details>

#### What is a network switch?

**Answer.** A box that receives data on one port and sends it out on the right other port.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each server connects to a switch, so thousands of machines can talk to each other. Astera's parts must work with switches from many makers.

**Step by step**

1. A packet comes in with an address on it.
2. The switch looks up which port leads there.
3. It sends the packet out on that port.

**Example in the lab *(made up for teaching)***

A link works with one maker's switch and not with another's. Testing with many switches finds this before a customer does.

</details>

#### What does PCIe experience carry over to Ethernet?

**Answer.** Equalization, margining, BER statistics and training debug carry over. Differences to know: PCIe retries lost data and Ethernet relies on FEC then drops, and training uses other state machines. If PAM4 Ethernet is new to you, say so, and say what you've studied.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Both use SerDes, circuits that send parallel data as a fast serial stream. PCIe sends damaged packets again. Ethernet repairs what it can with FEC, and higher software layers resend the rest.

Many candidates come from PCIe, so prepare this bridge well.

**Step by step**

1. Say what is the same.
2. Say what is different.
3. Say what you have already read.

**Example in the lab *(made up for teaching)***

"On PCIe, a bad packet is sent again. On Ethernet it is repaired or lost. So I'd watch the repair counter as closely as I watched retries."

</details>

### Medium

#### What does a retimer do that a redriver can't?

**Answer.** It recovers the bits with its own clock and sends a fresh signal, so jitter and noise don't add up along the path. It also takes part in training. A redriver only amplifies and equalizes, with less power and delay. [Astera's own comparison](https://www.asteralabs.com/insights/pci-express-retimers-vs-redrivers-an-eye-popping-difference/) is worth reading before the call.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Loss and noise add up along a cable. An amplifier makes both the signal and the noise bigger. Reading the bits and sending new ones starts again from clean. CDR is the circuit that recovers the clock.

Retimers are Astera's best-known product, so expect this in the first ten minutes.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Along a long path the signal shrinks. A redriver makes it larger, noise included. A retimer reads the bits and sends a new, clean signal."><rect x="22" y="138.4" width="292" height="25.599999999999994" fill="var(--mark)"/><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,16.8 168.0,109.6 168.0,71.2 314.0,141.6" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><polyline points="22.0,16.8 168.0,109.6 168.0,16.8 314.0,109.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="173.84" y="10.400000000000006">retimer</text><text x="173.84" y="63.2">redriver</text><text x="30.759999999999998" y="132">too weak below</text><text x="314" y="181" text-anchor="end" class="q">Distance →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Signal quality →</text></g></svg><figcaption>Along a long path the signal shrinks. A redriver makes it larger, noise included. A retimer reads the bits and sends a new, clean signal.</figcaption></figure>

**Step by step**

1. A redriver makes the signal louder, noise included.
2. A retimer reads the bits.
3. It then sends them again, clean and with its own clock.
4. So the second half of the path starts fresh.

**Example in the lab *(made up for teaching)***

A server path loses 48 dB and the link allows 36. With a retimer in the middle, each half loses 24, and both work.

</details>

#### Why use PAM4, and what does it cost?

**Answer.** It doubles the bits at the same symbol rate, so the channel loss at that rate stays the same. Each eye is a third of the height, which costs about 9.5 dB of signal-to-noise. That is why FEC is needed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

NRZ has two levels, and PAM4 has four levels carrying two bits. The levels are closer, so noise causes more mistakes. FEC sends extra bits so that the receiver can repair them.

Every fast product here uses it, so you need both the gain and the price.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Left: NRZ, two levels, one large eye. Right: PAM4, four levels, three small eyes, twice the bits."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,99.5 26.7,123.2 31.6,137.8 36.3,145.1 41.3,148.3 45.9,149.6 50.9,150.1 55.6,150.1 60.3,149.6 65.2,148.3 69.9,145.3 74.9,138.1 79.5,123.8 84.5,100.5 89.2,72.6 93.8,49.8 98.8,35.8 103.5,29.1 108.4,26.1 113.1,24.8 118.1,24.3 122.7,24.3 127.4,24.6 132.4,25.6 137.0,28.0 142.0,33.6 146.7,45.1 151.6,65.8 156.3,93.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,96.6 26.7,68.0 31.6,44.8 36.3,31.0 41.3,24.3 45.9,21.3 50.9,20.2 55.6,19.7 60.3,19.7 65.2,20.3 69.9,21.9 74.9,25.8 79.5,34.2 84.5,50.6 89.2,75.7 93.8,103.2 98.8,124.2 103.5,136.2 108.4,141.8 113.1,144.3 118.1,145.3 122.7,145.6 127.4,145.4 132.4,144.6 137.0,142.7 142.0,138.2 146.7,128.5 151.6,110.1 156.3,83.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,147.4 26.7,147.7 31.6,147.8 36.3,147.8 41.3,148.0 45.9,148.0 50.9,148.0 55.6,148.0 60.3,148.0 65.2,148.0 69.9,148.0 74.9,148.2 79.5,148.5 84.5,148.8 89.2,149.3 93.8,149.8 98.8,150.1 103.5,150.2 108.4,150.2 113.1,150.2 118.1,150.2 122.7,150.1 127.4,149.9 132.4,149.3 137.0,147.8 142.0,144.5 146.7,136.8 151.6,121.8 156.3,97.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,18.2 26.7,17.6 31.6,17.4 36.3,17.3 41.3,17.1 45.9,17.1 50.9,17.1 55.6,17.1 60.3,17.1 65.2,17.1 69.9,17.3 74.9,17.3 79.5,17.6 84.5,18.4 89.2,19.4 93.8,20.6 98.8,21.6 103.5,22.1 108.4,22.4 113.1,22.6 118.1,22.7 122.7,23.0 127.4,23.5 132.4,25.0 137.0,28.2 142.0,35.2 146.7,49.4 151.6,72.8 156.3,100.5" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,148.6 26.7,147.2 31.6,146.2 36.3,145.8 41.3,145.4 45.9,145.3 50.9,145.3 55.6,145.3 60.3,145.3 65.2,145.3 69.9,145.4 74.9,145.6 79.5,146.1 84.5,147.0 89.2,148.0 93.8,149.0 98.8,149.6 103.5,149.9 108.4,150.1 113.1,150.1 118.1,150.1 122.7,150.1 127.4,150.1 132.4,150.1 137.0,150.1 142.0,150.1 146.7,149.9 151.6,149.8 156.3,149.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,78.7 26.7,105.4 31.6,125.1 36.3,136.2 41.3,141.4 45.9,143.7 50.9,144.6 55.6,145.1 60.3,145.3 65.2,145.3 69.9,145.4 74.9,145.6 79.5,145.9 84.5,146.6 89.2,147.7 93.8,149.0 98.8,149.9 103.5,150.6 108.4,150.9 113.1,151.0 118.1,151.0 122.7,150.9 127.4,150.6 132.4,149.8 137.0,148.0 142.0,143.5 146.7,134.1 151.6,116.2 156.3,89.6" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,147.8 26.7,148.8 31.6,149.4 36.3,149.8 41.3,149.8 45.9,149.9 50.9,149.9 55.6,149.8 60.3,149.4 65.2,148.8 69.9,147.4 74.9,143.7 79.5,135.8 84.5,120.0 89.2,94.7 93.8,65.8 98.8,42.9 103.5,29.3 108.4,22.7 113.1,19.8 118.1,18.6 122.7,18.1 127.4,17.9 132.4,17.8 137.0,17.8 142.0,17.8 146.7,17.9 151.6,18.1 156.3,18.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,92.5 26.7,117.4 31.6,133.1 36.3,141.0 41.3,144.5 45.9,146.1 50.9,146.6 55.6,146.6 60.3,146.1 65.2,144.8 69.9,141.6 74.9,134.4 79.5,119.7 84.5,95.7 89.2,66.9 93.8,43.0 98.8,28.6 103.5,21.6 108.4,18.4 113.1,17.1 118.1,16.5 122.7,16.3 127.4,16.2 132.4,16.2 137.0,16.2 142.0,16.2 146.7,16.2 151.6,16.2 156.3,16.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,150.7 26.7,150.2 31.6,149.8 36.3,149.6 41.3,149.4 45.9,149.3 50.9,149.3 55.6,149.3 60.3,149.3 65.2,149.3 69.9,149.3 74.9,149.1 79.5,149.0 84.5,148.6 89.2,148.2 93.8,147.5 98.8,147.0 103.5,146.7 108.4,146.6 113.1,146.4 118.1,146.4 122.7,146.4 127.4,146.4 132.4,146.4 137.0,146.4 142.0,146.6 146.7,146.6 151.6,146.7 156.3,147.0" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,88.3 26.7,61.1 31.6,40.5 36.3,28.8 41.3,23.2 45.9,20.8 50.9,19.8 55.6,19.7 60.3,20.0 65.2,21.0 69.9,23.5 74.9,29.6 79.5,42.1 84.5,63.5 89.2,90.9 93.8,115.4 98.8,130.9 103.5,138.7 108.4,142.2 113.1,143.8 118.1,144.5 122.7,144.6 127.4,144.8 132.4,145.0 137.0,145.1 142.0,145.4 146.7,146.1 151.6,147.4 156.3,148.8" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,17.3 26.7,17.3 31.6,17.1 36.3,17.1 41.3,17.1 45.9,17.1 50.9,17.1 55.6,17.1 60.3,17.1 65.2,17.3 69.9,17.3 74.9,17.6 79.5,18.1 84.5,19.0 89.2,20.5 93.8,21.8 98.8,22.7 103.5,23.4 108.4,23.5 113.1,23.7 118.1,23.7 122.7,23.7 127.4,23.7 132.4,23.7 137.0,23.7 142.0,23.5 146.7,23.2 151.6,22.7 156.3,21.9" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,19.8 26.7,20.5 31.6,21.0 36.3,21.3 41.3,21.3 45.9,21.4 50.9,21.4 55.6,21.6 60.3,21.9 65.2,22.6 69.9,24.2 74.9,28.0 79.5,36.5 84.5,52.8 89.2,78.4 93.8,106.7 98.8,128.6 103.5,141.3 108.4,147.2 113.1,149.9 118.1,150.9 122.7,151.2 127.4,151.0 132.4,150.1 137.0,147.8 142.0,142.4 146.7,130.9 151.6,109.9 156.3,81.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,80.0 26.7,107.8 31.6,128.5 36.3,140.2 41.3,145.8 45.9,148.2 50.9,149.3 55.6,149.6 60.3,149.8 65.2,149.9 69.9,149.9 74.9,150.1 79.5,150.2 84.5,150.4 89.2,150.7 93.8,151.2 98.8,151.5 103.5,151.7 108.4,151.7 113.1,151.7 118.1,151.7 122.7,151.5 127.4,151.2 132.4,150.4 137.0,148.5 142.0,144.2 146.7,134.6 151.6,116.2 156.3,89.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,73.3 26.7,100.3 31.6,122.4 36.3,135.7 41.3,142.1 45.9,145.0 50.9,146.2 55.6,146.7 60.3,146.9 65.2,146.9 69.9,146.9 74.9,146.9 79.5,146.7 84.5,146.2 89.2,145.8 93.8,145.3 98.8,145.0 103.5,144.6 108.4,144.6 113.1,144.5 118.1,144.3 122.7,144.2 127.4,143.7 132.4,142.4 137.0,139.5 142.0,133.0 146.7,119.7 151.6,97.3 156.3,69.6" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,82.6 184.4,91.5 189.3,99.2 194.0,103.8 199.0,106.2 203.6,107.2 208.6,107.7 213.3,107.8 217.9,107.8 222.9,107.8 227.6,107.8 232.5,107.7 237.2,107.5 242.2,107.0 246.8,106.4 251.5,105.8 256.5,105.4 261.1,105.3 266.1,105.1 270.8,105.1 275.7,105.1 280.4,105.3 285.1,105.3 290.1,105.6 294.7,106.2 299.7,107.8 304.4,111.4 309.3,117.9 314.0,127.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,121.0 184.4,130.7 189.3,138.4 194.0,142.9 199.0,145.1 203.6,146.1 208.6,146.4 213.3,146.6 217.9,146.6 222.9,146.2 227.6,145.6 232.5,144.3 237.2,141.3 242.2,135.4 246.8,126.4 251.5,116.8 256.5,109.6 261.1,105.4 266.1,103.5 270.8,102.7 275.7,102.4 280.4,102.2 285.1,102.4 290.1,102.7 294.7,103.7 299.7,105.6 304.4,109.8 309.3,117.1 314.0,126.6" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,60.0 184.4,59.4 189.3,59.0 194.0,58.9 199.0,58.9 203.6,58.9 208.6,58.9 213.3,59.0 217.9,59.2 222.9,59.7 227.6,60.6 232.5,63.2 237.2,68.2 242.2,76.8 246.8,87.5 251.5,96.8 256.5,102.7 261.1,105.6 266.1,106.9 270.8,107.5 275.7,107.7 280.4,107.8 285.1,107.8 290.1,107.8 294.7,107.8 299.7,108.0 304.4,108.0 309.3,108.2 314.0,108.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,101.6 184.4,84.0 189.3,72.3 194.0,66.1 199.0,63.2 203.6,61.9 208.6,61.4 213.3,61.1 217.9,61.0 222.9,60.6 227.6,60.2 232.5,58.9 237.2,56.2 242.2,50.9 246.8,43.0 251.5,35.0 256.5,29.1 261.1,25.9 266.1,24.3 270.8,23.7 275.7,23.4 280.4,23.4 285.1,23.5 290.1,24.2 294.7,25.4 299.7,28.3 304.4,34.7 309.3,46.4 314.0,63.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,37.6 184.4,28.5 189.3,22.6 194.0,19.7 199.0,18.2 203.6,17.8 208.6,17.6 213.3,17.6 217.9,17.9 222.9,18.7 227.6,20.6 232.5,25.3 237.2,35.2 242.2,54.1 246.8,81.4 251.5,109.8 256.5,130.2 261.1,141.4 266.1,146.6 270.8,149.0 275.7,149.8 280.4,150.1 285.1,149.9 290.1,149.1 294.7,147.4 299.7,143.2 304.4,134.7 309.3,120.0 314.0,101.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,109.8 184.4,125.4 189.3,135.4 194.0,140.5 199.0,142.7 203.6,143.7 208.6,144.2 213.3,144.2 217.9,144.0 222.9,143.7 227.6,142.6 232.5,140.2 237.2,135.4 242.2,127.4 246.8,117.9 251.5,110.1 256.5,105.4 261.1,103.0 266.1,102.1 270.8,101.6 275.7,101.4 280.4,101.4 285.1,101.3 290.1,101.3 294.7,101.3 299.7,101.3 304.4,101.3 309.3,101.3 314.0,101.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,43.0 184.4,33.6 189.3,25.8 194.0,20.8 199.0,18.4 203.6,17.3 208.6,16.8 213.3,16.6 217.9,16.6 222.9,17.0 227.6,17.6 232.5,19.0 237.2,22.2 242.2,28.2 246.8,37.1 251.5,46.6 256.5,53.4 261.1,57.1 266.1,59.0 270.8,59.7 275.7,60.0 280.4,60.2 285.1,60.0 290.1,59.8 294.7,59.2 299.7,57.6 304.4,54.2 309.3,48.2 314.0,40.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,127.7 184.4,118.6 189.3,112.2 194.0,108.6 199.0,106.9 203.6,106.2 208.6,105.9 213.3,105.6 217.9,105.4 222.9,105.1 227.6,104.2 232.5,102.1 237.2,97.3 242.2,87.7 246.8,72.2 251.5,53.8 256.5,38.9 261.1,30.1 266.1,25.6 270.8,23.7 275.7,22.9 280.4,22.6 285.1,22.6 290.1,22.9 294.7,23.5 299.7,25.1 304.4,28.5 309.3,34.7 314.0,43.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,124.5 184.4,115.5 189.3,109.8 194.0,106.7 199.0,105.4 203.6,105.0 208.6,104.6 213.3,104.6 217.9,104.6 222.9,105.0 227.6,105.6 232.5,106.9 237.2,110.1 242.2,115.8 246.8,124.5 251.5,133.3 256.5,139.8 261.1,143.4 266.1,145.0 270.8,145.8 275.7,145.9 280.4,146.1 285.1,146.2 290.1,146.2 294.7,146.2 299.7,146.4 304.4,146.6 309.3,146.9 314.0,147.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,84.6 184.4,76.0 189.3,70.2 194.0,67.2 199.0,65.9 203.6,65.3 208.6,65.0 213.3,65.0 217.9,64.8 222.9,64.8 227.6,64.8 232.5,64.6 237.2,64.5 242.2,64.2 246.8,63.7 251.5,63.2 256.5,62.9 261.1,62.6 266.1,62.4 270.8,62.4 275.7,62.4 280.4,62.4 285.1,62.4 290.1,62.4 294.7,62.4 299.7,62.6 304.4,62.9 309.3,63.2 314.0,63.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,62.4 184.4,61.1 189.3,60.2 194.0,59.5 199.0,59.2 203.6,59.0 208.6,59.0 213.3,59.2 217.9,59.4 222.9,60.0 227.6,61.4 232.5,64.8 237.2,71.8 242.2,84.8 246.8,103.5 251.5,121.9 256.5,135.0 261.1,141.9 266.1,145.3 270.8,146.6 275.7,147.2 280.4,147.4 285.1,147.4 290.1,146.9 294.7,145.9 299.7,143.7 304.4,138.4 309.3,128.2 314.0,111.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,118.4 184.4,110.4 189.3,105.6 194.0,103.2 199.0,102.1 203.6,101.8 208.6,101.4 213.3,101.4 217.9,101.4 222.9,101.4 227.6,101.4 232.5,101.6 237.2,101.8 242.2,102.2 246.8,102.9 251.5,103.7 256.5,104.2 261.1,104.6 266.1,104.8 270.8,104.8 275.7,104.8 280.4,104.8 285.1,104.8 290.1,104.8 294.7,104.8 299.7,104.8 304.4,104.8 309.3,104.8 314.0,104.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,145.9 184.4,145.9 189.3,145.8 194.0,145.8 199.0,145.8 203.6,145.8 208.6,145.8 213.3,145.6 217.9,145.6 222.9,145.4 227.6,145.0 232.5,143.8 237.2,141.6 242.2,136.8 246.8,129.1 251.5,120.2 256.5,113.0 261.1,108.6 266.1,106.6 270.8,105.6 275.7,105.1 280.4,105.0 285.1,104.8 290.1,104.3 294.7,103.5 299.7,101.6 304.4,97.4 309.3,90.4 314.0,81.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,80.5 184.4,107.2 189.3,126.2 194.0,136.5 199.0,141.3 203.6,143.4 208.6,144.2 213.3,144.5 217.9,144.5 222.9,144.2 227.6,143.2 232.5,141.0 237.2,135.8 242.2,125.8 246.8,109.6 251.5,90.9 256.5,75.8 261.1,67.0 266.1,62.7 270.8,60.8 275.7,60.0 280.4,59.7 285.1,59.8 290.1,60.2 294.7,61.1 299.7,63.7 304.4,69.3 309.3,80.2 314.0,97.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,147.7 184.4,146.7 189.3,146.1 194.0,145.8 199.0,145.8 203.6,145.6 208.6,145.6 213.3,145.6 217.9,145.6 222.9,145.6 227.6,145.6 232.5,145.8 237.2,146.1 242.2,146.4 246.8,147.2 251.5,148.2 256.5,149.0 261.1,149.3 266.1,149.6 270.8,149.6 275.7,149.6 280.4,149.6 285.1,149.6 290.1,149.4 294.7,149.0 299.7,147.7 304.4,145.1 309.3,139.8 314.0,131.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,148.3 184.4,146.7 189.3,145.6 194.0,145.0 199.0,144.6 203.6,144.5 208.6,144.3 213.3,144.2 217.9,143.8 222.9,143.0 227.6,141.1 232.5,136.6 237.2,127.2 242.2,109.4 246.8,84.2 251.5,58.9 256.5,41.0 261.1,31.4 266.1,26.9 270.8,25.0 275.7,24.2 280.4,23.8 285.1,23.7 290.1,24.0 294.7,24.5 299.7,25.8 304.4,28.6 309.3,34.1 314.0,41.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,89.4 184.4,60.3 189.3,38.6 194.0,26.4 199.0,20.6 203.6,18.1 208.6,17.1 213.3,17.0 217.9,17.3 222.9,18.4 227.6,21.3 232.5,27.8 237.2,41.3 242.2,63.8 246.8,91.8 251.5,116.0 256.5,130.9 261.1,138.4 266.1,141.8 270.8,143.2 275.7,143.8 280.4,144.0 285.1,143.8 290.1,143.4 294.7,142.2 299.7,139.4 304.4,133.4 309.3,121.9 314.0,105.1" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,149.0 184.4,149.6 189.3,150.2 194.0,150.6 199.0,150.6 203.6,150.7 208.6,150.7 213.3,150.6 217.9,150.4 222.9,150.1 227.6,149.3 232.5,147.0 237.2,142.2 242.2,132.6 246.8,116.6 251.5,97.3 256.5,81.0 261.1,71.0 266.1,66.1 270.8,64.0 275.7,63.0 280.4,62.6 285.1,62.2 290.1,61.8 294.7,60.6 299.7,58.4 304.4,53.8 309.3,46.1 314.0,36.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,81.1 184.4,89.4 189.3,95.4 194.0,98.7 199.0,100.2 203.6,100.8 208.6,101.1 213.3,101.1 217.9,100.8 222.9,100.0 227.6,97.9 232.5,93.6 237.2,84.6 242.2,70.1 246.8,52.8 251.5,38.6 256.5,30.1 261.1,25.9 266.1,24.0 270.8,23.2 275.7,22.9 280.4,22.7 285.1,22.7 290.1,22.6 294.7,22.4 299.7,22.2 304.4,21.8 309.3,20.8 314.0,19.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,69.8 184.4,49.8 189.3,33.9 194.0,24.5 199.0,20.0 203.6,17.9 208.6,17.1 213.3,16.8 217.9,17.0 222.9,17.3 227.6,18.6 232.5,21.3 237.2,27.4 242.2,39.0 246.8,57.0 251.5,76.6 256.5,91.4 261.1,99.8 266.1,103.8 270.8,105.6 275.7,106.2 280.4,106.6 285.1,106.6 290.1,106.2 294.7,105.6 299.7,103.8 304.4,100.2 309.3,93.3 314.0,83.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,88.8 184.4,97.0 189.3,102.1 194.0,104.8 199.0,105.9 203.6,106.4 208.6,106.6 213.3,106.7 217.9,106.7 222.9,106.7 227.6,106.7 232.5,106.6 237.2,106.2 242.2,105.6 246.8,104.8 251.5,104.0 256.5,103.4 261.1,103.2 266.1,103.0 270.8,102.9 275.7,102.9 280.4,102.9 285.1,102.7 290.1,102.6 294.7,102.2 299.7,101.3 304.4,99.0 309.3,94.6 314.0,87.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,114.4 184.4,131.0 189.3,141.8 194.0,147.4 199.0,149.8 203.6,150.9 208.6,151.4 213.3,151.5 217.9,151.5 222.9,151.5 227.6,151.5 232.5,151.4 237.2,151.0 242.2,150.2 246.8,149.1 251.5,147.7 256.5,146.4 261.1,145.6 266.1,145.3 270.8,145.1 275.7,145.0 280.4,145.0 285.1,144.8 290.1,144.5 294.7,143.8 299.7,142.4 304.4,139.0 309.3,133.3 314.0,125.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,53.9 184.4,38.9 189.3,29.8 194.0,25.1 199.0,23.2 203.6,22.4 208.6,22.1 213.3,22.2 217.9,22.7 222.9,24.0 227.6,27.4 232.5,34.6 237.2,49.3 242.2,73.0 246.8,101.0 251.5,123.8 256.5,137.4 261.1,144.2 266.1,147.0 270.8,148.3 275.7,149.0 280.4,149.1 285.1,149.1 290.1,149.3 294.7,149.3 299.7,149.3 304.4,149.4 309.3,149.6 314.0,150.1" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,94.7 184.4,119.0 189.3,134.1 194.0,141.6 199.0,145.1 203.6,146.6 208.6,147.0 213.3,147.2 217.9,147.0 222.9,146.4 227.6,144.8 232.5,141.3 237.2,133.9 242.2,120.5 246.8,102.6 251.5,85.8 256.5,74.6 261.1,68.6 266.1,65.9 270.8,64.8 275.7,64.3 280.4,64.2 285.1,64.0 290.1,64.0 294.7,63.8 299.7,63.5 304.4,63.0 309.3,62.4 314.0,61.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,20.5 184.4,20.8 189.3,21.0 194.0,21.1 199.0,21.1 203.6,21.1 208.6,21.1 213.3,21.1 217.9,21.1 222.9,21.1 227.6,21.1 232.5,21.1 237.2,21.0 242.2,20.6 246.8,20.3 251.5,20.0 256.5,19.8 261.1,19.7 266.1,19.7 270.8,19.7 275.7,19.7 280.4,19.8 285.1,20.3 290.1,21.6 294.7,24.3 299.7,30.4 304.4,43.2 309.3,65.3 314.0,93.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,151.2 184.4,151.0 189.3,151.0 194.0,151.0 199.0,151.0 203.6,150.9 208.6,150.9 213.3,150.7 217.9,150.2 222.9,149.3 227.6,146.7 232.5,141.1 237.2,129.1 242.2,108.0 246.8,79.8 251.5,53.8 256.5,36.5 261.1,27.5 266.1,23.5 270.8,21.8 275.7,21.0 280.4,20.8 285.1,20.8 290.1,21.0 294.7,21.4 299.7,22.7 304.4,25.4 309.3,30.9 314.0,38.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,83.4 184.4,109.9 189.3,128.2 194.0,137.8 199.0,142.2 203.6,144.2 208.6,145.0 213.3,145.3 217.9,145.1 222.9,144.8 227.6,143.7 232.5,141.1 237.2,135.4 242.2,124.3 246.8,107.4 251.5,88.6 256.5,74.6 261.1,66.4 266.1,62.6 270.8,61.0 275.7,60.2 280.4,60.0 285.1,60.0 290.1,60.3 294.7,61.3 299.7,63.5 304.4,68.6 309.3,78.7 314.0,94.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,86.2 184.4,78.4 189.3,72.3 194.0,68.8 199.0,67.0 203.6,66.2 208.6,66.1 213.3,66.1 217.9,66.2 222.9,67.0 227.6,68.6 232.5,72.5 237.2,80.5 242.2,94.4 246.8,112.3 251.5,128.3 256.5,138.6 261.1,143.7 266.1,146.1 270.8,147.0 275.7,147.5 280.4,147.7 285.1,147.5 290.1,147.4 294.7,146.7 299.7,145.1 304.4,141.8 309.3,135.4 314.0,126.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,85.3 184.4,111.8 189.3,130.2 194.0,140.0 199.0,144.6 203.6,146.6 208.6,147.5 213.3,147.8 217.9,148.0 222.9,148.0 227.6,148.0 232.5,147.8 237.2,147.7 242.2,147.4 246.8,146.9 251.5,146.2 256.5,145.8 261.1,145.4 266.1,145.3 270.8,145.3 275.7,145.1 280.4,145.0 285.1,144.5 290.1,143.5 294.7,141.0 299.7,135.2 304.4,123.2 309.3,102.2 314.0,74.6" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,106.9 184.4,106.9 189.3,107.0 194.0,107.0 199.0,107.2 203.6,107.2 208.6,107.0 213.3,107.0 217.9,106.9 222.9,106.4 227.6,105.3 232.5,102.6 237.2,96.8 242.2,85.4 246.8,67.8 251.5,48.5 256.5,33.6 261.1,25.0 266.1,21.0 270.8,19.2 275.7,18.4 280.4,18.2 285.1,18.4 290.1,18.9 294.7,20.5 299.7,24.0 304.4,31.5 309.3,44.8 314.0,62.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,82.7 184.4,57.0 189.3,39.2 194.0,29.6 199.0,25.3 203.6,23.4 208.6,22.6 213.3,22.4 217.9,22.4 222.9,22.7 227.6,23.8 232.5,26.2 237.2,31.8 242.2,42.4 246.8,58.4 251.5,75.7 256.5,88.8 261.1,96.2 266.1,99.5 270.8,101.1 275.7,101.8 280.4,102.1 285.1,102.1 290.1,102.2 294.7,102.2 299.7,102.2 304.4,102.2 309.3,102.2 314.0,102.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,106.1 184.4,105.0 189.3,104.0 194.0,103.5 199.0,103.4 203.6,103.2 208.6,103.2 213.3,103.2 217.9,103.2 222.9,103.2 227.6,103.2 232.5,103.4 237.2,103.7 242.2,104.3 246.8,105.1 251.5,105.9 256.5,106.4 261.1,106.6 266.1,106.7 270.8,106.7 275.7,106.7 280.4,106.6 285.1,106.4 290.1,105.9 294.7,104.8 299.7,102.2 304.4,97.1 309.3,88.5 314.0,78.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,148.5 184.4,147.5 189.3,146.9 194.0,146.6 199.0,146.4 203.6,146.2 208.6,146.2 213.3,146.1 217.9,145.9 222.9,145.6 227.6,144.8 232.5,142.9 237.2,139.0 242.2,132.5 246.8,124.0 251.5,116.5 256.5,111.7 261.1,109.3 266.1,108.3 270.8,107.8 275.7,107.7 280.4,107.5 285.1,107.7 290.1,107.8 294.7,108.3 299.7,109.3 304.4,111.7 309.3,116.5 314.0,124.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,125.6 184.4,134.4 189.3,141.1 194.0,144.8 199.0,146.6 203.6,147.4 208.6,147.7 213.3,147.8 217.9,147.7 222.9,147.4 227.6,146.4 232.5,144.3 237.2,139.7 242.2,130.1 246.8,114.6 251.5,96.2 256.5,81.0 261.1,71.8 266.1,67.4 270.8,65.3 275.7,64.5 280.4,64.0 285.1,63.8 290.1,63.4 294.7,62.6 299.7,60.6 304.4,56.6 309.3,49.4 314.0,39.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>Left: NRZ, two levels, one large eye. Right: PAM4, four levels, three small eyes, twice the bits.</figcaption></figure>

**Step by step**

1. Two levels carry one bit. Four carry two.
2. So twice the data at the same rate.
3. The steps are a third as tall.
4. More mistakes, so add repair.

**Example in the lab *(made up for teaching)***

On a good PAM4 cable, the counter shows a few thousand repaired symbols each second. For PAM4 that is normal.

</details>

#### Explain FFE, CTLE and DFE.

**Answer.** FFE shapes the signal with weighted taps, often in the transmitter. CTLE is an analog receiver filter that boosts high frequencies, and noise with them. DFE subtracts the effect of bits already decided. It adds no noise, but one wrong decision can cause more, which makes error bursts.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A tap is a weighted, delayed copy of the signal. Equalizers undo the smearing that a cable causes, called intersymbol interference. Most fast receivers use all three, because each fixes a different part.

You will read and change these settings every day in this job.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Sender: FFE</span></span><span><i aria-hidden="true">→</i><span class="bx">Board and cable</span></span><span><i aria-hidden="true">→</i><span class="bx">Receiver: CTLE</span></span><span><i aria-hidden="true">→</i><span class="bx">Decision and DFE</span></span><span><i aria-hidden="true">→</i><span class="bx">Bits</span></span></div><figcaption>Where each equalizer sits.</figcaption></figure>

**Step by step**

1. FFE: prepare the signal before it leaves.
2. CTLE: lift the high tones at the other end.
3. DFE: remove the echo of earlier bits.
4. Each covers what the others can't.

**Example in the lab *(made up for teaching)***

A 3 m cable needs almost full CTLE and four DFE taps. A 1 m cable with the same settings gets worse, because it is corrected too much.

</details>

#### Post-FEC is error-free. Would you ship it?

**Answer.** Not on that alone. I'd look at pre-FEC BER per lane, the histogram of corrected symbols per codeword, and how both move with temperature, voltage and cable length.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Pre-FEC is the error rate before repair, and post-FEC is after. A codeword is one repaired block with a fixed limit on repairs. Being near that limit looks perfect until it suddenly fails.

It is a trap: zero errors after repair can sit right beside a cliff.

**Step by step**

1. After repair: zero.
2. How much was repaired?
3. How close to the limit was the worst block?
4. What happens hot, or with a longer cable?

**Example in the lab *(made up for teaching)***

Module A repairs 2 symbols at most, and module B 14 of 15. Both show zero, and only A may ship.

</details>

#### What do insertion loss and return loss tell you on a VNA?

**Answer.** Insertion loss (S21) is what the channel takes away at each frequency. Return loss (S11) is what bounces back from impedance changes. A smooth slope is easy to equalize. Ripple or a notch isn't, and often comes from a via stub or connector.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A VNA measures how a path treats each frequency. Impedance is what the signal feels as it travels, and a change reflects some of it. A via stub is an unused piece of plated hole.

With these two curves you can judge a cable without connecting a chip.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="S21: a smooth fall is normal. A sudden hole usually means a stub."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,16.8 27.0,17.9 31.6,19.0 36.6,20.2 41.6,21.3 46.2,22.4 51.2,23.5 56.2,24.6 60.8,25.8 65.8,26.9 70.8,28.0 75.4,29.1 80.4,30.2 85.4,31.4 90.0,32.5 95.0,33.6 100.0,34.7 104.6,35.8 109.6,37.0 114.6,38.1 119.2,39.2 124.2,40.3 129.2,41.4 133.8,42.6 138.8,43.7 143.8,44.8 148.4,45.9 153.4,47.0 158.4,48.2 163.0,49.3 168.0,50.4 173.0,51.5 177.6,52.6 182.6,53.8 187.6,54.9 192.2,56.0 197.2,57.1 202.2,58.2 206.8,59.4 211.8,60.5 216.8,61.6 221.4,62.7 226.4,63.8 231.4,65.0 236.0,66.1 241.0,67.2 246.0,68.3 250.6,69.4 255.6,70.6 260.6,71.7 265.2,72.8 270.2,73.9 275.2,75.0 279.8,76.2 284.8,77.3 289.8,78.4 294.4,79.5 299.4,80.6 304.4,81.8 309.0,82.9 314.0,84.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,16.8 25.2,17.6 28.4,18.2 31.6,19.0 34.8,19.8 38.4,20.5 41.6,21.3 44.8,22.1 48.0,22.7 51.2,23.5 54.4,24.3 57.6,25.0 60.8,25.8 64.0,26.6 67.6,27.2 70.8,28.0 74.0,28.8 77.2,29.4 80.4,30.2 83.6,31.0 86.8,31.7 90.0,32.5 93.2,33.3 96.8,33.9 100.0,34.7 103.2,35.5 106.4,36.2 109.6,37.0 112.8,37.8 116.0,38.4 119.2,39.2 122.4,40.0 126.0,40.6 129.2,41.4 132.4,42.2 135.6,42.9 138.8,43.7 142.0,44.5 145.2,45.1 148.4,45.9 151.6,46.7 155.2,47.4 158.4,48.2 161.6,49.0 164.8,49.8 168.0,50.7 171.2,51.8 174.4,53.8 177.6,56.8 180.8,61.9 184.4,69.9 187.6,81.6 190.8,96.5 194.0,112.8 197.2,128.0 200.4,138.4 203.6,141.6 206.8,136.8 210.0,125.6 213.6,111.0 216.8,96.5 220.0,84.2 223.2,75.5 226.4,70.2 229.6,67.5 232.8,66.6 236.0,66.6 239.2,67.0 242.8,67.7 246.0,68.3 249.2,69.1 252.4,69.8 255.6,70.6 258.8,71.4 262.0,72.0 265.2,72.8 268.4,73.6 272.0,74.2 275.2,75.0 278.4,75.8 281.6,76.5 284.8,77.3 288.0,78.1 291.2,78.7 294.4,79.5 297.6,80.3 301.2,81.0 304.4,81.8 307.6,82.6 310.8,83.2 314.0,84.0" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="86.24" y="20">good path</text><text x="214.72" y="132">hole</text><text x="314" y="181" text-anchor="end" class="q">Frequency →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">What gets through →</text></g></svg><figcaption>S21: a smooth fall is normal. A sudden hole usually means a stub.</figcaption></figure>

**Step by step**

1. Loss: how much arrives?
2. Return: how much bounces back?
3. A smooth line can be corrected.
4. A sudden hole can't.

**Example in the lab *(made up for teaching)***

Two cables lose the same 20 dB. One has a hole at 25 GHz, and only that one fails.

</details>

#### What does IEEE 802.3dj change?

**Answer.** It was [approved on December 9, 2026](https://convergedigest.com/ieee-approves-802-3dj-2026-standard-for-200g-per-lane-signaling-and-1-6-terabit-ethernet/): 200 Gb/s per lane, up to 1.6 Tb/s, and an extra inner code for harder links. For validation that means less margin, and two layers of FEC to measure.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

IEEE 802.3 is the Ethernet standard, and letters mark each update. Faster lanes lose more signal, so stronger correction is needed. An inner code is a second, smaller FEC inside the main one.

It is new, and knowing it shows real interest in the field.

**Step by step**

1. Each lane is twice as fast as before.
2. So there is less room for error.
3. An extra repair step is added.
4. New tests are needed for it.

**Example in the lab *(made up for teaching)***

At 200 Gb/s, a cable that was fine before may be too long. The first test is a table of cable lengths against errors.

</details>

#### Pre-FEC BER on one lane is 100 times worse than its neighbours.

**Answer.** Swap lanes, cable end and port to see what it follows. Use PRBS and loopback to split host side from line side. Then compare equalizer settings and eye. If it follows the board, check that lane with a VNA or TDR.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Lanes of one link are nearly identical, so the good ones are your reference. Moving one item at a time shows what the fault belongs to. A TDR locates an impedance fault along a wire.

One bad lane beside seven good ones gives you a perfect comparison.

**Step by step**

1. Swap the lane, the cable end and the port.
2. Which swap moves the errors?
3. That is where to look.
4. Then compare settings with a good lane.

**Example in the lab *(made up for teaching)***

The errors move with the cable end. In that plug, one wire is soldered badly.

</details>

#### You have four weeks from first silicon to customer samples. Plan it.

**Answer.** Week 1: power, clocks, registers, loopback. Week 2: link-up at each speed with PRBS on every lane. Week 3: main customer hosts and cables at temperature corners. Week 4: long soak, open-bug review and a list of known limits. Run automation from the first day, and agree in advance what can wait.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each week depends on the one before: no link test works without clocks and registers. Soak means running for a long time. Known limits written down are better than surprises for the customer.

It shows whether you know what must come first and what can wait.

**Step by step**

1. Week 1: is it alive?
2. Week 2: does each lane work at each speed?
3. Week 3: with real partners, hot and cold.
4. Week 4: long runs and an honest list of limits.

**Example in the lab *(made up for teaching)***

In week 3, one host fails when cold. The samples leave on time with the note "not below 5 °C yet".

</details>

### Advanced

#### How does a CDR work, and what is jitter tolerance?

**Answer.** It compares data edges with its own clock and steers the clock to follow. It tracks slow jitter inside its loop bandwidth, and fast jitter eats into the eye. A tolerance test adds jitter at each frequency until errors appear.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

CDR stands for clock and data recovery. No clock is sent, so the receiver works it out from the data edges. Loop bandwidth is the fastest movement that it can follow.

It is the heart of a retimer, and the word "jitter" is in most of their postings.

**Step by step**

1. No clock comes with the data.
2. The receiver looks at the edges and makes its own.
3. It follows slow shifts.
4. Shake the signal faster and faster until errors come.

**Example in the lab *(made up for teaching)***

At 100 kHz the receiver takes a shake of 5 bits. At 10 MHz it takes only a tenth of a bit.

</details>

#### What is in a jitter budget?

**Answer.** Random jitter, which grows with the BER you extrapolate to, and deterministic jitter: from data pattern, crosstalk, duty cycle and periodic sources. The total must fit in one symbol period, with margin. A retimer starts a new budget.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Jitter is variation in when edges arrive. At higher speed, one symbol lasts less time, so the same jitter uses more of it. A budget divides the allowed total between the parts of the path.

A budget turns "is it good enough?" into a sum.

**Step by step**

1. How long is one symbol?
2. Take away the random part.
3. Take away the part with a cause.
4. What is left is the open eye.

**Example in the lab *(made up for teaching)***

One symbol lasts 18.8 ps. Random takes 5 and the rest takes 7, so 6.8 are left.

</details>

#### Auto-negotiation or link training: which failed?

**Answer.** Auto-negotiation is slow and runs on lane 0. Link training runs at full rate on every lane ([Teledyne LeCroy](https://cdn.teledynelecroy.com/files/whitepapers/an-lt-testing-for-112g-serdes.pdf)). No agreed speed points to negotiation or advertised abilities. An agreed speed with no lock points to training or signal quality.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Auto-negotiation is where both ends agree on speed and features. Link training is where they tune the transmitters for this cable. Lock means the receiver is following the data.

The two steps fail for different reasons, so this answer halves the work.

**Step by step**

1. First they agree: which speed, which repair code? This is slow and on one lane.
2. Then they adjust: full speed, all lanes.
3. No agreed speed? The first.
4. Speed agreed and no link? The second.

**Example in the lab *(made up for teaching)***

Both sides agree on 100G and then lane 3 never finishes. So the cable or lane 3 is checked, and not the settings.

</details>

#### A new cable module links with switch A but not switch B.

**Answer.** Check that both advertise the same speeds and FEC. Capture training from both sides and find the first difference. Compare the transmit settings B asks for, and try fixed settings. If fixed settings work, the problem is in adaptation or timing, not the channel.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Interoperability means that products from different makers work together. Two devices can both follow the standard and choose settings that don't suit each other. Fixed settings remove that choice.

"Works with A and not with B" is the daily work of a cable team.

**Step by step**

1. What does each switch offer?
2. Record the start on both.
3. Find the first difference.
4. Set the values by hand and try again.

**Example in the lab *(made up for teaching)***

Switch B waits only 0.5 seconds for training, and the module needs 0.7. With more time, it links.

</details>

#### Design an experiment for a failure that shows up in 2% of links.

**Answer.** Factors: temperature, supply voltage, cable length and host type, at two levels each. That is 16 combinations. At 2%, each needs hundreds of link-ups, so automate them, or use a continuous measure such as pre-FEC BER, which shows a change with far fewer runs. Randomize the order and confirm the leading factor separately.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DOE is design of experiments. Two levels of four factors gives 2×2×2×2 = 16 combinations. A yes/no result needs many runs at 2%, while a measured value shows a shift quickly.

It checks that you know how many tries a rare failure needs.

**Step by step**

1. Four factors with two values: 16 groups.
2. 2% means 1 in 50.
3. You need hundreds of tries in each group.
4. Or measure something that changes gradually.

**Example in the lab *(made up for teaching)***

16 groups × 300 tries × 10 seconds is about 13 hours, so it fits in one night on one setup.

</details>

#### A customer reports flaps once a week across 5,000 links.

**Answer.** Get telemetry first: which links, when, temperature and firmware. Look for clusters by rack, cable batch or port. Then recreate that group in the lab under harsher conditions. Send the customer a clear status and a safe workaround while the root cause is open.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A flap is a link that drops and returns. Weekly across 5,000 links is too rare for one lab bench. Telemetry is data that devices report about themselves, and patterns in it narrow the search.

Once a week among 5,000 links can't be watched on a bench, so use data first.

**Step by step**

1. Which links? When? How hot?
2. Do they share a rack or a batch?
3. Build that in the lab, and make it hotter.
4. Tell the customer what you know.

**Example in the lab *(made up for teaching)***

80% of the events are in the top row of the racks, where it is 12 °C hotter. In a hot chamber, the flap comes within an hour.

</details>

## Behavioral questions

The ones Astera Labs is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

### Tell me about the hardest bug you have solved, one that crossed hardware and firmware.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Can you work through layers in order and rule each one out with evidence? Give the symptom, your first wrong guess, the measurement that decided it, and the fix. Say "I" for your part and "we" for the team's.

**How to build your answer**

1. Say in one line what was broken and why it mattered.
2. Say what you thought first, even if it was wrong.
3. Name the measurement that settled it.
4. Say what you did and what others did.
5. End with the fix and what changed afterwards.

**Example *(a made-up person, so don't use it as your own)***

"Our camera board froze once a day. I first blamed the firmware. Then I recorded the supply and the log together and saw a dip just before each freeze. A motor started at that moment. I proved it by running the motor from another supply, and the freezes stopped. The board team added a filter, and we now test with the motor on."

**How each company may ask it**

- **Astera Labs:** Tell me about a hard bug
- **NVIDIA:** Your hardest hardware/firmware bug
- **Annapurna Labs (AWS):** Dive Deep: a root cause others missed
- **Etched:** A bug that crossed layers
- **Broadcom:** A system-level bug
- **Apple:** Debugging between hardware and software
- **NXP:** A bug between two parties

</details>

### Tell me about working across teams.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They are checking if you share facts early and avoid blame. Name the teams, the disagreement and the one piece of evidence that everyone accepted.

**How to build your answer**

1. Name the teams and what each believed.
2. Say which fact you collected.
3. Say how you shared it.
4. Say what was decided.

**Example *(a made-up person, so don't use it as your own)***

"Firmware thought it was hardware, and hardware thought it was firmware. I put both logs on one time axis and showed it to both teams at once. Everyone could see a write that came 2 ms too early. Firmware changed it, and we kept that shared log for later bugs."

**How each company may ask it**

- **Astera Labs:** Working across teams
- **Meta:** Working across teams
- **Intel:** Working across groups

</details>

### Tell me about a tool you built that other people used.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Building is half of it, and adoption is the other half. Say who used it, what they did before, and how you kept it working.

**How to build your answer**

1. Say what people did before.
2. Say what your first version did.
3. Say who used it.
4. Say what you changed because of them.
5. Say how you kept it working.

**Example *(a made-up person, so don't use it as your own)***

"People compared log files by eye. I wrote a small script that marked the first difference. Two colleagues tried it and couldn't install it, so I made it one file with one command. Six people used it by summer. I added five tests, so a change couldn't break it quietly."

**How each company may ask it**

- **Astera Labs:** A tool that others used
- **Annapurna Labs (AWS):** Invent and Simplify: a tool you built
- **Apple:** A tool that people adopted
- **Etched:** Code that others depend on
- **Broadcom:** Automation that lasted
- **Google:** Making others more effective
- **Qualcomm:** Improving how others debug

</details>

### Tell me about a gap in test coverage that you found and closed.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Know your numbers: what counted as an escape, the period, the count before and after, and your part.

**How to build your answer**

1. Say how you found the gap.
2. Say why it hadn't been seen.
3. Say what you added.
4. Say what it found.
5. Know your numbers.

**Example *(a made-up person, so don't use it as your own)***

"All our tests started from power-on. A customer always restarted without switching off. I saw that we never did this, and added a restart test. It failed on the first day, 3 times in 100. We fixed a register that wasn't cleared."

**How each company may ask it**

- **Astera Labs:** Improving test coverage
- **NVIDIA:** A coverage gap you found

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

### Tell me about a difficult customer or partner.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Stay respectful about them. Show that you listened, repeated the problem back, gave dates and kept them.

**How to build your answer**

1. Say what the person was unhappy about.
2. Say how you showed that you understood.
3. Say what you promised and when.
4. Say how it ended.

**Example *(a made-up person, so don't use it as your own)***

"A customer called each day because of a late part. I repeated back what it cost them and sent a short note every day at four, even with no news. After the third day the calls stopped. The part came on the date that I had given."

**How each company may ask it**

- **Astera Labs:** A difficult customer or partner
- **Broadcom:** Helping a customer or another team

</details>

## Questions to ask them

- How do you choose which hosts, cables and switches go into the interoperability matrix, and who decides when it's enough?
- How much of a link failure can you root-cause from on-chip telemetry before anyone picks up a probe?
- At 200G per lane, where is the margin going: package, board, connector or cable?
- When a customer finds a bug that validation missed, how does it change the test plan?
- What would you want this person to own after six months?
