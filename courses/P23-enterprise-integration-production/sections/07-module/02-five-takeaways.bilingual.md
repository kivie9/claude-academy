# 7.2 — Five takeaways
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Enterprise Integration & Production · **Chương 7:** Module
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/enterprise-integration-production/486648/scorm/v95o12hftmxa
- **Bản tiếng Anh nguyên gốc:** [`02-five-takeaways.en.md`](./02-five-takeaways.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Recap · Module · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Key takeaways:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Evals as acceptance criteria

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write the eval suite before the production code. Keep the golden dataset current with every system change. Use the eval as the gate for every model swap or prompt revision.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> POC to production

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Estimate cost and latency at production volume before committing to architecture. Build retries, fallback chains, and circuit breakers into the initial design. Name the failure mode specific to your architecture type and document the mitigation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use-case sizing and feasibility

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run every new use case through the four AI properties before issuing a feasibility verdict. State the verdict in one of three forms: feasible as scoped, feasible with constraints, or not feasible. Document the load-bearing boundary condition for every constrained verdict.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise integration patterns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enforce identity at the server side. Pass only the minimum necessary data into the context window. Build observability instrumentation at design time, not after the first incident.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 05

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A/B testing and observability

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Identify the primary metric and the sample size before running any experiment. At scale, separate per-request observability from aggregate dashboards. Build a translation layer that maps technical metrics to the business metrics the stakeholder cares about.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Module 3 covers responsible AI, safety, and risk for Architects: guardrail design, regulated-industry considerations, and human-in-the-loop validation strategies.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Sources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Anthropic Skilljar, Building with the Claude API: eval workflow stages, model-based vs. code-based evals, cost and latency modeling, caching, tool use, streaming.
> - Anthropic Skilljar, Claude 101: model family overview, context windows, general Claude capabilities.
> - Anthropic Skilljar, Claude Code in Action: Claude Code as an integration entry point, agentic patterns in practice.
> - Anthropic Skilljar, AI Capabilities and Limitations: four AI properties framework, foundational concepts.
> - [platform.claude.com/docs](https://platform.claude.com/docs): models overview page (capability and context-window figures), pricing page (per-token price points for cost modeling), and prompt caching page (caching mechanics and consistency risk guidance).
> - Anthropic, Building Effective Agents: workflow and agent design patterns; when to use agents vs. simpler architectures.
> - Anthropic Cookbook: failure-mode candidates and worked patterns.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
