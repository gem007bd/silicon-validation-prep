---
title: "T16 questions \u2014 Test infrastructure and CI"
description: "35 interview questions on test infrastructure and ci, with answers."
sidebar:
  label: "T16 Test infrastructure and CI"
  order: 16
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**35 questions**, from the basics up. 19 of the 21 jobs ask for this topic. Study guide: [T16 — Validation infrastructure & CI/CD](../../topics/t16-validation-infrastructure/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is validation infrastructure?

**Answer.** It is everything that lets tests run without help: the benches, the scripts, the job queue, the results database and the reports.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Good tests are useless if they can't run every day on many machines. 18 of the 21 jobs mention this kind of work.

**Step by step**

1. A new version arrives.
2. The system picks a free bench and prepares it.
3. It runs the tests and saves the results.
4. It tells people what changed.

**Example in the lab *(made up for teaching)***

Before, one person ran tests by hand on Fridays. Now 400 tests run each night, and a new failure is known the next morning.

</details>

### What is regression testing?

**Answer.** It is running old tests again after a change, to make sure that nothing that worked is now broken.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A fix in one place often breaks another. Without regression, nobody notices until much later.

**Step by step**

1. Keep a set of tests that passed before.
2. Make the change.
3. Run them all again.
4. Anything that now fails is a regression.

**Example in the lab *(made up for teaching)***

A firmware update speeds up memory. The nightly regression shows that waking from sleep is now broken, and it is fixed the next day.

</details>

### What is Git?

**Answer.** Git is a tool that records every version of your files and who changed what.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It lets many people work on the same code, go back to an older version, and find which change broke something.

**Step by step**

1. Edit files.
2. Save a snapshot with a message, called a commit.
3. Share it with the team.
4. Look back through the history when needed.

**Example in the lab *(made up for teaching)***

A test that worked last month fails today. The history shows one change to that file, and undoing it makes the test pass.

</details>

### What is CI/CD?

**Answer.** CI is continuous integration: each change is built and tested automatically. CD is continuous delivery: the tested version is always ready to use.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Problems are found minutes after they are made, while the author still remembers the change.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Someone changes code</span></span><span><i aria-hidden="true">→</i><span class="bx">Build</span></span><span><i aria-hidden="true">→</i><span class="bx">Quick tests</span></span><span><i aria-hidden="true">→</i><span class="bx">Tests on a real chip</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Result to the author</span></span></div><figcaption>What happens after each change.</figcaption></figure>

**Step by step**

1. Someone saves a change.
2. A server builds it.
3. It runs the tests.
4. It reports pass or fail to the author.

**Example in the lab *(made up for teaching)***

An engineer's change breaks a script used by ten people. The CI test fails in four minutes, and nobody else ever gets the broken version.

</details>

### What is Jenkins?

**Answer.** Jenkins is a common program that starts jobs automatically, such as building code or running tests.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is one of several tools for CI. Knowing the idea matters more than knowing one brand.

**Step by step**

1. Define a job: which steps to run.
2. Define when: on each change, or each night.
3. Jenkins runs it on a chosen machine.
4. It keeps the logs and results.

**Example in the lab *(made up for teaching)***

A job runs at 1 a.m. on four lab benches. At 7 a.m. the team reads one page that shows 396 passes and 4 failures.

</details>

### What is a flaky test?

**Answer.** It is a test that sometimes passes and sometimes fails with nothing changed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

People stop trusting it, and then ignore it on the day when it is right. On a chip, it may be showing a real, rare fault.

**Step by step**

1. Run it many times under the same conditions.
2. Count the failures.
3. Check if they follow one chip, one bench or one setting.
4. Fix the test or report the chip.

**Example in the lab *(made up for teaching)***

A test fails 3 times in 100. All three are on one chip and never on the others, so the chip is the problem and not the test.

</details>

### What is a dashboard?

**Answer.** It is a page that shows the state of testing at a glance: what passed, what failed, and how it is changing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Managers and engineers can answer "are we ready?" without asking for a report.

**Step by step**

1. Collect results in one database.
2. Choose the few numbers that lead to action.
3. Show today's state and the trend.
4. Link each failure to its details.

**Example in the lab *(made up for teaching)***

The page shows that failures doubled on Tuesday. One click shows that they are all on the new firmware version.

</details>

### What is CI/CD, and what changes when the target is a chip?

**Answer.** CI builds and tests every change. CD keeps a tested version ready to ship. With silicon, benches are few, state survives between tests, tests are slow and results vary between parts. So you gate with offline tests, lock benches, reset to a known state and store statistics.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

CI is continuous integration and CD is continuous delivery. A gate is a check that must pass before a change goes in. Software can start a fresh machine for each test, but a chip on a bench keeps its history.

It is the way modern teams keep a project working while many people change it.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Someone changes code</span></span><span><i aria-hidden="true">→</i><span class="bx">Build</span></span><span><i aria-hidden="true">→</i><span class="bx">Quick tests</span></span><span><i aria-hidden="true">→</i><span class="bx">Tests on a real chip</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Result to the author</span></span></div><figcaption>What happens after each change.</figcaption></figure>

**Step by step**

1. Someone makes a change.
2. A machine builds and tests it at once.
3. Everyone sees the result.
4. With chips, benches are few and tests are slow, so choose what runs.

**Example in the lab *(made up for teaching)***

A change breaks the build at 2:10. At 2:14 the author has a message, and by 2:30 it is fixed.

</details>

### How have you used Git, Perforce and test automation in your own work?

**Answer.** Cover three things: which system held what, how a result was tied to a build, and one tool other people used. If there was no CI system, say so and describe any small one you built to learn.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Version control answers "what exactly was running?" Good answers link the tool to a result: this build, this test, this failure. A missing tool isn't a problem if you can say what you did instead.

These tools appear in most postings, so have one true example ready.

**Step by step**

1. What was kept where?
2. How did a result know its version?
3. What did you automate?
4. Who used it?

**Example in the lab *(made up for teaching)***

A made-up answer in the right shape: "Test code was in Git. My script saved the version with each result, and four people used it."

</details>

### About how many steps does it take to bisect 1,000 commits?

**Answer.** About 10.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each step halves the list, and 2^10 is 1,024.

Halving is much faster than people expect.

**Step by step**

1. 1,000, 500, 250, and so on.
2. After 10 steps one is left.

**Example in the lab *(made up for teaching)***

A million changes would need only 20 steps.

</details>

### What does a bench lock prevent?

**Answer.** Two jobs using the same hardware at once.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

One job could reset the chip in the middle of the other's test.

Two people on one chip confuse both.

**Step by step**

1. Job A takes the lock.
2. Job B waits.
3. A finishes, and B starts.

**Example in the lab *(made up for teaching)***

Without it, one job changes the voltage in the middle of another one's test.

</details>

### What names a set of changes in Perforce?

**Answer.** A numbered changelist.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It plays the role that a commit plays in Git.

You need the word to read a chip team's messages.

**Step by step**

1. Change some files.
2. Send them together.
3. They get one number.

**Example in the lab *(made up for teaching)***

"It broke in change 48,211" is enough to find the exact edit.

</details>

## Medium

### How do you decide what runs on every change and what runs nightly?

**Answer.** By time, value and scarcity. Fast tests that catch common breaks run every time. Slow, wide or hot-and-cold tests run nightly or weekly. If a nightly test keeps catching the same kind of bug, move a short version of it earlier.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The sooner a bug is found, the fewer changes could have caused it. But slow tests on every change would block everyone. So teams run several tiers of tests.

If everything runs each time, people wait. If too little runs, bugs slip in.

**Step by step**

1. Fast and useful: every change.
2. Slow: at night.
3. Very slow or hot and cold: at the weekend.
4. If the night keeps finding the same thing, test it earlier.

**Example in the lab *(made up for teaching)***

A two-minute start test catches a third of all night failures. It is moved to every change.

</details>

### What must be stored with every result?

**Answer.** Chip ID and stepping, board, bench, firmware, driver, test code version, voltage, frequency, temperature, time, raw measurement, limit and outcome. The test: could someone repeat this run in three months?

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A result without its conditions can't be repeated or compared. Provenance is the record of where a result came from. Storage is cheap compared with repeating a run on hardware that may be gone.

A result that nobody can repeat is hard to use.

**Step by step**

1. Which chip, which board?
2. Which software versions?
3. Which voltage and temperature?
4. What was measured?
5. Could a stranger repeat it?

**Example in the lab *(made up for teaching)***

Three months later a customer has the same failure. The stored row shows the exact firmware, and the test is repeated in an hour.

</details>

### What is a flaky test, and is retrying it acceptable?

**Answer.** It gives different results on the same code. Retrying is useful to measure the rate. It is harmful when the retry replaces the first result, because on silicon a 2% failure can be a real defect. Report "passed 49 of 50", not "passed".

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In software, flaky often means a bad test. On silicon, a chip can really fail sometimes. So the failure rate is data, and hiding it under a retry throws away evidence.

On a chip, "sometimes" can be a real fault and not a nuisance.

**Step by step**

1. The same test passes and fails.
2. Count how often.
3. Retry to measure, not to hide.
4. Report both numbers.

**Example in the lab *(made up for teaching)***

2 of 100 fail and always on chip 7. It is that chip's margin and not the test.

</details>

### How does `git bisect run` work?

**Answer.** You mark one good and one bad commit. Git checks out the middle one and runs your script. Exit 0 means good, 125 means skip, other codes up to 127 mean bad. It repeats until one commit is left. It assumes the bug appears once and stays.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bisecting is a binary search through history: each test halves the number of suspects. A commit is one saved change. The exit code is the number a script returns to say pass or fail.

It finds the change that broke something while you do other work.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Test</th><th>Change</th><th>Result</th><th>Left</th></tr><tr><td>1</td><td>4</td><td>good</td><td>5 to 8</td></tr><tr><td>2</td><td>6</td><td>bad</td><td>5 to 6</td></tr><tr><td>3</td><td>5</td><td>good</td><td class="hot">6 is the culprit</td></tr></table></div><figcaption>Finding one bad change among 8. Three tests are enough.</figcaption></figure>

**Step by step**

1. Name one good and one bad version.
2. Git takes the middle one.
3. Your script tests it and answers.
4. Half is gone.
5. Repeat.

**Example in the lab *(made up for teaching)***

500 changes need 9 tests. After lunch, git names the change and its author.

</details>

### Merge or rebase?

**Answer.** Merge keeps the true history. Rebase replays your commits for a straight line, which reads and bisects more easily. Don't rebase commits that other people already use.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A branch is a separate line of work. Merging joins two branches with an extra commit. Rebasing rewrites your commits as if you had started from the latest version, so their identities change.

It is a common tool question, and the last line of the answer matters most.

**Step by step**

1. Merge: join two lines, and keep both.
2. Rebase: move your work on top, in one line.
3. Never move what others already use.

**Example in the lab *(made up for teaching)***

Someone rebases a shared branch. Three people get double changes the next morning.

</details>

### Git or Perforce for a chip project?

**Answer.** Perforce handles huge binary files, file locking and central access control well. Git is better for branching and offline work. Many teams use both. What matters is that every result records both versions.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Git gives everyone a full copy of the history. Perforce keeps files on a central server, and people check them out. Chip projects have very large files that can't be merged, so locking helps.

Chip teams use both, so know when each one fits.

**Step by step**

1. Large files and locks: Perforce.
2. Code with many branches: Git.
3. Together: write down both versions.

**Example in the lab *(made up for teaching)***

The design is in Perforce at change 48,211 and the test code in Git at `a3f9c2`. Both are in the result.

</details>

### Which numbers show that a regression system is healthy?

**Answer.** Tests run against planned, share of infrastructure failures, flaky rate, time from commit to result, time from failure to an owner, bench utilization, and escapes. Pass rate alone says little, because skipping tests improves it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An infrastructure failure is a bench, network or script problem and not a chip problem. Utilization is the share of time the benches do useful work. A single number is easy to improve without improving anything real.

One number can be made to look good, so use several.

**Step by step**

1. Did all planned tests run?
2. How many failed because of the bench?
3. How many change their mind?
4. How quickly does someone look at a failure?

**Example in the lab *(made up for teaching)***

The pass rate goes from 92 to 97%. The number of tests fell by 20% in the same week.

</details>

### A regression started somewhere in 300 commits, and each test takes an hour. What is your plan?

**Answer.** Confirm that both ends still behave as expected, shorten the test, then bisect. 300 commits take about 8 or 9 steps, and fewer with several benches.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A regression is something that used to work and now doesn't. Each bisect step tests the middle and discards half: 300, 150, 75 and so on. With an intermittent failure, one pass isn't proof that a commit is good.

It shows whether you plan before you start a search that takes all day.

**Step by step**

1. Check both ends again.
2. Make the test shorter.
3. Halve 300: 150, 75, 38, 19, 10, 5, 3, 2, 1.
4. With several benches, test several points at once.

**Example in the lab *(made up for teaching)***

The test shrinks from an hour to six minutes. Nine steps then take less than one hour.

**Longer answer for the interview**

1. Confirm the ends: does the old build still pass and the new one fail on the same bench today? If not, it isn't the code.
2. Cut the list: which commits touch files that can affect this test?
3. Shorten the test. Often a 5-minute version still shows the failure.
4. Bisect. 300 commits take about 8 or 9 steps, so about 9 hours one after another.
5. Use more benches. Three benches test three points at once and cut the range to a quarter each round, so about 5 rounds. Seven benches need about 3.
6. If the failure is intermittent, repeat at each step. That multiplies the time, so raising the failure rate comes first.
7. Verify: revert that one commit on the latest build and show that the failure goes away.

</details>

### The nightly run takes 14 hours and you have 8.

**Answer.** Measure first. Usual finds are flashing before every test, fixed sleeps, and duplicate coverage. Then run in parallel across benches, order by past failure rate so that bugs show early, and move rarely failing corners to the weekend. Tell the team which coverage moved.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Total time is work divided by parallelism. Flashing means loading firmware, which takes minutes. Ordering doesn't shorten the run, but it shows failures earlier.

The slow part is rarely where people think, so measure first.

**Step by step**

1. Where do the 14 hours go?
2. Repeated loading of firmware?
3. Fixed waits?
4. The same thing tested twice?
5. Then share between benches.

**Example in the lab *(made up for teaching)***

Loading firmware before each of 400 tests takes 5 hours. Loading it only when it changes takes 10 minutes.

</details>

### A manager wants an LLM to close duplicate bugs automatically.

**Answer.** Suggest a first stage where it only proposes duplicates with quoted evidence. Measure it on past bugs. Wrongly closing a real bug costs far more than reading a duplicate, so set a high bar, keep a person on high-severity bugs, make every close reversible and audit a sample.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Two kinds of mistake exist: calling different bugs the same, and calling the same bug different. The first can bury a real problem. Precision is the share of its suggestions that are right.

It asks for judgment about a new tool: start small and measure.

**Step by step**

1. Let it suggest and not decide.
2. It must quote its reasons.
3. Try it on old bugs.
4. Count wrong ones.
5. Keep people for serious bugs.

**Example in the lab *(made up for teaching)***

On 300 old bugs, it is right 280 times. Of the 20 wrong ones, two were serious, so a person stays in the loop.

</details>

### Firmware blames your test, and the test hasn't changed in a month.

**Answer.** "Unchanged" isn't proof. Run old firmware and new firmware on the same bench and chip, alternating, enough times to see the rate. Share a minimal reproducer that runs without your framework. If only the new firmware fails, it is either a firmware bug or a hidden timing assumption in the test, and the trace will show which.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An A/B/A/B order cancels slow changes such as warming up. A minimal reproducer takes your framework out of the argument. Tests can depend by accident on how fast firmware used to be.

It needs a fair experiment and a polite tone.

**Step by step**

1. Same chip, same bench.
2. Old firmware, new firmware, old, new.
3. Run enough times.
4. Hand over a small example without your tools.

**Example in the lab *(made up for teaching)***

Old: 0 of 40 fail. New: 11 of 40. The new firmware is faster, and the test had been reading too early.

</details>

### Live coding: group failures by signature.

**Answer.** Replace hex values and numbers with placeholders, count with a `Counter`, and show the biggest groups with one example each. The function that hides the changing parts is in the full answer. Say the risk aloud: remove too much and different bugs merge, too little and one bug splits.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Two logs of the same bug differ in addresses and times. Replacing those with a placeholder makes them equal text, so counting works. A `Counter` is Python's counting dictionary.

It is a short live task that is close to daily work.

**Step by step**

1. Replace each number with a mark.
2. Now equal errors look equal.
3. Count them.
4. Show the largest first.

**Example in the lab *(made up for teaching)***

"Timeout at 0x4F after 312 ms" and "Timeout at 0x88 after 305 ms" both become "Timeout at # after # ms".

**Show the code**

```python
def signature(text):
    """Hide the parts that change per run, so equal failures group together."""
    text = re.sub(r"0x[0-9a-fA-F]+", "<hex>", text)
    text = re.sub(r"\b\d+(\.\d+)?\b", "<n>", text)
    return text.splitlines()[0][:100] if text else "(no message)"
```

</details>

### Which result should a dead thermal chamber give?

**Answer.** An infrastructure error, not a chip failure.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The chip was never tested, so the result says nothing about it.

Mixing up the two makes good chips look bad.

**Step by step**

1. The chamber stopped.
2. The chip was never tested as planned.
3. So nothing is known about the chip.

**Example in the lab *(made up for teaching)***

60 red results become 60 "not run", and the chamber is repaired.

</details>

### What does exit code 125 tell git bisect?

**Answer.** This commit can't be tested, so skip it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

For example, that version doesn't build.

It keeps a version that doesn't build from spoiling the search.

**Step by step**

1. This version can't be tested.
2. Say 125.
3. Git tries one beside it.

**Example in the lab *(made up for teaching)***

Two of nine versions don't build, and the search still finishes.

</details>

### Why is "passed on retry" dangerous on silicon?

**Answer.** It hides an intermittent defect behind one good run.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In software a retry is often harmless. A chip that fails sometimes is faulty.

The first result was real too.

**Step by step**

1. It failed.
2. It was run again and passed.
3. The report says only "pass".

**Example in the lab *(made up for teaching)***

Over a month, 40 such cases are found, all on two chips.

</details>

### Why run a golden unit before the nightly suite?

**Answer.** To prove that the bench works before blaming chips.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A known-good part should pass, so a failure means the bench is at fault.

Five minutes of checking saves a wasted night.

**Step by step**

1. Test the known-good chip.
2. It passes: the bench is fine.
3. It fails: repair the bench first.

**Example in the lab *(made up for teaching)***

The check stops one bench at 7 p.m. The other 19 run all night.

</details>

### Name four versions to store with a result.

**Answer.** Any four of: chip stepping, board, firmware, driver, test code, instrument calibration.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without them, nobody can repeat the run.

"It worked last week" can only be checked if you know what "it" was.

**Step by step**

1. Chip version.
2. Firmware.
3. Driver.
4. Test code.

**Example in the lab *(made up for teaching)***

Two runs differ only in driver version, so the search is already over.

</details>

### Why can a rising pass rate be bad news?

**Answer.** Tests may have been skipped, retried or removed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Always look at how many tests ran, not only at the share that passed.

A better number isn't always a better product.

**Step by step**

1. The rate went up.
2. Did the number of tests go down?
3. Were retries added?

**Example in the lab *(made up for teaching)***

Someone removed the 30 hardest tests, and the rate rose by 4 points.

</details>

## Advanced

### How would you unit-test a test framework?

**Answer.** Use simulated instruments and a fake chip that can pass, fail, hang and return garbage. Prove that each one lands in the right bucket. The most important case is a known-bad chip: a framework that can't fail is worse than none.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A unit test checks one small piece of code. A fake is a stand-in that behaves as you tell it to. If the framework reports "pass" for a dead chip, every result it gave is in doubt.

A test tool that can't fail makes everyone feel safe for no reason.

**Step by step**

1. Make a pretend chip.
2. Let it pass, fail, hang and talk nonsense.
3. Check what the tool says each time.
4. The bad chip must be called bad.

**Example in the lab *(made up for teaching)***

The pretend chip hangs, and the tool reports PASS. A time limit had been read as success, and now it is fixed.

</details>

### 500 tests failed last night. It is 9 a.m. and the meeting is at 10.

**Answer.** Check infrastructure first: one bench, one time, one build? Group the rest by signature and take the first failure in each group. Compare with known bugs. At 10, report groups, likely owners and what is still unknown. Start one A/B run before the meeting so that evidence arrives during it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A failure signature is the message with changing parts, such as addresses and times, removed. Hundreds of failures usually come from a few causes. An A/B run changes one thing and compares.

It tests calm and order under time pressure.

**Step by step**

1. Is it one bench or one build?
2. Put equal errors together.
3. Look at the first failure of each group.
4. Say what you know and what you don't.

**Example in the lab *(made up for teaching)***

430 of the 500 are on bench 6, which lost its network. 60 are one real bug. Ten are unknown.

</details>

### Design a regression system for 20 benches and 5 chip versions.

**Answer.** A queue, labelled benches with a lock each, automatic recovery after a hang, results in a database, and a health check on a known-good unit before each night. Reliable recovery comes first, and smart scheduling later.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A queue holds waiting jobs, and labels match a job to a suitable bench. An agent is a small program on each bench that runs the work. Reliable recovery matters because one hung chip can block a whole night.

It is a small design question, so say what comes first and why.

**Step by step**

1. One list of jobs.
2. A lock for each bench.
3. A way to restart a hung bench.
4. One place for results.
5. A check with a good chip before the night.

**Example in the lab *(made up for teaching)***

In the first week, automatic restart saves more nights than any clever scheduling.

**Longer answer for the interview**

Start with questions: how many tests, how long, who uses it, what must be ready by morning? Then: a queue, benches that advertise labels (chip version, chamber, speed), a lock per bench, agents that flash and check versions, per-test timeouts with power-cycle recovery, results in a database with raw files stored apart, and a dashboard by signature. Add a health test on a golden unit before each night, and take a failing bench offline automatically. Name the trade-off: smart scheduling can come later, reliable recovery can't.

</details>

### A test has failed 3% of the time for months, and people just press rerun.

**Answer.** Treat it as an open bug. Split the data you already have by chip, bench, temperature and firmware. Run it on golden units. If it follows chips or voltage, it may be silicon margin. If it follows a bench, fix the bench. Until then keep it visible in quarantine, with an owner and a date.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Three in a hundred is a rate that you can investigate. Quarantine means the test still runs and is reported but doesn't block others. An owner and a date stop it from being forgotten.

A habit of pressing "again" can hide a real fault for months.

**Step by step**

1. Treat it as a bug with an owner.
2. Sort old results by chip, bench and heat.
3. See what the failures share.
4. Follow that.

**Example in the lab *(made up for teaching)***

All failures are on three chips, at the lowest voltage. It is a real weakness, and it had been called "flaky" for four months.

</details>

### A bug shows in 20% of runs. How many clean runs give 95% confidence on one build?

**Answer.** 14, because 0.8^14 is about 4.4%.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A failing build can pass by luck, so one good run proves little.

With too few runs, a bad version looks good and the search goes the wrong way.

**Step by step**

1. A bad version passes 80% of the time.
2. Twice in a row: 64%.
3. 14 times in a row: 4.4%.

**Example in the lab *(made up for teaching)***

With only 3 runs, half of the bad versions would be called good.

</details>
