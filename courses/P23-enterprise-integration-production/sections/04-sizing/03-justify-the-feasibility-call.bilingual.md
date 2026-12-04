# 4.3 — Justify the feasibility call
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Enterprise Integration & Production · **Chương 4:** Sizing
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/enterprise-integration-production/486648/scorm/v95o12hftmxa
- **Bản tiếng Anh nguyên gốc:** [`03-justify-the-feasibility-call.en.md`](./03-justify-the-feasibility-call.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Sizing · 5 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For each scenario, choose the option that names both the correct feasibility verdict and the single load-bearing constraint behind it. The verdict alone is not enough, the constraint is what makes the verdict defensible.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SCENARIO 1 OF 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A professional-services firm wants a research assistant that summarizes 10–40 page industry reports and drafts client briefings. 50 reports per week, briefings within 24 hours, $500/month ceiling.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** Not feasible, the reports are too long for the context window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B.** Feasible as scoped, input size fits the context window, and volume, latency, and cost are all within range at the Sonnet tier; no AI property presents a disqualifying constraint.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C.** Feasible with constraints, needs a human review gate on every briefing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SCENARIO 2 OF 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A logistics company wants a delay predictor that reads unstructured carrier emails, extracts delay reasons and new ETAs, and writes them to the order-management system. 5,000 emails/day, under 10 seconds, $1,000/month.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** Feasible as scoped, Haiku with caching handles the volume and latency.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B.** Not feasible, the volume is too high.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C.** Feasible with constraints, the load-bearing constraint is extraction accuracy on a transactional write, so it requires a code-based eval on extraction accuracy plus a human review gate on low-confidence extractions before writing to the system of record.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SCENARIO 3 OF 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A financial-services firm wants real-time trading recommendations from current market conditions plus its proprietary model, delivered in under 2 seconds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** Not feasible as described, the load-bearing constraint is the live-state knowledge gap: real-time market data requires a tool call to a live feed, and whether that round trip fits inside the 2-second budget must be validated before any feasibility verdict can be issued.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B.** Feasible as scoped, Claude already knows current market conditions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C.** Feasible with constraints, just add a human gate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
