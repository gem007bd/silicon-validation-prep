---
title: "T05 questions \u2014 Python for lab automation"
description: "34 interview questions on python for lab automation, with answers."
sidebar:
  label: "T05 Python for lab automation"
  order: 5
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**34 questions**, from the basics up. 17 of the 21 jobs ask for this topic. Study guide: [T05 — Python for lab automation](../../topics/t05-python-lab-automation/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### Why do validation engineers use Python?

**Answer.** Python is easy to read, quick to write and has libraries for instruments, data and plots. One language covers the whole job.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

16 of the 21 jobs ask for it. It turns a week of manual measurements into a script that runs overnight.

**Step by step**

1. A script sets the instruments.
2. It runs the test on the chip.
3. It saves each result.
4. It compares results with limits and draws a plot.

**Example in the lab *(made up for teaching)***

Measuring 50 voltages by hand takes a morning, with typing mistakes. A 30-line script does it in five minutes and does it the same way every time.

</details>

### What is lab automation?

**Answer.** It means letting a program control the lab equipment and the chip, so that tests run without a person pressing buttons.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Real test plans have thousands of combinations. Nobody can run them by hand, and a program doesn't get tired.

**Step by step**

1. Connect the computer to the instruments.
2. Send commands: set the voltage, start the test.
3. Read the results back.
4. Save them with the settings that were used.

**Example in the lab *(made up for teaching)***

A chamber, a power supply and a chip run all night at 5 temperatures and 20 voltages. In the morning there are 100 results in one table.

</details>

### What is an instrument driver or library?

**Answer.** It is code that knows how to talk to one kind of instrument, so your test can say "set 0.8 volts" and not worry about the details.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without it, every script would repeat low-level commands, and changing to another brand would break all of them.

**Step by step**

1. The library opens a connection by USB or network.
2. It turns a function call into the text command that the instrument knows.
3. It checks for errors and returns the answer as a number.

**Example in the lab *(made up for teaching)***

The lab replaces its power supply with another brand. Only the driver file changes, and 200 test scripts keep working.

</details>

### How would you write a simple voltage sweep in Python?

**Answer.** Loop over a list of voltages. For each one, set it, wait until it settles, run the test, and save the result.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This small pattern is the heart of most lab scripts, and it is a common first coding question.

**Step by step**

1. Make the list of voltages.
2. In the loop, set the voltage and wait.
3. Measure the real voltage and don't trust the setting.
4. Run the test and save voltage and result together.
5. Turn the supply back to a safe value at the end, even if something fails.

**Example in the lab *(made up for teaching)***

The sweep from 0.60 V to 0.80 V shows failures below 0.66 V. The script saved the measured voltage too, which was 5 mV lower than the setting.

</details>

### What is a log file, and why do we parse it?

**Answer.** A log is a text file in which a program writes what happened and when. Parsing means pulling useful facts out of it with code.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Logs can have millions of lines. The answer is usually there, but nobody can read it all.

**Step by step**

1. Look at a few lines to learn the format.
2. Write a pattern that finds time, source and message.
3. Keep only errors or the items you need.
4. Count them or put them in a table.

**Example in the lab *(made up for teaching)***

A 2-million-line log becomes a table of 14 errors. All 14 come from link 3, which nobody had noticed.

</details>

### What are pandas and NumPy?

**Answer.** NumPy works with large arrays of numbers quickly. pandas works with tables, like a spreadsheet controlled by code.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Results from many chips are too big for a spreadsheet, and code gives the same analysis every time.

**Step by step**

1. Load the results into a table.
2. Filter it, for example only temperature 95.
3. Group it, for example by chip.
4. Calculate or plot the result.

**Example in the lab *(made up for teaching)***

Grouping 10,000 results by chip shows that one chip causes 80% of the failures. That takes one line in pandas.

</details>

### What is pytest?

**Answer.** pytest is a Python tool that finds and runs tests and reports which passed or failed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It gives every test the same structure, so results are comparable and one broken test doesn't stop the rest.

**Step by step**

1. You write functions whose names start with `test_`.
2. Each one checks something with `assert`.
3. pytest runs them all and reports each result.

**Example in the lab *(made up for teaching)***

`assert speed == 32` fails with a message that shows the real value, 16. The report says at once that the link is running at half speed.

</details>

### What does a `?` mean in SCPI?

**Answer.** It is a query, so a reply will come.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A command without `?` changes something and sends nothing back.

Reading after a command that gives no answer causes a timeout.

**Step by step**

1. With `?`, send and then read.
2. Without it, only send.

**Example in the lab *(made up for teaching)***

`VOLT 0.8` sets a voltage. `VOLT?` asks what it is set to.

</details>

### Where should a voltage limit live?

**Answer.** In the supply's own protection, and in the driver.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Two separate limits mean that one mistake isn't enough to damage a chip.

One mistake shouldn't be able to destroy a chip.

**Step by step**

1. The supply refuses to go higher.
2. The code refuses to ask.
3. Both must fail before damage is possible.

**Example in the lab *(made up for teaching)***

A bug in the driver asks for 3 V. The supply's own limit cuts the output at 0.95 V.

</details>

### Which loop goes outside: temperature or voltage?

**Answer.** Temperature, because it settles slowly.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The slowest thing should change least often.

The order of loops can change a test from days to hours.

**Step by step**

1. Temperature takes 15 minutes.
2. Voltage takes milliseconds.
3. So set a temperature, then do all voltages.

**Example in the lab *(made up for teaching)***

5 temperatures and 40 voltages need 5 slow changes this way, and 200 the other way.

</details>

### Why save each row at once?

**Answer.** So a crash doesn't lose the night's data.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Data held only in memory disappears when the program stops.

Long runs do crash, and usually at 4 a.m.

**Step by step**

1. Measure.
2. Write the row to disk.
3. Go on to the next point.

**Example in the lab *(made up for teaching)***

A power cut stops the run at point 812 of 1,000. All 812 are safe, and the script continues from there.

</details>

### What is a golden unit for?

**Answer.** To check the setup, separately from the chip.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

If a known-good part fails, the setup is the problem.

It is the quickest way to tell a bad setup from a bad chip.

**Step by step**

1. Test it first each day.
2. Compare with its known results.
3. If it differs, repair the bench.

**Example in the lab *(made up for teaching)***

The golden chip reads 4% high on Monday. A cable was changed on Friday.

</details>

## Medium

### What happens when you call `query("*IDN?")`?

**Answer.** PyVISA writes the text with the write termination, then reads until the read termination, an end signal or the timeout. The instrument parses the command and puts its reply in an output buffer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

SCPI is the text language that lab instruments understand, and PyVISA is the Python library that sends it. `*IDN?` asks for the maker, model and serial number. A termination is the character that marks the end of a message.

Nearly every "the instrument doesn't answer" problem is explained by one of these steps.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Python sends &quot;MEAS:VOLT?&quot;</span></span><span><i aria-hidden="true">→</i><span class="bx">End mark</span></span><span><i aria-hidden="true">→</i><span class="bx">Instrument measures</span></span><span><i aria-hidden="true">→</i><span class="bx">Answer &quot;0.801&quot;</span></span><span><i aria-hidden="true">→</i><span class="bx">Python turns it into a number</span></span></div><figcaption>One question to an instrument.</figcaption></figure>

**Step by step**

1. Python sends the text and an end mark.
2. The instrument reads it and prepares an answer.
3. Python reads until it sees the end mark.
4. If none comes, it gives up after the timeout.

**Example in the lab *(made up for teaching)***

A query times out after 2 seconds. The meter ends its messages with `\n` and the script was waiting for `\r\n`.

</details>

### `*OPC?`, `*WAI` or `sleep()`?

**Answer.** `*OPC?` makes your script wait for a reply after the work is done. `*WAI` makes the instrument hold later commands. `sleep()` is a guess: too short is wrong, too long is slow. None of them proves that the voltage at the chip has settled.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Instruments run commands at their own pace. OPC means "operation complete". Knowing that the supply finished its command isn't the same as knowing the chip's rail is stable, so measure the rail as well.

Measuring too early gives numbers that look fine and are wrong.

**Step by step**

1. Set the voltage.
2. Ask `*OPC?` and wait for the answer.
3. Measure the rail until it stops changing.
4. Only then run the test.

**Example in the lab *(made up for teaching)***

With a fixed wait of 0.1 s, the first point of each sweep is 12 mV low. Waiting for a steady reading fixes it.

</details>

### Why wrap an instrument in a class?

**Answer.** Tests stay readable, limits are enforced in one place, the vendor can change, and a simulated version can replace it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A class bundles data with the functions that use it. Tests then say `psu.set_voltage(0.75)` instead of sending raw text. A simulated class with the same functions lets you test the script without any hardware.

Lab code lives for years and is used by many people, so its structure matters.

**Step by step**

1. Put all commands for one instrument in one class.
2. Check limits inside it.
3. Let tests use only its functions.
4. Write a pretend version for testing.

**Example in the lab *(made up for teaching)***

A script asks for 8.0 V in place of 0.80. The class refuses, because its limit is 1.0 V, and the chip survives.

</details>

### How do you choose fixture scope?

**Answer.** Session scope for slow connections, function scope for state that must be clean. A common mix is one session connection plus a per-test reset.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A pytest fixture is a function that prepares something for a test and cleans up afterwards. Its scope says how often that happens: once per test, per file or per whole run.

The wrong choice makes tests slow, or lets one test disturb the next.

**Step by step**

1. Opening a connection takes seconds: do it once.
2. Settings must be clean: reset them for each test.
3. Combine the two.

**Example in the lab *(made up for teaching)***

200 tests each open the instrument, and it takes 20 minutes. Opening it once and resetting quickly takes 3.

</details>

### How would you store results from 500 parts?

**Answer.** One row per measurement with full context, in Parquet or a database rather than a spreadsheet. Raw captures go in files that the row points to.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Data with one row per measurement and one column per variable is easy to filter, group and plot in pandas. Parquet is a compact column format that loads much faster than text files.

Good storage lets you answer next month's question without repeating the test.

**Step by step**

1. One row for each measurement.
2. Include chip, voltage, temperature, time and software version.
3. Keep large raw files apart and store their path.

**Example in the lab *(made up for teaching)***

Someone asks, "Were the failures all on old firmware?" With the version in each row, it takes one line of code.

</details>

### Python is slow. When does it matter?

**Answer.** Rarely for instruments, because the hardware dominates. It matters for bulk data and tight loops. Then use vectorized NumPy, let the instrument run its own sweep list, or move the loop into firmware.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A vectorized operation works on a whole array in compiled code instead of looping in Python. Instrument commands take milliseconds, while a Python line takes far less, so the instrument is nearly always the slow part.

It shows whether you optimize the right thing.

**Step by step**

1. Measure where the time goes.
2. Waiting for instruments? Change the test, not the code.
3. Working through big data? Use NumPy.
4. Need microseconds? Use firmware.

**Example in the lab *(made up for teaching)***

A script takes 60 minutes, and 57 are spent waiting for temperature. Faster code would save seconds.

</details>

### A test fails 1 run in 50. Chip or script?

**Answer.** Keep the raw data for every run. Run the same test on a golden unit and on the simulator. If the golden unit also fails, look at the script or bench. If only one chip fails, look at whether it follows voltage or temperature.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A golden unit is a part known to be good. It tests the setup: if it fails too, the chip isn't the cause. A simulator does the same for the script.

A lot of time is lost blaming chips for script problems.

**Step by step**

1. Run a known-good chip in a loop.
2. Run the script against a pretend chip.
3. If they fail too, it isn't the chip.
4. If only one chip fails, study that chip.

**Example in the lab *(made up for teaching)***

The golden chip also fails 1 time in 50. The script reads the result before the chip has finished.

</details>

### A sweep takes 40 hours and you have 10.

**Answer.** Measure where the time goes first. Then reorder the loops so slow settling changes least, replace fixed sleeps, search for the boundary with a binary search instead of a full grid, run stations in parallel, and drop points that never fail.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Temperature chambers take many minutes to settle, while voltage settles in milliseconds, so temperature belongs in the outer loop. A binary search halves the range each time, so 100 points need only about 7 tests.

Saving time by thinking is a skill that every lab wants.

**Step by step**

1. Find the slowest step.
2. Do it as rarely as possible.
3. Skip points that can't be interesting.
4. Use several stations.

**Example in the lab *(made up for teaching)***

Changing temperature 200 times costs 33 hours. Doing all voltages at each temperature needs only 5 changes, and the sweep takes 8 hours.

</details>

### Two stations give a 3% different power result on one part.

**Answer.** Swap parts of the setup one at a time: cables, sense wires, meter, fixture. Compare calibration dates, averaging settings and chip temperature. Remote sense wired differently is a common cause.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Remote sense uses extra wires to measure voltage at the load rather than at the supply. Without it, the drop in the cables is included. Averaging time also changes the reading of a load that varies.

It shows that you check the measurement before you believe it.

**Step by step**

1. Same chip, two answers, so the setups differ.
2. Swap one item at a time.
3. See when the difference moves.
4. Write down the cause and add a check.

**Example in the lab *(made up for teaching)***

The sense wires on station B are connected at the supply and not at the board. The cable drop explains the whole 3%.

</details>

### You get a 20 GB trace log and a hang. How do you start?

**Answer.** Stream it rather than load it. Find the last good event, then list requests that never got a reply. Compare against a passing log up to the first difference.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Streaming means reading a file line by line, so memory use stays small. In a hang, the last lines are where things stopped, but the cause is often earlier: a request that never got its answer.

Big logs are daily work, and opening one in an editor doesn't work.

**Step by step**

1. Read line by line.
2. Keep the last good event.
3. Track requests, and cross off those that got answers.
4. What is left was waiting when it hung.

**Example in the lab *(made up for teaching)***

Of 3 million requests, one never got a reply. It went to memory channel 5, where the search continues.

</details>

### Live coding: find the lowest passing voltage.

**Answer.** Binary search between a known pass and a known fail, and stop at the step size. Say the assumption aloud: pass/fail must be monotonic. Real chips can have holes, so confirm a few points around the answer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Binary search tests the middle, then keeps the half that must contain the boundary. It is valid only if everything above the boundary passes and everything below fails, which is what "monotonic" means here.

It is a small problem that shows clear thinking and awareness of real hardware.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Try</th><th>Voltage</th><th>Result</th><th>The edge is</th></tr><tr><td>1</td><td>0.70</td><td>pass</td><td>below 0.70</td></tr><tr><td>2</td><td>0.65</td><td>fail</td><td>above 0.65</td></tr><tr><td>3</td><td>0.675</td><td>pass</td><td>below 0.675</td></tr><tr><td>4</td><td>0.66</td><td>fail</td><td class="hot">0.66 to 0.675</td></tr></table></div><figcaption>Halving the range finds the edge quickly.</figcaption></figure>

**Step by step**

1. Known pass at 0.80, known fail at 0.60.
2. Try 0.70. It passes, so the edge is lower.
3. Try 0.65. It fails, so the edge is higher.
4. Stop when the gap is one step.
5. Check the points nearby.

**Example in the lab *(made up for teaching)***

With steps of 5 mV, 40 points need only 6 tests. A check just above the answer finds no hole.

</details>

### Which two PyVISA settings do you check first after a timeout?

**Answer.** Terminations and the timeout value. Also check the address.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The termination marks the end of a message. With the wrong one, the read waits for ever.

These two explain most connection problems.

**Step by step**

1. Is the end mark right?
2. Is the wait long enough for this command?
3. Is it the right address?

**Example in the lab *(made up for teaching)***

A slow measurement takes 8 seconds, and the timeout is 2. The instrument was fine.

</details>

### What does `*CLS` clear?

**Answer.** The event registers and the error queue.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Old errors would otherwise be blamed on your new command.

Starting clean means that any error you read belongs to your test.

**Step by step**

1. Clear.
2. Run your commands.
3. Read the error queue.
4. Anything there is yours.

**Example in the lab *(made up for teaching)***

A script reports "bad command" on every run. The error was left from yesterday, and `*CLS` at the start removes it.

</details>

### What is the difference between a pytest failure and an error?

**Answer.** A failure is a failed check. An error means that setup or cleanup broke.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One is about the chip, and the other is about the test.

If you mix them, bench problems are counted as bad chips.

**Step by step**

1. The check gave a wrong value: failure.
2. The test couldn't run: error.
3. Send them to different people.

**Example in the lab *(made up for teaching)***

30 red results look alarming. 28 of them are errors, because the chamber was switched off.

</details>

### Why might a query time out when the write succeeded?

**Answer.** The command was invalid, so the instrument had nothing to send.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Sending worked, but no answer was prepared. Read the error queue to see why.

"No answer" often means "I didn't understand you".

**Step by step**

1. The text arrived.
2. The instrument couldn't read it.
3. It has nothing to say, so your read waits.
4. Ask for its errors.

**Example in the lab *(made up for teaching)***

`MEAS:VOLTS?` gets no answer. The right command is `MEAS:VOLT?`, and the error queue says so.

</details>

### What must be true for a binary search on voltage to work?

**Answer.** Pass/fail changes only once across the range.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is called monotonic. With a hole in the range, the search can stop at the wrong place.

If this isn't true, a fast search gives a wrong answer with confidence.

**Step by step**

1. Below the edge, all fail.
2. Above it, all pass.
3. A hole breaks this.
4. So test a few points around the result.

**Example in the lab *(made up for teaching)***

A chip passes at 0.66 V, fails at 0.68 and passes at 0.70. A binary search may report 0.66 and miss the hole.

</details>

## Advanced

### How do you know a measurement is good enough for the limit?

**Answer.** Repeat it on one part to get the spread, across operators and stations if possible. If that spread uses a large part of the limit, the pass/fail result isn't trustworthy.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Repeatability is the spread when the same person and setup measure again. Reproducibility is the spread between people or stations. Together they show how much of a result is the tool and not the chip.

If the tool varies as much as the limit, pass and fail are only luck.

**Step by step**

1. Measure one chip ten times.
2. Look at the spread.
3. Compare it with the distance to the limit.
4. Do it again on another station.

**Example in the lab *(made up for teaching)***

The limit is 50 mV, and one chip gives 46 to 54 when measured ten times. The setup must improve before any chip is judged.

</details>

### A colleague's script set 1.2 V on a 0.75 V rail. What changes?

**Answer.** Hardware limit on the supply first, then a limit in the driver, limits per product in a config file, a review rule, and a test that proves the limit blocks a bad value. Don't rely on people being careful.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Too much voltage can destroy a chip in an instant. Defence in depth means several independent limits, so that one mistake isn't enough. The supply's own over-voltage protection works even if the script is wrong.

It checks whether you fix the system or only blame the person.

**Step by step**

1. Limit in the instrument.
2. Limit in the driver.
3. Limits for each product in one file.
4. A test that tries a bad value and expects a refusal.

**Example in the lab *(made up for teaching)***

The new test asks for 1.2 V on purpose, and the driver refuses. If anybody removes the limit later, this test fails.

</details>

### Should an LLM triage regression failures?

**Answer.** It is useful for grouping similar logs and drafting summaries. Keep pass/fail decisions in deterministic code, link each suggestion to raw lines, and measure how often it is right on failures you have already solved.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

LLMs are good with text but can be confidently wrong and may answer differently each time. Deterministic code gives the same result for the same input, which is what a pass/fail decision needs.

Three jobs mention AI tools, and a balanced answer is stronger than excitement or fear.

**Step by step**

1. Let it group and summarize.
2. Keep pass and fail in normal code.
3. Make it show the log lines it used.
4. Test it on old, solved failures.

**Example in the lab *(made up for teaching)***

On 100 solved failures it finds the right group 85 times. That is useful for sorting and not enough for closing bugs.

</details>

### Live coding: a 40 GB log doesn't fit in memory. Find the first error on each link.

**Answer.** Read line by line and keep only the earliest error per link in a dictionary. Compare timestamps, and count lines that don't parse.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A dictionary stores one value per key, so memory depends on the number of links and not on the file size. A regular expression pulls the fields out of each line. Counting bad lines keeps the tool honest.

It is a very common live task, and it is close to real trace work.

**Step by step**

1. Say the plan aloud first.
2. Read one line at a time.
3. Keep the earliest error for each link.
4. Count what you can't read.
5. Test with a tiny example.

**Example in the lab *(made up for teaching)***

In the example, link 1 has errors at 2.50 and then 2.10 in the file. The code keeps 2.10, which shows why times must be compared.

**Longer answer for the interview**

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

</details>

### How would you take a jitter spectrum from captured edge times?

**Answer.** Fit a straight line through the edge times. What is left is the timing error of each edge. An FFT of that error shows which frequencies the jitter contains.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Jitter is how far each edge is from its ideal time. An FFT splits a signal into its frequencies. The step between FFT points is one divided by the capture time, so longer captures separate closer tones. A window reduces smearing from the ends.

It connects maths, Python and hardware, and the last step finds the cause.

**Step by step**

1. Find when each edge should have come.
2. Subtract, to get the error of each edge.
3. Ask which frequencies are in that error.
4. Match the peak to something on the board.

**Example in the lab *(made up for teaching)***

The peak is at 620 kHz. The board has a regulator that switches at 625 kHz, so that is the first suspect.

**Longer answer for the interview**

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

</details>

### Design a tool to find the first failure in a 50 GB trace.

**Answer.** Stream the file, turn lines into events, and report the first deviation from normal with some context around it. Compare with a known-good trace.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A 50 GB file won't fit in memory, so it is read in pieces. The first deviation is closest to the cause. Later messages are often just effects.

The file is larger than the computer's memory, so it shows if you think about size before you write code.

**Step by step**

1. Read a small piece at a time.
2. Turn each line into time, unit and event.
3. Keep only the last few thousand events.
4. Stop at the first odd one and print what came before.

**Example in the lab *(made up for teaching)***

The tool uses 200 MB of memory for a 50 GB file. After 11 minutes it prints line 812,004,117 with 50 events before it.

**Longer answer for the interview**

Stream it rather than load it. Parse lines into structured events with a timestamp and source, align clocks between sources, and keep a rolling window so you can print context around the first anomaly. Report the **first** deviation, not the loudest error, since later errors are often consequences.

Then: compare against a known-good trace, group failures by signature, unit-test the parser on saved snippets, and count unparsed lines rather than dropping them.

**Follow-up to expect:** Expect to write a small log parser live in Python.

</details>
