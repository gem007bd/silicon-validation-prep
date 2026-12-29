---
title: Prompt library
description: Copy-paste prompts for building more study material with an AI assistant.
---

:::caution[Keep personal files off the site]
Some prompts create files about you, such as `00-context.md`, career stories and a resume rewrite. Save those in your `personal/` folder, which is never published.
:::

Copy-paste prompts that first pull every technology and topic out of your job files, then turn them into a set of .md study files.

**Files you'll attach:** the [21 jobs](../jobs/) and [skills by company](../skills-by-company/) pages (save them as Markdown, or paste them in).

**How to use this:**
1. Run Steps 1 and 2 first. They create the topic inventory and the list of study files.
2. Then run Step 3 once per topic. Start a new chat each time so each file gets full attention.
3. Steps 4–7 are optional extras: projects, company prep, resume, practice.
4. Text in `[brackets]` is for you to fill in.
5. Save every output in one folder, like this:

```
validation-prep/
├── 00-context.md
├── 01-topic-inventory.md
├── 02-study-file-list.md
├── topics/
│   ├── T01-computer-architecture.md
│   ├── T02-soc-architecture.md
│   └── ...
├── projects/
├── interviews/
└── 99-resume-bridge.md
```

---

## Step 0: Context file (run once, attach everywhere)

A short profile so every answer is pitched at your level.

```
I'm preparing for silicon / post-silicon validation engineering roles. Write a short context file I can attach to future prompts.

About me:
- Background: [e.g., experienced software developer, X years, shipped production apps]
- Languages I know well: [e.g., Python, JavaScript, ...]
- Hardware/EE experience: [e.g., none / college coursework / hobby electronics]
- Degree: [e.g., BS in ___]
- Target roles: silicon validation, post-silicon validation, system validation, validation infrastructure/automation

Create "00-context.md" with sections: Background, Strengths, Target roles. Keep it under half a page. Output only the markdown.
```

---

## Step 1: Pull out every technology and topic

```
Attached are two files: a list of 21 silicon validation job postings and a skills summary.

Build a complete topic inventory from ALL 21 jobs. Don't add anything the postings don't mention.

For each technology, tool, concept or skill:
1. Normalize names (e.g., "scope" and "oscilloscope" are one item; "PCIe Gen3/4/5" goes under PCIe)
2. Put it in one category: Programming & Software, Computer Architecture, Silicon Lifecycle & Methodology, Interfaces & Protocols, Memory, Lab Equipment, Power/Thermal/Signal Integrity, Pre-Silicon (Emulation/FPGA/RTL), Production Test (DFT/ATE/SLT), Characterization & Reliability, AI/ML Hardware, Infrastructure & DevOps, Soft Skills
3. Count how many of the 21 jobs mention it
4. List which job numbers and companies mention it
5. Mark it Required (in minimum qualifications) or Preferred (nice-to-have), based on how most postings list it

Output "01-topic-inventory.md" with:
- A summary table sorted by frequency (Topic | Category | # jobs | Required/Preferred | Job numbers)
- One section per category, with a one-line plain-English definition of each item
- A "Top 15 most-demanded topics" list at the end

Output only the markdown file.
```

---

## Step 2: Group topics into study files

```
Attached: 01-topic-inventory.md and 00-context.md.

Group every topic in the inventory into a set of study-guide files (aim for 15–20). Each file should cover one coherent subject that can be learned together.

Create "02-study-file-list.md" with:
1. A table: File ID (T01, T02, ...) | Title | Topics from the inventory it covers | # jobs those topics appear in
2. Order the files so prerequisites come first (e.g., digital logic before SoC architecture, I2C/SPI before PCIe)
3. Confirm at the end that every inventory topic is assigned to exactly one file, and list any that didn't fit

Output only the markdown.
```

If you'd rather skip Step 2, this list covers nearly everything in the 21 jobs:

| File | Topic |
|---|---|
| T01 | Digital logic & computer architecture basics (CPU, caches, memory hierarchy, buses, interrupts) |
| T02 | SoC architecture (cores, interconnect/fabric, IP blocks, clocks, resets, power domains) |
| T03 | Silicon lifecycle: architecture → RTL → DV → emulation → tape-out → bring-up → characterization → qual → production |
| T04 | Post-silicon bring-up & debug methodology (first power-on, boot, triage, root cause, DOE) |
| T05 | Python for lab automation (PyVISA/SCPI, pytest, pandas/matplotlib, data parsing, logging) |
| T06 | C/C++ embedded & bare-metal (registers, MMIO, interrupts, drivers, HALs, bootloaders, toolchains, Makefiles) |
| T07 | Linux for validation (shell scripting, kernel logs, device drivers, sysfs/debugfs, lspci) |
| T08 | Low-speed buses: I2C, I3C, SPI, UART, JTAG, MDIO, SPMI |
| T09 | High-speed interfaces: PCIe (LTSSM, enumeration, config space), Ethernet, USB, CXL, UCIe |
| T10 | SerDes & signal integrity (NRZ/PAM4, equalization, CDR, eye diagrams, jitter, BER) |
| T11 | Memory subsystems: DDR/LPDDR, HBM, SRAM, memory training & testing |
| T12 | Lab equipment: oscilloscopes, logic analyzers, protocol analyzers, BERT, power supplies, VNA |
| T13 | Power, thermal & performance validation (power management, DVFS, PMIC, thermal testing, perf counters) |
| T14 | Pre-silicon: RTL reading, SystemVerilog/UVM basics, emulation (ZeBu/Palladium), FPGA prototyping |
| T15 | Production test & reliability: DFT, scan, ATE, SLT, PVT characterization, shmoo, RAS, DPPM, RMA/FA |
| T16 | Validation infrastructure: test frameworks, regression, CI/CD (Jenkins), dashboards, AI-assisted triage |
| T17 | AI/ML accelerator architecture (GPU, TPU, RDU, dataflow, why validation is different for them) |

---

## Step 3: Study guide generator (run once per topic)

Start a new chat for each topic. Attach 00-context.md and 01-topic-inventory.md.

```
Create a study guide file "[T0X]-[topic-name].md" on: [TOPIC, e.g., "PCIe for post-silicon validation"]

Pitch it to my background in 00-context.md. Teach it for a validation engineer, not a chip designer. Use software analogies where they help.

Use this structure:
1. **Cheat sheet**: the 10 facts to remember for an interview, on one screen
2. **Why it matters**: how this shows up in validation jobs (cite which of the 21 jobs mention it, from my inventory)
3. **Core concepts**: from the ground up, simplest first, with ASCII or Mermaid diagrams where useful
4. **How a validation engineer uses it**: what you actually do with it in bring-up, debug and characterization, with a realistic lab scenario
5. **Common failures & how they're debugged**: typical bugs, symptoms, and the tools/steps used to find the root cause
6. **Key terms glossary**: 15–30 terms with one-line definitions
7. **Hands-on practice**: 2–4 exercises with cheap or free tools (simulators, Raspberry Pi, Arduino, a $20 logic analyzer, Python, QEMU, open-source tools), with step-by-step instructions
8. **Interview questions**: 10–15 questions, basic to advanced, each with a model answer
9. **Self-check quiz**: 10 short questions, answers in a collapsible <details> block
10. **Resources**: official specs, well-known books, free courses or videos (say if you're unsure a resource still exists)

Keep it practical and mark anything that's a simplification. Output only the markdown file.
```

**Follow-ups in the same chat:**

```
Go deeper on section [N]. I didn't understand [specific thing]. Explain it differently, with a worked example, and add it to the file.
```

```
Quiz me on this topic one question at a time. Wait for my answer, grade it, explain what I missed, then ask the next one. Get harder as I get answers right.
```

```
Make 30 flashcards from this file as a markdown table (Front | Back), basic to advanced. Save as "[T0X]-flashcards.md".
```

---

## Step 4: Hands-on portfolio projects (optional)

```
Attached: 00-context.md and 01-topic-inventory.md.

Design 4 portfolio projects that show silicon validation skills to a hiring manager, using my software background as a strength. Hardware budget: [e.g., under $150 total].

For each project:
- Title and one-sentence pitch (how I'd describe it on a resume)
- Which job requirements it demonstrates (cite job numbers)
- Hardware and software needed, with approximate cost
- Architecture overview and build steps
- What to put in the GitHub README (screenshots, plots, results)
- Interview talking points

Ideas to consider (improve or replace them):
- A Python instrument-automation framework (PyVISA/SCPI, simulated instruments, pytest, HTML reports)
- Bringing up an I2C/SPI sensor on a microcontroller from its datasheet, then checking it with a logic analyzer
- A regression and results dashboard with CI (Jenkins or GitHub Actions) for hardware-in-the-loop tests
- Anomaly detection on test logs and telemetry (ties to the AI-assisted validation in NVIDIA/Apple postings)
- Bare-metal C on a Raspberry Pi Pico or RISC-V board: boot, UART, interrupts, a register-level driver

Output "projects/P00-project-overview.md". Output only the markdown.
```

**Detailed build guide for one project:**

```
Create "projects/P0[N]-[name].md": a complete build guide for project [N] from the overview. Include setup, step-by-step implementation with code skeletons, test plan, expected results, troubleshooting, and a README template. Output only the markdown.
```

---

## Step 5: Company-specific interview prep (optional, one per company)

```
Attached: LinkedIn Jobs - Validation Roles.md, 00-context.md, 02-study-file-list.md.

Create "interviews/company-[name].md" for [COMPANY], job #[N].

Include:
1. **What the team does**: in plain words, based on the posting (mark anything beyond it as general knowledge)
2. **Topics to review**: each requirement in the posting mapped to the T-file that covers it
3. **Likely technical questions**: 15 questions specific to this role's tech (e.g., PCIe LTSSM for Broadcom, SerDes/PAM4 for Astera Labs), with model answers
4. **Behavioral questions**: 6 questions, each with a STAR answer outline using these stories from my career: [paste 3–5 short stories: a hard bug you debugged, a tool you built, a cross-team project, a production incident]
5. **Questions to ask them**: 5 smart questions about their validation process
6. **How to frame my software background** for this team

Output only the markdown.
```

---

## Step 6: Resume bridge (optional)

```
Attached: my resume [paste or attach] and 01-topic-inventory.md.

Create "99-resume-bridge.md":
1. Rewrite my relevant resume bullets in validation language: Original → Rewritten, with the posting keywords each one matches
2. Validation keywords I can honestly claim now, and ones I should not claim
3. A "Projects" section draft from my portfolio projects
4. A 3-sentence summary/headline for someone moving into silicon validation
5. A tailored outline for each role type: (a) validation infrastructure/automation (Apple #7–8, NXP #14, Annapurna #21), (b) firmware validation (Etched #16, Broadcom #12, Qualcomm #20), (c) lab/post-silicon (SambaNova #18, Infineon #13)

Never invent experience. Output only the markdown.
```

---

## Step 7: Practice prompts (use any time)

**Mixed review quiz:**
```
Attached: [T-files I've finished]. Create "review-[N].md" with 20 mixed questions across all of them, basic to advanced, with answers in collapsible <details> blocks.
```

**Mock technical interview:**
```
Act as a hiring manager for [COMPANY]'s [ROLE] (job #[N], attached). Run a 30-minute technical interview: one question at a time, follow up like a real interviewer, and push deeper when I'm vague. At the end, write a scorecard with strong answers, weak answers, and which T-files to revisit. Save it as "interviews/mock-[company].md".
```

**Explain a line from a posting:**
```
This line is from a job posting: "[paste line]". Explain what it means in plain words, what someone in the job does with it, and which of my T-files it belongs in.
```

---

## Tips for better results

- **Attach files rather than pasting**, and include `00-context.md` every time.
- **One topic per chat.** Long chats drift and the study guides get shallower.
- **Check important facts:** spec details (PCIe speeds, DDR timings) and tool names. After a big output, ask "which parts of this are you less sure about?"
- **Do the hands-on exercises.** They're what make the topics stick, and interviewers can tell.
