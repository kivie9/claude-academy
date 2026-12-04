# 3.3 — Diagnose which test level a failure belongs to
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 3:** Testing & Tracing
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`03-diagnose-which-test-level-a-failure-belongs-to.en.md`](./03-diagnose-which-test-level-a-failure-belongs-to.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Testing & Tracing · · · 10 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. Read the trace below, where the end-to-end test fails while every unit test passes. Identify where the break is, name the mechanism, and choose both the targeted fix and the test level that would have caught it from the three options shown.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> PASS test_retrieve_unit returns 3 chunks for a known query PASS test_model_call_functional returns a well-formed answer string FAIL test_full_flow_e2e step 1 retrieve(q) ok -> [{"content": "..."}, ...] step 2 build_prompt(chunks) ok -> chunks placed without .content step 3 model.call(prompt) ok -> answer unrelated to the documents step 4 assert "30 days" FAIL -> phrase not in answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Option A · fix the parser

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> def parse_date(s): return dateutil.parse(s) # already passes its unit test

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Option B · fix the prompt wording

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> prompt = "Answer carefully and cite the policy." # rewords, ignores the seam

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Option C · align the handoff + add an integration test

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> context = "\n".join(c["content"] for c in chunks) # extract .content prompt = build_prompt(question, context) # new test drives retrieve() -> build_prompt() together on real chunks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
