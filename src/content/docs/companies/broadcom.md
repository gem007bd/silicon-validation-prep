---
title: "Broadcom"
description: "These chips sit between a server and its drives."
sidebar:
  label: "Broadcom"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

These chips sit between a server and its drives. The team proves that no data is lost, whichever server, drive or cable is attached.

## The jobs

| No. | Job | Location |
|---|---|---|
| #12 | [IC Validation Engineer](https://www.linkedin.com/jobs/view/4492539139/) | San Jose, CA |

:::note[Status when checked]
#12 is open with an [Apply button on Broadcom's site](https://broadcom.wd1.myworkdayjobs.com/en-US/External_Career/job/USA-California-San-Jose-1320-Ridder-Park-Drive/IC-Validation-Engineer_R027768), R027768, posted more than 30 days ago. It **requires US work authorization**, so check that first.
:::

## Topics to review

The study guides that matter most for Broadcom, in order:

- [T06 — C/C++ embedded & bare-metal](../../topics/t06-embedded-c-cpp/) · [questions](../../questions/t06-embedded-c-cpp/)
- [T09 — High-speed interfaces](../../topics/t09-high-speed-interfaces/) · [questions](../../questions/t09-high-speed-interfaces/)
- [T14 — Pre-silicon validation](../../topics/t14-pre-silicon/) · [questions](../../questions/t14-pre-silicon/)
- [T12 — Lab equipment](../../topics/t12-lab-equipment/) · [questions](../../questions/t12-lab-equipment/)
- [T18 — Boards, schematics & bench measurement](../../topics/t18-boards-and-bench-measurement/) · [questions](../../questions/t18-boards-and-bench-measurement/)
- [T01 — Digital logic & computer architecture basics](../../topics/t01-computer-architecture/) · [questions](../../questions/t01-computer-architecture/)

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
| PCIe | It is the shared interface, and a preferred skill |
| Debug with firmware teams | The role is full-system debug |
| Python automation | The posting asks for scripted exercisers and instruments |

**Be honest about:** firmware, protocol analyzers and storage.

**Say early** whether you are authorized to work in the US. It is a stated requirement.

</details>

### Basic

#### What is a storage controller?

**Answer.** A chip that sits between a computer and its drives, and looks after the data.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Companies keep valuable data on hundreds of drives. The controller must never lose any, even if a drive fails.

**Step by step**

1. The computer says "store this".
2. The controller chooses the drives and keeps extra information.
3. If a drive fails, it rebuilds the data.

**Example in the lab *(made up for teaching)***

One drive is pulled out during a test. The files must still open, and the lost part must be rebuilt on a new drive.

</details>

#### What is a driver?

**Answer.** A program that lets the operating system use a piece of hardware.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without it, the computer may see the card and can't use it. Faults can be in the driver, the firmware or the chip.

**Step by step**

1. The computer finds the card by its ID.
2. It loads the driver for that ID.
3. The driver sets up the card.
4. Programs can now use it.

**Example in the lab *(made up for teaching)***

The card is listed, and no drives appear. The log shows that the driver gave up after waiting 30 seconds for the firmware.

</details>

#### What does a customer support or applications engineer do with a chip?

**Answer.** They help customers to build their product with the chip, and find out what is wrong when it doesn't work.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The same lab skills are used, and in addition you need calm, clear messages.

**Step by step**

1. Listen and collect facts.
2. Repeat the problem in your own lab.
3. Find the cause.
4. Explain it in plain words, with a date for the fix.

**Example in the lab *(made up for teaching)***

A customer's board doesn't start. Two measurements by email show that their reset comes too early.

</details>

#### What are AER error types?

**Answer.** Correctable errors were fixed by hardware, for example by a replay. Uncorrectable non-fatal ones affect one transaction. Fatal ones mean that the link can't be trusted. A rising correctable count is an early warning, so don't ignore it because nothing failed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AER reports what went wrong and how serious it is. A replay sends a damaged packet again. Many replays mean the signal has little margin left.

The type tells you whether to worry now or later.

**Step by step**

1. Repaired: count it.
2. One action failed: that action is lost.
3. The link is broken: reset it.

**Example in the lab *(made up for teaching)***

200 repaired errors a day after a cable change, and 1 before. The cable goes back.

</details>

### Medium

#### How does a host discover a PCIe device?

**Answer.** It reads the vendor and device ID of each bus, device and function. All ones means that nothing answered. For a bridge, it assigns new bus numbers and looks behind it. For a device, it sizes each BAR, assigns an address, then enables memory access and bus mastering.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A PCIe address has three parts: bus, device and function. A bridge connects one bus to another. Bus mastering is permission for the device to read and write memory by itself.

Their storage chips are PCIe devices, so this is the first step of each day.

**Step by step**

1. Ask each address: who are you?
2. All ones: nobody.
3. A bridge: look behind it.
4. A device: ask how much memory it needs, and give it an address.

**Example in the lab *(made up for teaching)***

The computer finds a bridge at 3a:00.0 and looks behind it. At 3b:00.0 it finds the storage chip.

</details>

#### What is in configuration space, and where is the link status?

**Answer.** 256 bytes for basic use and 4 KB in total for PCIe. Standard capabilities form a linked list, starting from the pointer at offset 0x34. The PCI Express capability holds link speed and width. Extended ones, such as AER, start at offset 0x100.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Configuration space is a small set of standard registers that every PCIe device has. A linked list means each entry gives the place of the next one. AER is advanced error reporting.

You will read this area in nearly every PCIe debug.

**Step by step**

1. It starts with who I am.
2. At 0x34 is a pointer to the first list item.
3. Each item points to the next.
4. One of them holds speed and width.

**Example in the lab *(made up for teaching)***

`lspci -vvv` prints this whole list in words. `LnkSta` is the part about the link.

</details>

#### Posted and non-posted transactions: why does it matter in debug?

**Answer.** A memory write is posted: the sender gets no reply. A read is non-posted: it needs a completion. So a lost write is silent, and a lost read shows up as a completion timeout. To confirm that a write arrived, read something back from the same device.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Posted is like sending a postcard, and non-posted is like a phone call that needs an answer. A read may not pass earlier writes on the same path, so its reply proves that they arrived.

It explains why some failures make noise and others don't.

**Step by step**

1. Write: send and forget.
2. Read: send and wait for an answer.
3. A lost read is noticed.
4. A lost write isn't.
5. So read something back.

**Example in the lab *(made up for teaching)***

A lost write leaves an old setting. Nobody notices until a test fails ten minutes later.

</details>

#### How does an NVMe command reach a drive?

**Answer.** The host writes a command into a submission queue in memory, then writes a doorbell register on the drive. The drive fetches the command, moves the data itself, writes an entry in the completion queue, and interrupts the host. That gives five places to look when a command goes missing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A queue is a list in memory that one side fills and the other empties. A doorbell register tells the drive that new work is waiting. NVMe is the standard way to talk to SSDs over PCIe.

NVMe is how modern drives talk, and their chips handle it.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Computer writes a command to a list</span></span><span><i aria-hidden="true">→</i><span class="bx">Rings the doorbell</span></span><span><i aria-hidden="true">→</i><span class="bx">Drive fetches the command</span></span><span><i aria-hidden="true">→</i><span class="bx">Drive moves the data</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Drive writes &quot;done&quot;</span></span></div><figcaption>One NVMe command.</figcaption></figure>

**Step by step**

1. The computer writes a command into a list.
2. It rings a bell: "look at the list".
3. The drive reads the command and moves the data.
4. It writes "done" into a second list.

**Example in the lab *(made up for teaching)***

A command never finishes. The first list shows it, and the bell write is missing in the trace.

</details>

#### How do SAS and NVMe differ for a tester?

**Answer.** SAS is built for storage networks: many drives behind expanders, dual paths and long cables. NVMe drives sit directly on PCIe, with many deep queues and lower latency. SAS testing needs many topologies. NVMe testing needs hot-plug, queue depth and PCIe error handling.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

SAS is serial-attached SCSI, used in storage servers. An expander works like a network switch for drives. Queue depth is how many commands can be waiting at once.

Their controllers support both, so testing covers both.

**Step by step**

1. SAS: many drives over long cables and through boxes.
2. NVMe: straight on PCIe, very fast, many lists.
3. So test many shapes for one and many lists for the other.

**Example in the lab *(made up for teaching)***

A SAS test uses 200 drives behind 4 boxes. An NVMe test uses 8 drives with 64 lists each.

</details>

#### How does RAID 5 survive a failed drive?

**Answer.** It stores the XOR of the data blocks in each stripe. The missing block is the XOR of the rest. The dangerous case is power loss between writing data and parity, which leaves them inconsistent. So test power cuts in the middle of a write, not only clean drive removal.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

XOR gives 1 when an odd number of its inputs are 1, so any one missing value can be calculated from the others. A stripe is one row of blocks across all the drives. Parity is the stored XOR.

It is a small and beautiful idea, and the danger behind it is what they test.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Drive 1: A</th><th>Drive 2: B</th><th>Drive 3: A XOR B</th></tr><tr><td>5</td><td>3</td><td class="hot">6</td></tr><tr><td>5</td><td>lost</td><td>6</td></tr><tr><td>5</td><td class="hot">5 XOR 6 = 3</td><td>6</td></tr></table></div><figcaption>Three drives. The extra block is A XOR B, so any lost one can be worked out.</figcaption></figure>

**Step by step**

1. Combine all blocks into one extra block.
2. One drive dies.
3. Combine the rest, and the lost block comes out.
4. Danger: power fails between two writes.

**Example in the lab *(made up for teaching)***

Data is 5 and 3, and the extra is 5 XOR 3 = 6. Lose the 3: 5 XOR 6 = 3.

</details>

#### The controller is missing from `lspci` on one server model.

**Answer.** Check power, reference clock and the timing of reset. Read the LTSSM state on the chip. If the link is up, it is an enumeration or BIOS question: try a rescan. If it isn't, compare reset release with link-ready time, because a slow-booting device can miss the host's scan. Test the same card in a good server.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The host scans the bus once during boot. A device has a limited time after reset to be ready. If it is late, the host decides that nothing is there, and a rescan can find it.

"Only on one server model" asks for a comparison.

**Step by step**

1. Power, clock and reset fine?
2. Is the link up?
3. Yes: the software didn't see it. Search again.
4. No: who is ready first, the server or the chip?

**Example in the lab *(made up for teaching)***

This server starts looking after 100 ms, and the chip needs 140. Newer firmware is ready in 80.

</details>

#### Pull a drive during heavy writes. What should happen, and what do you check?

**Answer.** The controller detects the loss, fails or retries outstanding commands, reports one clear event, and the other drives carry on. Then re-insert it. Check for no hang, no lost completion, correct data after rebuild, and the same behaviour over hundreds of automated cycles at random moments.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Hot-plug means removing or adding a device while the system runs. The hard part is the commands that were in progress. Random timing matters, because the bug may need one exact moment.

People really do pull out drives, so the chip must survive it.

**Step by step**

1. It notices the loss.
2. It ends the open commands.
3. It says it once and clearly.
4. The others go on.
5. Put it back and check the data.

**Example in the lab *(made up for teaching)***

The drive comes back, and one command had never been answered. The program waits for ever, and that is the bug.

</details>

#### The protocol analyzer shows a correct packet, but firmware says it never came.

**Answer.** The wire is fine, so look inside: receive buffers, error counters, address match, interrupt status. Check whether the packet was dropped for a CRC or credit reason. Then check the firmware's own path: the interrupt may have been cleared before it was handled.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The analyzer sits on the wire, so it proves only that the packet was sent. Inside, it passes the link, the buffers, an interrupt and then firmware. Each step has a counter or a flag.

The analyzer clears the wire, so half of the work is done.

**Step by step**

1. Did the chip count it as damaged?
2. Did it have room for it?
3. Was the address right?
4. Did the interrupt come?

**Example in the lab *(made up for teaching)***

The counter "dropped: no room" goes up by one each time. So the buffer is too small for this traffic.

</details>

#### A customer's first board doesn't boot with your chip, and they have a week. What do you do?

**Answer.** Ask for the schematic, rail and clock captures, and strap settings before guessing. Compare each with the reference board. Most first-board faults are power order, reset, straps or clock. Give them a short ordered checklist, agree on a daily call, and record what the data sheet should have made clearer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A reference board is the chip maker's own working design. Comparing against it finds most mistakes quickly. A strap is a pin tied high or low to choose a mode at start-up.

It tests calm help for a customer under time pressure.

**Step by step**

1. Ask for drawings and measurements.
2. Compare with the board that works.
3. Power order, reset, pins, clock.
4. A short list in the right order.

**Example in the lab *(made up for teaching)***

Their reset ends 2 ms before the clock starts. One changed capacitor gets the board running on day two.

</details>

### Advanced

#### How is a BAR sized?

**Answer.** Write all ones to it and read it back. The address bits that stay zero show the size. If the lowest writable bit is bit 20, the region is 1 MB. Restore or assign the address afterwards. A 64-bit BAR uses two registers, so both must be written.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

BAR means base address register. It holds the start address of a device's window in memory. The device hard-wires the low bits to zero, and that tells software how large the window must be.

It is a neat trick, and they like to ask for it step by step.

**Step by step**

1. Write all ones.
2. Read it back.
3. Bits that stayed 0 can't be changed.
4. They show the size.
5. Put the address back.

**Example in the lab *(made up for teaching)***

You read 0xFFF00000. The lowest 20 bits are 0, so the size is 2²⁰, or 1 MB.

</details>

#### A customer sees data corruption once a week. You can't reproduce it.

**Answer.** Treat it as the highest severity. Ask for firmware version, drive models, workload, logs and one failing pattern. Look at the size and alignment of the bad data: 512 bytes, 4 KB or one cache line each point somewhere different. Build their exact setup, and use a tool that stamps every block with its address and a sequence number.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Different layers work in different sizes: drives use 512-byte or 4 KB blocks, and CPUs use 64-byte lines. So the size of the damage hints at the layer. A stamped block shows where it came from.

Lost customer data is the worst thing for a storage company.

**Step by step**

1. Take it as urgent.
2. Collect versions, drives and logs.
3. How long is the bad part, and where does it start?
4. Copy their setup.

**Example in the lab *(made up for teaching)***

Each bad part is 4 KB long. One drive model writes in units of 4 KB, and only customers with that model report it.

</details>

#### Performance drops by half when the 17th drive is added.

**Answer.** Something is shared from drive 17 onwards. Check whether a second group of ports, lanes or a processor queue comes into use there. Move drives between port groups while keeping the count at 16. If the drop follows the group, it is hardware or mapping. If it follows the count, it is firmware or queue limits.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A sudden step at an exact number suggests a limit or a shared resource. 16 is a natural group size in hardware. Keeping the count fixed while changing the group separates the two ideas.

The number itself is a clue: what is shared by 16?

**Step by step**

1. 16 are fine and 17 aren't.
2. What starts with the 17th?
3. Move drives and keep the number at 16.
4. Does the drop follow a group?

**Example in the lab *(made up for teaching)***

Drives 17 to 32 share one narrower path. Spreading the drives over both halves helps.

</details>

#### Live coding (C): find a capability in PCI configuration space.

**Answer.** Follow the list from offset 0x34. The point the interviewer wants is the guard: a broken device can make a list that loops for ever. Also mention that the low two bits of each pointer are reserved, and that you should check the "capabilities list" bit in the status register first.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A capability is a block of registers for one feature, with an ID and a pointer to the next. The bit mask `0xFC` clears the two reserved bits. The guard limits the number of steps.

The list is easy to follow, and the trap is a list with no end.

**Step by step**

1. Start at 0x34.
2. Read the item's number.
3. Is it the one? Done.
4. No? Go to the next.
5. Count, and stop after 48.

**Example in the lab *(made up for teaching)***

A broken device points from 0x50 back to 0x40. Without the count, the program never ends.

**Show the code**

```c
#include <assert.h>
#include <stdint.h>

/* Returns the offset of capability `id`, or 0 if it isn't there. */
static uint8_t find_cap(const uint8_t cfg[256], uint8_t id) {
    if (!(cfg[0x06] & 0x10)) return 0;               /* no capability list */
    uint8_t pos = cfg[0x34] & 0xFC;
    for (int guard = 0; pos >= 0x40 && guard < 48; guard++) {
        if (cfg[pos] == id) return pos;
        pos = cfg[pos + 1] & 0xFC;
    }
    return 0;
}

int main(void) {
    uint8_t cfg[256] = {0};
    cfg[0x06] = 0x10; cfg[0x34] = 0x40;
    cfg[0x40] = 0x01; cfg[0x41] = 0x70;              /* power management */
    cfg[0x70] = 0x10; cfg[0x71] = 0x40;              /* PCI Express, then loops back */
    assert(find_cap(cfg, 0x10) == 0x70);
    assert(find_cap(cfg, 0x05) == 0);                /* absent, and doesn't hang */
    return 0;
}
```

The 48 is the most entries that fit: 192 bytes from 0x40 up, at four bytes each.

</details>

## Behavioral questions

The ones Broadcom is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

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

### Tell me about the protocol you know most deeply.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Expect detailed follow-ups on link training. Stay with what you have done yourself.

**How to build your answer**

1. Choose one that you really know.
2. Say in a sentence what it does.
3. Say what you did with it.
4. Tell of one problem you solved.
5. Say where your knowledge ends.

**Example *(a made-up person, so don't use it as your own)***

"The one I know best is I2C. I have connected about ten sensors with it. Once the bus stayed blocked after a crash, and I learned to send nine clocks to free it. I haven't written a controller myself."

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

### Tell me about handling several urgent things at once.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Rank by damage and by who is blocked. Telling people what will wait is part of the answer.

**How to build your answer**

1. Say what came at once.
2. Say how you ranked it.
3. Say whom you told to wait.
4. Say how it ended.

**Example *(a made-up person, so don't use it as your own)***

"In one morning a customer was stuck, a report was due and a machine broke. The customer came first, because their work had stopped. I told the others when I would start on theirs. The report was four hours late, and that was fine, because they knew."

</details>

### Tell me about something technical you explained in writing.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Start with who the reader was and what they needed to do. What you left out matters too.

**How to build your answer**

1. Say who the reader was.
2. Say what they had to do.
3. Say what you left out.
4. Say how you knew that it worked.

**Example *(a made-up person, so don't use it as your own)***

"Our sales people had to explain a new sensor. I wrote one page with three questions that customers ask. I left out how it works inside. One of them told me that a customer had understood it on the first call."

**How each company may ask it**

- **Broadcom:** Explaining something technical in writing
- **Apple:** Writing for others

</details>

## Questions to ask them

- What is the split between writing firmware, running tests and customer support?
- How many host, drive and cable combinations do you test, and how do you choose them?
- How early does validation get the design on emulation?
- Which kind of bug has been the hardest to catch before customers do?
- Which PCIe generation will this person work on first?
