---
title: "Behavioral questions"
description: "67 behavioral questions shared by all 15 companies."
sidebar:
  label: "Behavioral questions"
  order: 1
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

Questions about things you really did, such as "Tell me about a hard bug". They are the same at every company, so they live here once. Each company page also lists the behavioral questions that company is most likely to ask.

:::tip[Use your own stories]
The examples describe a made-up person. Build your answers from your own career: write your stories in `personal/my-stories.md` on your computer. That folder is never published.
:::

## How these questions work

### What is a behavioral question?

**Answer.** A question about something you really did, such as "Tell me about a hard bug". They want one true story and not an opinion.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Interviewers believe that how you acted before shows how you will act again. So a vague answer ("I usually...") scores low, and one real case scores high.

**Step by step**

1. Listen to what the question is about.
2. Choose one story that fits.
3. Tell it in order.
4. Stop, and let them ask more.

**Example *(made up for teaching)***

Weak: "I'm good at solving problems." Strong: "Last year a board failed once a day. Here is how I found out why."

</details>

### What is the STAR method?

**Answer.** A simple order for telling a story: Situation, Task, Action, Result.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It keeps you from getting lost in details. The listener always knows where you are.

<figure class="svp-fig"><div class="br"><span>Situation</span><i class="" style="width:28.57142857142857%"></i><span>20 s</span><span>Task</span><i class="" style="width:14.285714285714285%"></i><span>10 s</span><span>Action</span><i class="h" style="width:100%"></i><span>70 s</span><span>Result</span><i class="" style="width:28.57142857142857%"></i><span>20 s</span></div><figcaption>How to share about two minutes.</figcaption></figure>

**Step by step**

1. Situation: what was going on, in two sentences.
2. Task: what you had to do.
3. Action: what you did, step by step. This is the longest part.
4. Result: how it ended, with a number if you have a true one.

**Example *(made up for teaching)***

"The tests took 14 hours (situation). I had to get them down to 8 (task). I measured each one and ran them side by side (action). Now they take 6 (result)."

</details>

### How long should an answer be?

**Answer.** About two minutes. Then stop and let them ask.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

After two minutes, people listen less. A short story also leaves time for the questions where they really learn about you.

<figure class="svp-fig"><div class="br"><span>Situation</span><i class="" style="width:28.57142857142857%"></i><span>20 s</span><span>Task</span><i class="" style="width:14.285714285714285%"></i><span>10 s</span><span>Action</span><i class="h" style="width:100%"></i><span>70 s</span><span>Result</span><i class="" style="width:28.57142857142857%"></i><span>20 s</span></div><figcaption>How to share about two minutes.</figcaption></figure>

**Step by step**

1. 20 seconds for the situation.
2. 10 for your task.
3. 60 to 70 for what you did.
4. 20 for the result.

**Example *(made up for teaching)***

Record yourself on your phone. Most first tries take four minutes. Cut the background first, and never your own actions.

</details>

### What if I don't have a story for a question?

**Answer.** Say so, and offer the nearest true one. Never make one up.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Follow-up questions go deep, and an invented story breaks quickly. An honest answer keeps their trust.

**Step by step**

1. Take a few seconds to think.
2. Say, "I haven't had exactly that."
3. Say, "The closest is this."
4. Tell it, and say what you would do in their case.

**Example *(made up for teaching)***

"I haven't had a difficult customer, because I work inside the company. The closest was another team that was unhappy with our delay."

</details>

### How many stories do I need to prepare?

**Answer.** Five or six good ones. Each can answer several questions.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Nobody can prepare 60 separate answers. The questions below are grouped by the story that fits, so one story covers a whole group.

**Step by step**

1. Write down six true events.
2. For each: what happened, what you did, how it ended.
3. Say each aloud three times.
4. Then try it on different questions.

**Example *(made up for teaching)***

One story about a hard bug can answer "hard to reproduce", "working across teams" and "a time you were wrong". You only begin at a different point.

</details>

## Hard bugs and teamwork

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

### Tell me about a bring-up you owned.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Bring-up means the first days with new silicon. They want to hear the order you worked in, and which part was yours.

**How to build your answer**

1. Say what the product was and how long you had.
2. List your first steps in order.
3. Name one thing that went wrong.
4. Say what was yours and what was the team's.
5. Give the result.

**Example *(a made-up person, so don't use it as your own)***

"I brought up a new network card. On day one I checked power, clock and the ID, in that order. The ID was missing, and I found a reset pin that was wired the wrong way. I asked the board team for a wire fix, and we had a link by day three. Two colleagues did the driver."

</details>

### Tell me about a failure that was hard to reproduce.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

The skill is raising the failure rate. Say how often it failed, what you changed to make it fail more, and how that led to the cause.

**How to build your answer**

1. Say how rarely it failed.
2. Say how you made it fail more often.
3. Say which change moved the rate.
4. Say how that led to the cause.

**Example *(a made-up person, so don't use it as your own)***

"A printer lost its connection about once in 400 starts. I ran ten printers in a loop all night. In a cold room it became 1 in 15. So I looked at what is slow when cold, and found a clock that wasn't ready yet. A longer wait fixed it, and 5,000 starts passed."

</details>

### Tell me about working with the design team on a bug.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Designers trust evidence. Describe the smallest failing case you gave them and what convinced them.

**How to build your answer**

1. Say what you had seen.
2. Say how you made it small enough for them.
3. Say what they added.
4. Say how you proved the fix together.

**Example *(a made-up person, so don't use it as your own)***

"The designers couldn't repeat my failure, because my test took an hour. I cut it to eight register writes. They ran those in simulation, and saw the wrong state the same day. I then ran their fix on 20 boards overnight."

**How each company may ask it**

- **Qualcomm:** Working with design on a bug
- **SambaNova:** Helping the design team

</details>

### Tell me about working across teams.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They are checking if you share facts early and avoid blame. Name the teams, the disagreement and the one piece of evidence that everyone accepted.

**How to build your answer**

1. Name the teams and what each believed.
2. Say which fact you collected.
3. Say how you shared it.
4. Say what was decided.

**Example *(a made-up person, so don't use it as your own)***

"Firmware thought it was hardware, and hardware thought it was firmware. I put both logs on one time axis and showed it to both teams at once. Everyone could see a write that came 2 ms too early. Firmware changed it, and we kept that shared log for later bugs."

**How each company may ask it**

- **Astera Labs:** Working across teams
- **Meta:** Working across teams
- **Intel:** Working across groups

</details>

### Tell me about a problem with no clear owner.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want someone who picks up a problem without waiting to be told, and still keeps the right people informed.

**How to build your answer**

1. Say what the problem was and why nobody had it.
2. Say why you picked it up.
3. Say whom you told.
4. Say how it ended, and who owns it now.

**Example *(a made-up person, so don't use it as your own)***

"The lab's shared test machine failed every Monday, and everybody just restarted it. I told my manager that I'd give it four hours. A weekly backup filled the disk. I moved the backup, wrote a short note, and the lab manager now owns it."

</details>

### Tell me about work you drove by yourself.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show the moment when you decided to act. What would have happened if you hadn't?

**How to build your answer**

1. Say what you noticed.
2. Say what would have happened if nobody had acted.
3. Say what you did first.
4. Say what came out of it.

**Example *(a made-up person, so don't use it as your own)***

"Nobody had asked for a cold test of our sensor. I saw that our customer was in Norway, so I borrowed a freezer and tried it. The sensor stopped at −15 °C. We fixed it before the first delivery, and cold tests are now in the plan."

</details>

### Tell me about a time you led without the title.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Coordinating isn't managing, so call it what it was. Describe how you got people to agree on a plan.

**How to build your answer**

1. Say that you had no official role.
2. Say what was missing: a plan, a list, a decision.
3. Say what you set up.
4. Say how others joined in.

**Example *(a made-up person, so don't use it as your own)***

"Three teams worked on one bug and repeated each other's tests. I wasn't the lead. I made one shared table with test, owner and result, and asked for ten minutes each morning. After two days everyone used it, and we found the cause in a week."

</details>

## Tools, automation and data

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

### Tell me about a slow manual job that you automated.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Compare before and after with a real time. Say how you knew that the tool's answers were right.

**How to build your answer**

1. Say what the job was and how long it took.
2. Say how often it was done.
3. Say what you automated.
4. Say how you checked the results.
5. Give the time after.

**Example *(a made-up person, so don't use it as your own)***

"Each week I copied 60 readings into a table by hand, about three hours. I wrote a script that reads the meter directly. For two weeks I did both and compared them. It found one typing mistake of mine. Now it takes five minutes."

**How each company may ask it**

- **Ayar Labs:** Automating a slow job
- **NXP:** Automating a manual job
- **Infineon:** Starting automation from scripts

</details>

### Tell me about a process you redesigned.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

The question is about change and not code. Explain what was wrong with the old way and how people moved to the new one.

**How to build your answer**

1. Say what was wrong with the old way.
2. Say whom you asked.
3. Say what you tried first, in small.
4. Say how people changed over.
5. Say what got better.

**Example *(a made-up person, so don't use it as your own)***

"Test requests came by email and got lost. I asked four people what they needed and tried a simple shared list with one team for two weeks. They liked seeing the order. Then all teams moved to it, and the waiting time fell from nine days to three."

</details>

### Tell me about moving fast without breaking things.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want to hear how you chose the smallest useful version, and what you refused to skip.

**How to build your answer**

1. Say what the deadline was.
2. Say what the smallest useful version was.
3. Say what you didn't skip.
4. Say how it turned out.

**Example *(a made-up person, so don't use it as your own)***

"We needed a tester in one week. I built only the voltage test and left out the pretty report. I didn't skip the current limit, because that protects the boards. We tested 40 boards on time, and I added the report the week after."

</details>

### Tell me about infrastructure you built from nothing.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show how it grew: the first version, what you learned from its users, then what you added.

**How to build your answer**

1. Say that nothing was there.
2. Describe the first simple version.
3. Say what users told you.
4. Say what you added next.

**Example *(a made-up person, so don't use it as your own)***

"Our group had no place for test results. I began with one shared folder and one fixed file name. After a month people wanted to search, so I put the data in a small database. After three months it had a page with a plot. Each step came from a request."

</details>

### Tell me about data that led to a decision.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

The decision matters more than the chart. Who decided what, because of your analysis?

**How to build your answer**

1. Say what had to be decided.
2. Say which data you collected.
3. Say what it showed.
4. Say who decided what.

**Example *(a made-up person, so don't use it as your own)***

"We didn't know if a cheaper connector was good enough. I plugged and unplugged 30 of each type 500 times. The cheap one failed 6 times and the other never. My manager stayed with the better one, and the numbers made it a five-minute meeting."

</details>

### Tell me about a performance bottleneck you found.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

A bottleneck is the slowest step, which limits everything. Say how you proved it, for example by changing one thing and seeing the result move.

**How to build your answer**

1. Say what was slow.
2. Say how you measured where the time went.
3. Say what you changed, one thing only.
4. Say how the result moved.

**Example *(a made-up person, so don't use it as your own)***

"Copying a file took 40 seconds. I measured each part, and 31 seconds were spent waiting for one confirmation after each small block. With larger blocks it took 9 seconds. I changed only that, so we knew that it was the reason."

</details>

### Tell me about finding a pattern in messy data.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Explain how you cleaned the data, what you compared, and how you made sure the pattern was real.

**How to build your answer**

1. Say why the data was messy.
2. Say how you cleaned it.
3. Say what you compared.
4. Say how you checked that the pattern was real.

**Example *(a made-up person, so don't use it as your own)***

"I had 2,000 error reports with different wording. I put equal ones together and sorted them by hour. Most came between 2 and 3 a.m. To be sure, I looked at a second month, and it was the same. A nightly update caused them."

</details>

## Test coverage and decisions

### Tell me about a gap in test coverage that you found and closed.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Know your numbers: what counted as an escape, the period, the count before and after, and your part.

**How to build your answer**

1. Say how you found the gap.
2. Say why it hadn't been seen.
3. Say what you added.
4. Say what it found.
5. Know your numbers.

**Example *(a made-up person, so don't use it as your own)***

"All our tests started from power-on. A customer always restarted without switching off. I saw that we never did this, and added a restart test. It failed on the first day, 3 times in 100. We fixed a register that wasn't cleared."

**How each company may ask it**

- **Astera Labs:** Improving test coverage
- **NVIDIA:** A coverage gap you found

</details>

### Tell me about a decision you made with data.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show the choice you had, the data you used and what you decided not to do.

**How to build your answer**

1. Say which options you had.
2. Say what data you had, and what you didn't.
3. Say what you chose and why.
4. Say what you gave up.

**Example *(a made-up person, so don't use it as your own)***

"I had time for either more temperatures or more boards. Past data showed that boards differed far more than temperatures. So I tested 20 boards at two temperatures, and not 5 at eight. We found two weak boards. I wrote down that the middle temperatures weren't tested."

</details>

### Tell me about holding a higher standard than was asked for.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Pick something you noticed that others accepted, and show why it was worth the extra work.

**How to build your answer**

1. Say what the usual standard was.
2. Say what you noticed.
3. Say what you did in addition.
4. Say what it brought.

**Example *(a made-up person, so don't use it as your own)***

"A test was accepted if it passed once. I saw one that had passed on its third try. I asked to report all tries and not only the last. It took a day to change. Within a month we found two boards with weak connections."

</details>

### Tell me about raising a risk early.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Say when you knew, who you told and what you proposed. A risk with a proposal is far more useful than a warning.

**How to build your answer**

1. Say when you saw it.
2. Say whom you told and how.
3. Say what you proposed.
4. Say what happened.

**Example *(a made-up person, so don't use it as your own)***

"In March I saw that a part we needed had a 16-week delivery time, and our plan said 8. I told my manager the same day and brought two ways out: order now without the final design, or use an older part. We ordered at once, and it came three days before we needed it."

</details>

### Tell me about test content that found real bugs.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Name how you chose the tests. One specific bug is more convincing than a percentage.

**How to build your answer**

1. Say what you were testing.
2. Say how you chose the tests.
3. Name one bug.
4. Say how bad it could have been.

**Example *(a made-up person, so don't use it as your own)***

"For a new camera I tested what happens when the cable is pulled out during a picture. Nobody had planned it, but people do it. The camera needed a full restart each time. We fixed it before the sale began, and it would have been our most common complaint."

</details>

### Tell me how you set the test strategy for something.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Strategy means choosing what not to test. Explain how you ranked the risks.

**How to build your answer**

1. Say what the product was.
2. List the main risks.
3. Say what you tested most, and what least.
4. Say who agreed.
5. Say if it was right.

**Example *(a made-up person, so don't use it as your own)***

"For a battery sensor I ranked risks by damage. Wrong temperature came first, because of fire. Slow screens came last. So 60% of our time went to temperature. The lead agreed in writing. Later we found one screen bug at a customer, and no temperature bug."

</details>

## Reuse and efficiency

### Tell me about something you built to be reused.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

If you give a number, know what was measured, and against what. Reusable means that others could use it without editing the inside.

**How to build your answer**

1. Say what people wrote again and again.
2. Say what you made common.
3. Say how others used it.
4. Say what was measured, and against what.

**Example *(a made-up person, so don't use it as your own)***

"Every new project wrote its own code to read our sensors. I made one module with three functions and a page of examples. The next project was ready to test in two days, and the one before had needed a week. Two other teams use it, and I answer their questions."

**How each company may ask it**

- **Apple:** Making something reusable
- **NXP:** Writing reusable code

</details>

### Tell me about catching quality problems earlier.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

This is "shift-left": finding a bug before silicon is much cheaper than after. Show what moved earlier.

**How to build your answer**

1. Say where bugs were found before.
2. Say what you moved earlier.
3. Say what it found there.
4. Say what that saved.

**Example *(a made-up person, so don't use it as your own)***

"We tested the display only on finished devices. I set up a test with only the board and the display, three weeks earlier. It found a wrong plug on the first day. On finished devices we would have had to open 200 of them."

</details>

### Tell me about making a team more efficient.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Give the measure, the starting point and what you changed. Without a starting point, a percentage means little.

**How to build your answer**

1. Say how it was at the start, with a number.
2. Say what you changed.
3. Give the number after.
4. Say what else may have helped.

**Example *(a made-up person, so don't use it as your own)***

"Setting up a test took each of us 40 minutes. I labelled the cables and wrote a checklist of one page. After that it was 12. We also got a second table at that time, so part of the gain came from that."

</details>

## Interfaces, memory and standards

### Tell me about working with limited time.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They are checking how you rank work. Say what you did first, what you dropped and who agreed.

**How to build your answer**

1. Say how much time you had and how much you needed.
2. Say how you ranked the work.
3. Say what you left out.
4. Say who agreed.

**Example *(a made-up person, so don't use it as your own)***

"I had three days for five days of tests. I sorted them by what a customer would notice first. The colour test went out, and the safety test stayed in. My manager agreed by email. We did the colour test a week later, and it passed."

</details>

### Tell me about a memory bug you are proud of.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Describe how the worst case was built and how you knew that it was really reached.

**How to build your answer**

1. Say what failed and how.
2. Say how you built the test that showed it.
3. Say how you proved that the hard case was reached.
4. Say what the fix was.

**Example *(a made-up person, so don't use it as your own)***

"A recorder lost a second of sound now and then. I filled the memory to 99% and recorded while deleting files. A counter showed that both really happened together. It failed within a minute. The deleting had blocked the recording, and it now runs in small steps."

</details>

### Tell me about designing for the worst case.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Worst case isn't just heavy traffic. It is several slow events landing together. Explain how you made them meet.

**How to build your answer**

1. Say what "worst" means for this product.
2. List the slow or hard events.
3. Say how you made them happen together.
4. Say what you measured.

**Example *(a made-up person, so don't use it as your own)***

"For a door sensor the worst case was cold, an empty battery and a weak radio signal together. Each alone was fine. I put it in a freezer with a battery at 10% and a metal box around it. The answer took 4 seconds, and only 2 were allowed."

</details>

### Tell me about following a standard strictly.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show the path from a line in the standard to a test and its result. That is called traceability.

**How to build your answer**

1. Name the standard.
2. Say how you turned its lines into tests.
3. Give one example.
4. Say how you kept the proof.

**Example *(a made-up person, so don't use it as your own)***

"A safety standard said that the case must stay below 60 °C. I wrote one test for that line, with the place and the time of the measurement. The table had the line, the test, the result and the date. When the auditor asked, I found the answer in a minute."

</details>

### Tell me how you decided that a part was good enough.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

A pass limit needs a reason and a confidence level. For a BER claim, about 3 divided by the BER in bits, with zero errors, gives 95%.

**How to build your answer**

1. Say what "good" had to mean.
2. Say where the limit came from.
3. Say how many you tested.
4. Say what you decided and how sure you were.

**Example *(a made-up person, so don't use it as your own)***

"We needed to know if a glue was strong enough. The product pulls with 20 N at most, so we set the limit at 40. All 30 samples held, and the weakest broke at 52. I said that it's fine at room temperature, and that we hadn't tested heat."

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

## Learning and background

### Tell me about learning something new quickly.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want your method and not only the result. Name the people you asked, what you read, and the first real thing you did with it.

**How to build your answer**

1. Say what you had to learn and why.
2. Say how you began.
3. Say whom you asked.
4. Say what you did with it first.
5. Say how long it took.

**Example *(a made-up person, so don't use it as your own)***

"I had two weeks to learn a new scope language. On day one I ran the examples. On day two I asked a colleague what beginners get wrong. By day five I had a small script that measured one real board. By the end it did the whole test."

**How each company may ask it**

- **Astera Labs:** Learning something fast
- **Ayar Labs:** Learning a new field
- **Etched:** Learning a skill the job needed
- **NXP:** Learning a new area
- **Qualcomm:** Learning something deep, quickly

</details>

### Why did you move into silicon validation from another field?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want a reason, not an apology. Many fields train you to test ideas and measure carefully, and that is what validation does with chips.

**How to build your answer**

1. Say what you liked in your first field.
2. Say what validation has in common with it.
3. Say what made you change.
4. End with what you do now.

**Example *(a made-up person, so don't use it as your own)***

"In biology I liked careful experiments more than the subject itself. A friend showed me a test lab for medical devices, and it was the same work: have an idea, test it, doubt the result. I changed three years ago, and I still keep a lab notebook."

</details>

### Tell me about a very careful measurement.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Good experimenters check the instrument first. Explain how you separated a real effect from an error.

**How to build your answer**

1. Say what you measured and why it was hard.
2. Say what could go wrong.
3. Say how you checked the instrument.
4. Say how sure you were.

**Example *(a made-up person, so don't use it as your own)***

"I had to measure a 0.1 °C difference. First I measured the same cup of water with both sensors, and they differed by 0.3. So I swapped them after each reading and took the average. The real difference was 0.12, plus or minus 0.03."

**How each company may ask it**

- **Ayar Labs:** A careful measurement
- **Infineon:** A careful measurement

</details>

## Working with people

### Tell me about disagreeing with a colleague.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Two things are checked: that you speak up with reasons, and that you support the decision once it is made.

**How to build your answer**

1. Say what each of you wanted.
2. Say how you listened.
3. Say what decided it.
4. Say how you work together now.

**Example *(a made-up person, so don't use it as your own)***

"I wanted to test every board, and my colleague only one in ten. I asked for the reason, and it was the deadline. We tested all of the first 100 and found no fault. So we went to one in ten. My colleague was right about the time, and I was glad to have the data."

**How each company may ask it**

- **Google:** Disagreeing with a colleague
- **Annapurna Labs (AWS):** Have Backbone; Disagree and Commit

</details>

### Tell me about a disagreement on root cause.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

The best answer is an experiment that both sides agreed would settle it.

**How to build your answer**

1. Say what each side believed.
2. Say which experiment both accepted.
3. Say what came out.
4. Say what you did next.

**Example *(a made-up person, so don't use it as your own)***

"I thought the cable was bad, and a colleague thought it was the plug. We agreed before the test: new plug on the old cable. If it works, it's the plug. It worked. I said, 'You were right', and we changed all plugs of that type."

</details>

### Tell me about changing another team's mind without authority.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Explain what the other team cared about, and how your data spoke to that.

**How to build your answer**

1. Say what you needed and why they said no.
2. Say what they cared about.
3. Say which data fitted that.
4. Say what they did.

**Example *(a made-up person, so don't use it as your own)***

"The software team didn't want to add a log, because it slows the device. I measured it: 0.2% slower. And I showed that our last three bugs had cost them two weeks each. They added it, and could switch it off themselves."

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

### Tell me about someone you mentored.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Success is what the person could do alone afterwards. A student or a new colleague counts.

**How to build your answer**

1. Say who it was and what they needed.
2. Say how you helped, step by step.
3. Say what they could do alone afterwards.
4. Say what you learned.

**Example *(a made-up person, so don't use it as your own)***

"A student was afraid to touch the test setup. We did it together once, then the student did it while I watched, then alone. After a month they trained the next student. I learned to ask questions before I show the answer."

**How each company may ask it**

- **Annapurna Labs (AWS):** Hire and Develop the Best: mentoring
- **TYLsemi:** Developing someone

</details>

### Tell me about difficult feedback you received.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Choose real feedback. What counts is what you changed, and that it lasted.

**How to build your answer**

1. Say what the feedback was.
2. Say how it felt, in a few words.
3. Say what you changed.
4. Say how you know that it worked.

**Example *(a made-up person, so don't use it as your own)***

"My manager said that my reports were too long to read. That hurt, because I had worked hard on them. Now I write the result in the first line and keep to one page. Two months later people began to answer them."

</details>

### Tell me about a team you built or led.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Be exact. Leading a project is good, but it isn't managing people, and they will ask.

**How to build your answer**

1. Say how large the group was.
2. Say what your role really was.
3. Say how you shared the work.
4. Say how the people developed.

**Example *(a made-up person, so don't use it as your own)***

"I led a project with three people, but I wasn't their manager. I shared the work by what each wanted to learn. One had never spoken to a customer, and by the end did it alone. I'd like to learn the official side too."

</details>

### Tell me about working in a small team.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Small teams need people who take on work outside their role. Give one example.

**How to build your answer**

1. Say how small the team was.
2. Name a job that wasn't yours.
3. Say why you did it.
4. Say how it helped.

**Example *(a made-up person, so don't use it as your own)***

"We were four people, and nobody ordered parts. I did it each Monday for a year. It wasn't my job, but without parts we couldn't test. I also wrote down how, so anyone could take over."

</details>

### How would you leave your current team well?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They will be colleagues either way. Show documents, training and clear dates.

**How to build your answer**

1. Say what only you know now.
2. Say how you would write it down.
3. Say whom you would train.
4. Give a time.

**Example *(a made-up person, so don't use it as your own)***

"I'd list everything that only I do. For each point I'd write one page and let someone else do it once while I watch. I'd finish open work or hand it over with a name. In my last job this took three weeks."

</details>

## Judgement and pressure

### Tell me about a time you were wrong.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want honesty and speed. Say what you believed, what proved it wrong, how soon you said so, and what you check now.

**How to build your answer**

1. Say what you believed.
2. Say what showed you that it was wrong.
3. Say how fast you told others.
4. Say what you do differently now.

**Example *(a made-up person, so don't use it as your own)***

"I told the team that a battery was the cause, and we ordered 50 new ones. The fault came back the next day. I told everyone the same morning. The real cause was a loose screw. Now I test an idea on one device before I spend money."

**How each company may ask it**

- **Google:** Being wrong
- **NVIDIA:** A wrong call

</details>

### Tell me about a test that turned out to be wrong.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

A false failure wastes time, and a missed bug is worse. Show how you noticed and what stops it from happening again.

**How to build your answer**

1. Say what the test said.
2. Say what made you doubt it.
3. Say what was wrong with it.
4. Say how you prevent that now.

**Example *(a made-up person, so don't use it as your own)***

"A test failed on all boards one morning. That was too much to be true. I tested an old, good board, and it failed too. The meter had been set to another range. Now each day begins with the good board."

</details>

### Tell me about deciding without all the data.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

If a step can be undone, acting early is cheap. Say why it was safe and what you checked afterwards.

**How to build your answer**

1. Say what you had to decide.
2. Say what you knew and what you didn't.
3. Say why it was safe to go on.
4. Say what you checked later.

**Example *(a made-up person, so don't use it as your own)***

"One of ten boards looked odd, and the delivery was that day. I sent nine and kept one. That could be undone, and waiting couldn't. The next day we found that only this one had a bad part. The other nine were fine."

</details>

### Tell me about a hard call with a deadline.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Name the risk, who accepted it and what happened. A decision shared with the right person is a strength.

**How to build your answer**

1. Say what the risk was.
2. Say what you recommended.
3. Say who decided.
4. Say what happened.

**Example *(a made-up person, so don't use it as your own)***

"Two days before delivery, one test was open. I told my manager: 'It can fail when hot, and we have no proof.' We agreed to deliver with a note: not above 40 °C. A week later the test passed, and we took the note away."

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

### Tell me about being thorough and still on time.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show the order you worked in, so that stopping early would still have covered the main risks.

**How to build your answer**

1. Say what had to be thorough.
2. Say in which order you worked.
3. Say what you would have dropped.
4. Say that it was on time.

**Example *(a made-up person, so don't use it as your own)***

"I had 30 tests and four days. I put the ten that mattered most first. If time had run out after day two, the main risks would still have been covered. In the end I did all 30, on the last afternoon."

</details>

### Tell me about moving fast with little process.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

What you refused to cut says more than what you cut.

**How to build your answer**

1. Say why it had to be quick.
2. Say what you left out.
3. Say what you never leave out.
4. Give the result.

**Example *(a made-up person, so don't use it as your own)***

"We had five days for a show device. I left out the manual and the nice case. I kept the check of the power supply, because people would touch it. It ran for three days at the show without a problem."

</details>

### Tell me about pressure during a bring-up.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

They want calm habits: notes, clear handovers and rest. Avoid a hero story.

**How to build your answer**

1. Say what was at stake.
2. Say what you did to stay calm.
3. Say how you shared the work.
4. Say how it ended.

**Example *(a made-up person, so don't use it as your own)***

"The first device didn't start, and visitors were coming on Friday. We wrote each step on a board and changed people every six hours, so nobody guessed when tired. On Thursday the night team found it. I had slept, and could present it on Friday."

</details>

### Tell me about working with little structure.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Say what you set up first, and why that and not something else.

**How to build your answer**

1. Say what was missing.
2. Say what you set up first.
3. Say why that.
4. Say what came next.

**Example *(a made-up person, so don't use it as your own)***

"In my new job there was no list of open bugs. I began with that, because we couldn't rank what we couldn't see. A simple table was enough. After two weeks we knew what to fix first, and only then did we talk about tools."

</details>

### Tell me about changing the plan.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Plans change. Show what new fact caused it and how you told the people affected.

**How to build your answer**

1. Say what the plan was.
2. Say which new fact came.
3. Say what you changed.
4. Say how you told the others.

**Example *(a made-up person, so don't use it as your own)***

"We had planned four weeks of tests on version A. In week two a customer chose version B. I moved half of the time to B the same day, and wrote one mail: what stops, what starts, who does what. Nobody worked on the wrong version."

</details>

### Tell me about a safety or quality concern you raised.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Show that you spoke up with evidence and to the right person, even if it cost time.

**How to build your answer**

1. Say what you saw.
2. Say why it was a risk.
3. Say whom you told and with what evidence.
4. Say what was done.

**Example *(a made-up person, so don't use it as your own)***

"I saw that a test table had a damaged power cable. I switched it off, took a photo and told the lab manager. It stopped our tests for half a day, and not everyone was happy. We then checked all cables and found two more."

</details>

### Tell me about a small detail that mattered.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Choose something others passed over, and say what it would have caused.

**How to build your answer**

1. Say what the detail was.
2. Say why others passed over it.
3. Say what it would have caused.
4. Say what you did.

**Example *(a made-up person, so don't use it as your own)***

"One plot had a tiny step at 3 p.m. each day. It was within limits, so nobody cared. I found out that the sun was shining on the sensor then. In summer it would have been over the limit. We moved the sensor by a metre."

</details>

### How do you handle repetitive work?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Automate the steps, but keep looking at the raw results sometimes. A script can repeat a mistake perfectly.

**How to build your answer**

1. Say what the work was.
2. Say what you automated.
3. Say what you still look at yourself.
4. Say why.

**Example *(a made-up person, so don't use it as your own)***

"I had to check 200 devices in the same way. After ten I wrote a script. I still looked at every twentieth one by hand. On the third day this showed a scratched display that the script couldn't see."

</details>

## Communication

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

### Tell me about reporting to a wide audience.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Put the conclusion first and the detail later. Say which decision it led to.

**How to build your answer**

1. Say who listened.
2. Say your first sentence.
3. Say what you kept for later.
4. Say what was decided.

**Example *(a made-up person, so don't use it as your own)***

"I had five minutes in front of 60 people. I began with, 'It is safe to start on Monday.' Then I gave three reasons. The details were on a last page, for questions. They decided at once."

</details>

### How do you work under confidentiality?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Don't prove it by telling a secret. Describe habits, such as sharing the method and not the product.

**How to build your answer**

1. Name your habits.
2. Say how you answer when someone asks too much.
3. Give one harmless example.

**Example *(a made-up person, so don't use it as your own)***

"I talk about how I work and not about what we build. If someone asks more, I say, 'I can't talk about that, but I can tell you how I would test such a thing.' Nobody has ever been offended."

</details>

## Why this job

### Why do you want to join a startup?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Give a true reason and a true cost. Owning more of the chip usually means less process and support.

**How to build your answer**

1. Give a true reason.
2. Give a true cost.
3. Say why you accept it.

**Example *(a made-up person, so don't use it as your own)***

"In a small company I'd see a product from the first idea to the customer. I know that it means less help and less certainty. I've talked about that with a friend who works in one, and I still want it."

</details>

### Why do you want to move to this team?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Give a reason that looks forward. Don't complain about the current team, because they may talk to each other.

**How to build your answer**

1. Say what draws you there.
2. Say what you bring.
3. Speak well of your team now.

**Example *(a made-up person, so don't use it as your own)***

"I like my present team, and I've learned a lot there. The new role is about problems before the chip exists, and I've only seen them afterwards. I know what goes wrong later, and I'd like to use that earlier."

</details>

### Why this role, if your experience is above its level?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

The posting is for new graduates. If you have more experience, raise the level yourself, early and politely.

**How to build your answer**

1. Say openly that the level is different.
2. Say what you want to learn there.
3. Ask if the level is fixed.

**Example *(a made-up person, so don't use it as your own)***

"I know this posting is for new graduates. The work itself is what I want to do. May I ask if there is room for someone with more experience, in this role or in one next to it?"

</details>
