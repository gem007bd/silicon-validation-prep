---
title: "Meta"
description: "Meta designs AI accelerators for its data centers and chips for AR glasses."
sidebar:
  label: "Meta"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## What the team does

Meta designs AI accelerators for its data centers and chips for AR glasses. The team checks that they work as a whole system, before and after the first silicon arrives.

## The jobs

| No. | Job | Location |
|---|---|---|
| #6 | [Silicon System Validation Engineer](https://www.linkedin.com/jobs/view/4473166058/) | Burlingame, CA |

:::note[Status when checked]
#6 is **unconfirmed and probably closed or retitled**. It isn't in Meta's own job search, and the LinkedIn link asked for a sign-in. The closest live role is [Pre/Post Silicon Validation Engineer](https://www.metacareers.com/profile/job_details/838149832659606), Sunnyvale or Menlo Park, 6+ years, $146K to $209K.
:::

## Topics to review

The study guides that matter most for Meta, in order:

- [T04 — Post-silicon bring-up & debug methodology](../../topics/t04-bringup-and-debug/) · [questions](../../questions/t04-bringup-and-debug/)
- [T13 — Power, thermal & performance validation](../../topics/t13-power-thermal-performance/) · [questions](../../questions/t13-power-thermal-performance/)
- [T14 — Pre-silicon validation](../../topics/t14-pre-silicon/) · [questions](../../questions/t14-pre-silicon/)
- [T06 — C/C++ embedded & bare-metal](../../topics/t06-embedded-c-cpp/) · [questions](../../questions/t06-embedded-c-cpp/)
- [T05 — Python for lab automation](../../topics/t05-python-lab-automation/) · [questions](../../questions/t05-python-lab-automation/)
- [T17 — AI/ML accelerator architecture](../../topics/t17-ai-ml-accelerators/) · [questions](../../questions/t17-ai-ml-accelerators/)

## Technical questions

14 questions, from the basics up.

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
| Pre-silicon **and** post-silicon work | The live role's title is pre *and* post |
| HBM validation | Meta's chips are built around HBM |
| Python automation | A fast cadence depends on it |
| Display, for #6 only | Graphics and display are preferred there |

**Be honest about:** years of experience, FPGA emulation and firmware.

</details>

### Basic

#### What is an AI accelerator?

**Answer.** A chip that is made to run AI calculations faster and with less power than a normal processor.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Large companies spend much of their computing on AI, so their own chip can save a lot of money and energy.

**Step by step**

1. The main processor sends work.
2. The accelerator does the large sums.
3. It sends back the result.

**Example in the lab *(made up for teaching)***

A model runs at half the expected speed. The accelerator is waiting for data from the main processor most of the time.

</details>

#### What are AR glasses, and why do they need special chips?

**Answer.** Glasses that show pictures on top of the real world. Their chip must be tiny, cool and very quick.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

There is little room for a battery, and it sits on a face, so heat matters at once.

**Step by step**

1. Cameras and sensors see the movement.
2. The chip works out where the picture belongs.
3. The display shows it, before the head has moved on.

**Example in the lab *(made up for teaching)***

The test measures the time from a movement to the new picture. If it is too long, the picture seems to swim.

</details>

#### What is an FPGA prototype?

**Answer.** A copy of a chip design that runs on programmable chips before the real one exists.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Software teams can start months earlier, and logic bugs show up while they are still cheap.

**Step by step**

1. Load the design into the FPGA.
2. It behaves like the chip, only slower.
3. Run firmware and drivers on it.

**Example in the lab *(made up for teaching)***

The camera driver works on the prototype in March. When the real chip arrives in September, it needs only two changes.

</details>

#### You have a prototype and one day to decide whether it is ready for software teams.

**Answer.** Test what they need first: boot, memory, the debug port, stable clocks and the main accelerator path. Skip corners. Give them a one-page list of what works, what doesn't and what is untested, and a way to report problems.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Ready doesn't mean perfect. Other teams need a stable base and honest limits. A list of untested things saves them from chasing your problems.

With one day, they want to see what you choose.

**Step by step**

1. What do they need first?
2. Test only that.
3. Write a page: works, doesn't, not tested.
4. Tell them whom to ask.

**Example in the lab *(made up for teaching)***

"Boot, memory and debug work. Sleep doesn't. Camera is not tested." The team starts the next morning.

</details>

### Medium

#### What does a six-month chip cadence do to a validation plan?

**Answer.** Two or three chips overlap, so nothing can be written for one chip only. Keep shared tests, change only what the design changed, and give most of the time to new blocks. Decide in advance which tests can be skipped when a block is reused unchanged.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Cadence is how often a new chip arrives. If chips overlap, the team needs content that works for all of them. Reused blocks were already proved, so new ones deserve the time.

They make new chips quickly, so nothing should be done twice.

**Step by step**

1. Two chips are in work at once.
2. Share the tests.
3. Change only what is new.
4. Agree early on what may be left out.

**Example in the lab *(made up for teaching)***

80% of the tests come from the last chip. The team uses its time for the new network block.

</details>

#### What does splitting a chip into compute, network and SoC chiplets change?

**Answer.** Each can be reused and tested alone, but the links between them can't be probed. Test each chiplet, then each die-to-die link, then the package under full load, when heat from one part affects its neighbours.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chiplet is a small die that is combined with others in one package. A die-to-die link is hidden inside it. Heat spreads between neighbours, so a full-load test shows things that separate tests can't.

More and more AI chips are built from several pieces.

**Step by step**

1. Test each piece.
2. Test each connection.
3. Then all of it at full heat.

**Example in the lab *(made up for teaching)***

Everything passes alone. At full load the network piece is 15 °C hotter because of its neighbour, and errors start.

</details>

#### What can an FPGA prototype prove, and what can't it?

**Answer.** It proves function, and lets firmware and drivers start early at useful speed. It can't prove final timing, power, analog blocks or full scale, because large designs must be cut down or split. Keep a list of what differs from the real chip.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An FPGA is a chip that can be programmed to act as your design. It runs slower and has different timing. A list of differences stops people from trusting a result that it can't give.

A prototype proves some things and only seems to prove others.

**Step by step**

1. Logic and software: yes.
2. Speed, power and analog parts: no.
3. Write a list of what differs.

**Example in the lab *(made up for teaching)***

The driver works on the FPGA. The memory setup was replaced there, so it is on the list for day one.

</details>

#### For AR glasses, what matters that a data center chip can ignore?

**Answer.** Milliwatts, skin temperature and delay from motion to display. The chip spends its life moving in and out of sleep. So test transitions, worst-case latency and battery-voltage limits more than peak speed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Glasses run on a tiny battery and touch the skin, so heat is a safety limit. If the picture is late when the head moves, the user feels sick. Peak speed matters less.

A chip on someone's face has quite different limits.

**Step by step**

1. It must not get warm.
2. The battery is tiny.
3. The picture must follow the head at once.
4. It sleeps most of the time.

**Example in the lab *(made up for teaching)***

A delay of 50 ms makes people dizzy. The test measures the time from movement to picture, and not peak speed.

</details>

#### The first chip arrives, and the FPGA firmware doesn't run on it.

**Answer.** List the differences: clocks, PHYs, memory size, boot source, fuse settings. Go back to the smallest program that writes a known value. Then add one subsystem at a time. Next time, put each difference behind one platform setting.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An FPGA replaces some parts with simpler ones, so firmware may rely on things that don't exist on the chip. Starting small tells you which addition breaks it.

It nearly always happens, so have an order ready.

**Step by step**

1. What is different? Clock, memory, start.
2. The smallest program first.
3. Then one part at a time.
4. Next time, keep the differences in one file.

**Example in the lab *(made up for teaching)***

The small program works. With memory it stops, because the real one needs a setup that the FPGA didn't.

</details>

#### A frame drops on the AR device about once an hour.

**Answer.** Trace the whole path: sensor, processing, memory, display. Mark each stage with a timestamp and find which one ran late. Check for a power-state change or temperature limit at that moment. Then force that event more often, to confirm the cause.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A frame must be ready at a fixed moment, so one late stage is enough to lose it. Timestamps show which. Once a rare event can be forced, it can be studied.

A frame is a chain of steps, so find the late one.

**Step by step**

1. Note the time at each step.
2. Which was late?
3. What else happened then?
4. Make it happen more often.

**Example in the lab *(made up for teaching)***

Each lost frame comes just after the chip has changed its speed. One change takes 4 ms and not 1.

</details>

### Advanced

#### Why are silent data corruptions so hard, and how does Meta look for them?

**Answer.** The hardware gives a wrong answer and reports nothing. Meta puts the rate at about one in a thousand devices. It tests machines during maintenance (Fleetscanner), runs very short tests beside live work (Ripple), and studies software exceptions (Hardware Sentinel) ([Meta Engineering](https://engineering.fb.com/2025/07/22/data-infrastructure/how-meta-keeps-its-ai-hardware-reliable/)).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Most errors are noticed because something crashes. Here the result is only wrong. You find it by running a calculation with a known answer again and again on every machine.

Meta has written openly about this, so they expect you to know the idea.

**Step by step**

1. The chip is wrong and says nothing.
2. So you must test for it all the time.
3. Long tests during service.
4. Very short ones during work.

**Example in the lab *(made up for teaching)***

A test of a few hundred milliseconds runs beside normal work each day. After three weeks it catches one bad core.

</details>

#### An accelerator passes every block test but fails on a real model.

**Answer.** Blocks are fine alone, so suspect interaction: shared memory, power or ordering. Cut the model to the smallest part that fails. Then run the block tests at the same time, not one after another. Compare intermediate results with a software reference to find the first wrong step.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Block tests use each part alone. A model uses all of them together. The first wrong value is closest to the cause, because later values are built on it.

Alone good and together bad is the most common system bug.

**Step by step**

1. Cut the model down until it is tiny.
2. Run block tests at the same time.
3. Compare results after each layer.

**Example in the lab *(made up for teaching)***

Layer 14 is wrong only while the network is busy. Both use the same memory channel.

</details>

#### HBM errors appear in 3 of 200 early machines. Deployment is in a month.

**Answer.** Swap to see whether the fault follows the module or the machine. Map the errors by stack and lane, and check temperature and lot. Meanwhile, define a screen that catches these three and run it on all 200. Then recommend: deploy with the screen, or wait, with the risk written down.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

3 in 200 is 1.5%, which is a lot in a large deployment. A screen is a test that finds weak units. A decision needs both options with their risks, not only the problem.

Time is short and the numbers are small, so you need a plan and a clear message.

**Step by step**

1. Does it follow the chip or the machine?
2. Which stack, which lot?
3. Make a test that catches these three.
4. Run it on all 200.
5. Then recommend.

**Example in the lab *(made up for teaching)***

The test finds the 3 and 2 more, all from one lot. That lot is held back, and the rest goes out on time.

</details>

## Behavioral questions

The ones Meta is most likely to ask. See [all behavioral questions](../behavioral/) for the rest.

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

## Questions to ask them

- How do you reuse validation content when a new chip arrives every six months?
- Does this role follow one chip to production, or one subsystem across chips?
- How do problems found in the data center get back to pre-silicon tests?
- How much of the firmware does the validation team write?
- How many years of validation experience do you expect at this level?
