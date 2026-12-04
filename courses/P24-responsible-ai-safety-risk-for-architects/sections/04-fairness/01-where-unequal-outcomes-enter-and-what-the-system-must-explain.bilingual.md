# 4.1 — Where unequal outcomes enter, and what the system must explain
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Responsible AI, Safety & Risk for Architects · **Chương 4:** Fairness
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq
- **Bản tiếng Anh nguyên gốc:** [`01-where-unequal-outcomes-enter-and-what-the-system-must-explain.en.md`](./01-where-unequal-outcomes-enter-and-what-the-system-must-explain.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Fairness · 11 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Runtime controls stop disallowed outputs from leaving the system, ensuring users never see them. However, runtime controls don't account for an output that technically passes every check but produces different outcomes for different people. That failure is harder to detect and harder to attribute, because, on its surface, it looks like a normal output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Unequal outcomes enter at identifiable points
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Fairness becomes easier to design for once you stop treating it as a single attribute of the model and start treating it as something that enters at specific, identifiable points. In a Claude system there are four common entry points:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. The **retrieval corpus** can over-represent or under-represent groups, so the context the model sees is already skewed.
> 2. The **framing of the prompt** can encode an assumption that pushes outcomes in one direction.
> 3. The **examples used in few-shot prompting** can carry the same skew the corpus does.
> 4. And the **downstream routing**, what happens to the model's output after it is produced, can direct some groups down different paths.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each of these is an injection point you can inspect, which is what makes fairness a true architectural property.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Who asks determines what the system explains
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> | Audience | What they need | What that requires you to capture |
> | --- | --- | --- |
> | An affected user | A clear explanation of why a decision affecting them was made or expressed in terms they can act on. | The inputs that drove the decision and the reason the outcome was reached, in a digestible form. |
> | A regulator | Evidence that the system treats comparable cases consistently and that a specific decision can be reconstructed on demand. | A durable, queryable record of inputs, outputs, and decision path. |
> | Your build team | Enough detail to find why a flagged decision went wrong and fix it. | The full trace: prompt, retrieved context, model output, and every routing step, tied to the existing observability. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Decision logging is what makes those explanations possible
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To replay and explain a single decision, capture the inputs that drove it, the retrieved context, the model output, and the routing it went through. This is the same observable instrumentation from the production work, applied to a different question. This time, instead of asking whether the system is healthy, we're asking why a specific decision happened. The instrumentation is the same, but the retention and the query path are different.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### A fairness-and-transparency checklist in action
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Consider a credit-decision support system. Review the checklist once and the criteria stop being abstract:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Which of the four entry points could skew this outcome, and is each instrumented?
> - For an adverse decision, can you produce the inputs and the reason in terms the applicant can act on?
> - If a regulator asks whether similar applicants were treated comparably, can you query the log and provide an answer?
> - Can your team pull the full trace for any flagged decision?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A 'no' anywhere is a design gap.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Discernment: judging outputs for unequal treatment
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Discernment is one of the four AI Fluency competencies: evaluating AI outputs and behaviors. In practice it means judging whether a model output is acceptable, needs revision, or needs override rather than accepting it. Applied to fairness, discernment is what lets a reviewer recognize a skewed or unjustified outcome instead of only confirming that a value was produced. A transparency record is what makes that recognition possible in the first place.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost · Complexity · Risk

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cost:** Capturing and retaining decision-level logs on every request adds storage and a query path, and the cost grows with traffic rather than staying fixed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Complexity:** Instrumenting four entry points and serving three audiences is more design work than a single audit log, because each audience needs a different slice of the same record. On top of that, the retention policy now must be governed, since you are holding decision-level data longer and for a specific purpose.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Risk:** The outcome metric can look fine overall while harm is concentrated in one subgroup. An unlogged or unmeasured injection point can hide unfairness until someone outside the team finds it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Data handling:** The decision log is itself in scope for the compliance register. In HIPAA or GDPR contexts, logged inputs and retrieved context contain sensitive personal data. Apply minimization, retention limits, and access controls to the log, and map it as a named control in your compliance register. Logging everything for transparency and pinning data for compliance are not in conflict, as they require the same log, governed differently.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
