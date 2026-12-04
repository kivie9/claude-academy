# 3.3 — Cost & reliability calculator
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Enterprise Integration & Production · **Chương 3:** POC to Prod
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/enterprise-integration-production/486648/scorm/v95o12hftmxa
- **Bản tiếng Anh nguyên gốc:** [`03-cost-and-reliability-calculator.en.md`](./03-cost-and-reliability-calculator.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · POC to Prod · 5 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use the calculator to explore configurations. Adjust the model tier, prompt caching, max_tokens cap, and call-volume multiplier; the readouts show monthly cost and p95 latency for each setting. Your goal: find a configuration that meets both the cost ceiling and the latency target at the same time. The calculator only displays values; it does not score your exploration. (Figures are representative for modeling; confirm current rates at publish time.)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A customer service agent processes **50,000 requests per month**. The system prompt is **5,000 tokens** and stable across requests. Average user input is **300 tokens**, average output is **400 tokens**. The **cost ceiling is $800/month**. The **p95 latency target is 3 seconds**.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model tier Haiku Sonnet Opus

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt caching

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> On

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Max_tokens cap: 512

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Call-volume multiplier: 1.0×

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Est. monthly cost

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> $720

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost ceiling: $800/mo

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> p95 latency

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.5s

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Latency target: ≤3s

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision: Once you have a configuration that meets both targets, which lever did the most work to get there?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** Switching to Opus, because the most capable model is always safest.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B.** Turning prompt caching on, because the 5,000-token system prompt is stable across all 50,000 requests, so caching it cuts the dominant input-cost driver.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C.** Raising the max_tokens cap, because more headroom improves quality.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
