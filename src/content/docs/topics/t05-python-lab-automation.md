---
title: "T05 \u2014 Python for lab automation"
description: "PyVISA/SCPI, pytest, pandas/matplotlib, data parsing, logging, MATLAB basics for measurement data"
sidebar:
  label: "T05 Python for lab automation"
  order: 5
---

:::note[What this guide covers]
PyVISA/SCPI, pytest, pandas/matplotlib, data parsing, logging, MATLAB basics for measurement data

Practice with the [T05 interview questions](../../questions/t05-python-lab-automation/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 hours in all.** First sitting: sections 1 to 3. Second: exercise 1 and the theory questions. Third: the scenarios and live-coding practice.

1. **Stack:** test → driver class → PyVISA → VISA library → USB, LAN or GPIB → instrument.
2. **SCPI is text commands.** A `?` means the instrument will answer: `VOLT 0.75` sets, `VOLT?` asks.
3. **`query()` is `write()` followed by `read()`** ([PyVISA docs](https://pyvisa.readthedocs.io/en/latest/introduction/communication.html)).
4. **Most first-day failures are the termination character or the timeout.**
5. **`*OPC?` returns 1 only after pending commands finish** ([Keysight](https://rfmw.em.keysight.com/bihelpfiles/Truevolt/WebHelp/US/Content/__I_SCPI/IEEE-488_Common_Commands.htm)). Use it instead of guessing with `sleep()`.
6. **Read the error queue after each setup** (`SYST:ERR?`). Instruments often ignore bad commands silently.
7. **Fixtures put hardware back in a safe state**, even when a test fails.
8. **Save raw data and context:** chip ID, board, firmware, temperature, instrument calibration, script version.
9. **Separate "chip failed" from "test couldn't run".** They need different people.
10. **Simulate instruments** so the code can be tested without a bench.

## 2. Why it matters

**16 of 21 jobs name Python:** #2, 3, 4, 5, 6, 7, 8, 12, 13, 14, 15, 16, 17, 18, 19 and 21. Google #11 also asks for automated test scripts without naming a language. (Counted from short summaries of [the 21 jobs](../../jobs/).)

| What the posting asks | Jobs |
|---|---|
| Lab automation that other people rely on | NVIDIA #2 |
| Tools and infrastructure for silicon labs | Apple #7 and #8 |
| Parsing, logging and test control, growing into automation | Infineon #13 |
| Automated chip and board tests with compliance reports | Astera Labs #15 |

## 3. Core concepts

### 3.0 The basics in plain words

- **Why automate:** a person can take a few dozen careful readings a day. A script takes thousands, in the same way each time, overnight.
- **An instrument is a small server.** You send it a line of text and it may send one back.
- **An address** says which instrument, as a URL does. **A session** is the open connection to it.
- **A test** is three steps: set the conditions, measure, compare with a limit.
- **pytest** finds functions whose names start with `test_`, runs them and reports each `assert` that fails.
- **pandas** is a table in memory. Each column is one quantity and each row is one measurement.

### 3.1 The layers

```
 pytest test          "at 0.75 V the link must train"
      │
 Driver class         psu.set_voltage(0.75)        <- only this layer knows SCPI
      │
 PyVISA               inst.write("VOLT 0.750")
      │
 VISA library         vendor library or pyvisa-py
      │
 USB / LAN / GPIB     instrument
```

This is the usual rule of hiding a dependency behind an interface. Changing the supply vendor should change one class and no tests.

:::tip[Example: Changing the power supply vendor]
The lab replaces one brand of power supply with another. The only code that changes is one driver class that turns `set_voltage()` into the new brand's SCPI commands. All 300 tests keep calling the same interface and run unchanged. When the old supply is used on another bench, a config file picks the right driver.

```mermaid
flowchart TD
  T["Tests"] --> I["Instrument interface<br/>set_voltage, measure_current"]
  I --> D1["Driver: brand A"]
  I --> D2["Driver: brand B"]
  D1 --> V["PyVISA"]
  D2 --> V
  V --> H["Instrument over USB, LAN or GPIB"]
```
:::

### 3.2 SCPI in five minutes

| Command | Meaning |
|---|---|
| `*IDN?` | Identify: maker, model, serial, firmware |
| `*RST` | Return to default settings |
| `*CLS` | Clear event registers and the error queue |
| `*OPC?` | Reply 1 when pending commands are done |
| `SYST:ERR?` | Read the next error from the queue |
| `MEAS:VOLT?` | Measure and return a value (exact form varies) |

The commands starting with `*` come from IEEE 488.2 and are shared by most instruments ([Keysight's list](https://rfmw.em.keysight.com/bihelpfiles/Truevolt/WebHelp/US/Content/__I_SCPI/IEEE-488_Common_Commands.htm)). The rest varies by model, so always use that model's programming guide.

:::tip[Example: A typo the instrument quietly ignored]
A script set the supply's current limit, but the limit never changed. The command had a typo, so the instrument rejected it, put an error in its queue and carried on. Nothing in the script noticed. Now the script reads `SYST:ERR?` after each setup step and stops if the reply is not `0,"No error"`.

```mermaid
sequenceDiagram
  participant S as Script
  participant I as Power supply
  S->>I: *IDN?
  I-->>S: maker, model, serial, firmware
  S->>I: CURR:LIMT 2 (typo)
  S->>I: SYST:ERR?
  I-->>S: -113, "Undefined header"
  Note over S: Stop and report, instead of testing with the wrong limit
```
:::

### 3.3 Three timing problems

- **Command finished?** The instrument accepted the text, but the action is still running. Use `*OPC?`.
- **Signal settled?** The supply says 0.75 V, but the chip hasn't got there. Read back or wait for a known settling time.
- **Reply slow?** Raise `inst.timeout` for long captures. The [docs](https://pyvisa.readthedocs.io/en/latest/introduction/communication.html) also describe `query_delay` for instruments that need a pause between write and read.

:::tip[Example: Measuring before the voltage settled]
A sweep reads current right after setting each voltage, and the first point at each step looks wrong. The supply had accepted the command, but its output was still moving. The fixed script sends the setting, waits for `*OPC?` to return 1, waits a known settling time, then measures. The odd points disappear.

```mermaid
sequenceDiagram
  participant S as Script
  participant P as Supply
  participant DUT as Chip
  S->>P: VOLT 0.75
  S->>P: *OPC?
  P-->>S: 1 (command done)
  Note over P,DUT: Output still settling, wait about 50 ms
  S->>P: MEAS:CURR?
  P-->>S: steady current
```
:::

### 3.4 pytest ideas that map to a lab

| pytest | In the lab |
|---|---|
| Fixture | Connect, configure, hand over, then make safe |
| Fixture scope `session` | Open an instrument once, not once per test |
| `parametrize` | Voltage, temperature and speed corners |
| Marker | `@pytest.mark.thermal` for tests that need the chamber |
| Skip | Equipment is missing |
| Error, not failure | Setup broke, so the chip was never tested |

:::tip[Example: One test, many corners]
A link test needs to run at three voltages and two temperatures. A session fixture opens the supply once, `parametrize` creates one test per voltage, and a `thermal` marker sends the hot cases to the bench with a chamber. The fixture's teardown turns the supply off even when a test fails, so a broken test can't leave a chip powered at a high voltage overnight.

```mermaid
flowchart LR
  FX["Session fixture:<br/>open supply once"] --> P["parametrize:<br/>0.70, 0.75, 0.80 V"]
  P --> T1["test at 0.70 V"]
  P --> T2["test at 0.75 V"]
  P --> T3["test at 0.80 V"]
  T1 --> TD["Teardown:<br/>power off, even on failure"]
  T2 --> TD
  T3 --> TD
```
:::

### 3.5 Data: one row per measurement

```
 timestamp | chip | board | volts | temp_c | mhz | test | value | unit | passed | script_rev
```

Long format like this lets pandas group, pivot and plot without special cases. Keep raw files unchanged, and make every plot from them by script.

:::tip[Example: Why one row per measurement wins]
The first data file had one column per voltage, so every new voltage meant changing the plotting code. The new file has one row per measurement: part, temperature, voltage, frequency, result. Grouping by temperature and plotting pass rate against voltage now takes two lines of pandas, and new conditions need no code changes.

```mermaid
flowchart LR
  RAW["Raw files<br/>never edited"] --> LONG["Long table<br/>one row per measurement"]
  LONG --> G["groupby: part, temperature"]
  G --> PLOT["Plots"]
  G --> REP["Summary report"]
```
:::

### 3.6 MATLAB basics for measurement data

Infineon #13 names MATLAB for analysis, and Astera Labs #15 accepts Python **or** MATLAB. The same steps in both:

| Task | MATLAB | Python |
|---|---|---|
| Load a table | `T = readtable("d.csv")` | `df = pd.read_csv("d.csv")` |
| First element | `x(1)` | `x[0]` |
| Multiply element by element | `a .* b` | `a * b` |
| Fit a line | `p = polyfit(x, y, 1)` | `p = np.polyfit(x, y, 1)` |
| Spectrum | `Y = fft(x)` | `Y = np.fft.fft(x)` |
| Plot | `plot(x, y)` | `plt.plot(x, y)` |

Two traps when moving between them: MATLAB counts from 1, and its `*` is matrix multiplication. The MATLAB column was not run; I had no MATLAB here.

**Worked idea, jitter spectrum:** take the edge times, subtract the ideal edge times to get the time error of each edge, remove the average and slope, then take the FFT. A peak at 100 MHz points to a clock, and one near the regulator's switching frequency points to the supply. Edges exist only where data changes, so fill the gaps by interpolation or use a clock-like pattern.

:::tip[Example: The same fit in MATLAB and Python]
A colleague sends a MATLAB script that fits leakage current against temperature. The engineer runs the same steps in pandas: load the CSV, fit a line, compare slopes. Both give the same slope to four digits, so the team can keep using either tool. A difference usually means 1-based versus 0-based indexing or a column read with the wrong units.

```mermaid
flowchart LR
  CSV["leakage.csv"] --> ML["MATLAB:<br/>readtable, polyfit"]
  CSV --> PY["Python:<br/>read_csv, polyfit"]
  ML --> CMP{"Same slope?"}
  PY --> CMP
  CMP -- no --> CHK["Check indexing and units"]
```
:::

## 4. How a validation engineer uses it

- **Bring-up:** a script that powers up in order, logs current at each step and stops at the first bad value.
- **Debug:** loop a rare failure overnight, and capture only when it happens.
- **Characterization:** sweep voltage, frequency and temperature across many parts.
- **Reporting:** turn thousands of rows into one plot and one sentence.

**Scenario: overnight voltage and frequency sweep (illustrative)**

1. Order the loops by cost. Temperature takes minutes to settle, so it is the outer loop. Voltage and frequency change in milliseconds, so they go inside.
2. At each point: set, wait until settled, read back, run the test, save the row at once.
3. After a hang, power-cycle the chip, record "hang" and go on.
4. Restart from the last saved row if the script stops.
5. In the morning, plot pass/fail per part. One part fails at 1400 MHz and 0.70 V while the others pass.
6. Before calling it a slow part, check that its readback voltage was the same.

## 5. Common failures & how they're debugged

| Symptom | Likely cause | Fix |
|---|---|---|
| Timeout on the first `*IDN?` | Wrong termination, wrong address, instrument in local mode | Set `read_termination` and `write_termination`, list resources, try the vendor tool |
| Query times out but the write works | The command was invalid, so there is no reply | Read `SYST:ERR?` |
| Values shifted by one test | An old reply was left in the buffer | Clear the instrument, always pair each query with one read |
| First point of every sweep is wrong | Not settled | Wait on `*OPC?`, then read back |
| Results differ between stations | Calibration, cable loss, library versions | Log all three, measure a reference part |
| Script works alone, fails in the suite | State left by an earlier test | Reset in the fixture, run tests in random order |
| Chip damaged | No limits in software | Limits in the driver **and** on the supply itself |
| Sweep stopped at 3 a.m. | One exception ended the run | Catch per point, record, recover, continue |
| Data can't be explained later | Conditions weren't saved | Save context with every row |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| VISA | Standard interface for talking to instruments |
| PyVISA | Python wrapper for VISA |
| pyvisa-py | Backend written in Python, no vendor library needed |
| pyvisa-sim | Backend that simulates instruments |
| SCPI | Standard text commands for instruments |
| IEEE 488.2 | Standard behind the `*` commands |
| GPIB | Older parallel instrument bus |
| Resource string | Address such as `TCPIP0::192.0.2.10::inst0::INSTR` |
| Termination | Character that ends a message, often a line feed |
| Timeout | How long to wait for a reply |
| Settling time | Time for a signal to reach its final value |
| Remote sense | Measuring voltage at the load, not at the supply |
| DUT | Device under test |
| Golden unit | Known-good part used to check the setup |
| Driver | Class that hides an instrument's commands |
| Fixture | pytest setup and cleanup code |
| Parametrize | Run one test over many inputs |
| HIL | Hardware in the loop |
| Idempotent | Safe to run twice with the same result |
| Gauge R&R | Study of how much variation comes from the measurement itself |
| Limit file | Pass/fail limits kept outside the code |
| Flaky test | Passes and fails with no real change |

## 7. Hands-on practice

I ran all of this code on Python 3.13 with PyVISA 1.16.2, pyvisa-sim 0.7.1, pandas 3.0.5 and pytest 9.1.1. No hardware is needed.

- [ ] **Exercise 1: control a simulated power supply** (45 minutes)
  1. `pip install pyvisa pyvisa-sim pytest pandas matplotlib`
  2. Save the three files below in one folder.
  3. Run `pytest -v`. All 6 tests should pass.
  4. Change `read_termination` to `"\r"` and run again, so you recognize that failure later.

`bench.yaml` (the simulated instrument, in [pyvisa-sim's format](https://pyvisa.readthedocs.io/projects/pyvisa-sim/en/latest/definitions.html)):

```yaml
spec: "1.1"
devices:
  psu:
    eom:
      TCPIP INSTR:
        q: "\n"
        r: "\n"
    error: ERROR
    dialogues:
      - q: "*IDN?"
        r: "ACME,PSU-SIM,SN001,1.0"
    properties:
      voltage:
        default: 0.75
        getter:
          q: "VOLT?"
          r: "{:.3f}"
        setter:
          q: "VOLT {:.3f}"
        specs:
          min: 0.60
          max: 0.90
          type: float
      output:
        default: 0
        getter:
          q: "OUTP?"
          r: "{:d}"
        setter:
          q: "OUTP {:d}"
        specs:
          valid: [0, 1]
          type: int
resources:
  TCPIP0::192.0.2.10::inst0::INSTR:
    device: psu
```

`psu.py`:

```python
import logging
import pyvisa

log = logging.getLogger("bench.psu")
ADDRESS = "TCPIP0::192.0.2.10::inst0::INSTR"


class PowerSupply:
    """Small driver: tests call methods, only this class knows SCPI."""

    def __init__(self, rm, address, v_max=0.90):
        self.v_max = v_max
        self.inst = rm.open_resource(
            address, read_termination="\n", write_termination="\n")
        self.inst.timeout = 2000  # milliseconds

    def _write(self, cmd):
        log.info("TX %s", cmd)
        self.inst.write(cmd)

    def _query(self, cmd):
        reply = self.inst.query(cmd).strip()
        log.info("TX %s RX %s", cmd, reply)
        return reply

    def identify(self):
        return self._query("*IDN?")

    def set_voltage(self, volts):
        if not 0 < volts <= self.v_max:
            raise ValueError(f"{volts} V is outside the 0-{self.v_max} V limit")
        self._write(f"VOLT {volts:.3f}")
        actual = float(self._query("VOLT?"))
        if abs(actual - volts) > 0.001:
            raise RuntimeError(f"asked for {volts} V, supply reports {actual} V")

    def output(self, on):
        self._write(f"OUTP {int(on)}")

    def is_on(self):
        return self._query("OUTP?") == "1"

    def close(self):
        self.output(False)
        self.inst.close()


def open_sim():
    return PowerSupply(pyvisa.ResourceManager("bench.yaml@sim"), ADDRESS)
```

`test_psu.py`:

```python
import pytest
from psu import open_sim


@pytest.fixture
def psu():
    supply = open_sim()
    yield supply
    supply.close()  # runs even when the test fails


def test_identity(psu):
    assert "PSU-SIM" in psu.identify()


@pytest.mark.parametrize("volts", [0.675, 0.750, 0.825])
def test_voltage_readback(psu, volts):
    psu.set_voltage(volts)


def test_limit_blocks_overvoltage(psu):
    with pytest.raises(ValueError):
        psu.set_voltage(1.2)


def test_output_toggles(psu):
    psu.output(True)
    assert psu.is_on()
```

- [ ] **Exercise 2: make a shmoo plot** (30 minutes)
  1. Save as `shmoo.py`, run it, and open `shmoo.png`.
  2. Find the pass/fail boundary, and explain why it slopes.
  3. Repeat each point five times and plot the pass rate instead. The boundary becomes a band, which is closer to real silicon.

```python
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
rows = []
for volts in np.arange(0.60, 0.91, 0.05):
    for mhz in range(800, 2001, 200):
        fmax = 4000 * (volts - 0.30)          # made-up chip model
        measured = fmax + rng.normal(0, 40)   # run-to-run noise
        rows.append({"volts": round(volts, 2), "mhz": mhz,
                     "passed": mhz <= measured})
df = pd.DataFrame(rows)
df.to_csv("shmoo.csv", index=False)

grid = df.pivot(index="mhz", columns="volts", values="passed").sort_index(ascending=False)
print(grid.replace({True: "P", False: "."}).to_string())

plt.imshow(grid.astype(int), aspect="auto", cmap="RdYlGn")
plt.xticks(range(len(grid.columns)), grid.columns)
plt.yticks(range(len(grid.index)), grid.index)
plt.xlabel("Core voltage (V)")
plt.ylabel("Clock (MHz)")
plt.savefig("shmoo.png", dpi=150)
```

- [ ] **Exercise 3: parse a messy log** (45 minutes)
  1. Save the output of `dmesg` on any Linux machine.
  2. Write a regular expression for timestamp, source and message.
  3. Load it into pandas and list the ten most common sources.
  4. Report how many lines did **not** match. A parser that drops lines silently hides bugs.

## 8. Interview questions

### Theory

**1. What happens when you call `query("*IDN?")`?**
PyVISA writes the text with the write termination, then reads until the read termination, an end signal or the timeout. The instrument parses the command and puts its reply in an output buffer.

**2. `*OPC?`, `*WAI` or `sleep()`?**
`*OPC?` makes your script wait for a reply after the work is done. `*WAI` makes the instrument hold later commands. `sleep()` is a guess: too short is wrong, too long is slow. None of them proves that the voltage at the chip has settled.

**3. Why wrap an instrument in a class?**
Tests stay readable, limits are enforced in one place, the vendor can change, and a simulated version can replace it.

**4. How do you choose fixture scope?**
Session scope for slow connections, function scope for state that must be clean. A common mix is one session connection plus a per-test reset.

**5. How would you store results from 500 parts?**
One row per measurement with full context, in Parquet or a database rather than a spreadsheet. Raw captures go in files that the row points to.

**6. Python is slow. When does it matter?**
Rarely for instruments, because the hardware dominates. It matters for bulk data and tight loops. Then use vectorized NumPy, let the instrument run its own sweep list, or move the loop into firmware.

**7. How do you know a measurement is good enough for the limit?**
Repeat it on one part to get the spread, across operators and stations if possible. If that spread uses a large part of the limit, the pass/fail result isn't trustworthy.

### Scenario

**8. A test fails 1 run in 50. Chip or script?**
Keep the raw data for every run. Run the same test on a golden unit and on the simulator. If the golden unit also fails, look at the script or bench. If only one chip fails, look at whether it follows voltage or temperature.

**9. A sweep takes 40 hours and you have 10.**
Measure where the time goes first. Then reorder the loops so slow settling changes least, replace fixed sleeps, search for the boundary with a binary search instead of a full grid, run stations in parallel, and drop points that never fail.

**10. Two stations give a 3% different power result on one part.**
Swap parts of the setup one at a time: cables, sense wires, meter, fixture. Compare calibration dates, averaging settings and chip temperature. Remote sense wired differently is a common cause.

**11. You get a 20 GB trace log and a hang. How do you start?**
Stream it rather than load it. Find the last good event, then list requests that never got a reply. Compare against a passing log up to the first difference.

**12. A colleague's script set 1.2 V on a 0.75 V rail. What changes?**
Hardware limit on the supply first, then a limit in the driver, limits per product in a config file, a review rule, and a test that proves the limit blocks a bad value. Don't rely on people being careful.

**13. Should an LLM triage regression failures?**
It is useful for grouping similar logs and drafting summaries. Keep pass/fail decisions in deterministic code, link each suggestion to raw lines, and measure how often it is right on failures you have already solved.

**14. Live coding: find the lowest passing voltage.**
Binary search between a known pass and a known fail, and stop at the step size. Say the assumption aloud: pass/fail must be monotonic. Real chips can have holes, so confirm a few points around the answer.

**15. Live coding: a 40 GB log doesn't fit in memory. Find the first error on each link.**
Read line by line and keep only the best answer per link. Compare timestamps, because merged logs may be out of order. Count the lines that don't parse. This version runs and passes its own checks:

```python
import io
import re

LINE = re.compile(r"^(?P<ts>\d+\.\d+)\s+link(?P<link>\d+)\s+(?P<level>\w+)\s+(?P<msg>.*)$")


def first_errors(lines):
    """Return {link: (timestamp, message)} for the first ERROR on each link."""
    first, unparsed = {}, 0
    for line in lines:                      # one line at a time, so memory stays flat
        m = LINE.match(line)
        if not m:
            unparsed += 1
            continue
        link, ts = int(m["link"]), float(m["ts"])
        if m["level"] == "ERROR" and (link not in first or ts < first[link][0]):
            first[link] = (ts, m["msg"])
    return first, unparsed


log = io.StringIO("""\
1.00 link0 INFO up 32GT/s
2.50 link1 ERROR replay timeout
2.10 link1 ERROR bad LCRC
garbage line
3.00 link0 ERROR receiver error
""")
result, skipped = first_errors(log)
assert result == {1: (2.10, "bad LCRC"), 0: (3.00, "receiver error")}
assert skipped == 1
print(result, "unparsed:", skipped)
```

Say the cost aloud: time grows with the log, memory grows only with the number of links. To go faster, split the file by byte ranges at line breaks and merge the per-link minimums.

**16. How would you take a jitter spectrum from captured edge times?**
Fit a straight line through edge number and time. That line is the ideal clock. What's left is the time error of each edge. Apply a window, take the FFT, and read off the peaks. I ran this on simulated data with a 625 kHz tone of 2 ps:

```python
import numpy as np

rng = np.random.default_rng(1)
f0 = 1e9                                          # clock-like pattern: one edge per ns
n = np.arange(100_000)
t = n / f0 + 2e-12 * np.sin(2 * np.pi * 625e3 * n / f0) + rng.normal(0, 0.5e-12, n.size)

slope, offset = np.polyfit(n, t, 1)               # recovered ideal clock
tie = t - (slope * n + offset)                    # time error of each edge
window = np.hanning(n.size)
spectrum = 2 * np.abs(np.fft.rfft(tie * window)) / window.sum()
freq = np.fft.rfftfreq(n.size, d=slope)
peak = spectrum[1:].argmax() + 1
print(f"peak at {freq[peak] / 1e3:.0f} kHz, amplitude {spectrum[peak] * 1e12:.2f} ps")
```

It prints a peak at 620 kHz and 1.70 ps, not exactly 625 kHz and 2 ps. **Be ready to explain why:** the capture lasts 100 µs, so FFT points are 10 kHz apart and the tone falls between two of them. A longer capture gives finer steps.

Then use the frequency to find the source: hundreds of kHz suggests a switching regulator. Two limits to mention: real data has no edge on repeated bits, so fill the gaps or use a clock pattern, and the line fit doesn't behave like a real CDR, which would follow slow jitter.

## 9. Self-check quiz

1. What does a `?` mean in SCPI?
2. Which two PyVISA settings do you check first after a timeout?
3. What does `*CLS` clear?
4. Where should a voltage limit live?
5. Which loop goes outside: temperature or voltage?
6. What is the difference between a pytest failure and an error?
7. Why save each row at once?
8. What is a golden unit for?
9. Why might a query time out when the write succeeded?
10. What must be true for a binary search on voltage to work?

<details>
<summary>Answers</summary>

1. It is a query, so a reply will come.
2. Terminations and the timeout value. Also check the address.
3. The event registers and the error queue.
4. In the supply's own protection, and in the driver.
5. Temperature, because it settles slowly.
6. A failure is a failed check. An error means that setup or cleanup broke.
7. So a crash doesn't lose the night's data.
8. To check the setup, separately from the chip.
9. The command was invalid, so the instrument had nothing to send.
10. Pass/fail changes only once across the range.

</details>

## 10. Resources

- [PyVISA documentation](https://pyvisa.readthedocs.io/en/latest/introduction/communication.html). Free. Start with "Communicating with your instrument".
- [pyvisa-sim documentation](https://pyvisa.readthedocs.io/projects/pyvisa-sim/en/latest/definitions.html). Free.
- [SCPI-99 standard](https://www.ivifoundation.org/downloads/SCPI/scpi-99.pdf). Free PDF. Reference only; link found by search, not read.
- [Rohde & Schwarz SCPI getting-started guide](https://scdn.rohde-schwarz.com/ur/pws/dl_downloads/pdm/cl_manuals/getting_started/1179_4592_01/Remote_Control_SCPI_GettingStarted_en_04.pdf). Free PDF; link found by search, not read.
- *Python for Data Analysis*, Wes McKinney. The standard pandas book. From memory, so check for the current edition.
- pytest documentation, "How to use fixtures". From memory, no link checked.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
