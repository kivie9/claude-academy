# 8.1 — Cumulative production-hardening task: find the three defects and explain each
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 8:** Module-Wide
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`01-cumulative-production-hardening-task-find-the-three-defects-and-explain-each.en.md`](./01-cumulative-production-hardening-task-find-the-three-defects-and-explain-each.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Cumulative · Module-Wide · · · 7 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Everything so far has hardened one layer at a time: the eval, the test and tracing layer, the failure paths, the cost and orchestration budget, and the security boundary. Real production failures rarely arrive one layer at a time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This task puts three defects in one runnable application, each drawn from a different group of layers, and asks you to find and fix all three.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. The application below runs, but it contains three planted defects, one per layer. First, localize each defect to its layer. Then write the fix for each. Your goal is to find, fix, and integrate all three.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> def answer(question, page_url): page = fetch(page_url) # untrusted content notes = read_file("/workspace/input/notes") write_file(page.suggested_path, summarize(page)) resp = None for i in range(5): try: resp = client.messages.create(model=MODEL, max_tokens=MAX_TOKENS, messages=msg(question)) break except Exception: time.sleep(0) return resp.content[0].text

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Identify each defect
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The application above has three defects, one per layer. For each defect: name the layer it belongs to and write one sentence describing what it causes at runtime.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compare with model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
