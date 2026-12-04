# 5.2 — The PII field that went straight into the prompt
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Enterprise Integration & Production · **Chương 5:** Integration
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/enterprise-integration-production/486648/scorm/v95o12hftmxa
- **Bản tiếng Anh nguyên gốc:** [`02-the-pii-field-that-went-straight-into-the-prompt.en.md`](./02-the-pii-field-that-went-straight-into-the-prompt.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Integration · 5 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The demo trap for skipping security

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When the goal is to get a demo working quickly, the fastest path to a working Claude integration is to pass the data you have directly into the prompt. Adding a PII redaction layer, building a server-side identity injection, and instrumenting the observability stack all add time. They also add no visible capability, as the system works without them. The cost of skipping them does not appear until the first audit.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### A trace excerpt from a regulated-industry deployment
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The trace below is a composite of a field pattern in a healthcare-adjacent deployment. The team built a patient intake summarization tool. The summarization worked correctly. The data handling did not.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> API request: captured in the application layer's request logs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model: claude-sonnet-4-6 System: "You are a clinical intake summarizer. Extract key presenting concerns, medications, and allergies from the intake form." User: "Patient: Jane Doe, DOB: 1978-04-12, SSN: 123-45-6789, Insurance ID: BCB-88712. Chief complaint: chest pain, onset 3 days ago..."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The SSN and Insurance ID are in the user message and therefore travel with the API request, exposed to any application-layer request logging, despite not being needed to produce the summary. The system prompt asks for presenting concerns, medications, and allergies. None of those require the patient's SSN or Insurance ID to be in the context window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### What broke
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The tool worked as designed, but the data handling was wrong. Several fields that qualify as Protected Health Information (PHI) under HIPAA, the patient's name, date of birth, SSN, Insurance ID, chief complaint, medications, and allergies, were passed into the API call and captured in plaintext in the application layer's request logs. These were not necessary for the language task. When the deployment was reviewed prior to production certification, the application layer's request logs contained thousands of entries with patient SSNs in the user message field.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The fix was a data architecture change: a server-side redaction step that strips non-essential PII fields before the Claude call, and a retrieval function that supplies only the fields the language task needs. Both should have been in the original design.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What to Watch Out for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The data handling architecture was designed around what was convenient to pass, not around what was necessary to pass. Necessity is the correct filter: if the field is not required for the language task Claude is performing, it should not be in the context window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
