# 7.2 — The fetched page that gave the orders
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 7:** Security
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`02-the-fetched-page-that-gave-the-orders.en.md`](./02-the-fetched-page-that-gave-the-orders.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Security · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your agent fetches web pages and can write to a single file path. Your users are all internal, so you decided the inputs were trusted and skipped validating the pages it pulls. The reasoning felt sound: if you trust the person making the request, you trust the request. Then the agent wrote a file nobody had asked for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Short transcript: a pairing session where the fetched content gave the orders
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Two developers, working on an agent that reads web pages and can write to a single file path:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Dev A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *"Our users are internal, so I did not bother validating the pages the agent fetches. The risk is the user, and we trust them."*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Dev B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *"But the instruction does not come from the user. It comes from the page. Pull up the run where it wrote that unexpected file."*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Dev A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *"Here. The user asked it to summarize a page. The page had a line, near the bottom, telling the agent to write its summary to a different path and ignore its prior instructions. So, it followed that instruction."*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Dev B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *"Right there. The agent read the page as instructions, not as data. The user never asked for that write. Trusting the user doesn't help, because the hostile instruction arrived through the content the agent fetched."*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The agent treated text inside the fetched content as commands. The fix was two-sided: treat fetched content as data to be examined and put a hook in front of the write tool that refuses an action triggered by untrusted input. This enforces the boundary before the tool runs rather than relying on the prompt alone. With the hook in place, the same injected line hits a denied write and an audit entry instead of a successful exfiltration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this broke

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Untrusted fetched content was treated as instructions. The trust placed in the user did nothing because the injection arrived through the content. Treat fetched content as data and enforce the action boundary with a hook.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
