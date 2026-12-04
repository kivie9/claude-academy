# 2.3 — Complete a partial eval for a summarization feature
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 2:** Evals & Judges
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`03-complete-a-partial-eval-for-a-summarization-feature.en.md`](./03-complete-a-partial-eval-for-a-summarization-feature.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Evals & Judges · · · 9 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This eval has two gaps. For the dataset, identify the specific output each input case should produce. For the judge prompt, match each score band to what it means. Drag each answer card from the bank onto its row below.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> dataset.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> [ { "input": "Long support thread about a delayed refund, 14 messages.", "expected_behavior": "A 2-sentence summary naming the issue (delayed refund) and the current status (escalated)." }, { "input": "Meeting transcript where three action items are assigned.", "expected_behavior": "" }, { "input": "Bug report with repro steps and one unrelated aside.", "expected_behavior": "" } ]

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> judge_prompt.txt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You are grading a summary against its expected behavior. Summary: {output} Expected behavior: {expected_behavior} Return JSON with "strengths", "weaknesses", "reasoning", and "score". Score scale: 1 to 3, 4 to 7, 8 to 10 (see below to complete the definitions).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
