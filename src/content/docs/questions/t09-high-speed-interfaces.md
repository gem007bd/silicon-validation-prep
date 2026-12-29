---
title: "T09 questions \u2014 PCIe, Ethernet and other fast links"
description: "37 interview questions on pcie, ethernet and other fast links, with answers."
sidebar:
  label: "T09 PCIe, Ethernet and other fast links"
  order: 9
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**37 questions**, from the basics up. 13 of the 21 jobs ask for this topic. Study guide: [T09 — High-speed interfaces](../../topics/t09-high-speed-interfaces/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is PCIe?

**Answer.** PCIe is the fast connection between a computer and the devices plugged into it, such as graphics cards, SSDs and network cards.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every data center GPU and accelerator connects to its host this way. If PCIe fails, the computer can't even see the chip.

<figure class="svp-fig"><div class="bx st">Transaction layer<span>what to read or write</span></div><div class="bx st">Data link layer<span>numbers, checks and sends again</span></div><div class="bx st">Physical layer<span>turns bits into signals</span></div><figcaption>PCIe has three layers. Each solves one problem.</figcaption></figure>

**Step by step**

1. The two ends are joined by lanes. Each lane has one pair of wires for sending and one for receiving.
2. On start-up, both ends train: they find each other and agree on speed and width.
3. Data then travels in packets with check codes.
4. A damaged packet is sent again.

**Example in the lab *(made up for teaching)***

A new GPU card is plugged in and the server doesn't list it. The engineer checks the link state first, because nothing else can work until the link is up.

</details>

### What is a lane, and what does x16 mean?

**Answer.** A lane is one path that sends and receives at the same time, using four wires. x16 means 16 lanes working together.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

More lanes means more data per second. A card running on fewer lanes than expected still works, only slower, so the problem is easy to miss.

<figure class="svp-fig"><div class="fr"><b>Lane 0</b><div class="fl"><span class="bx">Host</span><i>→ and ←</i><span class="bx">Device</span></div></div><div class="fr"><b>Lane 1</b><div class="fl"><span class="bx">Host</span><i>→ and ←</i><span class="bx">Device</span></div></div><div class="fr"><b>Lane 2</b><div class="fl"><span class="bx">Host</span><i>→ and ←</i><span class="bx">Device</span></div></div><div class="fr"><b>Lane 3</b><div class="fl"><span class="bx">Host</span><i>→ and ←</i><span class="bx">Device</span></div></div><figcaption>One lane is a pair of paths, one in each direction. A x4 link has four of them, and x16 has sixteen.</figcaption></figure>

**Step by step**

1. Data is split across the lanes.
2. Each lane carries its part.
3. The other end puts the parts back in order.

**Example in the lab *(made up for teaching)***

A x16 card shows half its usual speed. Its status says x8. Cleaning the contacts and seating it again brings back all 16 lanes.

</details>

### What do Gen3, Gen4 and Gen5 mean?

**Answer.** They are generations of PCIe. Each one doubles the speed of the one before: 8, 16 and 32 billion transfers per second on each lane.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Faster signals lose more strength along the board, so each generation is harder to make work and to test.

**Step by step**

1. Both ends say which speeds they support.
2. The link starts at the slowest speed.
3. It moves up to the highest one that both support, if the signal is good enough.

**Example in the lab *(made up for teaching)***

A Gen5 card in an older Gen4 server runs at Gen4. That isn't a fault, because the slot can't go faster.

</details>

### What is link training?

**Answer.** It is the automatic start-up conversation in which two ends of a link find each other and agree on lanes, speed and signal settings.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Most link problems appear here. The step where it stops tells you where to look.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Detect: anyone there?</span></span><span><i aria-hidden="true">→</i><span class="bx">Polling: can we read bits?</span></span><span><i aria-hidden="true">→</i><span class="bx">Configuration: which lanes?</span></span><span><i aria-hidden="true">→</i><span class="bx">L0: working, at 2.5 GT/s</span></span><span><i aria-hidden="true">→</i><span class="bx">Recovery: go faster</span></span><span><i aria-hidden="true">→</i><span class="bx hot">L0: full speed</span></span></div><figcaption>Link training, step by step. A link that fails stops at one of these.</figcaption></figure>

**Step by step**

1. Is anyone there? (Detect)
2. Can we read each other's bits? (Polling)
3. How many lanes shall we use? (Configuration)
4. Ready to work (L0).
5. Can we go faster? (Recovery, then back to L0)

**Example in the lab *(made up for teaching)***

A link stops at the first step every time. The receiver isn't seen at all, so the engineer checks power and connection and not signal quality.

</details>

### What is Ethernet?

**Answer.** Ethernet is the standard for wired networks. It connects computers to each other through cables and switches.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

PCIe works inside a computer, and Ethernet works between computers. AI clusters use very fast versions of it.

**Step by step**

1. Data is put into frames with a sender and a receiver address.
2. A switch reads the address and forwards the frame.
3. A check code tells the receiver if the frame was damaged.

**Example in the lab *(made up for teaching)***

Two servers can't reach each other. The lights on the port are off, so the cable or the link is checked before any software setting.

</details>

### What is a protocol?

**Answer.** A protocol is an agreed set of rules for exchanging data: who speaks when, in what format, and what to do if something goes wrong.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A link can have perfect electrical signals and still fail if one side breaks the rules.

**Step by step**

1. Physical rules: voltages and speeds.
2. Packet rules: how data is wrapped and checked.
3. Behaviour rules: which reply must follow which request.

**Example in the lab *(made up for teaching)***

The signals look clean, but the device never replies to a read. A protocol analyzer shows that the request had a wrong address.

</details>

### What is bandwidth, and what is latency?

**Answer.** Bandwidth is how much data moves per second. Latency is how long one piece takes to arrive.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

They are different, and improving one doesn't always help the other. Interviewers like to check that you know which one matters.

**Step by step**

1. Think of a road. Bandwidth is the number of cars per hour.
2. Latency is the time one car needs for the trip.
3. More lanes raise the first and don't shorten the second.

**Example in the lab *(made up for teaching)***

Copying one big file is limited by bandwidth. Asking a million tiny questions one after another is limited by latency.

</details>

### What are host and device, or root port and endpoint?

**Answer.** The host is the computer side, and its PCIe connection is the root port. The device is the card, and its side is the endpoint.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Both sides keep their own status and errors. Reading only one gives half of the story.

**Step by step**

1. The root port starts the conversation.
2. The endpoint answers and offers its functions.
3. Each side reports the errors that it sees in what it receives.

**Example in the lab *(made up for teaching)***

Errors are counted at the root port and none at the card. So the card's transmitted signal is the weak direction.

</details>

### Why does a link start at 2.5 GT/s?

**Answer.** Every device supports it, and it needs little equalization. It gives a dependable channel on which to agree on higher speeds and send presets.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

GT/s means billions of transfers per second on each lane. Slow signals survive a poor path, so basic contact can be made there. Higher speeds need tuning that both ends must first agree on.

It also explains why "stuck at 2.5" is useful news: the basics work.

**Step by step**

1. Meet at a speed that everyone knows.
2. Exchange what each one can do.
3. Then try to go faster.
4. If that fails, the slow link is still there.

**Example in the lab *(made up for teaching)***

Two people with a bad phone line first speak slowly, then agree to speak faster. A link does the same.

</details>

### How many bits per symbol does PAM4 carry?

**Answer.** Two.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Four levels give 00, 01, 10 and 11.

It is the reason why PAM4 doubles the data.

**Step by step**

1. Two levels: one bit.
2. Four levels: two bits.

**Example in the lab *(made up for teaching)***

32 billion symbols a second carry 64 Gb/s with PAM4 and 32 Gb/s with NRZ.

</details>

### Which two fields show a downgraded link?

**Answer.** `LnkCap` and `LnkSta`.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One shows what is possible, and the other what is happening.

A slow link gives no error message, so you have to compare.

**Step by step**

1. Read LnkCap.
2. Read LnkSta.
3. Different? Find out why.

**Example in the lab *(made up for teaching)***

A script compares them on 100 servers and finds three with x8.

</details>

## Medium

### Walk me from power-on to the first memory read.

**Answer.** Power and reference clock are stable, PERST# is released, the LTSSM goes through Detect, Polling and Configuration to L0 at 2.5 GT/s, then up to full speed through Recovery. Software enumerates, assigns BARs and enables the device. The driver then issues a read, and the device returns a completion.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

L0 is the normal working state. Enumeration is the scan that finds devices. A completion is the reply packet that carries read data. The LTSSM is the state machine that brings the link up.

It is the most common PCIe question, because each step is a place where things fail.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Detect: anyone there?</span></span><span><i aria-hidden="true">→</i><span class="bx">Polling: can we read bits?</span></span><span><i aria-hidden="true">→</i><span class="bx">Configuration: which lanes?</span></span><span><i aria-hidden="true">→</i><span class="bx">L0: working, at 2.5 GT/s</span></span><span><i aria-hidden="true">→</i><span class="bx">Recovery: go faster</span></span><span><i aria-hidden="true">→</i><span class="bx hot">L0: full speed</span></span></div><figcaption>Link training, step by step. A link that fails stops at one of these.</figcaption></figure>

**Step by step**

1. Power and clock are good.
2. Reset is released.
3. The link trains to L0, slowly first and then fast.
4. Software finds the card and gives it addresses.
5. The driver reads.

**Example in the lab *(made up for teaching)***

The link is in L0, but the read gives all ones. Memory access had not been enabled for the card, so the last software step is missing.

</details>

### How does PCIe guarantee delivery?

**Answer.** Each TLP carries a sequence number and LCRC. The receiver sends ACK or NAK, and the sender keeps a copy until it is acknowledged. Repeated failures trigger retraining.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A TLP is a transaction packet. LCRC is a check value, and ACK and NAK mean "received" and "please resend". The copy waits in a replay buffer. So a noisy link loses speed before it loses data.

It explains how a bad link can still give right data, only slowly.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Send packet 7 and keep a copy</span></span><span><i aria-hidden="true">→</i><span class="bx">Damaged on the way</span></span><span><i aria-hidden="true">→</i><span class="bx">Receiver says &quot;again&quot;</span></span><span><i aria-hidden="true">→</i><span class="bx">Send the copy</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Receiver says &quot;good&quot;</span></span></div><figcaption>How a damaged packet is repaired.</figcaption></figure>

**Step by step**

1. Number the packet and add a check code.
2. Keep a copy.
3. The other side says "good" or "again".
4. Throw the copy away only after "good".

**Example in the lab *(made up for teaching)***

One in 1,000 packets is damaged, and every file is still perfect. Only the replay counter shows the trouble.

</details>

### Retimer or redriver?

**Answer.** A redriver amplifies and equalizes, so it can't remove random jitter. A retimer recovers the data, resets the jitter budget and takes part in training, at the cost of power and latency.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Both chips sit in the middle of a long path. The redriver is like an amplifier: louder signal, louder noise. The retimer reads the bits and sends new, clean ones, so the budget starts again.

Astera Labs builds retimers, so expect this there.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Along a long path the signal shrinks. A redriver makes it larger, noise included. A retimer reads the bits and sends a new, clean signal."><rect x="22" y="138.4" width="292" height="25.599999999999994" fill="var(--mark)"/><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,16.8 168.0,109.6 168.0,71.2 314.0,141.6" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><polyline points="22.0,16.8 168.0,109.6 168.0,16.8 314.0,109.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="173.84" y="10.400000000000006">retimer</text><text x="173.84" y="63.2">redriver</text><text x="30.759999999999998" y="132">too weak below</text><text x="314" y="181" text-anchor="end" class="q">Distance →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Signal quality →</text></g></svg><figcaption>Along a long path the signal shrinks. A redriver makes it larger, noise included. A retimer reads the bits and sends a new, clean signal.</figcaption></figure>

**Step by step**

1. Is the signal only weak? A redriver may be enough.
2. Is it weak, noisy and shaky? Use a retimer.
3. Think of the cost: delay and power.

**Example in the lab *(made up for teaching)***

A 60 cm path has too much loss. With a redriver the eye is taller and still unclear. With a retimer in the middle, each half works.

</details>

### Walk through the LTSSM from reset to L0.

**Answer.** Detect, Polling, Configuration, then L0 at 2.5 GT/s. The link then goes through Recovery to reach higher speeds and returns to L0.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

LTSSM means link training and status state machine. Training sets let both ends lock to the bits, agree on lanes and choose a speed. Recovery is also where a link goes to repair itself after errors.

The names tell you where a link got stuck, and each place has its own list of suspects.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Detect: anyone there?</span></span><span><i aria-hidden="true">→</i><span class="bx">Polling: can we read bits?</span></span><span><i aria-hidden="true">→</i><span class="bx">Configuration: which lanes?</span></span><span><i aria-hidden="true">→</i><span class="bx">L0: working, at 2.5 GT/s</span></span><span><i aria-hidden="true">→</i><span class="bx">Recovery: go faster</span></span><span><i aria-hidden="true">→</i><span class="bx hot">L0: full speed</span></span></div><figcaption>Link training, step by step. A link that fails stops at one of these.</figcaption></figure>

**Step by step**

1. Detect: is anybody there?
2. Polling: can we read each other's bits?
3. Configuration: which lanes, and in what order?
4. L0: talk, at the slow speed.
5. Recovery: change to a higher speed, then back to L0.

**Example in the lab *(made up for teaching)***

A card stops in Configuration every time. The bits are readable, so signal and clock are fine, and the lane order on the board is checked next.

**Longer answer for the interview**

Detect (is a receiver present?) → Polling (bit and symbol lock, polarity) → Configuration (link and lane numbers, width) → **L0 at 2.5 GT/s**. The link then enters **Recovery** to change speed and equalize, and returns to L0 at the higher rate. Other states: L0s, L1, L2 (power), Hot Reset, Loopback, Disabled.

Say the key point aloud: every link first comes up at 2.5 GT/s. A Gen5 link stuck at Gen1 has working basic connectivity and a Recovery or equalization problem.

**Follow-up to expect:** Which state would you see if the link repeatedly drops and returns? (Recovery.)

</details>

### The device isn't in `lspci`. First five minutes?

**Answer.** Read the LTSSM state from the Root Port. If it's in Detect, check power, PERST#, reference clock and seating. If it cycles in Polling, check clock and signal. If it's in L0, the link is fine, so look at config response, firmware readiness and bus numbering.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The LTSSM state tells you how far the link got. Detect means no receiver was seen. Polling means bits aren't being understood. L0 means the link works, so the fault is above the physical layer.

It shows whether you begin at the link or lose time in software.

**Step by step**

1. Read the link state at the host.
2. Detect: power, reset, clock, contact.
3. Polling: clock and signal.
4. L0: the link is fine, so look above it.

**Example in the lab *(made up for teaching)***

The state moves between Detect and Polling. The reference clock is missing on the card's connector.

</details>

### One host in ten trains at x8.

**Answer.** Swap card and host. If it follows the host, compare board revision, BIOS and slot. Read which lanes failed to detect. The lower eight failing together suggests bifurcation or routing, and one random lane suggests contact or solder.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A x16 link has 16 lanes. If some fail, it can run on fewer. Bifurcation is a setting that splits one slot into two x8 links, so eight missing lanes in a block suggests a setting and not damage.

The pattern of missing lanes often gives the answer at once.

**Step by step**

1. Move the card to another host.
2. Does x8 follow the card or the host?
3. Which lanes are missing?
4. Half in a block: setting or routing.
5. One: contact.

**Example in the lab *(made up for teaching)***

Lanes 8 to 15 are missing only in host 7. Its BIOS is set to split the slot into two x8.

</details>

### A Gen5 x16 card trains to x16 Gen5 on most boards, but falls to Gen4 on 5% of them. What do you do?

**Answer.** Swap card and board to see what the fault follows. Read the link state and margins, compare good and bad boards, then test one cause at a time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A link that can't run reliably at Gen5 falls back to a lower speed. A 5% rate on boards suggests variation, such as loss or connectors, that puts some boards over the limit. AER counters record PCIe errors.

A fault in 5% of boards is the kind that a small lab sample misses and a customer finds.

**Step by step**

1. Take one bad pair and one good pair.
2. Swap the cards.
3. The fault follows the card or the board.
4. Compare margins lane by lane.
5. Change one suspect and test again.

**Example in the lab *(made up for teaching)***

The fault stays with the board. Lane 7 has half the margin there. The bad boards all come from one supplier batch.

**Longer answer for the interview**

1. **Quantify:** same cards or same boards? Swap card, slot and host. That one step splits the problem in half.
2. **Read state:** link status, AER counters, LTSSM trace, equalization results per lane.
3. **Look for a pattern:** one lane or all? Hot or cold? After a specific BIOS or firmware version?
4. **Margin the lanes** on good and bad boards.
5. **Form and test hypotheses:** channel loss (budget is roughly 36 dB at 32 GT/s ([source](https://www.synopsys.com/articles/accelerating-32gtps-pcie5-designs.html))), bad preset, reference clock jitter, connector, supply noise. Change one thing at a time.
6. **Close it:** root cause, fix, regression test, and why the original test missed it.

**Follow-up to expect:** You can't reproduce it in your lab. Now what?

</details>

### Which state handles speed changes?

**Answer.** Recovery.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The link goes there to retrain and comes back to L0 at the new speed.

Seeing this state often means that a link is changing speed or repairing itself.

**Step by step**

1. The link works in L0.
2. It goes to Recovery to change speed.
3. It returns to L0.

**Example in the lab *(made up for teaching)***

One visit at start-up is normal. 500 an hour mean trouble.

</details>

### What does Vendor ID 0xFFFF mean?

**Answer.** No device answered.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Reads that nobody answers come back as all ones.

It is how every computer finds out that a slot is empty.

**Step by step**

1. Ask for the ID.
2. No answer gives all ones.
3. No real maker has that number.

**Example in the lab *(made up for teaching)***

A scan reads 0xFFFF for most places and real IDs for the few that are filled.

</details>

### Which AER class means that no data was lost?

**Answer.** Correctable.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The hardware repaired it, normally by sending the packet again.

Error classes tell you how worried to be.

**Step by step**

1. Correctable: repaired, count it.
2. Non-fatal: one action failed.
3. Fatal: the link can't be trusted.

**Example in the lab *(made up for teaching)***

12 correctable errors in a day and no lost data. The trend is watched.

</details>

### Does a redriver take part in link training?

**Answer.** No.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It only boosts the signal and doesn't understand the bits.

When a link fails to train through a redriver, look at the two ends.

**Step by step**

1. A redriver makes the signal stronger.
2. It doesn't read it.
3. So it can't answer or ask.

**Example in the lab *(made up for teaching)***

The two ends agree on settings without knowing about it. A wrong gain in it must be set by hand.

</details>

### What physical layer does CXL use?

**Answer.** PCIe's.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

CXL reuses PCIe's wires and electrical rules, and adds its own protocols for memory and caches.

PCIe knowledge carries over directly to CXL links.

**Step by step**

1. Same connector and signals.
2. The link trains as PCIe.
3. During that, both agree to speak CXL.

**Example in the lab *(made up for teaching)***

A CXL memory card runs as plain PCIe in an old server, because the server doesn't know CXL.

</details>

### Zero errors in 3E12 bits: what can you claim?

**Answer.** BER is at or below 1E-12 with about 95% confidence.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

3 divided by 3E12 is 1E-12.

It is the same rule used the other way round.

**Step by step**

1. Bits sent: 3E12.
2. 3 ÷ 3E12 = 1E-12.
3. Add "95% confidence".

**Example in the lab *(made up for teaching)***

Ten times more clean bits lets you claim 1E-13.

</details>

## Advanced

### Explain the equalization phases.

*Also asked as:* What happens in equalization phases 0 to 3?

**Answer.** Phase 0 delivers starting presets, phase 1 exchanges limits, phase 2 lets the endpoint tune the root port's transmitter, and phase 3 does the reverse. The receiver asks, because only it sees the signal after the channel.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Equalization pre-shapes a signal to cancel the damage done by the board and connectors. A preset is a ready-made transmitter setting. The downstream port is on the host side, and the upstream port is on the device side.

It is a common question wherever a job names Gen4 or Gen5.

**Step by step**

1. Phase 0: start with suggested settings.
2. Phase 1: tell each other the limits.
3. Phase 2: the card asks the host to adjust.
4. Phase 3: the host asks the card.

**Example in the lab *(made up for teaching)***

Lane 5 fails in phase 3. So the card's transmitter to the host's receiver is the weak direction on that lane.

**Longer answer for the interview**

Phase 0 delivers starting presets. Phase 1 exchanges limits. In Phase 2 the Endpoint tunes the Root Port's transmitter, and in Phase 3 the reverse. The receiver makes the requests because only it sees the signal after the channel.

**Asked as "What happens in equalization phases 0 to 3?"**

- **Phase 0:** the upstream port (the device) applies the Tx presets it was given by the downstream port (the host side).
- **Phase 1:** both sides exchange equalization capabilities (full swing, low frequency) and confirm the link is good enough to continue.
- **Phase 2:** the upstream port asks the downstream port to adjust its Tx, until the device's receiver is happy.
- **Phase 3:** roles swap; the downstream port tunes the device's Tx.

Conventionally this runs at 8, then 16, then 32 GT/s. PCIe 5.0 added optional "bypass to highest rate" and "no equalization needed" modes to save time ([source](https://www.synopsys.com/blogs/chip-design/reduce-pcie-5-0-link-time.html)).

**Follow-up to expect:** Why does phase 2 tune the *other* side's transmitter? (Only the receiver knows how good its eye is.)

</details>

### What changed at Gen6, and why?

**Answer.** Doubling NRZ again would double the frequency and the loss. PAM4 keeps the same symbol rate as Gen5 and sends two bits per symbol. The smaller eyes raise the error rate, so FEC became necessary. FEC needs fixed-size blocks, which led to FLITs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

NRZ uses two voltage levels for one bit per symbol. PAM4 uses four levels for two bits. FEC adds extra bits so the receiver can repair errors without a resend. A FLIT is a fixed-size block, 256 bytes in PCIe.

It shows that you can explain why a change was made and not only what it was.

**Step by step**

1. Twice the speed would mean twice the frequency.
2. The board loses too much there.
3. So send two bits at a time, at the same rate.
4. Smaller steps give more errors.
5. So add correction, which needs fixed blocks.

**Example in the lab *(made up for teaching)***

At 16 GHz, a board trace loses 36 dB. At 32 GHz it would lose about twice that, and no receiver could recover it.

</details>

### What is flow control, and what happens if credits leak?

**Answer.** The receiver advertises buffer space for each traffic type, and the sender spends credits. If credits are never returned, traffic slows and then stops, with no bit errors on the link.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Credits work like tickets for space in the receiver's buffer. A sender with no tickets must wait, so the buffer never overflows. A leak means that tickets are spent and never come back.

It is a failure without any error message, so you must know that it exists.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Event</th><th>Credits left</th></tr><tr><td>Start</td><td>4</td></tr><tr><td>Sends 3 packets</td><td>1</td></tr><tr><td>Receiver frees 2 places</td><td>3</td></tr><tr><td>Never freed again</td><td class="hot">0, and the link stops</td></tr></table></div><figcaption>Credits: the sender may send only while it has some.</figcaption></figure>

**Step by step**

1. The receiver says, "I have room for 32."
2. The sender counts down with each packet.
3. The receiver gives room back as it empties.
4. If some is never given back, the sender stops.

**Example in the lab *(made up for teaching)***

Speed falls a little each hour, then traffic stops. The credit counter goes 32, 31, 30 and never returns.

</details>

### Post-FEC BER is zero. Is the link healthy?

**Answer.** Not proven. Check pre-FEC BER and how many symbols are corrected per codeword. If some codewords need 13 or 14 of the 15 available corrections, small changes will cause frame loss.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

BER is wrong bits divided by total bits. Pre-FEC is before correction and post-FEC is after. Zero after correction may only mean that the corrector is coping, not that there is room to spare.

Zero after repair can hide a link that is close to failing.

**Step by step**

1. Count errors before repair.
2. See how many repairs each block needs.
3. Compare with the limit.
4. Watch it over temperature.

**Example in the lab *(made up for teaching)***

Most blocks need 2 repairs of a possible 15. One lane sometimes needs 13. It is perfect today and at risk on a hot day.

</details>

### How long do you test to prove 1E-15 at 32 GT/s?

**Answer.** 3E15 bits take about 26 hours on one lane with zero errors at 95% confidence. In practice, run lanes in parallel, or measure margin and extrapolate, and say that you did.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

To claim a BER with 95% confidence and zero errors, send about 3 divided by that BER in bits. Each step of ten in BER takes ten times longer. Extrapolating means predicting beyond what was measured.

It mixes a formula with practical sense.

**Step by step**

1. 3 ÷ 1E-15 = 3E15 bits.
2. ÷ 32E9 bits a second = 94,000 seconds.
3. That is about 26 hours.
4. So use more lanes, or measure margin.

**Example in the lab *(made up for teaching)***

A x16 link sends 16 times as many bits, so the link as a whole needs under 2 hours. One weak lane could still hide in that total.

</details>

### What is Xe Link, and how would you separate a link fault from a software fault?

**Answer.** Xe Link is Intel's GPU-to-GPU link, like NVLink on NVIDIA GPUs. Put link events, traffic and workload steps on one timeline: errors before the slowdown mean hardware, and idle gaps on a healthy link mean software.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

GPUs in one server share work, so they need a direct, fast link between them. A retrain is the link restarting itself after errors. Order in time is the key evidence for cause and effect.

The timeline method works for any link between chips.

**Step by step**

1. Put link errors, traffic and program steps on one time axis.
2. Look at what came first.
3. Errors, then slow: hardware.
4. No errors and an idle link: the software isn't sending.

**Example in the lab *(made up for teaching)***

A job is slow at 10:32. The link shows no errors and carries nothing for 40 ms, so the program was waiting for something else.

**Longer answer for the interview**

Xe Link is Intel's GPU-to-GPU fabric on the Data Center GPU Max Series. Intel lists 26.5 GB/s in each direction per link, with 16 links on the 600 W and 450 W modules ([source](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-data-center-gpu-max-series-overview.html?wapkw=XMX)). It plays the role NVLink plays on NVIDIA GPUs; PCIe still connects the GPU to the host.

To separate the causes, line up three things on one timeline: link events (retrains, errors, width or speed changes), traffic counters and workload steps. Link errors **before** the slowdown point to hardware. A healthy link with idle gaps points to software or scheduling. Then move the same traffic to another link or GPU pair: a fault that stays with the link is physical.

</details>

### Correctable errors double when the GPU is at full load.

**Answer.** Load brings heat and supply noise. Hold the traffic pattern fixed and heat the chip, then hold temperature and change the activity. Look at which lanes are affected. All lanes suggests a shared clock or supply. One lane suggests its channel.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Load changes two things at once: temperature and current. To know which matters, hold one fixed and move the other. What lanes share, such as clock and supply, affects them all together.

Load changes heat and power together, so you must separate them.

**Step by step**

1. Same work, more heat. Worse? Heat.
2. Same heat, more work. Worse? Power noise.
3. One lane or all? One means its path. All means something shared.

**Example in the lab *(made up for teaching)***

With a heater and no work, errors stay low. With work and strong cooling they rise on all lanes, so the supply is the suspect.

</details>

### GPU-to-GPU link errors rise only during multi-GPU traffic. Link or software?

**Answer.** Run a plain PRBS or loopback test on all links at the same time. If errors appear, it's physical: heat, power or crosstalk from many active links. If it's clean, replay the collective pattern and look at retries, congestion and routing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

PRBS is a pseudo-random test pattern, and loopback sends it back to the sender for checking. It loads the wires without any software. A collective is an operation where many GPUs exchange data together.

It separates a physical fault from a software one, and the method works for any GPU-to-GPU link.

**Step by step**

1. Load all links with a plain pattern and no software.
2. Errors? It is physical.
3. Clean? Replay the real traffic.
4. Look at waiting and routing.

**Example in the lab *(made up for teaching)***

With all 16 links running a test pattern, two show errors. They sit beside each other at the hottest corner of the module.

</details>

### A customer sees link flaps that you can't reproduce.

**Answer.** Ask for the logs, topology, firmware versions, cable type and temperature. Copy their setup as closely as possible, then stress what differs. Meanwhile, give them a logging build that captures the state history at each flap.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A flap is a link that drops and comes back. You reproduce a problem by copying its conditions, so the most useful answers are about what is different at the customer's site.

Customer problems need both technical method and communication.

**Step by step**

1. Ask for facts.
2. Find what differs from your lab.
3. Copy that.
4. Meanwhile, help them to collect more.

**Example in the lab *(made up for teaching)***

Their cables are 3 m and yours are 1 m. With a 3 m cable and a warm room, the flap appears in your lab in two hours.

</details>

### Throughput is 60% of target and there are no errors.

**Answer.** Check speed and width, then payload size, read request size, outstanding tags and credits. An analyzer trace shows idle gaps: gaps after requests mean too few tags or long latency, and small packets mean overhead.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A tag labels each outstanding read, so the number of tags limits how many can be waiting. Every packet has a fixed overhead, so small ones waste bandwidth. With few tags and long delay, the link sits idle.

No errors and low speed is common, and the cause is usually waiting.

**Step by step**

1. Are speed and width right?
2. Are packets big enough?
3. Are enough requests in flight?
4. Look for empty time in a trace.

**Example in the lab *(made up for teaching)***

Each read brings 512 bytes and takes 1 µs. With 32 at once that is 16 GB/s. With 128 at once, the link is full.

</details>

### A Gen5 x16 card trains to Gen5 on one board but falls back to Gen3 on another. How do you find out why?

**Answer.** Swap the card first to see what the fault follows. Then read whether 32 GT/s was tried and failed, or was never tried. The first points to signal quality, and the second to settings.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`LnkCap` is what the port can do, and `LnkSta` is what it is doing now. If equalization fails at a high rate, the link settles at a lower one. Margining measures how much room each lane has before errors begin.

It is a very common PCIe failure, and it has a clear order of checks.

**Step by step**

1. Does it follow card or board?
2. Was Gen5 tried?
3. Tried and failed: signal.
4. Never tried: settings.
5. Compare lanes with the good board.

**Example in the lab *(made up for teaching)***

The log shows three attempts at 32 GT/s, each failing on lane 11. On the bad board, lane 11 has a longer via stub.

**Longer answer for the interview**

Confirm with `LnkCap` and `LnkSta` at both ends, and check that nobody capped the speed in BIOS. Swap the card: if the problem stays with the board, look at the channel. Read the LTSSM history to see whether 32 GT/s was tried and failed, or was never tried. Tried and failed points to equalization or loss. Never tried points to settings or advertised capability. Then margin each lane at a speed that works, compare the weak lane with the good board, and prove the cause by fixing it.

</details>

### Which end asks for changes in equalization Phase 2?

**Answer.** The Endpoint, about the Root Port's transmitter.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The receiver asks, because only it can see how good its eye is.

It tells you which transmitter is being changed when a phase fails.

**Step by step**

1. Phase 2: the card listens and asks.
2. The host changes its transmitter.
3. Phase 3 is the reverse.

**Example in the lab *(made up for teaching)***

A failure in phase 2 on all lanes points to the host's transmitter or the card's receiver.

</details>

### How many wrong symbols can RS(544,514) correct?

**Answer.** 15 per codeword.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

544 symbols are sent, 514 carry data, and half of the 30 extra ones is 15.

It is the limit that you compare the repair counts with.

**Step by step**

1. 544 − 514 = 30 extra symbols.
2. Each repair uses two.
3. 30 ÷ 2 = 15.

**Example in the lab *(made up for teaching)***

A block with 16 wrong symbols can't be repaired, and the whole frame is lost.

</details>
