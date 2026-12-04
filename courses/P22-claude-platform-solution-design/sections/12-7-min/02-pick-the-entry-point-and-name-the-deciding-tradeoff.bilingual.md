# 12.2 — Pick the entry point and name the deciding tradeoff
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Platform & Solution Design · **Chương 12:** 7 min
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-solution-design/486647/scorm/2gvs1pi0tq0sq
- **Bản tiếng Anh nguyên gốc:** [`02-pick-the-entry-point-and-name-the-deciding-tradeoff.en.md`](./02-pick-the-entry-point-and-name-the-deciding-tradeoff.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · 7 min · · · Entry Points & Governance*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For each partner scenario, choose the option that names both the right entry point AND the tradeoff that drives the choice. A right entry point paired with the wrong reason is not correct, the reasoning is what's being tested. A worked example is shown for scenario 1; you complete scenarios 2 through 6.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario 1, worked example

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A non-engineering operations team needs a chat assistant over approved internal docs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Correct choice: claude.ai with a Project**, because the deciding tradeoff is audience: a non-technical team needs a ready-made entry point, not a build-time interface.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Scenario 2.** A regional bank wants to deploy a loan officer assistant that retrieves customer account data from a core banking system and generates draft loan summaries. The bank runs on AWS and has an existing enterprise agreement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** AWS Bedrock, because the deciding tradeoff is integration depth: the assistant needs programmatic access to core banking data and must embed into the bank's existing AWS infrastructure. **B.** claude.ai Enterprise, because the deciding tradeoff is integration depth: the bank needs a governed product with SSO and audit controls. **C.** Direct API, because the deciding tradeoff is integration depth: the direct API gives the most control over how requests are built.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Scenario 3.** A law firm wants to use Claude to assist attorneys reviewing privileged documents. The firm's general counsel has determined that all AI tooling touching privileged material must run behind the firm's own audit infrastructure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** claude.ai Enterprise, because the deciding tradeoff is governance/control: Enterprise adds SSO, audit logging, and admin controls. **B.** Direct API or SDK behind the firm's own application and gateway, because the deciding tradeoff is governance/control: the firm must own the audit trail end to end, which requires routing through infrastructure the firm controls. **C.** AWS Bedrock, because the deciding tradeoff is regulatory residency: Bedrock provides regional data handling that satisfies privilege requirements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Scenario 4.** A global logistics company wants to give warehouse operations staff a Claude assistant for shift handoff notes and equipment checklist completion. The staff are non-technical and work from shared tablets on the floor.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** Direct API with a custom-built interface, because the deciding tradeoff is integration depth: a custom build gives full control over the experience. **B.** claude.ai with a Project, because the deciding tradeoff is audience: non-technical staff need a ready-made interface they can use without training, and Projects provide the shared context the team needs. **C.** Claude Code, because the deciding tradeoff is audience: Claude Code runs on tablets and gives staff direct access to Claude's capabilities.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Scenario 5.** A healthcare network needs to deploy a clinical documentation assistant that processes patient records. The network holds a BAA with AWS and has confirmed Bedrock is covered under that agreement. A competing proposal suggests using the direct Anthropic API with a separately negotiated BAA.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** AWS Bedrock, because the deciding tradeoff is regulatory residency: Bedrock pins data to a US region which satisfies HIPAA. **B.** Direct Anthropic API with a separately negotiated BAA, because the deciding tradeoff is governance/control: the direct API gives more control over how PHI flows through the system. **C.** AWS Bedrock, because the deciding tradeoff is governance/control: the network's existing BAA covers this configuration, which eliminates the compliance risk before any other tradeoff applies. **D.** claude.ai Enterprise with a BAA, because the deciding tradeoff is governance/control: Enterprise adds HIPAA-ready configuration and audit controls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Scenario 6.** A financial services firm is building a high-frequency trade commentary system. The system must generate a short natural-language summary of each trade within 400 milliseconds of execution. The firm runs on GCP.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A.** Google Vertex AI, because the deciding tradeoff is latency: the 400ms requirement demands the lowest-latency path, and Vertex AI keeps the request path inside the firm's existing Google Cloud environment, minimizing network round-trip. **B.** Direct Anthropic API, because the deciding tradeoff is latency: the direct API has the fastest feature releases and lowest overhead. **C.** AWS Bedrock, because the deciding tradeoff is latency: Bedrock's managed infrastructure is optimized for low-latency inference.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
