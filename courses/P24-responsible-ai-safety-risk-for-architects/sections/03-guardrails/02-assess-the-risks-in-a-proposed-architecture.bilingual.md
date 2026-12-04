# 3.2 — Assess the risks in a proposed architecture
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Responsible AI, Safety & Risk for Architects · **Chương 3:** Guardrails
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq
- **Bản tiếng Anh nguyên gốc:** [`02-assess-the-risks-in-a-proposed-architecture.en.md`](./02-assess-the-risks-in-a-proposed-architecture.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Guardrails · 4 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Try it now.** You are reviewing a proposed architecture: a customer-support agent that retrieves answers from a partner knowledge base and issues refunds through a connected tool, with all activity written to a request log. Identify at least three risk categories present in this design, and for each one name a workable mitigation. Both the risk and a mitigation that addresses it are required.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Identify the risk categories present in this design and pair each with a mitigation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **1. Indirect prompt injection via the knowledge base.** Retrieved content can carry instructions; mitigation is to treat retrieved text as untrusted and screen tool/content inputs, not just user input.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **2. Tool and action abuse on the refund tool.** Mitigation is an action-authorization check that runs before the refund tool executes, independent of the model's output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **3. Token-budget exhaustion on large knowledge-base documents.** Mitigation is chunking and input limits plus budget monitoring so a large document cannot truncate the work silently.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **4. Data exposure in the request log.** Mitigation is server-side redaction of sensitive fields before anything is logged.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
