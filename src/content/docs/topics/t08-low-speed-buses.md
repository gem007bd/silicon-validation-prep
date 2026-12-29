---
title: "T08 \u2014 Low-speed buses"
description: "I2C, I3C, SPI, UART, JTAG, MDIO, SPMI"
sidebar:
  label: "T08 Low-speed buses"
  order: 8
---

:::note[What this guide covers]
I2C, I3C, SPI, UART, JTAG, MDIO, SPMI

Practice with the [T08 interview questions](../../questions/t08-low-speed-buses/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 3 hours in all.** First sitting: sections 1 to 3.4 (I2C, SPI, UART, JTAG). Second: the rest and the scenario questions. I2C, SPI and JTAG come up most, so expect detailed questions on them.

1. **I2C:** two open-drain wires with pull-ups, addresses, and an ACK after every byte. Speeds are 100 kHz, 400 kHz, 1 MHz and 3.4 MHz.
2. **I2C edges rise through the pull-up.** Rise time (30% to 70%) = 0.8473 × R × C. Too weak a pull-up or too much capacitance breaks fast modes first.
3. **SPI:** clock, data out, data in, chip select. Push-pull and fast, with no addresses and **no ACK**. A read from an absent device returns all ones or all zeros.
4. **SPI modes:** CPOL is the idle clock level, CPHA picks the sampling edge. Modes 0 and 3 both sample on the rising edge.
5. **UART has no clock wire.** Both ends must agree on baud rate to within about 2 to 3%.
6. **JTAG:** TCK, TMS, TDI, TDO and an optional TRST. TMS steers a 16-state machine, and **five clocks with TMS high always reach reset**.
7. **IDCODE bit 0 is always 1.** All ones usually means nothing is driving TDO. All zeros usually means TDO is stuck low or the chip is dead or held in reset.
8. **I3C** keeps two wires but adds push-pull at 12.5 MHz, dynamic addresses and interrupts on the bus.
9. **MDIO** configures Ethernet PHYs. Clause 22 reaches 32 registers per PHY, and Clause 45 reaches 65,536 per device.
10. **SPMI** connects a processor to its power-management chips: two wires, up to 4 masters and 16 slaves.

## 2. Why it matters

**5 of 21 jobs** name one of these buses: #1, 4, 13, 16 and 17.

| Bus | Jobs (from [the 21 jobs](../../jobs/)) |
|---|---|
| I2C and SPI | 3 jobs each: NVIDIA #1, Infineon #13, Ayar Labs #17 |
| JTAG | 3 jobs: Intel #4, Etched #16, Ayar Labs #17 |
| UART | 2 jobs: NVIDIA #1, Etched #16 |
| I3C | NVIDIA #1 |
| MDIO | Infineon #13 |
| SPMI | Intel #4 |

The count undersells the topic. These buses are how you reach everything else at bring-up: the regulator is on I2C or SPMI, the boot flash is on SPI, the first message comes over UART, and JTAG works when nothing else does.

## 3. Core concepts

### 3.0 The basics in plain words

- **A bus** is a shared set of wires with rules about who talks when.
- **Synchronous** buses send a clock wire. **Asynchronous** ones (UART) don't, so both ends must count time the same way.
- **Push-pull** outputs drive both high and low, so edges are fast. Two drivers that disagree fight each other.
- **Open-drain** outputs only pull low, and a resistor pulls the line back up. Many devices can share the wire safely, but the rising edge is slow.
- **Controller and target** are the current names for what older documents call master and slave.

| Bus | Wires | Clock | Typical speed | Who is addressed | Error check |
|---|---|---|---|---|---|
| I2C | 2 | Yes | 0.1 to 1 MHz | 7-bit address | ACK bit |
| I3C | 2 | Yes | 12.5 MHz | Dynamic 7-bit address | Parity, some CRC |
| SPI | 4 or more | Yes | 10 to 100+ MHz | Chip-select wire | None |
| UART | 2 | No | 115,200 baud | Point to point | Optional parity |
| JTAG | 4 or 5 | Yes | 1 to 50 MHz | Position in the chain | None in the protocol |
| MDIO | 2 | Yes | 2.5 MHz | PHY address | None |
| SPMI | 2 | Yes | Up to 26 MHz | 4-bit address | Parity |

*Typical speeds for SPI, UART and JTAG are common practice, not limits from a standard.*

### 3.1 I2C

```
 SDA ‾\__[ 7-bit address ][R/W][A]=[ data byte ][A]= ... ___/‾
 SCL ‾‾‾\_/‾\_/‾\_ ...                                  _/‾‾‾
      START                    ACK: receiver pulls SDA low    STOP
```

- **START** is SDA falling while SCL is high. **STOP** is SDA rising while SCL is high. At all other times SDA may change only while SCL is low.
- **ACK** means the receiver pulled SDA low on the ninth clock. **NACK** means nobody did.
- **Repeated START** changes direction without releasing the bus. Register reads use it: write the register number, repeated START, then read.
- **Clock stretching:** a slow target may hold SCL low to make the controller wait. It is optional ([NXP](https://www.NXP.com/docs/en/user-guide/UM10204.pdf)).

**The numbers that matter** ([NXP UM10204](https://www.NXP.com/docs/en/user-guide/UM10204.pdf)):

| | Standard, 100 kHz | Fast, 400 kHz | Fast-mode Plus, 1 MHz |
|---|---|---|---|
| Maximum rise time | 1,000 ns | 300 ns | 120 ns |
| Data setup, minimum | 250 ns | 100 ns | 50 ns |
| Maximum time until data/ACK is valid | 3.45 µs | 0.9 µs | 0.45 µs |
| Maximum bus capacitance | 400 pF | 400 pF | 550 pF |

**Choosing the pull-up** ([TI](https://ti.com/lit/SLVA689)):

```
 R max = rise time / (0.8473 × C)         slower than this and edges are late
 R min = (VDD − VOL max) / IOL            stronger than this and devices can't pull low
```

TI's example: 3.3 V, 200 pF, 400 kHz gives 967 Ω to 1.77 kΩ. The common habit of fitting 4.7 kΩ would fail there.

**Relatives:** SMBus and PMBus use the same wires with stricter rules, such as a clock-low timeout. PMBus is how you read voltage, current and temperature from many regulators.

:::tip[Example: A sensor that NACKs its address]
A temperature sensor never answers on I2C. A logic analyzer shows the START, the 7-bit address 0x48 and a NACK on the ninth clock. The schematic shows the sensor's address pin tied high, which makes its address 0x49. Changing the address in software makes it ACK. Had there been no activity on the bus at all, the next check would have been the pull-up resistors.

```mermaid
sequenceDiagram
  participant C as Controller
  participant S as Sensor
  C->>S: START, address 0x48, write
  S--xC: NACK (no device at 0x48)
  Note over C,S: Address pin tied high, so the real address is 0x49
  C->>S: START, address 0x49, write
  S-->>C: ACK
  C->>S: register 0x00, repeated START, read
  S-->>C: temperature bytes, then NACK and STOP
```
:::

### 3.2 SPI

```
 CS   ‾‾\____________________________/‾‾
 SCLK ____/‾\_/‾\_/‾\_ ... _/‾\_________     mode 0: idle low, sample on rising edge
 MOSI ---<b7 ><b6 ><b5 > ... <b0 >------
 MISO ---<b7 ><b6 ><b5 > ... <b0 >------     both directions at once
```

| Mode | CPOL | CPHA | Clock idles | Sample on |
|---|---|---|---|---|
| 0 | 0 | 0 | Low | Rising |
| 1 | 0 | 1 | Low | Falling |
| 2 | 1 | 0 | High | Falling |
| 3 | 1 | 1 | High | Rising |

([Analog Devices](https://www.analog.com/en/resources/analog-dialogue/articles/introduction-to-spi-interface.html))

- **One chip select per device** is the usual wiring. If two are active at once, their outputs collide on MISO.
- **Dual and quad SPI** use 2 or 4 data wires. Boot flash often does, for faster loading.
- **Reads fail before writes as you speed up.** On a read, the clock travels to the device, the device responds, and the data travels back. That whole round trip has to fit in half a clock period. At 50 MHz, half a period is 10 ns.

:::tip[Example: Every byte shifted by one bit]
A SPI flash returns its ID as 0x7F instead of 0xEF. Every value looks shifted by one bit. The flash expects mode 0 (sample on the rising edge), but the controller was set to mode 1 (sample on the falling edge). On a logic analyzer, decoding the same capture as mode 0 shows the correct 0xEF. Fixing the controller's CPHA setting fixes the reads.

```mermaid
flowchart LR
  C["Controller<br/>set to mode 1"] -- "SCLK, MOSI, CS" --> F["Flash expects mode 0"]
  F -- MISO --> C
  C --> R["Reads 0x7F<br/>bits shifted by one"]
  FIX["Set CPOL=0, CPHA=0"] --> OK["Reads 0xEF"]
```
:::

### 3.3 UART

```
 idle ‾‾‾\____/ b0 X b1 X b2 X b3 X b4 X b5 X b6 X b7 /‾‾‾‾‾ idle
          start            data, LSB first             stop
```

The receiver starts timing at the falling edge of the start bit and samples the middle of each bit. Any clock difference adds up until the stop bit. Analog Devices works this out as a total mismatch of **±3.3% on a clean link and ±2% on a poor one**, for 8 data bits and 16× sampling ([ADI](https://www.analog.com/en/resources/technical-articles/determining-clock-accuracy-requirements-for-uart-communications.html)). That budget covers both ends together.

**8N1** means 8 data bits, no parity, 1 stop bit, so 115,200 baud carries at most 11,520 bytes per second.

:::tip[Example: A console that prints garbage when hot]
The debug console prints clean text at room temperature but garbage at 85 °C. The board's UART clock comes from an internal RC oscillator, which drifts with heat. The engineer measures the bit time with a scope: at hot it is 4% too long, beyond the roughly ±3.3% total that a clean link tolerates. Switching the UART to the crystal clock fixes it.

```mermaid
flowchart LR
  ST["Start bit:<br/>receiver starts timing"] --> B["Samples the middle<br/>of each of 8 bits"] --> SP["Stop bit"]
  CLK["Clock error adds up<br/>bit by bit"] -.-> SP
  SP --> R{"Total error under<br/>about 3%?"}
  R -- no --> G["Garbage characters"]
```
:::

### 3.4 JTAG

**Five signals:** TCK (clock), TMS (steers the state machine), TDI (data in), TDO (data out), and optional TRST (reset).

```
 Test-Logic-Reset ─> Run-Test/Idle ─> Select-DR ─> Capture-DR ─> Shift-DR ─> Exit ─> Update-DR
                                         │
                                         └──────> Select-IR ─> Capture-IR ─> Shift-IR ─> Exit ─> Update-IR
```

*Simplification: the two Pause states and second Exit states are left out. The full machine has 16.*

- **TMS is sampled on the rising edge of TCK,** and five TCKs with TMS high reach Test-Logic-Reset from any state ([AMD](https://docs.amd.com/r/en-US/ug860-spartan-ultrascale-config/TAP-Controller-and-Architecture)). TDO changes on the falling edge.
- **Capture, Shift, Update:** load a value in parallel, move it along serially, then apply it. The IR path chooses *which* register, and the DR path moves the data.
- **Chain:** devices connect TDO to TDI, with TCK and TMS shared. Everything shifts together, like one long shift register.

| Instruction | Selects |
|---|---|
| BYPASS (all ones) | A 1-bit register, to skip this device quickly |
| IDCODE | The 32-bit identity register |
| SAMPLE/PRELOAD | Watch pins, or load values without disturbing them |
| EXTEST | Drive and read the pins, to test board wiring |

**IDCODE layout** ([field guide](https://www.fpgarelated.com/glossary/idcode)):

```
 31      28 27                12 11              1  0
 [ version ][   part number    ][ manufacturer   ][ 1 ]
```

After reset, a device that has an ID register selects it. A device without one selects BYPASS, which captures 0. So the first bit out tells you which kind it is. That is why bit 0 of an IDCODE is always 1.

**How to find the chain length:** shift in many ones as instructions, which puts every device in BYPASS. Then shift zeros through the data path to flush it, send a single 1, and count the clocks until it appears on TDO. That count is the number of devices.

**Beyond board test:** debuggers use the same port to halt processors and read memory, and testers use it to run built-in tests. Arm's SWD does the debug job with two wires.

:::tip[Example: Reading the chip ID through JTAG]
On day one, the team connects a JTAG probe and reads the IDCODE of each device on the chain. The chain should hold two devices, but the probe finds one. The second device's TDO was not connected through to the next TDI on the board. A wire fixes the chain, both IDCODEs read correctly, and the team knows power, clock and pins of both parts are alive.

```mermaid
flowchart LR
  PR["JTAG probe"] -- TDI --> D1["Device 1<br/>IDCODE ok"]
  D1 -- "TDO to TDI<br/>(open on the board)" --> D2["Device 2<br/>not found"]
  D2 -- TDO --> PR
  PR -- "TCK, TMS to both" --> D1
```
:::

### 3.5 I3C

I3C keeps I2C's two wires and fixes its main weaknesses.

| | I2C | I3C |
|---|---|---|
| Drive | Open-drain always | [Push-pull whenever possible](https://en.wikipedia.org/wiki/I3C_(bus)) |
| Speed | Up to 1 MHz in common use | 12.5 MHz, more in HDR modes |
| Addresses | Fixed by the part | [Assigned at start-up](https://docs.kernel.org/driver-api/i3c/protocol.html) from a 48-bit ID |
| Interrupts | Extra wire per device | In-band, on the same two wires |
| Clock stretching | Allowed | Not supported |

**Mixed buses work, with conditions.** I2C devices should have 50 ns spike filters, so they ignore the fast pulses. They must be listed in software, because they can't be discovered. A device that needs clock stretching can't share the bus.

:::tip[Example: Addresses assigned at start-up]
A board replaces several I2C sensors with I3C ones. At start-up, the controller runs dynamic address assignment: each device answers with its 48-bit ID and gets a short address. One sensor keeps getting a different address each boot, which broke a test that hard-coded it. The test now looks the device up by its 48-bit ID instead.

```mermaid
sequenceDiagram
  participant C as I3C controller
  participant A as Sensor A
  participant B as Sensor B
  C->>A: ENTDAA (assign addresses)
  A-->>C: 48-bit ID
  C->>A: you are 0x08
  B-->>C: 48-bit ID
  C->>B: you are 0x09
  Note over C,B: Order can change, so find devices by ID, not by address
```
:::

### 3.6 MDIO

A MAC uses MDIO to configure and monitor Ethernet PHYs. MDC is the clock (2.5 MHz in the original standard, though newer parts go faster) and MDIO is the data ([overview](https://en.wikipedia.org/wiki/Management_Data_Input/Output)).

| | Clause 22 | Clause 45 |
|---|---|---|
| Start bits | 01 | [00](https://intel.com/content/www/us/en/docs/programmable/683130/21-4/mdio-frame-format-clause-45.html) |
| Reaches | 32 PHYs × 32 registers | 32 ports × 32 devices × 65,536 registers |
| A read takes | 1 frame | 2 frames: set the address, then read |

- **Turnaround:** on a read, two bit times let the MAC release the wire and the PHY take over.
- **Classic trap:** in Clause 22 register 1, the link-status bit latches low. After a drop, the first read reports the old failure and the second gives the current state. **Read it twice.**

:::tip[Example: Clause 22 or 45?]
A script reads an Ethernet PHY's link status with Clause 22 and gets 0xFFFF. The new 25G PHY only answers Clause 45 frames, which start with 00 and add a device address. With a Clause 45 read of device 1, register 1, the status reads correctly, and the link-up bit is set.

```mermaid
flowchart LR
  MAC["MAC"] -- "MDC clock, MDIO data" --> PHY["PHY"]
  MAC --> C22["Clause 22 read<br/>start 01"] --> X["0xFFFF: no answer"]
  MAC --> C45["Clause 45 read<br/>start 00, device 1, register 1"] --> OK["Link status read correctly"]
```
:::

### 3.7 SPMI

SPMI links a processor to its power-management chips, so voltage can change quickly and in a known time. Facts from the [MIPI overview](https://www.mipi.org/hubfs/MIPI_SPM_Interface_Overview_r01.pdf):

- Two wires, SCLK and SDATA, up to **4 masters and 16 slaves**, with bus arbitration.
- 32 kHz to 15 MHz (low speed) or to 26 MHz (high speed).
- Commands for reset, sleep, shutdown and wake-up, plus register reads and writes.
- Odd parity for error detection. Version 2.0 added ACK/NACK on some commands.

**Why validation cares:** if the chip asks for more voltage and the request is lost or late, the failure looks like a random logic error under load. Capture the bus and the rail on one time axis.

:::tip[Example: Checking voltage-change timing on SPMI]
A power test must prove that the core rail moves from 0.70 V to 0.85 V within 20 µs of the request. The engineer triggers a logic analyzer on the SPMI write to the PMIC and puts a scope on the rail. The write lands, and the rail settles 14 µs later. Lining up both captures on the same trigger turns "it seems fast" into a measured number.

```mermaid
sequenceDiagram
  participant SoC as SoC (SPMI master)
  participant PMIC as PMIC (SPMI slave)
  participant Rail as Core rail
  SoC->>PMIC: register write: 0.85 V
  PMIC->>Rail: change output
  Rail-->>Rail: settles 14 µs later (scope)
```
:::

## 4. How a validation engineer uses it

| At this point | You use |
|---|---|
| Rails come up | I2C, PMBus or SPMI to read regulator status |
| First sign of life | JTAG IDCODE |
| Boot code loads | SPI flash traffic on a logic analyzer |
| Boot messages | UART |
| Chip hangs | JTAG to halt and read state |
| Characterization | I2C or PMBus to step voltage and log temperature |

**Scenario: a temperature sensor works at 100 kHz and gives NACKs at 400 kHz (illustrative)**

The bus is 1.8 V with 4.7 kΩ pull-ups and about 100 pF.

| Step | Do | Finding |
|---|---|---|
| 1 | Confirm the sensor supports 400 kHz and the address is the same | Yes, both |
| 2 | Scope SDA and SCL **at the sensor** with a low-capacitance probe | Slow, curved rising edges |
| 3 | Measure rise time from 30% to 70% | About 400 ns |
| 4 | Compare with the limits | Fine for 100 kHz (1,000 ns), too slow for 400 kHz (300 ns) |
| 5 | Calculate it: 0.8473 × 4.7 kΩ × 100 pF | 398 ns, which matches |
| 6 | Change to 2.2 kΩ | 186 ns by calculation; NACKs stop |
| 7 | Check the low level is still valid | (1.8 − 0.36) V ÷ 2 mA = 720 Ω minimum, so 2.2 kΩ is safe |

**Why this answer scores well:** it predicts the number before changing the part, and it checks the other limit afterwards.

## 5. Common failures & how they're debugged

| Symptom | Likely causes | First checks |
|---|---|---|
| I2C: NACK on the address | Wrong address (7-bit against 8-bit form), device off or in reset | Power, reset, address straps, scan all addresses |
| I2C: works slowly, fails fast | Rise time, too much capacitance, no support for clock stretching | Rise time at the far device, pull-up value |
| I2C: SDA stuck low | A target was interrupted mid-byte | [Nine clock pulses](https://www.NXP.com/docs/en/user-guide/UM10204.pdf), then STOP, then a power cycle |
| I2C: low level sits too high | Pull-up too strong, series resistor, level shifter | Low voltage at each device |
| SPI: all data shifted by one bit | Wrong mode (CPHA) | Compare clock edges with the datasheet |
| SPI: reads all ones or zeros | Chip select, MISO not driven, device off | CS at the device, read the ID register |
| SPI: writes work, fast reads fail | Round-trip delay | Slow the clock, delay the sampling point |
| UART: garbage characters | Baud rate, inverted polarity, wrong voltage level | Measure the shortest pulse: 8.68 µs at 115,200 |
| UART: later bits wrong, early bits right | Clock mismatch near the limit | Measure baud on both sides |
| JTAG: all ones | TDO not driven, cable, TRST held, no power | See question 10 |
| JTAG: ID is shifted or changes | Signal quality on TCK, wrong chain length | Slow TCK, scope TCK at the last device |
| MDIO: always 0xFFFF | Wrong PHY address or clause, PHY in reset | Scan 32 addresses, check reset and MDC |

**A tool note:** a logic analyzer shows clean ones and zeros, so it hides slow edges and bad levels. If the decode looks wrong, go back to the oscilloscope.

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| ACK / NACK | Receiver pulls the line low to accept, or leaves it high |
| Arbitration | Rules for deciding who wins when two devices start together |
| Baud | Symbols per second |
| Boundary scan | Testing board connections by driving and reading pins through JTAG |
| BSDL | File that describes a chip's JTAG registers |
| BYPASS | 1-bit JTAG register that skips a device |
| CCC | I3C common command code |
| Clause 22 / 45 | The original and extended MDIO formats |
| Clock stretching | A target holds SCL low to slow the controller |
| CPOL / CPHA | SPI clock polarity and phase |
| Daisy chain | Devices wired output to input |
| IBI | I3C in-band interrupt |
| IDCODE | 32-bit JTAG identity register |
| Level shifter | Circuit that joins buses at different voltages |
| Open-drain | Output that can only pull low |
| PMBus | Power-management protocol on I2C wiring |
| Pull-up | Resistor that returns a line to high |
| Push-pull | Output that drives both high and low |
| Repeated START | A new START with no STOP before it |
| SWD | Arm's two-wire debug port |
| TAP | JTAG test access port and its state machine |
| Turnaround | Gap in which a shared wire changes driver |

## 7. Hands-on practice

- [ ] **Exercise 1: predict I2C edges** (Python only, 20 minutes)
  1. Save the code as `i2c_rise.py` and run it.
  2. Find the row that matches the scenario in section 4: 4.7 kΩ at 100 pF. It passes 100 kHz only.
  3. Double the capacitance, as if someone clipped on a long cable. Which pull-up still works at 400 kHz?

```python
import math

VDD, VOL, IOL = 1.8, 0.36, 2e-3        # VDD <= 2 V: VOL max is 0.2 x VDD at 2 mA
K = math.log((1 - 0.3) / (1 - 0.7))    # RC time from 30% to 70% of VDD
MODES = {"100 kHz": 1000e-9, "400 kHz": 300e-9, "1 MHz": 120e-9}   # max rise time

rp_min = (VDD - VOL) / IOL
print(f"K = {K:.4f}, Rp min = {rp_min:.0f} ohm")
for cb in (50e-12, 100e-12, 200e-12, 400e-12):
    for rp in (1000, 2200, 4700, 10000):
        tr = K * rp * cb
        ok = [mode for mode, limit in MODES.items() if tr <= limit]
        print(f"Cb {cb*1e12:4.0f} pF  Rp {rp:6d}  tr {tr*1e9:6.0f} ns  ok: {', '.join(ok) or 'none'}")
```

  From the output when I ran it: at 100 pF, 4.7 kΩ gives 398 ns and 2.2 kΩ gives 186 ns. At 200 pF, only 1 kΩ still meets 400 kHz.

- [ ] **Exercise 2: triage a JTAG ID** (Python only, 20 minutes)
  1. Save the code as `idcode.py` and run it. `0x4BA00477` is a widely seen Arm debug-port ID.
  2. Look at the last line. That word is the real ID shifted by one bit, yet bit 0 is still 1. So **bit 0 is a quick check, not proof**. Always compare the whole value with the datasheet.

```python
def decode_idcode(word):
    if word == 0xFFFFFFFF:
        return "all ones: TDO floating high, or nothing is driving the chain"
    if word == 0:
        return "all zeros: TDO stuck low, no power, or TAP held in reset"
    if not word & 1:
        return "bit 0 is 0: device is in BYPASS, or the bits are misaligned"
    return (f"version {word >> 28}, part 0x{(word >> 12) & 0xFFFF:04X}, "
            f"manufacturer 0x{(word >> 1) & 0x7FF:03X}")


for word in (0x4BA00477, 0xFFFFFFFF, 0x00000000, 0x4BA00477 << 1 & 0xFFFFFFFF, 0x4BA00477 >> 1):
    print(f"0x{word:08X}  {decode_idcode(word)}")
```

  Output when I ran it:

```text
0x4BA00477  version 4, part 0xBA00, manufacturer 0x23B
0xFFFFFFFF  all ones: TDO floating high, or nothing is driving the chain
0x00000000  all zeros: TDO stuck low, no power, or TAP held in reset
0x974008EE  bit 0 is 0: device is in BYPASS, or the bits are misaligned
0x25D0023B  version 2, part 0x5D00, manufacturer 0x11D
```

- [ ] **Exercise 3: see why baud error matters** (Python only, 20 minutes)
  1. Save the code as `uart_decode.py` and run it.
  2. It uses perfect edges and no sampling error, so ±4% still works and ±5.5% fails. Real links have less room, which is why the published limits are 2 to 3.3%.
  3. Change the frame to 7 data bits. Does the tolerance grow or shrink? Why?

```python
def frame(byte):
    """8N1: start bit 0, eight data bits LSB first, stop bit 1."""
    return [0] + [(byte >> i) & 1 for i in range(8)] + [1]


def receive(bits, error):
    """Sample each bit centre with a receiver clock that is off by `error`."""
    got = []
    for n in range(10):
        t = (n + 0.5) * (1 + error)          # time in transmitter bit periods
        got.append(bits[int(t)] if int(t) < len(bits) else 1)
    value = sum(bit << i for i, bit in enumerate(got[1:9]))
    return value, got[0] == 0 and got[9] == 1


for error in (0, 0.02, 0.04, 0.055, 0.07, -0.04, -0.055, -0.07):
    bad = 0
    for byte in range(256):
        # back-to-back frames: another start bit follows
        value, framed = receive(frame(byte) + frame(0x55), error)
        bad += value != byte or not framed
    print(f"clock error {error:+6.1%}: {bad:3d} of 256 bytes wrong")
```

- [ ] **Exercise 4: decode real captures without hardware** (1 hour)
  1. Install PulseView, the free viewer from the sigrok project. The [getting-started page](https://sigrok.org/wiki/Getting_started_with_a_logic_analyzer) walks through I2C and UART decoding.
  2. Get the [example captures](https://sigrok.org/wiki/Example_dumps) and open an I2C, an SPI and a UART file.
  3. Decode the first bytes by hand from the waveform, then add the decoder and compare.
  4. Set the wrong SPI mode or baud rate on purpose, and learn what the mistake looks like.

  *I checked the pages for this exercise, but didn't run the tool.*

## 8. Interview questions

### Theory

**1. Why does I2C use open-drain outputs?**
So several devices can share a wire without fighting. Any device can pull low, and none drives high. That gives ACK, clock stretching and arbitration for free. The cost is a slow rising edge set by the pull-up and the capacitance.

**2. How do you choose an I2C pull-up?**
The maximum comes from rise time: R = tr ÷ (0.8473 × C). The minimum comes from how much current a device can sink: (VDD − VOL) ÷ IOL. Pick a value between them, lower for speed and higher for power. If the range is empty, reduce capacitance or split the bus with a buffer.

**3. I2C or SPI for a new sensor?**
I2C if pins are scarce, there are many devices and data is slow. SPI if you need speed or continuous data. SPI has no ACK, so I would add an ID check and a CRC if the device supports one.

**4. Explain the four SPI modes.**
CPOL sets the idle level of the clock. CPHA chooses whether data is sampled on the first or second edge. Modes 0 and 3 sample on rising edges, and 1 and 2 on falling edges. A wrong CPHA usually shows as data shifted by one bit.

**5. How does UART work without a clock, and how accurate must the clocks be?**
The receiver starts on the falling edge of the start bit and samples each bit centre by counting its own clock. The error builds up over about 9.5 bits. The total mismatch between both ends should stay within about 2 to 3%.

**6. Walk through reading an IDCODE.**
Hold TMS high for five TCKs to reach Test-Logic-Reset, which selects IDCODE if the device has one. Move through Run-Test/Idle, Select-DR and Capture-DR to Shift-DR. Clock out 32 bits, LSB first, and raise TMS on the last bit. Check that bit 0 is 1, then compare the manufacturer, part and version.

**7. What is boundary scan for?**
It tests board connections without probes. EXTEST drives a pin on one chip and reads the connected pin on another, so it finds opens and shorts under BGA packages. The chips' normal logic doesn't have to work.

**8. What does I3C improve over I2C?**
Push-pull drive at 12.5 MHz, addresses assigned at start-up, and interrupts on the same two wires. It can share a bus with I2C devices that have spike filters and don't stretch the clock.

### Scenario

**9. A sensor answers at 100 kHz and gives NACKs at 400 kHz. What do you measure?**
Rise time on SDA and SCL at the sensor, from 30% to 70%. The limit drops from 1,000 ns to 300 ns between those modes. Then the low level, setup time, and whether the device stretches the clock. If the edges are slow, I calculate R × C to confirm, fit a stronger pull-up within the current limit, and retest over temperature.

**10. JTAG reads an IDCODE of all ones on first silicon. What next?**
All ones usually means that nothing drives TDO, so I am reading the pull-up. It says little about the chip yet.
1. Check the I/O rail for the JTAG pins and the adapter's reference voltage.
2. Check TRST is released and any test-enable straps are right.
3. Scope TCK, TMS and TDI **at the chip**, then TDO during Shift-DR, the only time it should be driven.
4. Slow TCK to 1 MHz or less, and try the same cable on a known-good board.
5. If inputs are good and TDO stays undriven, try a second part, then check the pinout and bonding with the package team.

All zeros would point elsewhere: TDO shorted or driven low, or a TAP without power.

**11. The chain has three devices and you see only two IDs.**
A device without an ID register gives a single 0 bit, so parse the stream bit by bit before assuming a fault. Then measure the chain length with BYPASS. If the length is also two, look for a bypass resistor, a missing part, or a device whose test port is disabled by a strap.

**12. A firmware crash leaves the I2C bus dead until a power cycle.**
The controller probably reset in the middle of a read, while the target was driving a 0. The target still waits for clocks. Send up to nine clocks until SDA goes high, then a STOP. The permanent fix is to run that recovery at every start-up and use a timeout. Add a test that resets the controller at random points during traffic.

**13. The boot flash works at 25 MHz and fails at 50 MHz.**
Check the round trip first: clock out, flash output delay, data back. Half a period falls from 20 ns to 10 ns. Then check that the controller's sampling delay is set, that the flash read command has enough dummy cycles for that speed, and the clock's signal quality. Reading a known pattern while sweeping the sampling delay shows the size of the window.

**14. UART prints garbage on some boards only.**
If it is always garbage, measure a bit width: 8.68 µs is right for 115,200. Compare the board's oscillator with a good board. If it changes with temperature, suspect an internal oscillator near the limit. If the text turns bad at a certain point in boot, look at a clock switch in firmware that didn't update the baud divider.

**15. The Ethernet link is up, but software reports it as down.**
Read MDIO register 1 twice. The link bit latches low, so one read can report an old event. If the second read shows the link up, fix the software and then ask why the link dropped earlier.

**16. The chip fails only when it changes performance state. Where do these buses come in?**
Voltage changes travel over SPMI, I2C or a similar bus to the regulator. Capture the bus, the rail at the die and the clock change together. Check that the voltage rises before the frequency does, that commands are accepted, and that the regulator settles in the time firmware allows.

**17. Tell me about a time you used JTAG, I2C or SPI in debug.**
Have one real case ready: symptom, what you captured, what it ruled out, and the fix. Leave out confidential details.

## 9. Self-check quiz

1. What creates an I2C START?
2. What is the maximum rise time at 400 kHz?
3. Which SPI modes sample on the rising edge?
4. How does SPI tell you that a device is missing?
5. Which bit does UART send first?
6. How many TCKs with TMS high guarantee a TAP reset?
7. What is bit 0 of an IDCODE, and why?
8. Name one I2C feature that I3C doesn't support.
9. Why do you read the MDIO link-status bit twice?
10. What does SPMI usually connect to?

<details>
<summary>Answers</summary>

1. SDA falls while SCL is high.
2. 300 ns.
3. Modes 0 and 3.
4. It doesn't. You read all ones or zeros, so check an ID register.
5. The least significant bit, after the start bit.
6. Five.
7. Always 1, so it can be told apart from BYPASS, which captures 0.
8. Clock stretching. (10-bit addresses also count.)
9. It latches low, so the first read may show an old drop.
10. Power-management chips.

</details>

## 10. Resources

- [NXP UM10204, the I2C specification](https://www.NXP.com/docs/en/user-guide/UM10204.pdf) (free). Read the timing tables.
- [TI SLVA689, pull-up calculation](https://ti.com/lit/SLVA689) (free, short).
- [Analog Devices, Introduction to SPI](https://www.analog.com/en/resources/analog-dialogue/articles/introduction-to-spi-interface.html) (free).
- [All About Circuits, JTAG TAP state machine](https://www.allaboutcircuits.com/technical-articles/jtag-test-access-port-tap-state-machine/) (free). The page swaps the labels of the IR and DR paths, so check them against the AMD page above.
- [Linux kernel, I3C protocol](https://docs.kernel.org/driver-api/i3c/protocol.html) (free). It uses the older master and slave terms.
- IEEE 1149.1 is the JTAG standard. Paid.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
