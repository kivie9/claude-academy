# 2.1 — Discernment: Evaluating Accuracy, Completeness, and Fitness
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Evaluating & Validating Claude's Output · **Chương 2:** Discernment
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh nguyên gốc:** [`01-discernment-evaluating-accuracy-completeness-and-fitness.en.md`](./01-discernment-evaluating-accuracy-completeness-and-fitness.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Discernment · · · 12 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Evaluation is not a feeling about whether output looks good. It is a check against three fixed references: the requirements you set, the source material, and the professional standards of your field. The discernment protocol is running that check the same way every time, so quality does not depend on how rushed you happen to be.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three evaluation references
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Requirements.** Does the output reflect what you asked for? Re-read your own request and confirm each part is addressed, not just the easy parts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Source material.** Where the output relies on documents you supplied, does it match them? Trace specific claims back to the source rather than trusting that Claude read carefully.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Professional standards.** Would this pass in your field? A number without units, a recommendation without reasoning, a citation you cannot locate. These fail professional standards even when they read fluently.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Stakes calibration
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> How deeply you review depends on the stakes, and the stakes are domain-dependent, not universal. In zero-tolerance work (legal analysis, financial figures, compliance reporting), accuracy outranks speed entirely, and every claim gets verified. In low-stakes internal brainstorming, a lighter review is appropriate. The risk is applying the same casual review to both. Determine the stakes before you decide the depth of review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A three-way triage
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> After review, sort each output into one of three states, with documented reasoning:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Verdict | When it applies |
> | --- | --- |
> | Ready to use | Meets requirements, matches sources, clears professional standards. Ship it. |
> | Needs revision | Close, but a specific gap remains. Note the gap and iterate. |
> | Needs human override | The stakes, the errors, or the uncertainty mean this should not go out on Claude's draft alone. Escalate to a person. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Completeness is a separate review
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Accuracy asks whether what is present is correct. Completeness asks whether anything is missing. They fail independently: an output can be entirely accurate and still omit the one factor that impacts a decision. Review for both. Missing elements are harder to spot than wrong ones, because nothing on the screen draws your eye to them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The protocol on three real outputs
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The protocol is most effective on outputs that are not obviously good or bad. Here it is applied to three, each a different verdict.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Output 1: a competitor-pricing summary.** You asked Claude to summarize three competitors' published pricing from PDFs you uploaded. The summary is clean and well-organized. Running the three references: requirements met (it covers all three competitors), but the source review fails: one price is listed as "$40/user" when the uploaded PDF says "$40/user, minimum 10 seats." The omission changes the comparison. *Verdict: needs revision.* The fix is a source-restricted re-prompt, not a rewrite.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Output 2: an internal process recommendation.** You asked for three options to reduce invoice-processing time. The output gives three sensible options with trade-offs. Requirements met, no sources to check against, professional standards cleared, low stakes (internal discussion starter). *Verdict: ready to use.* Over-verifying this one wastes the time the tool saved.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Output 3: a compliance-gap analysis.** You asked Claude to compare your data-handling policy against a regulation and flag gaps. It flags four gaps confidently. Requirements appear met, but the regulation was not uploaded, so Claude worked from training-data recall of a rule that may have changed, and the stakes are regulatory. *Verdict: needs human override.* The output is a useful prompt for a compliance expert, not a substitute for one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Same protocol, three verdicts. The difference is never how polished the output looks; it is what the three references and the stakes return.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
