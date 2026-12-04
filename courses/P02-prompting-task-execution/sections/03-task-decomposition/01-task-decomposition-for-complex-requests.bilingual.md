# 3.1 — Task Decomposition for Complex Requests
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Prompting & Task Execution · **Chương 3:** Task Decomposition
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`01-task-decomposition-for-complex-requests.en.md`](./01-task-decomposition-for-complex-requests.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Task Decomposition · · · 10 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Some requests are too large to specify as a single instruction.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a task has several distinct stages, packing it into one prompt produces shallow work on every stage. Decomposition is how you break a complex request into a sequence Claude can execute well.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decomposition means splitting a multi-part problem into discrete, ordered steps, then running them in sequence rather than asking for everything at once. A vendor evaluation is a good example: it is really four tasks wearing one sentence.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The single-prompt version that underperforms
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Single prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Evaluate these three vendors and tell me which to pick."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude has to invent criteria, apply them, weigh trade-offs, and recommend, all in one pass. It will do all four shallowly and you will not see the reasoning behind the recommendation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The decomposed version
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Derive criteria

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score vendors

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Raise trade-offs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Recommend

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each step produces a checkable intermediate result. If the criteria in Step 1 are wrong, you catch it before scoring, not after the recommendation. Decomposition also makes the work auditable, which matters when someone asks how the recommendation was reached.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## One conversation or several
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Keep sequential steps that build on each other in one conversation, so each step sees the prior results. Move to a separate conversation when a step is genuinely independent, or when the conversation has grown long enough that early context is degrading. That judgment connects directly to the context-management skills from Module 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
