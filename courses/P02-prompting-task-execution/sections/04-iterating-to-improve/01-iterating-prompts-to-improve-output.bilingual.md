# 4.1 — Iterating Prompts to Improve Output
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Prompting & Task Execution · **Chương 4:** Iterating to Improve
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`01-iterating-prompts-to-improve-output.en.md`](./01-iterating-prompts-to-improve-output.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Iterating to Improve · · · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A first draft from Claude rarely lands perfectly. The skill is not rewriting the whole prompt when output disappoints. It is reading the output to diagnose which component fell short, then fixing that one thing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Output deficiencies are prompt diagnostics
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each kind of disappointment points back to a specific component:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Symptom | Likely cause | Fix |
> | --- | --- | --- |
> | Output is generic or off-base | The context was thin | Add the background Claude could not infer |
> | Output answered the wrong question | The task verb was ambiguous | Sharpen the instruction |
> | Output is the wrong length, tone, or shape | A constraint or the format was missing | Add it |
> | Output is close but misses on one section |  | Iterate on that section only; do not discard a draft that is mostly right |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Targeted revision, not wholesale rewriting
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you rewrite the entire prompt, you lose the parts that worked and you cannot tell which change fixed the problem. Change the one component the output told you to change, resend, and compare. The same diagnostic discipline applies to troubleshooting any underperforming workflow, covered in depth in Module 7.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A live iteration cycle
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Watch the diagnose-and-fix loop run on one deliberately weak prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Round 1 prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Write a follow-up email to the client about the delayed deliverable."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Round 1 output

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A generic, slightly defensive three-paragraph email that does not say when the deliverable will arrive or why it slipped. **Diagnosis:** the context is thin (no reason, no new date) and there is no tone constraint.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Round 2 prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Write a follow-up to the client about the two-day delay on the analytics deliverable. The cause was a data-quality issue we have now fixed; new delivery is Thursday. Tone: accountable, not over-apologetic. Keep it under 120 words."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Round 2 output

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A tight, accountable note with the cause, the new date, and a confident close. **Diagnosis:** strong; only the subject line is missing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Round 3 prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Good. Add a subject line that signals resolution, not just delay."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Three rounds, each changing exactly the component the previous output exposed. No round threw away working text, and by round three the improvement was marginal, the signal to stop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Knowing when to stop
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Iteration has converged when each additional round produces marginal change rather than improvement. At that point, further prompting yields less than a quick manual edit. Recognizing diminishing returns is part of the skill: the goal is a usable result, not a perfect prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
