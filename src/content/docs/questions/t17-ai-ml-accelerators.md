---
title: "T17 questions \u2014 AI accelerators and GPUs"
description: "33 interview questions on ai accelerators and gpus, with answers."
sidebar:
  label: "T17 AI accelerators and GPUs"
  order: 17
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**33 questions**, from the basics up. 10 of the 21 jobs ask for this topic. Study guide: [T17 — AI/ML accelerator architecture](../../topics/t17-ai-ml-accelerators/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is a GPU?

**Answer.** A GPU is a processor that does thousands of simple calculations at the same time. It was made for graphics and is now used for AI.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AI is mostly the same calculation repeated on huge amounts of data, which suits a GPU very well.

**Step by step**

1. A CPU has a few powerful cores.
2. A GPU has thousands of small ones.
3. The work is split into many equal pieces.
4. All of them run together.

**Example in the lab *(made up for teaching)***

Making a picture brighter means adding a number to each of 8 million pixels. A CPU does it a few at a time, and a GPU does thousands at once.

</details>

### What is an AI accelerator?

**Answer.** It is a chip built mainly to run AI calculations quickly and with less energy than a general processor.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

GPUs, Google's TPU and chips from Etched or SambaNova are examples. Many of the 21 jobs are about testing such chips.

**Step by step**

1. It has many units for matrix math.
2. It has very fast memory close by.
3. It has links to join many chips together.
4. It leaves out things that AI doesn't need.

**Example in the lab *(made up for teaching)***

A chat model answers in 2 seconds on an accelerator and in minutes on a normal CPU, because the math units and the memory are made for it.

</details>

### What is a neural network, in simple words?

**Answer.** It is a large calculation with millions or billions of adjustable numbers. The numbers are tuned with examples until the output is useful.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is the work that AI chips run. To test them well, it helps to know what the chip is being asked to do.

**Step by step**

1. Input, such as a sentence, becomes numbers.
2. The numbers are multiplied by the network's weights, layer after layer.
3. The last layer gives the answer.

**Example in the lab *(made up for teaching)***

A network for photos takes in pixels and gives "cat: 94%". Inside, it did billions of multiplications.

</details>

### What is the difference between training and inference?

**Answer.** Training is teaching the model by adjusting its weights. Inference is using the finished model to answer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

They stress chips differently. Training runs for weeks on many chips. Inference must answer quickly.

**Step by step**

1. Training: guess, measure the error, adjust, repeat billions of times.
2. Inference: run the model once for each question or word.

**Example in the lab *(made up for teaching)***

One faulty chip in a training job can spoil weeks of work on a thousand chips. In inference, it spoils only the answers it gives.

</details>

### What is matrix multiplication, and why does it matter here?

**Answer.** A matrix is a table of numbers. Multiplying two of them means many small steps of multiply and add.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is most of the work in AI, so accelerators are built around it and testers check it first.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>A</th><th>B</th><th>A × B</th></tr><tr><td>1  2</td><td>5  6</td><td class="hot">19  22</td></tr><tr><td>3  4</td><td>7  8</td><td>43  50</td></tr></table></div><figcaption>Row times column: 1 × 5 + 2 × 7 = 19. A chip does millions of these at once.</figcaption></figure>

**Step by step**

1. Take one row and one column.
2. Multiply matching numbers.
3. Add the results to get one number of the answer.
4. Repeat for every row and column.

**Example in the lab *(made up for teaching)***

[1 2] times [3 4] standing upright gives 1×3 + 2×4 = 11. A tester runs large ones with known answers and compares every number.

</details>

### Why do AI chips need so much memory bandwidth?

**Answer.** A model's weights are too many to keep inside the chip, so they are read from memory again and again.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Often the math units wait for data. Then faster math brings no gain, and faster memory does.

**Step by step**

1. Large models have many billions of weights.
2. Writing one word needs a read of nearly all of them.
3. So words per second are limited by bytes per second.

**Example in the lab *(made up for teaching)***

A model has 100 GB of weights, and memory gives 2,000 GB per second. At best that is 20 words per second for one user, whatever the math speed.

</details>

### What is a workload?

**Answer.** A workload is the real job you run on the chip, such as training a model or answering questions.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Small tests check parts one at a time. A workload uses everything together, and that is where some bugs appear.

**Step by step**

1. Choose one that customers use.
2. Run it under fixed conditions.
3. Check that the answer is right and the speed is as expected.
4. If not, break it into smaller pieces.

**Example in the lab *(made up for teaching)***

Every small test passes. A real model gives a wrong answer after an hour, and only then do memory, math and links all run hot together.

</details>

### How do a GPU and a TPU differ?

**Answer.** A GPU schedules many threads in hardware and handles varied work. A TPU is built around large matrix units, with the compiler planning data movement. The GPU is more flexible. The TPU spends less energy on control for dense maths.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

GPU means graphics processing unit, and TPU is Google's tensor processing unit. A tensor is a multi-dimensional array. A compiler turns the model into instructions and, on a TPU, also plans when data moves.

It is likely at Google and also useful at every AI chip company.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th></th><th>Column 1</th><th>Column 2</th><th>Column 3</th></tr><tr><td>Row 1 in</td><td>× +</td><td>× +</td><td>× +</td></tr><tr><td>Row 2 in</td><td>× +</td><td>× +</td><td>× +</td></tr><tr><td>Row 3 in</td><td>× +</td><td>× +</td><td>× +</td></tr><tr><td>Out</td><td>sum 1</td><td>sum 2</td><td>sum 3</td></tr></table></div><figcaption>Numbers move one cell to the right at each clock. Each cell multiplies, adds and passes on.</figcaption></figure>

**Step by step**

1. GPU: thousands of small workers that take many kinds of jobs.
2. TPU: a few very large multiplying machines.
3. For the TPU, the plan is made before the program starts.

**Example in the lab *(made up for teaching)***

The same model runs on both. On the GPU, small jobs run well. On the TPU, big regular ones do.

</details>

### What is the main operation in neural networks?

**Answer.** Matrix multiplication.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is many multiply-and-add steps, which is why accelerators are built around it.

AI chips are built around this one operation.

**Step by step**

1. Rows times columns.
2. Multiply and add, millions of times.

**Example in the lab *(made up for teaching)***

A 256 × 256 unit does 65,536 of them in each clock.

</details>

## Medium

### What does compute-bound or memory-bound mean?

**Answer.** Whether arithmetic or data movement sets the speed. Divide operations by bytes moved and compare with the chip's balance point. Below it, faster memory helps. Above it, faster compute helps.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Balance point is peak operations per second divided by memory bytes per second. A program with fewer operations per byte than that waits for memory. The roofline model draws this as a graph.

It is the first thing to find out about any slow program.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Left of the corner, memory is the limit. Right of it, compute is."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,157.6 153.4,32.8 314.0,32.8" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="153.4,164.0 153.4,32.8" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="27.84" y="64.8">memory limit</text><text x="191.35999999999999" y="21.599999999999994">compute limit</text><text x="159.23999999999998" y="154.4">corner</text><text x="314" y="181" text-anchor="end" class="q">Operations for each byte →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Speed →</text></g></svg><figcaption>Left of the corner, memory is the limit. Right of it, compute is.</figcaption></figure>

**Step by step**

1. Count the calculations.
2. Count the bytes moved.
3. Divide.
4. Compare with the chip's own number.

**Example in the lab *(made up for teaching)***

The program has 4 per byte, and the chip can do 50. Memory is the limit, and the maths units wait.

</details>

### Why use FP8 or BF16, and what must you validate?

**Answer.** They cut memory traffic and power. Validate rounding, overflow and underflow, special values, conversions between formats, and whether model accuracy holds.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

These are small number formats. BF16 has 16 bits and FP8 has 8, against 32 in standard floating point. Fewer bits mean more numbers per second, but rounding and range limits matter more.

Small number formats are in every new AI chip, and their edges need testing.

**Step by step**

1. Fewer bits, so more numbers fit through memory.
2. But less exact.
3. Test the largest, the smallest and the strange values.
4. Then check a whole model.

**Example in the lab *(made up for teaching)***

One sum gives "infinity" where the rule says "largest number". The chip had the rule for a different format.

</details>

### Why can two correct chips give different answers?

**Answer.** Floating-point addition isn't associative. If the order of a parallel sum changes, the last bits change. A deterministic mode fixes the order, so any difference then means a fault.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Associative means that the grouping doesn't matter: (a+b)+c equals a+(b+c). Computer numbers are rounded after each step, so grouping changes the last digits. Different isn't always broken.

A small difference isn't always a fault, and you must know how to tell.

**Step by step**

1. Computers round after each sum.
2. Another order rounds differently.
3. So the last digits differ.
4. Fix the order, and any difference is a fault.

**Example in the lab *(made up for teaching)***

(0.1 + 0.2) + 0.3 gives 0.6000000000000001. 0.1 + (0.2 + 0.3) gives 0.6.

</details>

### What is all-reduce, and why does it matter for validation?

**Answer.** Every chip contributes data and all receive the combined result. It uses all links at once and makes everyone wait for the slowest, so it exposes weak links and slow chips.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A collective is an operation in which many chips take part. In training, each chip works on part of the data, and all-reduce adds up their results. The job moves at the speed of the slowest chip.

Big models use thousands of chips, and this step joins them.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Chip</th><th>Has</th><th>Gets</th></tr><tr><td>1</td><td>3</td><td class="hot">10</td></tr><tr><td>2</td><td>1</td><td class="hot">10</td></tr><tr><td>3</td><td>4</td><td class="hot">10</td></tr><tr><td>4</td><td>2</td><td class="hot">10</td></tr></table></div><figcaption>All-reduce: everyone gives a number, and everyone gets the sum.</figcaption></figure>

**Step by step**

1. Each chip has its own part.
2. All parts are added together.
3. Everyone gets the total.
4. The slowest chip decides the time.

**Example in the lab *(made up for teaching)***

255 chips finish in 2 ms and one in 9. All 256 wait for it, so that one link is checked.

</details>

### What is a display underrun?

**Answer.** The display engine's FIFO runs empty because memory delivered pixels too late. The cause is usually latency, not average bandwidth. Watermarks set how early it asks.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A display must send pixels at a fixed rate and can't wait. A FIFO is a small queue that hides delays in memory. A watermark is the level at which it asks for more data.

GPUs also draw the screen, and this is a typical GPU bug.

**Step by step**

1. The screen needs pixels all the time.
2. A small buffer keeps a supply.
3. Memory is late once.
4. The buffer is empty, and the picture flickers.

**Example in the lab *(made up for teaching)***

Average memory speed is ten times what is needed. One delay of 15 µs still causes a flicker.

</details>

### GPU utilization shows 95%, but the job is slow.

*Also asked as:* GPU utilisation shows 95% but the AI workload is slow. How do you find the bottleneck?

**Answer.** The utilization counter often only means that something was running. Look at real operations per second, memory stalls and clock speed instead, then change one thing to prove the cause.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A kernel can be "running" while its units wait for memory. Compare achieved compute and bandwidth with their peaks. Near peak bandwidth and low compute means memory-bound. Falling clocks mean throttling.

The best-known number can be the wrong one.

**Step by step**

1. "Busy" means that something ran.
2. It doesn't say how much.
3. Look at real work done and at waiting.

**Example in the lab *(made up for teaching)***

It shows 95% busy and only 20% of the possible maths. The units were waiting for memory.

**Longer answer for the interview**

That counter often means only that something was running. Look at real operations per second, memory stalls and clock speed. A memory-bound kernel can look fully busy at 5% of peak.

**Asked as "GPU utilisation shows 95% but the AI workload is slow. How do you find the bottleneck?"**

"Utilisation" often only means something was running. Compare achieved compute and memory bandwidth with peak. Then ask: memory-bound (bandwidth near peak, compute stalled)? Interconnect-bound (waiting on other GPUs)? Host-bound (gaps between kernels)? Throttling (clocks dropping with power or temperature)?

Prove it by changing one thing: lower the memory clock and see if runtime follows. If it does, the workload is memory-bound.

</details>

### How would you validate a matrix unit on first silicon?

**Answer.** Zeros, ones and identity to prove the wiring. One-hot patterns to test each cell. Extreme and special values for number handling. Random data against a software model for coverage. Then full-power runs with sharp load steps at voltage corners, checking every result.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A matrix unit is a grid of cells that multiply and add. Identity is a matrix that returns its input, so any difference shows a fault. A software model gives the right answer to compare with.

It goes from simple to hard, and that is what they listen for.

**Step by step**

1. Zeros: does it give zero?
2. Identity: does the input come back?
3. One single 1: does each cell work?
4. Very large and strange values.
5. Random, compared with a model.
6. Full power.

**Example in the lab *(made up for teaching)***

With identity as input, row 77 comes back shifted by one. A wire is connected to the wrong place, and it is found in the first hour.

</details>

### After a compiler update, one model is 10% slower. Is the hardware involved?

**Answer.** Run the old binary on the same chip. If it's still fast, the compiler changed something. Compare the two for memory traffic and scheduling. If the old binary is slow too, look at clocks, firmware and temperature. This is why each result needs its full software version saved.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The compiler decides how the work is placed and when data moves, so speed can change with no hardware change. Running the old binary is the control: only one thing differs.

It checks that you change one thing at a time.

**Step by step**

1. Old program on the same chip.
2. Still fast? Then the compiler did it.
3. Slow too? Then it is the chip or its settings.

**Example in the lab *(made up for teaching)***

The old program is as fast as before. The new one moves 30% more data, so the compiler team gets the case.

</details>

### An interviewer asks how a trace analyzer you built finds bottlenecks.

**Answer.** Cover four things: what the trace contains, how you match start and end events, how you attribute waiting time to a cause, and how you checked that it was right. Then give one real bottleneck it found, within what the employer allows you to share.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A bottleneck is the slowest stage, which limits the whole. Attribution means deciding which cause each waiting period belongs to. Say how you verified the tool, for example against a case with a known answer.

If you built the tool, this should be the best answer of the day.

**Step by step**

1. What is in the trace?
2. How do you pair start and end?
3. How do you find the reason for a wait?
4. How did you check it?

**Example in the lab *(made up for teaching)***

A made-up answer in the right shape: "It paired 2 million events, and showed that 30% of the time was spent waiting for one queue. A test with a longer queue proved it."

</details>

### A chip has 200 TFLOP/s and 4 TB/s. What is its balance point?

**Answer.** 50 operations per byte.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

200 trillion divided by 4 trillion.

It tells you which limit a program will meet.

**Step by step**

1. 200 trillion ÷ 4 trillion.
2. = 50.

**Example in the lab *(made up for teaching)***

A program with 20 per byte reaches at most 40% of the maths speed.

</details>

### Which LLM phase is usually memory-bound?

**Answer.** Decode.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each new word needs all the model's weights to be read again.

It is where users wait, one word after another.

**Step by step**

1. First, the question is read all at once: much maths.
2. Then words come one by one: much reading.

**Example in the lab *(made up for teaching)***

Faster memory makes the words come faster. Faster maths doesn't.

</details>

### Who schedules work on a TPU, mostly?

**Answer.** The compiler.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It plans in advance, where a GPU decides while running.

It explains why the software version matters so much there.

**Step by step**

1. The plan is made before the run.
2. The chip only follows it.

**Example in the lab *(made up for teaching)***

A new compiler changes the speed by 12% on the same chip.

</details>

### In a hung collective, which chip do you look for?

**Answer.** The one that never arrived.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Everyone else is waiting for it.

All the others are only waiting.

**Step by step**

1. 256 chips should meet.
2. 255 are there.
3. Look at the missing one.

**Example in the lab *(made up for teaching)***

Chip 118 is still at step 4,021, and the rest are at 4,022.

</details>

### What does synthetic input data rule out?

**Answer.** The host and the input pipeline.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

If the speed doesn't change, the bottleneck is elsewhere.

It is a five-minute test that removes half of the system.

**Step by step**

1. Make up the data on the chip.
2. No disk and no network.
3. Faster now? The input was the limit.

**Example in the lab *(made up for teaching)***

The speed doubles, so the hunt moves to the computer that feeds the chip.

</details>

### Which three details must you give with an MLPerf score?

**Answer.** The version, the scenario and the system size.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without them, two scores can't be compared.

Without them, two scores can't be compared.

**Step by step**

1. Which version of the test?
2. Which way of running it?
3. How many chips?

**Example in the lab *(made up for teaching)***

One score is for 8 chips and the other for 64. The larger number isn't the faster chip.

</details>

## Advanced

### What is a dataflow architecture?

**Answer.** The program's operations are placed on the chip, and data streams from one to the next. Results go straight to the next unit instead of back to memory. The cost is compile time and less flexibility.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Moving data from memory costs far more energy than calculating with it. Dataflow designs avoid the trip by passing results directly between units. SambaNova's RDU is one example.

It is the main idea behind chips like SambaNova's.

<figure class="svp-fig"><div class="fr"><b>Usual chip</b><div class="fl"><span><span class="bx">Memory</span></span><span><i aria-hidden="true">→</i><span class="bx">Step 1</span></span><span><i aria-hidden="true">→</i><span class="bx">Memory</span></span><span><i aria-hidden="true">→</i><span class="bx">Step 2</span></span><span><i aria-hidden="true">→</i><span class="bx">Memory</span></span></div></div><div class="fr"><b>Dataflow</b><div class="fl"><span><span class="bx">Memory</span></span><span><i aria-hidden="true">→</i><span class="bx">Step 1</span></span><span><i aria-hidden="true">→</i><span class="bx">Step 2</span></span><span><i aria-hidden="true">→</i><span class="bx">Step 3</span></span><span><i aria-hidden="true">→</i><span class="bx">Memory</span></span></div></div><figcaption>A usual chip goes back to memory after each step. A dataflow chip passes the result straight on.</figcaption></figure>

**Step by step**

1. Usual chip: fetch, calculate, store, fetch again.
2. Dataflow: put each step in its own place.
3. The data flows past them, like on a factory line.
4. Fewer trips to memory.

**Example in the lab *(made up for teaching)***

Three steps in a row save two trips to memory for each piece of data. Building the line takes minutes before the start.

</details>

### Why is LLM decode usually memory-bound?

**Answer.** Each token needs a pass over the weights but only about two operations per weight. The chip can do far more arithmetic than memory can feed. Batching helps by sharing each weight read among users.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An LLM writes one token (a piece of a word) at a time, and that phase is called decode. Weights are the model's stored numbers. Every new token has to read them all again.

It explains why AI chips need so much memory speed.

**Step by step**

1. To make one word, read the whole model.
2. Only a little maths is done for each number.
3. So the reading takes the time.
4. Serve many users with one reading.

**Example in the lab *(made up for teaching)***

A 70 GB model on 3.5 TB/s makes at most 50 words a second for one user. For 32 users together, the same reading serves all.

</details>

### Why is di/dt a bigger problem on AI chips?

**Answer.** Thousands of units start together when a kernel begins. Current can jump by hundreds of amps very quickly, and the supply dips before the regulator reacts. The dip can cause timing errors, even wrong results without a crash.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

di/dt is how fast current changes. Voltage drop from inductance is L × di/dt, so faster changes cause bigger dips. A dip slows the logic, and a slow path can store a wrong value.

It joins power and AI, and it can cause wrong answers without a crash.

**Step by step**

1. Thousands of units start at once.
2. They need much more current at once.
3. The voltage dips.
4. Some circuits are too slow for a moment.

**Example in the lab *(made up for teaching)***

Wrong results appear only in the first microsecond of each job. Starting the units in four groups stops them.

</details>

### A model runs at 40% of expected throughput. Find the bottleneck from traces.

**Answer.** First check the expectation with a roofline. Then split each step into compute, memory wait, communication, host wait and idle. Run one experiment per suspect: synthetic data removes the host, one chip removes the network, a lower memory clock shows memory sensitivity. Fix the largest part, then measure again.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Throughput is the work done per second. A trace is a recording of events with times. Changing one thing at a time turns a guess into evidence.

It is a daily question on AI hardware teams, so practise it aloud.

<figure class="svp-fig"><svg viewBox="0 0 320 246" role="img" aria-label="One step of a job, split by what it was doing (made-up numbers). Waiting for input is the largest part, so fix that first."><text x="0" y="13">Compute</text><rect x="0" y="20" width="53" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="26.5" y="38" text-anchor="middle">22</text><text x="0" y="71">Memory</text><rect x="55" y="78" width="33" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="71.5" y="96" text-anchor="middle">14</text><text x="0" y="129">Network</text><rect x="90" y="136" width="20.5" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="100.25" y="154" text-anchor="middle">9</text><text x="0" y="187">Waiting</text><rect x="112.5" y="194" width="135.5" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="180.25" y="212" text-anchor="middle">55 ms</text><text x="0" y="240" class="q">Time in ms, left to right</text></svg><figcaption>One step of a job, split by what it was doing (made-up numbers). Waiting for input is the largest part, so fix that first.</figcaption></figure>

**Step by step**

1. Is the target right?
2. Split one step: maths, memory, network, waiting.
3. Remove one suspect at a time.
4. Fix the largest.

**Example in the lab *(made up for teaching)***

With made-up input data, the speed goes from 40 to 85%. The hard disk had been too slow.

</details>

### The display flickers only when a compute job runs. What is your theory?

**Answer.** The compute job competes for memory, so display reads arrive late and the FIFO underruns. Check the kernel log for an underrun, remembering that only the first is reported. Then test: lower the resolution (needs less), slow the compute job's memory traffic, or raise the watermark or display priority. If flicker follows memory **latency** rather than power or temperature, the theory holds. If not, check the supply and the display link next.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Many blocks share the same memory. Compute jobs want a lot of data, and the display wants a little at exact times. Priority settings decide who is served first.

Two parts share one resource, which is a very common kind of bug.

**Step by step**

1. Both use memory.
2. The big job fills the queue.
3. The screen's request waits too long.
4. Give the screen priority. Does it stop?

**Example in the lab *(made up for teaching)***

With a lower resolution there is no flicker. With higher priority for the display, it also works at full resolution.

</details>

### One chip out of 1,000 gives a wrong result about once a day.

**Answer.** Take it out of production and keep it. Replay the failing step bit-exact in a loop. Narrow by unit using patterns, and by condition using voltage, frequency and temperature. Turn the most sensitive pattern into a screen, then run it on the other 999, because there may be more.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is silent data corruption: a wrong answer without an error. A bit-exact replay uses the same inputs and must give the same output. A screen is a test that finds other parts with the same weakness.

Big AI companies fear this most, so a clear plan impresses.

**Step by step**

1. Take the chip out and keep it.
2. Repeat the exact step.
3. Which unit? Which voltage and heat?
4. Make a test from it.
5. Test the other 999.

**Example in the lab *(made up for teaching)***

One of 16,384 cells fails at 80 °C. The new test takes two minutes and finds another such chip.

</details>

### Why is looking for NaN not enough?

**Answer.** Most corrupted values look like normal numbers.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

NaN means "not a number". A flipped bit normally gives another ordinary number.

A wrong 3.2 in place of 3.1 raises no alarm.

**Step by step**

1. NaN is easy to see.
2. Most wrong bits give a normal number.
3. So compare with the right answer.

**Example in the lab *(made up for teaching)***

Of 100 flipped bits, 2 gave NaN, and 98 looked normal.

</details>

### Why does an identity matrix help to locate a bad cell?

**Answer.** Each input row exercises a single row of the grid.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Identity should return its input, so the wrong place in the output points to the cell.

A simple input gives an answer that you can read directly.

**Step by step**

1. Each row has one single 1.
2. So only one row of cells matters each time.
3. A wrong row points at itself.

**Example in the lab *(made up for teaching)***

Row 200 comes out wrong, so only 256 cells are left to check.

</details>

### What does a watermark control?

**Answer.** How early the display engine asks for more data.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Asking earlier protects against slow memory.

Asking earlier costs power, and asking late causes flicker.

**Step by step**

1. The buffer falls to a mark.
2. The display asks for more.
3. A higher mark asks sooner.

**Example in the lab *(made up for teaching)***

Raising the mark from 25 to 40% ends the flicker.

</details>
