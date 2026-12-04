# 5.3 — Build the review-routing rule
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Responsible AI, Safety & Risk for Architects · **Chương 5:** Review routing
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq
- **Bản tiếng Anh nguyên gốc:** [`03-build-the-review-routing-rule.en.md`](./03-build-the-review-routing-rule.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Review routing · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Try it now.** A routing rule has three controls: a confidence threshold, the cost of a wrong answer, and a reversibility setting. The goal is to route high-stakes, low-confidence decisions to a person before they take effect, while keeping the review queue under the reviewer ceiling. Choose the rule that meets both targets at once.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** Route everything below a high confidence threshold to review, regardless of stakes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B.** Route decisions that are low-confidence AND either irreversible or high-cost to pre-action review; let confident, reversible, low-cost decisions through.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C.** Route by confidence alone, set low enough to keep the queue small.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **D.** Send every decision to review to be safe.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Now complete this step: In 1–2 sentences, name the single deciding control, what makes a low-confidence case still route to a person even when confidence is within tolerance?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal model answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reversibility and the cost of a wrong answer are the deciding controls, not confidence. Confidence filters the volume you route, but it does not change the stakes of the decision. A case can be confident and still route to a human if it is irreversible or high-cost enough to warrant it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mark complete

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
