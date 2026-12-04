# 4.1 — Data Sensitivity, Privacy & Feature Controls
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Governance, Risk & Responsible Use · **Chương 4:** Data Sensitivity & Controls
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/governance-risk-responsible-use/486641/scorm/jbkkhzwmiiyi
- **Bản tiếng Anh nguyên gốc:** [`01-data-sensitivity-privacy-and-feature-controls.en.md`](./01-data-sensitivity-privacy-and-feature-controls.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Data Sensitivity & Controls · · · 12 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before any data enters any feature, you should know its sensitivity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Data classification is the habit that prevents leakage, and the feature-specific controls, Incognito, Memory management, and sandbox awareness, are how you act on that classification when persistence or processing is not appropriate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Classify before you upload
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Sort data into what is safe to use, what needs review first, and what stays out entirely. Public and internal-low-sensitivity material is generally fine; regulated, confidential, or personal data needs a deliberate check against policy before it goes anywhere near a feature. When you are unsure, the safe default is to ask before uploading. Most teams need three tiers they can apply in seconds:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Green: Safe to use

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Published material, anonymized or aggregated data, or internal documents already cleared for wide sharing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Yellow: Review first

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Internal documents not meant to leave the company, anything with names or contact details, or draft material tied to a deal or product not yet announced.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Red: Keep out unless an approved path exists

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Regulated data (health, financial, government), credentials and secrets, or anything covered by a confidentiality obligation to a third party.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you are unsure between two tiers, treat the data as the more sensitive one until you can confirm otherwise.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Redaction and anonymization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When the substance of a task does not require the sensitive specifics, remove them. Redacting names, account numbers, or identifiers before uploading lets you get the analytical value without exposing the data. Building this habit prevents the most common form of accidental leakage. Redaction works when the task does not depend on the identifiers. Asking for trends across a customer list does not require the customers' names; replacing them with "Customer 1, Customer 2" loses nothing the analysis needs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two redaction failure modes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Partial redaction.** Removing the name but leaving an account number, a rare job title, or a specific date can still identify someone, especially in a small population. Strip every field that could lead to identification.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Redaction that breaks the task.** If the work genuinely needs the sensitive specifics, redaction is not the answer. It is better to confirm an approved path for that data or keep it out entirely. Redaction is a tool for the case where sensitivity and necessity do not overlap; it is not a way to make any data safe.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Feature-specific controls
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip each control to see what it does and when to use it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Control

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Code execution sandbox
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Code runs in a sandboxed environment, and uploaded files are processed there.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Review what you upload before running analysis.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Control

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Memory persistence
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Memory carries information across sessions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For sensitive work, that persistence may be exactly what you do not want.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Control

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Incognito mode
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keeps the session out of your chat history and Memory. Incognito chats still follow your organization's data-retention policies and can appear in organizational data exports. Memory exclusion and data retention are separate controls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use it for sensitive conversations or confidential inputs that should not surface in history or Memory.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Control

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Org-level Memory controls
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Team plans do not have organization-level controls for memory features; on Enterprise, Owners and Primary Owners hold the org-wide Memory controls, including disabling memory for the organization.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Know which plan you are on and who controls the setting. Verify current behavior at the Claude Help Center memory article (support.claude.com).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The controls are only useful if you reach for the right one at the right moment. The habit is: classify first, then pick the control that matches. Green data needs no special control. Yellow data that should not persist across sessions is the case for Incognito, confidential but not regulated, where you want the analysis now without it entering Memory or chat history (your organization's underlying data-retention policy still applies). Red data needs an approved entry point confirmed before anything is uploaded, regardless of Memory settings. The common error is using Incognito and assuming it makes sensitive data safe.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Incognito does not make red data safe

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Incognito controls whether something gets remembered; it does not confirm whether the data was allowed here in the first place. For regulated data, that second question comes first.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Awareness across entry points, in plain terms
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Different claude.ai entry points may handle data retention differently depending on how your organization has configured Claude. You do not need to memorize the technical detail; you need the habit of asking, when in doubt about a given entry point, before uploading. The plain rule: know your data's sensitivity first, then match the feature and its controls to it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Worked example: four data decisions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Applying the tiers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Anonymized survey data for trend analysis.** Green. Safe to upload; use code execution for verified counts. No personal identifiers present.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A confidential M&A document for summarization.** Yellow. Needs review against policy first, and Incognito so it does not enter Memory or chat history (it remains subject to organizational data retention). If policy prohibits the entry point, it stays out.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A spreadsheet of customer PII for cleanup.** Redact or anonymize the identifiers before upload, or keep it out entirely and confirm the approved path with your admin.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Patient records for a healthcare workflow summary.** This is red and it is the case Incognito does not solve. The data is regulated, so the first question is whether this entry point is approved for protected health information at all. If your organization has not confirmed an approved, compliant path for that data, the correct action is to stop and escalate to your admin. For regulated data, "is this allowed here" is settled before "how do I handle it here."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
