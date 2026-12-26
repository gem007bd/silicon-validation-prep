# Silicon validation interview prep

Questions with answers, and study guides, for silicon validation roles. Everything starts from the basics.

**Site:** https://gem007bd.github.io/silicon-validation-prep/

## Practice questions

- `technical-interview-questions.html`: 625 questions in 18 topics. Each topic starts from zero, then goes to medium and advanced.
- `company-interview-questions.html`: 346 questions for 15 chip companies, with a shared behavioral section.
- `intel-gpu-validation-interview.html`: 136 questions for one job posting, including 30 scenarios.

Each page is one self-contained file, so it also works offline.

## Study guides

- [Digital logic & computer architecture basics](topics/T01-computer-architecture.md)
- [SoC architecture](topics/T02-soc-architecture.md)
- [Silicon lifecycle](topics/T03-silicon-lifecycle.md)
- [Post-silicon bring-up & debug methodology](topics/T04-bringup-and-debug.md)
- [Python for lab automation](topics/T05-python-lab-automation.md)
- [C/C++ embedded & bare-metal](topics/T06-embedded-c-cpp.md)
- [Linux for validation](topics/T07-linux-for-validation.md)
- [Low-speed buses](topics/T08-low-speed-buses.md)
- [High-speed interfaces](topics/T09-high-speed-interfaces.md)
- [SerDes & signal integrity](topics/T10-serdes-signal-integrity.md)
- [Memory subsystems](topics/T11-memory-subsystems.md)
- [Lab equipment](topics/T12-lab-equipment.md)
- [Power, thermal & performance validation](topics/T13-power-thermal-performance.md)
- [Pre-silicon validation](topics/T14-pre-silicon.md)
- [Production test & reliability](topics/T15-production-test-reliability.md)
- [Validation infrastructure & CI/CD](topics/T16-validation-infrastructure.md)
- [AI/ML accelerator architecture](topics/T17-ai-ml-accelerators.md)
- [Boards, schematics & bench measurement](topics/T18-boards-and-bench-measurement.md)

The `.html` files in `topics/` are made from the `.md` files. After changing a guide, run `./build-guides.sh` (needs [pandoc](https://pandoc.org)).

## The 21 jobs

The pages refer to these job postings by number.

| No. | Company | Job | Location |
|---|---|---|---|
| #1 | NVIDIA | [Senior Validation Engineer](https://www.linkedin.com/jobs/view/4410873497/) | Hillsboro, OR |
| #2 | NVIDIA | [Post-Silicon Validation and Methodology Engineer](https://www.linkedin.com/jobs/view/4416352228/) | Santa Clara, CA |
| #3 | Intel | [GPU Validation Engineer](https://www.linkedin.com/jobs/view/4479670050/) | Folsom, CA (+ Hillsboro, others) |
| #4 | Intel | [Pre-si Power and Performance System Validation Engineer](https://www.linkedin.com/jobs/view/4486526869/) | Austin, TX (+ Hillsboro, Santa Clara) |
| #5 | Google | [Silicon Validation Engineer, Google Cloud](https://www.linkedin.com/jobs/view/4494307837/) | Sunnyvale, CA |
| #6 | Meta | [Silicon System Validation Engineer](https://www.linkedin.com/jobs/view/4473166058/) | Burlingame, CA |
| #7 | Apple | [Silicon Validation and Enablement Engineer (entry level)](https://jobs.apple.com/en-us/details/200701542-0836/silicon-validation-and-enablement-engineer?team=HRDWR) | Cupertino, CA |
| #8 | Apple | [Silicon Validation and Enablement Engineer (3+ yrs)](https://jobs.apple.com/en-us/details/200701544-0836/silicon-validation-and-enablement-engineer?team=HRDWR) | Cupertino, CA or Austin, TX |
| #9 | Google | [Staff Silicon Validation Engineer](https://www.google.com/about/careers/applications/jobs/results/102101136483197638-staff-silicon-validation-engineer) | Sunnyvale, CA |
| #10 | Google | [Senior TPU Validation Engineer](https://www.google.com/about/careers/applications/jobs/results/112992800957440710-senior-tpu-validation-engineer) | Mountain View, CA |
| #11 | Google | [Silicon Validation Product Engineer, Google Cloud](https://www.google.com/about/careers/applications/jobs/results/92264119482098374-silicon-validation-product-engineer-google-cloud) | Sunnyvale, CA |
| #12 | Broadcom | [IC Validation Engineer](https://www.linkedin.com/jobs/view/4492539139/) | San Jose, CA |
| #13 | Infineon | [Post-Silicon Validation – Senior Engineer](https://www.linkedin.com/jobs/view/4427011305/) | San Jose, CA |
| #14 | NXP | [Systems Validation Engineer](https://www.linkedin.com/jobs/view/4499396762/) | San Jose, CA |
| #15 | Astera Labs | [Senior System Validation Engineer](https://www.linkedin.com/jobs/view/4492509990/) | San Jose, CA |
| #16 | Etched | [Silicon Validation Engineer, Software](https://www.linkedin.com/jobs/view/4462814243/) | San Jose, CA |
| #17 | Ayar Labs | [Sr. Engineer, Silicon Validation](https://www.linkedin.com/jobs/view/4483821068/) | San Jose, CA |
| #18 | SambaNova | [Post-Silicon Validation Engineer, New Grad](https://www.linkedin.com/jobs/view/4486071738/) | San Jose, CA (remote) |
| #19 | TYLsemi | [Silicon Validation Lead](https://www.linkedin.com/jobs/view/4503240111/) | San Jose, CA (remote) |
| #20 | Qualcomm | [CPU Post-Silicon Validation Engineer (multiple levels)](https://www.linkedin.com/jobs/view/4381365517/) | Santa Clara, CA |
| #21 | Annapurna Labs (AWS) | [Sr. Post-Silicon Systems Software Validation Engineer](https://www.linkedin.com/jobs/view/4468601918/) | Cupertino, CA |

## About the content

The questions are predictions from job postings, not questions reported by candidates. Lab examples and stories are made up for teaching. Facts with a link have a source, and the rest is general engineering knowledge that was not checked. Job details were checked on December 24, 2026.
