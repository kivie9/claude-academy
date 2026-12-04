# 4.3 — A monthly report that got faster and more accurate at the same time
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Platform & Model Foundations · **Chương 4:** Capability Layer
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`03-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time.en.md`](./03-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Scenario · Capability Layer*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> (Illustrative Scenario)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A business analyst produced a regulatory tracking report once a month. The task was consistent: take that month's regulatory updates, identify which applied to the portfolio, summarize the implications, and format the output per a defined template. The task was high stakes, but with a repeatable structure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For the first two months, she ran the workflow in Chat. Each session, she uploaded the regulatory documents, re-pasted the portfolio context, and re-typed the format instructions. She ran a verification step on every numeric figure. She caught two errors in month one and one in month two, all before the report went out.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In month three, she rebuilt the workflow using the capability layer. The portfolio context and standing format instructions went into the Project, prior reports went into the knowledge base, she enabled a Skill for the report output format, and numeric calculations moved to Code Execution.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The time per session dropped from 65 minutes to 30, and the verification step still ran. No errors were found in months three through eight.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What the analyst asked before rebuilding
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> | Question | Layer it pointed to |
> | --- | --- |
> | Which parts of this task are the same every time? | Standing instructions + Skill |
> | Which reference material recurs across sessions? | Knowledge base |
> | Which outputs need to be computed correctly, not just "sound right"? | Code Execution |
> | Which context do I want to carry across sessions without re-entry? | Memory |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
