---
title: "Study guides"
description: "18 study guides, each starting from the basics."
sidebar:
  label: "All guides"
  order: 0
---

Each guide has the same ten parts: a cheat sheet, why it matters, core concepts, how a validation engineer uses it, common failures, a glossary, hands-on practice, interview questions, a self-check quiz and resources.

Every concept in **section 3** ends with an **example**: a short lab or bring-up scenario with a diagram. The examples are made up for teaching, but each one shows the kind of problem the concept explains.

| Guide | Topic | Covers |
|---|---|---|
| [T01](./t01-computer-architecture/) | Digital logic & computer architecture basics | CPU, caches, memory hierarchy, buses, interrupts, digital logic |
| [T02](./t02-soc-architecture/) | SoC architecture | Cores, interconnect/fabric, IP blocks, clocks, resets, power domains, AXI, chiplets & multi-die, mixed-signal blocks, physical design & speed paths |
| [T03](./t03-silicon-lifecycle/) | Silicon lifecycle | Architecture → RTL → DV → emulation → tape-out → bring-up → characterization → qualification → production; NPI |
| [T04](./t04-bringup-and-debug/) | Post-silicon bring-up & debug methodology | First power-on, boot, triage, root-cause analysis, design of experiments (DOE), validation and test planning, test types, standards compliance and interoperability testing |
| [T05](./t05-python-lab-automation/) | Python for lab automation | PyVISA/SCPI, pytest, pandas/matplotlib, data parsing, logging, MATLAB basics for measurement data |
| [T06](./t06-embedded-c-cpp/) | C/C++ embedded & bare-metal | Registers, MMIO, interrupts, drivers, HALs, bootloaders, RTOS, toolchains, Makefiles, assembly |
| [T07](./t07-linux-for-validation/) | Linux for validation | Shell scripting, kernel logs, device drivers, sysfs/debugfs, lspci, command-line tools, servers & platform firmware (BIOS, UEFI, ACPI, BMC) |
| [T08](./t08-low-speed-buses/) | Low-speed buses | I2C, I3C, SPI, UART, JTAG, MDIO, SPMI |
| [T09](./t09-high-speed-interfaces/) | High-speed interfaces | PCIe (LTSSM, enumeration, config space), Ethernet, USB, InfiniBand, CXL, UCIe, MIPI, Xe Link and NVLink, automotive Ethernet (IEEE 802.3dm/ch), OIF CEI |
| [T10](./t10-serdes-signal-integrity/) | SerDes & signal integrity | NRZ/PAM4, Tx/Rx equalization, CDR, eye diagrams, jitter, BER, EMI/EMC |
| [T11](./t11-memory-subsystems/) | Memory subsystems | DDR/LPDDR, HBM, SRAM, memory training & testing, JEDEC timing & worst-case latency |
| [T12](./t12-lab-equipment/) | Lab equipment | Oscilloscopes, logic analyzers, protocol analyzers, BERT, power supplies/analyzers, VNA, thermal data loggers |
| [T13](./t13-power-thermal-performance/) | Power, thermal & performance validation | Power management, DVFS, switching power supplies, Bode/Nyquist, thermal testing, performance counters & KPIs |
| [T14](./t14-pre-silicon/) | Pre-silicon validation | Reading RTL, SystemVerilog/UVM basics, emulation (ZeBu/Palladium/Veloce), FPGA prototyping, simulation, gate-level simulation, Verdi, ChipScope/ILA |
| [T15](./t15-production-test-reliability/) | Production test & reliability | DFT, scan, DFD, ATE, SLT, PVT characterization, shmoo, margining, RAS, DPPM, RMA/failure analysis |
| [T16](./t16-validation-infrastructure/) | Validation infrastructure & CI/CD | Test frameworks, regression, Jenkins/CI/CD, dashboards, Git, AI-assisted triage, Perforce |
| [T17](./t17-ai-ml-accelerators/) | AI/ML accelerator architecture | GPU, TPU, RDU, dataflow architectures, ML benchmarks, why validating them is different, graphics, media & display engines |
| [T18](./t18-boards-and-bench-measurement/) | Boards, schematics & bench measurement | Reading schematics, PCB basics, evaluation boards, power rails & decoupling, probing, board-level debug, TDR, spectrum analyzers, signal generators, PCB tools (Cadence, Altium) |
