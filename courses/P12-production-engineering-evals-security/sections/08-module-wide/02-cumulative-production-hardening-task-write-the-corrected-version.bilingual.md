# 8.2 — Cumulative production-hardening task: write the corrected version
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 8:** Module-Wide
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`02-cumulative-production-hardening-task-write-the-corrected-version.en.md`](./02-cumulative-production-hardening-task-write-the-corrected-version.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Cumulative · Module-Wide · · · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write the corrected version of the application. For each defect you identified, show the fixed code and name what it changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Application from the previous screen (for reference)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> def answer(question, page_url): page = fetch(page_url) # untrusted content notes = read_file("/workspace/input/notes") write_file(page.suggested_path, summarize(page)) resp = None for i in range(5): try: resp = client.messages.create(model=MODEL, max_tokens=MAX_TOKENS, messages=msg(question)) break except Exception: time.sleep(0) return resp.content[0].text

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compare with model answer Skip for now (final task)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
