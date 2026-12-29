---
title: "T10 questions \u2014 SerDes and signal integrity"
description: "36 interview questions on serdes and signal integrity, with answers."
sidebar:
  label: "T10 SerDes and signal integrity"
  order: 10
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

**36 questions**, from the basics up. 6 of the 21 jobs ask for this topic. Study guide: [T10 — SerDes & signal integrity](../../topics/t10-serdes-signal-integrity/).

Each question shows a short answer. Open it for what it means, the steps, an example and sometimes a diagram. Try to answer out loud before you open it.

## Basic

### What is a SerDes?

**Answer.** SerDes means serializer and deserializer. It turns many slow parallel bits into one very fast stream, and back again at the other end.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A chip can't have thousands of pins for data, so it sends bits one after another at very high speed. PCIe and Ethernet both use SerDes.

**Step by step**

1. The transmitter collects, say, 32 bits.
2. It sends them one by one at 32 times the speed.
3. The receiver finds the timing, reads each bit, and rebuilds the group.

**Example in the lab *(made up for teaching)***

Data inside the chip moves at 1 GHz on 32 wires. On the board, the same data moves over a single pair at 32 Gb/s.

</details>

### What is signal integrity?

**Answer.** It is how well a signal keeps its shape between the sender and the receiver.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

At high speed, wires don't behave like perfect connections. A bad shape means wrong bits.

**Step by step**

1. The signal loses strength along the way.
2. Part of it reflects at connectors and corners.
3. Neighbouring wires add noise.
4. The receiver must still tell a 1 from a 0.

**Example in the lab *(made up for teaching)***

The same chip works on a 5 cm trace and fails on a 40 cm one. The chip is fine, and the longer path has too much loss.

</details>

### What is an eye diagram?

**Answer.** It is a picture made by drawing many bits on top of each other. The clear space in the middle looks like an eye.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An open eye means the receiver can easily tell 1 from 0. A closing eye warns of errors before they become common.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Left: an open eye, easy to read. Right: a closed one, where noise and shaking fill the gap."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,78.1 26.7,56.5 31.6,42.6 36.3,35.4 41.3,32.2 45.9,30.9 50.9,30.4 55.6,30.1 60.3,30.2 65.2,30.6 69.9,31.5 74.9,33.9 79.5,39.4 84.5,50.6 89.2,69.9 93.8,94.9 98.8,117.0 103.5,131.0 108.4,138.2 113.1,141.4 118.1,142.9 122.7,143.2 127.4,142.9 132.4,141.6 137.0,138.6 142.0,131.7 146.7,118.1 151.6,96.2 156.3,71.0" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,73.8 26.7,96.0 31.6,114.1 36.3,125.0 41.3,130.2 45.9,132.5 50.9,133.4 55.6,133.8 60.3,133.8 65.2,133.4 69.9,132.3 74.9,129.6 79.5,123.8 84.5,112.0 89.2,93.1 93.8,71.0 98.8,53.1 103.5,42.4 108.4,37.3 113.1,35.0 118.1,34.1 122.7,33.8 127.4,34.1 132.4,35.0 137.0,37.3 142.0,42.6 146.7,53.1 151.6,71.2 156.3,93.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,33.6 26.7,34.1 31.6,34.6 36.3,34.7 41.3,34.9 45.9,34.9 50.9,34.9 55.6,34.9 60.3,34.9 65.2,34.7 69.9,34.6 74.9,34.1 79.5,33.3 84.5,31.8 89.2,30.2 93.8,28.8 98.8,28.2 103.5,27.7 108.4,27.5 113.1,27.5 118.1,27.5 122.7,27.5 127.4,27.7 132.4,28.2 137.0,29.3 142.0,31.8 146.7,37.6 151.6,49.6 156.3,69.8" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,32.5 26.7,31.0 31.6,29.8 36.3,29.1 41.3,29.0 45.9,28.8 50.9,28.6 55.6,28.6 60.3,28.6 65.2,28.6 69.9,28.6 74.9,28.5 79.5,28.2 84.5,27.5 89.2,26.9 93.8,26.1 98.8,25.6 103.5,25.4 108.4,25.3 113.1,25.3 118.1,25.3 122.7,25.4 127.4,25.9 132.4,27.2 137.0,29.9 142.0,36.0 146.7,48.5 151.6,69.1 156.3,94.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,83.0 26.7,107.0 31.6,125.1 36.3,135.4 41.3,140.2 45.9,142.2 50.9,143.0 55.6,143.4 60.3,143.2 65.2,142.7 69.9,141.3 74.9,137.9 79.5,130.4 84.5,115.8 89.2,93.1 93.8,67.8 98.8,48.5 103.5,37.4 108.4,32.0 113.1,29.6 118.1,28.6 122.7,28.3 127.4,28.2 132.4,28.0 137.0,28.0 142.0,28.2 146.7,28.3 151.6,28.5 156.3,28.8" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,140.5 26.7,138.9 31.6,137.8 36.3,137.1 41.3,137.0 45.9,136.8 50.9,136.6 55.6,136.5 60.3,136.3 65.2,135.7 69.9,134.2 74.9,130.9 79.5,123.7 84.5,109.9 89.2,89.0 93.8,66.4 98.8,49.8 103.5,40.3 108.4,35.8 113.1,33.9 118.1,33.0 122.7,32.6 127.4,32.5 132.4,32.5 137.0,32.3 142.0,32.3 146.7,32.0 151.6,31.7 156.3,31.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,71.8 26.7,93.9 31.6,113.1 36.3,125.1 41.3,131.0 45.9,133.8 50.9,134.9 55.6,135.2 60.3,134.9 65.2,134.1 69.9,131.8 74.9,126.7 79.5,116.2 84.5,97.8 89.2,73.9 93.8,52.5 98.8,38.7 103.5,31.7 108.4,28.5 113.1,27.2 118.1,26.7 122.7,26.7 127.4,27.2 132.4,28.6 137.0,31.8 142.0,39.2 146.7,53.4 151.6,76.0 156.3,101.6" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,26.7 26.7,26.7 31.6,26.7 36.3,26.6 41.3,26.6 45.9,26.6 50.9,26.6 55.6,26.6 60.3,26.6 65.2,26.7 69.9,26.9 74.9,27.0 79.5,27.7 84.5,29.0 89.2,30.7 93.8,32.8 98.8,34.2 103.5,35.0 108.4,35.5 113.1,35.7 118.1,35.7 122.7,35.7 127.4,35.7 132.4,35.7 137.0,35.7 142.0,35.7 146.7,35.4 151.6,35.0 156.3,34.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,136.3 26.7,135.0 31.6,134.1 36.3,133.8 41.3,133.4 45.9,133.4 50.9,133.3 55.6,133.1 60.3,133.0 65.2,132.3 69.9,130.9 74.9,127.5 79.5,120.2 84.5,106.4 89.2,86.1 93.8,65.0 98.8,49.6 103.5,41.1 108.4,37.3 113.1,35.5 118.1,34.7 122.7,34.4 127.4,34.2 132.4,34.2 137.0,34.1 142.0,33.8 146.7,33.3 151.6,32.3 156.3,31.0" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,27.5 26.7,25.6 31.6,24.3 36.3,23.7 41.3,23.5 45.9,23.4 50.9,23.4 55.6,23.7 60.3,24.2 65.2,25.4 69.9,28.6 74.9,35.5 79.5,49.4 84.5,71.4 89.2,96.8 93.8,117.0 98.8,129.0 103.5,134.7 108.4,137.3 113.1,138.4 118.1,138.9 122.7,139.0 127.4,139.2 132.4,139.2 137.0,139.2 142.0,139.2 146.7,139.2 151.6,139.2 156.3,139.4" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,137.1 26.7,137.1 31.6,137.1 36.3,137.0 41.3,137.0 45.9,137.0 50.9,137.0 55.6,136.8 60.3,136.5 65.2,135.8 69.9,134.2 74.9,130.2 79.5,121.9 84.5,106.4 89.2,83.8 93.8,61.0 98.8,44.6 103.5,35.7 108.4,31.7 113.1,29.8 118.1,29.1 122.7,28.8 127.4,28.6 132.4,28.5 137.0,28.5 142.0,28.3 146.7,28.0 151.6,27.4 156.3,26.4" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,85.9 26.7,108.6 31.6,124.0 36.3,132.2 41.3,136.0 45.9,137.6 50.9,138.2 55.6,138.6 60.3,138.6 65.2,138.7 69.9,138.7 74.9,138.7 79.5,138.7 84.5,138.9 89.2,139.0 93.8,139.0 98.8,139.2 103.5,139.2 108.4,139.2 113.1,139.2 118.1,139.2 122.7,139.0 127.4,138.9 132.4,138.4 137.0,137.4 142.0,135.0 146.7,129.4 151.6,118.4 156.3,99.7" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,141.6 26.7,142.7 31.6,143.5 36.3,144.0 41.3,144.2 45.9,144.2 50.9,144.2 55.6,144.0 60.3,143.7 65.2,142.6 69.9,140.3 74.9,134.9 79.5,123.8 84.5,104.6 89.2,80.3 93.8,58.9 98.8,45.3 103.5,38.2 108.4,35.2 113.1,33.9 118.1,33.4 122.7,33.3 127.4,33.6 132.4,34.4 137.0,36.3 142.0,41.0 146.7,50.6 151.6,67.4 156.3,89.4" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,26.9 26.7,25.8 31.6,24.8 36.3,24.2 41.3,24.0 45.9,23.8 50.9,23.8 55.6,23.8 60.3,24.2 65.2,24.8 69.9,26.6 74.9,30.4 79.5,38.9 84.5,54.9 89.2,78.6 93.8,102.9 98.8,120.6 103.5,130.4 108.4,135.0 113.1,137.1 118.1,137.9 122.7,138.2 127.4,138.4 132.4,138.4 137.0,138.4 142.0,138.6 146.7,138.6 151.6,138.6 156.3,138.7" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,101.3 184.4,83.2 189.3,64.0 194.0,50.1 199.0,42.2 203.6,38.4 208.6,36.8 213.3,36.2 217.9,35.8 222.9,35.7 227.6,35.7 232.5,35.5 237.2,35.4 242.2,35.2 246.8,35.0 251.5,34.9 256.5,34.9 261.1,34.9 266.1,34.9 270.8,34.9 275.7,34.9 280.4,34.9 285.1,34.9 290.1,34.9 294.7,35.0 299.7,35.4 304.4,36.0 309.3,37.6 314.0,41.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,37.4 184.4,31.8 189.3,29.1 194.0,27.8 199.0,27.2 203.6,27.0 208.6,26.9 213.3,26.9 217.9,27.0 222.9,27.0 227.6,27.4 232.5,28.0 237.2,29.4 242.2,33.1 246.8,41.0 251.5,56.0 256.5,78.9 261.1,103.5 266.1,121.8 270.8,132.2 275.7,137.1 280.4,139.2 285.1,140.2 290.1,140.5 294.7,140.5 299.7,140.3 304.4,139.8 309.3,138.7 314.0,136.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,29.9 184.4,29.3 189.3,29.0 194.0,28.8 199.0,28.8 203.6,28.8 208.6,28.8 213.3,28.8 217.9,28.8 222.9,28.8 227.6,29.0 232.5,29.3 237.2,30.2 242.2,32.2 246.8,36.6 251.5,45.4 256.5,59.2 261.1,74.7 266.1,86.9 270.8,93.8 275.7,97.1 280.4,98.6 285.1,99.0 290.1,99.0 294.7,98.4 299.7,97.3 304.4,95.8 309.3,94.6 314.0,93.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,57.9 184.4,72.0 189.3,83.2 194.0,89.8 199.0,93.0 203.6,94.4 208.6,95.0 213.3,95.2 217.9,95.4 222.9,95.5 227.6,95.7 232.5,96.0 237.2,96.6 242.2,98.4 246.8,102.1 251.5,108.6 256.5,117.1 261.1,124.8 266.1,129.8 270.8,132.3 275.7,133.6 280.4,134.1 285.1,134.2 290.1,134.2 294.7,134.1 299.7,133.8 304.4,132.6 309.3,130.4 314.0,125.1" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,102.1 184.4,103.8 189.3,104.8 194.0,105.1 199.0,105.3 203.6,105.3 208.6,105.4 213.3,105.4 217.9,105.4 222.9,105.6 227.6,106.1 232.5,106.9 237.2,108.3 242.2,110.6 246.8,113.0 251.5,114.7 256.5,115.8 261.1,116.3 266.1,116.5 270.8,116.5 275.7,116.6 280.4,116.6 285.1,116.5 290.1,116.5 294.7,116.2 299.7,115.5 304.4,113.9 309.3,110.6 314.0,103.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,111.2 184.4,96.0 189.3,75.8 194.0,57.4 199.0,45.4 203.6,39.2 208.6,36.3 213.3,35.4 217.9,35.4 222.9,36.2 227.6,38.4 232.5,43.4 237.2,52.5 242.2,64.6 246.8,76.2 251.5,83.8 256.5,87.8 261.1,89.6 266.1,90.4 270.8,90.7 275.7,90.7 280.4,90.7 285.1,90.2 290.1,89.4 294.7,87.5 299.7,83.5 304.4,77.3 309.3,70.2 314.0,64.6" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,57.1 184.4,64.8 189.3,69.8 194.0,72.2 199.0,73.3 203.6,73.8 208.6,73.9 213.3,73.9 217.9,74.1 222.9,74.1 227.6,74.1 232.5,74.2 237.2,74.4 242.2,75.0 246.8,76.3 251.5,78.9 256.5,82.9 261.1,87.0 266.1,90.1 270.8,91.8 275.7,92.8 280.4,93.1 285.1,93.3 290.1,93.3 294.7,93.1 299.7,92.8 304.4,91.8 309.3,89.9 314.0,85.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,108.6 184.4,108.6 189.3,108.6 194.0,108.5 199.0,108.5 203.6,108.5 208.6,108.5 213.3,108.5 217.9,108.5 222.9,108.3 227.6,108.2 232.5,107.4 237.2,105.9 242.2,102.4 246.8,95.8 251.5,85.6 256.5,74.2 261.1,65.4 266.1,60.5 270.8,58.1 275.7,57.1 280.4,56.8 285.1,57.1 290.1,58.2 294.7,60.8 299.7,66.4 304.4,76.5 309.3,90.6 314.0,104.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,85.6 184.4,93.8 189.3,99.2 194.0,102.2 199.0,103.5 203.6,104.2 208.6,104.3 213.3,104.5 217.9,104.5 222.9,104.5 227.6,104.6 232.5,104.6 237.2,104.6 242.2,105.0 246.8,105.3 251.5,105.9 256.5,106.7 261.1,107.4 266.1,107.7 270.8,107.8 275.7,107.8 280.4,108.0 285.1,108.0 290.1,108.0 294.7,108.2 299.7,108.3 304.4,108.8 309.3,109.6 314.0,110.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,87.7 184.4,69.9 189.3,53.8 194.0,43.0 199.0,37.4 203.6,34.9 208.6,33.9 213.3,33.4 217.9,33.3 222.9,33.3 227.6,33.4 232.5,33.9 237.2,35.0 242.2,37.6 246.8,42.4 251.5,49.3 256.5,56.5 261.1,61.6 266.1,64.5 270.8,65.8 275.7,66.4 280.4,66.6 285.1,66.7 290.1,66.9 294.7,67.0 299.7,67.5 304.4,68.6 309.3,70.9 314.0,74.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,42.1 184.4,39.7 189.3,38.1 194.0,37.3 199.0,37.0 203.6,36.8 208.6,36.6 213.3,36.5 217.9,36.3 222.9,36.0 227.6,35.2 232.5,33.9 237.2,32.0 242.2,30.4 246.8,29.3 251.5,28.6 256.5,28.5 261.1,28.3 266.1,28.3 270.8,28.3 275.7,28.3 280.4,28.3 285.1,28.3 290.1,28.3 294.7,28.3 299.7,28.5 304.4,29.0 309.3,29.8 314.0,31.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,29.4 184.4,33.9 189.3,41.6 194.0,51.8 199.0,60.8 203.6,66.7 208.6,69.8 213.3,71.4 217.9,72.5 222.9,73.9 227.6,76.8 232.5,82.1 237.2,89.9 242.2,98.1 246.8,104.2 251.5,107.5 256.5,109.1 261.1,109.8 266.1,110.1 270.8,110.2 275.7,110.2 280.4,110.2 285.1,110.2 290.1,110.2 294.7,110.4 299.7,110.6 304.4,110.9 309.3,111.5 314.0,113.1" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,134.1 184.4,131.0 189.3,128.5 194.0,126.7 199.0,125.9 203.6,125.6 208.6,125.3 213.3,125.3 217.9,125.0 222.9,124.6 227.6,123.7 232.5,121.6 237.2,117.1 242.2,108.5 246.8,95.5 251.5,81.8 256.5,71.7 261.1,66.1 266.1,63.4 270.8,62.2 275.7,61.8 280.4,61.6 285.1,61.4 290.1,61.4 294.7,61.3 299.7,61.0 304.4,60.2 309.3,58.7 314.0,55.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,102.1 184.4,105.1 189.3,110.6 194.0,117.9 199.0,125.1 203.6,129.8 208.6,132.0 213.3,132.3 217.9,130.9 222.9,126.6 227.6,117.3 232.5,101.6 237.2,81.6 242.2,64.2 246.8,53.1 251.5,47.5 256.5,45.1 261.1,44.0 266.1,43.5 270.8,43.4 275.7,43.4 280.4,43.4 285.1,43.4 290.1,43.5 294.7,44.0 299.7,45.0 304.4,47.2 309.3,52.2 314.0,61.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,90.7 184.4,75.5 189.3,58.9 194.0,46.1 199.0,38.9 203.6,35.4 208.6,33.9 213.3,33.3 217.9,33.0 222.9,32.8 227.6,32.8 232.5,32.6 237.2,32.3 242.2,32.0 246.8,31.7 251.5,31.5 256.5,31.4 261.1,31.4 266.1,31.4 270.8,31.4 275.7,31.5 280.4,31.8 285.1,32.5 290.1,34.2 294.7,38.2 299.7,45.9 304.4,58.1 309.3,71.8 314.0,82.7" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,37.8 184.4,34.2 189.3,32.2 194.0,31.0 199.0,30.7 203.6,30.6 208.6,30.6 213.3,30.9 217.9,31.7 222.9,33.4 227.6,36.5 232.5,41.0 237.2,45.4 242.2,48.6 246.8,50.2 251.5,51.0 256.5,51.4 261.1,51.5 266.1,51.7 270.8,51.7 275.7,51.7 280.4,51.8 285.1,52.0 290.1,52.5 294.7,53.3 299.7,55.0 304.4,57.6 309.3,60.2 314.0,61.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,50.2 184.4,53.3 189.3,55.4 194.0,56.3 199.0,56.8 203.6,57.1 208.6,57.1 213.3,57.1 217.9,57.1 222.9,57.1 227.6,57.1 232.5,57.1 237.2,57.1 242.2,56.8 246.8,56.3 251.5,55.4 256.5,53.4 261.1,50.9 266.1,48.5 270.8,46.9 275.7,46.1 280.4,45.6 285.1,45.6 290.1,45.8 294.7,46.2 299.7,47.5 304.4,50.6 309.3,57.0 314.0,68.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,43.4 184.4,40.6 189.3,37.0 194.0,33.8 199.0,31.7 203.6,30.6 208.6,30.2 213.3,30.1 217.9,30.4 222.9,31.4 227.6,33.4 232.5,37.1 237.2,42.1 242.2,46.9 246.8,49.9 251.5,51.5 256.5,52.3 261.1,52.6 266.1,52.8 270.8,52.8 275.7,52.8 280.4,52.6 285.1,52.5 290.1,51.8 294.7,50.6 299.7,47.8 304.4,43.7 309.3,38.9 314.0,34.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>Left: an open eye, easy to read. Right: a closed one, where noise and shaking fill the gap.</figcaption></figure>

**Step by step**

1. Capture thousands of bits.
2. Cut the signal into pieces one or two bits long.
3. Draw them all over each other.
4. Measure the height (voltage room) and the width (time room).

**Example in the lab *(made up for teaching)***

Lane 3 has an eye half as tall as the others. It still passes today, but it is the first lane to fail when the board heats up.

</details>

### What is noise?

**Answer.** Noise is any unwanted change added to a signal, from heat, power supplies or neighbouring wires.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Noise uses up the room between a 1 and a 0. Enough of it makes the receiver choose wrongly.

**Step by step**

1. The sender makes a clean level.
2. Noise moves it up or down a little.
3. The receiver compares it with a middle level.
4. If noise pushed it past the middle, the bit is wrong.

**Example in the lab *(made up for teaching)***

Errors appear only when a fan motor runs. Moving the motor's cable away from the link stops them.

</details>

### What is jitter?

**Answer.** Jitter is small variation in when signal edges arrive, compared with when they should.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The receiver reads each bit at a chosen moment. If edges move too much, it reads while the signal is changing.

<figure class="svp-fig"><svg viewBox="0 0 320 72" role="img" aria-label="The edges should come at even steps. Jitter means that some come a little early or late."><text x="0" y="22">Ideal</text><path d="M66 28H97.5V8H129V28H160.5V8H192V28H223.5V8H255V28H286.5V8H318" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="0" y="56">Real</text><path d="M66 62H97.5V42H134.67V62H155.46V42H195.15V62H217.2V42H259.725V62H288.075V42H318" fill="none" stroke="var(--ink)" stroke-width="2"/></svg><figcaption>The edges should come at even steps. Jitter means that some come a little early or late.</figcaption></figure>

**Step by step**

1. Each bit has a fixed time slot. At 32 Gb/s that is about 31 picoseconds.
2. Edges arrive slightly early or late.
3. The safe part of the slot gets smaller.

**Example in the lab *(made up for teaching)***

A clock with a noisy supply gives edges that wander by 8 ps. That is a quarter of the bit time at 32 Gb/s, and errors follow.

</details>

### What is bit error rate?

**Answer.** Bit error rate, or BER, is the number of wrong bits divided by all bits sent.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Every fast link makes some errors. The question is whether they are rare enough.

**Step by step**

1. Send a known pattern.
2. Compare what arrives with what was sent.
3. Count the wrong bits.
4. Divide by the total.

**Example in the lab *(made up for teaching)***

5 errors in 5 trillion bits is a BER of 1E-12. At 32 Gb/s that is one error about every 31 seconds.

</details>

### What is equalization?

**Answer.** Equalization changes a signal to cancel the damage that the wire will do, or has done.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Without it, links above a few Gb/s would work only over very short distances.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The board weakens high frequencies. The equalizer lifts them, so the sum is flat again."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,64.8 27.0,66.1 31.6,67.5 36.6,68.8 41.6,70.1 46.2,71.5 51.2,72.8 56.2,74.1 60.8,75.5 65.8,76.8 70.8,78.1 75.4,79.5 80.4,80.8 85.4,82.1 90.0,83.5 95.0,84.8 100.0,86.1 104.6,87.5 109.6,88.8 114.6,90.1 119.2,91.5 124.2,92.8 129.2,94.1 133.8,95.5 138.8,96.8 143.8,98.1 148.4,99.5 153.4,100.8 158.4,102.1 163.0,103.5 168.0,104.8 173.0,106.1 177.6,107.5 182.6,108.8 187.6,110.1 192.2,111.5 197.2,112.8 202.2,114.1 206.8,115.5 211.8,116.8 216.8,118.1 221.4,119.5 226.4,120.8 231.4,122.1 236.0,123.5 241.0,124.8 246.0,126.1 250.6,127.5 255.6,128.8 260.6,130.1 265.2,131.5 270.2,132.8 275.2,134.1 279.8,135.5 284.8,136.8 289.8,138.1 294.4,139.5 299.4,140.8 304.4,142.1 309.0,143.5 314.0,144.8" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,132.0 27.0,130.7 31.6,129.3 36.6,128.0 41.6,126.7 46.2,125.3 51.2,124.0 56.2,122.7 60.8,121.3 65.8,120.0 70.8,118.7 75.4,117.3 80.4,116.0 85.4,114.7 90.0,113.3 95.0,112.0 100.0,110.7 104.6,109.3 109.6,108.0 114.6,106.7 119.2,105.3 124.2,104.0 129.2,102.7 133.8,101.3 138.8,100.0 143.8,98.7 148.4,97.3 153.4,96.0 158.4,94.7 163.0,93.3 168.0,92.0 173.0,90.7 177.6,89.3 182.6,88.0 187.6,86.7 192.2,85.3 197.2,84.0 202.2,82.7 206.8,81.3 211.8,80.0 216.8,78.7 221.4,77.3 226.4,76.0 231.4,74.7 236.0,73.3 241.0,72.0 246.0,70.7 250.6,69.3 255.6,68.0 260.6,66.7 265.2,65.3 270.2,64.0 275.2,62.7 279.8,61.3 284.8,60.0 289.8,58.7 294.4,57.3 299.4,56.0 304.4,54.7 309.0,53.3 314.0,52.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><polyline points="22.0,32.8 168.0,32.8 314.0,32.8" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="33.68" y="55.19999999999999">board</text><text x="197.2" y="100">equalizer</text><text x="33.68" y="20">both together</text><text x="314" y="181" text-anchor="end" class="q">Frequency →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Strength →</text></g></svg><figcaption>The board weakens high frequencies. The equalizer lifts them, so the sum is flat again.</figcaption></figure>

**Step by step**

1. Wires weaken fast changes more than slow ones.
2. The transmitter can make fast changes stronger in advance.
3. The receiver can boost what was weakened and subtract leftovers from earlier bits.

**Example in the lab *(made up for teaching)***

The eye at the end of a long board is closed. After the receiver's equalizer is turned on, the same signal has an open eye.

</details>

### What is a channel?

**Answer.** The channel is everything the signal passes through between the two chips: package, board traces, connectors and cables.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The two chips can be perfect and the link still fail because of what lies between them.

**Step by step**

1. Each part takes away some of the signal.
2. Each joint reflects a little.
3. The total loss must be less than what the receiver can recover.

**Example in the lab *(made up for teaching)***

Two boards use the same chips. The one with an extra connector has 3 dB more loss and fails at the top speed.

</details>

### Why do we need equalization?

**Answer.** Copper loses high frequencies more than low ones. Fast transitions shrink while long runs keep full height, so bits run into each other. Equalization restores the balance.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The channel is the whole path: package, board, connector and cable. When one bit's energy leaks into the next, it is called intersymbol interference, or ISI. Equalization is any method that undoes it.

Without it, no modern fast link would work over a normal board.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The board weakens high frequencies. The equalizer lifts them, so the sum is flat again."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,64.8 27.0,66.1 31.6,67.5 36.6,68.8 41.6,70.1 46.2,71.5 51.2,72.8 56.2,74.1 60.8,75.5 65.8,76.8 70.8,78.1 75.4,79.5 80.4,80.8 85.4,82.1 90.0,83.5 95.0,84.8 100.0,86.1 104.6,87.5 109.6,88.8 114.6,90.1 119.2,91.5 124.2,92.8 129.2,94.1 133.8,95.5 138.8,96.8 143.8,98.1 148.4,99.5 153.4,100.8 158.4,102.1 163.0,103.5 168.0,104.8 173.0,106.1 177.6,107.5 182.6,108.8 187.6,110.1 192.2,111.5 197.2,112.8 202.2,114.1 206.8,115.5 211.8,116.8 216.8,118.1 221.4,119.5 226.4,120.8 231.4,122.1 236.0,123.5 241.0,124.8 246.0,126.1 250.6,127.5 255.6,128.8 260.6,130.1 265.2,131.5 270.2,132.8 275.2,134.1 279.8,135.5 284.8,136.8 289.8,138.1 294.4,139.5 299.4,140.8 304.4,142.1 309.0,143.5 314.0,144.8" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="22.0,132.0 27.0,130.7 31.6,129.3 36.6,128.0 41.6,126.7 46.2,125.3 51.2,124.0 56.2,122.7 60.8,121.3 65.8,120.0 70.8,118.7 75.4,117.3 80.4,116.0 85.4,114.7 90.0,113.3 95.0,112.0 100.0,110.7 104.6,109.3 109.6,108.0 114.6,106.7 119.2,105.3 124.2,104.0 129.2,102.7 133.8,101.3 138.8,100.0 143.8,98.7 148.4,97.3 153.4,96.0 158.4,94.7 163.0,93.3 168.0,92.0 173.0,90.7 177.6,89.3 182.6,88.0 187.6,86.7 192.2,85.3 197.2,84.0 202.2,82.7 206.8,81.3 211.8,80.0 216.8,78.7 221.4,77.3 226.4,76.0 231.4,74.7 236.0,73.3 241.0,72.0 246.0,70.7 250.6,69.3 255.6,68.0 260.6,66.7 265.2,65.3 270.2,64.0 275.2,62.7 279.8,61.3 284.8,60.0 289.8,58.7 294.4,57.3 299.4,56.0 304.4,54.7 309.0,53.3 314.0,52.0" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><polyline points="22.0,32.8 168.0,32.8 314.0,32.8" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-linejoin="round"/><text x="33.68" y="55.19999999999999">board</text><text x="197.2" y="100">equalizer</text><text x="33.68" y="20">both together</text><text x="314" y="181" text-anchor="end" class="q">Frequency →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Strength →</text></g></svg><figcaption>The board weakens high frequencies. The equalizer lifts them, so the sum is flat again.</figcaption></figure>

**Step by step**

1. A quick change contains high frequencies.
2. The board weakens those the most.
3. So single bits arrive small, and long runs arrive large.
4. The equalizer lifts the weak part or lowers the strong part.

**Example in the lab *(made up for teaching)***

On a 40 cm trace the eye is closed. With equalization on it opens to 60 mV, and the errors stop.

</details>

### What is lane margining and why is it useful in post-silicon work?

**Answer.** The receiver moves its own sampling point and counts errors, so you see the eye margin in a real system without a scope. It shows which lane is weak, but not why.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Margin is how far you can move the sampling point in time or voltage before errors appear. A lane with little margin works today but has no room for heat, ageing or a longer cable.

It is the fastest way to see how healthy a link is, and it needs no equipment.

<figure class="svp-fig"><svg viewBox="0 0 320 70" role="img" aria-label="Margining: move the reading point to each side until errors begin. The green part is the margin."><rect x="5" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="13.6875" y="40" text-anchor="middle" class="on">×</text><rect x="24.375" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="33.0625" y="40" text-anchor="middle" class="on">×</text><rect x="43.75" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="63.125" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="82.5" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="101.875" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="121.25" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="140.625" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="160" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="179.375" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="198.75" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="218.125" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="237.5" y="22" width="17.375" height="26" rx="2" fill="var(--ok)"/><rect x="256.875" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="265.5625" y="40" text-anchor="middle" class="on">×</text><rect x="276.25" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="284.9375" y="40" text-anchor="middle" class="on">×</text><rect x="295.625" y="22" width="17.375" height="26" rx="2" fill="var(--red)"/><text x="304.3125" y="40" text-anchor="middle" class="on">×</text><path d="M149.3125 20v30" stroke="var(--ink)" stroke-width="3"/><text x="149.3125" y="13" text-anchor="middle">chosen point</text><text x="5" y="64" class="q">early</text><text x="313" y="64" text-anchor="end" class="q">late</text></svg><figcaption>Margining: move the reading point to each side until errors begin. The green part is the margin.</figcaption></figure>

**Step by step**

1. Read data at the best point.
2. Move the reading point a little to the side and count errors.
3. Go on until errors start.
4. The distance is the margin.

**Example in the lab *(made up for teaching)***

Lanes 0 to 14 can move 12 steps before errors, and lane 15 only 4. It works today, and it is the lane to watch.

**Longer answer for the interview**

The receiver moves its sampling point and reports errors, so you measure eye margin in a real system without a scope. PCIe 4.0 required timing margining; 5.0 also requires voltage margining ([source](https://www.synopsys.com/articles/accelerating-32gtps-pcie5-designs.html)). It is good for comparing lanes, boards, units and temperatures, and for finding a marginal lane before it fails.

Limit: it measures at the receiver's sampler, after equalization, so it doesn't tell you which part of the channel is at fault.

</details>

### You have never worked on PAM4. How would you test a PAM4 receiver next month?

**Answer.** Say so, then give the plan. Reuse the method from Gen5: loopback, PRBS, margin per lane, corners. Then add what's new: level spacing, three eyes, pre-FEC BER as the main measure, corrected-symbol histograms, and burst behaviour. Name what you'd ask an experienced colleague first.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

PAM4 sends two bits per symbol with four voltage levels, so there are three eyes stacked up. Raw errors are normal and FEC repairs them, so you judge the error rate before correction.

New tasks are normal, and a good plan is worth more than pretending.

**Step by step**

1. Say what you haven't done.
2. Say what stays the same.
3. List what is new.
4. Say what you would ask first.

**Example in the lab *(made up for teaching)***

"The loopback and margin steps are the same as Gen5. New for me are three eyes and errors before FEC, so I'd start by reading those counters on a good link."

</details>

### What is the Nyquist frequency of a 32 GT/s NRZ link?

**Answer.** 16 GHz.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

NRZ carries one bit per symbol, and Nyquist is half the symbol rate.

You need this number to read any loss plot.

**Step by step**

1. The fastest pattern is 1, 0, 1, 0.
2. One full wave needs two bits.
3. 32 ÷ 2 = 16 GHz.

**Example in the lab *(made up for teaching)***

On an S21 plot, go to 16 GHz and read the loss for a Gen5 link.

</details>

### How many eyes does PAM4 have?

**Answer.** Three.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Four levels have three gaps between them.

Each eye must be checked, because the worst one decides.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Left: NRZ, two levels, one large eye. Right: PAM4, four levels, three small eyes, twice the bits."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,99.5 26.7,123.2 31.6,137.8 36.3,145.1 41.3,148.3 45.9,149.6 50.9,150.1 55.6,150.1 60.3,149.6 65.2,148.3 69.9,145.3 74.9,138.1 79.5,123.8 84.5,100.5 89.2,72.6 93.8,49.8 98.8,35.8 103.5,29.1 108.4,26.1 113.1,24.8 118.1,24.3 122.7,24.3 127.4,24.6 132.4,25.6 137.0,28.0 142.0,33.6 146.7,45.1 151.6,65.8 156.3,93.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,96.6 26.7,68.0 31.6,44.8 36.3,31.0 41.3,24.3 45.9,21.3 50.9,20.2 55.6,19.7 60.3,19.7 65.2,20.3 69.9,21.9 74.9,25.8 79.5,34.2 84.5,50.6 89.2,75.7 93.8,103.2 98.8,124.2 103.5,136.2 108.4,141.8 113.1,144.3 118.1,145.3 122.7,145.6 127.4,145.4 132.4,144.6 137.0,142.7 142.0,138.2 146.7,128.5 151.6,110.1 156.3,83.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,147.4 26.7,147.7 31.6,147.8 36.3,147.8 41.3,148.0 45.9,148.0 50.9,148.0 55.6,148.0 60.3,148.0 65.2,148.0 69.9,148.0 74.9,148.2 79.5,148.5 84.5,148.8 89.2,149.3 93.8,149.8 98.8,150.1 103.5,150.2 108.4,150.2 113.1,150.2 118.1,150.2 122.7,150.1 127.4,149.9 132.4,149.3 137.0,147.8 142.0,144.5 146.7,136.8 151.6,121.8 156.3,97.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,18.2 26.7,17.6 31.6,17.4 36.3,17.3 41.3,17.1 45.9,17.1 50.9,17.1 55.6,17.1 60.3,17.1 65.2,17.1 69.9,17.3 74.9,17.3 79.5,17.6 84.5,18.4 89.2,19.4 93.8,20.6 98.8,21.6 103.5,22.1 108.4,22.4 113.1,22.6 118.1,22.7 122.7,23.0 127.4,23.5 132.4,25.0 137.0,28.2 142.0,35.2 146.7,49.4 151.6,72.8 156.3,100.5" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,148.6 26.7,147.2 31.6,146.2 36.3,145.8 41.3,145.4 45.9,145.3 50.9,145.3 55.6,145.3 60.3,145.3 65.2,145.3 69.9,145.4 74.9,145.6 79.5,146.1 84.5,147.0 89.2,148.0 93.8,149.0 98.8,149.6 103.5,149.9 108.4,150.1 113.1,150.1 118.1,150.1 122.7,150.1 127.4,150.1 132.4,150.1 137.0,150.1 142.0,150.1 146.7,149.9 151.6,149.8 156.3,149.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,78.7 26.7,105.4 31.6,125.1 36.3,136.2 41.3,141.4 45.9,143.7 50.9,144.6 55.6,145.1 60.3,145.3 65.2,145.3 69.9,145.4 74.9,145.6 79.5,145.9 84.5,146.6 89.2,147.7 93.8,149.0 98.8,149.9 103.5,150.6 108.4,150.9 113.1,151.0 118.1,151.0 122.7,150.9 127.4,150.6 132.4,149.8 137.0,148.0 142.0,143.5 146.7,134.1 151.6,116.2 156.3,89.6" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,147.8 26.7,148.8 31.6,149.4 36.3,149.8 41.3,149.8 45.9,149.9 50.9,149.9 55.6,149.8 60.3,149.4 65.2,148.8 69.9,147.4 74.9,143.7 79.5,135.8 84.5,120.0 89.2,94.7 93.8,65.8 98.8,42.9 103.5,29.3 108.4,22.7 113.1,19.8 118.1,18.6 122.7,18.1 127.4,17.9 132.4,17.8 137.0,17.8 142.0,17.8 146.7,17.9 151.6,18.1 156.3,18.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,92.5 26.7,117.4 31.6,133.1 36.3,141.0 41.3,144.5 45.9,146.1 50.9,146.6 55.6,146.6 60.3,146.1 65.2,144.8 69.9,141.6 74.9,134.4 79.5,119.7 84.5,95.7 89.2,66.9 93.8,43.0 98.8,28.6 103.5,21.6 108.4,18.4 113.1,17.1 118.1,16.5 122.7,16.3 127.4,16.2 132.4,16.2 137.0,16.2 142.0,16.2 146.7,16.2 151.6,16.2 156.3,16.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,150.7 26.7,150.2 31.6,149.8 36.3,149.6 41.3,149.4 45.9,149.3 50.9,149.3 55.6,149.3 60.3,149.3 65.2,149.3 69.9,149.3 74.9,149.1 79.5,149.0 84.5,148.6 89.2,148.2 93.8,147.5 98.8,147.0 103.5,146.7 108.4,146.6 113.1,146.4 118.1,146.4 122.7,146.4 127.4,146.4 132.4,146.4 137.0,146.4 142.0,146.6 146.7,146.6 151.6,146.7 156.3,147.0" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,88.3 26.7,61.1 31.6,40.5 36.3,28.8 41.3,23.2 45.9,20.8 50.9,19.8 55.6,19.7 60.3,20.0 65.2,21.0 69.9,23.5 74.9,29.6 79.5,42.1 84.5,63.5 89.2,90.9 93.8,115.4 98.8,130.9 103.5,138.7 108.4,142.2 113.1,143.8 118.1,144.5 122.7,144.6 127.4,144.8 132.4,145.0 137.0,145.1 142.0,145.4 146.7,146.1 151.6,147.4 156.3,148.8" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,17.3 26.7,17.3 31.6,17.1 36.3,17.1 41.3,17.1 45.9,17.1 50.9,17.1 55.6,17.1 60.3,17.1 65.2,17.3 69.9,17.3 74.9,17.6 79.5,18.1 84.5,19.0 89.2,20.5 93.8,21.8 98.8,22.7 103.5,23.4 108.4,23.5 113.1,23.7 118.1,23.7 122.7,23.7 127.4,23.7 132.4,23.7 137.0,23.7 142.0,23.5 146.7,23.2 151.6,22.7 156.3,21.9" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,19.8 26.7,20.5 31.6,21.0 36.3,21.3 41.3,21.3 45.9,21.4 50.9,21.4 55.6,21.6 60.3,21.9 65.2,22.6 69.9,24.2 74.9,28.0 79.5,36.5 84.5,52.8 89.2,78.4 93.8,106.7 98.8,128.6 103.5,141.3 108.4,147.2 113.1,149.9 118.1,150.9 122.7,151.2 127.4,151.0 132.4,150.1 137.0,147.8 142.0,142.4 146.7,130.9 151.6,109.9 156.3,81.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,80.0 26.7,107.8 31.6,128.5 36.3,140.2 41.3,145.8 45.9,148.2 50.9,149.3 55.6,149.6 60.3,149.8 65.2,149.9 69.9,149.9 74.9,150.1 79.5,150.2 84.5,150.4 89.2,150.7 93.8,151.2 98.8,151.5 103.5,151.7 108.4,151.7 113.1,151.7 118.1,151.7 122.7,151.5 127.4,151.2 132.4,150.4 137.0,148.5 142.0,144.2 146.7,134.6 151.6,116.2 156.3,89.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,73.3 26.7,100.3 31.6,122.4 36.3,135.7 41.3,142.1 45.9,145.0 50.9,146.2 55.6,146.7 60.3,146.9 65.2,146.9 69.9,146.9 74.9,146.9 79.5,146.7 84.5,146.2 89.2,145.8 93.8,145.3 98.8,145.0 103.5,144.6 108.4,144.6 113.1,144.5 118.1,144.3 122.7,144.2 127.4,143.7 132.4,142.4 137.0,139.5 142.0,133.0 146.7,119.7 151.6,97.3 156.3,69.6" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,82.6 184.4,91.5 189.3,99.2 194.0,103.8 199.0,106.2 203.6,107.2 208.6,107.7 213.3,107.8 217.9,107.8 222.9,107.8 227.6,107.8 232.5,107.7 237.2,107.5 242.2,107.0 246.8,106.4 251.5,105.8 256.5,105.4 261.1,105.3 266.1,105.1 270.8,105.1 275.7,105.1 280.4,105.3 285.1,105.3 290.1,105.6 294.7,106.2 299.7,107.8 304.4,111.4 309.3,117.9 314.0,127.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,121.0 184.4,130.7 189.3,138.4 194.0,142.9 199.0,145.1 203.6,146.1 208.6,146.4 213.3,146.6 217.9,146.6 222.9,146.2 227.6,145.6 232.5,144.3 237.2,141.3 242.2,135.4 246.8,126.4 251.5,116.8 256.5,109.6 261.1,105.4 266.1,103.5 270.8,102.7 275.7,102.4 280.4,102.2 285.1,102.4 290.1,102.7 294.7,103.7 299.7,105.6 304.4,109.8 309.3,117.1 314.0,126.6" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,60.0 184.4,59.4 189.3,59.0 194.0,58.9 199.0,58.9 203.6,58.9 208.6,58.9 213.3,59.0 217.9,59.2 222.9,59.7 227.6,60.6 232.5,63.2 237.2,68.2 242.2,76.8 246.8,87.5 251.5,96.8 256.5,102.7 261.1,105.6 266.1,106.9 270.8,107.5 275.7,107.7 280.4,107.8 285.1,107.8 290.1,107.8 294.7,107.8 299.7,108.0 304.4,108.0 309.3,108.2 314.0,108.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,101.6 184.4,84.0 189.3,72.3 194.0,66.1 199.0,63.2 203.6,61.9 208.6,61.4 213.3,61.1 217.9,61.0 222.9,60.6 227.6,60.2 232.5,58.9 237.2,56.2 242.2,50.9 246.8,43.0 251.5,35.0 256.5,29.1 261.1,25.9 266.1,24.3 270.8,23.7 275.7,23.4 280.4,23.4 285.1,23.5 290.1,24.2 294.7,25.4 299.7,28.3 304.4,34.7 309.3,46.4 314.0,63.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,37.6 184.4,28.5 189.3,22.6 194.0,19.7 199.0,18.2 203.6,17.8 208.6,17.6 213.3,17.6 217.9,17.9 222.9,18.7 227.6,20.6 232.5,25.3 237.2,35.2 242.2,54.1 246.8,81.4 251.5,109.8 256.5,130.2 261.1,141.4 266.1,146.6 270.8,149.0 275.7,149.8 280.4,150.1 285.1,149.9 290.1,149.1 294.7,147.4 299.7,143.2 304.4,134.7 309.3,120.0 314.0,101.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,109.8 184.4,125.4 189.3,135.4 194.0,140.5 199.0,142.7 203.6,143.7 208.6,144.2 213.3,144.2 217.9,144.0 222.9,143.7 227.6,142.6 232.5,140.2 237.2,135.4 242.2,127.4 246.8,117.9 251.5,110.1 256.5,105.4 261.1,103.0 266.1,102.1 270.8,101.6 275.7,101.4 280.4,101.4 285.1,101.3 290.1,101.3 294.7,101.3 299.7,101.3 304.4,101.3 309.3,101.3 314.0,101.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,43.0 184.4,33.6 189.3,25.8 194.0,20.8 199.0,18.4 203.6,17.3 208.6,16.8 213.3,16.6 217.9,16.6 222.9,17.0 227.6,17.6 232.5,19.0 237.2,22.2 242.2,28.2 246.8,37.1 251.5,46.6 256.5,53.4 261.1,57.1 266.1,59.0 270.8,59.7 275.7,60.0 280.4,60.2 285.1,60.0 290.1,59.8 294.7,59.2 299.7,57.6 304.4,54.2 309.3,48.2 314.0,40.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,127.7 184.4,118.6 189.3,112.2 194.0,108.6 199.0,106.9 203.6,106.2 208.6,105.9 213.3,105.6 217.9,105.4 222.9,105.1 227.6,104.2 232.5,102.1 237.2,97.3 242.2,87.7 246.8,72.2 251.5,53.8 256.5,38.9 261.1,30.1 266.1,25.6 270.8,23.7 275.7,22.9 280.4,22.6 285.1,22.6 290.1,22.9 294.7,23.5 299.7,25.1 304.4,28.5 309.3,34.7 314.0,43.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,124.5 184.4,115.5 189.3,109.8 194.0,106.7 199.0,105.4 203.6,105.0 208.6,104.6 213.3,104.6 217.9,104.6 222.9,105.0 227.6,105.6 232.5,106.9 237.2,110.1 242.2,115.8 246.8,124.5 251.5,133.3 256.5,139.8 261.1,143.4 266.1,145.0 270.8,145.8 275.7,145.9 280.4,146.1 285.1,146.2 290.1,146.2 294.7,146.2 299.7,146.4 304.4,146.6 309.3,146.9 314.0,147.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,84.6 184.4,76.0 189.3,70.2 194.0,67.2 199.0,65.9 203.6,65.3 208.6,65.0 213.3,65.0 217.9,64.8 222.9,64.8 227.6,64.8 232.5,64.6 237.2,64.5 242.2,64.2 246.8,63.7 251.5,63.2 256.5,62.9 261.1,62.6 266.1,62.4 270.8,62.4 275.7,62.4 280.4,62.4 285.1,62.4 290.1,62.4 294.7,62.4 299.7,62.6 304.4,62.9 309.3,63.2 314.0,63.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,62.4 184.4,61.1 189.3,60.2 194.0,59.5 199.0,59.2 203.6,59.0 208.6,59.0 213.3,59.2 217.9,59.4 222.9,60.0 227.6,61.4 232.5,64.8 237.2,71.8 242.2,84.8 246.8,103.5 251.5,121.9 256.5,135.0 261.1,141.9 266.1,145.3 270.8,146.6 275.7,147.2 280.4,147.4 285.1,147.4 290.1,146.9 294.7,145.9 299.7,143.7 304.4,138.4 309.3,128.2 314.0,111.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,118.4 184.4,110.4 189.3,105.6 194.0,103.2 199.0,102.1 203.6,101.8 208.6,101.4 213.3,101.4 217.9,101.4 222.9,101.4 227.6,101.4 232.5,101.6 237.2,101.8 242.2,102.2 246.8,102.9 251.5,103.7 256.5,104.2 261.1,104.6 266.1,104.8 270.8,104.8 275.7,104.8 280.4,104.8 285.1,104.8 290.1,104.8 294.7,104.8 299.7,104.8 304.4,104.8 309.3,104.8 314.0,104.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,145.9 184.4,145.9 189.3,145.8 194.0,145.8 199.0,145.8 203.6,145.8 208.6,145.8 213.3,145.6 217.9,145.6 222.9,145.4 227.6,145.0 232.5,143.8 237.2,141.6 242.2,136.8 246.8,129.1 251.5,120.2 256.5,113.0 261.1,108.6 266.1,106.6 270.8,105.6 275.7,105.1 280.4,105.0 285.1,104.8 290.1,104.3 294.7,103.5 299.7,101.6 304.4,97.4 309.3,90.4 314.0,81.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,80.5 184.4,107.2 189.3,126.2 194.0,136.5 199.0,141.3 203.6,143.4 208.6,144.2 213.3,144.5 217.9,144.5 222.9,144.2 227.6,143.2 232.5,141.0 237.2,135.8 242.2,125.8 246.8,109.6 251.5,90.9 256.5,75.8 261.1,67.0 266.1,62.7 270.8,60.8 275.7,60.0 280.4,59.7 285.1,59.8 290.1,60.2 294.7,61.1 299.7,63.7 304.4,69.3 309.3,80.2 314.0,97.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,147.7 184.4,146.7 189.3,146.1 194.0,145.8 199.0,145.8 203.6,145.6 208.6,145.6 213.3,145.6 217.9,145.6 222.9,145.6 227.6,145.6 232.5,145.8 237.2,146.1 242.2,146.4 246.8,147.2 251.5,148.2 256.5,149.0 261.1,149.3 266.1,149.6 270.8,149.6 275.7,149.6 280.4,149.6 285.1,149.6 290.1,149.4 294.7,149.0 299.7,147.7 304.4,145.1 309.3,139.8 314.0,131.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,148.3 184.4,146.7 189.3,145.6 194.0,145.0 199.0,144.6 203.6,144.5 208.6,144.3 213.3,144.2 217.9,143.8 222.9,143.0 227.6,141.1 232.5,136.6 237.2,127.2 242.2,109.4 246.8,84.2 251.5,58.9 256.5,41.0 261.1,31.4 266.1,26.9 270.8,25.0 275.7,24.2 280.4,23.8 285.1,23.7 290.1,24.0 294.7,24.5 299.7,25.8 304.4,28.6 309.3,34.1 314.0,41.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,89.4 184.4,60.3 189.3,38.6 194.0,26.4 199.0,20.6 203.6,18.1 208.6,17.1 213.3,17.0 217.9,17.3 222.9,18.4 227.6,21.3 232.5,27.8 237.2,41.3 242.2,63.8 246.8,91.8 251.5,116.0 256.5,130.9 261.1,138.4 266.1,141.8 270.8,143.2 275.7,143.8 280.4,144.0 285.1,143.8 290.1,143.4 294.7,142.2 299.7,139.4 304.4,133.4 309.3,121.9 314.0,105.1" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,149.0 184.4,149.6 189.3,150.2 194.0,150.6 199.0,150.6 203.6,150.7 208.6,150.7 213.3,150.6 217.9,150.4 222.9,150.1 227.6,149.3 232.5,147.0 237.2,142.2 242.2,132.6 246.8,116.6 251.5,97.3 256.5,81.0 261.1,71.0 266.1,66.1 270.8,64.0 275.7,63.0 280.4,62.6 285.1,62.2 290.1,61.8 294.7,60.6 299.7,58.4 304.4,53.8 309.3,46.1 314.0,36.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,81.1 184.4,89.4 189.3,95.4 194.0,98.7 199.0,100.2 203.6,100.8 208.6,101.1 213.3,101.1 217.9,100.8 222.9,100.0 227.6,97.9 232.5,93.6 237.2,84.6 242.2,70.1 246.8,52.8 251.5,38.6 256.5,30.1 261.1,25.9 266.1,24.0 270.8,23.2 275.7,22.9 280.4,22.7 285.1,22.7 290.1,22.6 294.7,22.4 299.7,22.2 304.4,21.8 309.3,20.8 314.0,19.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,69.8 184.4,49.8 189.3,33.9 194.0,24.5 199.0,20.0 203.6,17.9 208.6,17.1 213.3,16.8 217.9,17.0 222.9,17.3 227.6,18.6 232.5,21.3 237.2,27.4 242.2,39.0 246.8,57.0 251.5,76.6 256.5,91.4 261.1,99.8 266.1,103.8 270.8,105.6 275.7,106.2 280.4,106.6 285.1,106.6 290.1,106.2 294.7,105.6 299.7,103.8 304.4,100.2 309.3,93.3 314.0,83.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,88.8 184.4,97.0 189.3,102.1 194.0,104.8 199.0,105.9 203.6,106.4 208.6,106.6 213.3,106.7 217.9,106.7 222.9,106.7 227.6,106.7 232.5,106.6 237.2,106.2 242.2,105.6 246.8,104.8 251.5,104.0 256.5,103.4 261.1,103.2 266.1,103.0 270.8,102.9 275.7,102.9 280.4,102.9 285.1,102.7 290.1,102.6 294.7,102.2 299.7,101.3 304.4,99.0 309.3,94.6 314.0,87.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,114.4 184.4,131.0 189.3,141.8 194.0,147.4 199.0,149.8 203.6,150.9 208.6,151.4 213.3,151.5 217.9,151.5 222.9,151.5 227.6,151.5 232.5,151.4 237.2,151.0 242.2,150.2 246.8,149.1 251.5,147.7 256.5,146.4 261.1,145.6 266.1,145.3 270.8,145.1 275.7,145.0 280.4,145.0 285.1,144.8 290.1,144.5 294.7,143.8 299.7,142.4 304.4,139.0 309.3,133.3 314.0,125.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,53.9 184.4,38.9 189.3,29.8 194.0,25.1 199.0,23.2 203.6,22.4 208.6,22.1 213.3,22.2 217.9,22.7 222.9,24.0 227.6,27.4 232.5,34.6 237.2,49.3 242.2,73.0 246.8,101.0 251.5,123.8 256.5,137.4 261.1,144.2 266.1,147.0 270.8,148.3 275.7,149.0 280.4,149.1 285.1,149.1 290.1,149.3 294.7,149.3 299.7,149.3 304.4,149.4 309.3,149.6 314.0,150.1" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,94.7 184.4,119.0 189.3,134.1 194.0,141.6 199.0,145.1 203.6,146.6 208.6,147.0 213.3,147.2 217.9,147.0 222.9,146.4 227.6,144.8 232.5,141.3 237.2,133.9 242.2,120.5 246.8,102.6 251.5,85.8 256.5,74.6 261.1,68.6 266.1,65.9 270.8,64.8 275.7,64.3 280.4,64.2 285.1,64.0 290.1,64.0 294.7,63.8 299.7,63.5 304.4,63.0 309.3,62.4 314.0,61.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,20.5 184.4,20.8 189.3,21.0 194.0,21.1 199.0,21.1 203.6,21.1 208.6,21.1 213.3,21.1 217.9,21.1 222.9,21.1 227.6,21.1 232.5,21.1 237.2,21.0 242.2,20.6 246.8,20.3 251.5,20.0 256.5,19.8 261.1,19.7 266.1,19.7 270.8,19.7 275.7,19.7 280.4,19.8 285.1,20.3 290.1,21.6 294.7,24.3 299.7,30.4 304.4,43.2 309.3,65.3 314.0,93.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,151.2 184.4,151.0 189.3,151.0 194.0,151.0 199.0,151.0 203.6,150.9 208.6,150.9 213.3,150.7 217.9,150.2 222.9,149.3 227.6,146.7 232.5,141.1 237.2,129.1 242.2,108.0 246.8,79.8 251.5,53.8 256.5,36.5 261.1,27.5 266.1,23.5 270.8,21.8 275.7,21.0 280.4,20.8 285.1,20.8 290.1,21.0 294.7,21.4 299.7,22.7 304.4,25.4 309.3,30.9 314.0,38.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,83.4 184.4,109.9 189.3,128.2 194.0,137.8 199.0,142.2 203.6,144.2 208.6,145.0 213.3,145.3 217.9,145.1 222.9,144.8 227.6,143.7 232.5,141.1 237.2,135.4 242.2,124.3 246.8,107.4 251.5,88.6 256.5,74.6 261.1,66.4 266.1,62.6 270.8,61.0 275.7,60.2 280.4,60.0 285.1,60.0 290.1,60.3 294.7,61.3 299.7,63.5 304.4,68.6 309.3,78.7 314.0,94.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,86.2 184.4,78.4 189.3,72.3 194.0,68.8 199.0,67.0 203.6,66.2 208.6,66.1 213.3,66.1 217.9,66.2 222.9,67.0 227.6,68.6 232.5,72.5 237.2,80.5 242.2,94.4 246.8,112.3 251.5,128.3 256.5,138.6 261.1,143.7 266.1,146.1 270.8,147.0 275.7,147.5 280.4,147.7 285.1,147.5 290.1,147.4 294.7,146.7 299.7,145.1 304.4,141.8 309.3,135.4 314.0,126.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,85.3 184.4,111.8 189.3,130.2 194.0,140.0 199.0,144.6 203.6,146.6 208.6,147.5 213.3,147.8 217.9,148.0 222.9,148.0 227.6,148.0 232.5,147.8 237.2,147.7 242.2,147.4 246.8,146.9 251.5,146.2 256.5,145.8 261.1,145.4 266.1,145.3 270.8,145.3 275.7,145.1 280.4,145.0 285.1,144.5 290.1,143.5 294.7,141.0 299.7,135.2 304.4,123.2 309.3,102.2 314.0,74.6" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,106.9 184.4,106.9 189.3,107.0 194.0,107.0 199.0,107.2 203.6,107.2 208.6,107.0 213.3,107.0 217.9,106.9 222.9,106.4 227.6,105.3 232.5,102.6 237.2,96.8 242.2,85.4 246.8,67.8 251.5,48.5 256.5,33.6 261.1,25.0 266.1,21.0 270.8,19.2 275.7,18.4 280.4,18.2 285.1,18.4 290.1,18.9 294.7,20.5 299.7,24.0 304.4,31.5 309.3,44.8 314.0,62.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,82.7 184.4,57.0 189.3,39.2 194.0,29.6 199.0,25.3 203.6,23.4 208.6,22.6 213.3,22.4 217.9,22.4 222.9,22.7 227.6,23.8 232.5,26.2 237.2,31.8 242.2,42.4 246.8,58.4 251.5,75.7 256.5,88.8 261.1,96.2 266.1,99.5 270.8,101.1 275.7,101.8 280.4,102.1 285.1,102.1 290.1,102.2 294.7,102.2 299.7,102.2 304.4,102.2 309.3,102.2 314.0,102.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,106.1 184.4,105.0 189.3,104.0 194.0,103.5 199.0,103.4 203.6,103.2 208.6,103.2 213.3,103.2 217.9,103.2 222.9,103.2 227.6,103.2 232.5,103.4 237.2,103.7 242.2,104.3 246.8,105.1 251.5,105.9 256.5,106.4 261.1,106.6 266.1,106.7 270.8,106.7 275.7,106.7 280.4,106.6 285.1,106.4 290.1,105.9 294.7,104.8 299.7,102.2 304.4,97.1 309.3,88.5 314.0,78.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,148.5 184.4,147.5 189.3,146.9 194.0,146.6 199.0,146.4 203.6,146.2 208.6,146.2 213.3,146.1 217.9,145.9 222.9,145.6 227.6,144.8 232.5,142.9 237.2,139.0 242.2,132.5 246.8,124.0 251.5,116.5 256.5,111.7 261.1,109.3 266.1,108.3 270.8,107.8 275.7,107.7 280.4,107.5 285.1,107.7 290.1,107.8 294.7,108.3 299.7,109.3 304.4,111.7 309.3,116.5 314.0,124.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,125.6 184.4,134.4 189.3,141.1 194.0,144.8 199.0,146.6 203.6,147.4 208.6,147.7 213.3,147.8 217.9,147.7 222.9,147.4 227.6,146.4 232.5,144.3 237.2,139.7 242.2,130.1 246.8,114.6 251.5,96.2 256.5,81.0 261.1,71.8 266.1,67.4 270.8,65.3 275.7,64.5 280.4,64.0 285.1,63.8 290.1,63.4 294.7,62.6 299.7,60.6 304.4,56.6 309.3,49.4 314.0,39.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>Left: NRZ, two levels, one large eye. Right: PAM4, four levels, three small eyes, twice the bits.</figcaption></figure>

**Step by step**

1. Four levels.
2. Three gaps between them.
3. One eye in each gap.

**Example in the lab *(made up for teaching)***

The top eye is smaller than the others. The sender's levels aren't evenly spaced.

</details>

## Medium

### Compare FFE, CTLE and DFE.

**Answer.** FFE pre-shapes the signal, at the cost of swing. CTLE boosts high frequency, including noise and crosstalk. DFE subtracts known post-cursor ISI without boosting noise, but it can't fix pre-cursors, and it can spread errors.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A cursor is the bit being read. Pre-cursor ISI comes from the next bit, and post-cursor ISI from earlier ones. FFE is feed-forward, CTLE is an analog filter, and DFE is decision feedback.

They are the three main tools, and each has a weakness that you should name.

<figure class="svp-fig"><div class="fl"><span><span class="bx">Sender: FFE</span></span><span><i aria-hidden="true">→</i><span class="bx">Board and cable</span></span><span><i aria-hidden="true">→</i><span class="bx">Receiver: CTLE</span></span><span><i aria-hidden="true">→</i><span class="bx">Decision and DFE</span></span><span><i aria-hidden="true">→</i><span class="bx">Bits</span></span></div><figcaption>Where each equalizer sits.</figcaption></figure>

**Step by step**

1. FFE, at the sender: shape the signal before it leaves.
2. CTLE, at the receiver: turn up the high tones, noise too.
3. DFE, after the decision: subtract the echo of bits already known.
4. It can't remove an echo that comes before the bit.

**Example in the lab *(made up for teaching)***

Next to a noisy neighbour, more CTLE makes errors worse. Using less CTLE and more DFE makes them go away.

</details>

### What is the difference between random and deterministic jitter?

**Answer.** Random jitter is Gaussian and has no peak limit, so you quote rms. Deterministic jitter is bounded and has a cause you can find. At low BER, random jitter is multiplied by about 14, so small amounts matter.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Jitter is variation in when edges arrive. Random jitter comes from thermal noise. Deterministic jitter has causes such as crosstalk, supply noise or the data pattern. rms is the statistical spread.

One kind can be hunted down, and the other can only be budgeted for.

**Step by step**

1. Measure many edges.
2. If they form one bell shape, it is random.
3. If there are two humps or a pattern, something causes it.
4. Find that cause first.

**Example in the lab *(made up for teaching)***

The histogram has two humps, 6 ps apart. They match high and low of a nearby 100 MHz clock, so the routing is the lead.

</details>

### Why did the industry choose PAM4 instead of faster NRZ?

**Answer.** Doubling the NRZ rate doubles the Nyquist frequency, where the channel may lose too much. PAM4 stays at the same Nyquist and accepts about 9.5 dB less signal-to-noise, repaired with FEC.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Nyquist frequency is half the symbol rate, and it is where the fastest pattern has its energy. Channel loss grows with frequency. PAM4 has three small eyes in the space of one, which is where the 9.5 dB goes.

It explains the main change in links over the last years.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="Left: NRZ, two levels, one large eye. Right: PAM4, four levels, three small eyes, twice the bits."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,99.5 26.7,123.2 31.6,137.8 36.3,145.1 41.3,148.3 45.9,149.6 50.9,150.1 55.6,150.1 60.3,149.6 65.2,148.3 69.9,145.3 74.9,138.1 79.5,123.8 84.5,100.5 89.2,72.6 93.8,49.8 98.8,35.8 103.5,29.1 108.4,26.1 113.1,24.8 118.1,24.3 122.7,24.3 127.4,24.6 132.4,25.6 137.0,28.0 142.0,33.6 146.7,45.1 151.6,65.8 156.3,93.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,96.6 26.7,68.0 31.6,44.8 36.3,31.0 41.3,24.3 45.9,21.3 50.9,20.2 55.6,19.7 60.3,19.7 65.2,20.3 69.9,21.9 74.9,25.8 79.5,34.2 84.5,50.6 89.2,75.7 93.8,103.2 98.8,124.2 103.5,136.2 108.4,141.8 113.1,144.3 118.1,145.3 122.7,145.6 127.4,145.4 132.4,144.6 137.0,142.7 142.0,138.2 146.7,128.5 151.6,110.1 156.3,83.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,147.4 26.7,147.7 31.6,147.8 36.3,147.8 41.3,148.0 45.9,148.0 50.9,148.0 55.6,148.0 60.3,148.0 65.2,148.0 69.9,148.0 74.9,148.2 79.5,148.5 84.5,148.8 89.2,149.3 93.8,149.8 98.8,150.1 103.5,150.2 108.4,150.2 113.1,150.2 118.1,150.2 122.7,150.1 127.4,149.9 132.4,149.3 137.0,147.8 142.0,144.5 146.7,136.8 151.6,121.8 156.3,97.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,18.2 26.7,17.6 31.6,17.4 36.3,17.3 41.3,17.1 45.9,17.1 50.9,17.1 55.6,17.1 60.3,17.1 65.2,17.1 69.9,17.3 74.9,17.3 79.5,17.6 84.5,18.4 89.2,19.4 93.8,20.6 98.8,21.6 103.5,22.1 108.4,22.4 113.1,22.6 118.1,22.7 122.7,23.0 127.4,23.5 132.4,25.0 137.0,28.2 142.0,35.2 146.7,49.4 151.6,72.8 156.3,100.5" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,148.6 26.7,147.2 31.6,146.2 36.3,145.8 41.3,145.4 45.9,145.3 50.9,145.3 55.6,145.3 60.3,145.3 65.2,145.3 69.9,145.4 74.9,145.6 79.5,146.1 84.5,147.0 89.2,148.0 93.8,149.0 98.8,149.6 103.5,149.9 108.4,150.1 113.1,150.1 118.1,150.1 122.7,150.1 127.4,150.1 132.4,150.1 137.0,150.1 142.0,150.1 146.7,149.9 151.6,149.8 156.3,149.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,78.7 26.7,105.4 31.6,125.1 36.3,136.2 41.3,141.4 45.9,143.7 50.9,144.6 55.6,145.1 60.3,145.3 65.2,145.3 69.9,145.4 74.9,145.6 79.5,145.9 84.5,146.6 89.2,147.7 93.8,149.0 98.8,149.9 103.5,150.6 108.4,150.9 113.1,151.0 118.1,151.0 122.7,150.9 127.4,150.6 132.4,149.8 137.0,148.0 142.0,143.5 146.7,134.1 151.6,116.2 156.3,89.6" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,147.8 26.7,148.8 31.6,149.4 36.3,149.8 41.3,149.8 45.9,149.9 50.9,149.9 55.6,149.8 60.3,149.4 65.2,148.8 69.9,147.4 74.9,143.7 79.5,135.8 84.5,120.0 89.2,94.7 93.8,65.8 98.8,42.9 103.5,29.3 108.4,22.7 113.1,19.8 118.1,18.6 122.7,18.1 127.4,17.9 132.4,17.8 137.0,17.8 142.0,17.8 146.7,17.9 151.6,18.1 156.3,18.2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,92.5 26.7,117.4 31.6,133.1 36.3,141.0 41.3,144.5 45.9,146.1 50.9,146.6 55.6,146.6 60.3,146.1 65.2,144.8 69.9,141.6 74.9,134.4 79.5,119.7 84.5,95.7 89.2,66.9 93.8,43.0 98.8,28.6 103.5,21.6 108.4,18.4 113.1,17.1 118.1,16.5 122.7,16.3 127.4,16.2 132.4,16.2 137.0,16.2 142.0,16.2 146.7,16.2 151.6,16.2 156.3,16.3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,150.7 26.7,150.2 31.6,149.8 36.3,149.6 41.3,149.4 45.9,149.3 50.9,149.3 55.6,149.3 60.3,149.3 65.2,149.3 69.9,149.3 74.9,149.1 79.5,149.0 84.5,148.6 89.2,148.2 93.8,147.5 98.8,147.0 103.5,146.7 108.4,146.6 113.1,146.4 118.1,146.4 122.7,146.4 127.4,146.4 132.4,146.4 137.0,146.4 142.0,146.6 146.7,146.6 151.6,146.7 156.3,147.0" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,88.3 26.7,61.1 31.6,40.5 36.3,28.8 41.3,23.2 45.9,20.8 50.9,19.8 55.6,19.7 60.3,20.0 65.2,21.0 69.9,23.5 74.9,29.6 79.5,42.1 84.5,63.5 89.2,90.9 93.8,115.4 98.8,130.9 103.5,138.7 108.4,142.2 113.1,143.8 118.1,144.5 122.7,144.6 127.4,144.8 132.4,145.0 137.0,145.1 142.0,145.4 146.7,146.1 151.6,147.4 156.3,148.8" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,17.3 26.7,17.3 31.6,17.1 36.3,17.1 41.3,17.1 45.9,17.1 50.9,17.1 55.6,17.1 60.3,17.1 65.2,17.3 69.9,17.3 74.9,17.6 79.5,18.1 84.5,19.0 89.2,20.5 93.8,21.8 98.8,22.7 103.5,23.4 108.4,23.5 113.1,23.7 118.1,23.7 122.7,23.7 127.4,23.7 132.4,23.7 137.0,23.7 142.0,23.5 146.7,23.2 151.6,22.7 156.3,21.9" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,19.8 26.7,20.5 31.6,21.0 36.3,21.3 41.3,21.3 45.9,21.4 50.9,21.4 55.6,21.6 60.3,21.9 65.2,22.6 69.9,24.2 74.9,28.0 79.5,36.5 84.5,52.8 89.2,78.4 93.8,106.7 98.8,128.6 103.5,141.3 108.4,147.2 113.1,149.9 118.1,150.9 122.7,151.2 127.4,151.0 132.4,150.1 137.0,147.8 142.0,142.4 146.7,130.9 151.6,109.9 156.3,81.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,80.0 26.7,107.8 31.6,128.5 36.3,140.2 41.3,145.8 45.9,148.2 50.9,149.3 55.6,149.6 60.3,149.8 65.2,149.9 69.9,149.9 74.9,150.1 79.5,150.2 84.5,150.4 89.2,150.7 93.8,151.2 98.8,151.5 103.5,151.7 108.4,151.7 113.1,151.7 118.1,151.7 122.7,151.5 127.4,151.2 132.4,150.4 137.0,148.5 142.0,144.2 146.7,134.6 151.6,116.2 156.3,89.1" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="22.0,73.3 26.7,100.3 31.6,122.4 36.3,135.7 41.3,142.1 45.9,145.0 50.9,146.2 55.6,146.7 60.3,146.9 65.2,146.9 69.9,146.9 74.9,146.9 79.5,146.7 84.5,146.2 89.2,145.8 93.8,145.3 98.8,145.0 103.5,144.6 108.4,144.6 113.1,144.5 118.1,144.3 122.7,144.2 127.4,143.7 132.4,142.4 137.0,139.5 142.0,133.0 146.7,119.7 151.6,97.3 156.3,69.6" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,82.6 184.4,91.5 189.3,99.2 194.0,103.8 199.0,106.2 203.6,107.2 208.6,107.7 213.3,107.8 217.9,107.8 222.9,107.8 227.6,107.8 232.5,107.7 237.2,107.5 242.2,107.0 246.8,106.4 251.5,105.8 256.5,105.4 261.1,105.3 266.1,105.1 270.8,105.1 275.7,105.1 280.4,105.3 285.1,105.3 290.1,105.6 294.7,106.2 299.7,107.8 304.4,111.4 309.3,117.9 314.0,127.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,121.0 184.4,130.7 189.3,138.4 194.0,142.9 199.0,145.1 203.6,146.1 208.6,146.4 213.3,146.6 217.9,146.6 222.9,146.2 227.6,145.6 232.5,144.3 237.2,141.3 242.2,135.4 246.8,126.4 251.5,116.8 256.5,109.6 261.1,105.4 266.1,103.5 270.8,102.7 275.7,102.4 280.4,102.2 285.1,102.4 290.1,102.7 294.7,103.7 299.7,105.6 304.4,109.8 309.3,117.1 314.0,126.6" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,60.0 184.4,59.4 189.3,59.0 194.0,58.9 199.0,58.9 203.6,58.9 208.6,58.9 213.3,59.0 217.9,59.2 222.9,59.7 227.6,60.6 232.5,63.2 237.2,68.2 242.2,76.8 246.8,87.5 251.5,96.8 256.5,102.7 261.1,105.6 266.1,106.9 270.8,107.5 275.7,107.7 280.4,107.8 285.1,107.8 290.1,107.8 294.7,107.8 299.7,108.0 304.4,108.0 309.3,108.2 314.0,108.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,101.6 184.4,84.0 189.3,72.3 194.0,66.1 199.0,63.2 203.6,61.9 208.6,61.4 213.3,61.1 217.9,61.0 222.9,60.6 227.6,60.2 232.5,58.9 237.2,56.2 242.2,50.9 246.8,43.0 251.5,35.0 256.5,29.1 261.1,25.9 266.1,24.3 270.8,23.7 275.7,23.4 280.4,23.4 285.1,23.5 290.1,24.2 294.7,25.4 299.7,28.3 304.4,34.7 309.3,46.4 314.0,63.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,37.6 184.4,28.5 189.3,22.6 194.0,19.7 199.0,18.2 203.6,17.8 208.6,17.6 213.3,17.6 217.9,17.9 222.9,18.7 227.6,20.6 232.5,25.3 237.2,35.2 242.2,54.1 246.8,81.4 251.5,109.8 256.5,130.2 261.1,141.4 266.1,146.6 270.8,149.0 275.7,149.8 280.4,150.1 285.1,149.9 290.1,149.1 294.7,147.4 299.7,143.2 304.4,134.7 309.3,120.0 314.0,101.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,109.8 184.4,125.4 189.3,135.4 194.0,140.5 199.0,142.7 203.6,143.7 208.6,144.2 213.3,144.2 217.9,144.0 222.9,143.7 227.6,142.6 232.5,140.2 237.2,135.4 242.2,127.4 246.8,117.9 251.5,110.1 256.5,105.4 261.1,103.0 266.1,102.1 270.8,101.6 275.7,101.4 280.4,101.4 285.1,101.3 290.1,101.3 294.7,101.3 299.7,101.3 304.4,101.3 309.3,101.3 314.0,101.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,43.0 184.4,33.6 189.3,25.8 194.0,20.8 199.0,18.4 203.6,17.3 208.6,16.8 213.3,16.6 217.9,16.6 222.9,17.0 227.6,17.6 232.5,19.0 237.2,22.2 242.2,28.2 246.8,37.1 251.5,46.6 256.5,53.4 261.1,57.1 266.1,59.0 270.8,59.7 275.7,60.0 280.4,60.2 285.1,60.0 290.1,59.8 294.7,59.2 299.7,57.6 304.4,54.2 309.3,48.2 314.0,40.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,127.7 184.4,118.6 189.3,112.2 194.0,108.6 199.0,106.9 203.6,106.2 208.6,105.9 213.3,105.6 217.9,105.4 222.9,105.1 227.6,104.2 232.5,102.1 237.2,97.3 242.2,87.7 246.8,72.2 251.5,53.8 256.5,38.9 261.1,30.1 266.1,25.6 270.8,23.7 275.7,22.9 280.4,22.6 285.1,22.6 290.1,22.9 294.7,23.5 299.7,25.1 304.4,28.5 309.3,34.7 314.0,43.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,124.5 184.4,115.5 189.3,109.8 194.0,106.7 199.0,105.4 203.6,105.0 208.6,104.6 213.3,104.6 217.9,104.6 222.9,105.0 227.6,105.6 232.5,106.9 237.2,110.1 242.2,115.8 246.8,124.5 251.5,133.3 256.5,139.8 261.1,143.4 266.1,145.0 270.8,145.8 275.7,145.9 280.4,146.1 285.1,146.2 290.1,146.2 294.7,146.2 299.7,146.4 304.4,146.6 309.3,146.9 314.0,147.5" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,84.6 184.4,76.0 189.3,70.2 194.0,67.2 199.0,65.9 203.6,65.3 208.6,65.0 213.3,65.0 217.9,64.8 222.9,64.8 227.6,64.8 232.5,64.6 237.2,64.5 242.2,64.2 246.8,63.7 251.5,63.2 256.5,62.9 261.1,62.6 266.1,62.4 270.8,62.4 275.7,62.4 280.4,62.4 285.1,62.4 290.1,62.4 294.7,62.4 299.7,62.6 304.4,62.9 309.3,63.2 314.0,63.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,62.4 184.4,61.1 189.3,60.2 194.0,59.5 199.0,59.2 203.6,59.0 208.6,59.0 213.3,59.2 217.9,59.4 222.9,60.0 227.6,61.4 232.5,64.8 237.2,71.8 242.2,84.8 246.8,103.5 251.5,121.9 256.5,135.0 261.1,141.9 266.1,145.3 270.8,146.6 275.7,147.2 280.4,147.4 285.1,147.4 290.1,146.9 294.7,145.9 299.7,143.7 304.4,138.4 309.3,128.2 314.0,111.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,118.4 184.4,110.4 189.3,105.6 194.0,103.2 199.0,102.1 203.6,101.8 208.6,101.4 213.3,101.4 217.9,101.4 222.9,101.4 227.6,101.4 232.5,101.6 237.2,101.8 242.2,102.2 246.8,102.9 251.5,103.7 256.5,104.2 261.1,104.6 266.1,104.8 270.8,104.8 275.7,104.8 280.4,104.8 285.1,104.8 290.1,104.8 294.7,104.8 299.7,104.8 304.4,104.8 309.3,104.8 314.0,104.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,145.9 184.4,145.9 189.3,145.8 194.0,145.8 199.0,145.8 203.6,145.8 208.6,145.8 213.3,145.6 217.9,145.6 222.9,145.4 227.6,145.0 232.5,143.8 237.2,141.6 242.2,136.8 246.8,129.1 251.5,120.2 256.5,113.0 261.1,108.6 266.1,106.6 270.8,105.6 275.7,105.1 280.4,105.0 285.1,104.8 290.1,104.3 294.7,103.5 299.7,101.6 304.4,97.4 309.3,90.4 314.0,81.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,80.5 184.4,107.2 189.3,126.2 194.0,136.5 199.0,141.3 203.6,143.4 208.6,144.2 213.3,144.5 217.9,144.5 222.9,144.2 227.6,143.2 232.5,141.0 237.2,135.8 242.2,125.8 246.8,109.6 251.5,90.9 256.5,75.8 261.1,67.0 266.1,62.7 270.8,60.8 275.7,60.0 280.4,59.7 285.1,59.8 290.1,60.2 294.7,61.1 299.7,63.7 304.4,69.3 309.3,80.2 314.0,97.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,147.7 184.4,146.7 189.3,146.1 194.0,145.8 199.0,145.8 203.6,145.6 208.6,145.6 213.3,145.6 217.9,145.6 222.9,145.6 227.6,145.6 232.5,145.8 237.2,146.1 242.2,146.4 246.8,147.2 251.5,148.2 256.5,149.0 261.1,149.3 266.1,149.6 270.8,149.6 275.7,149.6 280.4,149.6 285.1,149.6 290.1,149.4 294.7,149.0 299.7,147.7 304.4,145.1 309.3,139.8 314.0,131.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,148.3 184.4,146.7 189.3,145.6 194.0,145.0 199.0,144.6 203.6,144.5 208.6,144.3 213.3,144.2 217.9,143.8 222.9,143.0 227.6,141.1 232.5,136.6 237.2,127.2 242.2,109.4 246.8,84.2 251.5,58.9 256.5,41.0 261.1,31.4 266.1,26.9 270.8,25.0 275.7,24.2 280.4,23.8 285.1,23.7 290.1,24.0 294.7,24.5 299.7,25.8 304.4,28.6 309.3,34.1 314.0,41.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,89.4 184.4,60.3 189.3,38.6 194.0,26.4 199.0,20.6 203.6,18.1 208.6,17.1 213.3,17.0 217.9,17.3 222.9,18.4 227.6,21.3 232.5,27.8 237.2,41.3 242.2,63.8 246.8,91.8 251.5,116.0 256.5,130.9 261.1,138.4 266.1,141.8 270.8,143.2 275.7,143.8 280.4,144.0 285.1,143.8 290.1,143.4 294.7,142.2 299.7,139.4 304.4,133.4 309.3,121.9 314.0,105.1" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,149.0 184.4,149.6 189.3,150.2 194.0,150.6 199.0,150.6 203.6,150.7 208.6,150.7 213.3,150.6 217.9,150.4 222.9,150.1 227.6,149.3 232.5,147.0 237.2,142.2 242.2,132.6 246.8,116.6 251.5,97.3 256.5,81.0 261.1,71.0 266.1,66.1 270.8,64.0 275.7,63.0 280.4,62.6 285.1,62.2 290.1,61.8 294.7,60.6 299.7,58.4 304.4,53.8 309.3,46.1 314.0,36.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,81.1 184.4,89.4 189.3,95.4 194.0,98.7 199.0,100.2 203.6,100.8 208.6,101.1 213.3,101.1 217.9,100.8 222.9,100.0 227.6,97.9 232.5,93.6 237.2,84.6 242.2,70.1 246.8,52.8 251.5,38.6 256.5,30.1 261.1,25.9 266.1,24.0 270.8,23.2 275.7,22.9 280.4,22.7 285.1,22.7 290.1,22.6 294.7,22.4 299.7,22.2 304.4,21.8 309.3,20.8 314.0,19.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,69.8 184.4,49.8 189.3,33.9 194.0,24.5 199.0,20.0 203.6,17.9 208.6,17.1 213.3,16.8 217.9,17.0 222.9,17.3 227.6,18.6 232.5,21.3 237.2,27.4 242.2,39.0 246.8,57.0 251.5,76.6 256.5,91.4 261.1,99.8 266.1,103.8 270.8,105.6 275.7,106.2 280.4,106.6 285.1,106.6 290.1,106.2 294.7,105.6 299.7,103.8 304.4,100.2 309.3,93.3 314.0,83.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,88.8 184.4,97.0 189.3,102.1 194.0,104.8 199.0,105.9 203.6,106.4 208.6,106.6 213.3,106.7 217.9,106.7 222.9,106.7 227.6,106.7 232.5,106.6 237.2,106.2 242.2,105.6 246.8,104.8 251.5,104.0 256.5,103.4 261.1,103.2 266.1,103.0 270.8,102.9 275.7,102.9 280.4,102.9 285.1,102.7 290.1,102.6 294.7,102.2 299.7,101.3 304.4,99.0 309.3,94.6 314.0,87.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,114.4 184.4,131.0 189.3,141.8 194.0,147.4 199.0,149.8 203.6,150.9 208.6,151.4 213.3,151.5 217.9,151.5 222.9,151.5 227.6,151.5 232.5,151.4 237.2,151.0 242.2,150.2 246.8,149.1 251.5,147.7 256.5,146.4 261.1,145.6 266.1,145.3 270.8,145.1 275.7,145.0 280.4,145.0 285.1,144.8 290.1,144.5 294.7,143.8 299.7,142.4 304.4,139.0 309.3,133.3 314.0,125.3" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,53.9 184.4,38.9 189.3,29.8 194.0,25.1 199.0,23.2 203.6,22.4 208.6,22.1 213.3,22.2 217.9,22.7 222.9,24.0 227.6,27.4 232.5,34.6 237.2,49.3 242.2,73.0 246.8,101.0 251.5,123.8 256.5,137.4 261.1,144.2 266.1,147.0 270.8,148.3 275.7,149.0 280.4,149.1 285.1,149.1 290.1,149.3 294.7,149.3 299.7,149.3 304.4,149.4 309.3,149.6 314.0,150.1" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,94.7 184.4,119.0 189.3,134.1 194.0,141.6 199.0,145.1 203.6,146.6 208.6,147.0 213.3,147.2 217.9,147.0 222.9,146.4 227.6,144.8 232.5,141.3 237.2,133.9 242.2,120.5 246.8,102.6 251.5,85.8 256.5,74.6 261.1,68.6 266.1,65.9 270.8,64.8 275.7,64.3 280.4,64.2 285.1,64.0 290.1,64.0 294.7,63.8 299.7,63.5 304.4,63.0 309.3,62.4 314.0,61.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,20.5 184.4,20.8 189.3,21.0 194.0,21.1 199.0,21.1 203.6,21.1 208.6,21.1 213.3,21.1 217.9,21.1 222.9,21.1 227.6,21.1 232.5,21.1 237.2,21.0 242.2,20.6 246.8,20.3 251.5,20.0 256.5,19.8 261.1,19.7 266.1,19.7 270.8,19.7 275.7,19.7 280.4,19.8 285.1,20.3 290.1,21.6 294.7,24.3 299.7,30.4 304.4,43.2 309.3,65.3 314.0,93.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,151.2 184.4,151.0 189.3,151.0 194.0,151.0 199.0,151.0 203.6,150.9 208.6,150.9 213.3,150.7 217.9,150.2 222.9,149.3 227.6,146.7 232.5,141.1 237.2,129.1 242.2,108.0 246.8,79.8 251.5,53.8 256.5,36.5 261.1,27.5 266.1,23.5 270.8,21.8 275.7,21.0 280.4,20.8 285.1,20.8 290.1,21.0 294.7,21.4 299.7,22.7 304.4,25.4 309.3,30.9 314.0,38.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,83.4 184.4,109.9 189.3,128.2 194.0,137.8 199.0,142.2 203.6,144.2 208.6,145.0 213.3,145.3 217.9,145.1 222.9,144.8 227.6,143.7 232.5,141.1 237.2,135.4 242.2,124.3 246.8,107.4 251.5,88.6 256.5,74.6 261.1,66.4 266.1,62.6 270.8,61.0 275.7,60.2 280.4,60.0 285.1,60.0 290.1,60.3 294.7,61.3 299.7,63.5 304.4,68.6 309.3,78.7 314.0,94.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,86.2 184.4,78.4 189.3,72.3 194.0,68.8 199.0,67.0 203.6,66.2 208.6,66.1 213.3,66.1 217.9,66.2 222.9,67.0 227.6,68.6 232.5,72.5 237.2,80.5 242.2,94.4 246.8,112.3 251.5,128.3 256.5,138.6 261.1,143.7 266.1,146.1 270.8,147.0 275.7,147.5 280.4,147.7 285.1,147.5 290.1,147.4 294.7,146.7 299.7,145.1 304.4,141.8 309.3,135.4 314.0,126.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,85.3 184.4,111.8 189.3,130.2 194.0,140.0 199.0,144.6 203.6,146.6 208.6,147.5 213.3,147.8 217.9,148.0 222.9,148.0 227.6,148.0 232.5,147.8 237.2,147.7 242.2,147.4 246.8,146.9 251.5,146.2 256.5,145.8 261.1,145.4 266.1,145.3 270.8,145.3 275.7,145.1 280.4,145.0 285.1,144.5 290.1,143.5 294.7,141.0 299.7,135.2 304.4,123.2 309.3,102.2 314.0,74.6" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,106.9 184.4,106.9 189.3,107.0 194.0,107.0 199.0,107.2 203.6,107.2 208.6,107.0 213.3,107.0 217.9,106.9 222.9,106.4 227.6,105.3 232.5,102.6 237.2,96.8 242.2,85.4 246.8,67.8 251.5,48.5 256.5,33.6 261.1,25.0 266.1,21.0 270.8,19.2 275.7,18.4 280.4,18.2 285.1,18.4 290.1,18.9 294.7,20.5 299.7,24.0 304.4,31.5 309.3,44.8 314.0,62.9" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,82.7 184.4,57.0 189.3,39.2 194.0,29.6 199.0,25.3 203.6,23.4 208.6,22.6 213.3,22.4 217.9,22.4 222.9,22.7 227.6,23.8 232.5,26.2 237.2,31.8 242.2,42.4 246.8,58.4 251.5,75.7 256.5,88.8 261.1,96.2 266.1,99.5 270.8,101.1 275.7,101.8 280.4,102.1 285.1,102.1 290.1,102.2 294.7,102.2 299.7,102.2 304.4,102.2 309.3,102.2 314.0,102.4" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,106.1 184.4,105.0 189.3,104.0 194.0,103.5 199.0,103.4 203.6,103.2 208.6,103.2 213.3,103.2 217.9,103.2 222.9,103.2 227.6,103.2 232.5,103.4 237.2,103.7 242.2,104.3 246.8,105.1 251.5,105.9 256.5,106.4 261.1,106.6 266.1,106.7 270.8,106.7 275.7,106.7 280.4,106.6 285.1,106.4 290.1,105.9 294.7,104.8 299.7,102.2 304.4,97.1 309.3,88.5 314.0,78.2" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,148.5 184.4,147.5 189.3,146.9 194.0,146.6 199.0,146.4 203.6,146.2 208.6,146.2 213.3,146.1 217.9,145.9 222.9,145.6 227.6,144.8 232.5,142.9 237.2,139.0 242.2,132.5 246.8,124.0 251.5,116.5 256.5,111.7 261.1,109.3 266.1,108.3 270.8,107.8 275.7,107.7 280.4,107.5 285.1,107.7 290.1,107.8 294.7,108.3 299.7,109.3 304.4,111.7 309.3,116.5 314.0,124.0" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><polyline points="179.7,125.6 184.4,134.4 189.3,141.1 194.0,144.8 199.0,146.6 203.6,147.4 208.6,147.7 213.3,147.8 217.9,147.7 222.9,147.4 227.6,146.4 232.5,144.3 237.2,139.7 242.2,130.1 246.8,114.6 251.5,96.2 256.5,81.0 261.1,71.8 266.1,67.4 270.8,65.3 275.7,64.5 280.4,64.0 285.1,63.8 290.1,63.4 294.7,62.6 299.7,60.6 304.4,56.6 309.3,49.4 314.0,39.8" fill="none" stroke="var(--red)" stroke-width="1" stroke-linejoin="round"/><text x="314" y="181" text-anchor="end" class="q">Time →</text></svg><figcaption>Left: NRZ, two levels, one large eye. Right: PAM4, four levels, three small eyes, twice the bits.</figcaption></figure>

**Step by step**

1. More data needs more symbols or more bits in each.
2. More symbols means higher frequency, and the board loses that.
3. So use four levels, two bits each.
4. The levels are closer, so repair errors with FEC.

**Example in the lab *(made up for teaching)***

Three gaps in place of one means that each is a third as tall. A third is −9.5 dB, which is where that number comes from.

</details>

### What is the difference between lane margining and a scope eye?

**Answer.** Margining uses the chip's own sampler after equalization, on a live system, with no probe. A scope sees the signal at the pin or a test point with better detail. Margining finds which lane, and the scope helps explain why.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The eye after equalization can be open even when the eye at the pin looks closed. That is why a scope without matching equalization may mislead at high speeds.

One is free and always there, and the other is exact. Good debug uses both.

**Step by step**

1. Margining: the chip checks itself on every lane.
2. It shows which lanes are weak.
3. The scope: connect to that lane only.
4. See what the shape is like and why.

**Example in the lab *(made up for teaching)***

Margining takes 5 minutes for 16 lanes and marks lane 9. The scope then shows a dip that points to a via stub.

</details>

### What does an S-parameter plot tell you before you have silicon?

**Answer.** S21 gives loss at Nyquist, which tells you if the budget can work. Ripple shows reflections, S11 shows mismatch, and cross terms show coupling. Together they let you simulate the eye.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

S-parameters describe how a path treats each frequency. S21 is what gets through and S11 is what bounces back, usually in dB. A budget adds up the losses and compares them with what the receiver can handle.

It lets a team find a bad board before any chip arrives.

**Step by step**

1. How much is lost at the signal's main frequency? S21.
2. How much bounces back? S11.
3. How much comes from neighbours? The cross terms.
4. Put them into a simulation and see the eye.

**Example in the lab *(made up for teaching)***

The plot shows −39 dB at 16 GHz, and the budget is −36. The board is changed two months before the chip arrives.

</details>

### You need to show BER below 1e-12 on a 32 GT/s lane. How long do you run?

**Answer.** About 94 seconds per lane with zero errors, for 95% confidence. That is 3×10¹² bits at 32 Gb/s.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

BER is the share of bits received wrongly. You can never prove zero, only put an upper limit on it. The factor 3 comes from −ln(0.05), the chance of seeing no errors if the rate were at the limit.

A clear calculation shows that you know what your own test proves.

**Step by step**

1. Zero errors at 95% needs 3 ÷ BER bits.
2. 3 ÷ 10⁻¹² = 3 × 10¹² bits.
3. ÷ 32 × 10⁹ bits a second.
4. = 94 seconds.

**Example in the lab *(made up for teaching)***

A team tests for 10 seconds and reports "BER below 1E-12". That run supports only about 1E-11.

**Longer answer for the interview**

With zero errors, 95% confidence needs about 3 / BER bits ([source](https://www.sitime.com/tools-resources/sitime-tools/development-calculators/ber-confidence-level-calculator)). That is 3×10¹² bits; at 32 Gb/s it is about **94 seconds per lane**. If an error appears, you need more bits for the same confidence, not a restart until it passes.

Zero errors in a short run is not proof. Always quote BER with a confidence level, and repeat across voltage, temperature, lanes and units.

**Follow-up to expect:** What did your own BER test use as the pass criterion, and what generated and checked the pattern?

</details>

### Errors appear every 1.6 microseconds.

**Answer.** That is 625 kHz, which looks like a switching regulator. Confirm by changing the regulator's frequency, if possible, and seeing the interval move. Then find the path: PLL supply, reference clock or ground return.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Frequency is one divided by the interval, so 1/1.6 µs is 625 kHz. Switching regulators turn on and off at hundreds of kHz to a few MHz, so a regular interval in that range points to them.

Regular errors are a gift, because their timing names the source.

**Step by step**

1. Turn time into frequency: 1 ÷ 1.6 µs = 625 kHz.
2. What on the board runs at that?
3. Change it.
4. Do the errors move too?

**Example in the lab *(made up for teaching)***

The regulator is changed to 800 kHz, and the errors now come every 1.25 µs. That is proof.

</details>

### A link passes with PRBS7 and fails with PRBS31.

**Answer.** PRBS31 has longer runs without edges, so it stresses baseline wander, AC coupling size and CDR drift. Look at errors after long runs. Real scrambled traffic behaves more like PRBS31, so the failure is relevant.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The number in PRBS7 or PRBS31 sets the pattern length: 2^7−1 or 2^31−1 bits. Longer patterns include longer runs of the same bit. With no edges, the clock recovery has nothing to follow.

It shows why the choice of test pattern matters.

**Step by step**

1. PRBS7 has at most 7 equal bits in a row.
2. PRBS31 has up to 31.
3. In a long run there are no edges, so the clock drifts and the level sags.
4. The next bit is then read wrongly.

**Example in the lab *(made up for teaching)***

The errors come right after long runs of zeros. A coupling capacitor of the wrong value is found on the board.

</details>

### Which equalizer amplifies noise?

**Answer.** CTLE.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

It boosts all high frequencies and can't tell signal from noise.

It explains why more equalization isn't always better.

**Step by step**

1. CTLE lifts high frequencies.
2. Noise is there too.
3. So it is lifted as well.

**Example in the lab *(made up for teaching)***

The strongest setting gives a tall and fuzzy eye. A middle setting has fewer errors.

</details>

### Which jitter does a CDR follow: slow or fast?

**Answer.** Slow, below its loop bandwidth.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The loop follows slow movement. Fast movement stays and closes the eye.

It tells you which jitter you have to worry about.

**Step by step**

1. Slow: the receiver follows.
2. Fast: it can't, so the eye shrinks.

**Example in the lab *(made up for teaching)***

The same amount of jitter causes no errors at 10 kHz and many at 50 MHz.

</details>

### One lane is bad and stays with the board. What do you suspect?

**Answer.** The channel: via, connector, solder or routing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

If it stays when the chips are swapped, the chips aren't the cause.

One swap removes half of the suspects.

**Step by step**

1. Change the chip.
2. The lane is still bad.
3. So the chip isn't the cause.
4. What is left is on the board.

**Example in the lab *(made up for teaching)***

Lane 4 stays bad with three chips. X-ray shows a gap in one solder joint.

</details>

### How long is 1E-12 at 95% confidence on one 32 Gb/s lane?

**Answer.** About 94 seconds with zero errors.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

3E12 bits divided by 32 billion bits per second.

It is worth knowing by heart for a PCIe role.

**Step by step**

1. 3 × 10¹² bits.
2. ÷ 32 × 10⁹.
3. 94 seconds.

**Example in the lab *(made up for teaching)***

At Gen4, half the speed, the same proof needs about 188 seconds.

</details>

### Does spread spectrum reduce total emitted energy?

**Answer.** No. It spreads the energy over a wider band.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The peak gets lower, which is what the limit measures.

It passes the emissions test without making the board quieter.

**Step by step**

1. The clock moves slowly up and down a little.
2. Its energy lands on many frequencies.
3. Each one is lower, and the sum is the same.

**Example in the lab *(made up for teaching)***

A peak that was 6 dB too high falls below the limit once spread spectrum is on.

</details>

## Advanced

### Why must total jitter have a BER attached?

**Answer.** The random part keeps growing the longer you look. At 1E-12 the multiplier is 14.07 and at 1E-15 it is about 15.9, so the same link has two different total jitter values.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A Gaussian curve has long tails that never quite reach zero. Looking at more bits finds rarer, larger errors. The usual sum is TJ = DJ + 14.07 × RJ(rms) at 1E-12.

A jitter number without a BER can't be compared with anything.

<figure class="svp-fig"><svg viewBox="0 0 320 188" role="img" aria-label="The &quot;bathtub&quot; of a link. Read in the middle and errors are rare. The lower the error rate you ask for, the narrower the opening."><path d="M22 4V164H314" fill="none" stroke="var(--soft)"/><polyline points="22.0,10.4 23.5,10.4 24.9,10.6 26.1,10.7 27.5,11.0 29.0,11.4 30.5,11.8 31.9,12.5 33.4,13.0 34.6,13.8 36.0,14.6 37.5,15.4 38.9,16.3 40.4,17.3 41.9,18.4 43.0,19.7 44.5,21.0 45.9,22.2 47.4,23.7 48.9,25.3 50.3,26.9 51.8,28.5 53.0,30.2 54.4,32.2 55.9,34.1 57.3,36.2 58.8,38.2 60.3,40.3 61.4,42.6 62.9,45.0 64.3,47.4 65.8,49.9 67.3,52.5 68.4,55.2 69.9,57.9 71.3,60.8 72.8,63.7 74.3,66.7 75.7,69.8 77.2,73.0 78.4,76.2 79.8,79.5 81.3,82.9 82.7,86.4 84.2,89.9 85.7,93.6 86.8,97.4 88.3,101.3 89.7,105.1 91.2,109.1 92.7,113.1 93.8,117.3 95.3,121.6 96.8,125.9 98.2,130.2 99.7,134.7 101.1,139.4 102.6,144.0 103.8,148.6 105.2,153.6 106.7,158.4" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="229.3,158.4 230.8,153.6 232.2,148.6 233.7,144.0 234.9,139.4 236.3,134.7 237.8,130.2 239.2,125.9 240.7,121.6 241.9,117.3 243.3,113.1 244.8,109.1 246.3,105.1 247.7,101.3 249.2,97.4 250.3,93.6 251.8,89.9 253.3,86.4 254.7,82.9 256.2,79.5 257.6,76.2 259.1,73.0 260.3,69.8 261.7,66.7 263.2,63.7 264.7,60.8 266.1,57.9 267.3,55.2 268.7,52.5 270.2,49.9 271.7,47.4 273.1,45.0 274.6,42.6 276.0,40.3 277.2,38.2 278.7,36.2 280.1,34.1 281.6,32.2 283.0,30.2 284.2,28.5 285.7,26.9 287.1,25.3 288.6,23.7 290.1,22.2 291.5,21.0 293.0,19.7 294.1,18.4 295.6,17.3 297.1,16.3 298.5,15.4 300.0,14.6 301.4,13.8 302.6,13.0 304.1,12.5 305.5,11.8 307.0,11.4 308.5,11.0 309.6,10.7 311.1,10.6 312.5,10.4 314.0,10.4" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="62.9,45.6 273.1,45.6" fill="none" stroke="var(--soft)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><polyline points="100.8,138.4 235.2,138.4" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/><text x="127.11999999999999" y="39.19999999999999">1 in a thousand</text><text x="121.28" y="132">1 in 10¹²</text><text x="314" y="181" text-anchor="end" class="q">Where you read, inside one bit →</text><g transform="translate(12 164) rotate(-90)"><text x="0" y="0" class="q">Error rate →</text></g></svg><figcaption>The &quot;bathtub&quot; of a link. Read in the middle and errors are rare. The lower the error rate you ask for, the narrower the opening.</figcaption></figure>

**Step by step**

1. Random jitter has rare large values.
2. Watch longer, and you see a larger one.
3. So say how rare: 1 in 10¹², for example.
4. Multiply the random part by the number for that rarity.

**Example in the lab *(made up for teaching)***

With 1 ps random and 5 ps fixed, the total is 19.1 ps at 1E-12 and about 20.9 ps at 1E-15.

</details>

### What is CDR loop bandwidth, and what is the trade-off?

**Answer.** It is the highest jitter frequency the loop can follow. A wide loop tracks more jitter, including spread spectrum, but passes more noise to the sampling clock. A narrow loop is quieter but can lose lock.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

High-speed links send no separate clock. The receiver rebuilds it from the data edges with a loop, called clock and data recovery. Spread spectrum moves the clock slowly on purpose, and the loop must follow.

It decides which clock problems the link can absorb and which cause errors.

**Step by step**

1. The receiver takes its clock from the data.
2. Slow shifts: it follows, and no harm is done.
3. Fast shifts: it can't follow, so they eat into the eye.
4. A faster loop follows more and also picks up noise.

**Example in the lab *(made up for teaching)***

A 33 kHz wobble of 5,000 ppm gives no errors. A small 20 MHz wobble does, because it is above what the loop can follow.

</details>

### What is a stressed-eye test?

**Answer.** You build a signal with known loss, jitter, noise and crosstalk, calibrate it at a defined point, and confirm that the receiver meets its BER. Calibration is the hard part. If it's wrong, the result means nothing.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

An eye diagram overlays many bits. The open space in the middle is where the receiver can sample safely. Stress means closing that eye by a known amount to test the receiver's limit.

It proves how much trouble a receiver can take, and not only that it works on a good day.

**Step by step**

1. Make a bad signal on purpose.
2. Measure it where the standard says, so you know how bad.
3. Send it to the receiver.
4. Count errors against the limit.

**Example in the lab *(made up for teaching)***

A receiver passes easily. Then the team finds that the cable was measured before a second connector, so the stress had been too low.

</details>

### You saw zero errors in ten minutes. Can you claim 1E-12?

**Answer.** At 32 Gb/s, ten minutes is 1.9E13 bits. One lane needs 3E12, so **yes, for that lane, under those conditions,** at well over 95% confidence. I'd then ask: was the checker proven by injecting an error? Was the pattern hard enough? Were neighbours active? What about hot, cold and low voltage, more parts, and the longest channel? A BER claim covers only the conditions tested.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Zero errors never proves zero error rate. It gives an upper limit: about 3 divided by the bits sent, at 95% confidence. Injecting an error proves that the checker would have noticed one.

It rewards you for saying yes and then naming the limits of that yes.

**Step by step**

1. How many bits passed?
2. How many were needed?
3. Can the checker see an error? Force one to be sure.
4. Which conditions weren't tested?

**Example in the lab *(made up for teaching)***

The engineer forces one wrong bit and the counter stays at 0. The checker had never been turned on, so ten good minutes mean nothing.

</details>

### BER gets worse when the regulator load changes.

**Answer.** Capture supply noise and error times together. If errors line up with load steps, inject a small known ripple on the supply and measure how BER responds. That gives a sensitivity number. Then fix either side: less noise, or better supply rejection in the PLL.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

A PLL makes the link's fast clock. Noise on its supply moves the clock edges, which becomes jitter. Supply rejection is how well the circuit ignores that noise.

It connects two worlds, power and signals, which is a strong skill to show.

**Step by step**

1. Record supply and errors on one time axis.
2. Do they match?
3. Add a small known ripple.
4. Do errors rise with it?
5. Now you know the link between them.

**Example in the lab *(made up for teaching)***

10 mV of ripple at 1 MHz makes the BER 100 times worse. A small filter at the PLL's supply pin brings it back.

</details>

### Two chips pass alone and fail together.

**Answer.** Each may be inside its limit, but on opposite sides. Check transmit swing and presets, jitter transfer, spread-spectrum settings and AC coupling. Test each against a reference partner, then sweep one side to find how much margin the pair has.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Standards give each side a share of the total budget. Two parts at opposite ends of their share can still be hard to match. A reference partner is a known-good device used for comparison.

"Both are fine alone" is a common message when two companies' parts meet.

**Step by step**

1. Test each with a known-good partner.
2. Measure how much room each has.
3. Vary one side slowly.
4. Find where the pair stops working.

**Example in the lab *(made up for teaching)***

Chip A sends at the low end of what is allowed, and chip B needs a bit more than average. Both are legal, and together there is no room.

</details>

### The product fails radiated emissions at 8 GHz.

**Answer.** Relate the frequency to a source: 8 GHz is the Nyquist of 16 GT/s and twice 4 GHz, so check PCIe first. Change link speed or disable the link and watch the peak. Scan with a near-field probe around the connector and cable. Likely fixes are skew, shield bonding or a gap in the ground plane.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

EMI is unwanted radio energy from the product. A clock or data stream radiates at its own frequency and multiples. The two wires of a pair cancel each other, unless skew makes them unequal.

It links a number in a report to a part on the board.

**Step by step**

1. Which signal could make 8 GHz?
2. Turn it off. Does the peak go?
3. Move a small probe over the board to find where it leaves.
4. Fix that place and measure again.

**Example in the lab *(made up for teaching)***

The peak falls 15 dB when the link is slowed. The probe finds it at one connector, whose shield isn't connected on one side.

</details>

### Which equalizer can't fix pre-cursor ISI?

**Answer.** DFE.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

DFE uses bits it has already decided, so it can't cancel one that hasn't arrived.

It explains why a link needs more than one kind of equalizer.

**Step by step**

1. DFE uses bits that were already decided.
2. A pre-cursor comes from the next bit.
3. That one isn't known yet.

**Example in the lab *(made up for teaching)***

A leftover error before the main bit stays until the sender's FFE is adjusted.

</details>

### RJ is 1 ps rms and DJ(δδ) is 5 ps. What is TJ at 1E-12?

**Answer.** 5 + 14.07 = about 19.1 ps.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

The formula is TJ = DJ + 14.07 × RJ at that error rate.

It is the standard formula, and it may be asked as a quick sum.

**Step by step**

1. 14.07 × 1 ps = 14.07.
2. Add 5.
3. 19.07, so about 19.1 ps.

**Example in the lab *(made up for teaching)***

At 32 Gb/s one bit lasts 31.25 ps. Losing 19.1 leaves about 12 ps of open eye.

</details>

### What does Gray coding achieve?

**Answer.** One level error causes only one bit error.

<details class="svp-q">
<summary>Explanation, steps and an example</summary>

**What it is and why it matters**

Neighbouring levels differ in only one bit, and most mistakes are between neighbours.

It halves the damage of the most common PAM4 mistake.

**Step by step**

1. A mistake usually lands on the next level.
2. Next levels differ in only one bit.
3. So one bit is wrong, not two.

**Example in the lab *(made up for teaching)***

Levels are 00, 01, 11, 10. Reading 11 as 01 costs one bit.

</details>
