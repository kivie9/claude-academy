# 2.1 — Appropriate vs Inappropriate Use Cases
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Governance, Risk & Responsible Use · **Chương 2:** Appropriate Use Cases
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/governance-risk-responsible-use/486641/scorm/jbkkhzwmiiyi
- **Bản tiếng Anh nguyên gốc:** [`01-appropriate-vs-inappropriate-use-cases.en.md`](./01-appropriate-vs-inappropriate-use-cases.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Appropriate Use Cases · · · 10 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deciding whether a use case is appropriate is a structured evaluation, not a gut feeling.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The same Delegation criteria that map workflow steps also screen whole use cases: reversibility, consequence of error, the need for human creativity or empathy, and accountability. Running them every time turns a vague unease into a defensible call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Delegation criteria for screening
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> | Criterion | The question to ask |
> | --- | --- |
> | Reversibility | Can a wrong output be caught and undone before it causes harm? Irreversible consequences raise the bar sharply. |
> | Consequence of error | What is the cost if the output is wrong? Higher consequence demands more human control or rules the use case out. |
> | Need for human creativity or empathy | Does the task require judgment, relationship, or care that AI cannot supply? Some work should stay human regardless of capability. |
> | Accountability | Who is answerable for the outcome, and can that accountability be exercised over an AI-produced result? |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The criteria interact: name the load-bearing one

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The four criteria are not a checklist where any single failure ends the discussion. They interact. A task can be low-consequence and reversible and still require human review. Accountability cannot be transferred to a model. Drafting a condolence note to a client is low-stakes and fully reversible, yet the relationship element means a person should own it. Conversely, a task can be high consequence but still appropriate with the right gate: a financial summary that feeds a decision is consequential, but if a named reviewer signs off before it is used, the accountability and reversibility are restored. The practical rule is to run all four, then ask which one is **load bearing** for this specific use case. The load-bearing criterion is the one that, if it is changed, would move the use case between classifications. Naming it is what makes your classification defensible to a risk or compliance reviewer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three classifications
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each proposed use case sorts into one of three, with documented rationale:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Fully appropriate.** Reversible, low consequence, no special human element. Delegate with normal review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Appropriate with human review.** Useful for AI assistance, but the stakes or accountability require a human gate. Define the gate explicitly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Inappropriate.** The consequence, irreversibility, or human-element requirement means AI should not perform this. Articulate why and name the human role that must own it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The gate is the classification

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Appropriate with human review" is the classification people most often get wrong. Often, they stop at the label and never specify the gate. The gate is not "someone will check it." A defined gate establishes three things: who reviews (the role with the accountability, not whoever is free), what they verify (the specific risk the review exists to catch, such as factual accuracy, fairness, or policy compliance), and when in the workflow the review happens (before the output is used, not after). "A manager reviews the shortlist for adverse-impact patterns before any candidate is contacted" is a defined gate. "We will keep a human in the loop" is not. If you cannot state the gate in that who/what/when form, the use case is not yet ready to run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Worked example: a use-case portfolio
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Click each case to see the call and the reasoning.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Draft internal FAQ from approved policy docs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Fully appropriate.** Reversible, low stakes, factual grounding available.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Summarize candidate resumes to a shortlist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Appropriate with human review**, and only with bias safeguards. Consequential, fairness-sensitive, accountability rests with the hiring manager; the human owns the selection.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Generate a final medical or legal determination

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Inappropriate.** Irreversible consequence and a professional accountability that cannot transfer to a tool. The human professional must make and own the determination.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Draft customer-facing responses to billing complaints

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is the hard one, because it sits on the line. It is reversible if the response is reviewed before sending, moderately consequential (a wrong answer about a charge erodes trust and can have regulatory weight in some industries), and partly relationship sensitive. The right classification is **appropriate with human review**, and the load-bearing criterion is accountability: the company owns what it tells a customer about their money. The defined gate: a support agent reads each drafted response for accuracy against the actual account record and adjusts tone before it sends. The interesting governance work is not the obvious "yes" or "no" use cases; it is naming the gate for the ones in the middle.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Articulating why a use case fails the test, and what human role must be retained, is the deliverable. "It feels risky" does not travel; "irreversible consequence plus non-transferable accountability" does.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
