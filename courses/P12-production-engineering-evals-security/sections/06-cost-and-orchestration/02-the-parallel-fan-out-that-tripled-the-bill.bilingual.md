# 6.2 — The parallel fan-out that tripled the bill
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 6:** Cost & Orchestration
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`02-the-parallel-fan-out-that-tripled-the-bill.en.md`](./02-the-parallel-fan-out-that-tripled-the-bill.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Cost & Orchestration · 6 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You had a task that was running slowly, so you split it across several parallel subagents, reasoning that work done at the same time finishes sooner. The latency dropped a little. Then the bill arrived several times higher than the single-agent version, while the answer quality barely moved.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Customer quote: "why is my orchestrator-worker setup so expensive?"
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A developer posted in an internal channel:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *"My orchestrator-worker setup works, but the bill tripled and the answers are barely better than the single-agent version. What am I paying for?"*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A senior developer replied:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Senior developer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *"Every subagent consumes its own tokens against its own context window. Anthropic has reported that its own multi-agent research system uses roughly fifteen times the tokens of a normal chat for exactly that reason. That multiplier is worthwhile when the task decomposes into independent parts that can be explored in parallel, like research across separate sources. Your task does not split that way. Each step depends on the last, so the subagents are mostly waiting on each other. In this case, you are paying the fan-out cost without getting the parallel benefit. Switch to a single agent with good context and the cost drops to what the work actually needs."*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The developer moved the task back to a single agent, kept the same context, and the bill fell while the answer quality held. The lesson was not that orchestration is bad. It was that the token multiplier only buys something when the work can genuinely be performed in parallel.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this broke

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Parallel fan-out was used on a task that did not decompose into independent parts, so every subagent multiplied token cost without adding parallel value. Use orchestrator-worker only when the task needs parallel exploration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
