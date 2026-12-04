# 3.1 — The approval that was not an informed choice
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Stakeholder Engagement, Lifecycle & GTM · **Chương 3:** Tradeoffs & GTM
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/stakeholder-engagement-lifecycle-gtm/486650/scorm/xdrwlkyjtpf
- **Bản tiếng Anh nguyên gốc:** [`01-the-approval-that-was-not-an-informed-choice.en.md`](./01-the-approval-that-was-not-an-informed-choice.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Tradeoffs & GTM · 5 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A stakeholder who says yes at the end of a tradeoff presentation appears to have understood the tradeoff. The presentation was complete and technically accurate, and the room felt aligned. That feeling is the trap.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A reconstructed pre-production review, from the CTO's perspective

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Architect presented a context-strategy tradeoff in technical terms. The CTO asked one question about cost, the Architect answered it accurately, and the CTO approved. Six weeks later the higher per-call cost appeared in the production invoice. This is the exchange, and then the note the CTO wrote when the bill was received. It shows where the presentation answered the wrong version of the question.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reconstructed exchange + follow-up

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Architect:** "We're recommending the larger context window, so the full policy document stays in view on every call. It keeps the design simpler and avoids a retrieval layer."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **CTO:** "What does the cost per call look like?"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Architect:** "About four cents per interaction at the model tier we're using. If the policy document is static across calls, prompt caching could bring the input portion of that down significantly."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **CTO:** "Fine, approved. Let's keep it simple."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **[Six weeks later, on the production invoice] CTO's note to the account team:** "I approved a direction, not a number. Nobody told me four cents times our call volume was a five-figure monthly line. If the document was static, why weren't we caching it? And if we were going to build around full-context anyway, I needed to know what unwinding that would cost once the system depended on it."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The issue: the reversal cost never entered the conversation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The presentation named what the design gained, simplicity, and it answered the per-call cost as asked. What it never identified was the third element: what happens to the business when this choice meets production volume and must be reversed after the system is built around it. The CTO approved a per-call number, not a monthly bill, and not the cost of unwinding a decision later. Two parts of the tradeoff were clearly communicated and understood. The third was not, and it turned out to be the load-bearing one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this broke: an accurate presentation can still answer the wrong question

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A stakeholder who approved a recommendation without understanding the reversal cost has not made an informed choice. The CTO heard a per-call figure and a simplicity argument and reasonably said yes. The reversal-cost element was the one factor that would have changed the decision. Name all three elements every time and name the reversal cost especially when the design feels obviously simpler.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
