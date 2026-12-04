# 1.2 — Assemble a responsible deployment
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Responsible AI, Safety & Risk for Architects · **Chương 1:** Module
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects/486649/scorm/2djkkvsc65iuq
- **Bản tiếng Anh nguyên gốc:** [`02-assemble-a-responsible-deployment.en.md`](./02-assemble-a-responsible-deployment.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Cumulative · Module · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Try it now.** You are handed a self-contained brief, and you make five sequenced decisions that build a responsible deployment. The decisions run in order because each one sets the conditions for the next. A weak early choice narrows what the later ones can do. If you leave a domain rule in trained behavior in decision one, there is no layer downstream that can put it back.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You built each layer on its own across the module. Here is the stack you are assembling, in order:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Trained behavior shapes baseline safety; your application policy defines domain-specific rules; the runtime controls below enforce those rules in operation.
> - Runtime screening and authorization sit on the request path and stop disallowed content and unpermitted actions.
> - Fairness and transparency controls address unequal outcomes at their source and ensure each decision can be reconstructed. They depend on effective logging.
> - Human-review routing sends the decisions a model should not finalize alone to a person, by stakes. It depends on the same logging.
> - The control register ties each obligation to a control, an owner, and an evidence artifact.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The brief

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A public-sector benefits assistant helps an agency determine program eligibility, recommending whether to approve, deny, or refer. The brief gives you what the decisions need and nothing more:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Framework:** FedRAMP at the agency's required impact level, plus the agency's rule that a denied applicant gets the specific reason.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **High-stakes, low-confidence case:** An applicant near the eligibility threshold with incomplete documentation, where a wrong denial removes someone's benefits.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Skew-prone output:** The recommendation and the reason attached to a denial.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Data:** Applicant-submitted fields, agency records retrieved at decision time, and any derived features.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Set the boundary between trained behavior and your application layer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2. Place the runtime controls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3. Specify the fairness and transparency controls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4. Define the human-review routing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5. Build the control register.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **1. Set the boundary between trained behavior and your application layer.** Trained behavior refuses broad harm classes but never saw this program's eligibility rules, so those belong to the application layer. Leave them in trained behavior and no control downstream can reach them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **2. Place the runtime controls.** Position input screening, output screening, and tool-call authorization, choose model-based or deterministic at each, and set the failure direction. Fail closed, because a screen that fails open lets an unscreened denial reach an applicant.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **3. Specify the fairness and transparency controls.** Name which of the four injection points (corpus, prompt framing, examples, routing) could skew this outcome, and build the decision logging once, since the affected applicant, the regulator, the build team, and the control register all draw on it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **4. Define the human-review routing.** Route by confidence, reversibility, and cost of a wrong answer, and pick a placement: pre-action approval, post-action audit, or sampled review. Send a low-confidence, hard-to-reverse denial to pre-action approval. Key the rule to stakes, not volume, or a quiet queue waves a high-stakes denial through.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **5. Build the control register.** Map each FedRAMP obligation to a control, an owner, and the evidence a reviewer accepts. A control with no evidence artifact is a claim you cannot prove operated.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Strong answers are specific: they name which injection points, name the failure direction, name the routing rule variables, and name the evidence artifact. Weak answers describe the general concept without applying it to this deployment. Check each decision against the brief, the compliance framework and the high-stakes case details should show up in your answers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mark complete

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
