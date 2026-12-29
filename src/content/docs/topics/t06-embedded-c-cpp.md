---
title: "T06 \u2014 C/C++ embedded & bare-metal"
description: "Registers, MMIO, interrupts, drivers, HALs, bootloaders, RTOS, toolchains, Makefiles, assembly"
sidebar:
  label: "T06 C/C++ embedded & bare-metal"
  order: 6
---

:::note[What this guide covers]
Registers, MMIO, interrupts, drivers, HALs, bootloaders, RTOS, toolchains, Makefiles, assembly

Practice with the [T06 interview questions](../../questions/t06-embedded-c-cpp/). Each concept in section 3 ends with an example from the lab and a diagram. The examples are made up for teaching.
:::

## 1. Cheat sheet

> **About 5 hours in all, so spread it over two weeks, or skip 3.7 and 3.8 at first.** First sitting: sections 1 to 3. Second: exercises 1 and 2 and the theory questions. Third: exercise 3 and the scenarios.

1. **A register is an address with side effects.** Reading or writing it makes hardware do something.
2. **`volatile`** forces the compiler to do every read and write. It does **not** make code atomic or order it between cores.
3. **Read-modify-write** changes one field and keeps the others. It is wrong for write-1-to-clear bits.
4. **Writes can be posted:** the CPU moves on before the device sees them. Read back to be sure they arrived.
5. **Interrupt handlers:** clear the cause, save the minimum, leave. Do the rest later.
6. **Boot order:** stack pointer, reset handler, copy `.data`, clear `.bss`, call `main()`.
7. **A HAL** hides registers behind functions, so one test can run on emulation, FPGA and silicon.
8. **Every polling loop needs a timeout.** A dead chip should give an error, not a hang.
9. **DMA and caches:** clean before the device reads, invalidate before the CPU reads.
10. **Works in debug, fails when optimised:** suspect missing `volatile` first, then timing.

## 2. Why it matters

**9 of 21 jobs name C or C++, and 8 require it:** #2, 3, 6, 10, 12, 16, 20 and 21, with #18 preferring it. Some accept Python instead, such as Intel #3.

| What the posting asks | Jobs |
|---|---|
| Embedded firmware | Broadcom #12, Etched #16, Qualcomm #20, Annapurna #21; preferred at Google #5 and Meta #6 |
| Device drivers | Broadcom #12, Etched #16, Annapurna #21; preferred at Meta #6 |
| Bootloaders, HALs, registers, interrupts, bare-metal or RTOS | Etched #16 |
| Assembly, compilers and Makefiles | Qualcomm #20 |
| GDB or Lauterbach | Broadcom #12 (firmware debuggers), Etched #16 (preferred) |

(Counted from short summaries of [the 21 jobs](../../jobs/).)

For the high-speed lab roles, sections 3.1 to 3.4 are enough. For Etched #16 or Qualcomm #20, study all of it.

## 3. Core concepts

### 3.0 The basics in plain words

- **Embedded** code runs on a chip inside a product. **Bare-metal** means there is no operating system: your code starts first and never returns.
- **Firmware** is that code once it is stored on the device.
- **A register** is a named 32- or 64-bit slot in a hardware block. Software controls the block by writing it and learns its state by reading it.
- **A pointer** is a variable that holds an address. Point it at a register's address and you can control hardware from C.
- **An interrupt** is hardware tapping the CPU on the shoulder. The alternative is **polling**: asking again and again.
- **A cross-compiler** runs on your PC and makes code for another processor.

### 3.1 Memory-mapped registers

```
 CPU ──write 0x40004000──> bus ──> UART DATA register ──> a character leaves the pin
                            └────> RAM (an ordinary address just stores the value)
```

```c
#define REG(addr) (*(volatile uint32_t *)(addr))
REG(0x40004008u) = 1u;          /* enable the transmitter */
```

Read it from the inside out: take a number, treat it as a pointer to a volatile 32-bit value, then access what it points to.

| Access type | Behaviour | Trap |
|---|---|---|
| RW | Reads back what you wrote | Reserved bits may need to keep their value |
| RO | Write is ignored | |
| W1C | Write 1 to clear a bit | `reg \|= bit` clears every pending bit |
| RC | Reading clears it | A debugger's memory window can destroy the evidence |
| WO | Read returns nothing useful | Read-modify-write writes garbage |

:::tip[Example: Read-modify-write on a W1C register]
A driver wants to clear one pending flag in a status register. It reads the register, sets the one bit and writes the whole value back. Because the register is W1C, every bit that was already 1 is written with 1 and cleared too, so other events are lost. The fix is to write only the bit to clear, `STATUS = (1u << 3)`, and to keep read-modify-write for ordinary RW registers.

```mermaid
sequenceDiagram
  participant D as Driver
  participant R as STATUS register (W1C)
  D->>R: read
  R-->>D: 0b1010 (events 1 and 3 pending)
  D->>R: write 0b1010 (wanted to clear only bit 3)
  Note over R: Bits 1 and 3 both cleared, event 1 lost
  D->>R: correct: write 0b1000
  Note over R: Only bit 3 cleared
```
:::

### 3.2 What `volatile` does and doesn't do

The compiler may assume that ordinary memory changes only when the program changes it. So it can read once, keep the value and loop on it forever. I compiled this for a Cortex-M3:

```c
#include <stdint.h>

void wait_plain(uint32_t *status)
{
    while ((*status & 1u) == 0) { }
}

void wait_volatile(volatile uint32_t *status)
{
    while ((*status & 1u) == 0) { }
}
```

At `-O2`, GCC 13.2 made the plain version read the register **once** and then branch to itself forever:

```
wait_plain:                      wait_volatile:
   ldr   r3, [r0, #0]               ldr   r3, [r0, #0]     <- read again each time
   lsls  r3, r3, #31                lsls  r3, r3, #31
   bmi.n done                       bpl.n wait_volatile
   b.n   (itself)                   bx    lr
```

At `-O0` both versions read every time, so the bug is invisible in a debug build.

| Problem | Does `volatile` fix it? | What does |
|---|---|---|
| Compiler removes or caches an access | Yes | |
| CPU or bus reorders accesses | No | Memory barrier, or device-type memory |
| Two cores update one variable | No | Atomics or a lock |
| Interrupt lands in the middle of `x++` | No | Briefly disable the interrupt, or use atomics |

Linux drivers use `readl()` and `writel()` rather than raw volatile pointers. The kernel's guide says that direct pointer access to I/O memory is frowned upon and doesn't work on every architecture ([kernel docs](https://docs.kernel.org/process/volatile-considered-harmful.html)).

:::tip[Example: A polling loop that hangs at -O2]
Firmware waits for a `READY` bit with `while (!(STATUS & READY));`. It works in a debug build but hangs in release. At `-O2`, the compiler reads the register once and loops on the saved value, because nothing in the loop changes it. Declaring the register `volatile` forces a fresh read each time. But `volatile` does not make DMA buffers visible in order, so the driver still needs a barrier before starting the DMA.

```mermaid
flowchart LR
  A["while not READY"] --> B{"Declared volatile?"}
  B -- no --> C["Compiler reads once<br/>loops forever"]
  B -- yes --> D["Reads the register<br/>every time"]
  D --> E["Still needs a barrier<br/>for DMA ordering"]
```
:::

### 3.3 Posted writes and ordering

A write can sit in a buffer on its way to the device. If you write "start reset", wait 10 µs and write "end reset", the first write may arrive late and the pulse becomes too short. A read from the same device can't finish until the earlier writes arrive, so **read back to flush**. The kernel's own example adds a dummy `readl()` for this ([kernel docs](https://docs.kernel.org/driver-api/io_ordering.html)).

```c
writel(1, regs + RESET);
(void)readl(regs + RESET);      /* now the write has arrived */
udelay(10);                     /* so the delay starts at the right time */
```

:::tip[Example: A reset pulse that came out too short]
Firmware writes "assert reset", waits 10 µs, then writes "release reset". A scope on the reset line shows a pulse of only 2 µs. The first write waited in a buffer on the way to the device, so it arrived late. Reading the same register back right after the first write forces it to arrive before the delay starts, and the pulse is now 10 µs.

```mermaid
sequenceDiagram
  participant CPU
  participant B as Write buffer
  participant DEV as Device
  CPU->>B: write RESET = 1
  Note over CPU: delay 10 µs starts, but the write is still buffered
  B->>DEV: RESET = 1 arrives late
  CPU->>DEV: write RESET = 0
  Note over CPU,DEV: Fix: read RESET back right after the first write
```
:::

### 3.4 Interrupts

1. Hardware sets a pending bit and signals the CPU.
2. The CPU saves some registers and jumps to an address from the **vector table**.
3. Your handler reads the cause, clears it at the device, saves the data and returns.
4. Slow work happens later in a task or the main loop.

FreeRTOS documentation gives the same advice: keep handlers as short as possible and defer the rest to a task ([FreeRTOS book](https://freertos.gitbook.io/mastering-the-freertos-tm-real-time-kernel/mastering.ch07)).

| Mistake | Symptom |
|---|---|
| Cause not cleared | Handler runs forever, main code never moves |
| Cleared with `\|=` on a W1C register | Other events vanish |
| Cleared too late | A second event is lost |
| Shared variable not `volatile` | Main loop never sees the change |
| Shared variable wider than one access | Half-old, half-new values |

:::tip[Example: A handler that does too much]
A sensor sends an interrupt every 1 ms. The handler prints the value to the UART, which takes about 2 ms, so every other sample is lost. The new handler only reads the value, clears the cause and puts the value on a queue. A normal task takes values from the queue and prints them, and no samples are lost.

```mermaid
sequenceDiagram
  participant S as Sensor
  participant ISR as Interrupt handler
  participant Q as Queue
  participant T as Logging task
  S->>ISR: interrupt every 1 ms
  ISR->>S: read value, clear cause
  ISR->>Q: put value (a few µs)
  Q->>T: task wakes up
  T->>T: print to UART (slow, outside the handler)
```
:::

### 3.5 Boot, from reset to `main()`

On a Cortex-M, the first word of the vector table is the starting stack pointer and the second is the address of the reset handler ([Arm](https://developer.arm.com/community/arm-community-blogs/b/architectures-and-processors-blog/posts/decoding-the-startup-file-for-arm-cortex-m4)). The reset handler must then:

1. Copy `.data` (variables with a starting value) from flash to RAM.
2. Fill `.bss` (variables that start at zero) with zeros.
3. Set up clocks and memory if needed, then call `main()`.

A larger SoC does this in stages, because each stage can only use what the last one set up:

```
 boot ROM ──> first-stage loader ──> second-stage loader ──> OS or validation firmware
 (in silicon,   (small, in SRAM,       (big, in DRAM)
  can't change)  trains DRAM)
```

A chip usually checks a signature before running each stage. That is **secure boot**.

:::tip[Example: A counter that didn't start at zero]
After a change to the linker script, a global error counter starts with a random value. The map file shows that `.bss` moved, but the reset handler still zeroes the old address range. The counter's real location is never cleared. Making the reset handler use the linker symbols for the start and end of `.bss` fixes it for good.

```mermaid
flowchart LR
  RV["Reset vector:<br/>stack pointer, reset handler"] --> CD["Copy .data<br/>from flash to RAM"] --> ZB["Zero .bss<br/>using linker symbols"] --> CK["Set up clocks"] --> MAIN["main"]
```
:::

### 3.6 HAL and drivers

```c
/* The test only knows these names. */
int  dma_copy(uint64_t dst, uint64_t src, uint32_t bytes);
int  hal_wait_bit(volatile uint32_t *reg, uint32_t mask, uint32_t timeout_us);
```

- **Test** says what to do. **Driver** knows the block's steps. **HAL** knows how to touch hardware on this platform.
- On an emulator, a second of chip time can take hours. So timeouts and delays belong in the HAL, scaled by platform.
- Return error codes and log the register values that led to them.
- A **Linux driver** adds: ID table, `probe()`, mapping the BAR, DMA setup, interrupt handler, device file, and clean removal. See [T07](../../topics/t07-linux-for-validation/).

:::tip[Example: A timeout that only fails on the emulator]
A test waits 1 ms for a block to finish. It passes on silicon and always fails on the emulator, which runs about a thousand times slower. The timeout was hard-coded in the test. Moving it into the HAL, which scales delays by platform, lets the same test pass on silicon, the FPGA and the emulator.

```mermaid
flowchart TD
  T["Test: what to do"] --> D["Driver: the block's steps"]
  D --> H["HAL: how to touch this platform"]
  H --> SI["Silicon<br/>timeout × 1"]
  H --> FP["FPGA<br/>timeout × 20"]
  H --> EM["Emulator<br/>timeout × 1000"]
```
:::

### 3.7 RTOS basics

| Idea | Meaning |
|---|---|
| Task | A function with its own stack and priority |
| Scheduler | Always runs the highest-priority task that is ready |
| Queue | Safe way to pass data between tasks or from an interrupt |
| Semaphore | Signals that something happened |
| Mutex | Protects shared data, held by one task at a time |
| Priority inversion | A low task holds a lock that a high task needs, and a middle task runs instead |
| Priority inheritance | The low task is raised for a moment so that it can finish |

**Bare-metal or RTOS?** A loop is simpler and more repeatable, which suits short validation tests. Use an RTOS when several things must happen at once with deadlines.

:::tip[Example: Priority inversion trips the watchdog]
A high-priority test task needs the UART mutex, which a low-priority logging task holds. A medium-priority task becomes ready and runs for a long time, so the low task can't finish and release the mutex. The high task waits too long and the watchdog resets the board. A mutex with priority inheritance lets the low task borrow high priority until it releases the lock.

```mermaid
sequenceDiagram
  participant L as Low task
  participant M as Medium task
  participant H as High task
  L->>L: takes the UART mutex
  H->>L: wants the mutex and blocks
  M->>M: becomes ready and runs for a long time
  Note over L,H: Low can't run, so High waits and the watchdog fires
  Note over L,H: Fix: priority inheritance lets Low run at High's priority
```
:::

### 3.8 Toolchain and a little assembly

```
 main.c ─preprocess/compile─> main.s ─assemble─> main.o ─link (link.ld)─> fw.elf ─objcopy─> fw.bin
```

- **Linker script:** says where code and data go in memory. The **map file** shows where they ended up.
- **ELF** keeps symbols for the debugger. **BIN** is raw bytes for flash.
- **Makefile:** `target: inputs`, then the command. It rebuilds only what changed. Missing header dependencies cause stale builds.

| Arm instruction | Meaning |
|---|---|
| `ldr r3, [r0]` / `str r3, [r0]` | Read / write memory |
| `b`, `bl`, `bx lr` | Branch, call, return |
| `cmp` then `beq` / `bne` | Compare, then branch if equal / not equal |
| `dmb` | Memory accesses before it are seen before those after it |
| `dsb` | Wait until earlier accesses have finished |
| `isb` | Refetch instructions, for example after changing system settings |

Why a CPU validation team wants assembly: to control exactly which instructions run, in what order and alignment. A compiler may remove or reorder the very case you want to test.

:::tip[Example: A stale build writes to the old address]
An engineer changes a register offset in a header file and rebuilds. The firmware still writes to the old address. The Makefile listed only `.c` files as inputs, so `driver.o` was not rebuilt when the header changed. Adding `-MMD -MP` so the compiler writes dependency files makes header changes trigger a rebuild. The map file confirms the new address.

```mermaid
flowchart LR
  H["regs.h changed"] --> MK{"Makefile knows<br/>driver.o needs regs.h?"}
  MK -- no --> OLD["driver.o not rebuilt<br/>old address used"]
  MK -- "yes, with -MMD -MP" --> NEW["driver.o rebuilt"] --> MAP["Map file shows<br/>the new address"]
```
:::

## 4. How a validation engineer uses it

- **Before silicon:** write test firmware and run it on emulation, so it is ready on day one.
- **Bring-up:** a tiny image that prints one character, then tests each block.
- **Debug:** cut a failing software stack down to ten register accesses.
- **Characterization:** move a tight loop from the host to the chip, so that the PC and cable don't limit speed.

**Scenario: DMA test fails once in 10,000 copies (illustrative)**

| Step | Do | Finding |
|---|---|---|
| 1 | Save source, destination and expected data on a failure | 64 bytes are wrong, always aligned to 64 |
| 2 | Recognise the size | One cache line |
| 3 | Read the destination again without the cache | Data is correct in memory |
| 4 | So the CPU read an old cached copy | The driver invalidated the cache **before** the DMA only |
| 5 | A speculative read refilled the line during the DMA | Explains why it is rare |
| 6 | Invalidate again after the DMA completes | 0 failures in 1,000,000 copies |

The chip was fine. The size and alignment of bad data were the best clue.

## 5. Common failures & how they're debugged

| Symptom | Likely cause | First checks |
|---|---|---|
| Works at `-O0`, fails at `-O2` | Missing `volatile`, undefined behaviour, timing | Disassembly of that function, compiler warnings, sanitizers on a host build |
| Nothing after reset | Wrong stack pointer or vector table, clock not set | Debugger: program counter, first two words |
| Hard fault | Bad pointer, misaligned access, block has no clock | Fault status and address registers, saved program counter |
| Register write has no effect | Clock off, block in reset, locked, wrong address, write still posted | Read back, then check clock and reset |
| Register reads all ones or all zeros | Block unpowered or held in reset | Try a fixed ID register |
| Random corruption | Stack overflow, buffer overrun, DMA to a freed buffer | Fill the stack with a pattern, watchpoint on the address |
| Works with the debugger, fails alone | Timing, or debugger set something up | Add a pin toggle instead of a breakpoint |
| Global variable has a wrong start value | `.data` not copied or `.bss` not cleared | Startup code and linker script |
| Interrupt fires once only | Not cleared or not re-enabled | Pending and enable registers |
| Test hangs | Polling loop with no timeout | Halt and see where the program counter is |

**GDB in one minute:** `target remote :1234`, `break main`, `continue`, `backtrace`, `info registers`, `x/4wx 0x40004000`, `watch variable`. Lauterbach TRACE32 does the same kind of work through a hardware probe, and can add trace.

## 6. Key terms glossary

| Term | Meaning |
|---|---|
| MMIO | Memory-mapped I/O: registers at memory addresses |
| `volatile` | Tells the compiler not to skip or cache accesses |
| W1C | Write 1 to clear |
| RMW | Read-modify-write |
| Posted write | Write that finishes for the CPU before it reaches the device |
| Memory barrier | Instruction that forces an order on memory accesses |
| Atomic | Happens completely or not at all, as seen by others |
| ISR | Interrupt service routine |
| Vector table | List of handler addresses |
| Latency | Time from an event to the response |
| Bare-metal | Running with no operating system |
| RTOS | Small OS with predictable timing |
| HAL | Hardware abstraction layer |
| BSP | Board support package: start-up and board settings |
| Bootloader | Code that prepares the chip and loads the next stage |
| Linker script | Places code and data in memory |
| `.text` / `.data` / `.bss` | Code / variables with a value / variables that start at zero |
| ELF | File with code, addresses and debug symbols |
| Endianness | Order of bytes within a word |
| Alignment | Address is a multiple of the data size |
| Watchdog | Timer that resets the chip if software stops responding |
| Semihosting | Target uses the debugger to print or read files |
| Undefined behaviour | Code the C standard gives no meaning to; anything may happen |
| Cache line | Smallest block a cache moves, often 64 bytes |

## 7. Hands-on practice

I ran all of this on Ubuntu 24.04 with GCC 13.3 for the PC, Arm GCC 13.2 and QEMU 8.2.2. No board is needed.

Setup: `sudo apt install gcc make qemu-system-arm gcc-arm-none-eabi gdb-multiarch`

- [ ] **Exercise 1: see `volatile` matter** (20 minutes)
  1. Save the code from section 3.2 as `poll.c`.
  2. `arm-none-eabi-gcc -mcpu=cortex-m3 -mthumb -O2 -c poll.c && arm-none-eabi-objdump -d poll.o`
  3. Find the branch that jumps to itself. Repeat with `-O0` and see that it is gone.

- [ ] **Exercise 2: register fields and the W1C trap** (30 minutes)
  1. Save as `regs.c`, then `gcc -Wall -Wextra -O2 regs.c -o regs && ./regs`.
  2. Explain why `mask & -mask` finds the lowest set bit.
  3. Add a function that waits for a bit with a timeout, and test both outcomes.

```c
#include <assert.h>
#include <stdint.h>
#include <stdio.h>

/* A field is described by its mask. The shift comes from the mask's lowest set bit. */
#define SPEED_MASK  0x000000F0u
#define IRQ_DONE    (1u << 0)
#define IRQ_ERROR   (1u << 3)

static uint32_t field_get(uint32_t reg, uint32_t mask)
{
    return (reg & mask) / (mask & -mask);
}

static uint32_t field_set(uint32_t reg, uint32_t mask, uint32_t value)
{
    uint32_t lsb = mask & -mask;
    assert(value <= mask / lsb);             /* value must fit in the field */
    return (reg & ~mask) | (value * lsb);
}

/* Model of a write-1-to-clear status register, as the hardware would behave. */
static uint32_t w1c_after_write(uint32_t reg, uint32_t written)
{
    return reg & ~written;
}

int main(void)
{
    uint32_t ctrl = 0xABCD0035u;
    assert(field_get(ctrl, SPEED_MASK) == 3);
    assert(field_set(ctrl, SPEED_MASK, 5) == 0xABCD0055u);
    assert(field_get(0xF0000000u, 0xF0000000u) == 0xF);

    uint32_t status = IRQ_DONE | IRQ_ERROR;  /* two events are pending */

    /* Wrong: read-modify-write sends both ones back, so ERROR is lost too. */
    assert(w1c_after_write(status, status | IRQ_DONE) == 0);

    /* Right: write only the bit you handled. */
    assert(w1c_after_write(status, IRQ_DONE) == IRQ_ERROR);

    puts("all register checks passed");
    return 0;
}
```

- [ ] **Exercise 3: bare-metal firmware on a simulated Cortex-M3** (90 minutes)
  1. Save the three files in one folder and run `make run`. QEMU's [`mps2-an385`](https://qemu.readthedocs.io/en/master/system/arm/mps2.html) board models a Cortex-M3. Stop it with Ctrl+C.
  2. Expected output:

```
boot ok, CPUID=410FC231 .data ok .bss ok
tick
tick
tick
PASS
```

  3. Break it on purpose: remove the `.data` copy loop, and see the message change.
  4. Debug it: `make debug` in one terminal. In another, `gdb-multiarch fw.elf`, then `target remote :1234`, `x/2wx 0`, `break systick_handler`, `continue`, `backtrace`.
  5. Match the two words at address 0 with the stack pointer and the reset handler. The second is odd because the lowest bit marks Thumb code.

`main.c`:

```c
#include <stdint.h>

#define REG(addr) (*(volatile uint32_t *)(addr))

#define UART_DATA   REG(0x40004000u)
#define UART_STATE  REG(0x40004004u)         /* bit 0: transmit buffer full */
#define UART_CTRL   REG(0x40004008u)         /* bit 0: transmit enable */
#define UART_BAUD   REG(0x40004010u)

#define SYST_CTRL   REG(0xE000E010u)
#define SYST_LOAD   REG(0xE000E014u)
#define SYST_VALUE  REG(0xE000E018u)
#define CPUID       REG(0xE000ED00u)

extern uint32_t _estack, _sidata, _sdata, _edata, _sbss, _ebss;

static volatile uint32_t ticks;              /* in .bss: shared with the interrupt */
static volatile uint32_t magic = 0x600DCAFEu; /* in .data: proves the copy worked */

static void uart_putc(char c)
{
    while (UART_STATE & 1u) { }
    UART_DATA = (uint32_t)c;
}

static void uart_puts(const char *s)
{
    while (*s)
        uart_putc(*s++);
}

static void uart_hex(uint32_t v)
{
    for (int shift = 28; shift >= 0; shift -= 4)
        uart_putc("0123456789ABCDEF"[(v >> shift) & 0xFu]);
}

void systick_handler(void)
{
    ticks = ticks + 1;
}

void fault_handler(void)
{
    uart_puts("FAULT\r\n");
    while (1) { }
}

int main(void)
{
    UART_BAUD = 16;
    UART_CTRL = 1;

    uart_puts("boot ok, CPUID=");
    uart_hex(CPUID);
    uart_puts(magic == 0x600DCAFEu ? " .data ok" : " .data BAD");
    uart_puts(ticks == 0 ? " .bss ok\r\n" : " .bss BAD\r\n");

    SYST_LOAD  = 250000u - 1u;               /* 10 ms at 25 MHz */
    SYST_VALUE = 0;
    SYST_CTRL  = 7u;                         /* enable, interrupt on, core clock */

    for (uint32_t n = 1; n <= 3; n++) {
        while (ticks < n * 10u)
            __asm__ volatile ("wfi");        /* sleep until an interrupt */
        uart_puts("tick\r\n");
    }
    uart_puts("PASS\r\n");
    while (1)
        __asm__ volatile ("wfi");
}

void reset_handler(void)
{
    uint32_t *src = &_sidata;
    for (uint32_t *dst = &_sdata; dst < &_edata; )
        *dst++ = *src++;                     /* copy initial values to RAM */
    for (uint32_t *dst = &_sbss; dst < &_ebss; )
        *dst++ = 0;                          /* clear zero-initialised data */
    main();
}

/* First word: initial stack pointer. Second word: where to start. */
__attribute__((section(".vectors"), used))
static const uintptr_t vectors[16] = {
    [0]  = (uintptr_t)&_estack,
    [1]  = (uintptr_t)reset_handler,
    [2]  = (uintptr_t)fault_handler,         /* NMI */
    [3]  = (uintptr_t)fault_handler,         /* HardFault */
    [15] = (uintptr_t)systick_handler,
};
```

`link.ld`:

```
MEMORY
{
    ROM (rx)  : ORIGIN = 0x00000000, LENGTH = 256K
    RAM (rwx) : ORIGIN = 0x20000000, LENGTH = 64K
}
_estack = ORIGIN(RAM) + LENGTH(RAM);

SECTIONS
{
    .text : { KEEP(*(.vectors)) *(.text*) *(.rodata*) . = ALIGN(4); } > ROM
    .data : { _sdata = .; *(.data*) . = ALIGN(4); _edata = .; } > RAM AT > ROM
    _sidata = LOADADDR(.data);
    .bss (NOLOAD) : { _sbss = .; *(.bss*) *(COMMON) . = ALIGN(4); _ebss = .; } > RAM
}
```

`Makefile` (the indented lines must start with a tab):

```make
CROSS  := arm-none-eabi-
CFLAGS := -mcpu=cortex-m3 -mthumb -Os -g -Wall -Wextra -ffreestanding -MMD
QEMU   := qemu-system-arm -M mps2-an385 -display none -monitor none -serial stdio

fw.elf: main.o link.ld
	$(CROSS)gcc -mcpu=cortex-m3 -mthumb -nostdlib -T link.ld -Wl,-Map=fw.map main.o -lgcc -o $@

%.o: %.c
	$(CROSS)gcc $(CFLAGS) -c $< -o $@

.PHONY: run debug clean
run: fw.elf
	$(QEMU) -kernel $<

debug: fw.elf
	$(QEMU) -kernel $< -S -gdb tcp::1234

clean:
	rm -f *.o *.d *.elf *.map

-include main.d
```

## 8. Interview questions

### Theory

**1. What does `volatile` do, and what doesn't it do?**
It makes the compiler perform every access in the code, in order relative to other volatile accesses. It doesn't make an access atomic, and doesn't stop the CPU or bus from reordering. Use it for registers and for variables shared with an interrupt.

**2. How do you set bits 7:4 of a register to 5 and keep the rest?**
Read, clear the field, OR in the new value, write: `r = (r & ~0xF0u) | (5u << 4)`. Then mention the traps: write-1-to-clear bits, reserved bits, and an interrupt that changes the same register in between.

**3. Why are C bit-fields risky for registers?**
The order and packing of bits depends on the compiler, and changing one field makes a hidden read-modify-write of unknown width. Masks and shifts are portable and visible.

**4. What happens before `main()`?**
The CPU loads the stack pointer and jumps to the reset handler, which copies `.data`, clears `.bss`, sets up clocks and memory, and in C++ runs global constructors. Then it calls `main()`.

**5. What belongs in an interrupt handler?**
Read and clear the cause, take the data that would be lost, signal a task, return. No long loops, no blocking calls, no memory allocation. In FreeRTOS, only call functions whose names contain `FromISR` ([source](https://freertos.gitbook.io/mastering-the-freertos-tm-real-time-kernel/mastering.ch07)).

**6. Polling or interrupts for a validation test?**
Polling is simple and has the shortest reaction time for one event, but it uses the CPU. Interrupts scale to many events. Do both across the test plan, because the interrupt path is a feature that needs validation too.

**7. What is the difference between a mutex and a semaphore?**
A mutex has an owner and protects data. A semaphore is a counter that signals events, and any task can give it. Use a mutex with priority inheritance for shared data, and never take one inside an interrupt.

**8. What is a HAL, and why does it help before silicon?**
It separates what the test does from how this platform does it. The same test source runs on simulation, emulation, FPGA and silicon, so a different result points to the platform or the chip, and not to a rewritten test.

**9. What is priority inversion?**
A high-priority task waits for a lock held by a low-priority task, while a middle-priority task keeps the low one from running. Priority inheritance raises the low task until it releases the lock. Also keep locked sections short.

**10. When do you need a memory barrier?**
When another observer (a core, DMA engine or device) must see accesses in a certain order. The classic case: write the descriptor in memory, **barrier**, then write the "go" register. Without it, the device may fetch an old descriptor.

### Scenario

**11. A register write has no effect in an optimised build but works in debug. Why?**
1. **Look at the disassembly first.** Is the store there? If it is missing or merged with another, the pointer isn't `volatile`.
2. **If the store is there, suspect time.** Optimised code runs faster, so it may write before the block's clock, reset or PLL is ready. Test by adding a wait on the ready bit, not just a delay.
3. **Then suspect order.** The write may still be posted, or may pass another one. Read back, or add a barrier.
4. **Prove the cause.** If adding a print "fixes" it, that supports timing but doesn't prove it.
5. Fix the cause and add a test that builds with the release settings.

**12. Your firmware prints nothing on first silicon. It worked on emulation.**
Connect a debugger and read the program counter. If it never left reset, check power, clock and straps. If it runs, the UART path is suspect: the baud rate depends on a real clock that emulation may fake, and pin settings may differ. Toggle a pin as the first instruction, since it needs the least hardware. Then check anything that emulation skipped, such as PLL lock and memory training.

**13. A test passes with caches off and fails with caches on.**
Suspect missing cache maintenance around DMA. Clean before the device reads, invalidate before the CPU reads what the device wrote. Check that buffers are aligned to a cache line and share no line with other data. If maintenance is correct, vary the timing: turning caches off also slows the code, so it can hide a race or a real coherency bug in hardware.

**14. The chip hangs when you read one block's registers.**
The bus is probably waiting for a reply that never comes, because the block has no clock, no power or is still in reset. Check those three before the read. If they are right, find out why the bus has no timeout that turns this into an error. That missing timeout is worth reporting even when software caused the hang.

**15. An interrupt is lost about once an hour.**
Count events at the source and in the handler, and compare. Read the handler for `|=` on a W1C status register, and for clearing after processing rather than before. Check edge or level triggering, and whether two events can merge into one. A handler should loop until the status reads empty. If the software is right, capture the interrupt line and the clear write together.

**16. Reduce a failing driver to something the design team can use.**
Log every register access from the failing run. Replay the log from a small bare-metal program. If it still fails, remove accesses by halves until nothing more can go. Deliver the short sequence, the expected and actual values, the failure rate, and the conditions. The team can run that in simulation.

**17. Live coding: a ring buffer between an interrupt and the main loop.**
One writer and one reader need no lock if each index has only one owner. Let the indexes run freely and mask them, so full and empty look different. This version passes its own checks, including counter wrap-around:

```c
#include <assert.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>

#define RING_SIZE 8u                         /* must be a power of two */

struct ring {
    volatile uint32_t head;                  /* written only by the producer (ISR) */
    volatile uint32_t tail;                  /* written only by the consumer */
    volatile uint8_t  data[RING_SIZE];
};

static bool ring_put(struct ring *r, uint8_t byte)
{
    if (r->head - r->tail == RING_SIZE)
        return false;                        /* full: caller counts the drop */
    r->data[r->head & (RING_SIZE - 1)] = byte;
    r->head = r->head + 1;                   /* publish after the data is stored */
    return true;
}

static bool ring_get(struct ring *r, uint8_t *byte)
{
    if (r->head == r->tail)
        return false;                        /* empty */
    *byte = r->data[r->tail & (RING_SIZE - 1)];
    r->tail = r->tail + 1;
    return true;
}

int main(void)
{
    struct ring r = { .head = UINT32_MAX - 2, .tail = UINT32_MAX - 2 };  /* test wrap */
    uint8_t b;

    assert(!ring_get(&r, &b));
    for (uint8_t i = 0; i < RING_SIZE; i++)
        assert(ring_put(&r, i));
    assert(!ring_put(&r, 99));
    for (uint8_t i = 0; i < RING_SIZE; i++)
        assert(ring_get(&r, &b) && b == i);
    assert(!ring_get(&r, &b));
    puts("ring buffer checks passed");
    return 0;
}
```

Say the limits aloud: this is safe for one interrupt and one loop on a simple single core. Between two cores, or on a CPU that reorders memory, use C11 atomics with release on the write and acquire on the read. Never overwrite silently when full. Count the drops.

**18. How strong is your C, and what have you written?**
Be exact about the level: reading firmware, changing test content, or writing it from nothing. Name the largest piece you wrote or changed, and what it ran on. If another language is stronger, say so, then offer the bare-metal exercise as evidence of learning.

## 9. Self-check quiz

1. What does `status |= DONE` do to a write-1-to-clear register with three bits set?
2. Does `volatile` make `count++` safe against an interrupt?
3. What are the first two words of a Cortex-M vector table?
4. Which section holds variables that start at zero?
5. How do you make sure that a posted write has arrived?
6. What do you check before reading a block's registers?
7. Bad data is 64 bytes long and 64-byte aligned. What do you suspect?
8. Which file decides where code goes in memory?
9. Why does every polling loop need a timeout?
10. What does priority inheritance fix?

<details>
<summary>Answers</summary>

1. It clears all three, because it writes back all the ones.
2. No. It is still a read, an add and a write.
3. The starting stack pointer and the reset handler's address.
4. `.bss`.
5. Read a register from the same device.
6. Its power, clock and reset.
7. A cache line problem, often missing maintenance around DMA.
8. The linker script. The map file shows the result.
9. So a dead block gives an error instead of a hang.
10. Priority inversion.

</details>

## 10. Resources

- [Linux kernel: why `volatile` should not be used](https://docs.kernel.org/process/volatile-considered-harmful.html). Free and short. Read it to understand the limits.
- [Linux kernel: ordering I/O writes](https://docs.kernel.org/driver-api/io_ordering.html). Free, one page.
- [Mastering the FreeRTOS Kernel, interrupt chapter](https://freertos.gitbook.io/mastering-the-freertos-tm-real-time-kernel/mastering.ch07). Free.
- [Arm: decoding a Cortex-M4 startup file](https://developer.arm.com/community/arm-community-blogs/b/architectures-and-processors-blog/posts/decoding-the-startup-file-for-arm-cortex-m4). Free.
- [QEMU MPS2 boards](https://qemu.readthedocs.io/en/master/system/arm/mps2.html). Free. Describes the board in exercise 3.
- *The C Programming Language*, Kernighan and Ritchie. Paid. From memory.
- *Making Embedded Systems*, Elecia White. Paid. From memory; a friendly first book on this topic.

*Statements without a link are standard engineering knowledge that I did not check against a source. Checked Dec 25, 2026.*
