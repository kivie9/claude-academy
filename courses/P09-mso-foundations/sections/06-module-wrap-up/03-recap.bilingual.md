# 6.3 — Recap
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** MSO Foundations · **Chương 6:** Module Wrap-up
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/mso-foundations/486742/scorm/1zuxexjatih0p
- **Bản tiếng Anh nguyên gốc:** [`03-recap.en.md`](./03-recap.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Recap

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Five Takeaways

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ·

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Recap: five takeaways
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Tokens are the unit of input, output, and cost.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Think and budget in tokens rather than words, since that is what the API meters and the context window measures.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### The context window is a fixed token budget that holds the whole request at once.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> An oversized input errors before generation, while hitting the ceiling mid-generation returns truncated output with a model_context_window_exceeded stop reason, so managing history is the application's job.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Sampling makes generation non-deterministic.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The same prompt can return different wording on each run, so testing on exact text is unreliable. This is what evals are built for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Model choice and reasoning mode are separate, composable levers.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Pick the smallest model and the simplest reasoning and prompting that meet your eval and add capability only where the eval says you need it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### A developer reaches Claude over a REST API, usually through an SDK.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Choose between synchronous, streaming, async/await, or batch based on whether a user is waiting and whether the workload is real-time or bulk offline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What comes next:** Module 2 puts these foundations to work across prompting craft, tool schemas, streaming, context engineering, and agent construction.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sources

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude 101 (Skilljar), Building with the Claude API (Skilljar), AI Fluency: Framework & Foundations (Skilljar), [platform.claude.com/docs](https://platform.claude.com/docs). Verify product specifics at publish time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### You can now speak the shared vocabulary of the Developer course.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Tokens, context, sampling, model tiers, prompting modes, and the transport mechanics of the API now have names, so the rest of the course can build on them directly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
