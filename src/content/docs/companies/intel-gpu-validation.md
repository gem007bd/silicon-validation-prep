---
title: "Intel GPU validation deep dive"
description: "136 questions for the Intel GPU Validation Engineer job, including 30 scenarios."
sidebar:
  label: "Intel GPU deep dive"
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

136 questions for one job: Intel's [GPU Validation Engineer](https://www.linkedin.com/jobs/view/4479670050/) (job #3), from the basics up. The [Scenarios](#scenarios) section has 30 situations to talk through out loud.

See also the [Intel company page](../intel/).

## Your introduction

These are patterns, not finished answers. Fill the brackets with your own facts.

### Tell me about yourself.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**

"I'm a [role] and I work on [the area closest to this job]. One result I can explain in detail is [result]. I also [a second skill the posting names]. I'd like to join this team because [one true reason]."

**What they are looking for**

They want to hear that your present work is close to this job, in a clear voice. Intel's own [interview tips](https://jobs.intel.com/interview-tips) suggest four parts: skills, experience or education, achievements, and the type of person you are. They allow 2 to 5 minutes, so prepare a short version and a longer one.

**How to build your answer**

1. Say what you do now, in one sentence.
2. Name the blocks and the kind of work.
3. Give one result that you can explain.
4. Say why this team.
5. Add your degree in one sentence, if the talk allows it.
6. Stop, and let them ask.

**Example *(a made-up person, so don't use it as your own)***

"I test pumps for a company that makes medical devices. For four years I have looked after the control board. Last year I found out why some pumps stopped in cold rooms. I'd now like to work on the next model from its first design, and that is what your team does."

**What to put first, and what to check**

**What to put first, if you have it**

| Say | Why it fits this posting |
|---|---|
| Post-silicon validation of GPU or SoC blocks | Silicon debug is a named duty |
| Simulation or UVM work | It is pre-silicon experience |
| Python tools | Scripting and infrastructure |
| Debug with other teams | Root cause is a shared job |

**Check before you say it:** the dates and years you give must match your resume.

</details>

### This role asks for 4+ years with emulation. Do you have that?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**

If you do, give the tool, the years and one result. If you don't: "I haven't worked with emulation, so I want to be exact. The nearest thing I have done is [simulation, FPGA or lab work]. Emulation sits between simulation and silicon, and I've started to learn it."

**What they are looking for**

They test your honesty first and your plan second. A clear gap with a plan is much better than a vague yes.

**How to build your answer**

1. Say plainly what is true.
2. Name the closest thing you have done.
3. Show that you understand the tool: how it is used, and its limits.
4. Give a plan with dates.
5. Stop there, without a long excuse.

**Example *(a made-up person, so don't use it as your own)***

"I haven't used that machine. I've run its smaller brother for two years, and the way of working is the same. I've already booked the course for next month, and a colleague lets me watch a session on Friday."

**How to close the gap before the interview**

Steps to take before the interview:

1. Read how ZeBu or Palladium is used, from the makers' public pages.
2. If your employer has an emulator, ask to watch a session or to run an existing test.
3. Practise the bring-up order for a new model (see the emulation topic).
4. Ask the recruiter if the four years are a hard rule.

Never turn "I watched" into "I ran".

</details>

### Why do you want this job at Intel?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**

Give one true reason, and link it to the posting. For example: "This role connects emulation, silicon debug and system features such as media and display, and I want to work across all of them. [Add your own reason]."

**What they are looking for**

They want a reason that looks forward. They also want to know that you'd leave your present team in good order.

**How to build your answer**

1. Say what attracts you.
2. Link it to one thing in the posting.
3. Say what you bring from day one.
4. Don't complain about your present team or manager.

**Example *(a made-up person, so don't use it as your own)***

"I've enjoyed three years in the repair team. I kept seeing problems that could have been avoided in the design. This job is where that happens. I've already written a guide for the person who will take over my work."

**What to find out first**

Find out before you apply:

- The posting lists Folsom first, and also Santa Clara, Hillsboro, Phoenix and Austin. Ask which locations are possible for this position.
- Is the job still open? On December 24, 2026 it didn't appear in Intel's own job search, though LinkedIn still showed it. A copy of the posting gives the number JR0288212.

</details>

### Which part of this job would be hardest for you?

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**

Name one or two real gaps, then a plan: "[The media engine] is the newest part for me. I'd start with the feature list and the failures of the last product, run the existing tests, and ask the experts early. [My strongest area] is my base, so I could contribute there while I learn."

**What they are looking for**

They want self-knowledge. "Nothing" isn't believable, and a long list of fears worries them.

**How to build your answer**

1. Name one or two real gaps from the posting.
2. Show that you know what is involved.
3. Say how you'd learn, in steps.
4. Say what you can deliver meanwhile.

**Example *(a made-up person, so don't use it as your own)***

"I've never worked with patients who are children. In my first month I'd join two experienced nurses on their rounds. I can take the night plan from the first week, since I've done that for years."

</details>

## GPU architecture and graphics

**From the job posting:** Preferred: GPU architecture, rendering concepts and graphics APIs.

### What is a GPU, and how is it different from a CPU?

**Answer.** A CPU has a few strong cores that finish one task quickly. A GPU has very many small units that do the same step on many pieces of data at once. It gives up speed on a single task to win on total work. That suits pixels, matrices and simulations.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

GPU means graphics processing unit. It began as a chip for drawing pictures. A picture has millions of pixels that need the same maths, so the hardware was built to repeat one operation widely.

Every later topic, from hangs to performance, comes from this one idea: many threads working at the same time and sharing the same memory.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Time</th><th>CPU</th><th>GPU</th></tr><tr><td>Step 1</td><td>item 1</td><td class="hot">items 1 to 1,000</td></tr><tr><td>Step 2</td><td>item 2</td><td class="hot">items 1,001 to 2,000</td></tr><tr><td>Step 3</td><td>item 3</td><td class="hot">items 2,001 to 3,000</td></tr></table></div><figcaption>The CPU finishes a few jobs fast. The GPU does the same step on many pieces at once.</figcaption></figure>

**Step by step**

1. A CPU spends its area on making one thread fast: large caches, branch prediction, reordering.
2. A GPU spends its area on more calculation units.
3. When one GPU thread waits for memory, another one runs.
4. So the GPU accepts long waits and needs a lot of parallel work.

**Example in the lab *(made up for teaching)***

A test adds two lists of numbers. With 100 numbers the CPU wins, because starting the GPU takes longer than the sum. With 100 million numbers the GPU wins easily. The point where they cross is itself a useful check.

</details>

### What are the main blocks inside an Intel GPU?

**Answer.** The Xe-core is the basic building block. It holds vector engines for general maths, matrix engines (XMX) for AI, and a shared L1 cache. Around the cores sit the graphics units, an L3 cache, memory controllers, the media engine for video, and the PCIe link. Client GPUs also drive displays.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Think of a factory. Xe-cores are workshops, the L3 cache is the store room, and the memory controllers are the loading docks. Media is a separate small workshop that only handles video. Intel's [GPU guide](https://www.intel.com/content/www/us/en/docs/oneapi/optimization-guide-gpu/2025-2/intel-xe-gpu-architecture.html) describes the Xe-core and lists the sizes for each product.

The interviewer needs to know that you can place a failure in the right block before you start to debug it.

<figure class="svp-fig"><div class="bx st">Command unit<span>reads the to-do list</span></div><div class="bx st">Xe-cores<span>vector and matrix engines, L1 cache</span></div><div class="bx st">L3 cache<span>shared by all cores</span></div><div class="bx st">Memory controllers<span>the way to HBM or LPDDR</span></div><div class="bx st">Media, display, PCIe<span>beside the cores</span></div><figcaption>A simple picture of a GPU. Data moves up and down.</figcaption></figure>

**Step by step**

1. Work arrives from the driver as commands.
2. A command unit reads them and hands out the work.
3. Xe-cores run it, using L1, then L3, then memory.
4. Results go to memory, to another GPU, to video, or to a display.

**Example in the lab *(made up for teaching)***

A test that uses only vector maths passes, and the same test with XMX fails. The caches, memory and command path are shared by both, so the engineer starts with the matrix engine and its data path.

**Longer answer for the interview**

Numbers worth knowing, from the same Intel table: the Arc B580 (Xe2) has 20 Xe-cores with 8 vector engines each, and every vector engine runs 8 hardware threads. That gives 20 × 8 × 8 = 1,280 threads. It has 18 MB of L3 and 256 KB of L1 in each Xe-core.

Use Intel's own names for the blocks. If you work with unreleased chips, speak only about details that are public.

</details>

### How does a program get its work onto the GPU?

**Answer.** The application calls an API such as Vulkan, DirectX or SYCL. The driver compiles the shader or kernel, writes commands into a buffer in memory, and tells the GPU that work is waiting. The GPU reads the commands, runs them, and signals when it is done, usually with a memory write and an interrupt.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The driver is a translator between software and hardware. A shader or kernel is the small program that runs on the GPU. The command buffer is a to-do list in memory.

When a test fails, the cause can be in any of these layers. Knowing the path lets you check them in order.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Application</span></span><span><i aria-hidden="true">→</i><span class="bx">Driver writes commands</span></span><span><i aria-hidden="true">→</i><span class="bx">Doorbell</span></span><span><i aria-hidden="true">→</i><span class="bx">GPU runs the job</span></span><span><i aria-hidden="true">→</i><span class="bx hot">GPU writes &quot;finished&quot;</span></span></div><figcaption>One job, from the program to the result.</figcaption></figure>

**Step by step**

1. The application asks for work.
2. The driver builds the command buffer.
3. The driver updates a pointer, often called a doorbell.
4. The GPU fetches the commands and runs them.
5. The GPU writes a "finished" value to memory.
6. The driver sees it and tells the application.

**Example in the lab *(made up for teaching)***

A test never finishes. The "finished" value was never written, and the GPU's read pointer has stopped at one command. The work did reach the GPU, so the driver's submit step is not the problem.

</details>

### What do SIMD, thread and work-group mean?

**Answer.** SIMD means one instruction works on many data items together, for example 16 numbers. A thread is one stream of instructions with its own registers. A work-group is a set of work-items that run on the same core, can share fast local memory and can wait for each other.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Work-item is the smallest piece of a job, such as one pixel or one array element. The hardware packs 16 or 32 of them into one thread, so one instruction moves them all forward.

Many GPU bugs appear only at a certain width or group size, so tests must cover these settings on purpose.

**Step by step**

1. Split the job into work-items.
2. Pack 16 or 32 items into a thread.
3. Put threads that need to cooperate into one work-group.
4. Send each group to a core that has room.

**Example in the lab *(made up for teaching)***

A kernel passes at width 16 and fails at width 32. The result is wrong only for items 16 to 31. That points at the upper half of the wide operation, not at the algorithm.

</details>

### Walk me through the 3D graphics pipeline.

**Answer.** The GPU reads the corner points of triangles, the vertex shader places them on the screen, and the rasterizer finds which pixels each triangle covers. The pixel shader works out the colour, often reading textures. Then depth test and blending decide what is written to the image. Some stages are programmable and some are fixed hardware.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A 3D object is a net of triangles. The pipeline turns triangles into coloured pixels. In Intel's [Xe-HPG design](https://intel.com/content/www/us/en/developer/articles/technical/introduction-to-the-xe-hpg-architecture.html?wapkw=XMX), a render slice groups up to four Xe-cores with the fixed units for geometry, raster, depth and pixel output.

The posting asks for rendering concepts and graphics APIs. If you can name the stage, you can say which block a wrong picture comes from.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Corners of triangles</span></span><span><i aria-hidden="true">→</i><span class="bx">Which pixels?</span></span><span><i aria-hidden="true">→</i><span class="bx">Hidden behind something?</span></span><span><i aria-hidden="true">→</i><span class="bx hot">What colour?</span></span><span><i aria-hidden="true">→</i><span class="bx">Blend and write</span></span></div><figcaption>The 3D pipeline. The pixel shader is marked, because it often does the most work.</figcaption></figure>

**Step by step**

1. Vertex stage: where is each corner?
2. Raster: which pixels are inside?
3. Early depth: is something already in front?
4. Pixel shader and texture: what colour?
5. Blend and write: mix it with what is there.

**Example in the lab *(made up for teaching)***

A picture has the right shapes with the wrong colours. Geometry and raster worked, because the shapes are right. The engineer replaces the texture with one flat colour, and the picture becomes correct. The texture path is the suspect.

</details>

### What happens when the threads in one SIMD group take different branches?

**Answer.** This is called divergence. The group runs both sides of the branch, one after the other, and switches off the lanes that don't belong. The result stays correct, but the lanes that are switched off waste time. With many small branches, a wide GPU can lose much of its speed.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

All lanes share one instruction stream. If half want "then" and half want "else", the hardware must run both and keep a mask that says who is active.

It explains low performance with correct results. The mask logic itself is also a good place to look for bugs.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Step</th><th>Lane 1</th><th>Lane 2</th><th>Lane 3</th><th>Lane 4</th></tr><tr><td>Test</td><td>yes</td><td>no</td><td>yes</td><td>yes</td></tr><tr><td>&quot;Then&quot; part</td><td class="hot">on</td><td>off</td><td class="hot">on</td><td class="hot">on</td></tr><tr><td>&quot;Else&quot; part</td><td>off</td><td class="hot">on</td><td>off</td><td>off</td></tr><tr><td>After</td><td class="hot">on</td><td class="hot">on</td><td class="hot">on</td><td class="hot">on</td></tr></table></div><figcaption>Four lanes and one branch. Each side runs in turn, and the marked lanes are working.</figcaption></figure>

**Step by step**

1. Test the condition in every lane.
2. Save a mask of who said yes.
3. Run "then" for those lanes.
4. Flip the mask and run "else".
5. Join again with all lanes on.

**Example in the lab *(made up for teaching)***

A validation test nests branches six deep and gives every lane a different path. Lane 7 returns the value of a neighbour. With only two levels it passes, so the engineer checks how the mask is saved and restored at depth.

</details>

### What do the matrix engines (XMX) do, and what would you check in them?

**Answer.** They multiply small blocks of numbers and add the results, which is most of the work in AI. I'd check every number format, rounding, special values such as NaN and infinity, very small numbers, and accumulation. Then I'd compare with a trusted software model, and run them with memory traffic and power changes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A neural network layer is mostly matrix multiplication. A matrix engine does many multiply-and-add steps for each instruction, often in small formats such as INT8, FP8 or BF16.

A wrong result here gives no error message. The AI model only becomes slightly worse, which is called silent data corruption.

**Step by step**

1. Prove one multiply-add against hand-worked numbers.
2. Sweep formats, sizes and signs.
3. Add the corner values.
4. Run random matrices against a software model.
5. Run at full power, hot and cold, and compare every bit.

**Example in the lab *(made up for teaching)***

Results match for random data, and fail when one input is the smallest possible number. The hardware turned it into zero and the model did not. The team must decide which one follows the written specification.

</details>

### How do caches work in a GPU, and what goes wrong with them?

**Answer.** Each core has an L1 cache, and all cores share an L3 cache. GPU L1 caches are usually not kept in step by hardware the way CPU caches are. Software must flush or invalidate them at the right moment. If a flush is missing, a core reads old data, and the failure depends on timing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Flush means "write my changes out". Invalidate means "forget my copy and read again". A barrier or fence tells the GPU when to do this.

Old data in a cache is a classic cause of failures that come and go. You must be able to tell it apart from a hardware bug.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Step</th><th>Core A</th><th>L3</th><th>Core B</th></tr><tr><td>Start</td><td>1</td><td>1</td><td>1</td></tr><tr><td>A writes 2</td><td>2</td><td>1</td><td>1</td></tr><tr><td>A flushes</td><td>2</td><td>2</td><td>1</td></tr><tr><td>B drops its copy</td><td>2</td><td>2</td><td class="hot">none</td></tr><tr><td>B reads</td><td>2</td><td>2</td><td>2</td></tr></table></div><figcaption>Why an old value can appear. Without the marked step, core B still sees 1.</figcaption></figure>

**Step by step**

1. Core A writes, and the value sits in its L1.
2. A flush pushes it to L3.
3. Core B must drop its old copy.
4. Core B reads the new value.
5. Leave out one step, and B may see the old one.

**Example in the lab *(made up for teaching)***

A picture shows small square blocks from the frame before. The blocks have the size of a group of cache lines. Adding one full flush removes them. That proves an ordering problem, and it doesn't yet tell whether the driver or the hardware is at fault.

</details>

### A GPU has to be shared by graphics, compute and a high-priority job. What is preemption, and how do you validate it?

**Answer.** Preemption stops one job, saves its state, runs another, and later restores the first. I'd validate that the result is identical with and without interruption, that the switch stays within its time limit, and that nothing from one job is visible to another. The hard part is interrupting at every awkward moment.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The saved state is called the context: registers, pointers and settings. Switching can happen between commands, between threads, or in the middle of a thread. The finer it is, the faster it reacts, and the more state it must save.

The posting asks for system-level feature interactions. Preemption touches almost every block at once, so it finds bugs that single-feature tests miss.

<figure class="svp-fig"><svg viewBox="0 0 320 58" role="img" aria-label="Job A is stopped, B runs, and A goes on. State is saved and restored in the small gaps. The result of A must not change."><text x="0" y="13">GPU</text><rect x="0" y="20" width="73" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="36.5" y="38" text-anchor="middle">job A</text><rect x="75" y="20" width="18" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="84" y="38" text-anchor="middle"></text><rect x="95" y="20" width="58" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="124" y="38" text-anchor="middle">job B</text><rect x="155" y="20" width="18" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="164" y="38" text-anchor="middle"></text><rect x="175" y="20" width="73" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="211.5" y="38" text-anchor="middle">job A</text></svg><figcaption>Job A is stopped, B runs, and A goes on. State is saved and restored in the small gaps. The result of A must not change.</figcaption></figure>

**Step by step**

1. Run job A alone and store its result.
2. Run A again and interrupt it with B at a random time.
3. Compare A's result bit for bit.
4. Repeat many thousand times with different moments and job types.
5. Measure the longest switch time.
6. Fill registers with a known pattern to detect leaks between jobs.

**Example in the lab *(made up for teaching)***

Interrupting a matrix job gives one wrong block in 40,000 tries. All failures happen when the switch lands within a few cycles of a barrier. The team turns that moment into a directed test that fails in seconds.

**Longer answer for the interview**

What a senior interviewer may ask next:

- **How do you know that you hit the hard moments?** Count them. Record where each preemption landed, and check that every class of instruction was hit.
- **What is the pass limit for time?** Take it from the specification and report the slowest case, not the average.
- **What about hangs?** If a job can't be stopped, the driver resets the engine. Test that the reset recovers and that other jobs survive.

</details>

## Media (video)

**From the job posting:** Duty: validate media features.

### What does the media engine do, and why not use the normal GPU cores?

**Answer.** It decodes, encodes and processes video in fixed hardware. The normal cores could do it, but fixed hardware uses much less power and leaves the cores free for other work. Intel describes it as [running independently of the vector and matrix engines](https://www.intel.com/content/www/us/en/docs/oneapi/optimization-guide-gpu/2025-2/media-engine-hardware.html).

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Decode turns a compressed video into pictures. Encode does the opposite. Processing means steps such as resizing, changing the colour format and removing noise.

The posting names media first among the features to validate. It matters for data center chips too: Intel's public [media driver](https://github.com/intel/media-driver/blob/master/docs/media_features.md) lists AV1 and VVC decoding for Crescent Island.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Compressed data</span></span><span><i aria-hidden="true">→</i><span class="bx">Decode</span></span><span><i aria-hidden="true">→</i><span class="bx">Resize, change colour format</span></span><span><i aria-hidden="true">→</i><span class="bx">Memory</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Screen or AI model</span></span></div><figcaption>A video on its way through the media engine.</figcaption></figure>

**Step by step**

1. Compressed data comes in from memory.
2. The decoder rebuilds each picture.
3. The scaler changes size or colour format.
4. The picture goes to memory, to the 3D or AI units, or to a display.

**Example in the lab *(made up for teaching)***

A video analytics server decodes 40 camera streams and runs an AI model on each. The cores are busy with AI and the media engine with decoding. A test that runs only one of them would never see them compete for memory.

</details>

### How does video compression work, in simple words?

**Answer.** Most of a video repeats. The encoder stores one full picture now and then, and for the others only what changed. It cuts each picture into blocks, finds where each block was before, stores the movement, and stores the small leftover difference with less detail. Last, it packs the bits tightly.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Full pictures are called I-frames. P-frames use an earlier picture. B-frames can use pictures before and after. H.264, HEVC, VP9, AV1 and VVC are different rule books, called codecs.

You need these words to explain any media bug. It also shows why one bad block can spread to many later pictures.

<figure class="svp-fig"><div class="fl"><span><span class="bx">I</span></span><span><i aria-hidden="true">→</i><span class="bx">P</span></span><span><i aria-hidden="true">→</i><span class="bx">P</span></span><span><i aria-hidden="true">→</i><span class="bx">P</span></span><span><i aria-hidden="true">→</i><span class="bx">P</span></span><span><i aria-hidden="true">→</i><span class="bx hot">I</span></span></div><figcaption>I is a full picture. P stores only what changed, so an error in the first P reaches all the others until the next I.</figcaption></figure>

**Step by step**

1. Split the picture into blocks.
2. Predict each block from its neighbours or from another picture.
3. Subtract, so only the error is left.
4. Transform and round the error; this is where quality is lost.
5. Pack the result without further loss.

**Example in the lab *(made up for teaching)***

One wrong block appears in picture 31 and grows until picture 60, when the image suddenly becomes clean. Picture 60 is a full picture, so it doesn't copy the damage. The first bad picture is 31, and debugging starts there.

</details>

### How do you prove that a video decoder is correct?

**Answer.** Decoding has one right answer in modern codecs. I'd decode standard test streams and compare every output pixel with a reference software decoder, usually with a checksum for each frame. Then I'd add stress streams that use rare tools, sizes and formats, and broken streams to check that errors are handled.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A conformance stream is a video made to use certain features of the codec, with the correct result supplied. Matching it exactly is called bit-exact.

"It looks fine" isn't a test. Eyes miss a wrong pixel, and one wrong pixel is copied into later pictures.

**Step by step**

1. Decode the stream with the reference and save a checksum for each frame.
2. Decode it on the GPU.
3. Compare frame by frame.
4. Stop at the first frame that differs.
5. Find the first bad block in decode order.
6. Look at what that block uses that earlier ones didn't.

**Example in the lab *(made up for teaching)***

Out of 200 streams, three fail. All three are 10-bit with a width that isn't a multiple of 8. The 8-bit version of the same video passes. The team now has two conditions to combine in a small test.

</details>

### Encoding has no single right answer. How do you validate an encoder?

**Answer.** Check three things. First, the stream is legal: a reference decoder can read it and gets the same pictures as the encoder's own copy. Second, quality is good enough for the size, using measures such as PSNR or SSIM. Third, speed and rate control meet the target.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Two encoders may make different choices, and both can be right. PSNR and SSIM are numbers for how close the picture is to the original. Rate control keeps the stream near the bits per second you asked for.

It shows that you can define "pass" for a feature that has no golden output. The same skill helps with AI and with performance.

**Step by step**

1. Encode a set of varied videos at several bit rates.
2. Decode each result with the reference decoder and look for errors.
3. Compute quality against the original.
4. Plot quality against size and compare with the last version.
5. Check that the bit rate stays inside its limits.

**Example in the lab *(made up for teaching)***

The new version is 0.4 dB worse on one video with falling snow, and equal on the others. Every stream is legal. It is a quality problem in motion search, and not a functional failure, so it gets a different priority.

</details>

### How much memory traffic does video make, and why should you care?

**Answer.** A decoded 4K picture in 8-bit 4:2:0 format has 3840 × 2160 × 1.5 bytes, about 12.4 MB. At 60 pictures a second that is about 0.75 GB/s just to write one stream once. Reading reference pictures adds a multiple of that. Many streams together can fill a real share of the memory bandwidth.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

4:2:0 means that colour is stored at a quarter of the resolution, because the eye is less sensitive to colour. So each pixel needs 1.5 bytes on average instead of 3.

A video problem is often a memory problem in disguise. A quick estimate tells you if the load makes sense.

<figure class="svp-fig"><div class="br"><span>3 bytes per pixel</span><i class="" style="width:100%"></i><span>24.9</span><span>4:2:0</span><i class="h" style="width:49.799196787148595%"></i><span>12.4</span></div><figcaption>One 4K picture, in MB.</figcaption></figure>

**Step by step**

1. Pixels in a picture: 3840 × 2160 = 8.29 million.
2. Times 1.5 bytes = 12.4 MB.
3. Times 60 = 746 MB each second.
4. Multiply for reference reads and for the number of streams.
5. Compare with what the memory can deliver.

**Example in the lab *(made up for teaching)***

A test with 32 streams of 4K at 60 needs about 24 GB/s for the output alone. The counters show 70 GB/s in total. The rest is reference reads, which is believable. If they had shown 10 GB/s, the test wouldn't have been doing what it claimed.

</details>

### Video decode passes alone but shows corruption when a compute job runs. Where do you look?

**Answer.** The decoder's logic is probably right, since it passes alone. I'd suspect what the two share: memory ordering, address translation, cache flushes, power states and bandwidth. I'd find the first bad frame, then check if the wrong pixels are old data, shifted data or random data, because each points to a different cause.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Shared resources are where separate features meet. The decoder and the compute job each work, and the place between them fails.

This is close to the exact wording of the posting: feature interactions between media, display and the system.

**Step by step**

1. Find the first bad frame and block.
2. Look at the content: an old frame, a neighbour's data, or noise?
3. Replace the compute job with a simple traffic generator.
4. Turn off one shared feature at a time, such as compression or power saving.
5. Capture a trace that triggers on the first bad write.
6. Write the smallest test that still fails.

**Example in the lab *(made up for teaching)***

The bad blocks contain pixels from the frame before. So the reader was too early, or a cache kept its old copy. With a fixed clock the failure stays. With memory compression switched off it is gone. The team now looks at how compressed data is marked as ready.

**Longer answer for the interview**

A table helps you explain this fast:

| What the bad pixels look like | First suspect |
|---|---|
| The frame before | Missing flush, or the read came too early |
| Right picture, moved sideways | Wrong address, pitch or tiling |
| Data from another program | Address translation or a wrong pointer |
| Random single bits | Memory or link margin |
| Decode stops at one block | Lost data, timeout or a parser error |

A change that hides a failure isn't proof. After "compression off" passes, explain **how** compression causes it, and predict one more result that should follow.

</details>

## Display

**From the job posting:** Duty: validate display features.

### How does a picture get from memory to the screen?

**Answer.** The display engine reads the picture from memory line by line, always at the same speed. It mixes layers such as the desktop, a video and the mouse pointer, adjusts colours, and sends the pixels over a cable such as DisplayPort or HDMI. It can't wait, because the monitor doesn't wait.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The picture in memory is called the frame buffer. Each layer is a plane. A pipe is the part that joins planes into one stream of pixels with exact timing.

Display is a named duty, so expect real questions. The rule "it can't wait" explains most display bugs.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Picture in memory</span></span><span><i aria-hidden="true">→</i><span class="bx">Small buffer</span></span><span><i aria-hidden="true">→</i><span class="bx">Pipe: mix the layers</span></span><span><i aria-hidden="true">→</i><span class="bx">Timing</span></span><span><i aria-hidden="true">→</i><span class="bx">Cable</span></span><span><i aria-hidden="true">→</i><span class="bx">Monitor</span></span></div><figcaption>Pixels leave memory and never stop.</figcaption></figure>

**Step by step**

1. Planes read pixels from memory into a small buffer.
2. The pipe mixes the planes and corrects colours.
3. The transcoder adds timing: where lines and frames start.
4. The PHY sends the bits over the cable.
5. The monitor shows them.

**Example in the lab *(made up for teaching)***

The mouse pointer flickers and the desktop behind it is fine. The pipe and the cable carry both, so they work. The pointer has its own plane, and the engineer checks its buffer and settings first.

</details>

### What do resolution, refresh rate and blanking mean?

**Answer.** Resolution is the number of pixels, such as 3840 × 2160. Refresh rate is how many full pictures are sent each second, such as 60 Hz. Blanking is extra time at the end of each line and each frame when no visible pixels are sent. Settings are changed safely during that time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Old screens needed the pause to move the beam back. Today it is used for sound, control data and for swapping to the next picture without a visible cut.

You need these to calculate the data rate, and that is the first check for most display problems.

**Step by step**

1. Take the visible size: 3840 × 2160.
2. Add blanking: a common 4K timing is 4400 × 2250 in total.
3. Multiply by 60 frames.
4. The pixel clock is 594 million pixels a second.

**Example in the lab *(made up for teaching)***

A test changes the picture address in the middle of a frame, and the top half shows the old picture while the bottom shows the new one. This is called tearing. When the change waits for the vertical blank, it disappears.

</details>

### Does 4K at 60 Hz fit through a DisplayPort link? Show the calculation.

**Answer.** The pixel clock is 594 MHz. With 24 bits for each pixel, that is 14.3 Gb/s. Four lanes at 5.4 Gb/s (HBR2) give 21.6 Gb/s raw. The 8b/10b code leaves 80%, so 17.3 Gb/s is usable, and it fits. Four lanes at 2.7 Gb/s give only 8.6 Gb/s, which doesn't.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DisplayPort uses 1, 2 or 4 lanes at fixed speeds. Intel's reference lists [the rates and codes](https://www.intel.com/content/www/us/en/docs/programmable/683273/25-3/displayport-terms-and-acronyms.html): 8.1 Gb/s for HBR3, then 10, 13.5 and 20 Gb/s for the UHBR rates. The newer 128b/132b code uses 97% of the bits instead of 80%.

It is a favourite question because it needs timing, coding and arithmetic together, and it takes one minute.

<figure class="svp-fig"><div class="br"><span>4K at 60 Hz</span><i class="h" style="width:55.21235521235521%"></i><span>14.3</span><span>4 lanes, 2.7</span><i class="" style="width:33.204633204633204%"></i><span>8.6</span><span>4 lanes, 5.4</span><i class="" style="width:66.7953667953668%"></i><span>17.3</span><span>4 lanes, 8.1</span><i class="" style="width:100%"></i><span>25.9</span></div><figcaption>Data rate in Gb/s. The picture must be shorter than the link.</figcaption></figure>

**Step by step**

1. Pixel clock with blanking: 594 MHz.
2. Times bits per pixel: 594 × 24 = 14,256 Mb/s.
3. Link: lanes × rate = 4 × 5.4 = 21.6 Gb/s.
4. Take off the coding: × 0.8 = 17.28 Gb/s.
5. Compare: 14.3 is less than 17.3, so it fits.

**Example in the lab *(made up for teaching)***

A monitor shows 4K at 60 Hz on one cable and only 30 Hz on another. With the second cable the link trained at 2.7 Gb/s. The mode was lowered because it no longer fitted, so the question is why training chose the slower rate.

</details>

### What happens during DisplayPort link training?

**Answer.** The GPU and the monitor agree on speed, lanes and signal strength. First comes clock recovery, where the monitor locks to the bit rate. Then channel equalization, where the signal is adjusted until symbols are read correctly on all lanes and the lanes line up. If it fails, the source tries again with a lower rate or fewer lanes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The two sides talk over a slow side channel called AUX. The monitor keeps its abilities and status in registers called DPCD. TI's note shows [where the status bits for each lane are](https://www.ti.com/document-viewer/lit/html/SLLA680/GUID-66D836AB-56ED-40E0-900B-7BB1CE93CE1B).

It is the display version of PCIe training, so PCIe experience carries over. If you have it, say this in the interview.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Monitor found</span></span><span><i aria-hidden="true">→</i><span class="bx">Read its abilities</span></span><span><i aria-hidden="true">→</i><span class="bx">Lock the clock</span></span><span><i aria-hidden="true">→</i><span class="bx">Equalize and align</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Picture starts</span></span></div><figcaption>DisplayPort training.</figcaption></figure>

**Step by step**

1. Hot-plug signal: a monitor is there.
2. Read its abilities over AUX.
3. Send a training pattern; the monitor locks its clock.
4. The monitor asks for more or less swing and pre-emphasis.
5. Equalize, lock symbols, align the lanes.
6. Start the picture.

**Example in the lab *(made up for teaching)***

Lane 2 never reports that equalization is done. With another cable, all four lanes pass, so it was the cable. If it had stayed on lane 2, the board or the PHY would be next.

</details>

### What is a display underrun, and what causes it?

**Answer.** The display engine keeps a small buffer of pixels. If memory delivers too slowly, the buffer runs empty while the monitor still needs data. The screen flickers or shows a wrong line. Usual causes are too little bandwidth, long memory latency, a slow wake-up from a power state, or wrong watermark settings.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The buffer is a FIFO: first in, first out. A watermark is the fill level at which the engine asks for more. Intel's Linux driver watches for this and logs it; its notes call that check [useful for debugging watermark settings](https://docs.kernel.org/gpu/intel-display/fifo-underrun.html).

This is the most typical bug between display and the rest of the chip.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The buffer empties while memory is late. When it reaches zero, the screen flickers."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,36.0 109.6,36.0 226.4,164.0 261.4,164.0 314.0,68.0" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,100.0 314.0,100.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="27.84" y="90.39999999999999">watermark</text><text x="103.76" y="20">memory stops</text><text x="232.23999999999998" y="151.2">empty</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Pixels in the buffer →</text></g></svg><figcaption>The buffer empties while memory is late. When it reaches zero, the screen flickers.</figcaption></figure>

**Step by step**

1. The monitor takes pixels at a constant rate.
2. The buffer covers short delays in memory.
3. If a delay is longer than the buffer lasts, it runs empty.
4. So compare two times: how long the buffer lasts, and the longest wait for memory.

**Example in the lab *(made up for teaching)***

A buffer of 128 KB feeds a 4K, 60 Hz picture with 4 bytes for each pixel. That uses about 2.4 GB/s, so the buffer lasts about 55 microseconds. Waking the memory from deep sleep takes 70 on this made-up chip, so the screen flickers each time it wakes.

</details>

### What is DSC, and what must you test when it is on?

**Answer.** DSC is Display Stream Compression. It shrinks the pixel stream, often to about a third, so that high modes fit on the link. The loss is meant to be invisible. I'd test exact output against a reference model, all slice layouts, switching it on and off, and what happens to the picture when bits are damaged.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

4K at 120 Hz with 10-bit colour needs about 36 Gb/s with common timing. Four HBR3 lanes carry about 26. So the choice is a faster link or compression.

It is a good example of a feature that changes several others: bandwidth, timing, power and error behaviour.

**Step by step**

1. Calculate if the mode needs DSC.
2. Check that the monitor supports it.
3. Compare the compressed stream with the reference model.
4. Test hard pictures, such as noise, thin text and sharp colour edges.
5. Test changes of mode with DSC going on and off.
6. Add link errors and look at how far the damage spreads.

**Example in the lab *(made up for teaching)***

A single bit error without DSC spoils one pixel. With DSC it spoils part of a slice, which looks like a coloured streak. So a link that was "good enough" before now shows visible errors, though the link itself hasn't changed.

</details>

### How would you build a validation plan for a display engine?

**Answer.** I'd split it into function, timing, bandwidth, link, power and interaction. For each I'd write what can go wrong, how to create it, and how to detect it without a person watching a screen. Since modes, formats and layers multiply quickly, I'd test pairs of settings widely and full combinations only where risk is high.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The number of combinations explodes: 8 modes × 6 formats × 4 layers × 3 rotations is 576 cases before power states. Pairwise testing covers every pair of settings with far fewer runs.

Display is a named duty, and planning questions are common. If you have done it, have your real version ready.

**Step by step**

1. List the features and the limits from the specification.
2. Rank by risk: new, changed, complex, or painful to customers.
3. Choose a checker for each: frame checksum, underrun flag, link error counter, timing measurement.
4. Cover pairs of settings.
5. Add stress: memory load, power states, hot-plug.
6. Say what is left out, and why.

**Example in the lab *(made up for teaching)***

With 576 combinations, a full run takes 19 hours at two minutes each. A pairwise list needs about 50, so under two hours. The full run moves to the weekend, and the short one runs on every build.

**Longer answer for the interview**

An outline that you can say aloud in two minutes:

| Area | Example test | How it is checked |
|---|---|---|
| Pixels | Every format, scaling, rotation, colour space | Checksum of each frame at the output |
| Timing | Mode list, variable refresh | Measured line and frame time |
| Link | Training on every rate and lane count, hot-plug | DPCD status, error counters |
| Bandwidth | Highest mode with a memory stress job | Underrun flag |
| Power | Enter and leave sleep states while showing a picture | Underrun flag, wake time |
| Interaction | Video in a window while a compute job runs | Checksum and underrun flag |

If you have done some of these yourself, say which, and name one bug that the plan caught.

</details>

### The screen flickers only when a heavy compute job runs. Walk me through the debug.

**Answer.** The first theory is an underrun: compute takes memory bandwidth and the display buffer runs empty. I'd confirm it with the underrun flag, then find out if the limit is bandwidth, latency or priority. A traffic generator in place of the compute job lets me change one of these at a time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Display needs little bandwidth, but it needs it on time. Compute needs a lot and can wait. The memory system must know this difference, and that is what priority settings are for.

It is a scenario that joins three items of the posting: display, system interaction and root cause.

**Step by step**

1. Is it really an underrun? Read the flag at the moment of the flicker.
2. Log buffer level, memory bandwidth and clock on one time axis.
3. Lower the resolution: if it goes away, supply is the limit.
4. Replace compute with synthetic traffic and raise it slowly.
5. Fix the memory clock: if that helps, a power state is involved.
6. Change priority or watermark, predict the effect, and check it.

**Example in the lab *(made up for teaching)***

The buffer empties although memory is only 60% busy. So it isn't total bandwidth. The log shows gaps of 80 microseconds, always just after a memory clock change. The fix is to allow that change only when the display buffer is full.

**Longer answer for the interview**

Say what each result means, because this is what the interviewer listens for:

- **No underrun flag, still flicker:** look at the link, the cable, the monitor, or a wrong picture address.
- **Fails above a fixed bandwidth:** arbitration or a true limit. Check the arithmetic against the design.
- **Fails at random with low load:** latency from refresh, clock change or a sleep state.
- **Fails on one board only:** memory margin or a power supply.

Close with prevention: add the traffic generator test to the regression, so the next chip version is checked for the same weakness.

</details>

## System-level interactions

**From the job posting:** Duty: validate how features work together at system level.

### What does "system-level validation" mean, compared with testing one block?

**Answer.** Block tests show that a part works alone. System-level validation shows that the parts work together, under real software, with real power, heat and timing. Most late bugs live between blocks, where two teams each assumed something different.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A system here is the GPU, its board, the host computer, firmware, driver and applications. Each piece can be right while the whole is wrong.

The posting repeats "system-level feature interactions". You should have a clear sentence for it.

<figure class="svp-fig"><div class="bx st">Application</div><div class="bx st">Driver</div><div class="bx st">Firmware</div><div class="bx st">GPU</div><div class="bx st">Board, power, cooling</div><figcaption>Each layer can be right while the whole is wrong.</figcaption></figure>

**Step by step**

1. Prove each feature alone.
2. Run two features together.
3. Add power changes, heat and errors.
4. Run real applications for a long time.
5. Watch for anything that changes when features meet.

**Example in the lab *(made up for teaching)***

Decode passes for 24 hours. PCIe traffic passes for 24 hours. Both together fail after 20 minutes, because they share one queue that nobody had filled before.

</details>

### There are too many feature combinations to test. How do you choose?

**Answer.** I'd use risk and pairs. Most interaction bugs need only two features, so I cover every pair with a small set of runs. Then I add three-way tests for areas that share a resource, and long random runs for the rest. I'd state what isn't covered instead of hiding it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

With 10 on/off features there are 1,024 combinations. Every pair can be covered with around ten runs or fewer, if each run is chosen to cover many pairs at once.

It shows that you can plan with limited time, which is most of a validation lead's job.

**Step by step**

1. List the features and their settings.
2. Mark who shares what: memory, power, clocks, queues.
3. Make a pairwise set for all.
4. Add deeper tests where features share something.
5. Fill the free machine time with random combinations.
6. Keep the random seed, so a failure can be repeated.

**Example in the lab *(made up for teaching)***

A random run with seed 88123 fails after six hours. Since the seed is stored, the same mix is started again and fails at the same step. Without it, six hours of work would be only a rumour.

</details>

### How do you test a GPU going to sleep and waking up?

**Answer.** I'd check that it enters each low-power state, saves the right power, wakes within the time limit, and then gives the same results as before. Then I'd do it many thousand times, at random moments, with work arriving at the worst time: just as the GPU is falling asleep.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In a sleep state, clocks stop or power is removed from parts of the chip. State must be saved before and restored after. The two edges, going in and coming out, are the risky moments.

Sleep and wake problems look like random hangs, and customers meet them every day.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Working</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Save state, go to sleep</span></span><span><i aria-hidden="true">→</i><span class="bx">Asleep</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Wake, restore state</span></span><span><i aria-hidden="true">→</i><span class="bx">Working</span></span></div><figcaption>One sleep cycle. The two marked edges are the risky moments.</figcaption></figure>

**Step by step**

1. Measure power, to prove that the state was reached.
2. Fill registers and memory with a known pattern.
3. Sleep, wake, and compare the pattern.
4. Measure wake time and keep the slowest case.
5. Send work at random offsets around the entry.
6. Repeat at hot, cold, low and high voltage.

**Example in the lab *(made up for teaching)***

In 50,000 cycles, one wake hangs. All logs show that work arrived within 2 microseconds of the entry. A new test sweeps exactly that window in steps of 10 nanoseconds, and it fails once a minute.

</details>

### What is the role of firmware on a GPU, and how does it affect validation?

**Answer.** Small controllers inside the GPU run firmware for power, scheduling, security and start-up. It can change how the chip behaves without any change to the silicon. So every result needs the firmware version beside it, and a failure must be tried on more than one version before anyone blames the hardware.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Firmware is software that is loaded into the chip or stored on the board. It sits between the driver and the hardware, and users don't see it.

Most hard GPU failures sit between firmware and hardware.

**Step by step**

1. Record the version of silicon, firmware, driver and test in each log.
2. Repeat the failure on the previous firmware.
3. If it changes, look at what the firmware does differently.
4. A firmware change can also just move the timing.
5. So confirm at the hardware level before closing.

**Example in the lab *(made up for teaching)***

A hang goes away with new firmware, and everyone is happy. The release notes show only a longer delay in one routine. The delay hides a race in the hardware, and the bug returns two months later with a faster memory setting.

</details>

### A server with eight GPUs hangs about once a day under an AI workload. How do you attack it?

**Answer.** First I'd make sure that each hang leaves good evidence: the first error, its time and the state of every GPU. Then I'd look for a pattern: the same GPU, slot, link, temperature or software step. Next I'd raise the failure rate with a smaller, harsher test. Only then would I look for the cause.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

With one failure a day, each experiment costs a day or more. So the first goal isn't to fix it. It is to make it happen often.

It combines statistics, system knowledge and calm planning, and it is realistic for a data center GPU.

**Step by step**

1. Save state automatically at the first timeout, before any reset.
2. Put all logs on one clock and find the first bad event.
3. Swap GPUs between slots: does it follow the card or the slot?
4. Cut the workload down to the phase where it hangs.
5. Run the short version on all machines at once.
6. When it fails every ten minutes, start changing one thing at a time.

**Example in the lab *(made up for teaching)***

Five hangs show the same picture: GPU 3 waits for data from GPU 6, and the link between them logged a retrain two seconds earlier. After swapping cards, the problem stays with the slot. It is a board-side link, and margin tests on that lane confirm it.

**Longer answer for the interview**

Numbers that show good judgement: if it fails once a day, then one clean day after a "fix" proves little. For 95% confidence you need about **three** times the usual interval without a failure, so three clean days on one machine. With ten machines that show the same rate, it takes about seven hours.

Also say who needs to know. A hang in a customer's system needs a severity, a workaround if there is one, and an update at a fixed time each day, even when the update is "nothing new".

</details>

## Emulation and prototyping

**From the job posting:** Required: 4+ years with emulation (ZeBu or Palladium preferred). Duty: build and test emulation and prototyping models.

### What is emulation, and why do chip companies pay so much for it?

**Answer.** An emulator is a large machine that behaves like the chip before the chip exists. It runs the real design roughly a thousand times faster than simulation, so you can boot firmware and drivers on it. A bug found there is a code change. The same bug after manufacturing can cost a new version of the chip and months.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Simulation is a program that calculates the design step by step on a normal computer. Emulation loads the design into special hardware. ZeBu (Synopsys), Palladium (Cadence) and Veloce (Siemens) are the well-known ones.

The posting asks for 4+ years with emulation, so prepare this topic well, above all if you are new to it.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Design code</span></span><span><i aria-hidden="true">→</i><span class="bx">Simulation</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Emulation</span></span><span><i aria-hidden="true">→</i><span class="bx">Factory</span></span><span><i aria-hidden="true">→</i><span class="bx">First chip</span></span></div><figcaption>Where emulation sits.</figcaption></figure>

**Step by step**

1. The design code (RTL) is compiled for the emulator.
2. The compiled model is loaded into the machine.
3. The rest of the system, such as a host and memory, is connected or modelled.
4. Real firmware and tests run on it.
5. When something fails, signals are captured and examined.

**Example in the lab *(made up for teaching)***

A driver team starts on the emulator five months before the first chip. They find that a reset register is described wrongly. It is one line of code to fix then. When the chip arrives, the driver loads on the second day.

</details>

### Simulation, emulation, FPGA prototype, silicon: when do you use each?

**Answer.** Simulation for small blocks with full visibility. Emulation for the whole chip with real firmware and good visibility. An FPGA prototype for long software runs at higher speed with less visibility. Silicon for real speed, real electrical behaviour and huge numbers of tests, but you see very little inside.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Speed and visibility trade against each other. Synopsys describes emulators as running at [several MHz with cycle-accurate debug](https://semiwiki.com/eda/synopsys/372834-unified-emulation-and-prototyping-pipedream-or-reality/), and FPGA prototypes at about 10 to 300 MHz.

The posting lists emulation, prototyping and silicon debug together. You should know why each one exists.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Platform</th><th>Speed</th><th>Time</th><th>See</th></tr><tr><td>Simulation</td><td>1 kHz</td><td>23 days</td><td>all</td></tr><tr><td>Emulation</td><td>1 MHz</td><td>33 min</td><td>most</td></tr><tr><td>FPGA</td><td>20 MHz</td><td>100 s</td><td>some</td></tr><tr><td class="hot">Chip</td><td>2 GHz</td><td>1 s</td><td>little</td></tr></table></div><figcaption>The same test of 2 billion cycles. Typical speeds, which differ between projects. The last column is how much you can see inside.</figcaption></figure>

**Step by step**

1. Ask how long the test must run.
2. Ask how much you need to see.
3. Ask if real voltage and timing matter; only silicon has them.
4. Choose the slowest platform that is still fast enough, because it shows the most.

**Example in the lab *(made up for teaching)***

A test needs 2 billion clock cycles. At a typical 1 kHz for full-chip simulation that is 23 days. On a 1 MHz emulator it is 33 minutes. On a 2 GHz chip it is one second.

</details>

### How do ZeBu, Palladium and FPGA prototypes differ?

**Answer.** Palladium is built from custom processors that calculate the logic. ZeBu is built from FPGAs with an emulation system around them. Both aim at debug. FPGA prototypes, such as HAPS or Protium, run faster and suit software teams, but adding a new signal to watch usually means a new, long build.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An FPGA is a chip whose logic can be set after it is made. Capacity, build time, speed and visibility are the four things to compare.

The posting prefers ZeBu or Palladium by name. Know the difference, and say plainly which you have used.

**Step by step**

1. Build time: how long from a design change to a running model?
2. Speed: how many cycles each second?
3. Visibility: can I see any signal, and after the failure?
4. Capacity: does the full GPU fit?
5. Connection: real cable, or a software model?

**Example in the lab *(made up for teaching)***

A bug needs twelve rounds of "add a signal and run again". If each round needs a new FPGA build of ten hours, that is a week. On an emulator that shows all signals after the run, it is one afternoon.

**Longer answer for the interview**

What the sources say: Synopsys states that ZeBu-200 [scales to 23 billion gates and captures traces at speed](https://www.synopsys.com/verification/emulation-prototyping/emulation/zebu-200.html). A Microsoft engineer who used Palladium for PCIe describes [probing at run time and rebuilding without having to meet timing](https://www.electronicdesign.com/technologies/eda/article/55279595/microsoft-pcie-implementation-on-palladium-emulator-and-advantages-over-fpga-prototyping), where FPGA debug needs a new place-and-route for each probe change.

The build times in the example above are made up. Ask about the real ones in the interview.

</details>

### What is a transactor, and what are in-circuit, transaction-based and hybrid emulation?

**Answer.** In-circuit means the emulator is wired to real hardware through a speed adapter. Transaction-based means that the test runs on a computer and sends whole messages, and a transactor in the emulator turns each message into signals. Hybrid means that part of the system, often the CPU, runs as a fast software model.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A transactor is a translator. On one side it speaks "write these 64 bytes". On the other side it moves the wires, clock by clock. This keeps slow talk between computer and emulator small.

These words come up in any emulation interview, and each answers the question "what is outside the design?"

<figure class="svp-fig"><div class="fl"><span><span class="bx">Test on a computer</span></span><span><i aria-hidden="true">→</i><span class="bx">&quot;Write 64 bytes&quot;</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Transactor</span></span><span><i aria-hidden="true">→</i><span class="bx">Bus signals</span></span><span><i aria-hidden="true">→</i><span class="bx">Design in the emulator</span></span></div><figcaption>A transactor turns one message into many clock steps.</figcaption></figure>

**Step by step**

1. The test says: write 64 bytes to this address.
2. It crosses to the emulator as one message.
3. The transactor drives the bus for many clock cycles.
4. It collects the answer.
5. It sends one message back.

**Example in the lab *(made up for teaching)***

A test sends every signal change across the cable and reaches 20 kHz. After it is rewritten to send whole packets, the same test runs at 900 kHz. The design didn't change; only the conversation became shorter.

</details>

### What must you change in a design to make it run on an emulator?

**Answer.** Everything has to become logic that hardware can hold. Analog parts such as PLLs and PHYs are replaced by simple models. Memories are mapped to the emulator's memory. Test code that can't be turned into hardware is moved to the computer. Clocks are set up again. Then I'd prove that the model still behaves like the original.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Synthesizable code describes real logic. Code such as "wait 5 nanoseconds" or "print this" does not, so an emulator can't hold it.

"Build and test emulation models" is a responsibility in the posting. This is what building one means.

**Step by step**

1. Remove or replace the analog blocks.
2. Replace memories with emulator models.
3. Set up clocks and resets.
4. Stub out blocks that aren't needed.
5. Build, then run a small set of known tests.
6. Compare the results with simulation before anyone else uses it.

**Example in the lab *(made up for teaching)***

The new model boots, but memory tests are too fast to be true. The replaced memory answers in one cycle, and the real one needs dozens. The team adds a delay, and a hidden queue-full bug appears.

</details>

### What can't an emulator tell you?

**Answer.** Nothing that depends on physics. It doesn't show voltage droop, signal quality, heat, real clock crossings, or whether a path is fast enough. Speeds between parts are also different from reality, for example memory looks too fast next to a slow GPU. So a pass means that the logic is right, not that the chip will work.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The emulator copies the logic of the design, not the transistors and wires.

It explains the famous case "passes in emulation, fails on silicon", and it stops you from promising too much.

**Step by step**

1. List what the test depends on.
2. Logic, order and firmware: emulation is good.
3. Voltage, temperature, signal quality: only silicon.
4. Performance: only if the speed ratios are modelled.
5. Write this limit into the report.

**Example in the lab *(made up for teaching)***

A reset sequence passes 10,000 times on the emulator. On silicon, 1 in 200 fails when cold. The cause is a slow oscillator at low temperature, which the model replaced with a perfect clock.

</details>

### You have to bring up a new emulation model. What do you do in the first week?

**Answer.** I go from simple to complex and don't skip steps. Clocks and reset, read one ID register, write and read a register, reach memory, run the first firmware, then run one small job. At each step I compare with simulation. I also set up a short health check that runs on every new build.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is the same method as silicon bring-up, only with better eyes. The model itself can be wrong, so treat it as a suspect too.

It lets you connect bring-up knowledge to a tool that you may not have used.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Clock, reset</span></span><span><i aria-hidden="true">→</i><span class="bx">Read the ID</span></span><span><i aria-hidden="true">→</i><span class="bx">Registers</span></span><span><i aria-hidden="true">→</i><span class="bx">Memory</span></span><span><i aria-hidden="true">→</i><span class="bx">Firmware</span></span><span><i aria-hidden="true">→</i><span class="bx hot">One small job</span></span></div><figcaption>Bring up a new model in this order.</figcaption></figure>

**Step by step**

1. Do clocks move, and does reset end?
2. Does the ID register read correctly?
3. Do registers hold what you write?
4. Can a pattern go to memory and back?
5. Does firmware reach its first message?
6. Does one small job finish with the right answer?

**Example in the lab *(made up for teaching)***

The ID register reads as all ones. The wires show that the request arrives, and the block never answers, because its clock is off in this build. One setting is fixed, and the check is added to the script for next time.

</details>

### A test passes in simulation and fails on the emulator. How do you find the cause?

**Answer.** I ask what differs: values at power-up, clock setup, memory models, replaced blocks and timing of messages from outside. Simulation shows unknown values as X, while an emulator has only 0 and 1. So a missing reset is a strong suspect. I'd compare both runs signal by signal and find the first difference.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

X in simulation means "I don't know this value". Hardware has no such state. It holds a 0 or a 1, and you may not get the one you were hoping for.

Anyone who runs emulation meets this in the first month. It shows whether you really understand the tool.

**Step by step**

1. Run the same short test on both.
2. Compare from reset, and find the first signal that differs.
3. Is it a register without a reset value?
4. Is it a model that was replaced?
5. Is it the order of two events from outside?
6. Fix the cause and add the case to the health check.

**Example in the lab *(made up for teaching)***

The first difference is one bit in a status register, 40 cycles after reset. In simulation the bit was X, and a sloppy `if` in the test treated X as 0. In the emulator it was 1. The real bug is a missing reset, and it would have reached silicon.

**Longer answer for the interview**

A good follow-up answer on tools: "I'd store waves around the first failure, compare them automatically with the simulation, and only then look by eye." Finding the **first** difference is the key. Later ones are mostly consequences.

Many emulators can start with random register values. Run the health check with several random starts. It finds missing resets early and costs almost nothing.

</details>

### A failure on silicon shows up after ten minutes. How do you reproduce it on an emulator?

**Answer.** Ten minutes at 2 GHz is 1.2 trillion cycles, which would take two weeks at 1 MHz. So I can't replay it. I'd shorten the way to the failure: save the state close to it, make queues and timers smaller, or remove work that doesn't matter. Then I'd run the short version on the emulator with full visibility.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The emulator is about a thousand times slower than the chip. It is useful for seeing, not for waiting.

Connecting silicon debug with emulation is exactly the mix this job asks for.

**Step by step**

1. On silicon, cut the test until it fails in seconds.
2. Find the last good point from trace or registers.
3. Load that state into the emulator, if the tools allow it.
4. Or force the rare condition, such as a full queue.
5. Check that the failure has the same signature.
6. Look at every signal around it.

**Example in the lab *(made up for teaching)***

On silicon, the hang needs a 16-bit counter to wrap while a queue is full. On the emulator the counter starts at 65,500, not at zero, and the queue is cut to 4 entries. The same hang appears after 3 milliseconds of design time.

</details>

### Emulator time is limited and four teams want it. How do you plan it?

**Answer.** I'd rank the work by risk to the chip and by what only an emulator can do. Work that fits in simulation goes there. Software work that needs little visibility goes to FPGA. I'd keep a fixed slot for daily health checks, reserve time for urgent bugs, and show the teams the plan with its reasons.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An emulator is expensive and shared, like a large telescope. The hours are the budget.

It tests planning, honesty and teamwork at once, and there is no single right answer.

**Step by step**

1. Collect requests: goal, hours, deadline.
2. Move what doesn't need the emulator.
3. Rank by the damage if the bug reached silicon.
4. Mix short interactive slots by day with long runs by night.
5. Track how many hours are lost to broken builds.
6. Review the plan each week.

**Example in the lab *(made up for teaching)***

A review shows that 30% of the hours went to models that didn't boot. A 20-minute check before each booking brings this down to 5%. That frees more time than buying extra hours would.

</details>

## Pre-silicon validation

**From the job posting:** Required: 4+ years in pre-silicon validation and debug.

### What are verification and validation, and where does pre-silicon validation fit?

**Answer.** Verification asks: does the design match its specification? It happens on a computer before manufacturing. Validation asks: does the product work in real use? It mostly happens on real chips. Pre-silicon validation is in between: real firmware and real use cases on an emulator or FPGA before the chip exists.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Verification compares the design with the document. Validation also asks if the document was right.

The posting asks for 4+ years of pre-silicon validation. Use the word the way the team does, and say which side your work was on.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Specification</span></span><span><i aria-hidden="true">→</i><span class="bx">Verification</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Pre-silicon validation</span></span><span><i aria-hidden="true">→</i><span class="bx">Factory</span></span><span><i aria-hidden="true">→</i><span class="bx">Post-silicon validation</span></span></div><figcaption>Four stages of checking.</figcaption></figure>

**Step by step**

1. Specification.
2. Verification: tests and proofs on the design code.
3. Pre-silicon validation: firmware and applications on an emulated chip.
4. Tape-out: the design is sent to the factory.
5. Post-silicon validation: the same use cases on real chips, with real physics.

**Example in the lab *(made up for teaching)***

The specification says that a buffer holds 16 entries, and verification proves that it does. A real driver needs 20. Everything matches the document, and the product is still too slow. Running the driver on the emulator shows it before tape-out.

</details>

### Explain a UVM testbench and what makes it reusable.

**Answer.** A sequence creates transactions. The driver turns them into signals. A monitor watches the signals and turns them back into transactions. The scoreboard compares results with what is expected, and coverage counts what was tried. It is reusable when each interface has its own agent, with no details of one design inside.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

UVM is a standard library for building tests in SystemVerilog. A transaction is one complete action, such as "write 64 bytes to address A".

The posting asks for pre-silicon validation. If your resume names UVM, expect detailed questions here.

<figure class="svp-fig"><div class="fr"><b>Send</b><div class="fl"><span><span class="bx">Sequence</span></span><span><i aria-hidden="true">→</i><span class="bx">Sequencer</span></span><span><i aria-hidden="true">→</i><span class="bx">Driver</span></span><span><i aria-hidden="true">→</i><span class="bx">Design</span></span></div></div><div class="fr"><b>Check</b><div class="fl"><span><span class="bx">Design</span></span><span><i aria-hidden="true">→</i><span class="bx">Monitor</span></span><span><i aria-hidden="true">→</i><span class="bx">Scoreboard and coverage</span></span></div></div><figcaption>A UVM testbench. The top row makes the traffic, and the bottom row checks it.</figcaption></figure>

**Step by step**

1. Test chooses the settings.
2. Sequence makes transactions.
3. Driver moves the pins.
4. The design reacts.
5. Monitor observes, independent of the driver.
6. Scoreboard checks, and coverage counts.

**Example in the lab *(made up for teaching)***

An AXI agent is written for one block. For the next block, only its data width and address map change in a configuration object. The agent runs in "passive" mode there, watching a bus that another block drives.

**Longer answer for the interview**

Be ready for these follow-ups:

- **Why must the monitor not take data from the driver?** Then it would report what was meant, not what happened on the wires.
- **What does the factory do?** It lets a test swap one class for another, such as a driver that injects errors, without editing the environment.
- **How did you measure the gain from reuse?** Say what you compared, over which period, and how it was measured.

</details>

### Code coverage is 100% and functional coverage is 80%. Can we tape out?

**Answer.** Not yet. Code coverage says that every line ran. It doesn't say that the important situations happened or that anyone checked the result. I'd look at the missing 20%: impossible cases are removed with a written reason, and the rest needs new tests or looser random limits.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Functional coverage is a list, written by people, of situations that must happen, such as "queue full while an error arrives".

Sign-off decisions depend on this difference.

**Step by step**

1. List the empty items.
2. Can this ever happen? If not, exclude it with a reason.
3. Is the random test too limited? Open it.
4. Is it rare? Write a directed test.
5. Check that a checker is watching in each case.
6. Review what is left as an open risk.

**Example in the lab *(made up for teaching)***

One empty item is "reset during a burst". The random test never made a reset after start-up. A 20-line directed test covers it and finds a bug on the first run.

</details>

### What does an assertion do? Write one for a valid/ready handshake.

**Answer.** An assertion is a rule that is checked at every clock. For valid/ready: once valid is high and ready is low, valid must stay high and the data must not change in the next cycle. If the rule breaks, the simulation stops at that exact moment. That saves hours of searching backwards from a late failure.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Valid means "my data is here". Ready means "I can take it". The transfer happens when both are high at a clock edge.

Assertions are small and precise, so they are a popular whiteboard task. They can also run inside an emulator.

<figure class="svp-fig"><svg viewBox="0 0 320 140" role="img" aria-label="The rule is broken at the red line: ready is still low, and the data has changed."><path d="M217.2 2V140" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="0" y="22">Clock</text><path d="M66 28H91.2V8H116.4V28H141.6V8H166.8V28H192V8H217.2V28H242.4V8H267.6V28H292.79999999999995V8H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="56">valid</text><path d="M66 62H91.2V62H116.4V42H141.6V42H166.8V42H192V42H217.2V42H242.4V42H267.6V42H292.79999999999995V42H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="90">ready</text><path d="M66 96H91.2V96H116.4V96H141.6V96H166.8V96H192V96H217.2V96H242.4V96H267.6V76H292.79999999999995V76H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="124">data</text><rect x="67" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="78.6" y="124" text-anchor="middle" class="q">?</text><rect x="92.2" y="110" width="23.2" height="20" rx="4" fill="var(--line)" /><text x="103.8" y="124" text-anchor="middle" class="q">?</text><rect x="117.4" y="110" width="98.8" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="166.8" y="124" text-anchor="middle">A</text><rect x="218.2" y="110" width="98.8" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/><text x="267.59999999999997" y="124" text-anchor="middle">B</text></svg><figcaption>The rule is broken at the red line: ready is still low, and the data has changed.</figcaption></figure>

**Step by step**

1. Name the clock.
2. Say when the rule is off: during reset.
3. Write the condition: valid and not ready.
4. Write what must follow: in the next cycle, valid still high and the same data.
5. Test the assertion by breaking the rule on purpose.

**Example in the lab *(made up for teaching)***

A test ends with a wrong checksum after 2 million cycles. With the assertion on, the run stops at cycle 41,207, where the data changed while the sender was waiting. That is the bug itself, and not its late effect.

**Show the code**

```systemverilog
property p_hold;
  @(posedge clk) disable iff (!rst_n)
    (valid && !ready) |=> (valid && $stable(data));
endproperty

a_hold: assert property (p_hold)
  else $error("valid dropped or data changed before ready");
```

`|=>` means "then, in the next cycle". `$stable` means "same value as one cycle before".

</details>

### Two signals cross from one clock to another. What can go wrong, and how do you check it?

**Answer.** A flip-flop that samples a changing signal can become undecided for a short time, which is called metastability. One bit crosses safely through two flip-flops. Several bits together may arrive in different cycles, so they need a handshake, a Gray-code counter or an asynchronous FIFO. Normal simulation usually doesn't show this, so special tools check it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A clock domain is all the logic that shares one clock. A GPU has many: cores, memory, display, PCIe. CDC means clock domain crossing.

Crossing bugs are rare and random on silicon and depend on temperature, so they are very expensive to find late.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th></th><th>7</th><th>8</th><th>Bits that change</th></tr><tr><td>Binary</td><td>0111</td><td>1000</td><td class="hot">4</td></tr><tr><td>Gray code</td><td>0100</td><td>1100</td><td>1</td></tr></table></div><figcaption>A counter goes from 7 to 8. With normal binary, all four bits change at once.</figcaption></figure>

**Step by step**

1. Find every signal that crosses.
2. One bit: two flip-flops.
3. Many bits: handshake or async FIFO.
4. Pulses: make them long enough to be seen.
5. Run a CDC tool on the design.
6. On silicon, vary the ratio of the two clocks to provoke it.

**Example in the lab *(made up for teaching)***

A 4-bit counter goes from 7 (0111) to 8 (1000), so all four bits change. The other side reads 15 for one cycle. With Gray code only one bit changes at each step, so the reader gets either the old or the new value.

</details>

### A bug escaped to silicon although all pre-silicon tests passed. What do you do next?

**Answer.** First I'd help to fix or work around it. Then I'd ask why each layer missed it: was the case not in the plan, not created, not checked, or not possible on that platform? The answer decides the change. I'd reproduce it before silicon, keep that test, and look for sister bugs in similar blocks.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is called escape analysis. It looks for the hole in the net, and not for a guilty person.

Every team has escapes. The question checks whether you learn from them.

**Step by step**

1. Write down the bug and its exact conditions.
2. Ask at each stage: planned? created? checked?
3. Reproduce it in simulation or emulation.
4. Add the test and the coverage item.
5. Search for the same pattern elsewhere.
6. Report how many escapes have each type of cause.

**Example in the lab *(made up for teaching)***

The bug needs a full queue and a clock change together. Both items were at 100% in coverage, but never at the same moment. The team adds "cross coverage" for the pair, and two more blocks turn out to have the same hole.

**Longer answer for the interview**

If you quote a number for fewer escapes, know how an escape was counted, the starting number, the period, and which new coverage was yours.

If the number came from a team report, say so. A calm "it was a team figure, and my part was this" is stronger than a number you can't explain.

</details>

## Silicon debug and lab tools

**From the job posting:** Duty: silicon debug to root cause. Preferred: DFD, logic analyzers, oscilloscopes.

### A test fails on silicon. What are your first steps?

**Answer.** I save the evidence before anything resets: logs, registers, versions, temperature and voltage. Then I check that it repeats, and how often. Next I find out if it follows the chip, the board, the software or the test. Only after that do I form a theory and test it with one change at a time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Root cause means the first thing that went wrong, explained so well that you can switch the failure on and off.

"Silicon debug to root-cause functional failures" is a main duty in the posting. Interviewers score your order of steps more than the final answer.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Save the evidence</span></span><span><i aria-hidden="true">→</i><span class="bx">Repeat and count</span></span><span><i aria-hidden="true">→</i><span class="bx">Swap one thing</span></span><span><i aria-hidden="true">→</i><span class="bx">Theory</span></span><span><i aria-hidden="true">→</i><span class="bx">Test the theory</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Fix and prove</span></span></div><figcaption>The order matters more than speed.</figcaption></figure>

**Step by step**

1. Save the state.
2. Repeat it, and count: 3 of 100, not "sometimes".
3. Swap one thing: chip, board, firmware, test.
4. Write two or three theories.
5. For each, name a test that could prove it wrong.
6. Fix, confirm, and add a regression test.

**Example in the lab *(made up for teaching)***

Three engineers blame the new driver. One swap shows that the old driver fails too, on the same two boards. The boards share a batch of power regulators. The swap took ten minutes and ended two days of arguing.

</details>

### Which lab tools do you use, and what does each one answer?

**Answer.** An oscilloscope shows the shape of a voltage over time: is the signal clean? A logic analyzer shows many digital lines as 0 and 1: is the order right? A protocol analyzer reads the packets of a link such as PCIe. JTAG looks inside the chip: registers, state and stops.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each tool sees one layer. Choose it by the question, and not by habit.

The posting lists logic analyzers, oscilloscopes and in-circuit emulators.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Question</th><th>Tool</th></tr><tr><td>Is the signal clean?</td><td>Oscilloscope</td></tr><tr><td>Is the order right?</td><td>Logic analyzer</td></tr><tr><td>Which packet failed?</td><td>Protocol analyzer</td></tr><tr><td>What is the state inside?</td><td>JTAG and trace</td></tr></table></div><figcaption>Choose the tool by the question.</figcaption></figure>

**Step by step**

1. Is it an electrical question? Oscilloscope.
2. Is it order or timing among many signals? Logic analyzer.
3. Is it about packets? Protocol analyzer.
4. Is it inside the chip? JTAG and trace.
5. Is it about CPU or firmware steps? A debugger, also called an in-circuit emulator.

**Example in the lab *(made up for teaching)***

A link drops once an hour. The protocol analyzer shows a retrain and no bad packet before it. The oscilloscope, triggered by the same event, shows a dip on one supply. The packet tool gave the time, and the scope gave the reason.

</details>

### What is Design for Debug (DFD), and which features would you want in a GPU?

**Answer.** DFD is hardware that is added only so that people can see inside the finished chip. I'd want trace buffers with flexible triggers, a way to stop clocks and read out state, error registers that keep the first failure, performance counters, and small switches to turn features off one at a time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

On silicon you can't put a probe on an inner wire. So the probe must be designed in, years before you need it.

The posting lists DFD as preferred. It is also a chance to show that you think ahead for the next chip.

**Step by step**

1. Ask what you couldn't see in the last hard bug.
2. Trigger: how do I catch the moment?
3. Trace: what happened just before?
4. Freeze and dump: what is the state now?
5. Switches: which feature is involved?
6. Check the DFD itself before tape-out, or it may fail when you need it.

**Example in the lab *(made up for teaching)***

An error register keeps the last error, not the first. During a storm of errors it always shows a harmless one. In the next version it locks on the first, and debug time for this type of failure falls from days to an hour.

</details>

### A trace buffer holds only 2,000 cycles. How do you catch a bug that happens once an hour?

**Answer.** The trigger does the work. I'd let the buffer run in a circle, so it always holds the most recent past, and stop it when the bug happens. The closer the trigger is to the first wrong step, the more useful the trace. If it stops too late, I move the trigger earlier and try again.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A circular buffer overwrites its oldest entry. When it stops, it holds the last 2,000 cycles before the stop.

Almost all silicon debug has this limit, so this skill separates people who have done it from people who have read about it.

<figure class="svp-fig"><svg viewBox="0 0 320 174" role="img" aria-label="The buffer holds a short window. An early trigger keeps the cause."><text x="0" y="13">What happens</text><rect x="0" y="20" width="88" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="44" y="38" text-anchor="middle">normal</text><rect x="90" y="20" width="40.5" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="110.25" y="38" text-anchor="middle">cause</text><rect x="132.5" y="20" width="115.5" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="190.25" y="38" text-anchor="middle">hang</text><text x="0" y="71">Late trigger</text><rect x="180" y="78" width="48" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="204" y="96" text-anchor="middle">buffer</text><text x="0" y="129">Early trigger</text><rect x="82.5" y="136" width="48" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="106.5" y="154" text-anchor="middle">buffer</text></svg><figcaption>The buffer holds a short window. An early trigger keeps the cause.</figcaption></figure>

**Step by step**

1. Choose few signals, and those that tell most.
2. Start with a late trigger, such as the hang timer.
3. Look at the oldest entries for the first strange thing.
4. Use that as the next trigger.
5. Repeat until you see the cause.
6. Store part of the buffer after the trigger, to see the effect as well.

**Example in the lab *(made up for teaching)***

The timer fires 4 milliseconds after the hang, so the buffer is full of nothing. A new trigger, "queue full for 500 cycles", stops it 20 cycles after the real event. The third capture shows a credit that is never given back.

</details>

### The GPU hangs. How do you find out where it is stuck?

**Answer.** I read the state before it is reset: which engine is busy, which command it stopped at, which units still have work, and any error or page fault. A chain of units waits for one that doesn't answer, so I follow the waiting to its end. On Linux, Intel's Xe driver saves a snapshot at the first hang.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A hang means no progress. The driver notices it with a timer. The older i915 driver by default treats [a job of more than four seconds as hung](https://intel.com/content/www/us/en/docs/oneapi/installation-guide-linux/2023-0/gpu-disable-hangcheck.html), so a long legal job can look like a hang.

GPU hangs are the most common serious failure in GPU validation.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Shader waits</span></span><span><i aria-hidden="true">→</i><span class="bx">Texture unit waits</span></span><span><i aria-hidden="true">→</i><span class="bx">Cache waits</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Address translation: no answer</span></span></div><figcaption>Follow the waiting to its end.</figcaption></figure>

**Step by step**

1. Is it really stuck, or only slow? Read progress twice.
2. Save the dump before anything resets.
3. Find the last finished command.
4. Find units with waiting work and an empty output.
5. Follow who waits for whom.
6. The last one in the chain is the suspect.

**Example in the lab *(made up for teaching)***

The shader waits for a texture. The texture unit waits for the cache. The cache waits for an address translation that never returned. So the shader is innocent, and the work moves to the memory management unit.

**Longer answer for the interview**

Facts from the Linux driver source that are worth knowing: the Xe driver puts [the crash snapshot under `/sys/class/devcoredump/`](https://github.com/torvalds/linux/blob/master/drivers/gpu/drm/xe/xe_devcoredump.c). It keeps **only the first** hang, because later ones may be consequences, and it deletes the data after some time. So a test script must copy the file at once and then clear it.

For the i915 driver, the state is read from [`/sys/class/drm/card0/error`](https://intel.com/content/www/us/en/docs/graphics-for-linux/developer-reference/1-0/gpu-error-state.html).

</details>

### The chip fails to leave reset at power-on. What do you check, in order?

**Answer.** Power first: are all supplies at the right level, and did they rise in the right order? Then clocks: is the reference there, and did the PLL lock? Then reset: is it released after both, and in every domain? Then the settings read at start, and the first firmware steps. Each one depends on the step before.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A PLL is a circuit that makes a fast clock from a slow one. It needs time to become stable, which is called lock.

Silicon debug is a named duty, and power-on is where it starts. If you have a real case, this is the place for it.

<figure class="svp-fig"><svg viewBox="0 0 320 106" role="img" aria-label="Good order at start: power, then clock, then reset is released."><text x="0" y="22">Power</text><path d="M66 28H91.2V28H116.4V8H141.6V8H166.8V8H192V8H217.2V8H242.4V8H267.6V8H292.79999999999995V8H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="56">Clock</text><path d="M66 62H91.2V62H116.4V62H141.6V62H166.8V42H192V62H217.2V42H242.4V62H267.6V42H292.79999999999995V62H318" fill="none" stroke="var(--soft)" stroke-width="2"/><text x="0" y="90">Reset off</text><path d="M66 96H91.2V96H116.4V96H141.6V96H166.8V96H192V96H217.2V96H242.4V96H267.6V76H292.79999999999995V76H318" fill="none" stroke="var(--ink)" stroke-width="2"/></svg><figcaption>Good order at start: power, then clock, then reset is released.</figcaption></figure>

**Step by step**

1. Measure the supplies and their order.
2. Measure the reference clock and PLL lock.
3. Compare the reset release with both.
4. Read the chip ID over JTAG.
5. Read the straps and fuses.
6. Find the last code that the boot program reported.

**Example in the lab *(made up for teaching)***

On a good board, reset ends 2 ms after PLL lock. On a bad one it ends 0.1 ms before. The board uses a different capacitor in its reset timer. A longer delay proves the theory, and the board file is corrected.

**Longer answer for the interview**

If you have a real case, prepare: the symptom, your first wrong idea, the measurement that decided it, the cause, the fix, and your own part in it. Keep it within what your employer allows.

</details>

### What is a shmoo plot, and what do its shapes tell you?

**Answer.** A shmoo runs one test at many combinations of two settings, usually voltage and frequency, and marks pass or fail. A sloped edge is normal: more speed needs more voltage. A vertical wall suggests a fixed limit that voltage can't help. A hole in the passing area suggests something special, such as resonance or a clock setting.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It is a map of where the chip works. The distance between your operating point and the edge is the margin.

One picture separates speed problems from logic problems in a few minutes.

<figure class="svp-fig"><svg viewBox="0 0 320 206" role="img" aria-label="Each square is one test. The slanted edge is normal: more voltage allows more speed."><rect x="30" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="0" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="30" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="30" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="240" y="30" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="48" text-anchor="middle" class="on">×</text><rect x="30" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="60" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="210" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="78" text-anchor="middle" class="on">×</text><rect x="240" y="60" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="78" text-anchor="middle" class="on">×</text><rect x="30" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="90" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="180" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="108" text-anchor="middle" class="on">×</text><rect x="210" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="108" text-anchor="middle" class="on">×</text><rect x="240" y="90" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="108" text-anchor="middle" class="on">×</text><rect x="30" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="120" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="150" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="138" text-anchor="middle" class="on">×</text><rect x="180" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="138" text-anchor="middle" class="on">×</text><rect x="210" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="138" text-anchor="middle" class="on">×</text><rect x="240" y="120" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="138" text-anchor="middle" class="on">×</text><rect x="30" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="60" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="90" y="150" width="27" height="27" rx="2" fill="var(--ok)"/><rect x="120" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="133.5" y="168" text-anchor="middle" class="on">×</text><rect x="150" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="163.5" y="168" text-anchor="middle" class="on">×</text><rect x="180" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="193.5" y="168" text-anchor="middle" class="on">×</text><rect x="210" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="223.5" y="168" text-anchor="middle" class="on">×</text><rect x="240" y="150" width="27" height="27" rx="2" fill="var(--red)"/><text x="253.5" y="168" text-anchor="middle" class="on">×</text><text x="150" y="197" text-anchor="middle">Speed →</text><g transform="translate(14 90) rotate(-90)"><text x="0" y="0" text-anchor="middle">Voltage →</text></g><text x="274" y="16" class="q">pass</text><text x="274" y="168" class="q">× fail</text></svg><figcaption>Each square is one test. The slanted edge is normal: more voltage allows more speed.</figcaption></figure>

**Step by step**

1. Choose a short test that fails clearly.
2. Choose voltage and frequency steps.
3. Run every square, and more than once near the edge.
4. Compare good and bad chips.
5. Ask what physical reason fits the shape.

**Example in the lab *(made up for teaching)***

One chip fails at every voltage at exactly 1.9 GHz, and passes at 1.8 and 2.0. That isn't a slow path. At 1.9 GHz the PLL uses a different divider, and that setting turns out to be wrong.

</details>

### A failure happens once in 500 runs. How do you debug it, and how do you prove the fix?

**Answer.** I'd make it more frequent first, with more machines, harder conditions and a shorter loop around the suspect step. After a fix I need enough clean runs. With a rate of 1 in 500, about 1,500 passes give 95% confidence. One hundred clean runs would prove nothing: an unfixed chip passes them 82% of the time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The "rule of three" says that zero failures in N tries means, with 95% confidence, a rate below 3 divided by N.

Teams often declare victory too early. Knowing the number of runs protects you and the project.

**Step by step**

1. Measure the rate honestly: how many failures in how many runs?
2. Group the failures by signature; there may be two bugs.
3. Raise the rate with voltage, temperature, clocks and load.
4. Find the cause with trace.
5. Apply the fix, and run at least 3 divided by the rate.
6. Use the harsher condition for the proof as well.

**Example in the lab *(made up for teaching)***

At low voltage and cold, the rate rises from 1 in 500 to 1 in 12. Now each experiment takes minutes. The fix is proved with 40 clean runs in the harsh state and 1,500 in the normal one.

**Longer answer for the interview**

The arithmetic, in case they ask:

- Chance that an unfixed chip passes 100 runs: 0.998 to the power 100 = 0.82.
- Runs for 95% confidence: 3 ÷ (1/500) = 1,500.
- The exact formula is ln(0.05) ÷ ln(1 − 1/500) = 1,497.

Raising the rate has a danger: you may create a different failure. Always compare the signature with the original one.

</details>

### Design says that it is a software bug, and software says that it is hardware. You are in the middle. What do you do?

**Answer.** I move the talk from opinions to one shared experiment. I'd make the smallest test that fails, with as little software as possible, and ask both sides what they expect at each step. Then I'd find the first point where the real chip differs from that. The side whose expectation is broken there takes the next step.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The specification is the judge. If it isn't clear, that is a finding too, and the architect must decide.

The posting asks for work with architecture, design, board, platform and manufacturing teams. This tests how you do it.

**Step by step**

1. Agree on the failing case and its versions.
2. Cut it down to a few register writes, if possible.
3. Write what the specification says must happen.
4. Capture what really happens.
5. Mark the first difference.
6. Agree on the owner and on a date.

**Example in the lab *(made up for teaching)***

The driver writes a register twice within 10 ns. The specification says "wait until the bit clears", in a footnote. The driver didn't wait, and the hardware gave no warning. Both teams change something: the driver waits, and the next chip reports the error.

</details>

## Test infrastructure, plans and reports

**From the job posting:** Duties: build monitors, checkers and test environments, judge design changes, publish reports. Preferred: validation strategy.

### What is in a post-silicon validation environment?

**Answer.** Machines with the chips to test, a way to control power and reset from far away, a tool that schedules tests, the tests themselves, checkers that decide pass or fail, and storage for logs and results. Around it are reports and alarms, so that people look only at what needs them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Infrastructure is everything that isn't the chip or the test itself. It should be boring and reliable, because a failure in it looks like a failure in the chip.

"Build and maintain post-silicon validation infrastructure" is a duty in the posting.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Take a test</span></span><span><i aria-hidden="true">→</i><span class="bx">Prepare the machine</span></span><span><i aria-hidden="true">→</i><span class="bx">Run with a time limit</span></span><span><i aria-hidden="true">→</i><span class="bx">Collect logs</span></span><span><i aria-hidden="true">→</i><span class="bx">Pass, fail or machine fault</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Report</span></span></div><figcaption>One test, without any person.</figcaption></figure>

**Step by step**

1. Take the next test from the list.
2. Prepare the machine: firmware, driver, settings.
3. Run with a time limit.
4. Collect logs even if it hangs.
5. Decide pass, fail or "machine problem".
6. Store it, group it, report it.

**Example in the lab *(made up for teaching)***

A machine stops answering at 2 a.m. The controller waits ten minutes, saves the serial log, cuts the power, starts it again and goes on. In the morning there is one marked failure and 400 finished tests, and not one dead machine and an empty list.

</details>

### What is a behavioral checker, and how is it different from comparing the final result?

**Answer.** It watches rules while the test runs: no answer without a request, data in the right order, every request answered in time. A comparison at the end tells you that something went wrong. A checker tells you when and where. It also catches errors that happen not to change the final result.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

On silicon a checker can be hardware inside the chip, firmware, or a script that reads a trace afterwards.

The posting names behavioral checkers. Have one example ready.

**Step by step**

1. Take a rule from the specification.
2. Decide where it can be seen.
3. Write down what counts as a break.
4. Test the checker with an error that you make on purpose.
5. Run it all the time.
6. Report the first break, with its time and state.

**Example in the lab *(made up for teaching)***

A script reads a PCIe trace and pairs each request with its answer. The test passes, but the checker reports one answer that took 40 ms where the usual is 2 microseconds. That slow answer becomes a hang three weeks later in another test.

</details>

### How do you know that a performance counter is telling the truth?

**Answer.** I test it with work where I know the answer. If I read exactly 1 GB, the byte counter must show about 1 GB. I'd check zero work, a small known amount, a large amount, overflow, and whether reading the counter disturbs the job. Two independent counters should also agree with each other.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A performance monitor is a small counter in the hardware. It counts events such as cache misses, bytes moved or cycles spent waiting.

The posting lists performance monitors. A wrong counter sends whole teams in the wrong direction.

**Step by step**

1. Reset it and run nothing: does it stay near zero?
2. Run a known amount: does it match?
3. Double the work: does it double?
4. Run past its maximum: does it wrap correctly?
5. Compare it with a second way of measuring.
6. Write down what exactly it counts.

**Example in the lab *(made up for teaching)***

A 1 GB copy shows 2 GB. The counter isn't broken: it counts reads and writes together. The name said "bytes read". The document is corrected before the wrong number enters a report.

</details>

### The design changes late in the project. How do you decide what to test again?

**Answer.** I ask what changed, what depends on it, and which test results were based on the old behaviour. Then I sort the tests into three groups: still valid, must run again, and new. I tell the project lead the extra days and the risk of leaving something out. Performance and power tests count too.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This is called impact analysis. A small change in code can have a wide effect if many blocks use it.

"Assess how design changes affect validation plans" is a responsibility in the posting.

**Step by step**

1. Read the change and talk to its author.
2. List blocks and features that touch it.
3. Map them to tests through the plan.
4. Mark each: keep, repeat or new.
5. Estimate time and machines.
6. Give options, such as full, reduced, and the risk of each.

**Example in the lab *(made up for teaching)***

A queue grows from 16 to 32 entries. All "queue full" tests now never fill it, and they pass without testing anything. They must be changed, not only repeated. This is found because the plan says why each test exists.

</details>

### 5% of the nightly tests fail at random and pass when repeated. What do you do?

**Answer.** I don't just repeat them until they pass. I'd store every first result and sort the failures by signature, machine and test. Some come from the tests or the lab, and some may be real rare chip bugs. Real ones hide among the noise, so the noise must be cleaned up, with an owner and a date for each group.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Such tests are called flaky. A repeat that passes tells you that the failure is rare. It doesn't tell you that it is harmless.

On silicon, a rare failure may be the most serious bug of the project.

<figure class="svp-fig"><div class="br"><span>Loose cable</span><i class="" style="width:100%"></i><span>41</span><span>Short time limit</span><i class="" style="width:36.58536585365854%"></i><span>15</span><span>Same signature, 4 machines</span><i class="h" style="width:9.75609756097561%"></i><span>4</span></div><figcaption>60 random failures, sorted (made-up numbers). The smallest group matters most.</figcaption></figure>

**Step by step**

1. Keep the first result, always.
2. Group by signature.
3. Does it follow a machine? Take that machine out.
4. Does it follow a test on all machines? Read the test.
5. Does it follow a chip or a condition? Treat it as a real bug.
6. Show the rate each week.

**Example in the lab *(made up for teaching)***

Out of 60 random failures, 41 come from one machine with a loose cable and 15 from a test with a short time limit. Four remain, on four machines, with the same signature. Those four are a real bug.

</details>

### What do you put in a validation report?

**Answer.** The answer first: is it ready or not, and what are the risks? Then what was tested, on how many chips, with which versions and conditions, the results, the open problems with their severity, and what was not tested. A reader should be able to stop after the first paragraph and still make the right decision.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A report is a tool for a decision. Raw data goes in an attachment.

"Publish validation reports" is in the posting. They may ask you to describe one that you wrote.

**Step by step**

1. One line: the conclusion.
2. The top three risks, each with an owner.
3. A table of coverage: planned, done, failed, left out.
4. Exact versions and the number of units.
5. What you need from the reader.
6. Links to the data.

**Example in the lab *(made up for teaching)***

"Display is ready for the next stage, except 4K at 120 Hz with DSC, which fails on 2 of 20 units when hot. The fix is in firmware and will be tested by Thursday. Rotation was not tested." Three sentences, and the lead can decide.

</details>

### You join a new GPU project as validation owner for a feature. How do you build the strategy from nothing?

**Answer.** I start with the question the team must answer at the end, and work backwards. I learn the feature and its history of bugs, rank the risks, and choose the earliest platform that can find each one. Then I define checkers, coverage goals, exit rules, needed hardware and people. I review it with design and software, and change it as we learn.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A plan says what to run. A strategy says why these things, on which platform, in which order, and when we may stop.

The posting prefers people who have developed validation strategies. It is a senior-level question.

**Step by step**

1. What decision will the results support, and when?
2. What broke on the last chip?
3. Rank risks by damage and likelihood.
4. Put each risk on a platform: simulation, emulation, FPGA or silicon.
5. Define pass, coverage and exit before you start.
6. List what you need: DFD, boards, tools.
7. Review every few weeks.

**Example in the lab *(made up for teaching)***

The last chip had nine late bugs in one feature, and seven were in power changes. So half of the new effort goes there, and it starts on the emulator. Without that look back, the plan would have spread the effort evenly.

**Longer answer for the interview**

A frame for a whiteboard:

| Risk | Earliest platform | Checker | Done when |
|---|---|---|---|
| Wrong result | Emulation | Compare with a model | All formats and sizes covered |
| Hang in a power change | Emulation, then silicon | Timeout and state dump | 100,000 changes with no hang |
| Too slow | Model, then silicon | Counters against target | Within 3% of the target on the agreed jobs |
| Fails with other features | Silicon | Checksum, underrun flag | Every pair covered |

The numbers are only examples. State your own reasons for each number, since the interviewer will ask "why 100,000?"

</details>

## Performance, power, area and AI benchmarks

**From the job posting:** Duty: validate performance, power and area goals. Preferred: GPU AI benchmarks.

### What does "performance, power and area" mean, and why are they always named together?

**Answer.** Performance is how fast the chip does useful work. Power is the energy it uses each second. Area is its size on silicon, which decides cost. You can usually improve one by paying with another, so goals are set for all three. Validation measures whether the real chip meets them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The short name is PPA. For example, more cores add speed, and they also add area and power.

The posting asks you to validate that PPA goals are met.

**Step by step**

1. Write each goal with its conditions: which job, which clock, which temperature.
2. Measure performance and power in the same run.
3. Compare with the goal and with the model's forecast.
4. Area is known from the design, so check speed and power for each square millimetre.
5. Explain the gap.

**Example in the lab *(made up for teaching)***

A goal says "30% faster than the last chip". The team asks: at the same power or at the same clock? At the same clock it is 34% faster. At the same power it is 27%. One question changed a pass into a fail.

</details>

### Where does a chip's power go?

**Answer.** There are two main parts. Switching power is used each time a signal changes: capacitance × voltage² × frequency × how often signals change. Leakage flows all the time, even when nothing happens, and grows with temperature and voltage. Because voltage is squared, lowering it is the strongest way to save.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DVFS means changing voltage and frequency together while the chip runs, to follow the load.

This formula is behind most power questions. You should be able to use it in your head.

<figure class="svp-fig"><div class="br"><span>Speed</span><i class="" style="width:100%"></i><span>80%</span><span>Voltage</span><i class="" style="width:100%"></i><span>80%</span><span>Power</span><i class="h" style="width:63.74999999999999%"></i><span>51%</span></div><figcaption>Switching power when speed and voltage both go down by 20%.</figcaption></figure>

**Step by step**

1. Frequency down 20%: switching power × 0.8.
2. Voltage also down 20%: × 0.8 × 0.8.
3. Together: 0.8³ = 0.51, so about half.
4. Leakage is extra, and needs its own measurement.

**Example in the lab *(made up for teaching)***

A chip uses 90 W while idle, and the forecast was 60 W. Cooling it from 80 to 40 °C brings it down to 65 W. So most of the gap is leakage from heat, and not a block that forgot to sleep.

</details>

### How do you find out if a job is limited by compute or by memory?

**Answer.** I compare the job's operations per byte with the chip's balance. If a job does few operations for each byte it reads, memory is the limit. If it does many, compute is. To prove it, I change one clock at a time. If only the memory clock changes the speed, the job is memory-bound.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The picture for this is the roofline model. The sloped part is the memory limit, and the flat part is the compute limit.

Without this, people optimise the part that isn't the limit and gain nothing.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Left of the corner, memory is the limit. Right of it, compute is."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,157.6 153.4,32.8 314.0,32.8" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="153.4,164.0 153.4,32.8" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="27.84" y="64.8">memory limit</text><text x="191.35999999999999" y="21.599999999999994">compute limit</text><text x="159.23999999999998" y="154.4">corner</text><text x="314" y="181" text-anchor="end" class="q">Operations for each byte →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Speed →</text></g></svg><figcaption>Left of the corner, memory is the limit. Right of it, compute is.</figcaption></figure>

**Step by step**

1. Count the operations and bytes of the job.
2. Divide: operations per byte.
3. Divide the chip's peak compute by its peak bandwidth.
4. Job below that number: memory-bound.
5. Check by lowering one clock by 10%.

**Example in the lab *(made up for teaching)***

A chip can do 100 trillion operations and move 1 trillion bytes a second, so its balance is 100. A job that needs 2 operations per byte can reach only 2% of peak compute. Nothing is broken; that is its nature.

</details>

### Which benchmarks are used for AI on GPUs, and what do their numbers mean?

**Answer.** MLPerf Inference is the best-known public one. It fixes the model, the data and the accuracy to reach, so vendors can't trade correctness for speed. For chat models, two times matter: time to first token, and time per output token after that. Throughput counts tokens per second for all users together.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A token is a piece of a word. In the "offline" scenario all work is given at once. In "server", requests arrive at random and must be answered within a time limit.

The posting prefers knowledge of GPU AI benchmarks.

**Step by step**

1. Name the model and number format.
2. Name the scenario and the number of users.
3. Check the accuracy first.
4. Then read speed and latency.
5. Note the power limit and software versions.

**Example in the lab *(made up for teaching)***

Two reports show 5,000 and 3,000 tokens per second for the same card. The first runs 64 users at once and the second runs 8. Neither is wrong, but they can't be compared.

**Longer answer for the interview**

From the [MLPerf rules](https://github.com/mlcommons/inference_policies/blob/master/inference_rules.adoc): many tasks require 99% of the accuracy of the reference model, and some have a stricter 99.9% version. The rules define time to first token (TTFT) and time per output token (TPOT). For DeepSeek-R1 the server limits are 2,000 ms and 80 ms.

Intel has published [MLPerf results for its Arc Pro B-series cards](https://newsroom.intel.com/artificial-intelligence/intel-delivers-ai-performance-mlperf-inference-v6-0). Read the newest release before the interview, because these change twice a year.

</details>

### Why is text generation on a large language model usually limited by memory?

**Answer.** For each new token, the GPU reads nearly all the model's weights once and does little maths with each. So bandwidth divided by model size gives a rough upper limit. Serving many users together helps, because the same weights are read once and used for all of them.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Weights are the numbers that the model learned. The KV cache is the memory of the conversation so far, and it grows with every token and every user.

It explains why memory size and bandwidth lead every data center GPU announcement, including Intel's next one.

<figure class="svp-fig"><div class="br"><span>Upper limit</span><i class="" style="width:100%"></i><span>21</span><span>Measured (made up)</span><i class="h" style="width:42.857142857142854%"></i><span>9</span></div><figcaption>One user, 70 GB of weights: tokens per second.</figcaption></figure>

**Step by step**

1. Model size: 70 billion weights at 1 byte each = 70 GB.
2. Bandwidth: say 1.5 TB/s.
3. 1,500 ÷ 70 = about 21 tokens a second for one user, at best.
4. With 32 users, each read serves 32 tokens.
5. At some point compute becomes the limit.

**Example in the lab *(made up for teaching)***

The model says 21 tokens a second, and the test shows 9. Counters show only 45% of the memory bandwidth in use. So memory isn't the limit yet, and something else holds the job back, such as waiting for the host.

**Longer answer for the interview**

The 1.5 TB/s in this example matches the figure that [one news site reports](https://tech-insider.org/intel-crescent-island-ai-gpu-delay-2026/) for Intel's GPU D270, formerly code-named Crescent Island, together with 160 GB of LPDDR5X and 350 W. I didn't confirm that number on Intel's own site.

</details>

### Performance drops by 15% after twenty minutes. Why?

**Answer.** Heat is the first suspect: the chip reaches its limit and lowers its clock. I'd plot clock, temperature, power and the active limit on one time axis. If the clock falls when the temperature reaches the limit, it is throttling. If the clock is steady, I look at software, such as memory that fills up.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Throttling is the chip protecting itself. Usually a register tells which limit is active: temperature, power, current or voltage.

Short benchmarks miss this, and customers run for days.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="When the temperature reaches the limit, the chip slows down to protect itself."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,135.2 27.0,127.4 31.6,120.2 36.6,113.3 41.6,107.0 46.2,101.3 51.2,96.0 56.2,90.9 60.8,86.4 65.8,82.1 70.8,78.1 75.4,74.4 80.4,71.0 85.4,67.8 90.0,65.0 95.0,62.2 100.0,59.7 104.6,57.3 109.6,55.2 114.6,53.1 119.2,51.4 124.2,49.6 129.2,48.0 133.8,46.6 138.8,45.1 143.8,43.8 148.4,42.7 153.4,41.6 158.4,40.6 163.0,39.7 168.0,39.2 173.0,39.2 177.6,39.2 182.6,39.2 187.6,39.2 192.2,39.2 197.2,39.2 202.2,39.2 206.8,39.2 211.8,39.2 216.8,39.2 221.4,39.2 226.4,39.2 231.4,39.2 236.0,39.2 241.0,39.2 246.0,39.2 250.6,39.2 255.6,39.2 260.6,39.2 265.2,39.2 270.2,39.2 275.2,39.2 279.8,39.2 284.8,39.2 289.8,39.2 294.4,39.2 299.4,39.2 304.4,39.2 309.0,39.2 314.0,39.2" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,74.4 165.1,74.4 173.8,100.0 314.0,100.0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,36.0 314.0,36.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="30.759999999999998" y="26.400000000000006">limit</text><text x="97.92" y="61.599999999999994">temperature</text><text x="226.39999999999998" y="116">speed</text><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>When the temperature reaches the limit, the chip slows down to protect itself.</figcaption></figure>

**Step by step**

1. Log clock, temperature, power and limit reason every second.
2. Find the moment of the drop.
3. What changed just before it?
4. Heat: check cooler, fan, airflow and paste.
5. No heat: check memory use, logs and background jobs.
6. Repeat with a fan at full speed to confirm.

**Example in the lab *(made up for teaching)***

The clock falls at minute 18, with the chip at only 78 °C and the limit at 95. The register says "memory temperature". The memory chips on the back of the board have no airflow. A test that watched only the GPU would have found nothing.

</details>

### Silicon is 12% slower than the pre-silicon model predicted. How do you explain the gap?

**Answer.** First I check that both run the same thing: same clocks, memory speed, driver, compiler output and input. Then I split the job into parts and find where the time differs. Small directed tests for latency and bandwidth show which assumption in the model is wrong. Only then do I ask whether the chip has a bug.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The model is a prediction with assumptions. A gap means that the chip, the model, or the comparison is wrong.

It connects performance with emulation and modelling, and it needs calm reasoning instead of a guess.

**Step by step**

1. Compare instruction counts: is it the same work?
2. Compare clocks during the run, not the settings.
3. Run small tests: L1, L3 and memory latency, and bandwidth.
4. Find the first that differs from the model.
5. Put the measured value into the model.
6. Does the forecast now match?

**Example in the lab *(made up for teaching)***

Memory latency is 340 ns on the chip and 260 in the model. With 340 in the model, the forecast falls by 11%. That explains nearly the whole gap. The next question is why the latency is higher, and the answer is a safe setting left in the firmware.

**Longer answer for the interview**

Report the gap as a list that adds up, for example: "Memory latency 11%, different compiler version 2%, unexplained −1%." A list like this builds trust, because the reader sees what is known and what isn't.

Also say what you would do with the result: correct the model, change the firmware setting, or change the goal. A gap without a next step isn't finished work.

</details>

### The chip fails only when a big matrix job starts suddenly. What is happening?

**Answer.** I suspect voltage droop. When thousands of units start at once, the current jumps within nanoseconds, and the supply can't follow. The voltage dips, slow paths miss their clock, and results go wrong. I'd test this by starting the job slowly. If the failure disappears, and returns with a lower voltage, the theory holds.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The jump in current is called di/dt. The dip has several parts: a very fast one on the chip, then slower ones from the package and the board.

It is typical for large AI chips, and it needs power, timing and workload knowledge together.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Work starts, and the voltage dips three times: chip, package, board. Each dip is slower than the one before. (Not to scale.)"><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,32.8 23.8,32.8 25.5,32.8 27.5,32.8 29.3,32.8 31.1,32.8 33.1,32.8 34.8,32.8 36.6,32.8 38.4,32.8 40.1,32.8 42.1,32.8 43.9,32.8 45.7,32.8 47.7,32.8 49.4,32.8 51.2,32.8 53.0,32.8 54.7,32.8 56.7,32.8 58.5,36.8 60.3,40.8 62.3,44.8 64.0,50.6 65.8,59.4 67.6,72.2 69.3,88.2 71.3,104.2 73.1,115.7 74.9,118.7 76.9,112.2 78.6,98.6 80.4,82.4 82.2,67.8 83.9,57.4 85.9,51.2 87.7,48.2 89.5,46.9 91.5,46.6 93.2,46.7 95.0,47.2 96.8,48.0 98.5,49.0 100.5,50.4 102.3,52.0 104.1,54.2 106.1,56.8 107.8,59.8 109.6,63.2 111.4,67.2 113.1,71.2 115.1,75.5 116.9,79.8 118.7,83.8 120.7,87.4 122.4,90.2 124.2,92.3 126.0,93.4 127.7,93.6 129.7,92.6 131.5,90.9 133.3,88.2 135.3,84.6 137.0,80.8 138.8,76.6 140.6,72.5 142.3,68.3 144.3,64.5 146.1,61.1 147.9,58.1 149.9,55.5 151.6,53.4 153.4,51.8 155.2,50.7 156.9,49.8 158.9,49.3 160.7,49.0 162.5,49.0 164.5,49.0 166.2,49.3 168.0,49.6 169.8,49.9 171.5,50.4 173.5,51.0 175.3,51.7 177.1,52.3 179.1,53.1 180.8,53.9 182.6,54.7 184.4,55.7 186.1,56.6 188.1,57.6 189.9,58.6 191.7,59.7 193.7,60.6 195.4,61.8 197.2,62.9 199.0,64.0 200.7,65.1 202.7,66.2 204.5,67.2 206.3,68.2 208.3,69.1 210.0,70.1 211.8,70.9 213.6,71.7 215.3,72.5 217.3,73.0 219.1,73.4 220.9,73.9 222.9,74.2 224.6,74.4 226.4,74.4 228.2,74.4 229.9,74.2 231.9,73.9 233.7,73.4 235.5,73.0 237.5,72.5 239.2,71.7 241.0,70.9 242.8,70.1 244.5,69.1 246.5,68.2 248.3,67.2 250.1,66.2 252.1,65.1 253.8,64.0 255.6,62.9 257.4,61.8 259.1,60.6 261.1,59.7 262.9,58.6 264.7,57.6 266.7,56.6 268.4,55.7 270.2,54.7 272.0,53.9 273.7,53.1 275.7,52.3 277.5,51.7 279.3,51.0 281.3,50.4 283.0,49.9 284.8,49.3 286.6,49.0 288.3,48.5 290.3,48.2 292.1,47.8 293.9,47.5 295.9,47.2 297.6,47.0 299.4,46.7 301.2,46.6 302.9,46.4 304.9,46.4 306.7,46.2 308.5,46.1 310.5,46.1 312.2,45.9 314.0,45.9" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,116.0 314.0,116.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="80.4" y="135.2">first</text><text x="118.36" y="106.4">second</text><text x="208.88" y="90.39999999999999">third</text><text x="179.68" y="151.2">below the line: too low</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Voltage →</text></g></svg><figcaption>Work starts, and the voltage dips three times: chip, package, board. Each dip is slower than the one before. (Not to scale.)</figcaption></figure>

**Step by step**

1. Does it fail only in the first microseconds?
2. Start the units in steps: does it pass?
3. Raise the voltage by 20 mV: does it pass?
4. Lower the clock: does it pass?
5. Measure the dip with an on-chip sensor or a fast probe.
6. Agree on a fix: ramp the start, react by stretching the clock, or add margin.

**Example in the lab *(made up for teaching)***

A kernel that switches between full load and idle every 100 ns fails, while the same kernel at constant full load passes. The rhythm of 100 ns hits the natural swing of the package. Constant power is higher, yet it is harmless.

</details>

## PCIe and compliance

**From the job posting:** Preferred: PCIe standards and compliance.

### Explain PCIe in simple words: lanes, generations and layers.

**Answer.** PCIe connects the GPU to the computer. A lane is two pairs of wires, one pair for each direction. x16 means 16 lanes. Each generation doubles the speed: Gen4 runs at 16 GT/s and Gen5 at 32 GT/s per lane. Three layers handle reads and writes, reliable delivery, and electrical signals.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

GT/s means billion transfers a second. A Gen5 x16 link moves about 63 GB/s in each direction before packet overhead.

PCIe is in the posting, so everything here can be asked.

<figure class="svp-fig"><div class="bx st">Transaction layer<span>what to read or write</span></div><div class="bx st">Data link layer<span>numbers, checks and sends again</span></div><div class="bx st">Physical layer<span>turns bits into signals</span></div><figcaption>PCIe has three layers. Each solves one problem.</figcaption></figure>

**Step by step**

1. Transaction layer: "read 64 bytes from this address".
2. Data link layer: adds a number and a check code, and repeats if damaged.
3. Physical layer: sends bits.
4. The other side goes through the same layers backwards.

**Example in the lab *(made up for teaching)***

A copy test reaches 26 GB/s on a Gen5 x16 card. That is close to the limit of Gen4 x16, about 31 GB/s. The first check is not the test, but the link status register. It shows Gen4.

</details>

### Walk me through link training. A card trains at Gen1 and not at Gen5. What does this tell you?

**Answer.** Every link starts at 2.5 GT/s. It detects a partner, locks onto the bits, agrees on lanes, and reaches L0. Then it goes through Recovery to raise the speed and tune the signal. So a card at Gen1 has good basic wiring. The problem is in the speed change or in equalization.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The state machine is called LTSSM. L0 is the normal working state. Recovery is where the link repairs itself or changes speed.

It is the most likely PCIe question.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Detect: anyone there?</span></span><span><i aria-hidden="true">→</i><span class="bx">Polling: can we read bits?</span></span><span><i aria-hidden="true">→</i><span class="bx">Configuration: which lanes?</span></span><span><i aria-hidden="true">→</i><span class="bx">L0: working, at 2.5 GT/s</span></span><span><i aria-hidden="true">→</i><span class="bx">Recovery: go faster</span></span><span><i aria-hidden="true">→</i><span class="bx hot">L0: full speed</span></span></div><figcaption>Link training, step by step. A link that fails stops at one of these.</figcaption></figure>

**Step by step**

1. Detect: is anyone there?
2. Polling: can we read each other's bits?
3. Configuration: which lanes, how wide?
4. L0 at 2.5 GT/s.
5. Recovery: change speed and equalize.
6. L0 at full speed.

**Example in the lab *(made up for teaching)***

The log shows that the link enters Recovery four times, then stays slow. All four fail in the same equalization phase on lane 11. On another board the card is fine. So the engineer looks at the path of lane 11 on the first board.

**Longer answer for the interview**

The equalization phases, if they go deeper:

- **Phase 0:** the device starts with the settings it was given.
- **Phase 1:** both sides exchange basic signal limits, and the link must work well enough to continue.
- **Phase 2:** the device asks the host to adjust its transmitter.
- **Phase 3:** the host asks the device to adjust its transmitter.

Each side tunes the **other** side's transmitter, because only the receiver knows how good its signal is.

If you have debugged a training problem yourself, have that example ready.

</details>

### How long must you run to show a bit error rate below 1 in 10¹² on a Gen5 lane?

**Answer.** With no errors, you need about 3 × 10¹² bits for 95% confidence. At 32 billion bits a second that is about 94 seconds for each lane. So a short run isn't proof. The number also counts only for that chip, temperature and voltage, so I'd repeat it at the corners and on several units.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

BER means bit error rate: wrong bits divided by all bits. Confidence says how sure you are that the true rate is below the limit.

This is a quick check that you understand the statistics.

**Step by step**

1. Limit: 10⁻¹².
2. No errors seen: bits needed = 3 ÷ limit = 3 × 10¹².
3. Time = bits ÷ speed = 3 × 10¹² ÷ 32 × 10⁹ = 94 seconds.
4. One error seen: about 4.7 × 10¹² bits are needed instead.

**Example in the lab *(made up for teaching)***

A test runs for ten seconds on each lane with no errors and reports "pass". That shows only that the rate is below about 1 in 10¹¹, ten times worse than the limit. The test time is changed to 100 seconds.

</details>

### What is PCIe compliance testing, and how does it differ from your own validation?

**Answer.** Compliance is a fixed set of tests by PCI-SIG, the group that owns the standard. It covers electrical signals, configuration space, the link layer and the transaction layer. Passing shows that you meet the rules in a defined setup. Your own validation goes further: real hosts, corners, stress, errors and long runs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Products that pass at a workshop or an approved lab can ask to be added to the [Integrators List](https://graniteriverlabs.com/pcie-testing). Interoperability means working with many other real products.

"Familiarity with PCIe standards and compliance" is on the preferred list.

**Step by step**

1. Pre-check in your own lab with the same type of tools.
2. Electrical: transmitter, receiver, clock jitter.
3. Configuration space: are the registers legal?
4. Link and transaction: are the packets legal, and errors handled?
5. Test with several real hosts.
6. Then go to the official test.

**Example in the lab *(made up for teaching)***

A card passes all compliance tests. With one server model it drops to half width after sleep. The rules never tested that order of events. The case goes into the team's own list, because customers will use that server.

</details>

### What do correctable and uncorrectable errors mean, and what do you do when they rise?

**Answer.** Correctable errors are repaired by the link itself, usually by sending the packet again. Users see nothing, but the link has less margin. Uncorrectable errors mean that data or a request was lost, and they can stop the system. If correctable errors rise with load or heat, I treat that as an early warning.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

AER means Advanced Error Reporting. It is a set of registers that records which type of error happened first.

Many teams ignore correctable errors, and that is how a weak link reaches customers.

**Step by step**

1. Read the AER registers and note the type.
2. Count per hour, and per terabyte moved.
3. Compare lanes, slots, cards and temperatures.
4. Run lane margining on good and bad ones.
5. Look at the scope or analyzer only at the weak lane.
6. Fix, and watch the rate again.

**Example in the lab *(made up for teaching)***

Errors double when the GPU is at full load. PCIe traffic is the same as before. So heat or supply noise is the cause, and not the traffic. With the fan at full speed the rate falls back, so temperature is the first suspect.

</details>

### One card in twenty falls from Gen5 to Gen4 in a customer's server, and all pass in your lab. What do you do?

**Answer.** I start by collecting facts from the customer: link status, error registers, training log, firmware versions, slot and temperature. Then I get their server, or a board with a similar loss, since my lab setup is probably too kind. I'd compare the margin of failing and good cards, and look for the combination of a weak card and a long path.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The channel is the whole path from chip to chip: package, board, connectors. Loss grows with length and speed. "Works in the lab" often means "works on a short channel".

It is close to real life, and it tests customer care, statistics and signal knowledge together.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th></th><th>Short path</th><th>Long path</th></tr><tr><td>Normal card</td><td>Gen5</td><td>Gen5</td></tr><tr><td>Weak card</td><td>Gen5</td><td class="hot">Gen4</td></tr></table></div><figcaption>Neither a weak card nor a long path fails alone (made-up example).</figcaption></figure>

**Step by step**

1. Get the data before the setup is changed.
2. Move the card: does the failure follow the card or the slot?
3. Measure margin on all 16 lanes.
4. Compare with normal cards: is it the tail of the curve, or a separate group?
5. Rebuild the condition in the lab: same loss, heat and firmware.
6. Decide: firmware tuning, a screen in production, or a board rule.
7. Add the long channel to your own test list.

**Example in the lab *(made up for teaching)***

The failing cards have 30% less margin on lanes 0 and 15, the longest ones in the package. The customer's slot adds the most loss on the same lanes. Alone, neither would fail. A new starting value for those lanes brings the margin back.

**Longer answer for the interview**

Say also what you'd tell the customer in the first call: what you know, what you'll do next, when they'll hear from you, and whether they can keep working. Gen4 is slower but correct, so it is a performance problem and not data loss. That difference sets the urgency.

</details>

## Memory and Xe Link

**From the job posting:** Not named in the posting. GPUs depend on memory and on links between GPUs, so questions are likely.

### How does DRAM work, and why does it need refresh?

**Answer.** DRAM stores each bit as a tiny charge. To read, it opens a whole row, copies it into a row buffer, and then reads columns from there. The charge leaks away, so each row must be rewritten regularly, which is called refresh. While a bank refreshes, it can't answer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A bank is a table with rows and columns, and only one row can be open in it. If the next read needs another row, the old one must be closed first, which costs time.

HBM, DDR, GDDR and LPDDR all share this principle. Know it once, and you can discuss all of them.

<figure class="svp-fig"><svg viewBox="0 0 320 130" role="img" aria-label="Reading a row that is open, and one that is not (about 15 ns for each part)."><text x="0" y="13">Right row open</text><rect x="0" y="20" width="81.33333333333333" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="40.666666666666664" y="38" text-anchor="middle">read</text><text x="0" y="71">Wrong row open</text><rect x="0" y="78" width="81.33333333333333" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="40.666666666666664" y="96" text-anchor="middle">close</text><rect x="83.33333333333333" y="78" width="81.33333333333333" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="124" y="96" text-anchor="middle">open</text><rect x="166.66666666666666" y="78" width="81.33333333333333" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="207.33333333333331" y="96" text-anchor="middle">read</text><text x="0" y="124" class="q">Time in ns, left to right</text></svg><figcaption>Reading a row that is open, and one that is not (about 15 ns for each part).</figcaption></figure>

**Step by step**

1. Open the row (activate).
2. Read or write columns.
3. Close the row (precharge).
4. Open the next one.
5. Now and then, stop for refresh.

**Example in the lab *(made up for teaching)***

Reading memory in order gives 90% of peak bandwidth. Reading one item from a new row each time in the same bank gives 10%. The chip is healthy. The second pattern spends its time opening and closing rows.

</details>

### Compare HBM2e, DDR5 and LPDDR5X. What changes for validation?

**Answer.** HBM sits next to the GPU in the same package, with very many slow wires, so its bandwidth is high and you can't probe it. DDR5 sits on modules, with fewer, faster wires and a connector that hurts the signal. LPDDR5X is soldered near the chip, saves power, and changes speed and sleep states often.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bandwidth is the number of wires × speed of each. HBM2e: 1,024 wires × 3.6 Gb/s ÷ 8 = about 460 GB/s for each stack.

Intel's next data center GPU [uses LPDDR5X](https://www.datacenterdynamics.com/en/news/intel-teases-crescent-island-ai-data-center-gpu-supports-up-to-480gb-of-lpddr5x/), so link what you know about HBM and DDR to it.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Memory</th><th>Place</th><th>Probe?</th><th>Watch</th></tr><tr><td>HBM2e</td><td>package</td><td class="hot">no</td><td>heat</td></tr><tr><td>DDR5</td><td>module</td><td>yes</td><td>plug</td></tr><tr><td>LPDDR5X</td><td>board</td><td>hard</td><td>sleep</td></tr></table></div><figcaption>Where each memory sits, if you can probe it, and its usual weak point.</figcaption></figure>

**Step by step**

1. Can I probe it? HBM: no, use built-in tests. DDR5: yes, with an adapter.
2. What is the weak point? HBM: heat and the package. DDR5: the connector. LPDDR: changes of speed and power state.
3. What must be trained?
4. What error correction is there, and does it hide failures?

**Example in the lab *(made up for teaching)***

The same stress test moves from an HBM card to an LPDDR card and passes everywhere. A new test that changes the memory speed 100 times a second fails in an hour. The old test never had a reason to do that.

**Longer answer for the interview**

What carries over from HBM and DDR to LPDDR: training, margin, refresh, row conflicts, error counters, and tests at hot and cold. What needs new tests: frequent clock changes, deep sleep, and many soldered chips that can't be swapped to find a bad one.

Say which of these you have done yourself.

</details>

### What is memory training, and what does it look like when it goes wrong?

**Answer.** At start-up the controller searches for the best moment and voltage to read each data line. It tries many settings, marks which ones work, and picks the middle. When it goes wrong, the machine stops during memory start, one group of lines always fails, or it passes cold and fails hot.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The strobe is a signal that tells the receiver when to read the data. Training puts the strobe in the middle of the time when data is steady.

A value that passes but sits near the edge is a failure waiting to happen, so look at the values and not only at pass or fail.

<figure class="svp-fig"><svg viewBox="0 0 320 70" role="img" aria-label="Training tries each delay step and marks what works. It then stands in the middle."><rect x="5" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="13.6875" y="40" text-anchor="middle" class="on">×</text><rect x="24.375" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="33.0625" y="40" text-anchor="middle" class="on">×</text><rect x="43.75" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="52.4375" y="40" text-anchor="middle" class="on">×</text><rect x="63.125" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="71.8125" y="40" text-anchor="middle" class="on">×</text><rect x="82.5" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="101.875" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="121.25" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="140.625" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="160" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="179.375" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="198.75" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="218.125" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="237.5" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="256.875" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="265.5625" y="40" text-anchor="middle" class="on">×</text><rect x="276.25" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="284.9375" y="40" text-anchor="middle" class="on">×</text><rect x="295.625" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="304.3125" y="40" text-anchor="middle" class="on">×</text><path d="M168.6875 20v30" stroke="var(--ink)" stroke-width="3"/><text x="168.6875" y="13" text-anchor="middle">chosen point</text><text x="5" y="64" class="q">early</text><text x="313" y="64" text-anchor="end" class="q">late</text></svg><figcaption>Training tries each delay step and marks what works. It then stands in the middle.</figcaption></figure>

**Step by step**

1. Sweep the delay from early to late.
2. Mark pass and fail.
3. Choose the middle of the passing range.
4. Do the same for the voltage.
5. Compare the results across chips and temperatures.
6. An outlier is a warning.

**Example in the lab *(made up for teaching)***

Twenty cards pass training. On 19, the passing range is 14 to 16 steps wide. On one it is 7. The card works today. After an hour at 90 °C it shows the first error, and it would have been shipped.

</details>

### What creates the worst-case latency in a memory controller, and how do you test it?

**Answer.** Several delays at once: the wrong row is open, the bus must turn from write to read, a refresh begins, and other requesters are ahead in the queue. Random traffic rarely lines these up. So I'd build traffic that does it on purpose, and use counters to prove that it really happened.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Latency is the time from request to data. The average looks fine even if one request in a million waits a hundred times longer. For display, that one matters.

They will ask what your worst case is, and how you know that you reached it.

**Step by step**

1. Same bank, different rows: forces close and open.
2. Mix reads and writes: forces the bus to turn.
3. Time it to meet the refresh.
4. Add other requesters with higher priority.
5. Record the slowest request and not only the average.
6. Check with counters that each condition took place.

**Example in the lab *(made up for teaching)***

Random traffic shows a maximum of 900 ns. The directed test shows 2.4 microseconds. The design limit is 2.0, so there is a real finding that weeks of random tests had missed.

**Longer answer for the interview**

If you have run such a test, say which conditions it combined, the limit it was compared with, and what it found.

A strong closing sentence: "I trust a worst-case test only when a counter shows that the worst case happened."

</details>

### What is Xe Link, and how do you tell a link fault from a software fault?

**Answer.** Xe Link connects Intel data center GPUs directly, so that they can share data without going through the host. To separate the causes, I put link events, traffic counters and workload steps on one time axis. Link errors before the slowdown point to hardware. A healthy link with gaps in the traffic points to software.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

NVIDIA's similar technology is called NVLink. Intel's overview gives [the speed and number of links](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-data-center-gpu-max-series-overview.html?wapkw=XMX) for its Max Series GPUs.

The names are easy to mix up: Xe Link is Intel's link and NVLink is NVIDIA's. An Intel interviewer will notice.

**Step by step**

1. Put all logs on one clock.
2. Mark link errors, retrains and changes of speed.
3. Mark when each GPU sends and waits.
4. What came first?
5. Move the same traffic to another pair of GPUs.
6. A fault that stays with the link is physical.

**Example in the lab *(made up for teaching)***

GPU 2 waits 30 ms in every step. The link shows no errors at all, and is idle during the wait. The sender started late, because its own work took longer. So the job isn't divided evenly, and the link is fine.

</details>

## Computer architecture

**From the job posting:** Required: 4+ years in computer architecture and microarchitecture.

### Why do computers have several levels of cache?

**Answer.** Memory can be large or fast, but not both. A small cache near the core gives the most used data in a few cycles. Larger and slower caches come behind it, then main memory. Programs reuse the same data and its neighbours, so most requests are answered by the small one.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A hit means that the data is in the cache. A miss means that you must go further out. Data moves in blocks of 64 bytes, called cache lines.

The posting asks for 4+ years in computer architecture. Caches are the most common topic there.

<figure class="svp-fig"><div class="bx st" style="width:58%">L1 cache<span>tens of KB, about 1 ns</span></div><div class="bx st" style="width:72%">L2 cache<span>about 1 MB, a few ns</span></div><div class="bx st" style="width:86%">L3 cache<span>tens of MB, about 10 to 20 ns</span></div><div class="bx st" style="width:100%">Main memory<span>many GB, about 100 ns</span></div><figcaption>Look at the top first. Each step down is larger and slower. Times are typical, not exact.</figcaption></figure>

**Step by step**

1. Look in L1.
2. If it's missing, look in L2 or L3.
3. Then go to memory.
4. Keep a copy on the way back.
5. Next time it is fast.

**Example in the lab *(made up for teaching)***

A test reads a list again and again and slowly makes it longer. The time per item jumps at 32 KB, at 2 MB and at 30 MB. Those are the sizes of the three caches in this made-up CPU.

</details>

### A cache is 32 KB, 8-way, with 64-byte lines. How is an address split?

**Answer.** Each set holds 8 lines of 64 bytes, which is 512 bytes. 32,768 divided by 512 is 64 sets. So 6 bits choose the byte in the line, 6 bits choose the set, and all the remaining upper bits are the tag, which is compared to know if the right line is there.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A set is a small group of places where a line may go. "8-way" means 8 places in each set. The tag says which of many possible lines is stored now.

It is the standard whiteboard question. Practise it with other numbers until it takes a minute.

<figure class="svp-fig"><div class="sp"><div class="bx" style="flex:20 1 0">Tag<small>20 bits</small></div><div class="bx" style="flex:6 1 0">Set<small>6 bits</small></div><div class="bx" style="flex:6 1 0">Byte<small>6 bits</small></div></div><figcaption>A 32-bit address, cut into three fields.</figcaption></figure>

**Step by step**

1. Line size 64 = 2⁶: 6 offset bits.
2. Size ÷ (ways × line) = 32,768 ÷ 512 = 64 sets.
3. 64 = 2⁶: 6 index bits.
4. The rest is the tag.
5. For a 48-bit address: 48 − 12 = 36 tag bits.

**Example in the lab *(made up for teaching)***

To test one set on purpose, use addresses that are 4,096 bytes apart, since 64 sets × 64 bytes = 4,096. Nine such addresses can't fit into 8 ways, so each round causes a miss. The miss counter must show it.

</details>

### What are pipeline hazards?

**Answer.** A pipeline works on several instructions at once, each in a different step. A hazard is when the next one can't go on. Data hazard: it needs a result that isn't ready. Control hazard: a branch isn't decided yet. Structural hazard: two need the same unit. The cures are forwarding, prediction and waiting.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Think of a kitchen line. The second cook can't put sauce on a dish that the first hasn't finished. Forwarding means handing over the dish directly, without putting it on the shelf first.

The logic that handles these cases is complex, so real bugs hide there.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Clock</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>Instr. 1</td><td>F</td><td>D</td><td class="hot">E</td><td>M</td><td>S</td><td></td></tr><tr><td>Instr. 2</td><td></td><td>F</td><td>D</td><td class="hot">E</td><td>M</td><td>S</td></tr></table></div><figcaption>F fetch, D decode, E execute, M memory, S save. Instruction 2 needs the result of instruction 1. It is ready after E, so forwarding hands it over in time.</figcaption></figure>

**Step by step**

1. Instruction 1 calculates A.
2. Instruction 2 needs A in the next cycle.
3. Forward A directly from the calculation unit.
4. If it comes from memory, wait one cycle.
5. For a branch, guess, and throw the work away if wrong.

**Example in the lab *(made up for teaching)***

A test generator makes pairs of instructions with 0, 1, 2 and 3 others between them. All pass except "load, then use" with no gap, after an interrupt. Without the generator nobody would have written this case by hand.

</details>

### What does virtual memory do on a GPU, and what does a page fault mean?

**Answer.** Programs use virtual addresses. A table, kept by the driver, says which physical memory each page belongs to, and a small cache called TLB remembers recent answers. A page fault means there is no valid entry for an address. The reason may be a program bug, a driver bug, or an old entry in the TLB.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A page is a block of memory, often 4 KB, 64 KB or 2 MB. This system keeps programs apart and lets memory be moved.

"Page fault" is one of the most common lines in a GPU failure log. You need to know what to do with it.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Virtual address</span></span><span><i aria-hidden="true">→</i><span class="bx">TLB: known already?</span></span><span><i aria-hidden="true">→</i><span class="bx">Page table</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Physical memory</span></span></div><figcaption>From a virtual address to memory.</figcaption></figure>

**Step by step**

1. Note the address, the engine, and read or write.
2. Was this address ever given out by the driver?
3. If never: a wrong address from a shader or program.
4. If it was freed: used too late, or an old TLB entry.
5. If it is valid now: check the timing of the table update.

**Example in the lab *(made up for teaching)***

The faulting address was valid until 3 microseconds earlier. The driver freed the page and reused it, and the TLB flush was sent but not waited for. It fails once in thousands of runs, and only when memory is nearly full.

</details>

### What is the difference between coherence and consistency, and why does it matter for a GPU?

**Answer.** Coherence is about one address: everyone agrees on its order of values. Consistency is about several addresses: in which order do others see my writes? GPUs have weak rules here, for speed. So the program must use barriers. A missing barrier looks like a hardware failure that comes and goes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A typical pattern: write the data, then set a flag that says "ready". The reader sees the flag. Is the data there? Only if the order was forced.

It separates people who know caches from people who can debug parallel systems.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Write the data</span></span><span><i aria-hidden="true">→</i><span class="bx">Release</span></span><span><i aria-hidden="true">→</i><span class="bx">Set the flag</span></span><span><i aria-hidden="true">→</i><span class="bx">Other thread sees the flag</span></span><span><i aria-hidden="true">→</i><span class="bx">Acquire</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Read the data</span></span></div><figcaption>The safe order.</figcaption></figure>

**Step by step**

1. Thread 1 writes the data.
2. It sets the flag.
3. Thread 2 sees the flag.
4. Without order, the data may still be on its way.
5. A release before the flag and an acquire after reading it force the order.
6. Test many timings, with small "litmus" programs.

**Example in the lab *(made up for teaching)***

The litmus test gives the forbidden result 3 times in 10 million, and only when both threads are in different Xe-cores. With the barriers in place it gives zero in a billion. If the forbidden result came even with barriers, it would be a hardware bug.

</details>

## Python and C++ coding

**From the job posting:** Required: 4+ years of C, C++ and Python scripting.

### Python: split a 32-bit register value into its named fields.

**Answer.** Shift the value right until the field starts at bit 0, then keep only the field's width with a mask. The mask for a width of n bits is `(1 << n) - 1`. Putting the fields in a table means that a new register needs no new code.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A register is a small storage place in the chip. Its 32 bits are often split into fields, for example 4 bits for the state and 1 bit for an error.

Reading registers is daily work in validation, so this is a natural first coding question.

<figure class="svp-fig"><div class="sp"><div class="bx" style="flex:8 1 0">error<small>= 1</small></div><div class="bx" style="flex:8 1 0">free<small>19 bits</small></div><div class="bx" style="flex:8 1 0">count<small>= 18</small></div><div class="bx" style="flex:7 1 0">state<small>= 5</small></div></div><figcaption>The value 0x80000125. Each field sits at a fixed place.</figcaption></figure>

**Step by step**

1. Write each field as name, lowest bit, width.
2. Shift right by the lowest bit.
3. Mask with the width.
4. Return a dictionary.
5. Test with a value that you worked out by hand.

**Example in the lab *(made up for teaching)***

The value 0x80000125 gives state 5, count 18 and error 1. On paper: the lowest 4 bits are 0101 = 5, the next 8 bits are 0001 0010 = 18, and bit 31 is 1.

**Show the code**

```python
FIELDS = [("state", 0, 4), ("count", 4, 8), ("error", 31, 1)]

def decode(value, fields=FIELDS):
    """Split a register value into named fields."""
    return {name: (value >> low) & ((1 << width) - 1)
            for name, low, width in fields}

assert decode(0x80000125) == {"state": 5, "count": 18, "error": 1}
```

Say aloud: "I test the highest bit too, because mistakes often hide at the ends."

</details>

### Python: read a large log and count the failures by type.

**Answer.** Read the file line by line, so that memory use stays small. Pick out the error type with a regular expression, and count with a `Counter`. Also count the lines that look like errors but don't match, because a parser that silently skips lines gives false comfort.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A regular expression is a pattern for finding text. A Counter is a dictionary that counts things for you.

A small log parser is the most likely live task.

**Step by step**

1. Ask what the format is, and how large the file is.
2. Go line by line.
3. Match the pattern and take the type.
4. Count.
5. Count what didn't match.
6. Print the largest first.

**Example in the lab *(made up for teaching)***

The tool reports 312 timeouts, 4 page faults and 19 unknown lines. The 19 turn out to be a new error type that no one had seen, since the old tool dropped them.

**Show the code**

```python
import re
from collections import Counter

PATTERN = re.compile(r"ERROR\s+\[(\w+)\]")

def count_errors(lines):
    """Return (count per type, number of error lines we could not read)."""
    found, unknown = Counter(), 0
    for line in lines:
        if "ERROR" not in line:
            continue
        match = PATTERN.search(line)
        if match:
            found[match.group(1)] += 1
        else:
            unknown += 1
    return found, unknown

sample = ["1 INFO start", "2 ERROR [timeout] gpu0", "3 ERROR [fault] gpu1",
          "4 ERROR [timeout] gpu0", "5 ERROR no type"]
counts, unknown = count_errors(sample)
assert counts == {"timeout": 2, "fault": 1} and unknown == 1
```

For a real file: `with open(path, errors="replace") as f: count_errors(f)`. It reads one line at a time, so 50 GB is no problem.

</details>

### Python: you have start and end times of GPU jobs that may overlap. How long was the GPU busy?

**Answer.** Sort the jobs by start time and walk through them. If a job starts before the current block ends, extend the block. If not, add the finished block to the total and begin a new one. Sorting takes n log n time, and the walk is linear.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Simply adding all durations counts overlapping time twice, so the GPU could seem 180% busy.

It is a classic interview problem in the clothes of a GPU trace. Real trace tools need it all the time.

<figure class="svp-fig"><svg viewBox="0 0 320 174" role="img" aria-label="Overlapping jobs count once. Busy time is 6 + 1 = 7."><text x="0" y="13">Jobs</text><rect x="0" y="20" width="98" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="49" y="38" text-anchor="middle">0 to 4</text><text x="0" y="71"></text><rect x="50" y="78" width="98" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="99" y="96" text-anchor="middle">2 to 6</text><rect x="225" y="78" width="23" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="236.5" y="96" text-anchor="middle"></text><text x="0" y="129">Busy</text><rect x="0" y="136" width="148" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="74" y="154" text-anchor="middle">6</text><rect x="225" y="136" width="23" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="236.5" y="154" text-anchor="middle">1</text></svg><figcaption>Overlapping jobs count once. Busy time is 6 + 1 = 7.</figcaption></figure>

**Step by step**

1. Sort by start.
2. Keep the start and end of the current block.
3. Next job overlaps: move the end if it is later.
4. No overlap: close the block and add it.
5. Don't forget the last block.

**Example in the lab *(made up for teaching)***

Jobs 0–4, 2–6 and 9–10 have a sum of 9. The real busy time is 7: one block from 0 to 6 and one from 9 to 10. The gap from 6 to 9 is where to look for lost performance.

**Show the code**

```python
def busy_time(jobs):
    """Total time when at least one job ran. jobs = [(start, end), ...]"""
    total = 0
    block_start = block_end = None
    for start, end in sorted(jobs):
        if block_end is None or start > block_end:
            if block_end is not None:
                total += block_end - block_start
            block_start, block_end = start, end
        else:
            block_end = max(block_end, end)
    if block_end is not None:
        total += block_end - block_start
    return total

assert busy_time([(0, 4), (2, 6), (9, 10)]) == 7
assert busy_time([]) == 0
assert busy_time([(0, 10), (2, 3)]) == 10   # one job inside another
```

A likely follow-up: "Now list the gaps." The gaps are the spaces between the blocks.

</details>

### Python: compare a good trace and a bad trace, and show the first difference.

**Answer.** Walk through both together and stop at the first pair that differs. Ignore what always changes, such as time stamps. Keep the last few lines in a small buffer, so you can show what happened just before. Also handle the case where one trace simply ends earlier.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The first difference is close to the cause. Later ones are mostly consequences.

This is the basic idea behind most trace analysis.

**Step by step**

1. Remove the time stamps.
2. Go through both traces in pairs.
3. Keep the last five lines.
4. Stop at the first difference.
5. Print position, both lines, and what came before.

**Example in the lab *(made up for teaching)***

Two traces with 8 million lines differ in 40,000 places. The first is at line 512,007: the good one says "credit returned" and the bad one skips it. The other 39,999 follow from that.

**Show the code**

```python
from collections import deque
from itertools import zip_longest

def strip_time(line):
    """'1050 dma start' -> 'dma start'"""
    return line.split(maxsplit=1)[1] if " " in line else line

def first_difference(good, bad, context=5):
    before = deque(maxlen=context)
    for number, (g, b) in enumerate(zip_longest(good, bad), start=1):
        g = None if g is None else strip_time(g.strip())
        b = None if b is None else strip_time(b.strip())
        if g != b:
            return {"line": number, "good": g, "bad": b, "before": list(before)}
        before.append(g)
    return None

good = ["10 start", "20 send", "30 credit", "40 done"]
bad = ["11 start", "22 send", "35 done"]
result = first_difference(good, bad)
assert result["line"] == 3 and result["good"] == "credit"
assert first_difference(good, good) is None
```

Name the limit yourself: if two units run in parallel, their lines may swap without any error. Then compare each unit's events separately.

</details>

### C++: wait for a "done" bit in a hardware register, safely.

**Answer.** Read the register in a loop until the bit is set, and always have a time limit. The pointer must be `volatile`, so that the compiler reads the hardware each time. After the time runs out, read once more, because the program may have been paused at a bad moment.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

`volatile` means "this value can change by itself, so don't remember it". Without it, the compiler may read once and loop for ever.

It is short, and it shows three habits: volatile, a time limit, and care with the last check.

**Step by step**

1. Note the start time.
2. Read the register.
3. Bit set: success.
4. Time over: read a last time, then report failure.
5. Otherwise, pause briefly and go on.
6. On failure, the caller saves the state.

**Example in the lab *(made up for teaching)***

A test without a time limit blocks a machine for a whole weekend. With a limit of 100 ms, the same failure is logged in 100 ms with the register value, and the machine goes on with the next test.

**Show the code**

```cpp
#include <cassert>
#include <chrono>
#include <cstdint>
#include <thread>

bool wait_done(const volatile std::uint32_t* reg, std::uint32_t mask,
               std::chrono::microseconds limit) {
    using clock = std::chrono::steady_clock;
    const auto end = clock::now() + limit;
    while (clock::now() < end) {
        if (*reg & mask) return true;
        std::this_thread::sleep_for(std::chrono::microseconds(1));
    }
    return (*reg & mask) != 0;   // last look: we may have been paused
}

int main() {
    volatile std::uint32_t fake = 0;
    assert(!wait_done(&fake, 1u, std::chrono::microseconds(200)));
    fake = 1;
    assert(wait_done(&fake, 1u, std::chrono::microseconds(200)));
}
```

Two likely follow-ups. `steady_clock` is used because the normal clock can jump. And `volatile` is right for registers, but it is **not** a tool for sharing data between threads; use `std::atomic` for that.

</details>

### C++: write a simple memory test that also finds address faults.

**Answer.** First write to every location a value that depends on its address, and then read everything back. If an address line is broken, two addresses share one place and the check fails. Then repeat with the inverted value, so that each bit is tested as 0 and as 1. Report address, expected and actual value.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Writing the same value everywhere can't find address faults, since a wrong place holds the same value.

It looks easy, and the weak point is easy to miss. Many people write, read and compare one word at a time, and that only tests the cache.

**Step by step**

1. Pass 1: write address-based values everywhere.
2. Read all and compare.
3. Pass 2: the same with every bit inverted.
4. On an error, keep address, expected and actual.
5. Make sure that the reads reach the memory, for example with a buffer larger than the cache.

**Example in the lab *(made up for teaching)***

A test that writes 0xAA everywhere passes. The address test fails: location 0x1000 holds the value for 0x3000. The two differ in address bit 13, so that line is the suspect.

**Show the code**

```cpp
#include <cassert>
#include <cstddef>
#include <cstdint>
#include <vector>

struct Fault { std::size_t index; std::uint32_t expected, actual; };

std::uint32_t pattern(std::size_t i, bool invert) {
    const auto v = static_cast<std::uint32_t>(i) * 2654435761u;  // mixes the bits
    return invert ? ~v : v;
}

std::vector<Fault> memory_test(volatile std::uint32_t* mem, std::size_t words) {
    std::vector<Fault> faults;
    for (bool invert : {false, true}) {
        for (std::size_t i = 0; i < words; ++i) mem[i] = pattern(i, invert);
        for (std::size_t i = 0; i < words; ++i) {
            const std::uint32_t got = mem[i];
            const std::uint32_t want = pattern(i, invert);
            if (got != want) faults.push_back({i, want, got});
        }
    }
    return faults;
}

int main() {
    std::vector<std::uint32_t> buffer(1 << 16);
    assert(memory_test(buffer.data(), buffer.size()).empty());
}
```

Compare `got ^ want` to see which bits are wrong. The same bit each time suggests a data line; whole wrong words suggest an address fault.

</details>

### C++: write a ring buffer for one writer and one reader thread, without a lock.

**Answer.** Use a fixed array and two counters. Only the writer changes `head`, and only the reader changes `tail`. The writer stores the item first, then publishes the new head with "release". The reader reads head with "acquire", so it also sees the item. Full and empty are found by comparing the counters.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A ring buffer is an array used in a circle. Command queues between a driver and a GPU work in the same way.

It joins C++, memory ordering and GPU knowledge in 20 lines, so it suits a senior interview.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td class="hot">item</td><td class="hot">item</td><td></td><td></td><td></td><td></td><td></td><td class="hot">item</td></tr></table></div><figcaption>A ring with 8 places. Head is 10 and tail is 7, so 3 items wait, in places 7, 0 and 1.</figcaption></figure>

**Step by step**

1. Head counts writes, and tail counts reads.
2. Full: head − tail equals the size.
3. Empty: head equals tail.
4. Write the item, then move head.
5. Read the item, then move tail.
6. Release and acquire keep that order visible to the other thread.

**Example in the lab *(made up for teaching)***

Without release and acquire, a test runs for hours on one type of CPU and fails in seconds on another, whose memory rules are weaker. The code was wrong on both; the first one only hid it.

**Show the code**

```cpp
#include <array>
#include <atomic>
#include <cassert>
#include <cstddef>
#include <optional>
#include <thread>

template <typename T, std::size_t N>
class Ring {
    static_assert(N && (N & (N - 1)) == 0, "N must be a power of two");
    std::array<T, N> slots_{};
    alignas(64) std::atomic<std::size_t> head_{0};  // changed by the writer only
    alignas(64) std::atomic<std::size_t> tail_{0};  // changed by the reader only
public:
    bool push(const T& item) {
        const auto head = head_.load(std::memory_order_relaxed);
        if (head - tail_.load(std::memory_order_acquire) == N) return false;  // full
        slots_[head % N] = item;
        head_.store(head + 1, std::memory_order_release);
        return true;
    }
    std::optional<T> pop() {
        const auto tail = tail_.load(std::memory_order_relaxed);
        if (head_.load(std::memory_order_acquire) == tail) return std::nullopt;  // empty
        T item = slots_[tail % N];
        tail_.store(tail + 1, std::memory_order_release);
        return item;
    }
};

int main() {
    Ring<int, 8> ring;
    constexpr int count = 100000;
    std::thread writer([&] {
        for (int i = 0; i < count; ++i)
            while (!ring.push(i)) std::this_thread::yield();
    });
    for (int i = 0; i < count; ++i) {
        std::optional<int> item;
        while (!(item = ring.pop())) std::this_thread::yield();
        assert(*item == i);
    }
    writer.join();
}
```

Why `alignas(64)`? It puts the two counters in different cache lines, so the two threads don't slow each other down. That is called false sharing.

</details>

### Python: a benchmark ran ten times on the old build and ten times on the new one. Is the new build really slower?

**Answer.** Don't compare two single numbers. Compare the medians, and ask if the difference is larger than the normal spread. A simple way without a formula is a shuffle test: mix all results, split them at random many times, and count how often chance alone gives a difference this large.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The median is the middle value, so one strange run doesn't move it. The spread is how much results differ when nothing has changed.

Performance validation makes this decision every day. False alarms cost as much trust as missed ones.

**Step by step**

1. Collect several runs, mixed in time: old, new, old, new.
2. Compare the medians.
3. Shuffle the labels thousands of times.
4. How often is the difference as large?
5. Rare, such as under 5%, and large enough to matter: report it.
6. Otherwise, collect more runs.

**Example in the lab *(made up for teaching)***

The new build is 1.1% slower, and the shuffle test says that chance does this in 38% of cases. No bug is filed. A second case is 3% slower with less than 1% chance, and it leads to a real compiler change.

**Show the code**

```python
import random
from statistics import median

def slowdown(old, new, tries=5000, seed=1):
    """Return (change in percent, chance of a slowdown this large by luck)."""
    diff = median(new) - median(old)
    mixed, rng, hits = list(old) + list(new), random.Random(seed), 0
    for _ in range(tries):
        rng.shuffle(mixed)
        hits += median(mixed[len(old):]) - median(mixed[:len(old)]) >= diff
    return 100 * diff / median(old), (hits + 1) / (tries + 1)

old = [100, 101, 99, 100, 102, 100, 101, 99, 100, 101]
new = [104, 103, 105, 104, 103, 104, 106, 104, 103, 105]
change, chance = slowdown(old, new)
assert 3 < change < 5 and chance < 0.01
same_change, same_chance = slowdown(old, old)
assert same_change == 0 and same_chance > 0.3
```

Say what the numbers are: here they are run times in milliseconds, so larger is worse. For frames per second the sign turns around.

</details>

## Scenarios

**From the job posting:** All duties, as situations: debugging, planning and people.

Practise aloud before you open an answer: say what you would do first, and why. The stories and numbers are made up for teaching.

### A test passed yesterday and fails today. Everyone says that nothing changed. What do you do?

*Debugging*

**Answer.** Something did change, so I look for it. First I save the failing logs. Then I compare yesterday's and today's versions of driver, firmware, test and operating system, and the machine and the room. I put one thing back at a time until the test passes again. The last thing I put back is the lead.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A computer has many parts that update by themselves. A "version" is the exact build of each one. Comparing a good state with a bad state is the simplest and strongest debug method.

It shows if you work with facts. "Nothing changed" is an opinion until the versions are compared.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Save the logs</span></span><span><i aria-hidden="true">→</i><span class="bx">List what differs</span></span><span><i aria-hidden="true">→</i><span class="bx">Put one thing back</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Passes again? Found</span></span></div><figcaption>Compare good and bad, then put things back one at a time.</figcaption></figure>

**Step by step**

1. Run the test again: does it still fail?
2. Save logs and all version numbers.
3. Compare them with the last good run.
4. List the differences, also cables, room temperature and who used the machine.
5. Put back one difference at a time.
6. Confirm by switching it back and forth twice.

**What each result tells you**

| What you see | What it tells you |
|---|---|
| An automatic update ran at night | Go back to the old version and test |
| All versions are equal | Look at the machine, the cable or the temperature |
| Yesterday's version fails too | It was never stable, or the hardware changed |

**How it could end *(made up for teaching)***

The versions differ in one place: the operating system updated itself at 3 a.m. and brought a new compiler library. With the old library the test passes. The team turns off automatic updates on lab machines.

**What they may ask next**

**"What if you can't find any difference?"** Then I'd ask if it really passed yesterday. A test that fails 1 time in 5 can easily pass once by luck, so I'd run it 20 times on both setups.

</details>

### Ten cards run the same test. Nine pass and one always fails. What is your next step?

*Debugging*

**Answer.** I swap. I put the failing card in a machine where a good card passed, and the good card in its place. If the failure moves with the card, the card is the suspect. If it stays with the machine, the slot, power or cable is. It takes ten minutes and removes half of the possible causes.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Swapping is called an A-B-A test: good, bad, good again. You change only one thing, so the result has only one explanation.

Many people start by reading code. The interviewer wants to see the cheap test first.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th></th><th>Machine 1</th><th>Machine 2</th></tr><tr><td>Before</td><td>card A: pass</td><td class="hot">card B: fail</td></tr><tr><td>Card fault</td><td class="hot">card B: fail</td><td>card A: pass</td></tr><tr><td>Machine fault</td><td>card B: pass</td><td class="hot">card A: fail</td></tr></table></div><figcaption>Swap the cards and see where the failure goes.</figcaption></figure>

**Step by step**

1. Note serial numbers and slots before you touch anything.
2. Swap the failing card with a good one.
3. Run the same test on both.
4. Swap back, to be sure that it wasn't a loose contact.
5. Then study the part that carries the failure.

**What each result tells you**

| After the swap | Next step |
|---|---|
| The failure follows the card | Compare its voltage, temperature and error counters with a good card |
| It stays with the machine | Check slot, power cable, host settings |
| It disappears | A loose contact. Put it back and see if it returns |
| It needs this card and this machine | Two weak parts together. Measure the margin of both |

**How it could end *(made up for teaching)***

The failure follows the card. Its memory errors are all on one memory chip. An X-ray shows a poor solder joint there. The design is fine, so the finding goes to manufacturing and not to the design team.

**What they may ask next**

**"So one bad card in ten is just bad luck?"** Not yet. One in ten is a high rate. I'd ask how many of all the cards built show it, and if they come from the same production week.

</details>

### You plug in a new GPU card, and the computer doesn't see it at all. Walk me through it.

*Debugging*

**Answer.** I go from power to software. Does the card get power, and do its lights and fan react? Is the reset released? Then I check if the PCIe link trained, and then if the computer lists the device. On Linux, `lspci` shows all PCIe devices. If it isn't in that list, the driver can't be the cause.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

At start, the computer asks each PCIe slot "who is there?". This is called enumeration. A device answers only if it has power, a clock, a finished reset and a working link.

It is a daily lab situation, and the right order saves hours of driver work that can't help.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Power</span></span><span><i aria-hidden="true">→</i><span class="bx">Clock</span></span><span><i aria-hidden="true">→</i><span class="bx">Reset ends</span></span><span><i aria-hidden="true">→</i><span class="bx">Link trains</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Computer lists it</span></span><span><i aria-hidden="true">→</i><span class="bx">Driver</span></span></div><figcaption>The card appears only when every step has worked.</figcaption></figure>

**Step by step**

1. Seat the card again and check the power cables.
2. Measure the main supplies.
3. Check the reference clock and that reset ends.
4. Try another slot and a known good card.
5. Look at the link state in the host's registers.
6. If the device is listed but has no driver, only now look at software.

**What each result tells you**

| What you see | Where to look |
|---|---|
| No power on a rail | Regulator, short or cable |
| Power good, no link | Clock, reset, or the card isn't ready in time |
| Listed, but the vendor number reads all ones | The link was lost after start |
| Listed correctly, no driver | Software or firmware |

**How it could end *(made up for teaching)***

Power and clock are fine. The card appears after a restart of the computer, and never after a cold start. The card needs 1.2 seconds to get ready, and the computer looks after one second. The card's firmware must start its link earlier.

**What they may ask next**

**"Why did the restart help?"** The card kept its power during the restart, so it was ready long before the computer looked again.

</details>

### The monitor stays black, but the GPU runs compute tests without errors. Where do you start?

*Debugging*

**Answer.** The cores and memory work, so I look only at the display path. I'd ask in order: does the GPU notice the monitor, did it read the monitor's abilities, did the link train, and are pixels being sent? Each question splits the path. Trying another monitor and cable comes first, because it takes one minute.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The monitor sends a signal called hot-plug when it is connected. It also holds a small data block called EDID, which lists the picture sizes it can show.

It tests if you can use what already works to make the problem smaller.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Picture in memory</span></span><span><i aria-hidden="true">→</i><span class="bx">Pipe</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Test picture enters here</span></span><span><i aria-hidden="true">→</i><span class="bx">Link</span></span><span><i aria-hidden="true">→</i><span class="bx">Monitor</span></span></div><figcaption>The test picture enters in the middle, so it cuts the path in two.</figcaption></figure>

**Step by step**

1. Try a known good cable and monitor.
2. Is hot-plug seen?
3. Can the GPU read the EDID?
4. Did link training finish?
5. Is the pipe on, and is there an underrun?
6. Show a built-in test picture, which doesn't use memory.

**What each result tells you**

| What you see | What it means |
|---|---|
| No hot-plug | Cable, connector or its pin |
| Hot-plug, but no EDID | The slow side channel is broken |
| Training fails | Signal quality, speed or lanes |
| Test picture works, desktop doesn't | The path from memory to the pipe |

**How it could end *(made up for teaching)***

Hot-plug and EDID are fine and training passes. The test picture appears, and the desktop stays black. So the link is good. The address of the picture in memory was zero, because the driver had set it before the memory was ready.

**What they may ask next**

**"Why use the built-in test picture?"** It is made inside the display engine. It cuts the path in two halves with one setting.

</details>

### A video plays smoothly, but all colours are wrong: faces are green. What do you think?

*Debugging*

**Answer.** The shapes are right, so decoding probably works. Wrong colours suggest that the data is right and read in the wrong way: the two colour parts are swapped, the format is wrong, or the wrong conversion is used. I'd check the raw decoder output first, before any conversion to screen colours.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Video is stored as brightness (Y) and two colour values (U and V), not as red, green and blue. NV12 is a common format: first all Y, then U and V in turn. Both sides must agree on this order.

It shows that you understand the media path and can tell a wrong picture from wrongly read data.

<figure class="svp-fig"><div class="bx st">Y: brightness<span>full size</span></div><div class="bx st">U and V in turn<span>half size</span></div><figcaption>NV12 in memory. If the reader starts the colour part at the wrong line, the colours are wrong.</figcaption></figure>

**Step by step**

1. Look at the brightness alone: is the picture right in black and white?
2. Compare the decoder output with the reference by checksum.
3. If equal, the error comes later.
4. Check the format, the U and V order and the start address.
5. Check which conversion table is used.

**What each result tells you**

| What you see | First suspect |
|---|---|
| Red and blue exchanged | U and V are swapped, or red and blue in the output |
| Strong green everywhere | Colour data is missing or read as zero |
| Colours slightly pale or dark | Wrong conversion table or value range |
| Colours moved to one side | Wrong start address or line length of the colour part |

**How it could end *(made up for teaching)***

The decoder checksum is right. The colour part starts after line 1,088, because the hardware rounds 1,080 up to a multiple of 16. The next step read it from line 1,080. The first lines were empty, and the rest was shifted.

**What they may ask next**

**"Whose bug is it?"** The decoder did what its specification says. The reader used the wrong height. I'd also ask why the test videos never had a height that needs rounding.

</details>

### A memory test normally takes ten minutes. Tonight it finished in two seconds and says PASS. Do you accept it?

*Debugging*

**Answer.** No. A pass that is too fast means that the work wasn't done. I'd calculate how long the work must take, and check how much memory was really touched. Then I'd put a deliberate error into memory. If the test still says PASS, it can't find anything.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bandwidth is how many bytes move each second. If 100 GB must be written and read at 400 GB/s, half a second is the lowest possible time for one pass. Many passes need many times that.

A false pass is worse than a failure, because everyone stops looking.

**Step by step**

1. Read the log: how many bytes and passes?
2. Calculate the shortest possible time.
3. Compare with the performance counters.
4. Put in an error on purpose.
5. Find why the work was skipped.
6. Make the test fail by itself when it does too little.

**What each result tells you**

| What you find | Cause |
|---|---|
| Zero bytes tested | A wrong setting, such as an empty size |
| Bytes right, counters low | The data stayed in the cache |
| The planted error is found | The test works, and only the time limit was changed |
| It isn't found | The checker is broken. Old results are in doubt too |

**How it could end *(made up for teaching)***

A new script passes the size as text, and the test reads it as zero. It tests nothing and finds no error. All results since the script changed, six days in total, are marked as "not valid" and run again.

**What they may ask next**

**"How do you prevent this?"** Every test reports how much work it did, and the system refuses a pass below a minimum. And each checker is tested with a planted error once a week.

</details>

### On Monday you get a new feature to validate, and a 40-page specification. What do you have by Friday?

*Planning*

**Answer.** By Friday I'd have a one-page summary, a list of risks, a first test list and my open questions. I read for what can go wrong, and not to learn it by heart. I'd talk with the designer early, run one very simple test by midweek, and show the plan to two people for comments.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A specification describes what the feature should do. A test plan turns each promise in it into something that you can check.

It shows how you start with little information, which is the normal state in validation.

**Step by step**

1. Monday: read it once, and note every limit and every "must".
2. Tuesday: ask the designer what worries them most.
3. Wednesday: make the simplest test run, even on a simulator.
4. Thursday: rank the risks and write tests for the top five.
5. Friday: review, and list what is unclear.

**Make it concrete**

Good questions for the designer:

- What is new, and what was copied from the last chip?
- Which part changed most often in the last month?
- What did you not have time to check?
- What will the driver really use?

**How it could end *(made up for teaching)***

Page 31 says that a queue has 64 entries, and page 12 says 32. The designer didn't know about the difference. A question on Tuesday finds a mistake that would have cost weeks later.

**What they may ask next**

**"What if the specification isn't finished?"** I'd write my assumptions down and send them to the owner. A wrong assumption that people can read gets corrected quickly.

</details>

### Your manager stops at your desk and asks, "Is the chip OK, yes or no?" You don't know yet. What do you say?

*People*

**Answer.** I say what I know, what I don't know, and when I will know. For example: "Memory and PCIe look good on ten chips. Display has one open failure, and I don't know its cause. I'll have an answer on Thursday at noon." A guess that sounds sure would help for a minute and hurt for a month.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Managers must plan with incomplete facts. They can handle "I don't know yet". They can't handle a "yes" that turns into a "no".

The interviewer checks if you stay honest and useful under pressure.

**Step by step**

1. Begin with the answer you do have.
2. Name the open point in one sentence.
3. Say how serious it could be.
4. Give a time for the next update.
5. Keep that time, even if nothing is new.

**Make it concrete**

Compare the two answers:

- **Weak:** "Mostly yes, I think. We're still looking at some things."
- **Strong:** "Two of three areas are ready. The third could delay us by a week. I'll know on Thursday."

**How it could end *(made up for teaching)***

On Thursday the cause is still unknown. The engineer writes at noon anyway: "Not solved. Two causes are ruled out. Next update tomorrow at four." The manager moves a meeting and thanks them for the warning.

**What they may ask next**

**"And if they insist on yes or no?"** Then: "If you need one word today, it is no, because one failure is open." The safe word is the honest one.

</details>

### A colleague leaves tomorrow, and you take over their half-solved bug. What do you do today?

*People*

**Answer.** I sit down with them for an hour, and I ask them to show me the failure on the real machine. Notes come second. I want to be able to repeat the failure alone before they go. I also ask what they already tried, what they suspect, and what they aren't sure about.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A handover moves knowledge from one person to another. The most valuable part is usually not written down: small tricks, wrong paths and doubts.

Validation projects are long and people move. It is also what your present team will need if you change jobs.

**Step by step**

1. Watch them make it fail.
2. Make it fail yourself while they watch.
3. Write the exact steps, versions and machine names.
4. List what was ruled out, and with what proof.
5. Ask for their best guess.
6. Get the access rights and files before they leave.

**Make it concrete**

Questions to ask before they go:

- What would you try next, if you stayed?
- Which result surprised you?
- Which of your conclusions are you least sure of?
- Who else knows about this?

**How it could end *(made up for teaching)***

The notes say "fails after 10 minutes". On the machine, the colleague first closes the lid of the test box "because it's faster". That is heat, and nobody had written it down. It becomes the key to the bug.

**What they may ask next**

**"What if they've already left?"** I'd start by repeating the failure from the notes. I'd treat each old conclusion as a claim, and check the cheap ones again.

</details>

### Memory errors appear only after the card has been running hot for an hour. How do you find out why?

*Debugging*

**Answer.** Heat affects both the memory cells and the wires to them. I'd find out which by looking at the pattern: the same address each time points to cells, and the same data line at many addresses points to the connection. Then I'd control the temperature myself instead of waiting an hour, and change one setting at a time.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A DRAM cell loses its charge faster when it is hot, so it needs refresh more often. The timing found by training when the card was cold may also no longer fit when it is hot.

Heat is behind many "after some time" failures. The skill is to separate time from temperature.

**Step by step**

1. Is it time or heat? Warm the card with a heater at once.
2. Note address, bit, row and temperature of each error.
3. Sort them: cells or lines?
4. Double the refresh rate and look again.
5. Train again while hot and look again.
6. Compare with other cards.

**What each result tells you**

| The change that helps | What it means |
|---|---|
| More refresh | Cells lose their charge too early |
| New training while hot | The timing moved with temperature |
| Slightly lower memory speed | Little margin on the connection |
| None of them | Look at the supply voltage or the controller |

**How it could end *(made up for teaching)***

With a heater, the errors come after two minutes, so it is heat and not time. All are on one group of 8 data lines. New training while hot removes them. The product already has periodic training, but a firmware setting had switched it off.

**What they may ask next**

**"Is more refresh a good fix?"** It proves the cause, but it costs speed and power. I'd ask for the real fix and use refresh only as a temporary measure.

</details>

### The log says "page fault" and names the media engine. Is the media engine broken?

*Debugging*

**Answer.** Not necessarily. A page fault says that the engine used an address with no valid entry. The engine may have been given a wrong address, or a right one that was removed too early. I'd ask where the address came from. The engine that reports the fault is often only the messenger.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Each program sees its own virtual addresses, and a page table turns them into places in memory. The fault log usually gives the address, the engine, and whether it was a read or a write.

Blaming the block in the error message is the most common mistake in system debug.

**Step by step**

1. Write down address, engine, read or write.
2. Search the driver's log: was this address ever given out?
3. If yes, when was it freed?
4. How far is it from the end of a valid buffer?
5. Repeat with the smallest video that fails.
6. Then decide: engine, driver or program.

**What each result tells you**

| The address is... | Likely cause |
|---|---|
| A little past the end of a buffer | The engine reads ahead, or the buffer is too small |
| Freed a moment before | The driver removed it too early |
| Zero or near zero | A pointer was never set |
| Completely random | Damaged command or damaged memory |

**How it could end *(made up for teaching)***

The address is 64 bytes after the end of the video buffer. The engine always reads one block ahead, as its specification says. The driver must add 64 spare bytes, and it forgot this for one video format.

**What they may ask next**

**"Then why did it pass for months?"** The memory after the buffer was usually valid by luck. A new way of placing buffers left an empty page there, and showed the old mistake.

</details>

### One game shows missing objects. All other games look right. How do you find the cause?

*Debugging*

**Answer.** I'd record the frame, so the same drawing commands can be replayed without the game. Then I step through the commands until the object should appear and doesn't. That gives one single draw command. From there I check each stage for this one object: its corner points, its pixels, the depth test and the blending.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A frame capture stores all commands and data of one picture. A draw command tells the GPU to draw one group of triangles. A frame may have thousands of them.

It joins graphics knowledge with a general rule: turn a large, moving problem into a small, fixed one.

**Step by step**

1. Capture one bad frame.
2. Replay it: does it still fail?
3. Find the draw command of the missing object.
4. Are its triangles in the right place?
5. Are its pixels removed by the depth test?
6. Replay the same capture on another GPU and on a software renderer.

**What each result tells you**

| Result of the replay | Suspect |
|---|---|
| Also wrong on other GPUs | The game itself |
| Wrong only with the new driver | Driver or shader compiler |
| Wrong only on the new chip | Hardware or a missing workaround |
| The replay is correct | Timing, or something outside the frame |

**How it could end *(made up for teaching)***

The object is thrown away by the depth test. Its depth is almost equal to the wall behind it. The new chip runs the fast, coarse test with a slightly different rounding. The coarse test must never remove a pixel that could be visible, so this is a hardware bug with a small test case.

**What they may ask next**

**"The game team says that it works on other brands. So is it our fault?"** It is a hint and not proof. A game can break the rules of the API and still work by luck elsewhere. I'd run the API's checking tool on it.

</details>

### After the GPU wakes from sleep, the first job gives a wrong result. The second and all later ones are right. Why?

*Debugging*

**Answer.** Something isn't ready or isn't restored when the first job starts, and the first job itself repairs it. I'd look for state that wasn't saved, a cache with old content, or a unit that needs more time after waking. I'd compare all registers before sleep and after waking, before any job runs.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In deep sleep, parts of the chip lose power and forget everything. Before sleeping, important values are copied to memory. After waking, they are written back. A value that nobody put on the list is lost.

The word "first" is the clue. Interviewers want to see that you use it.

<figure class="svp-fig"><svg viewBox="0 0 320 58" role="img" aria-label="Only the first job after waking is wrong."><text x="0" y="13">GPU</text><rect x="0" y="20" width="53" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="26.5" y="38" text-anchor="middle">job: right</text><rect x="55" y="20" width="43" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="76.5" y="38" text-anchor="middle">sleep</text><rect x="100" y="20" width="73" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="136.5" y="38" text-anchor="middle">job: wrong</text><rect x="175" y="20" width="73" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="211.5" y="38" text-anchor="middle">job: right</text></svg><figcaption>Only the first job after waking is wrong.</figcaption></figure>

**Step by step**

1. Dump registers before sleep.
2. Dump them again after waking, before any work.
3. Compare: what differs?
4. Add a delay before the first job: does it help?
5. Clear the caches before the first job: does it help?
6. Use a lighter sleep: which part of the power-down matters?

**What each result tells you**

| What helps | What it means |
|---|---|
| Restoring one register | It is missing from the save list |
| A short delay | A unit reports "ready" too early |
| Clearing the caches | Old data survived, or the "empty" mark was lost |
| A lighter sleep state | The cause is in the part that keeps power there |

**How it could end *(made up for teaching)***

One rounding setting is 0 after waking and was 2 before. The driver sets it at the end of each job, so the second job is right. The setting is added to the save list, and a new test compares all registers after every wake.

**What they may ask next**

**"How would you find this without a customer?"** Fill every register with an unusual value before sleep, and check them all after waking. Default values hide this bug.

</details>

### Copying data from the host to the GPU is fast. From the GPU to the host it is four times slower. What do you check?

*Debugging*

**Answer.** The link has the same speed in both directions, so I look at what differs. Is the copy done by the GPU's copy engine, or does the CPU read the data itself? CPU reads across PCIe are very slow, because the CPU waits for each small answer. Then I check packet sizes and the memory on the host side.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DMA means that a device moves the data by itself. A write over PCIe is sent and forgotten. A read needs a question and an answer, so it depends on how many questions may be open at once.

It checks if you know that reads and writes behave differently on PCIe.

**Step by step**

1. Check link speed and width while the copy runs.
2. Who moves the data: CPU or copy engine?
3. Test several sizes, from 4 KB to 1 GB.
4. Check the maximum packet size on both sides.
5. Is the host memory near this slot, or behind the second processor?
6. Compare with a simple tool that you trust.

**What each result tells you**

| What you see | Suspect |
|---|---|
| Only small copies are slow | Start-up cost of each copy |
| All sizes slow, the CPU core is at 100% | The CPU reads the data itself |
| Slow only on one processor | Host memory is on the far side |
| Slow and with link errors | Signal quality, with packets sent again |

**How it could end *(made up for teaching)***

The CPU core is at 100% during the slow copy. The test used a simple `memcpy` from GPU memory for this direction. After changing it to the copy engine, both directions reach the same speed. The hardware was never slow.

**What they may ask next**

**"Is a slow test then not a finding?"** It is. If our test did it, customers will do it too. I'd ask for a warning in the guide.

</details>

### Two machines look identical, but one is 10% slower in every run. How do you find the difference?

*Debugging*

**Answer.** I first swap the GPU cards. If the slowness stays with the machine, I compare settings: firmware, power limit, memory setup, PCIe width, cooling and background programs. I'd use a script that collects everything from both machines and shows only the differences. People overlook things, and scripts don't.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

"Identical" usually means the same parts list. The settings can still differ: a BIOS option, a memory module in the wrong slot, or a dusty fan.

Unequal machines spoil all performance results, so finding this early matters.

**Step by step**

1. Repeat five times on each: is 10% larger than the normal spread?
2. Swap the cards.
3. Collect all settings and compare them.
4. Log clocks, power and temperature during the run.
5. Run small tests for the CPU, memory and PCIe alone.
6. Fix it, and check that the gap is gone.

**What each result tells you**

| What you see | Suspect |
|---|---|
| The gap follows the card | Chip quality, power limit or cooling of the card |
| Only jobs with much host work are slow | CPU speed or host memory |
| Lower GPU clock at the same load | Heat or a power limit |
| Slower only after ten minutes | Cooling |

**How it could end *(made up for teaching)***

The gap stays with the machine. Jobs that run only on the GPU are equal. The host memory test shows half the bandwidth, because one memory module isn't fully in its slot. The computer started with one channel and gave no warning.

**What they may ask next**

**"How do you stop it from happening again?"** A two-minute health check runs before each test night, and it compares every machine with a stored reference.

</details>

### After a firmware update, idle power rises from 20 to 45 watts. All tests still pass. What now?

*Debugging*

**Answer.** I treat it as a real failure, since power is part of the goal. I'd confirm that the old firmware still gives 20 W on the same card. Then I'd check which sleep states the chip reaches while idle. Most likely, something now keeps one part awake. I'd find who is asking for it.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An idle GPU saves energy by switching parts off in steps. One unit that says "I still need the clock" can keep a large part of the chip awake. The time spent in each state is called residency.

A functional pass can hide a power failure. The job includes performance, power and area goals.

**Step by step**

1. Go back to the old firmware: 20 W again?
2. Read the residency of each sleep state.
3. Find the deepest state that is no longer reached.
4. Which unit blocks it?
5. What did the update change there?
6. Disconnect monitor and network to see if an outside cause is involved.

**What each result tells you**

| What you see | Suspect |
|---|---|
| The deepest state is never reached | One unit keeps asking for clock or power |
| Reached, but left 1,000 times a second | A timer or a polling loop |
| All states as before, power still high | A voltage setting, or the measurement |
| Only with a monitor connected | The display path keeps memory awake |

**How it could end *(made up for teaching)***

The chip leaves deep sleep every millisecond. The new firmware reads a temperature sensor 1,000 times a second, and the old one did it once. Changing it back to once gives 21 W. A power check is added to the release tests.

**What they may ask next**

**"Does 25 watts matter?"** In a data center with 10,000 cards it is 250 kilowatts, day and night, for doing nothing.

</details>

### Last week's emulation model booted. This week's hangs during boot, and 120 design changes went in. What do you do?

*Debugging*

**Answer.** I don't read 120 changes. I cut the list in half: build a model with the first 60 and test it. Each test removes half of the rest, so about seven builds find the change. While they run, I compare the last boot message and the signals with last week's model, because that may be faster.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

This halving is called bisection. 120, 60, 30, 15, 8, 4, 2, 1: seven steps. Boot is the start sequence in which the chip wakes and loads its first code.

Emulation is the main requirement of this job, and broken builds are the most common problem with it.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Build</th><th>Changes left</th></tr><tr><td>Start</td><td>120</td></tr><tr><td>1</td><td>60</td></tr><tr><td>2</td><td>30</td></tr><tr><td>3</td><td>15</td></tr><tr><td>4</td><td>8</td></tr><tr><td>5</td><td>4</td></tr><tr><td>6</td><td>2</td></tr><tr><td>7</td><td class="hot">1</td></tr></table></div><figcaption>Each build removes half of the changes.</figcaption></figure>

**Step by step**

1. Did anything besides the design change: tool, memory model, firmware?
2. Where does the boot stop? Compare the last message.
3. Group changes by block, and start with the blocks used at that point.
4. Build and test the middle version.
5. Repeat with the bad half.
6. Confirm: remove only that change from the new model.

**What each result tells you**

| What you see | What it means |
|---|---|
| The old design fails with the new tool | It isn't the design at all |
| The hang is always at the same address | A good lead: look at that block's changes |
| The place changes each time | Timing, or a value that is never set |
| Two changes fail only together | Bisection finds the later one. Check its partner too |

**How it could end *(made up for teaching)***

Boot stops while it waits for the memory to say "ready". Only 6 of the 120 changes touch memory. The third one renamed a signal, and the emulator's memory model still used the old name, so nobody answered. It takes two builds, not seven.

**What they may ask next**

**"Each build takes eight hours. Is there a faster way?"** Yes: use the comparison of signals to choose, build several versions at the same time if machines are free, and test each change in a small boot test before it goes in.

</details>

### The first chips arrive in four weeks. How do you make sure that the team is ready?

*Planning*

**Answer.** I'd make sure that the first day has no surprises except from the chip. All boards, tools, scripts and tests should already run on something else: the last chip, an FPGA or the emulator. I'd write the order of the first 48 hours, with names, and rehearse it once. I'd also agree on what we do if there is no sign of life.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Bring-up is the first time a new chip is switched on. Time is very expensive then, because many teams wait for the result.

It is a planning question with a clear right idea: move every problem that isn't the chip to before the arrival.

**Step by step**

1. Week 1: list everything that is needed, and who owns it.
2. Week 2: test each board without a chip: voltages, clocks, cables.
3. Week 3: run the bring-up scripts on the emulator or the old chip.
4. Week 4: rehearse the first day, and prepare spare parts.
5. Day 1: power, clock, reset, ID, first code.
6. Report twice a day.

**Make it concrete**

What people forget:

- A second person for each key skill, since day one can last 20 hours.
- Expected values next to each step, such as "0.80 V ± 2%".
- Access to the lab, licences and the network for every person.
- A rule for who may change the setup.

**How it could end *(made up for teaching)***

In the rehearsal, the debug cable doesn't fit the new board. The right one takes nine days to arrive. Found in week 3, it is an email. Found on day one, it would have stopped five teams.

**What they may ask next**

**"What do you do if the chip is dead on day one?"** Measure the current, compare it with the expected value, try a second chip and a second board, and then go through power, clock and reset in order.

</details>

### Only five working chips arrive, and four teams want them. How do you share them?

*Planning*

**Answer.** I share them by what the project must learn first, and not by who asks loudest. Early on, tests that can stop the whole project get the chips. I'd make a table by shift, so that machines are used day and night. One chip stays safe as a reference, and risky tests, such as high voltage, come last.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

First samples are rare and can't be replaced quickly. A reference chip, often called a golden unit, is kept untouched so that you can compare later.

Limited resources are normal. They want to see a fair rule that you can explain.

**Step by step**

1. Ask each team: which question will you answer, by when, and does it block others?
2. Rank by the damage of not knowing.
3. Give time slots, not chips for ever.
4. Let teams work remotely, so a slot can be at night.
5. Put destructive tests last.
6. Review the table every two days.

**Make it concrete**

| Chip | Use |
|---|---|
| 1 | Kept as a reference, used only for comparison |
| 2 and 3 | Boot, memory and PCIe, because everyone depends on them |
| 4 | Display and media, by day and by night |
| 5 | Power and performance, later the voltage stress |

**How it could end *(made up for teaching)***

The performance team wants a chip at once. The memory still runs at half speed, so their numbers would be useless this week. They agree to wait three days and get a full weekend on two chips in return.

**What they may ask next**

**"A team is angry with your decision. What do you do?"** I'd show the ranking and ask what I've missed. If they have a new fact, I change the plan. If not, the project lead can decide between us.

</details>

### The chip comes two weeks late, but the end date stays. Your test plan needs six weeks, and you have four. What do you cut?

*Planning*

**Answer.** I cut by risk, and I make the cut visible. Tests for data loss, hangs and new features stay. I shorten long runs, use more machines at once, and drop repeats that never found anything. What was already proven in emulation gets only a short check. Then I show the lead what we skip, and what it could cost.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Risk means how likely a bug is, times how much it would hurt. A plan ranked by risk can be cut from the bottom.

Everybody cuts tests. Few people can say exactly what risk they took.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th></th><th>Small damage</th><th>Large damage</th></tr><tr><td>Unlikely</td><td>cut first</td><td>short test</td></tr><tr><td>Likely</td><td>short test</td><td class="hot">always keep</td></tr></table></div><figcaption>Rank by both. Cut from the bottom.</figcaption></figure>

**Step by step**

1. Rank all tests by risk.
2. Can some run in parallel on more machines?
3. Can some run earlier, on the emulator, while you wait?
4. Cut from the bottom of the list.
5. Write down each cut and its risk.
6. Let the project lead agree to it in writing.
7. Plan the skipped tests for after the release.

**Make it concrete**

A simple way to show it:

| Option | Time | Risk |
|---|---|---|
| Full plan | 6 weeks | The lowest |
| Run in parallel, with 8 more machines | 4.5 weeks | Almost the same |
| Also drop the low-risk repeats | 4 weeks | A rare old bug could return |

**How it could end *(made up for teaching)***

Of 900 tests, 200 have found nothing on three chips in a row. They take 25% of the time. They are run once at the end, not every night. Together with four borrowed machines, the plan fits into four weeks.

**What they may ask next**

**"The lead says: just test faster."** I'd answer with the table: "With eight more machines I can. Without them, these are the tests we'd skip. Which do you prefer?"

</details>

### You find a mistake in a report that you sent last week. The result was too good. Nobody has noticed. What do you do?

*People*

**Answer.** I tell people today. First I check the size of the mistake, so I can say what is really true. Then I write to everyone who got the report: what was wrong, the right number, and what it changes. I don't hide it in the next version. Someone may be making a decision with the wrong number right now.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A validation team sells one thing: trust. One hidden mistake costs more trust than ten open ones.

It is a test of honesty, and there is only one acceptable direction.

**Step by step**

1. Check the mistake calmly, but on the same day.
2. Find out who used the number, and for what.
3. Call the most affected person first.
4. Send the correction, with the change at the top.
5. Explain the cause in one sentence.
6. Add a check, so it can't happen again.

**Make it concrete**

A good correction is short:

"Correction to my report of December 14. The memory bandwidth is 1.21 TB/s, not 1.34. I counted one warm-up run twice. The goal of 1.25 is therefore **not** met. The new report is attached, and I'm looking at the cause."

**How it could end *(made up for teaching)***

The performance lead had planned to announce the number on Friday. The call on Wednesday stops it in time. The lead isn't happy, but says, "I'd rather hear it from you than from a customer."

**What they may ask next**

**"What if the mistake is tiny?"** If it changes no decision, a line in the next report is enough. It still gets written down.

</details>

### An AI model gives slightly different answers each time, on the same GPU with the same input. There are no errors. Is the hardware broken?

*Debugging*

**Answer.** Maybe not. Computers round numbers, so adding the same numbers in a different order can change the last digits. Parallel jobs often add in a different order each time. I'd force a fixed order first. If results still differ, I'd look for real corruption: the same small calculation repeated many times must give identical bits.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

In floating-point maths, (a + b) + c isn't always equal to a + (b + c). A run is deterministic if the same input always gives exactly the same bits.

It separates harmless variation from silent data corruption, which is one of the most serious failures of an AI chip.

**Step by step**

1. Turn on the software's deterministic mode, and fix the random seeds.
2. Still different? Compare after each layer, and find the first that differs.
3. Repeat only that calculation a million times.
4. Do all differing results come from the same core?
5. Run it on another card.
6. Change voltage and temperature: does the rate move?

**What each result tells you**

| What you see | What it means |
|---|---|
| Identical in deterministic mode | Only the order of adding. No hardware fault |
| Tiny differences, on all cards | The software is still not fixed in some place |
| Large, rare errors on one card | Suspect that card |
| Always the same core | A weak unit. Test at a slightly higher voltage |

**How it could end *(made up for teaching)***

In deterministic mode, nine cards give identical bits. The tenth differs about once an hour, always in core 14, and more often at low voltage. It isn't rounding. The card is taken out, and the test is added to the factory check.

**What they may ask next**

**"A customer says: small differences don't matter."** From the order of adding, they usually don't. From a broken core, the next error can be a large one. The size of one error tells you nothing about the next.

</details>

### You plug a monitor in and out automatically. After about 2,000 cycles, the display never comes back until you restart. How do you attack it?

*Debugging*

**Answer.** "Works 2,000 times, then never" doesn't look like chance. It suggests that something is used up or stuck. I'd look for something that grows or shrinks with each cycle, such as memory, handles or a counter. I'd also check for a state machine that missed an event. Reading the state at 1,000 and 1,900 cycles may show it before it fails.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A state machine is logic that moves between named steps, such as "waiting", "training" and "on". A leak is something that is taken in each cycle and never given back.

It checks if you use the shape of the failure. A fixed count and a random failure need different methods.

**Step by step**

1. Repeat three times: is it always near 2,000?
2. Log memory, handles and counters every 100 cycles.
3. When it hangs, which step is it in?
4. Restart only the driver: does it recover?
5. Reset only the display block: does it recover?
6. Change the speed of plugging: does the count change?

**What each result tells you**

| What you see | What it means |
|---|---|
| Always near the same count | A leak or a counter limit |
| The count varies widely | A race: two events at a bad moment |
| Restarting the driver helps | Software state |
| Only a power cycle helps | Hardware or firmware state |

**How it could end *(made up for teaching)***

The count is 2,048 each time, which is 2 to the power 11. That smells like a table. The firmware keeps an entry for each connection and never deletes it. The table has 2,048 places. Clearing the entry when the monitor leaves solves it.

**What they may ask next**

**"No customer plugs in a monitor 2,000 times. Close it?"** Sleep and wake may use the same path, and a laptop does that many times a day. I'd check this before anyone lowers the priority.

</details>

### The bug disappears each time you switch on tracing. How do you debug what you can't watch?

*Debugging*

**Answer.** The tracing changes the timing, and that is a clue: the bug depends on timing. I'd use lighter ways to look, such as hardware counters or the on-chip trace buffer, which don't slow the program down. I'd also move the timing myself with small delays, until the bug comes back while the trace is on.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A race is when the result depends on which of two events comes first. Writing a log takes time, so it can change the winner.

This is common in real work. Giving up on tracing, or keeping it on as a "fix", are the wrong answers.

<figure class="svp-fig"><svg viewBox="0 0 320 116" role="img" aria-label="Which comes first? A small delay can change the winner."><text x="0" y="13">Right order</text><rect x="0" y="20" width="110.5" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="55.25" y="38" text-anchor="middle">write data</text><rect x="112.5" y="20" width="73" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="149" y="38" text-anchor="middle">doorbell</text><text x="0" y="71">Bug</text><rect x="0" y="78" width="73" height="28" rx="3" fill="var(--mark)" stroke="var(--red)"/><text x="36.5" y="96" text-anchor="middle">doorbell</text><rect x="75" y="78" width="110.5" height="28" rx="3" fill="var(--panel)" stroke="var(--ink)"/><text x="130.25" y="96" text-anchor="middle">write data</text></svg><figcaption>Which comes first? A small delay can change the winner.</figcaption></figure>

**Step by step**

1. Make the trace smaller: one event, not a hundred.
2. Write to memory and not to a file or a screen.
3. Use on-chip counters and trace, if there are any.
4. Add short delays at different places, one at a time.
5. Note which delay makes it worse, and which hides it.
6. Think: which two events must swap for this?

**What each result tells you**

| What you see | What it means |
|---|---|
| A delay before step X hides it | X runs too early. What should it wait for? |
| A delay before step Y makes it worse | Y is the partner in the race |
| The on-chip trace doesn't hide it | You can now watch it directly |
| Lower clock hides it, delays don't | Perhaps a slow path, and not a race |

**How it could end *(made up for teaching)***

A delay of 2 microseconds before the doorbell hides the bug, and a delay before the memory write makes it fail every time. So the doorbell can overtake the write. A missing barrier is added, and the bug is gone with and without the trace.

**What they may ask next**

**"The delay fixes it. Ship it?"** No. It only makes the bug rarer. A faster memory or a hotter chip can bring it back. The barrier forces the order, and the delay only hopes for it.

</details>

### A new chip version fixes ten bugs. A test that passed on the old version now fails. How do you handle it?

*Debugging*

**Answer.** I'd first check that software and settings are right for the new version, because old workarounds may now do harm. Then I'd list what changed in the design, and see which change touches the failing path. I'd run both versions side by side with the same test, and find the first step where they differ.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip version is called a stepping, such as A0 or B0. A workaround is a piece of software that avoids a known hardware bug. When the bug is fixed, the workaround should be removed.

It tests how you compare two versions, and that you don't assume that newer is better.

**Step by step**

1. Are firmware and driver made for the new stepping?
2. Switch off the old workarounds one at a time.
3. Read the list of design changes.
4. Run both chips with the same test and compare the traces.
5. Is it a new bug, or an old one that is now visible?
6. Run it on the emulator with the new design.

**What each result tells you**

| What you see | What it means |
|---|---|
| Passes without the old workaround | Software must check the version |
| Fails only at high speed | The change made a path slower |
| Fails in the emulator too | A logic error that a test there can catch |
| The old chip fails too, but rarely | An old bug. The new timing shows it more often |

**How it could end *(made up for teaching)***

The driver still limits a queue to 7 entries, because entry 8 was broken on the old chip. In the new one, the queue waits for 8 entries before it starts. It waits for ever. The driver now applies the limit only to the old version.

**What they may ask next**

**"How could you have found it earlier?"** By running the real driver, with its workarounds, on the emulated new version before the chip was made.

</details>

### A game runs at 120 frames per second on average, but it stutters every few seconds. How do you find the reason?

*Debugging*

**Answer.** The average hides it, so I'd plot the time of each frame. At 120 frames per second, each one should take about 8.3 ms. I'd look for single frames of 40 or 50 ms, and check if they come at regular times. Then I'd put clocks, power states, memory use and driver events on the same time axis and see what happens at each peak.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Frame time is how long one picture takes. People notice one long frame more than a slightly lower average. That is why reports often give the "1% low", the speed of the slowest 1% of frames.

It checks that you choose the right measure before you search for the cause.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The average looks fine. The peaks are what people feel."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,141.6 74.6,141.6 80.4,36.0 86.2,141.6 162.2,141.6 168.0,32.8 173.8,141.6 249.8,141.6 255.6,36.0 261.4,141.6 314.0,141.6" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,133.6 314.0,133.6" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="97.92" y="122.4">average</text><text x="179.68" y="29.599999999999994">one long frame</text><text x="314" y="181" text-anchor="end" class="q">Time →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Time for each frame →</text></g></svg><figcaption>The average looks fine. The peaks are what people feel.</figcaption></figure>

**Step by step**

1. Record the time of each frame for five minutes.
2. Are the peaks regular or random?
3. Is the GPU busy in the long frame, or waiting?
4. If it waits: for the CPU, memory, a file or a clock change?
5. Fix the clocks: do the peaks go?
6. Capture one long frame and look inside.

**What each result tells you**

| What you see | Suspect |
|---|---|
| A peak exactly every 5 seconds | A timer or a monitoring program |
| Peaks when a new area appears | Shaders are compiled, or textures are loaded |
| Peaks after quiet moments | A slow return from a power state |
| The GPU is idle in the peak | The CPU or the driver |

**How it could end *(made up for teaching)***

The peaks come every 5.0 seconds, and the GPU is idle in them. A fan-control tool reads a sensor every 5 seconds, and the firmware stops all new work while it answers. The firmware is changed to answer without stopping.

**What they may ask next**

**"How do you make a test from this?"** Record every frame time and fail the run if any frame takes more than, say, three times the median. An average alone would pass.

</details>

### One week before the design goes to the factory, emulation shows a rare hang in a new feature. Fix it, or ship it with a workaround?

*Planning*

**Answer.** I wouldn't decide alone. I'd bring facts for the decision. How often does it happen, and who meets it? Does a workaround exist, and what does it cost? How large and risky is the fix? A late fix can add a new bug. If there is a tested workaround and a switch to turn the feature off, waiting for the next version may be safer.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Tape-out is when the design is sent to the factory. After it, a logic change needs new masks, which costs a lot of money and usually months. A switch that turns a feature off is often called a chicken bit.

It is a judgement question. They listen for facts, options and a recommendation, and not for a hero.

**Step by step**

1. Make the failure clear: exact conditions, and how likely in real use.
2. Test the workaround on the emulator, with its cost in speed.
3. Ask design how many lines the fix changes, and in which block.
4. Estimate the tests that must run again.
5. Present the options, with one recommendation.
6. Write down the decision and its owner.

**Make it concrete**

| Option | For | Against |
|---|---|---|
| Fix now | The feature works from the start | A late change with little test time |
| Workaround in the driver | No design risk | Costs 2% speed in some jobs |
| Turn the feature off | The safest | The feature is lost in this version |
| Move the date | Time to do it right | Other products wait |

**How it could end *(made up for teaching)***

The fix is three lines in one block, and all tests of that block can run in four days. The team makes the fix **and** adds a switch that turns the feature off. If something goes wrong on silicon, they still have a way out.

**What they may ask next**

**"What would change your mind?"** If the fix touched the shared memory path, I'd choose the workaround, because the tests for that path don't fit into a week.

</details>

### New GPU firmware comes out every day. Design a set of tests that finishes in two hours and catches most problems.

*Planning*

**Answer.** I'd build it in three layers. First, ten minutes of basic checks that stop everything if they fail. Then the main features, one short test for each. Last, tests that match what changed today. I'd choose tests by the bugs they've found in the past for each minute they take. The long tests run at night and at weekends.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Running tests again after each change is called regression testing. Its goal is to notice when something that worked is now broken.

The posting asks for post-silicon test infrastructure. This shows that you can design it, and not only use it.

<figure class="svp-fig"><div class="fl"><span><span class="bx">10 min: alive?</span></span><span><i aria-hidden="true">→</i><span class="bx">70 min: main features</span></span><span><i aria-hidden="true">→</i><span class="bx">40 min: what changed</span></span><span><i aria-hidden="true">→</i><span class="bx hot">Good to use</span></span></div><figcaption>Fast checks first. A failure stops the rest.</figcaption></figure>

**Step by step**

1. Collect the bugs from the last year: which test finds each one?
2. Calculate bugs found for each minute.
3. Take the best until two hours are full.
4. Split them over several machines.
5. Include at least one test for each main feature, also for power.
6. Add tests chosen by what changed.
7. Review the list each month, using the bugs that got through.

**Make it concrete**

| Layer | Time | Content |
|---|---|---|
| 1. Alive? | 10 min | Boot, memory, PCIe speed, one small job |
| 2. Main features | 70 min | Compute, media, display, sleep and wake, reset, idle power |
| 3. Matched to the change | 40 min | Deeper tests for today's changed parts |
| Night and weekend | Hours | Stress, heat, long runs, random combinations |

**How it could end *(made up for teaching)***

Of 600 tests, 45 would have caught 90% of last year's firmware bugs. They take 95 minutes on six machines. In the next quarter, two bugs get through, both in fan control. One test for it is added, and a slow one that never found anything moves to the night.

**What they may ask next**

**"What if layer 1 fails at 9 a.m.?"** The new firmware is marked as bad at once, nobody else installs it, and its author gets the log within minutes. That is the main benefit of a fast first layer.

</details>

### Release is tomorrow. There is one rare, unexplained hang, and your manager asks you to sign off. What do you do?

*People*

**Answer.** I don't sign a sentence that isn't true. I offer one that is: "All planned tests are done. One hang in 3,000 runs is unexplained. The effect is a restart, with no data loss seen." Then the person who owns the risk can decide with open eyes. I'd also offer what we could learn by tomorrow, and a plan for after the release.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Signing off means that you confirm a result with your name. Deciding to ship with a known risk is a business decision, and it belongs to a manager. Your job is to make that risk visible.

It is about honesty under pressure without being stubborn. Both "I refuse" and "OK, if you say so" are weak answers.

**Step by step**

1. Say what is known: rate, effect, conditions.
2. Say what isn't known: the cause, and whether it could be worse.
3. Ask what the customer will do with this release.
4. Offer options: ship with a note, ship to a few, or wait two days.
5. Give your recommendation.
6. Write down the risk and who accepted it.
7. Go on looking for the cause.

**Make it concrete**

Say it like this:

- **Not:** "I can't sign that."
- **Better:** "I can sign that the tests are complete and that this risk is open. Can we agree on who accepts it?"

**How it could end *(made up for teaching)***

The manager chooses to ship to two friendly customers with a written note, and to hold the wide release for a week. In that week the cause is found: a timeout that was too short. The wide release goes out with the fix.

**What they may ask next**

**"What if it could damage data?"** Then my recommendation is a clear no, and I'd take it to the next level if necessary. A restart annoys people. Wrong data may never be noticed.

</details>

### The factory calls: 3% of the boards fail your test, and production has stopped. What do you do in the first hour?

*People*

**Answer.** I take it seriously and stay calm. I ask for facts: since when, which test step, which station, which boards, and the raw logs. I ask them to run ten failing boards on another station, and some known good boards on the failing one. That shows quickly whether the boards, the station or my test is the cause.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A test station is a machine in the factory that checks each board. A false failure is a good board that the test calls bad. A stopped line costs money every minute, so the first goal is to know which side is wrong.

The posting lists work with board and manufacturing teams. This joins people skills and debug under time pressure.

<figure class="svp-fig"><div class="scroll" style="margin:0"><table><tr><th>Board</th><th>Failing station</th><th>Other station</th></tr><tr><td>Failed board</td><td>fail</td><td class="hot">?</td></tr><tr><td>Good board</td><td class="hot">?</td><td>pass</td></tr></table></div><figcaption>Two swaps give the answer.</figcaption></figure>

**Step by step**

1. Get the facts, and one contact person at the factory.
2. Did the test, the parts or the station change?
3. Swap: bad boards on another station, good boards on this one.
4. Look at the measured values, and not only pass or fail.
5. Decide with them: go on, sort, or keep the line stopped.
6. Give an update every hour.
7. After it: find out why the limit or the part changed.

**Make it concrete**

| What you see | What it means |
|---|---|
| Good boards fail there too | The station: cable, socket, calibration |
| Failing boards fail everywhere | The boards. Compare part and batch numbers |
| All values lie just below the limit | The limit is too tight, or a part has moved slightly |
| It began with a new test version | Go back to the old version, then study the change |

**How it could end *(made up for teaching)***

Failing boards pass on another station. On the failing one, all values are 2% too low. A cable was replaced that morning with a longer one. With the right cable, 97% become 99.8%. The line starts again after 50 minutes.

**What they may ask next**

**"Could you simply loosen the limit to start the line?"** Only if the data shows that the limit was wrong, and only with the approval of the person who owns it. Otherwise bad boards go to customers.

</details>

## Behavioral questions

### What is a behavioral question, and how do I answer one?

**Answer.** It asks about something that you really did: "Tell me about a time when...". Answer with a short true story in four parts: situation, task, action and result. This is called STAR. Keep it to about two minutes, and spend most of it on what you did yourself.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Interviewers believe that past behaviour shows future behaviour. Intel says it uses [behavioral and technical interviews](https://intel.com/content/www/us/en/jobs/hiring/interviewing-for-a-job.html). Its tips recommend STAR, three to five stories prepared in advance, and "I" in place of "we".

<figure class="svp-fig"><div class="br"><span>Situation</span><i class="" style="width:28.57142857142857%"></i><span>20 s</span><span>Task</span><i class="" style="width:14.285714285714285%"></i><span>10 s</span><span>Action</span><i class="h" style="width:100%"></i><span>70 s</span><span>Result</span><i class="" style="width:28.57142857142857%"></i><span>20 s</span></div><figcaption>How to share about two minutes.</figcaption></figure>

**Step by step**

1. Situation: where and when, in two sentences.
2. Task: what you had to do.
3. Action: what you did, step by step. This is the longest part.
4. Result: what came out, with a number if you have one.
5. Add what you learned.

**Example *(made up for teaching)***

"Our shop lost orders at weekends. I had to find out why. I compared the order list with the phone log for four weeks, and saw that calls after 6 p.m. went nowhere. I set up a message service. Lost orders fell from nine to one a week."

</details>

### Tell me about the hardest bug you've found.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Method, patience and honesty about wrong turns. They will ask three or four "why" questions, so choose a bug that you know deeply.

**How to build your answer**

1. One sentence on why it mattered.
2. What did you see first?
3. What did you think, and what proved you wrong?
4. What was the deciding test?
5. What was the cause?
6. What stops it from coming back?

**Example *(a made-up person, so don't use it as your own)***

"A lift stopped between floors, once a week. I first blamed the door sensor and changed it, and I was wrong. I then logged the motor supply and saw a dip each time the kitchen fridge started. A separate supply line fixed it, and we added that check to the installation list."

</details>

### Tell me about a time you used data to change someone's mind.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

That you convince with evidence and stay respectful. Intel's sample questions include one about diagnosing a problem by gathering data.

**How to build your answer**

1. What did people believe?
2. Why did you doubt it?
3. What did you measure?
4. How did you show it: one picture, one number?
5. What changed?

**Example *(a made-up person, so don't use it as your own)***

"Everyone said the new oven was slow. I timed 50 trays and showed that 40% of the time was waiting for a free table. We bought a table, not an oven."

</details>

### Tell me about a process that you improved on your own initiative.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

That you see waste and act without being told. They also want to hear that others really used the tool.

**How to build your answer**

1. What was the pain, and for whom?
2. Why did you decide to do it?
3. What was the first small version?
4. How did you check that it was right?
5. What was the time before and after?

**Example *(a made-up person, so don't use it as your own)***

"Each morning two people copied numbers from paper into a sheet. I wrote a small form over one weekend. After a month, all five teams used it, and it saved about an hour a day."

</details>

### Tell me about reducing defect escapes.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Whether the number is real. An interviewer may know how escapes are counted, so prepare the exact definition.

**How to build your answer**

1. Define an escape: found by whom, after which stage?
2. Give the number before and after.
3. Say what you changed.
4. Say what else changed in the same time.
5. Separate your part from the team's.

**Example *(a made-up person, so don't use it as your own)***

"We had 30 complaints in the first half of the year and 25 in the second. I added a final check for the two most common ones. The new supplier may also have helped, so I don't claim all of it."

</details>

### Tell me about a disagreement with another team.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

That you attack the problem and not the person. Intel's sample questions include a team disagreement that caused delays.

**How to build your answer**

1. State both views fairly.
2. What did you both want?
3. Which test or fact did you agree would decide?
4. What happened?
5. How is the relationship now?

**Example *(a made-up person, so don't use it as your own)***

"The kitchen said that waiters wrote orders badly. The waiters said that the kitchen didn't read them. I asked both to look at 20 wrong orders with me. Fourteen came from one unclear abbreviation. We changed the word, and the argument was over."

</details>

### Tell me about leading work without being the manager.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

What "led" really meant. They will ask who decided, who did the work and what went wrong.

**How to build your answer**

1. What was the goal?
2. Who was involved?
3. How did you agree on who does what?
4. What went off plan, and what did you do?
5. What was the result?

**Example *(a made-up person, so don't use it as your own)***

"Six volunteers had to move a library in two weeks. I made a list of rooms and let each person choose. After three days, one room was far behind, so I moved two people there and told the head early. We finished one day late, and nothing was lost."

</details>

### Tell me about a time when you had more work than time.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Priorities and early warning. Working all night isn't the answer they hope for.

**How to build your answer**

1. What was the full list, and how much time was there?
2. How did you rank it? By risk, not by noise.
3. What did you stop doing?
4. Who agreed to that?
5. What would you do differently?

**Example *(a made-up person, so don't use it as your own)***

"We had five days for ten days of checks. I marked the three that could hurt people and did them first. I wrote down the ones we'd skip, and my boss signed it. One skipped check caused a small repair later, and nobody was surprised."

</details>

### Tell me about a mistake you made.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

Honesty and learning. "I work too hard" ends their trust.

**How to build your answer**

1. Say the mistake in one sentence.
2. Say what it caused.
3. Say how you told people.
4. Say how you fixed it.
5. Say what you do differently now.

**Example *(a made-up person, so don't use it as your own)***

"I sent the wrong price list to 30 customers. I saw it after an hour, called my manager, and phoned the ten largest customers myself. Since then a second person looks at each list before it goes out."

</details>

### Tell me about something difficult that you had to learn quickly.

<details class="svp-q">
<summary>How to answer, with an example</summary>

**A pattern for your answer**



**What they are looking for**

If you have learned a whole field before, it is the best answer to doubts about emulation or media.

**How to build your answer**

1. What was new, and why did it matter?
2. What was your plan?
3. Whom did you ask?
4. What was the first thing that you did alone?
5. How will you use the same way for emulation?

**Example *(a made-up person, so don't use it as your own)***

"I came from accounting to the warehouse system. In week one I drew the whole flow on one page and asked the night shift to correct it. In week five I solved my first fault alone. I still start each new job with that one page."

</details>

#### Questions to ask them

- Which feature interactions caused the most trouble on the last GPU: media, display, power or memory?
- How is the work split between emulation, prototyping and silicon in this team, and where would I start?
- Which emulator do you use, and how does a new person on the team get trained on it?
- Can you tell me about a bug that escaped to silicon, and what the team changed after it?
- How early does validation join the discussion about debug features (DFD) in the next chip?
- What would you want me to have finished after three and after six months?
- How does the team decide that a feature is ready, and who signs it off?
- Is this position open for Santa Clara, and how many days a week are spent in the lab?
