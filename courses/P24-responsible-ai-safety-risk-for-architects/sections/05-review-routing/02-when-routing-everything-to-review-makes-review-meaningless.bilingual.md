# 5.2 — When routing everything to review makes review meaningless
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Responsible AI, Safety & Risk for Architects · **Chương 5:** Review routing
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq
- **Bản tiếng Anh nguyên gốc:** [`02-when-routing-everything-to-review-makes-review-meaningless.en.md`](./02-when-routing-everything-to-review-makes-review-meaningless.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Review routing · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup hook

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deciding which decisions count as high stakes takes judgment, and sending everything to review removes that crucial step. It might feel like the conservative default: it is easy to defend to a compliance reviewer or an auditor, and it requires no call about where the stakes sit. Routing everything feels like the safe answer precisely because it spares you from drawing the line.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### A short transcript of a handoff that was sloppily reviewed
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A reviewer's queue is rarely seen until it fails. The pattern below shows what happens when a system routes every output to a person and gives that person nothing to review against. Two separate things go wrong at once, and the dialogue surfaces both: the volume is more than anyone can read, and each item arrives stripped of the context that would let the reviewer judge it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Reviewer:** *There are four hundred items in my queue today. Same as yesterday.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Lead:** *Are you reading the inputs on each one?*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Reviewer:** *There's no way. I get the output and an approve button, that's it. I don't even see the inputs, or why this one landed with me. After the first hour I have to just hit approve to keep up with the pace.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The design sent all outputs for review and gave the reviewer the output alone, with no inputs and no flag reason. The volume made careful review impossible, and the missing context made it pointless, so review collapsed into approval. A high-stakes decision in that queue got the same routine approval as a trivial one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this broke

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two independent failures stacked here, and either one alone is enough to cause review to become sloppy.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The first is volume.** When the number of items routed to a person exceeds what they can read in the time they have, oversight that covers everything reviews nothing, because the reviewer disengages to keep up. The fix is the routing rule: send decisions to a person by stakes, using confidence, reversibility, and cost, so the queue holds only the decisions that warrant attention rather than all of them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The second is missing context.** A reviewer who sees only the output and an approve button has nothing to check the output against, so even a short queue is hard to accurately judge. The fix is to shift what sits in the reviewer's view: surface the inputs the decision was based on and the reason the item was flagged, so the reviewer can see what they are being asked to weigh.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If you only fix one of these failures, it's still possible for the review to fail. A small queue with no context and a well-built reviewer view drowning under volume both fail.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
