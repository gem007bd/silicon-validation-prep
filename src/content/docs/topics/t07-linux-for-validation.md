---
title: "T07 \u2014 Linux for validation"
description: "Shell scripting, kernel logs, device drivers, sysfs/debugfs, lspci, command-line tools, servers & platform firmware (BIOS, UEFI, ACPI, BMC)"
sidebar:
  label: "T07 Linux for validation"
  order: 7
---

:::note[What this guide covers]
Shell scripting, kernel logs, device drivers, sysfs/debugfs, lspci, command-line tools, servers & platform firmware (BIOS, UEFI, ACPI, BMC)

Practice with the [T07 interview questions](../../questions/t07-linux-for-validation/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 hours in all.** First sitting: sections 1 to 3. Second: exercise 1 and the theory questions. Third: the scenarios and exercise 2.

1. **Everything looks like a file.** Devices, drivers and settings appear under `/sys`, `/proc` and `/dev`.
2. **First three commands when a card misbehaves:** `lspci -vvv`, `dmesg`, `cat /proc/cmdline`.
3. **`LnkCap` is what the port supports. `LnkSta` is what you have now.** Compare the two.
4. **No device in `lspci`** is a hardware, link or firmware problem. **Device but no driver** is a software problem.
5. **`journalctl -k -b -1`** shows the kernel log from the boot before this one, if logs are kept on disk.
6. **AER** logs PCIe errors as correctable, non-fatal or fatal ([kernel docs](https://docs.kernel.org/PCI/pcieaer-howto.html)).
7. **Remove and rescan** makes Linux look for a PCIe device again without a reboot.
8. **A warm reboot doesn't remove power.** Many "only after reboot" bugs live in that difference.
9. **BIOS/UEFI starts the machine, ACPI describes it, the BMC manages it even when it is off.**
10. **Bash scripts:** start with `set -euo pipefail`, quote variables, and check the exit code.

## 2. Why it matters

**6 of 21 jobs name Linux or the command line:** NVIDIA #1, Apple #7 and #8, NXP #14, Etched #16 and Annapurna #21.

| What the posting asks | Jobs |
|---|---|
| Linux for admin and system testing | NVIDIA #1 |
| Shell scripting | NXP #14, SambaNova #18 (Python or bash) |
| Linux development and debug | Etched #16 |
| BIOS, UEFI, ACPI, BMC | Etched #16 (preferred), Annapurna #21 |
| Servers, storage or networking equipment | Broadcom #12, Astera Labs #15, Annapurna #21 |

(Counted from short summaries of [the 21 jobs](../../jobs/).)

## 3. Core concepts

### 3.0 The basics in plain words

- **The kernel** is the program that owns the hardware. Ordinary programs ask it for access.
- **User space** is where ordinary programs run. They can crash without taking the machine down.
- **A driver** is kernel code that knows one kind of device. A **module** is a driver that can be loaded and removed while running.
- **A shell** (Bash) reads commands. A **pipe** (`|`) feeds one command's output to the next.
- **An exit code** is a number each program returns. 0 means success, and anything else means a problem.
- **Root** is the administrator. Some register details in `lspci` are hidden without it.

### 3.1 The path from your test to the chip

```
 test program ── open/read/ioctl ──> /dev/mygpu0            user space
 ─────────────────────────────────────────────────────────────────────
 driver ── registers (BAR) ──> PCIe core ──> root port       kernel
 ─────────────────────────────────────────────────────────────────────
 PCIe link ──> endpoint ──> your chip                        hardware
```

Debug from the bottom up: is the link up, is the device listed, is a driver bound, does the device file exist, does the program work?

:::tip[Example: "The test can't open the device"]
A test fails with "No such file or directory" for `/dev/accel0`. The engineer starts from the bottom: `lspci` lists the card, so the link is up and the device was enumerated. `lspci -k` shows no driver in use. `dmesg` explains why: the driver's `probe()` failed because firmware was missing. Copying the firmware file and reloading the driver creates `/dev/accel0`, and the test runs.

```mermaid
flowchart TD
  L{"Link up?"} -- yes --> E{"Listed in lspci?"}
  E -- yes --> D{"Driver bound?<br/>lspci -k"}
  D -- no --> DM["dmesg: probe failed,<br/>firmware missing"]
  D -- yes --> F{"Device file exists?"}
  F -- yes --> P["Run the program"]
```
:::

### 3.2 Where to look

| Place | What it holds | Example |
|---|---|---|
| `/sys` (sysfs) | One tidy value per file, for devices and drivers | `/sys/bus/pci/devices/0000:3b:00.0/current_link_speed` |
| `/proc` | Processes and general system state | `/proc/interrupts`, `/proc/cmdline` |
| `/sys/kernel/debug` (debugfs) | Free-form driver internals, root only, can change any time | A driver's queue dump |
| `/dev` | Device files that programs open | `/dev/nvme0` |
| Kernel log | Messages from kernel and drivers | `dmesg -T`, `journalctl -k` |

Use sysfs in scripts. Don't build a tool that depends on debugfs without the driver team's agreement.

:::tip[Example: Finding the link speed without a special tool]
A card seems slow. Instead of installing a vendor tool, the engineer reads two files in sysfs: `current_link_speed` says 8.0 GT/s and `max_link_speed` says 32.0 GT/s. The link trained at Gen3, not Gen5. `/proc/interrupts` also shows the card's interrupts all landing on CPU 0, which explains some of the lost throughput too.

```mermaid
flowchart LR
  Q["Why is the card slow?"] --> S["/sys/bus/pci/devices/.../<br/>current_link_speed = 8 GT/s<br/>max_link_speed = 32 GT/s"]
  Q --> P["/proc/interrupts<br/>all on CPU 0"]
  Q --> D["/sys/kernel/debug<br/>driver's own counters"]
```
:::

### 3.3 Reading `lspci`

An address such as `0000:3b:00.0` is domain, bus, device, function.

| Command | Use |
|---|---|
| `lspci -nn` | List devices with vendor and device IDs |
| `lspci -tv` | Show the tree: which port each device sits behind |
| `lspci -k -s 3b:00.0` | Which driver is in use |
| `sudo lspci -vvv -s 3b:00.0` | Full detail, including link and error status |

An illustrative example of the lines that matter:

```
LnkCap: Port #0, Speed 32GT/s, Width x16
LnkSta: Speed 8GT/s (downgraded), Width x16
CESta:  RxErr+ BadTLP- BadDLLP+ ...          <- correctable error bits that are set
```

- **Speed is agreed by two ends,** so check the port above the device too. A Gen4 slot makes a Gen5 card look "downgraded" with nothing wrong.
- **Idle devices may lower the speed to save power.** Read it again under load.
- **All ones (`0xffffffff`) from a register read** usually means that the device didn't answer.

:::tip[Example: Width dropped, and lspci says so]
A GPU passes its tests but runs at half the expected bandwidth. `sudo lspci -vvv -s 3b:00.0` shows `LnkCap: Speed 32GT/s, Width x16` but `LnkSta: Speed 32GT/s, Width x8 (downgraded)`. Half the lanes didn't train. Reseating the card doesn't help, but moving it to another slot does, so the first slot or its riser has a bad lane.

```mermaid
flowchart LR
  A["lspci -vvv -s 3b:00.0"] --> C["LnkCap:<br/>32 GT/s, x16"]
  A --> S["LnkSta:<br/>32 GT/s, x8 (downgraded)"]
  C --> CMP{"Same?"}
  S --> CMP
  CMP -- no --> BAD["Lanes lost:<br/>check slot, riser, seating"]
```
:::

### 3.4 How a driver gets its device

1. Firmware and the kernel scan the bus and read each vendor and device ID.
2. The kernel compares the ID with the table inside each driver.
3. On a match it calls the driver's `probe()` function.
4. `probe()` enables the device, maps its registers, sets up interrupts and DMA, and creates the device file.
5. If `probe()` fails, the device stays in `lspci` with no "driver in use", and the reason is in the kernel log.

You can do these steps by hand through sysfs ([kernel ABI](https://kernel.org/doc/Documentation/ABI/testing/sysfs-bus-pci)):

```bash
dev=0000:3b:00.0
echo "$dev" | sudo tee /sys/bus/pci/drivers/mygpu/unbind       # detach the driver
echo "$dev" | sudo tee /sys/bus/pci/drivers/mygpu/bind         # attach it again
echo 1 | sudo tee "/sys/bus/pci/devices/$dev/remove"           # hot-remove from Linux
echo 1 | sudo tee /sys/bus/pci/rescan                          # look for devices again
```

Do this only on a lab machine. Never remove the device that holds your disk or network. I did not run these four commands, because they need a spare device.

:::tip[Example: A new device ID that no driver claims]
A new stepping of a chip has a new device ID. `lspci -nn` lists it, but no driver binds. The driver's ID table only lists the old ID, so the kernel never calls `probe()`. Adding the new ID (or writing it to the driver's `new_id` file in sysfs for a quick test) binds the driver, and the device file appears.

```mermaid
sequenceDiagram
  participant K as Kernel
  participant D as Driver ID table
  participant P as probe()
  K->>K: scan bus, read vendor and device ID
  K->>D: is this ID in your table?
  D-->>K: no (only the old stepping's ID)
  Note over K,D: Add the new ID to the table
  K->>P: match, call probe()
  P->>P: map registers, set up IRQ and DMA, create /dev node
```
:::

### 3.5 Kernel logs that survive

`dmesg` is lost at power-off, and a hang may stop the last lines from being saved. Options, from easiest:

- **Persistent journal:** `journalctl -k -b -1` for the previous boot.
- **Serial console:** log it from another machine. It is the best choice for hangs.
- **pstore/ramoops:** the kernel writes a panic to memory that survives a reboot, and you read it from the pstore filesystem ([kernel docs](https://www.kernel.org/doc/html/v6.11/admin-guide/ramoops.html)).
- **BMC event log and serial-over-LAN:** work even when the host is dead.

For more driver detail, turn on its debug messages: `echo 'module mygpu +p' | sudo tee /proc/dynamic_debug/control` ([dynamic debug](https://docs.kernel.org/7.3/admin-guide/dynamic-debug-howto.html)). It needs a kernel built with that feature.

:::tip[Example: Catching the last words before a hang]
A server hangs during a stress test, and after a reboot `dmesg` has nothing useful. The engineer connects a serial console to a second machine and logs everything. On the next hang, the last lines show an AER fatal error on one PCIe port, a few milliseconds before the system stopped. The journal on disk never had the chance to save them.

```mermaid
flowchart LR
  H["System hangs"] --> J["journalctl -k -b -1<br/>may miss the last lines"]
  H --> SC["Serial console on<br/>another machine:<br/>best for hangs"]
  H --> PS["pstore / ramoops:<br/>saved in RAM across reboot"]
  SC --> LAST["Last lines: AER fatal error"]
```
:::

### 3.6 PCIe errors in Linux

| Severity | Meaning ([kernel docs](https://docs.kernel.org/PCI/pcieaer-howto.html)) | What you do |
|---|---|---|
| Correctable | Hardware already fixed it | Count it. A rising rate is a margin problem |
| Non-fatal | One transaction is unreliable, the link still works | Find the transaction |
| Fatal | The link itself is unreliable | Reset the link, save state first |

"Correctable" doesn't mean "ignore". A clean link should show very few, so a rate that follows one slot, lane or temperature is a finding. See [T09](../../topics/t09-high-speed-interfaces/) for what each error bit means.

:::tip[Example: Correctable errors as an early warning]
A link test passes, but `/sys/bus/pci/devices/.../aer_dev_correctable` shows the "Bad TLP" count rising by about 200 an hour. Nothing has failed yet, because hardware retries each bad packet. Over a weekend the count climbs, and on Monday the link drops. Tracking the rate, not only pass or fail, would have flagged the low margin days earlier.

```mermaid
flowchart LR
  CE["Correctable<br/>hardware fixed it"] -- "rate rising" --> M["Low margin:<br/>investigate now"]
  NF["Non-fatal<br/>one transaction bad"] --> T["Find the transaction"]
  F["Fatal<br/>link unreliable"] --> R["Reset the link,<br/>collect logs"]
```
:::

### 3.7 Servers and platform firmware

```
 power button ─> BMC sequences power ─> UEFI firmware ─> boot loader ─> kernel ─> services ─> your test
                 (always on)            SEC > PEI > DXE > BDS           drivers
```

- **BIOS / UEFI:** firmware that starts the CPU and memory, assigns PCIe resources and finds the OS. "BIOS" is the old name that people still use.
- **UEFI phases:** SEC (first code, temporary memory), PEI (permanent memory), DXE (most drivers), BDS (choose what to boot) ([EDK2 wiki](https://github.com/lersek/edk2/wiki/PI-Boot-Flow)). Knowing the phase narrows a boot hang: a PEI hang suggests memory, a DXE hang suggests a device or its driver.
- **ACPI:** tables from the firmware that describe the machine to the OS, such as interrupts, power states and memory layout. A wrong table looks like a driver bug.
- **BMC:** a small separate computer on the board. It controls power, fans and sensors, keeps an event log and gives a remote console, even when the host is off.
- **IPMI and Redfish:** ways to talk to the BMC. Redfish is the DMTF standard that replaces older tools like IPMI. It uses HTTP and JSON under `/redfish/v1` ([DMTF](https://www.dmtf.org/sites/default/files/Redfish_Tech_Note-Feb-18-2020.pdf)).
- **NUMA:** in a two-socket server, each PCIe slot belongs to one CPU. A test running on the far CPU can show lower bandwidth with a healthy link.

| Reset type | Power removed? | What stays |
|---|---|---|
| Driver reload | No | Everything in the chip |
| Function or link reset | No | Often firmware, memory and sticky registers |
| Warm reboot | No | Anything PERST# doesn't clear |
| Power cycle (BMC or switch) | Main power | Standby-powered logic |
| Pull the cord | Yes | Only fuses and flash |

:::tip[Example: The BMC tells you what the host can't]
A server won't boot after a new card is installed, and the screen stays black. The engineer logs into the BMC over the network. Its event log shows the BIOS stopped in the PCIe resource assignment phase, and the boot code points to running out of address space for the card's large BAR. Enabling "Above 4G decoding" in the BIOS lets the server boot.

```mermaid
flowchart LR
  BMC["BMC: separate small computer<br/>event log, power, sensors"] -. watches .-> HOST
  subgraph HOST["Host"]
    SEC["SEC"] --> PEI["PEI: memory up"] --> DXE["DXE: drivers,<br/>PCIe resources"] --> BDS["BDS: choose boot"] --> OS["OS"]
  end
  DXE -. "stops: no room for a large BAR" .-> FIX["Enable Above 4G decoding"]
```
:::

### 3.8 Bash that doesn't lie

```bash
set -euo pipefail     # stop on an error, an unset variable, or a failed pipe
```

- **`pipefail` matters in test scripts.** `run_test | tee log.txt` returns the exit code of `tee`, so a failing test looks like a pass without it.
- **Quote variables:** `"$file"`, or names with spaces break.
- **`set -e` has gaps.** It doesn't stop inside an `if` condition or before `||`, so check important commands yourself.
- **Use `trap cleanup EXIT`** to power off the bench whatever happens.
- **Move to Python** once you need data structures, retries or unit tests.

:::tip[Example: A failing test that reported a pass]
The nightly run showed all green, but one test had crashed. The script ran `./run_test | tee log.txt`, and the exit code was `tee`'s, which is 0. Adding `set -o pipefail` makes the pipeline return the test's failure. The team also quotes every variable, after a log file name with a space broke a cleanup step.

```mermaid
flowchart LR
  T["run_test exits 1"] --> P["piped into tee"] --> TE["tee exits 0"]
  TE --> NO["Without pipefail:<br/>pipeline returns 0, a false pass"]
  TE --> YES["With set -o pipefail:<br/>pipeline returns 1"]
```
:::

## 4. How a validation engineer uses it

- **Bring-up:** watch the serial console, check that the device is listed, then read its link.
- **Debug:** match kernel log times with scope captures and firmware logs.
- **Stress:** loop reboots, resets and driver reloads for thousands of cycles.
- **Reporting:** save `uname -r`, `/proc/cmdline`, driver and firmware versions with every result.

**Scenario: one server in a rack runs 40% slower (illustrative)**

| Step | Do | Finding |
|---|---|---|
| 1 | Compare software versions with a good server | Same |
| 2 | Compare `LnkSta` under load | Same speed and width |
| 3 | Look for errors in the kernel log and AER counters | Clean |
| 4 | Check clocks and temperature | Card not throttling |
| 5 | Check NUMA: `cat /sys/bus/pci/devices/<addr>/numa_node` | The card is on node 1, the test runs on node 0 |
| 6 | Rerun with `numactl --cpunodebind=1 --membind=1` | Full speed |

The fault was in the setup. The lasting fix is to make the test read the node and pin itself.

## 5. Common failures & how they're debugged

| Symptom | Likely cause | First checks |
|---|---|---|
| Not in `lspci` at all | No power, no link, firmware not ready, slot disabled in BIOS | Port above it: is the link up? Then PERST#, clock and power |
| In `lspci`, no driver | ID not in the table, module missing, `probe()` failed | `lspci -k`, kernel log, `modinfo` |
| Reads return all ones | Link down, or device hung or powered off | Config space read, AER, then power |
| Slow or narrow link | Slot limit, lane fault, equalization problem | Compare both ends, swap slot and card |
| "BAR: no space" or "can't assign" | Firmware gave too little address space | BIOS "Above 4G decoding", bridge windows |
| Interrupt count stays at 0 | MSI not enabled, wrong vector, masked | `/proc/interrupts` before and after |
| DMA fault in the log | Driver gave a wrong address, or device wrote past its buffer | Address in the fault message, IOMMU log |
| Hang with no log | Log never reached the disk | Serial console, pstore, BMC log |
| Script passes when the test fails | Exit code lost in a pipe | `set -o pipefail` |
| Differs after a kernel update | Driver, default power policy or IOMMU change | Boot the old kernel to confirm |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Kernel | Core of the OS that controls the hardware |
| Module | Driver code loaded while running |
| sysfs | Files under `/sys` that show devices and settings |
| debugfs | Files for driver developers, with no promise to stay the same |
| BDF | Bus, device, function: a PCIe address |
| BAR | Base address register: where a device's registers appear in memory |
| Probe | Driver function that starts a device |
| Bind / unbind | Attach or detach a driver |
| AER | Advanced Error Reporting for PCIe |
| MSI / MSI-X | Interrupts sent as memory writes |
| DMA | Device reads or writes memory without the CPU |
| IOMMU | Translates and limits device memory access; called SMMU on Arm |
| PERST# | PCIe reset signal from the board |
| UEFI | Modern PC and server boot firmware |
| ACPI | Tables that describe the hardware to the OS |
| BMC | Always-on management controller |
| Redfish | HTTP and JSON interface for managing servers |
| SEL | System event log kept by the BMC |
| NUMA | Memory and devices are closer to one CPU than another |
| pstore | Storage for crash logs that survive a reboot |
| Kernel panic | Kernel stopped because it couldn't continue safely |
| Oops | Kernel error it may survive |
| Exit code | Number a program returns: 0 is success |
| Pipe | Connects one command's output to the next one's input |

## 7. Hands-on practice

I ran both scripts on Ubuntu 24.04, and `shellcheck` found no problems in the first two files. The machine had no PCIe links to read, so the first script was tested on the fake tree only.

- [ ] **Exercise 1: find degraded PCIe links** (45 minutes)
  1. Save both files, then `chmod +x *.sh`.
  2. Run `./fake_sysfs.sh`, then `./pci_links.sh fake`. It should flag 2 of 3 links and exit with 1.
  3. Run `./pci_links.sh` on a real Linux machine. Check each flagged device with `lspci -vvv`.
  4. Explain why it exits with 2 when it reads no links. A check that tested nothing must not pass.
  5. Extend it: compare with the port above, so a slow slot isn't reported as a fault.

`pci_links.sh`:

```bash
#!/usr/bin/env bash
# List PCIe devices whose link is slower or narrower than the device supports.
set -euo pipefail
root="${1:-/sys/bus/pci/devices}"
bad=0
checked=0

for dev in "$root"/*; do
    [[ -r "$dev/current_link_speed" ]] || continue      # not a PCIe link
    speed=$(<"$dev/current_link_speed")
    max_speed=$(<"$dev/max_link_speed")
    width=$(<"$dev/current_link_width")
    max_width=$(<"$dev/max_link_width")
    checked=$((checked + 1))
    if [[ "$speed" != "$max_speed" || "$width" != "$max_width" ]]; then
        echo "CHECK ${dev##*/}: x$width at $speed (supports x$max_width at $max_speed)"
        bad=$((bad + 1))
    fi
done

echo "$checked links read, $bad to check"
if [[ "$checked" -eq 0 ]]; then
    echo "nothing was tested" >&2
    exit 2                                              # not a pass
fi
[[ "$bad" -eq 0 ]]
```

`fake_sysfs.sh`:

```bash
#!/usr/bin/env bash
# Build a small fake sysfs tree, so the script can be tested on any machine.
set -euo pipefail
add() {
    mkdir -p "fake/$1"
    echo "$2" > "fake/$1/current_link_speed"
    echo "$3" > "fake/$1/max_link_speed"
    echo "$4" > "fake/$1/current_link_width"
    echo "$5" > "fake/$1/max_link_width"
}
add 0000:3b:00.0 "32.0 GT/s PCIe" "32.0 GT/s PCIe" 16 16
add 0000:5e:00.0 "8.0 GT/s PCIe"  "32.0 GT/s PCIe" 16 16
add 0000:86:00.0 "32.0 GT/s PCIe" "32.0 GT/s PCIe" 8 16
mkdir -p fake/0000:00:1f.0
```

- [ ] **Exercise 2: count PCIe errors per device** (20 minutes)
  1. Save this made-up log as `sample.log`.

```
[    2.101] pcieport 0000:3a:00.0: AER: Correctable error message received from 0000:3b:00.0
[    2.102] mygpu 0000:3b:00.0: PCIe Bus Error: severity=Correctable, type=Physical Layer, (Receiver ID)
[    9.500] mygpu 0000:5e:00.0: PCIe Bus Error: severity=Uncorrectable (Non-Fatal), type=Transaction Layer, (Requester ID)
[   11.250] mygpu 0000:3b:00.0: PCIe Bus Error: severity=Correctable, type=Data Link Layer, (Transmitter ID)
[   12.000] usb 1-1: new high-speed USB device
```

  2. Run the pipeline:

```bash
grep 'PCIe Bus Error' sample.log |
    sed -E 's/.* ([0-9a-f]{4}:[0-9a-f]{2}:[0-9a-f]{2}\.[0-7]): .*severity=([A-Za-z]+).*/\1 \2/' |
    sort | uniq -c | sort -rn
```

  It prints:

```
      2 0000:3b:00.0 Correctable
      1 0000:5e:00.0 Uncorrectable
```

  3. Explain each stage aloud: filter, extract, sort so equal lines touch, count, rank.
  4. Write the same thing in Python. Say when you would choose which.

- [ ] **Exercise 3: explore a running system** (30 minutes, reading only)
  1. On any Linux machine or virtual machine, pick a device from `lspci`.
  2. Find its folder in `/sys/bus/pci/devices` and read `vendor`, `device`, `numa_node` and the `driver` link.
  3. Find its lines in the kernel log and its row in `/proc/interrupts`.

## 8. Interview questions

### Theory

**1. What happens between pressing the power button and a login prompt?**
The BMC or power logic brings up the rails. Firmware starts the CPU, trains memory, assigns PCIe resources and picks a boot device. The boot loader loads the kernel, which scans buses and starts drivers. Then services start. At each stage, say what you would look at if it stopped there.

**2. What is the difference between sysfs, procfs and debugfs?**
sysfs shows devices and drivers with one value per file, and tools may rely on it. procfs shows processes and general state. debugfs is for developers, needs root and can change at any time.

**3. How does Linux match a driver to a PCIe device?**
By comparing the vendor and device ID (and sometimes the class) with each driver's table, then calling `probe()`. You can bind, unbind and add an ID through sysfs.

**4. Why do devices use DMA and MSI?**
DMA moves data without the CPU copying each word. MSI signals completion with a memory write, so no separate interrupt wire is needed, and MSI-X gives many vectors, for example one per queue. Because the interrupt is also a write, it can't pass the data written before it on the same path.

**5. What does an IOMMU do, and how can it affect a test?**
It translates device addresses and blocks access outside what was mapped. It catches bad DMA that would silently corrupt memory. It can also cost performance, so record whether it is on.

**6. What is the difference between a warm reboot, a cold boot and a function-level reset?**
A cold boot removes power and clears almost everything. A warm reboot resets the system but keeps power on. A function-level reset resets one PCIe function and leaves the link up. A bug that appears after only one of them tells you which state wasn't cleared.

**7. What are UEFI, ACPI and the BMC?**
UEFI is the firmware that starts the machine. ACPI is the description of the hardware that it hands to the OS. The BMC is a separate always-on controller for power, sensors, logs and remote access.

**8. Why can a pipeline hide a failing test?**
A pipe returns the exit code of its last command. With `run_test | tee log`, `tee` succeeds and so the line succeeds. `set -o pipefail` or `${PIPESTATUS[0]}` fixes it.

### Scenario

**9. The card is missing from `lspci` after a warm reboot but present after a cold one. What next?**
1. **Measure the rate:** 50 warm and 50 cold cycles. Does it need a workload first?
2. **Look at the port above the card.** Is the link up? If it is up, enumeration or the card's firmware is the problem. If it is down, the problem is physical or training.
3. **Try a rescan** (`echo 1 > /sys/bus/pci/rescan`). If the card appears, it was just late: it wasn't ready when the BIOS looked.
4. **Think about what differs.** Power stays on in a warm reboot, so the chip keeps state that PERST# doesn't clear. Suspects are firmware that hangs on a second start, a reset that is too short or not connected to some block, and a PLL that doesn't relock.
5. **Measure** PERST#, reference clock and rails on a scope, for a good and a bad cycle. Use the UART or JTAG to see where the card's firmware stopped.
6. **Prove it:** clear the suspected state by hand before a warm reboot and show that the failure goes away.

**10. The card is in `lspci`, but the driver doesn't load.**
Check `lspci -k` and the kernel log. If `probe()` was never called, look at the ID table and whether the module exists for this kernel. If it was called and failed, the log usually says why: no BAR space, firmware file missing, timeout waiting for the chip. For a timeout, read a known ID register. All ones means that the device isn't answering.

**11. `dmesg` is filling with correctable PCIe errors, but the tests pass. Do you ship?**
Not yet. Count errors per hour and per device, and note the error type. Swap card and slot to see what they follow. Check whether the rate changes with temperature and speed. A few per day may be within the bit error rate; thousands per hour means no margin, and replays also cost bandwidth. Don't silence the log to make it go away.

**12. The server hangs under load, and the log shows nothing.**
The log probably never reached the disk. Set up a serial console logged from another machine, turn on pstore, and read the BMC event log for power, thermal or machine-check events. Then ask what still answers: ping, the BMC, JTAG on the card. That separates "the host died" from "the card hung and the host is waiting".

**13. You need 5,000 reboot cycles over a weekend. How do you build it?**
Control power from outside, through the BMC or a switched outlet, because a hung host can't reboot itself. On each boot, a service records boot ID, time, device present, link speed and width, and AER counts, and writes the row to disk before the next cycle. Use a time limit for "did not come back", then save the console and power-cycle. Stop after several failures in a row and keep the state for debug. By the rule of three, 5,000 clean cycles support a failure rate below about 0.06% at 95% confidence.

**14. Same card, two servers, different PCIe bandwidth.**
Compare link speed and width at both ends, the slot's wiring in the server manual, NUMA node, maximum payload and read request size, IOMMU setting, CPU power policy, and BIOS version. Then swap cards. If the difference stays with the server, change one setting at a time.

**15. How would you tell a BIOS problem from a card problem?**
Look for evidence before the OS loads: does the UEFI shell or BIOS menu list the card? Try the same card with another BIOS version and in another server model, and a different card in this server. Compare the resources given to the card in good and bad boots. If only one BIOS version fails, take the first difference in its log to the BIOS team.

**16. Live coding: list devices with errors, worst first.**
Exercise 2 is a complete answer. Say what would break it: messages with another format, lines cut in the middle, and rate-limited logging, which makes counts too low. The per-device AER counters in sysfs are better for totals.

**17. What have you done with Linux in the lab?**
Name real tasks, not a list of commands. Use one debug case where the kernel log, `lspci` or a Bash script gave the key evidence. If the driver team owned everything below user space, say that, and say how you worked with them.

## 9. Self-check quiz

1. Which `lspci` line shows the current speed?
2. A register read returns `0xffffffff`. What do you suspect?
3. Which command shows the kernel log of the previous boot?
4. A device is listed but has no driver. Name two causes.
5. What stays powered during a warm reboot?
6. Which UEFI phase sets up permanent memory?
7. What can you still reach when the host OS is dead?
8. Why use `set -o pipefail`?
9. Why might a Gen5 card correctly run at Gen4?
10. Who fixes a correctable PCIe error?

<details>
<summary>Answers</summary>

1. `LnkSta`.
2. The device isn't answering: link down, hung or no power.
3. `journalctl -k -b -1`, if the journal is stored on disk.
4. Its ID isn't in any driver's table, or `probe()` failed. A missing module also counts.
5. The main rails, so the chip can keep old state.
6. PEI.
7. The BMC.
8. So a failure early in a pipe isn't hidden by a later success.
9. The slot or port above it supports only Gen4.
10. The hardware. Software only logs it.

</details>

## 10. Resources

- [Kernel PCIe AER guide](https://docs.kernel.org/PCI/pcieaer-howto.html). Free. Shows a real error message field by field.
- [Kernel sysfs interface for PCI](https://kernel.org/doc/Documentation/ABI/testing/sysfs-bus-pci). Free. Reference for bind, remove, rescan and reset.
- [Dynamic debug guide](https://docs.kernel.org/7.3/admin-guide/dynamic-debug-howto.html). Free.
- [EDK2 boot flow](https://github.com/lersek/edk2/wiki/PI-Boot-Flow). Free. Enough UEFI for a validation interview.
- [Redfish technical note](https://www.dmtf.org/sites/default/files/Redfish_Tech_Note-Feb-18-2020.pdf). Free PDF.
- *Linux Device Drivers*, Corbet, Rubini and Kroah-Hartman. Free online, old but good for concepts. From memory, no link checked.
- *The Linux Command Line*, William Shotts. Free online. From memory, no link checked.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
