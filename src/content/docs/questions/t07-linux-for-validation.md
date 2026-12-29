---
title: "T07 questions \u2014 Linux"
description: "34 interview questions on linux, with answers."
sidebar:
  label: "T07 Linux"
  order: 7
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**34 questions**, from the basics up. 9 of the 21 jobs ask for this topic. Study guide: [T07 — Linux for validation](../../topics/t07-linux-for-validation/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is Linux, and why is it used in the lab?

**Answer.** Linux is a free operating system. It is used in servers and labs because you can see and control almost everything about the hardware.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Most data center chips are tested in Linux machines, so its tools are your first view of the chip.

**Step by step**

1. The kernel controls hardware through drivers.
2. Commands show what the kernel sees.
3. Scripts join commands into automatic tests.

**Example in the lab *(made up for teaching)***

A new card is plugged in. One command shows whether the machine found it, and another shows why the driver didn't start.

</details>

### What is a terminal, or shell?

**Answer.** A shell is a program where you type commands as text and see their output. Bash is the most common one.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Typed commands can be saved in a script and repeated exactly, also on a machine far away.

**Step by step**

1. Type a command, such as `ls` to list files.
2. The shell runs it and prints the result.
3. A pipe, `|`, sends the result into another command.

**Example in the lab *(made up for teaching)***

`dmesg | grep -i error` prints only the kernel messages that contain "error". That turns thousands of lines into five.

</details>

### What does lspci do?

**Answer.** `lspci` lists the PCIe devices that the computer has found.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It answers the first question about any card: does the machine see it at all?

**Step by step**

1. Run `lspci` and look for the card's name or number.
2. `lspci -vvv` adds details such as link speed and width.
3. If the card isn't listed, look at hardware and link problems before software.

**Example in the lab *(made up for teaching)***

The card is missing from the list. The driver can't be the reason, so the engineer checks power and seating first and finds a loose power cable.

</details>

### What is dmesg?

**Answer.** `dmesg` prints the kernel's messages: what hardware was found, which drivers started and what went wrong.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

When hardware misbehaves, the kernel usually notices first and writes it here.

**Step by step**

1. Reproduce the problem.
2. Run `dmesg` and read the last lines.
3. Look for the device's name and words such as error, timeout or reset.
4. Note the time of the first bad message.

**Example in the lab *(made up for teaching)***

A GPU stops working. `dmesg` shows a link error two seconds before the first driver error, so the link failed first.

</details>

### What is the kernel, and what is user space?

**Answer.** The kernel is the core of the operating system and controls the hardware. User space is where normal programs run.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A crash in a normal program stops that program. A crash in the kernel can stop the whole machine. Knowing which one failed narrows the search.

**Step by step**

1. A program can't touch hardware directly.
2. It asks the kernel through a system call.
3. The kernel's driver does the work and returns the result.

**Example in the lab *(made up for teaching)***

A test program crashes, but the machine keeps running. The fault is likely in the program. If the machine had frozen, the driver or the hardware would be suspect.

</details>

### What is a shell script?

**Answer.** A shell script is a text file of commands that the shell runs in order.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It makes a test repeatable and lets it run at night without you.

**Step by step**

1. Put the commands in a file.
2. Add a loop to repeat them and checks to stop on errors.
3. Save the output to a log.

**Example in the lab *(made up for teaching)***

A script reboots a machine 200 times and records whether the card appears each time. In the morning the log shows 3 misses.

</details>

### What is a BIOS or UEFI?

**Answer.** It is the firmware on a computer's main board that starts the machine before the operating system. UEFI is the modern version.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It sets up memory and finds PCIe cards. If it misses a card, Linux may never see it.

**Step by step**

1. Power on, and the CPU runs the firmware.
2. It sets up memory and scans for devices.
3. It loads the operating system and hands over.

**Example in the lab *(made up for teaching)***

A card works in one server model and not in another. A BIOS update for the second model fixes it, because the old one gave up too early.

</details>

### What are UEFI, ACPI and the BMC?

**Answer.** UEFI is the firmware that starts the machine. ACPI is the description of the hardware that it hands to the OS. The BMC is a separate always-on controller for power, sensors, logs and remote access.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

UEFI replaced the older BIOS, though people still say BIOS. ACPI is a set of tables. BMC stands for baseboard management controller, and it works even when the main CPU is off.

These three names come up in every server problem.

**Step by step**

1. UEFI starts the machine.
2. ACPI tells the system what hardware there is.
3. The BMC watches everything and works when the rest is off.

**Example in the lab *(made up for teaching)***

A server is dead at a site far away. The engineer logs in to its BMC, reads "power supply 2 failed" and turns it on again.

</details>

### What have you done with Linux in the lab?

**Answer.** Name real tasks, not a list of commands. Use one debug case where the kernel log, `lspci` or a Bash script gave the key evidence. If the driver team owned everything below user space, say that, and say how you worked with them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A command list shows memory, and a story shows skill. The useful shape is: what you saw, which command gave the key evidence, what it ruled out, and what happened next.

A short true story is worth more than a list of commands.

**Step by step**

1. What was wrong?
2. Which command showed it?
3. What did it rule out?
4. What happened then?

**Example in the lab *(made up for teaching)***

A made-up answer in the right shape: "The card vanished under load. `dmesg` showed the link failing first, so we stopped looking at the driver and found a power dip."

</details>

### Which `lspci` line shows the current speed?

**Answer.** `LnkSta`.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`LnkCap` is what the port can do, and `LnkSta` is what it is doing now.

It is the fastest check for a slow card.

**Step by step**

1. Run `lspci -vvv` for the card.
2. Read LnkCap: possible.
3. Read LnkSta: now.
4. Compare.

**Example in the lab *(made up for teaching)***

LnkCap says 32GT/s x16, and LnkSta says 16GT/s x8. The card has a quarter of its bandwidth.

</details>

### What stays powered during a warm reboot?

**Answer.** The main rails, so the chip can keep old state.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

That is why a cold boot can fix something that a reboot doesn't.

It explains why turning it off and on again really can help.

**Step by step**

1. Reboot: the system restarts, and the chip keeps power.
2. Power off: every bit is lost.
3. A fresh start hides leftover state.

**Example in the lab *(made up for teaching)***

A card works after unplugging the server and not after a reboot. The bug is in how it handles reset.

</details>

### What can you still reach when the host OS is dead?

**Answer.** The BMC.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is a separate small computer with its own power and network.

It is often the only witness after a hard crash.

**Step by step**

1. It has its own processor and power.
2. It records temperature, voltage and events.
3. You reach it over the network.

**Example in the lab *(made up for teaching)***

The host is frozen. The BMC log says that CPU temperature reached 105 °C one minute before.

</details>

### Why might a Gen5 card correctly run at Gen4?

**Answer.** The slot or port above it supports only Gen4.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Both ends must support a speed before the link can use it.

Not every slower link is a fault.

**Step by step**

1. Read what the card can do.
2. Read what the slot can do.
3. The lower one wins.

**Example in the lab *(made up for teaching)***

A Gen5 card shows Gen4. The server manual says that the slot is Gen4, so there is no bug to file.

</details>

## Medium

### What happens between pressing the power button and a login prompt?

**Answer.** The BMC or power logic brings up the rails. Firmware starts the CPU, trains memory, assigns PCIe resources and picks a boot device. The boot loader loads the kernel, which scans buses and starts drivers. Then services start. At each stage, say what you would look at if it stopped there.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each stage starts the next: power, firmware (UEFI/BIOS), boot loader, kernel, services. Memory training must finish before most software can run. Knowing the order tells you which log to read.

When a machine doesn't start, the last stage that you saw tells you where to look.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Power</span></span><span><i aria-hidden="true">→</i><span class="bx">Firmware (UEFI)</span></span><span><i aria-hidden="true">→</i><span class="bx">Boot loader</span></span><span><i aria-hidden="true">→</i><span class="bx">Kernel</span></span><span><i aria-hidden="true">→</i><span class="bx">Services</span></span><span><i aria-hidden="true">→</i><span class="bx">Login</span></span></div><figcaption>Starting a Linux machine. The last stage you see tells you where to look.</figcaption></figure>

**Step by step**

1. Lights and fans: power.
2. Logo or POST codes: firmware.
3. Boot menu: boot loader.
4. Kernel messages: kernel.
5. Login: services.

**Example in the lab *(made up for teaching)***

The screen shows a memory code for ten minutes. The machine never reached Linux, so its logs can't help, and the memory is checked.

</details>

### What is the difference between sysfs, procfs and debugfs?

**Answer.** sysfs shows devices and drivers with one value per file, and tools may rely on it. procfs shows processes and general state. debugfs is for developers, needs root and can change at any time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

All three look like files but are made by the kernel when you read them. For example, a PCIe device's current link speed is a small file under `/sys/bus/pci/devices/`.

Knowing where to look saves writing a tool for something that is already there.

**Step by step**

1. Hardware facts: `/sys`.
2. Processes and memory use: `/proc`.
3. Extra details from driver authors: `/sys/kernel/debug`.

**Example in the lab *(made up for teaching)***

`cat /sys/bus/pci/devices/0000:3b:00.0/current_link_speed` prints "32.0 GT/s PCIe" with no extra software.

</details>

### How does Linux match a driver to a PCIe device?

**Answer.** By comparing the vendor and device ID (and sometimes the class) with each driver's table, then calling `probe()`. You can bind, unbind and add an ID through sysfs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every PCIe device carries ID numbers. A driver lists the IDs it supports, and the kernel compares them. `probe()` is the driver function that sets up the device it was given.

It explains why a card can be visible and still unused.

**Step by step**

1. The kernel reads the card's ID.
2. It looks for a driver that lists it.
3. It calls that driver's `probe()`.
4. If `probe()` succeeds, the driver owns the card.

**Example in the lab *(made up for teaching)***

A new card version has a new ID. No driver knows it, so nothing happens until the ID is added.

</details>

### Why do devices use DMA and MSI?

**Answer.** DMA moves data without the CPU copying each word. MSI signals completion with a memory write, so no separate interrupt wire is needed, and MSI-X gives many vectors, for example one per queue. Because the interrupt is also a write, it can't pass the data written before it on the same path.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

MSI stands for message signalled interrupt. An older design used separate wires, so an interrupt could arrive before the data was in memory. Sending it as a write on the same path solves that.

Almost every fast device works this way, so it helps with many problems.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Driver gives an address</span></span><span><i aria-hidden="true">→</i><span class="bx">Device writes to memory</span></span><span><i aria-hidden="true">→</i><span class="bx">Device sends an interrupt</span></span><span><i aria-hidden="true">→</i><span class="bx">CPU reads the data</span></span></div><figcaption>A device moves data by itself (DMA).</figcaption></figure>

**Step by step**

1. The driver tells the device where to put data.
2. The device writes it straight to memory.
3. It then sends an interrupt as one more write.
4. The CPU finds the data ready.

**Example in the lab *(made up for teaching)***

A disk moves 7 GB each second, and the CPU is 3% busy. If the CPU copied each piece, it would do nothing else.

</details>

### What does an IOMMU do, and how can it affect a test?

**Answer.** It translates device addresses and blocks access outside what was mapped. It catches bad DMA that would silently corrupt memory. It can also cost performance, so record whether it is on.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

IOMMU means a memory management unit for I/O. Without it, a device can write to any physical address. With it, each device sees only the memory the driver mapped for it.

It can be the reason for a slow test, or the reason why a bug is seen at all.

**Step by step**

1. The device uses an address.
2. The IOMMU checks its list.
3. Allowed: the access goes through.
4. Not allowed: it is stopped and logged.

**Example in the lab *(made up for teaching)***

A test is 6% slower on one server. The IOMMU is on there and off on the other.

</details>

### What is the difference between a warm reboot, a cold boot and a function-level reset?

**Answer.** A cold boot removes power and clears almost everything. A warm reboot resets the system but keeps power on. A function-level reset resets one PCIe function and leaves the link up. A bug that appears after only one of them tells you which state wasn't cleared.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Reset types differ in what they clear. State that survives a reset can upset the next start. Comparing them is a quick way to find a block that isn't being reset.

Which reset cures the problem is a clue to where the bad state lives.

**Step by step**

1. Function reset: one card function.
2. Warm reboot: the system, with power on.
3. Cold boot: everything.
4. Use the smallest one that cures it as evidence.

**Example in the lab *(made up for teaching)***

A card is cured only by a cold boot. So its bad state survives a reset and disappears only without power.

</details>

### Why can a pipeline hide a failing test?

**Answer.** A pipe returns the exit code of its last command. With `run_test | tee log`, `tee` succeeds and so the line succeeds. `set -o pipefail` or `${PIPESTATUS[0]}` fixes it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every Linux command ends with an exit code: 0 for success, anything else for failure. Automation relies on that number. A pipe connects commands, and by default only the last one's code is reported.

It is a silent way to report success for a test that failed.

**Step by step**

1. `run_test` fails and gives code 1.
2. `tee` writes the log and gives code 0.
3. The line's result is 0, so it looks fine.
4. `pipefail` keeps the 1.

**Example in the lab *(made up for teaching)***

A nightly job is green for a week, and the logs are full of errors. One line at the top of the script fixes the reporting.

</details>

### The card is in `lspci`, but the driver doesn't load.

**Answer.** Check `lspci -k` and the kernel log. If `probe()` was never called, look at the ID table and whether the module exists for this kernel. If it was called and failed, the log usually says why: no BAR space, firmware file missing, timeout waiting for the chip. For a timeout, read a known ID register. All ones means that the device isn't answering.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`lspci` lists what is on the bus, and `lspci -k` also shows the driver. A BAR is the address window a device needs. Reading all ones (`0xffffffff`) is what the host sees when nothing answers.

The log usually holds the answer, so this checks that you look there first.

**Step by step**

1. Is there a driver for this ID?
2. Was `probe()` called?
3. What did it say?
4. If it waited for the chip, does the chip answer at all?

**Example in the lab *(made up for teaching)***

The log says "firmware file not found". The file wasn't copied to the new machine, and the hardware is fine.

</details>

### Same card, two servers, different PCIe bandwidth.

**Answer.** Compare link speed and width at both ends, the slot's wiring in the server manual, NUMA node, maximum payload and read request size, IOMMU setting, CPU power policy, and BIOS version. Then swap cards. If the difference stays with the server, change one setting at a time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bandwidth is speed times width, less overhead. NUMA means that memory and slots belong to a particular CPU socket, and crossing to the other is slower. Payload size decides how much overhead each packet carries.

It checks an orderly comparison and not a lucky guess.

**Step by step**

1. Speed and width first.
2. Then which CPU the slot belongs to.
3. Then settings.
4. Swap the cards.
5. Change one thing at a time.

**Example in the lab *(made up for teaching)***

Both links show Gen5 x16. In the slower server, the test runs on CPU 0 and the slot belongs to CPU 1.

</details>

### Live coding: list devices with errors, worst first.

**Answer.** This pipeline filters the error lines, pulls out device and severity, sorts them so equal lines touch, then counts and ranks. Say what would break it: messages with another format, lines cut in the middle, and rate-limited logging, which makes counts too low. The per-device AER counters in sysfs are better for totals.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is text parsing plus counting: pull out the device and error type, count them, sort the totals. Rate limiting is when the kernel deliberately drops repeated messages.

It is a small daily task, and naming its limits shows experience.

**Step by step**

1. Keep only error lines.
2. Take out the device and the type.
3. Sort, so equal ones are together.
4. Count, then sort by count.

**Example in the lab *(made up for teaching)***

The sample log gives 2 for one device and 1 for another. The first number is the count, so the worst is on top.

**Show the code**

```bash
grep 'PCIe Bus Error' sample.log |
    sed -E 's/.* ([0-9a-f]{4}:[0-9a-f]{2}:[0-9a-f]{2}\.[0-7]): .*severity=([A-Za-z]+).*/\1 \2/' |
    sort | uniq -c | sort -rn
```

</details>

### A register read returns `0xffffffff`. What do you suspect?

**Answer.** The device isn't answering: link down, hung or no power.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

When nobody replies, the host fills the answer with ones.

All ones is a message: nobody is home.

**Step by step**

1. The host asks.
2. No answer comes.
3. The host fills in ones.
4. So check link and power, not the register.

**Example in the lab *(made up for teaching)***

Every register of a card reads 0xffffffff. The link is down, so the values mean nothing.

</details>

### Which command shows the kernel log of the previous boot?

**Answer.** `journalctl -k -b -1`, if the journal is stored on disk.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`-k` means kernel messages, and `-b -1` means one boot ago.

After a crash, the messages you need belong to the boot before this one.

**Step by step**

1. `-k`: kernel only.
2. `-b -1`: the previous boot.
3. Read the end first.

**Example in the lab *(made up for teaching)***

The machine restarted at night. The last line of the previous boot is a machine-check error from the memory.

</details>

### A device is listed but has no driver. Name two causes.

**Answer.** Its ID isn't in any driver's table, or `probe()` failed. A missing module also counts.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The device needs a driver that claims it and then starts without an error.

It separates "nobody knows this card" from "someone tried and failed".

**Step by step**

1. `lspci -k` shows no driver.
2. Does any driver list this ID?
3. If yes, read its error in `dmesg`.

**Example in the lab *(made up for teaching)***

The driver is present, and its log says "timeout waiting for ready". So look at the card.

</details>

### Why use `set -o pipefail`?

**Answer.** So a failure early in a pipe isn't hidden by a later success.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

By default, a pipe reports only the exit code of its last command.

It stops failed tests from being reported as passed.

**Step by step**

1. Without it, only the last command counts.
2. With it, any failure counts.

**Example in the lab *(made up for teaching)***

`test.sh | tee out.txt` failed for a month without anyone knowing.

</details>

### Who fixes a correctable PCIe error?

**Answer.** The hardware. Software only logs it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The link resends the packet, so no data is lost.

"Corrected" sounds safe, and yet it is an early warning.

**Step by step**

1. A packet arrives damaged.
2. The hardware asks for it again.
3. The second copy is good.
4. A counter goes up.

**Example in the lab *(made up for teaching)***

Tests pass, and the counter goes from 2 to 900 a day after a move. A connector was not fully in.

</details>

## Advanced

### The card is missing from `lspci` after a warm reboot but present after a cold one. What next?

**Answer.** Measure how often it happens, check whether the link is up at the port above, then try a rescan. Power stays on in a warm reboot, so leftover state in the card is a leading suspect.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Enumeration is when firmware or the kernel scans for devices. A device that isn't ready at that moment is missed. PERST# is the PCIe reset signal, and it may not clear everything inside the chip.

It is a real and common problem, and it has several layers to peel.

**Step by step**

1. How often?
2. Is the link up?
3. Does a rescan find it?
4. What stays alive in a warm reboot?
5. Measure reset and clock.
6. Prove it.

**Example in the lab *(made up for teaching)***

6 of 50 warm reboots fail and no cold ones. A rescan 5 seconds later finds the card, so it was only too slow to wake.

**Longer answer for the interview**

1. **Measure the rate:** 50 warm and 50 cold cycles. Does it need a workload first?
2. **Look at the port above the card.** Is the link up? If it is up, enumeration or the card's firmware is the problem. If it is down, the problem is physical or training.
3. **Try a rescan** (`echo 1 > /sys/bus/pci/rescan`). If the card appears, it was just late: it wasn't ready when the BIOS looked.
4. **Think about what differs.** Power stays on in a warm reboot, so the chip keeps state that PERST# doesn't clear. Suspects are firmware that hangs on a second start, a reset that is too short or not connected to some block, and a PLL that doesn't relock.
5. **Measure** PERST#, reference clock and rails on a scope, for a good and a bad cycle. Use the UART or JTAG to see where the card's firmware stopped.
6. **Prove it:** clear the suspected state by hand before a warm reboot and show that the failure goes away.

</details>

### `dmesg` is filling with correctable PCIe errors, but the tests pass. Do you ship?

**Answer.** Not yet. Count errors per hour and per device, and note the error type. Swap card and slot to see what they follow. Check whether the rate changes with temperature and speed. A few per day may be within the bit error rate; thousands per hour means no margin, and replays also cost bandwidth. Don't silence the log to make it go away.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

PCIe checks every packet with a CRC and resends a bad one, which is a correctable error. Data is safe, but many errors mean the signal is close to failing. AER is the feature that reports them.

It asks where you draw the line between normal and dangerous.

**Step by step**

1. Count per hour.
2. Which card, which slot?
3. Does heat change it?
4. Compare with the expected error rate.
5. Decide with numbers.

**Example in the lab *(made up for teaching)***

One slot gives 4,000 an hour and the others 2 a day. A better seated riser brings it down to 1 a day.

</details>

### The server hangs under load, and the log shows nothing.

**Answer.** The log probably never reached the disk. Set up a serial console logged from another machine, turn on pstore, and read the BMC event log for power, thermal or machine-check events. Then ask what still answers: ping, the BMC, JTAG on the card. That separates "the host died" from "the card hung and the host is waiting".

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A crash can happen before the last messages are written to disk. A serial console sends them out as they are printed. pstore keeps them in memory that survives a reboot.

No evidence is the hardest case, so you must create a way to get some.

**Step by step**

1. Send messages to another machine while they happen.
2. Keep a copy in memory that survives.
3. Ask the BMC.
4. See what still answers.

**Example in the lab *(made up for teaching)***

The serial line shows a last message about the card, 3 seconds before silence. The disk log had stopped 10 seconds earlier.

</details>

### You need 5,000 reboot cycles over a weekend. How do you build it?

**Answer.** Control power from outside the server, record one row to disk on every boot, and set a time limit for a machine that doesn't come back. Stop after several failures in a row and keep the state.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A hung machine can't run your script, so the control must sit outside it. AER counts are PCIe error counters. The rule of three says zero failures in N runs puts the rate below about 3/N.

It tests whether you plan for the failure and not only for success.

**Step by step**

1. Control power from another machine.
2. Write each result to disk at once.
3. Wait with a time limit.
4. Save evidence, then restart.
5. Stop if it keeps failing.

**Example in the lab *(made up for teaching)***

At cycle 1,912 the machine doesn't return. The controller saves the console text, cycles the power and goes on, so Monday brings 5,000 results and one good clue.

**Longer answer for the interview**

Control power from outside, through the BMC or a switched outlet, because a hung host can't reboot itself. On each boot, a service records boot ID, time, device present, link speed and width, and AER counts, and writes the row to disk before the next cycle. Use a time limit for "did not come back", then save the console and power-cycle. Stop after several failures in a row and keep the state for debug. By the rule of three, 5,000 clean cycles support a failure rate below about 0.06% at 95% confidence.

</details>

### How would you tell a BIOS problem from a card problem?

**Answer.** Look for evidence before the OS loads: does the UEFI shell or BIOS menu list the card? Try the same card with another BIOS version and in another server model, and a different card in this server. Compare the resources given to the card in good and bad boots. If only one BIOS version fails, take the first difference in its log to the BIOS team.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

BIOS finds the card, trains the link and assigns addresses before the OS exists. If the card is already missing there, the OS driver isn't the cause.

Two teams will each say that it isn't theirs, so evidence decides.

**Step by step**

1. Look before Linux starts.
2. Same card, other BIOS.
3. Same BIOS, other card.
4. Compare logs of a good and a bad boot.

**Example in the lab *(made up for teaching)***

With BIOS 2.1 the card is missing, and with 2.0 it is there. The 2.1 log shows a shorter wait, so the BIOS team gets that line.

</details>

### Which UEFI phase sets up permanent memory?

**Answer.** PEI.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

PEI means pre-EFI initialization. Before it, only a small temporary memory exists.

It tells you what the firmware was doing when it stopped.

**Step by step**

1. SEC starts.
2. PEI brings up memory.
3. DXE loads drivers.
4. Then the boot device is chosen.

**Example in the lab *(made up for teaching)***

A code from the PEI phase stays on the display. The memory modules are checked first.

</details>
