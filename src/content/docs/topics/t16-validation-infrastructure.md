---
title: "T16 \u2014 Validation infrastructure & CI/CD"
description: "Test frameworks, regression, Jenkins/CI/CD, dashboards, Git, AI-assisted triage, Perforce"
sidebar:
  label: "T16 Validation infrastructure & CI/CD"
  order: 16
---

:::note[What this guide covers]
Test frameworks, regression, Jenkins/CI/CD, dashboards, Git, AI-assisted triage, Perforce

Practice with the [T16 interview questions](../../questions/t16-validation-infrastructure/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 4 hours in all.** First sitting: sections 1 to 3. Second: exercise 1 and the theory questions. Third: exercise 2 and the scenarios.

1. **A regression** is a fixed set of tests re-run after each change, to catch what used to work.
2. **CI** runs tests on every change. **CD** keeps the result ready to release. In a lab, "deploy" often means "flash the board".
3. **Benches are scarce, code runners aren't.** Run cheap checks first and book hardware last.
4. **Three outcomes, not two:** pass, chip failed, and couldn't run. Never mix the last two.
5. **A result without its versions is worthless:** chip, board, firmware, test code, driver, bench.
6. **A flaky test** passes and fails on the same code ([Google](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html)). In silicon, that may be a real marginal chip.
7. **Don't hide failures with retries.** Record every attempt and report the rate.
8. **Bisect** finds the bad change in about log2(N) steps: 300 commits take about 8 or 9.
9. **Group failures by signature.** 200 red tests are often 5 problems.
10. **Let AI sort and summarize.** Let plain code decide pass or fail.

## 2. Why it matters

Test automation or validation infrastructure appears in **18 of 21 jobs**, third after validation itself and debug.

| What the posting asks | Jobs |
|---|---|
| CI/CD or regression systems | NVIDIA #2, Apple #7 and #8, Infineon #13 (names Jenkins), Etched #16, Annapurna #21 |
| Git or version control | Apple #7 and #8, NXP #14, Ayar Labs #17, Qualcomm #20, Annapurna #21 |
| Code reviews, builds, modular code | Apple #7 and #8, NXP #14, Annapurna #21 |
| AI tools for logs, triage or coding | NVIDIA #2, Apple #7 and #8 |
| Distributed test systems | Apple #8 |

(Counted from [the 21 jobs](../../jobs/). They come from short summaries.)

## 3. Core concepts

### 3.0 The basics in plain words

- **Version control** remembers every change to the code, who made it and why.
- **A build** turns source into something you can load, such as a firmware image.
- **A test runner** (such as pytest) runs tests and writes a report.
- **A CI server** (such as Jenkins or GitHub Actions) watches for changes or the clock, then starts jobs.
- **An agent** is the machine that does the job. In a lab it is a PC wired to a bench.
- **A dashboard** shows trends, so people see a problem without reading logs.

### 3.1 From a change to a result

```
 commit ─> lint, unit tests ─> build ─> simulated ─> book a bench ─> flash ─> smoke ─> full ─> results ─> triage
           (no hardware)        image    instruments   (lock)                 5 min    hours    database   dashboard
           └──── seconds to minutes, every change ────┘└──────── real silicon, fewer runs ───────┘
```

Each stage is a gate. A typo should never reach the bench, because bench hours are the scarce resource.

| Tier | When | Typical content | Time |
|---|---|---|---|
| Smoke | Every change | Boots, link up, memory read/write | Minutes |
| Nightly | Each night | All features at nominal conditions | Hours |
| Weekly | Weekend | Voltage and temperature corners, stress, many parts | A day or more |
| Release | Before sign-off | Full plan on the exact release versions | Days |

*Simplification: the tiers and times vary by team.*

:::tip[Example: A typo that never reached the bench]
An engineer pushes a change to a test script with a syntax error. The first CI stage runs lint and unit tests on a normal server and fails in a minute. The bench never sees it. Only changes that pass lint, unit tests and the simulator stage are allowed to take bench time, which is the scarce resource.

```mermaid
flowchart LR
  CH["Change pushed"] --> LINT["Lint + unit tests<br/>minutes, any server"] --> SIMT["Simulator / model tests"] --> SMK["Smoke on a bench<br/>boots, link up, memory"] --> NIGHT["Nightly: all features"] --> WEEK["Weekly: long stress"]
  LINT -. "typo stops here" .-> STOP["Bench never used"]
```
:::

### 3.2 What a hardware test framework has to do

| Layer | Job | Software analogy |
|---|---|---|
| Scheduler | Match tests to a bench that has the right chip | Job queue |
| Resource lock | One user per bench | Mutex |
| Setup | Flash, power-cycle, confirm versions | Container start |
| Test | Set conditions, measure, check a limit | Test function |
| Recovery | Power-cycle after a hang, mark a bad bench offline | Health check |
| Results | Save the raw data and context | Database |
| Triage | Group, compare with known bugs, assign | Error tracker |

The main difference from web software: **you can't make a new bench by starting a container.** State survives between tests, so recovery and a known starting state matter most.

:::tip[Example: Two people on one bench]
Two engineers start tests on the same bench at the same time, and both runs fail with strange results. The framework had no resource lock. After the fix, a test must take the bench's lock before setup, and it is released in teardown even after a crash. Like a mutex, only one user can hold a bench at a time.

```mermaid
flowchart LR
  SCH["Scheduler:<br/>find a bench with the right chip"] --> LOCK["Resource lock:<br/>one user per bench"] --> SET["Setup:<br/>flash, power-cycle, check versions"] --> TEST["Test"] --> REL["Teardown:<br/>power off, release lock"]
```
:::

### 3.3 A Jenkins pipeline for a bench

```groovy
pipeline {
    agent { label 'gpu-lab' }
    options { timeout(time: 4, unit: 'HOURS') }
    triggers { cron('H 22 * * *') }
    stages {
        stage('Offline checks') {
            steps { sh 'pytest tests/unit' }
        }
        stage('Silicon smoke') {
            steps {
                lock(label: 'gen5-bench', quantity: 1, variable: 'BENCH') {
                    sh './flash.sh "$BENCH" && pytest tests/smoke --junitxml=smoke.xml'
                }
            }
        }
    }
    post {
        always { junit allowEmptyResults: true, testResults: '*.xml' }
        cleanup { sh './power_off.sh' }
    }
}
```

This is for reading, and I did not run it. `flash.sh` and `power_off.sh` are placeholders.

- **`agent`** picks machines by label. **`timeout`** stops a hung run from holding a bench all night. **`H`** spreads start times. **`post { always }`** runs even after a failure, and **`cleanup`** runs last ([Jenkins syntax](https://jenkins.io/doc/book/pipeline/syntax/)).
- **`lock`** makes other builds wait for the bench ([Lockable Resources plugin](https://jenkins.io/doc/pipeline/steps/lockable-resources/)).

:::tip[Example: A hung run that held a bench all night]
A nightly job hung waiting for a board that never booted, and the bench was blocked until morning. The pipeline now has a `timeout` on the test stage, and `post { always }` powers the board off and collects logs even after a failure. The next hang ends after 30 minutes, and the other jobs get the bench.

```mermaid
flowchart LR
  A["agent: bench label"] --> F["Stage: flash"] --> T["Stage: test<br/>timeout 30 min"] --> P["post always:<br/>power off, collect logs"]
  T -. "hang" .-> P
```
:::

### 3.4 Flaky test or flaky chip?

Google reports that almost 16% of its tests show some flakiness, and that about 84% of pass-to-fail changes involve a flaky test ([source](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html)). That is software. On silicon, the same symptom has three possible owners:

| Observation | Likely owner |
|---|---|
| Fails on golden units too | Test or bench |
| Follows one bench across chips | Bench |
| Follows one chip across benches | Chip |
| Rate moves with voltage, frequency or temperature | Chip or power delivery margin |

Quarantine a test only with an owner and an end date. It still runs and is still recorded, but it doesn't block others.

:::tip[Example: Is it the test, the bench or the chip?]
A test fails 2% of the time. On golden units at a known good bench it never fails, which suggests it isn't the test. Moving the same failing chip to another bench, it still fails 2%. Moving a golden chip to the original bench, it passes. So the failures follow the chip, which is now treated as a real silicon issue.

```mermaid
flowchart TD
  F["Fails 2% of runs"] --> G{"Fails on golden units?"}
  G -- yes --> TEST["Suspect the test"]
  G -- no --> B{"Follows the bench?"}
  B -- yes --> BENCH["Suspect the bench"]
  B -- no --> CHIP["Follows the chip:<br/>real silicon issue"]
```
:::

### 3.5 Bisecting, and the statistics that make it work

Bisect tests the middle commit, throws away half, and repeats. `git bisect run` automates it with your script's exit code: **0 is good, 1 to 127 is bad, except 125, which means "can't test, skip"** ([git manual](https://manpages.debian.org/trixie/git-man/git-bisect.1.en.html)).

An intermittent failure breaks bisect: one lucky pass sends the search into the wrong half. So repeat the test at each step. If a bad build fails with probability p, the chance that n runs all pass is (1 − p)^n.

| Failure rate p | Runs for 95% confidence at one step |
|---|---|
| 50% | 5 |
| 20% | 14 |
| 5% | 59 |
| 1% | 299 |

Confidence is needed at **every** step, so use more runs for a long bisect, or raise the failure rate first with voltage, heat or traffic.

:::tip[Example: Bisecting an intermittent failure]
A failure that happens 10% of the time appeared somewhere in 200 commits. A single run per commit is useless: a lucky pass sends the bisect the wrong way. The script runs the test 30 times per commit, which catches a 10% failure with about 96% confidence, and exits 1 if any run fails. `git bisect run` finds the commit in 8 steps.

```mermaid
flowchart LR
  R["200 commits"] --> MID["Test the middle:<br/>30 runs"] --> Q{"Any failure?"}
  Q -- yes --> BAD["Bad: search the older half"]
  Q -- no --> GOOD["Good: search the newer half"]
  BAD --> MID
  GOOD --> MID
```
:::

### 3.6 Git and Perforce side by side

| | Git | Perforce |
|---|---|---|
| Model | Every clone has the history | Central server, you sync the files you need |
| Unit of change | Commit, named by a hash | Changelist, named by a number |
| All-or-nothing | Yes | Yes, a changelist commits all its files or none ([Perforce](https://perforce.com/manuals/p4guide/Content/P4Guide/overview.files.changelists.html)) |
| Get an old state | `git checkout <hash>` | `p4 sync @<changelist>` |
| Name a release | Tag | Label, or the changelist number ([difference](https://help.perforce.com/helix-core/server-apps/cmdref/current/Content/P4Guide/chapter.labels.html)) |
| Find who changed a line | `git blame` | `p4 annotate` |
| Good at | Branching, offline work | Very large binary files, file locking |

Chip teams often use both: Perforce for RTL and large files, Git for scripts. Then a result has to store both a changelist number and a commit hash.

:::tip[Example: Moving a fix between Git and Perforce]
Firmware lives in Git, but the chip team's test content lives in Perforce. A fix needs both. The engineer records the Git commit hash in the Perforce changelist description and the changelist number in the Git commit message. When a later bisect lands on that commit, both halves of the fix can be found at once.

```mermaid
flowchart LR
  GIT["Git: firmware<br/>commit a1b2c3d"] <-- "each references the other" --> P4["Perforce: test content<br/>changelist 48213"]
```
:::

### 3.7 AI-assisted triage

A sensible split:

1. **Plain code** decides pass or fail, extracts fields and builds signatures.
2. **A model** groups similar text, summarizes a log and suggests related past bugs, quoting the lines it used.
3. **A person** confirms the cause and files the bug.

Measure it on failures you already solved: how often was the right cause in the top three? Check company rules before sending any log to an outside service, because logs can hold unreleased product details.

:::tip[Example: A model that groups 400 failures]
A nightly run produces 400 failures. Plain code extracts the error lines and builds a signature for each. A model then groups similar signatures into 6 clusters and suggests a past bug for each, quoting the log lines it used. An engineer checks the clusters, confirms 5 match known bugs and files 1 new one. The model never decides pass or fail.

```mermaid
flowchart LR
  LOGS["400 failure logs"] --> CODE["Plain code:<br/>pass/fail, signatures"] --> AI["Model:<br/>group into 6 clusters,<br/>suggest past bugs with quotes"] --> HUM["Engineer:<br/>confirm cause, file bug"]
```
:::

## 4. How a validation engineer uses it

- **Bring-up:** a smoke test on every firmware drop, so a bad drop is caught in minutes.
- **Debug:** an automatic bisect overnight while people sleep.
- **Characterization:** scheduled sweeps across parts, all in one results table.
- **Sign-off:** a report that maps each requirement to its latest result and versions.

**Scenario: 212 red tests on Monday (illustrative)**

1. Check the infrastructure first. 140 failures are setup errors from one bench whose chamber was off. They aren't chip failures.
2. Group the other 72 by signature. Three groups: 60 link timeouts, 11 bandwidth misses, 1 unique.
3. Look at the first failure in time for each group. The link timeouts start with Saturday's firmware build.
4. Confirm with an A/B test: same bench, same chip, old firmware against new.
5. Bisect Saturday's 40 commits, with 20 runs per step.
6. File one bug with the commit, the failure rate on both sides and a one-line reproducer. Rerun the 140 separately.

The useful output is "one bench problem, one firmware regression, one performance question, one unknown", not "212 failures".

## 5. Common failures & how they're debugged

| Symptom | Likely cause | Fix |
|---|---|---|
| Everything fails at once | Bench, network, license or a bad build | Run a known-good chip and build first |
| Dashboard is green but a bug escaped | Tests skipped, or retried until they passed | Report skips and retries, count tests run against planned |
| Passes alone, fails in the suite | State left by an earlier test | Reset between tests, run in random order |
| Job hangs all night | No timeout, or chip hang with no recovery | Timeout per test and per job, remote power switch |
| Two jobs corrupt each other | Same bench used twice | Lock it, and release on abort |
| Can't reproduce last month's failure | Versions weren't stored | Save every version with each result |
| Bisect names a harmless commit | Intermittent failure, too few runs | More runs per step, then retest that commit and its parent |
| Regression takes 30 hours | Everything runs every time | Tiers, parallel benches, drop duplicates |
| Nobody looks at failures any more | Too many false alarms | Fix or quarantine the noisiest tests first |

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| Regression | Re-running tests to catch things that used to work; also the bug itself |
| CI | Continuous integration: test every change automatically |
| CD | Continuous delivery: keep a tested version ready to release |
| Pipeline | The ordered stages a change goes through |
| Agent / runner | Machine that executes jobs |
| Artifact | File a job saves, such as an image or a log |
| Smoke test | Short test that shows whether deeper tests are worth running |
| Gate | A check that must pass before moving on |
| JUnit XML | Common report format that most CI servers read |
| Flaky test | Passes and fails on the same code |
| Quarantine | Test still runs but doesn't block |
| Signature | Failure text with the changing parts removed |
| Triage | Sorting failures by cause, severity and owner |
| Bisect | Binary search through changes |
| Changelist | Perforce's numbered set of changes |
| Rebase | Replay your commits on top of another branch |
| Cherry-pick | Copy one commit to another branch |
| Bench / station | One lab setup: board, chip, instruments, host |
| Golden unit | Known-good chip that checks the setup |
| Resource lock | Reservation that keeps a bench to one job |
| Traceability | Requirement to test to result to version |
| Telemetry | Data the system reports about itself |

## 7. Hands-on practice

I ran all of this on Python 3.13 with pytest 9.1.1 and git on Linux. No hardware is needed.

- [ ] **Exercise 1: a small regression with triage** (1 hour).
  1. Save the three files below in one folder.
  2. Run the suite five times: `for i in 1 2 3 4 5; do pytest -q --junitxml=run$i.xml; done`
  3. Run `python3 triage.py run*.xml`.
  4. Check that the chamber test lands in INFRA and not FAIL. Explain aloud why that matters.
  5. Extend it: save the results to SQLite with a commit hash, or run it from a free CI service.

`conftest.py`:

```python
import pytest


@pytest.fixture
def chamber():
    """Stands in for a thermal chamber that is switched off tonight."""
    raise ConnectionError("chamber at 192.0.2.20 did not answer")
```

`test_gpu.py`:

```python
import random


def test_link_width():
    assert 16 == 16


def test_hbm_bandwidth():
    measured = random.gauss(610, 5)          # always under target: a real failure
    assert measured >= 700, f"stack 2 bandwidth {measured:.0f} GB/s under target"


def test_boot():
    ok = random.random() > 0.4               # sometimes fails: an intermittent
    assert ok, f"boot timeout at PC 0x{random.randrange(4096):08x}"


def test_hot_corner(chamber):
    assert chamber.set_temp(85)
```

`triage.py`:

```python
"""Read JUnit XML files from repeated runs and sort tests into buckets."""
import re
import sys
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict


def signature(text):
    """Hide the parts that change per run, so equal failures group together."""
    text = re.sub(r"0x[0-9a-fA-F]+", "<hex>", text)
    text = re.sub(r"\b\d+(\.\d+)?\b", "<n>", text)
    return text.splitlines()[0][:100] if text else "(no message)"


def triage(paths):
    results, signatures = defaultdict(list), defaultdict(Counter)
    for path in paths:
        for case in ET.parse(path).iter("testcase"):
            name, outcome = case.get("name"), "pass"
            for kind in ("failure", "error", "skipped"):
                node = case.find(kind)
                if node is not None:
                    outcome = kind
                    signatures[name][signature(node.get("message") or "")] += 1
            results[name].append(outcome)

    report = {}
    for name, seen in results.items():
        if "error" in seen:
            bucket = "INFRA"                 # setup broke, so the chip wasn't tested
        elif "failure" not in seen:
            bucket = "PASS" if "pass" in seen else "SKIPPED"
        elif "pass" in seen:
            bucket = "INTERMITTENT"
        else:
            bucket = "FAIL"
        report[name] = (bucket, seen.count("failure"), len(seen), signatures[name])
    return report


if __name__ == "__main__":
    for name, (bucket, bad, total, sigs) in sorted(triage(sys.argv[1:]).items()):
        print(f"{bucket:13}{name:22}{bad}/{total} failed")
        for text, count in sigs.most_common(3):
            print(f"{'':13}  {count}x {text}")
```

One of my runs printed this. The counts for `test_boot` change each time, and it can even pass all five:

```
INTERMITTENT test_boot             1/5 failed
               1x AssertionError: boot timeout at PC <hex>
FAIL         test_hbm_bandwidth    5/5 failed
               5x AssertionError: stack <n> bandwidth <n> GB/s under target
INFRA        test_hot_corner       0/5 failed
               5x failed on setup with "ConnectionError: chamber at <n>.<n> did not answer"
PASS         test_link_width       0/5 failed
```

- [ ] **Exercise 2: bisect an intermittent bug** (45 minutes)
  1. Save both files below in an empty folder and run `python3 make_repo.py`. It builds a 300-commit repository in `fw/`.
  2. `cd fw`, then `git bisect start HEAD known-good`, then `git bisect run python3 ../check.py`.
  3. It should name "change 187". Finish with `git bisect reset`.
  4. Set `RUNS = 1` and repeat a few times. It now often blames the wrong commit.
  5. Explain why exit code 125 is there: every 50th commit doesn't build.

`make_repo.py`:

```python
"""Build a 300-commit practice repo. Commit 187 adds a bug that fails 30% of runs."""
import pathlib
import subprocess

repo = pathlib.Path("fw")
repo.mkdir()


def git(*args):
    subprocess.run(["git", *args], cwd=repo, check=True, stdout=subprocess.DEVNULL)


git("init")
git("config", "user.name", "practice")
git("config", "user.email", "practice@example.com")
for n in range(1, 301):
    (repo / "build_ok").write_text("no" if n % 50 == 0 else "yes")   # some don't build
    (repo / "fail_rate").write_text("0.3" if n >= 187 else "0.0")
    (repo / "version").write_text(str(n))
    git("add", ".")
    git("commit", "-m", f"change {n}")
    if n == 1:
        git("tag", "known-good")
```

`check.py`:

```python
"""Used by git bisect run. Exit 0 = good, 1 = bad, 125 = can't test this commit."""
import pathlib
import random
import sys

RUNS = 20      # 0.7 ** 20 is about 0.0008, the chance of missing the bug

if pathlib.Path("build_ok").read_text() != "yes":
    sys.exit(125)
rate = float(pathlib.Path("fail_rate").read_text())
for _ in range(RUNS):
    if random.random() < rate:               # stands in for one real test run
        sys.exit(1)
sys.exit(0)
```

## 8. Interview questions

### Theory

**1. What is CI/CD, and what changes when the target is a chip?**
CI builds and tests every change. CD keeps a tested version ready to ship. With silicon, benches are few, state survives between tests, tests are slow and results vary between parts. So you gate with offline tests, lock benches, reset to a known state and store statistics.

**2. How do you decide what runs on every change and what runs nightly?**
By time, value and scarcity. Fast tests that catch common breaks run every time. Slow, wide or hot-and-cold tests run nightly or weekly. If a nightly test keeps catching the same kind of bug, move a short version of it earlier.

**3. What must be stored with every result?**
Chip ID and stepping, board, bench, firmware, driver, test code version, voltage, frequency, temperature, time, raw measurement, limit and outcome. The test: could someone repeat this run in three months?

**4. What is a flaky test, and is retrying it acceptable?**
It gives different results on the same code. Retrying is useful to measure the rate. It is harmful when the retry replaces the first result, because on silicon a 2% failure can be a real defect. Report "passed 49 of 50", not "passed".

**5. How does `git bisect run` work?**
You mark one good and one bad commit. Git checks out the middle one and runs your script. Exit 0 means good, 125 means skip, other codes up to 127 mean bad. It repeats until one commit is left. It assumes the bug appears once and stays.

**6. Merge or rebase?**
Merge keeps the true history. Rebase replays your commits for a straight line, which reads and bisects more easily. Don't rebase commits that other people already use.

**7. Git or Perforce for a chip project?**
Perforce handles huge binary files, file locking and central access control well. Git is better for branching and offline work. Many teams use both. What matters is that every result records both versions.

**8. How would you unit-test a test framework?**
Use simulated instruments and a fake chip that can pass, fail, hang and return garbage. Prove that each one lands in the right bucket. The most important case is a known-bad chip: a framework that can't fail is worse than none.

**9. Which numbers show that a regression system is healthy?**
Tests run against planned, share of infrastructure failures, flaky rate, time from commit to result, time from failure to an owner, bench utilization, and escapes. Pass rate alone says little, because skipping tests improves it.

### Scenario

**10. A regression started somewhere in 300 commits, and each test takes an hour. What is your plan?**
1. Confirm the ends: does the old build still pass and the new one fail on the same bench today? If not, it isn't the code.
2. Cut the list: which commits touch files that can affect this test?
3. Shorten the test. Often a 5-minute version still shows the failure.
4. Bisect. 300 commits take about 8 or 9 steps, so about 9 hours one after another.
5. Use more benches. Three benches test three points at once and cut the range to a quarter each round, so about 5 rounds. Seven benches need about 3.
6. If the failure is intermittent, repeat at each step. That multiplies the time, so raising the failure rate comes first.
7. Verify: revert that one commit on the latest build and show that the failure goes away.

**11. 500 tests failed last night. It is 9 a.m. and the meeting is at 10.**
Check infrastructure first: one bench, one time, one build? Group the rest by signature and take the first failure in each group. Compare with known bugs. At 10, report groups, likely owners and what is still unknown. Start one A/B run before the meeting so that evidence arrives during it.

**12. Design a regression system for 20 benches and 5 chip versions.**
Start with questions: how many tests, how long, who uses it, what must be ready by morning? Then: a queue, benches that advertise labels (chip version, chamber, speed), a lock per bench, agents that flash and check versions, per-test timeouts with power-cycle recovery, results in a database with raw files stored apart, and a dashboard by signature. Add a health test on a golden unit before each night, and take a failing bench offline automatically. Name the trade-off: smart scheduling can come later, reliable recovery can't.

**13. The nightly run takes 14 hours and you have 8.**
Measure first. Usual finds are flashing before every test, fixed sleeps, and duplicate coverage. Then run in parallel across benches, order by past failure rate so that bugs show early, and move rarely failing corners to the weekend. Tell the team which coverage moved.

**14. A test has failed 3% of the time for months, and people just press rerun.**
Treat it as an open bug. Split the data you already have by chip, bench, temperature and firmware. Run it on golden units. If it follows chips or voltage, it may be silicon margin. If it follows a bench, fix the bench. Until then keep it visible in quarantine, with an owner and a date.

**15. A manager wants an LLM to close duplicate bugs automatically.**
Suggest a first stage where it only proposes duplicates with quoted evidence. Measure it on past bugs. Wrongly closing a real bug costs far more than reading a duplicate, so set a high bar, keep a person on high-severity bugs, make every close reversible and audit a sample.

**16. Firmware blames your test, and the test hasn't changed in a month.**
"Unchanged" isn't proof. Run old firmware and new firmware on the same bench and chip, alternating, enough times to see the rate. Share a minimal reproducer that runs without your framework. If only the new firmware fails, it is either a firmware bug or a hidden timing assumption in the test, and the trace will show which.

**17. Live coding: group failures by signature.**
Replace hex values and numbers with placeholders, count with a `Counter`, and show the biggest groups with one example each. `signature()` in exercise 1 is a complete answer. Say the risk aloud: remove too much and different bugs merge, too little and one bug splits.

**18. How have you used Git, Perforce and test automation in your own work?**
Cover three things: which system held what, how a result was tied to a build, and one tool other people used. If there was no CI system, say so and describe what exercise 1 taught.

## 9. Self-check quiz

1. Which result should a dead thermal chamber give?
2. What does exit code 125 tell git bisect?
3. About how many steps does it take to bisect 1,000 commits?
4. A bug shows in 20% of runs. How many clean runs give 95% confidence on one build?
5. Why is "passed on retry" dangerous on silicon?
6. What does a bench lock prevent?
7. What names a set of changes in Perforce?
8. Why run a golden unit before the nightly suite?
9. Name four versions to store with a result.
10. Why can a rising pass rate be bad news?

<details>
<summary>Answers</summary>

1. An infrastructure error, not a chip failure.
2. This commit can't be tested, so skip it.
3. About 10.
4. 14, because 0.8^14 is about 4.4%.
5. It hides an intermittent defect behind one good run.
6. Two jobs using the same hardware at once.
7. A numbered changelist.
8. To prove that the bench works before blaming chips.
9. Any four of: chip stepping, board, firmware, driver, test code, instrument calibration.
10. Tests may have been skipped, retried or removed.

</details>

## 10. Resources

- [git bisect manual](https://manpages.debian.org/trixie/git-man/git-bisect.1.en.html). Free. Read the part on `bisect run`.
- [Jenkins Pipeline syntax](https://jenkins.io/doc/book/pipeline/syntax/). Free. Read `agent`, `post`, `options` and `triggers`.
- [Flaky tests at Google](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html). Free and short.
- [pytest-xdist: running tests across CPUs](https://pytest-xdist.readthedocs.io/en/stable/distribution.html). Free. `xdist_group` keeps tests that share a bench on one worker.
- *Pro Git*, Scott Chacon and Ben Straub. Free online. From memory, no link checked.
- *Continuous Delivery*, Jez Humble and David Farley. Paid. From memory; useful for theory, not needed for interviews.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
