# 2.1 — What the model's training enforces versus what you own
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Responsible AI, Safety & Risk for Architects · **Chương 2:** Alignment
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq
- **Bản tiếng Anh nguyên gốc:** [`01-what-the-model-s-training-enforces-versus-what-you-own.en.md`](./01-what-the-model-s-training-enforces-versus-what-you-own.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Alignment · 11 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Earlier work established the architecture, the model, and the integration. Here we answer: before you start adding controls, how much safe behavior is already handled by the model, and how much is still yours to build? You need to understand this boundary clearly to avoid creating duplicate protections or assuming the model is enforcing a rule it has never seen.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic trains Claude against a constitution: a written document that describes the values and behavior the model should exhibit, so the model is deployed with broad safety behavior already in place. Anthropic revises this document over time, and the most recent published version is from January 2026. The document is used during training to generate examples the model learns from and to rank candidate responses. This shapes how the model responds to ambiguous or sensitive requests but does not necessarily catch bad outputs. It sets a priority order for the model to follow when goals conflict: be broadly safe, be ethical, comply with guidelines, and be genuinely helpful to operators and users. That ordering matters because a helpful answer is sometimes unsafe. The ordering is holistic rather than strict, so higher-priority goals generally take precedence when they conflict, though the model weighs them together rather than applying them in a rigid sequence. The model arrives with a class of harmful output already reduced before you write a single prompt. The built-in layer handles broad, general-purpose harm, but does not cover your specific domain: any policies specific to your users and product are still yours to enforce.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Training-time alignment and inference-time control are two layers with distinct purposes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Training-time alignment shapes model behavior before deployment. It reduces broad classes of harmful output by steering Claude to refuse dangerous requests and default toward safer responses. Because it is set before any deployment exists, it is general by design. This is both a strength and a weakness: it does not know your partner's domain policy, data-handling rules, or authorization model. A request can fit Claude's general alignment and still violate a deployment-specific rule, such as disclosing another customer's order information or advising outside an approved script. Remember, Claude cannot enforce a rule it was never given.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deployment-specific rules are enforced by the second layer: inference-time control. This includes the runtime guardrails you configure for your deployment, such as system instructions, input and output checks, tool permissions, and human review gates. System instructions shape the model's behavior, but deployment-specific policy is enforced only when those instructions are paired with runtime controls such as screening, authorization, and review. Training-time alignment lowers baseline risk, and inference-time control enforces the rules specific to your deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### A layered view: each layer has a job and a blind spot
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Treat safety as four layers stacked from Claude outward. Each one covers something the layer below cannot, and each one fails in a way the next must catch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select each layer to see what it reliably covers, what it does not, and who owns it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Trained behavior
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it reliably covers:** Broad classes of harmful or unsafe output, applied to every request without configuration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it does not cover:** Your domain policy, your data rules, your authorization model.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Who owns it:** Anthropic.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: System-prompt instruction
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it reliably covers:** Role, tone, and stated constraints that steer Claude inside one request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it does not cover:** Anything an adversarial or unusual input can talk Claude out of, since instructions are not enforcement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Who owns it:** Architect.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Runtime screening
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it reliably covers:** Input and output screening that detects disallowed content.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it does not cover:** Actions with side effects, which screening does not authorize, and novel attacks that a classifier misses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Who owns it:** Architect.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Authorization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it reliably covers:** Whether a specific action with a side effect is permitted for this caller in this context.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it does not cover:** Content quality and fairness.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Who owns it:** Architect.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost · Complexity · Risk

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cost:** Each added layer costs latency and engineering. A pre-screen on input and a check on output add two extra calls or rules to every request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Complexity:** Four layers means four places to design, version, and test. The system prompt and the screening logic drift independently if not governed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Risk:** The most dangerous failure is a silent one: assuming Claude enforces a domain rule that it was never given. Since the rule doesn't exist in any layer, nothing prevents a violation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
