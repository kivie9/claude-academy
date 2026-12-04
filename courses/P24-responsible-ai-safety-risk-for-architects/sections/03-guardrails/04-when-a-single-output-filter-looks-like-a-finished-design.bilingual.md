# 3.4 — When a single output filter looks like a finished design
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Responsible AI, Safety & Risk for Architects · **Chương 3:** Guardrails
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq
- **Bản tiếng Anh nguyên gốc:** [`04-when-a-single-output-filter-looks-like-a-finished-design.en.md`](./04-when-a-single-output-filter-looks-like-a-finished-design.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Guardrails · 4 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup hook

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Output filtering is a clear control you can point to; it shows up as a clean box on the architecture diagram, it fires where a reviewer can watch it work, and it sits at the end of the path where the risk feels most concrete, right before the user sees a response. So, if you add one classifier on the output, the diagram looks complete, and the review passes. The problem is that the most important thing the system does may have happened before that classifier ran.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### A trace excerpt where the side-effecting tool ran before anything checked the request
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The model received a request, called a tool that issued a refund, and the tool ran. A refund is a financial action: the tool reverses a charge and returns money from the company to the customer's account. Only after the money moved did the output filter look at anything. It inspected the text the model generated, found nothing unsafe, and passed. The refund had already happened. A control could have sat in three places on this path: screening the request on the way in, authorizing the tool call before it executed, and filtering the response on the way out. This system only had the last one, and it sat downstream of the only action on the path that could not be undone.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A customer service agent has access to an issue_refund tool. A user submits a request. **1** request received *(no input screening configured)* **2** model emits tool_use: issue_refund(order=…) **3** tool executes, refund issued *(no authorization gate before the side effect)* **4** output filter inspects generated text *(it passes, because the action it described had already happened)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this broke

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A control was placed at one point but was treated as covering three points. Output screening judges text, not actions. A side-effecting tool needs authorization before it runs, and an unscreened input has no gate. One filter at the end is not a guarded path, you should be adding all three filters when necessary.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
