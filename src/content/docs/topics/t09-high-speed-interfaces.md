---
title: "T09 \u2014 High-speed interfaces"
description: "PCIe (LTSSM, enumeration, config space), Ethernet, USB, InfiniBand, CXL, UCIe, MIPI, Xe Link and NVLink, automotive Ethernet (IEEE 802.3dm/ch), OIF CEI"
sidebar:
  label: "T09 High-speed interfaces"
  order: 9
---

:::note[What this guide covers]
PCIe (LTSSM, enumeration, config space), Ethernet, USB, InfiniBand, CXL, UCIe, MIPI, Xe Link and NVLink, automotive Ethernet (IEEE 802.3dm/ch), OIF CEI

Practice with the [T09 interview questions](../../questions/t09-high-speed-interfaces/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 to 5 hours in all.** First sitting: sections 1 to 3.4 (PCIe). Second: the rest of section 3 and section 5. Third: the questions. PCIe matters most, so start there.

1. **PCIe is packets over serial lanes.** Three layers: transaction (TLPs), data link (sequence number, LCRC, ACK/NAK), physical (LTSSM, encoding, SerDes).
2. **Link-up path:** Detect → Polling → Configuration → L0. Speed changes and retraining go through **Recovery**.
3. **A link first reaches L0 at 2.5 GT/s**, then moves up through Recovery.
4. **Equalization has four phases.** 0 and 1 set the starting point, 2 tunes the Root Port transmitter, 3 tunes the Endpoint transmitter ([Intel](https://intel.com/content/www/us/en/docs/programmable/683617/21-1/phy-ip-core-for-pcie-pipe-link-equalization.html)).
5. **Gen5 is 32 GT/s, NRZ, 128b/130b:** about 63 GB/s each way at x16 before packet overhead.
6. **Gen6 (64 GT/s) moved to PAM4, 256-byte FLITs and FEC.** Gen7 (128 GT/s) kept them.
7. **"Works, but slow" is a bug.** Compare `LnkSta` with `LnkCap` for speed **and** width.
8. **Correctable errors are a warning of low margin.** Count them per hour, not just pass/fail.
9. **Ethernet at 100G per lane and above relies on FEC**, so look at pre-FEC errors. Post-FEC can look perfect until it collapses.
10. **BER proof takes bits:** zero errors in 3/BER bits gives 95% confidence ([UNH-IOL](https://www.iol.unh.edu/sites/default/files/knowledgebase/ethernet/BER-How_Many_Bits_18Mar2003.pdf)).

## 2. Why it matters

**13 of 21 jobs** name at least one interface in this guide: #1, 3, 4, 5, 9, 12, 13, 15, 16, 17, 18, 19 and 21. Several list it as preferred, not required.

| Interface | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| PCIe | 11 jobs: #1, 3, 4, 9, 12, 15, 16, 17, 18, 19, 21 |
| Ethernet | 7 jobs: #1, 4, 13, 15, 17, 18, 19 |
| USB, CXL, UCIe | 2 jobs each |
| InfiniBand, MIPI, automotive Ethernet, OIF CEI | 1 job each |

[T10](../../topics/t10-serdes-signal-integrity/) goes deeper on PAM4.

## 3. Core concepts

### 3.0 The basics in plain words

- **Why serial?** Many parallel wires can't stay aligned at high speed. A serial lane sends one stream per direction on a pair of wires, and the receiver recovers the clock from the data itself.
- **A lane** is one pair out and one pair back. **x16** means 16 lanes working together.
- **The board is the enemy.** Copper loses more signal at higher frequency, so bits smear into each other.
- **Equalization** undoes that smear: the sender shapes the signal, and the receiver cleans it up.
- **Training** is the conversation where both ends agree on speed, width and equalizer settings.
- **NRZ** sends 1 bit per symbol with 2 levels. **PAM4** sends 2 bits with 4 levels, so the gaps between levels are a third as tall and noise matters more.

### 3.1 PCIe layers

```
 Software        reads and writes, drivers, config space
 ─────────────────────────────────────────────────────────
 Transaction     TLPs: MemRd, MemWr, Cfg, Completion; flow-control credits
 Data link       sequence number + LCRC, ACK/NAK, replay buffer
 Physical        LTSSM, lane alignment, encoding, equalization, SerDes
```

If a bit is hit, the data link layer rejects the packet and asks for it again. The application sees only a delay. That is why a bad link can look like a slow one.

:::tip[Example: A bad link that just looks slow]
Storage throughput drops by 30% on one server, with no errors in the application. The PCIe data link layer is quietly replaying packets: the correctable error counters show many "Bad TLP" and "Replay Timer Timeout" events. Each bad packet is rejected and resent, so the only symptom upstairs is delay. A marginal connector turns out to be the cause.

```mermaid
sequenceDiagram
  participant TX as Transmitter
  participant RX as Receiver
  TX->>RX: TLP 41 (bit error on the way)
  RX-->>TX: NAK 40 (LCRC failed)
  TX->>RX: replay TLP 41
  RX-->>TX: ACK 41
  Note over TX,RX: The application sees only a delay
```
:::

### 3.2 Speeds

| Gen | GT/s | Signalling | Encoding | x16, each way |
|---|---|---|---|---|
| 1 | 2.5 | NRZ | 8b/10b | 4 GB/s |
| 2 | 5 | NRZ | 8b/10b | 8 GB/s |
| 3 | 8 | NRZ | 128b/130b | 15.8 GB/s |
| 4 | 16 | NRZ | 128b/130b | 31.5 GB/s |
| 5 | 32 | NRZ | 128b/130b | 63 GB/s |
| 6 | 64 | PAM4 | FLIT + FEC | about 128 GB/s raw |
| 7 | 128 | PAM4 | FLIT + FEC | about 256 GB/s raw |

Bandwidth for Gen1–5 is my calculation after encoding and before packet overhead. **Status in Dec 2026:** PCIe 7.0 was released [on June 11, 2025](https://www.tweaktown.com/news/105697/pci-sig-releases-pcie-7-0-specs-up-to-128gt-transfers-next-gen-8-in-the-works/index.html). PCIe 8.0 (256 GT/s) reached draft 0.5 in [May 2026](https://www.servethehome.com/pci-sig-pcie-8-0-specification-draft-0-5-released/), with the full specification planned for 2028.

**Gen6 FLIT:** 256 bytes = 236 for packets + 6 for link messages + 8 CRC + 6 ECC. FEC fixes small errors, CRC catches the rest, and the FLIT is replayed ([Synopsys](https://www.synopsys.com/blogs/chip-design/pcie-6-verifaction-fec-crc.html)).

:::tip[Example: Is the number right for this generation?]
An engineer measures 24 GB/s on a x16 link and isn't sure if that is good. At Gen4, x16 carries about 31.5 GB/s each way before packet overhead, so 24 GB/s is about 76%, which is reasonable with small packets. If `LnkSta` had said Gen3, the ceiling would be about 15.8 GB/s, and 24 GB/s would be impossible, so the measurement itself would be wrong.

```mermaid
flowchart LR
  G3["Gen3 x16<br/>about 15.8 GB/s"] --> G4["Gen4 x16<br/>about 31.5 GB/s"] --> G5["Gen5 x16<br/>about 63 GB/s"] --> G6["Gen6: PAM4, FLIT, FEC<br/>about 128 GB/s raw"]
  M["Measured: 24 GB/s"] -. "76% of Gen4: plausible" .-> G4
```
:::

### 3.3 LTSSM: how a link trains

```
 Detect ──> Polling ──> Configuration ──> L0 <────────┐
   ^           │              │            │           │
   └───────────┴── timeout ───┘            v           │
                                        Recovery ──────┘
                                 (retrain, change speed, equalize)
 Also: L0s, L1, L2 (low power), Hot Reset, Disabled, Loopback; L0p from Gen6
```

| State | What happens | If it's stuck here |
|---|---|---|
| Detect | Senses a receiver on each lane | No power, no reset release, open lane, bad seating |
| Polling | Bit and symbol lock with TS1/TS2 ordered sets | Reference clock, polarity, very poor signal |
| Configuration | Agrees link width and lane numbers | Bad lane, wrong bifurcation or lane order |
| L0 | Normal traffic | |
| Recovery | Re-locks, changes speed, equalizes | Marginal signal or failed equalization |

A speed change starts when one side sets the speed-change bit in its TS1s. Both sides then go electrically idle, switch rate and retrain in Recovery before returning to L0 ([walk-through](https://dev.to/ripan030/understanding-pcie-link-training-165i)).

**Equalization (8 GT/s and up)** ([Intel](https://intel.com/content/www/us/en/docs/programmable/683617/21-1/phy-ip-core-for-pcie-pipe-link-equalization.html)):

| Phase | What happens |
|---|---|
| 0 | Root Port sends starting presets, Endpoint applies them. Target BER below 1E-4 |
| 1 | Both sides exchange full-swing (FS) and low-frequency (LF) limits |
| 2 | Endpoint asks the **Root Port** to adjust its transmitter, until BER is below 1E-12 |
| 3 | Root Port asks the **Endpoint** to adjust its transmitter |

*The BER figures are from an Intel Gen3 PHY guide. Gen6 and later use different targets because FEC is always on.*

:::tip[Example: Stuck in Polling]
A new card never shows up. A protocol analyzer shows the LTSSM cycling Detect → Polling → Detect on every lane. Receivers are detected, so power and seating are fine, but no lane achieves bit lock. The reference clock to the card is missing because a clock buffer was left disabled. Enabling it lets the link reach L0 at 2.5 GT/s and then Recovery takes it up to Gen5.

```mermaid
stateDiagram-v2
  [*] --> Detect
  Detect --> Polling: receiver detected
  Polling --> Detect: timeout, no bit lock (no reference clock)
  Polling --> Configuration: bit and symbol lock
  Configuration --> L0: width and lanes agreed
  L0 --> Recovery: speed change or errors
  Recovery --> L0: retrained at a higher speed
```
:::

### 3.4 Enumeration and config space

1. Software reads the Vendor ID at each bus/device/function. All ones means nothing answered.
2. It assigns bus numbers to bridges and walks down the tree.
3. It writes all ones to each **BAR** and reads back to learn the size, then assigns an address.
4. It enables memory access and bus mastering, and the driver loads.

Each function has 256 bytes of basic config space and 4 KB in total with extended space, where **AER** lives. The link must be in L0 before any of this works, so **"not found" has two very different causes:** the link never trained, or it trained and the device didn't answer.

**AER classes** ([Linux kernel docs](https://docs.kernel.org/7.0/PCI/pcieaer-howto.html)): *correctable* errors are fixed by hardware with no data loss. *Non-fatal* errors spoil a transaction, but the link still works. *Fatal* errors make the link itself unreliable.

:::tip[Example: Trained but not found]
A device's link reaches L0, yet the OS doesn't list it. Reading its config space returns all ones. The device trained, but its firmware hadn't finished starting, so it didn't answer configuration reads in time and the host gave up. A longer wait after link-up, as the spec allows, lets enumeration find it. If the link had never trained, the fix would have been somewhere else entirely.

```mermaid
flowchart TD
  NF["Device not found"] --> LT{"Link in L0?"}
  LT -- no --> TR["Training problem:<br/>power, clock, signal"]
  LT -- yes --> CFG{"Config read returns<br/>all ones?"}
  CFG -- yes --> SLOW["Device not ready yet:<br/>wait longer, check firmware"]
  CFG -- no --> BAR["Sized BARs, assigned addresses,<br/>driver loads"]
```
:::

### 3.5 Ethernet

```
 Auto-negotiation  ──>  Link training  ──>  PCS lock / FEC align  ──>  Link up
 slow, lane 0           full rate, every lane
```

- **Auto-negotiation** agrees on speed and FEC. **Link training** lets each side ask its partner to adjust transmit taps while a PRBS pattern measures the result ([Teledyne LeCroy](https://cdn.teledynelecroy.com/files/whitepapers/an-lt-testing-for-112g-serdes.pdf)).
- **KP4 FEC, RS(544,514):** 10-bit symbols, corrects up to 15 wrong symbols per codeword ([Viavi](https://www.viavisolutions.com/en-uk/literature/test-and-validate-fec-implementations-white-paper-en.pdf)).
- **Why pre-FEC matters:** with random errors at BER 2.4E-4 (a commonly quoted limit), a codeword has about 1.3 wrong bits on average and fails about once in 1E12. That is my calculation. Real errors come in bursts, so watch the histogram of symbols corrected per codeword. A long tail means trouble is close.
- **New in Dec 2026:** IEEE 802.3dj-2026 was approved [on December 9](https://convergedigest.com/ieee-approves-802-3dj-2026-standard-for-200g-per-lane-signaling-and-1-6-terabit-ethernet/). It covers 200 Gb/s per lane and up to 1.6 Tb/s, and adds an inner Hamming(128,120) code for longer reaches.

**PCIe and Ethernet compared**

| | PCIe | Ethernet |
|---|---|---|
| Lost data | Retried by the link | Dropped; a higher layer resends |
| Topology | Tree with one root | Any network of switches |
| Tuning | LTSSM equalization | Auto-negotiation and link training |
| First health check | AER, replay counts, LnkSta | Pre-FEC BER, FEC histogram |

:::tip[Example: Post-FEC looks perfect, pre-FEC doesn't]
A 400G port reports zero errors after FEC. The engineer also reads pre-FEC counters: corrected codewords are rising, and some codewords need 12 of the 15 symbols KP4 FEC can fix. The link is close to the edge. Re-running link training with a cleaner cable brings the worst codewords down to 2 or 3 corrections.

```mermaid
flowchart LR
  RX["Received bits"] --> FEC["KP4 FEC<br/>fixes up to 15 bad symbols<br/>per codeword"]
  FEC --> POST["Post-FEC: 0 errors"]
  FEC --> PRE["Pre-FEC histogram:<br/>some codewords need 12 fixes"]
  PRE --> WARN["Close to the edge:<br/>investigate now"]
```
:::

### 3.6 Links between GPUs: Xe Link and NVLink

Both are **scale-up** links: they join accelerators directly, without going through the host CPU. Compared with PCIe, they trade openness for more bandwidth and direct memory access between GPUs.

- **Xe Link** is Intel's GPU-to-GPU link. A two-stack Data Center GPU Max has 16 Xe Links, which Intel calls a high-speed coherent fabric ([Intel](https://www.intel.com/content/www/us/en/docs/oneapi/optimization-guide-gpu/2025-0/intel-xe-gpu-architecture.html)).
- **NVLink** is NVIDIA's. Per-GPU bandwidth is 1,800 GB/s in generation 5 (Blackwell, 18 links) and 3,600 GB/s in generation 6 (Rubin, 36 links) ([NVIDIA](https://www.nvidia.com/en-us/data-center/nvlink.md)). Useful before a call with NVIDIA #1 or #2.

**How to validate one:** same method as PCIe. Check training on every link, error and replay counters, bandwidth per link against the target, then all links at once under real collective traffic, where heat and power noise are worst.

:::tip[Example: Testing GPU-to-GPU bandwidth]
A server has eight GPUs joined by a scale-up link. A peer-to-peer copy test shows one pair of GPUs at half the bandwidth of the others. The link's status registers show that pair trained with fewer active links. That narrows the problem to one cable or connector between them, without involving the host CPU or PCIe at all.

```mermaid
flowchart LR
  G0["GPU 0"] <-- "scale-up link: full" --> G1["GPU 1"]
  G1 <-- "full" --> G2["GPU 2"]
  G2 <-- "half: fewer active links" --> G3["GPU 3"]
  CPU["Host CPU"] -. "PCIe, not in the data path" .- G0
```
:::

### 3.7 The others, one paragraph each

- **CXL** runs on the PCIe physical layer and adds cache and memory protocols (CXL.io, CXL.cache, CXL.mem). CXL 4.0, [November 2025](https://www.businesswire.com/news/home/20251118275848/en/CXL-Consortium-Releases-the-Compute-Express-Link-4.0-Specification-Increasing-Speed-and-Bandwidth), doubled the rate to 128 GT/s and allows up to four retimers. Debug PCIe training first.
- **UCIe** joins chiplets inside one package. The wires are very short, so there is little loss but no place to put a probe. You rely on built-in test. UCIe 3.0 reaches [64 GT/s and adds runtime recalibration](https://www.businesswire.com/news/home/20250805909613/en/UCIe-Consortium-Introduces-3.0-Specification-With-64-GTs-Performance-and-Enhanced-Manageability).
- **InfiniBand** is a low-latency network with credit-based flow control and RDMA. XDR gives [about 200 Gb/s per lane, 800 Gb/s on four lanes](https://convergedigest.com/infiniband-1-8-spec-brings-200gb-s-per-lane-speed-scalability-for-rdma-fabrics/).
- **USB4 version 2.0** runs [80 Gb/s using PAM3](https://www.keysight.com/blogs/tech/bench/2022/11/08/usb-80gbps-whats-new-in-usb4-version-2), or 120/40 Gb/s in asymmetric mode.
- **MIPI M-PHY** connects phone storage (UFS). Version 6.0 reaches [46.694 Gb/s per lane](https://www.mipi.org/press-releases/mipi-releases-unipro-v3-and-mphy-v6-accelerating-jedec-ufs-performance-for-edge-ai-in-mobile-pc-automotive).
- **Automotive Ethernet** (Infineon #13): 802.3ch gives 2.5, 5 and 10 Gb/s over one shielded pair, both ways. 802.3dm is asymmetric, for cameras: fast one way, slow the other. In July 2026 it was still a draft (D2.1), with the final ballot stage planned [into 2027](https://www.ieee802.org/3/minutes/jul26/802d3dm_TF_close_report.pdf).
- **OIF CEI** (Ayar Labs #17) defines the electrical lanes that other standards build on, by reach: XSR, VSR, MR, LR. CEI 5.0 covers [112 Gb/s](https://www.businesswire.com/news/home/20220608005208/en/OIF-Releases-Common-Electrical-IO-CEI-5.0-Implementation-Agreement-Reinforcing-Leadership-in-Next-Generation-Channel-Definition), and CEI 6.0 added [224 Gb/s medium and long reach](https://www.businesswire.com/news/home/20260826856857/en/).

:::tip[Example: CXL memory that doesn't appear]
A CXL memory expander isn't usable as memory. `lspci` shows it, so the PCIe physical layer trained and CXL.io works. The OS logs show CXL.mem was never set up, because the BIOS didn't support CXL on that slot. Following the order "PCIe first, then each CXL protocol" pointed to firmware, not the card.

```mermaid
flowchart LR
  PHY["PCIe physical layer:<br/>trained"] --> IO["CXL.io:<br/>enumerated, ok"]
  IO --> CACHE["CXL.cache"]
  IO --> MEM["CXL.mem:<br/>not set up"]
  MEM -. "BIOS support missing on this slot" .-> FW["Firmware fix"]
```
:::

### 3.8 Retimer or redriver?

| | Redriver | Retimer |
|---|---|---|
| Does | Amplifies and equalizes | Recovers the data and sends a fresh copy |
| Protocol | Unaware | Takes part in link training |
| Random jitter | Passes on, adds a little | Reset |
| Power and latency | Lower | Higher |
| Link | One long electrical path | Two separate segments |

Source: [Astera Labs](https://www.asteralabs.com/insights/pci-express-retimers-vs-redrivers-an-eye-popping-difference/), who sell retimers. In debug, a retimer means two links to check, not one.

:::tip[Example: A retimer splits the problem in two]
A long riser cable adds errors at Gen5, so the board adds a retimer halfway. Now the link has two separate electrical segments, and each trains on its own. When errors appear again, the retimer's own status shows that only the segment from retimer to card has low margin. With a redriver, the engineer could only have seen one long path.

```mermaid
flowchart LR
  RC["Root complex"] -- "segment 1: good margin" --> RT["Retimer<br/>recovers data, resets jitter,<br/>joins training"]
  RT -- "segment 2: low margin" --> EP["Card"]
```
:::

## 4. How a validation engineer uses it

| Stage | Work |
|---|---|
| Bring-up | Get to L0 at 2.5 GT/s, x1 if needed, then add width and speed |
| Functional | Enumeration, BARs, DMA, interrupts, resets, power states |
| Electrical | Eye or lane margin on every lane across voltage, temperature and boards |
| Stress | Thousands of retrains, resets and speed changes, plus full traffic when hot |
| Interoperability | Many hosts, switches, cables and devices |

**How long is a BER test?** At 32 GT/s, 3E12 bits takes about 94 seconds per lane for 1E-12 at 95% confidence, with zero errors.

**Scenario: Gen5 x16 on one board, Gen3 on another (illustrative)**

1. **Read both ends.** `LnkCap` says 32 GT/s x16 on both boards. `LnkSta` says 8 GT/s on board B.
2. **Swap the card.** The problem stays with board B, so look at the channel or host, not the chip.
3. **Read the LTSSM log.** It reaches 32 GT/s, falls into Recovery after equalization, and steps down.
4. **Margin each lane at 16 GT/s.** Lane 11 has about half the margin of the others.
5. **Compare layouts.** Lane 11 has a longer via stub on board B. A TDR shows the impedance dip there.
6. **Prove it.** Force a stronger preset on lane 11: it holds 32 GT/s with less margin. A reworked board trains cleanly.
7. **Write it up:** cause, how many boards are affected, the workaround, and a new margin limit for board acceptance.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | Steps |
|---|---|---|
| Device not found | Never trained, or no config response | Check LTSSM state **first**, then power, PERST#, reference clock |
| Trains at lower speed | Channel loss, equalization, capability limits | `LnkCap` against `LnkSta`, equalization status bits, lane margin |
| Trains at x8, not x16 | One bad lane, dirty connector, bifurcation setting | Per-lane detect status, reseat, swap slot |
| Correctable errors climb | Low margin, noise, jitter | Rate against temperature and traffic, per-lane errors |
| Drops to Recovery now and then | Droop, crosstalk, clock jitter | Line up timestamps with power and workload |
| Completion timeout | Device hung, lost credits, bad address | Protocol analyzer: find the request with no answer |
| Low throughput, link is fine | Small payload size, few tags, NUMA placement | Compare max payload and read request, check credits |
| Works cold, fails hot | Equalization chosen when cold no longer fits | Retrain hot, compare chosen settings |
| Ethernet flaps, post-FEC is clean | Bursts beyond FEC | FEC histogram, pre-FEC per lane, swap cable |

**Useful commands**

```bash
sudo lspci -vv -s 01:00.0 | grep -E "LnkCap|LnkSta|CESta|UESta"   # link and error status
cat /sys/bus/pci/devices/0000:01:00.0/current_link_speed
dmesg | grep -iE "pcie|aer"                                       # error reports
echo 1 | sudo tee /sys/bus/pci/devices/0000:01:00.0/remove        # detaches the device!
echo 1 | sudo tee /sys/bus/pci/rescan
```

Never remove a disk or network device you depend on. The remove and rescan files are described in the [kernel's sysfs notes](https://kernel.org/doc/Documentation/ABI/testing/sysfs-bus-pci).

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Root Port | Host-side end of a PCIe link |
| Endpoint | Device at the far end |
| TLP, DLLP | Transaction packet, link-management packet |
| LTSSM | State machine that trains and manages the link |
| TS1, TS2 | Training sequences the two ends exchange |
| Ordered set | Special pattern used by the physical layer |
| Preset | Numbered starting setting for the transmitter equalizer |
| FS, LF | Limits that bound the transmitter coefficients |
| BAR | Register that says how much address space a device needs |
| PERST# | PCIe reset signal, active low |
| AER | Advanced Error Reporting |
| Replay | Sending packets again after a NAK or timeout |
| Credit | Permission to send, given by the receiver's free space |
| Lane margining | Built-in test of how far the sampling point can move |
| FLIT | Fixed-size block used from PCIe 6 |
| FEC | Forward error correction |
| Pre-FEC BER | Error rate before correction |
| NRZ, PAM4 | 2-level and 4-level signalling |
| CDR | Clock and data recovery |
| CTLE, DFE | Receiver equalizers |
| PRBS | Known pseudo-random pattern for bit error tests |
| Bifurcation | Splitting x16 into smaller links |
| RDMA | Direct access to another machine's memory |
| Scale-up, scale-out | Joining GPUs as one system, joining systems over a network |
| Die-to-die | Link between chiplets in one package |

## 7. Hands-on practice

- [ ] **Exercise 1: read a real link** (20 minutes, any Linux PC)
  1. Run `sudo lspci -vv` and find a graphics card, SSD or network card.
  2. Write down `LnkCap` and `LnkSta`. Explain any difference. Many devices slow the link when idle, so check again under load.
  3. Find the AER section and list which counters are not zero.

- [ ] **Exercise 2: build a PCIe tree in QEMU** (30 minutes, no hardware). I ran this on QEMU 8.2.2.
  1. Install QEMU, then start a machine with a root port and QEMU's teaching device:

```bash
qemu-system-x86_64 -M q35 -m 256 -display none -monitor stdio \
  -device pcie-root-port,id=rp1,chassis=1 -device edu,bus=rp1
```

  2. Wait a few seconds for the firmware to enumerate, then type `info pci`. Find the bridge, its secondary bus number, and device `1234:11e8` behind it.
  3. Note BAR0 of that device. Mine was `0xfe800000`.
  4. Type `xp /1xw 0xfe800000` with your own address. You should read `0x010000ed`, the device's ID register ([register map](https://qemu.readthedocs.io/en/master/specs/edu.html)).
  5. Explain aloud how that address got there. That is enumeration. *QEMU has no physical layer, so this doesn't teach training.*

- [ ] **Exercise 3: parse an LTSSM log** (30 minutes, Python)
  1. Run the code. It should report one downgrade, from 32 to 16 GT/s at 9.899 s.
  2. Add a width downgrade to the log, and extend the check to catch it.
  3. Add the time spent in each Recovery visit. Long visits suggest equalization, not a quick re-lock.

```python
import re
from collections import Counter

LOG = """\
[  0.000] LTSSM Detect
[  0.012] LTSSM Polling
[  0.019] LTSSM Configuration
[  0.021] LTSSM L0 speed=2.5 width=16
[  0.022] LTSSM Recovery
[  0.047] LTSSM L0 speed=32.0 width=16
[  4.310] LTSSM Recovery
[  4.311] LTSSM L0 speed=32.0 width=16
[  9.874] LTSSM Recovery
[  9.899] LTSSM L0 speed=16.0 width=16
"""
PATTERN = re.compile(r"\[\s*([\d.]+)\] LTSSM (\w+)(?: speed=([\d.]+) width=(\d+))?")
events = [m.groups() for m in map(PATTERN.match, LOG.splitlines()) if m]

print("visits:", dict(Counter(e[1] for e in events)))
links = [(float(t), float(s), int(w)) for t, state, s, w in events if state == "L0"]
best = max(speed for _, speed, _ in links)
for t, speed, width in links:
    if t > 1 and speed < best:
        print(f"DOWNGRADE at {t}s: {best} -> {speed} GT/s x{width}")
```

## 8. Interview questions

### Theory

**1. Walk me from power-on to the first memory read.**
Power and reference clock are stable, PERST# is released, the LTSSM goes through Detect, Polling and Configuration to L0 at 2.5 GT/s, then up to full speed through Recovery. Software enumerates, assigns BARs and enables the device. The driver then issues a read, and the device returns a completion.

**2. Why does a link start at 2.5 GT/s?**
Every device supports it, and it needs little equalization. It gives a dependable channel on which to agree on higher speeds and send presets.

**3. Explain the equalization phases.**
Phase 0 delivers starting presets. Phase 1 exchanges limits. In Phase 2 the Endpoint tunes the Root Port's transmitter, and in Phase 3 the reverse. The receiver makes the requests because only it sees the signal after the channel.

**4. What changed at Gen6, and why?**
Doubling NRZ again would double the frequency and the loss. PAM4 keeps the same symbol rate as Gen5 and sends two bits per symbol. The smaller eyes raise the error rate, so FEC became necessary. FEC needs fixed-size blocks, which led to FLITs.

**5. How does PCIe guarantee delivery?**
Each TLP carries a sequence number and LCRC. The receiver sends ACK or NAK, and the sender keeps a copy until it is acknowledged. Repeated failures trigger retraining.

**6. What is flow control, and what happens if credits leak?**
The receiver advertises buffer space for each traffic type, and the sender spends credits. If credits are never returned, traffic slows and then stops, with no bit errors on the link.

**7. Retimer or redriver?**
A redriver amplifies and equalizes, so it can't remove random jitter. A retimer recovers the data, resets the jitter budget and takes part in training, at the cost of power and latency.

**8. Post-FEC BER is zero. Is the link healthy?**
Not proven. Check pre-FEC BER and how many symbols are corrected per codeword. If some codewords need 13 or 14 of the 15 available corrections, small changes will cause frame loss.

**9. How long do you test to prove 1E-15 at 32 GT/s?**
3E15 bits take about 26 hours on one lane with zero errors at 95% confidence. In practice, run lanes in parallel, or measure margin and extrapolate, and say that you did.

### Scenario

**10. The device isn't in `lspci`. First five minutes?**
Read the LTSSM state from the Root Port. If it's in Detect, check power, PERST#, reference clock and seating. If it cycles in Polling, check clock and signal. If it's in L0, the link is fine, so look at config response, firmware readiness and bus numbering.

**11. Correctable errors double when the GPU is at full load.**
Load brings heat and supply noise. Hold the traffic pattern fixed and heat the chip, then hold temperature and change the activity. Look at which lanes are affected. All lanes suggests a shared clock or supply. One lane suggests its channel.

**12. One host in ten trains at x8.**
Swap card and host. If it follows the host, compare board revision, BIOS and slot. Read which lanes failed to detect. The lower eight failing together suggests bifurcation or routing, and one random lane suggests contact or solder.

**13. GPU-to-GPU link errors rise only during multi-GPU traffic. Link or software?**
Run a plain PRBS or loopback test on all links at the same time. If errors appear, it's physical: heat, power or crosstalk from many active links. If it's clean, replay the collective pattern and look at retries, congestion and routing. This suits the Xe Link log work.

**14. A customer sees link flaps that you can't reproduce.**
Ask for the logs, topology, firmware versions, cable type and temperature. Copy their setup as closely as possible, then stress what differs. Meanwhile, give them a logging build that captures the state history at each flap.

**15. Throughput is 60% of target and there are no errors.**
Check speed and width, then payload size, read request size, outstanding tags and credits. An analyzer trace shows idle gaps: gaps after requests mean too few tags or long latency, and small packets mean overhead.

**16. A Gen5 x16 card trains to Gen5 on one board but falls back to Gen3 on another. How do you find out why?**
Confirm with `LnkCap` and `LnkSta` at both ends, and check that nobody capped the speed in BIOS. Swap the card: if the problem stays with the board, look at the channel. Read the LTSSM history to see whether 32 GT/s was tried and failed, or was never tried. Tried and failed points to equalization or loss. Never tried points to settings or advertised capability. Then margin each lane at a speed that works, compare the weak lane with the good board, and prove the cause by fixing it. Section 4 works through a full example.

## 9. Self-check quiz

1. Which state handles speed changes?
2. What does Vendor ID 0xFFFF mean?
3. Which end asks for changes in equalization Phase 2?
4. How many bits per symbol does PAM4 carry?
5. Which two fields show a downgraded link?
6. Which AER class means that no data was lost?
7. How many wrong symbols can RS(544,514) correct?
8. Does a redriver take part in link training?
9. What physical layer does CXL use?
10. Zero errors in 3E12 bits: what can you claim?

<details>
<summary>Answers</summary>

1. Recovery.
2. No device answered.
3. The Endpoint, about the Root Port's transmitter.
4. Two.
5. `LnkCap` and `LnkSta`.
6. Correctable.
7. 15 per codeword.
8. No.
9. PCIe's.
10. BER is at or below 1E-12 with about 95% confidence.

</details>

## 10. Resources

- [Linux PCIe AER guide](https://docs.kernel.org/7.0/PCI/pcieaer-howto.html). Free. Read this first for error handling.
- [Intel's link equalization page](https://intel.com/content/www/us/en/docs/programmable/683617/21-1/phy-ip-core-for-pcie-pipe-link-equalization.html). Free, clear on the four phases.
- [Teledyne LeCroy on 112G training](https://cdn.teledynelecroy.com/files/whitepapers/an-lt-testing-for-112g-serdes.pdf). Free PDF.
- [PCIe compliance testing overview](https://graniteriverlabs.com/en-us/technical-blog/pcie-electrical-link-protocol-design-test), Granite River Labs. Free.
- PCI Express Base Specification. Members of PCI-SIG only; ask whether your employer is a member.
- IEEE 802.3. Older editions have been free through the IEEE GET program, from memory, so check.
- *PCI Express Technology*, MindShare. The standard book, covering up to Gen3. From memory.

*Statements without a link are standard engineering knowledge that I did not check against the specifications, which are mostly member-only. Checked Dec 25, 2026.*
