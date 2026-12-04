# 10.1 — Checkpoint 6: Diagnose the platform mismatch from a comparison trace
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 10:** Comparing platforms on latency, compliance, and cost
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`01-checkpoint-6-diagnose-the-platform-mismatch-from-a-comparison-trace.en.md`](./01-checkpoint-6-diagnose-the-platform-mismatch-from-a-comparison-trace.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Comparing platforms on latency, compliance, and cost · · · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. The comparison trace below shows a deployment platform selected on familiarity failing a customer requirement. Identify the mechanism, then pick the targeted fix from the three options.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The trace

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> platform_selected = "team_default" # chosen on familiarity latency_test: measured from dev laptop -> 180ms (looked fine) customer_region: eu-west, payload 12 KB compliance_check: data residency = EU-only required result: REJECTED reason="data processed outside EU on selected platform"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> AOption 1: Optimize the parser to cut the 180ms latency measured on the laptop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> BOption 2: Remeasure latency from EU-west and select the platform whose region satisfies EU-only residency.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> COption 3: Add a caching layer to reduce per call cost on the selected platform.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
