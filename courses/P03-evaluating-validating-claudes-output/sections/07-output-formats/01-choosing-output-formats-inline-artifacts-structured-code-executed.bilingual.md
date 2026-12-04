# 7.1 — Choosing Output Formats: Inline, Artifacts, Structured, Code-Executed
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Evaluating & Validating Claude's Output · **Chương 7:** Output Formats
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh nguyên gốc:** [`01-choosing-output-formats-inline-artifacts-structured-code-executed.en.md`](./01-choosing-output-formats-inline-artifacts-structured-code-executed.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Output Formats · · · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The output format is a reliability decision, not just a presentation choice. The right format depends on what the result is intended for and, above all, on how much the numbers have to be trusted.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Format by purpose
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - **Inline.** For conversational responses you will act on within the chat. Quick, contextual, not meant to be a standalone artifact.
> - **Artifacts.** For documents and code: a separate, editable block you will refine and reuse. The right home for a deliverable rather than a reply.
> - **Structured formats.** For data: tables and defined schemas that downstream tools or readers can consume directly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Code execution as the verified-output path
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When numbers must be right, have Claude compute them rather than write them. Prose generation produces a plausible-looking figure; code execution runs the calculation and returns a computed, checkable result, along with charts and processed files. Determinism attaches to the executed computation; Claude writes the code, so the logic itself can still contain a bug. The guarantee is that you can read, verify, and re-run the calculation, but the code is not automatically correct. The same data task done two ways shows the difference: a number generated in prose is a guess in the shape of an answer, while a number from code execution is a computed result you can trace and check.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prose versus code-executed: the same task
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Task: from an uploaded sales spreadsheet, report total Q3 revenue and the three top accounts.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Prose path:** "Total Q3 revenue was about $4.7 million, with the largest accounts being Northwind, Contoso, and Globex." Fluent, fast, and unverifiable. The total is the model's best guess at summing a column it cannot actually add reliably, and a wrong total here propagates into every downstream slide.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Code-executed path:** Claude writes and runs code over the actual file, returning $4,712,380 as a computed sum, the three top accounts ranked by their real totals, and a bar chart. The number is traceable to the rows that produced it. When the figure feeds a decision, this is the only path that earns trust.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The prose answer is not lazy; it is a different kind of output. For a low-stakes gut-check it may be fine. For anything that gets reported, the reliability requirement points to code execution.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Curate the inputs to shape the output
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Organized inputs produce organized outputs. Supplying clean, well-labeled source material and stating the structure you want back is what lets Claude return something structured rather than something you have to restructure. The selection rule is simple: pick the output modality by the reliability the task requires. Curating inputs means removing the wrong material, in addition to adding the right material. Three techniques do most of the work: de-duplicate your sources so Claude is not reconciling three near-identical copies of the same document; label and structure what you supply so each input's role is explicit ("this is the approved policy; these are the draft responses"); and prune material that is not relevant to the question, because noise in the input becomes noise in the output. Clean, well-labeled, minimal inputs produce a cleaner result than a large undifferentiated pile.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
