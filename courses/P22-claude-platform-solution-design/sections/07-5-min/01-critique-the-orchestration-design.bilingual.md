# 7.1 — Critique the orchestration design
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Platform & Solution Design · **Chương 7:** 5 min
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-solution-design/486647/scorm/2gvs1pi0tq0sq
- **Bản tiếng Anh nguyên gốc:** [`01-critique-the-orchestration-design.en.md`](./01-critique-the-orchestration-design.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · 5 min · · · Pattern Selection*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Draft architecture submitted for review

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Below is a draft multi-agent architecture submitted for review: an orchestrator fanning a large document-classification job out to subagents. Six components are listed. Select the three that carry a control or failure-boundary defect.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select **exactly 3** components that carry a control or failure-boundary defect.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1Orchestrator decomposes the corpus into per-document units

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ↓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2Subagents run in parallel, each returns a verdict

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ↓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3Synthesis sums returned verdicts into a report

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ↓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4Irreversible action (auto-archive) taken with no human gate

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5No retry or gap-flag on a failed subagent 6Shared trace ID propagated to every subagent

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
