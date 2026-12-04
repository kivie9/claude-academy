# 4.3 — Repair the broken error and retry path
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 4:** Failure Handling
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`03-repair-the-broken-error-and-retry-path.en.md`](./03-repair-the-broken-error-and-retry-path.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Failure Handling · · · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The block below has one defect. Identify it and write the corrected version.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Broken code shown to the learner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> def call_with_retry(make_call, max_attempts=5): for attempt in range(max_attempts): try: return make_call() except Exception: time.sleep(0) raise RetryBudgetExhausted()

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compare with model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
