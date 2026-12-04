# 9.2 — Author the reusable prompt asset
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Platform & Solution Design · **Chương 9:** 6 min
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-solution-design/486647/scorm/2gvs1pi0tq0sq
- **Bản tiếng Anh nguyên gốc:** [`02-author-the-reusable-prompt-asset.en.md`](./02-author-the-reusable-prompt-asset.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Exercise · 6 min · · · Prompting as Architecture*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The brief

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A partner's support organization runs the same operation hundreds of times a day: given a customer's support ticket and the relevant section of the product manual, produce a drafted reply that follows the partner's tone guidelines, cites the manual section it relied on, and never promises a refund or a timeline the agent has not approved.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Draft the reusable prompt asset. Make the three design decisions below and write a brief rationale for each:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Where does the stable prefix end and the per-request content begin? Name the breakpoint placement and explain why.
> 2. How do you enforce the never-promise-a-refund guardrail structurally, not just as a stated instruction? Describe the output contract constraint.
> 3. Should this ship as a template or a Skill? Name the packaging choice and state the reason.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write your answer, then reveal the model answer below. Feel free to ask Claude to compare what you've written with the provided answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your prompt asset design

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal the model answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cache-breakpoint placement:** Put the role, tone rules, output contract, and never-promise guardrail first as the stable prefix, then the ticket and manual section as the only per-request content. Dynamic content before the breakpoint means the prefix changes on every call and the cache never hits. At hundreds of calls a day, the stable prefix is where the cost savings live.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Enforcing the guardrail:** Build it into the output contract as a structural constraint the format requires, not as a sentence in the role text. A rule stated in the role can be drifted past. A constraint built into the output contract shapes the response format and cannot be quietly ignored.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Packaging:** A versioned Skill. The procedure is stable, run identically hundreds of times a day across the support org, and needs versioning and rollback. A pasted prompt template each agent keeps locally has no central governance, cannot be rolled back, and drifts into slightly different versions over time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
