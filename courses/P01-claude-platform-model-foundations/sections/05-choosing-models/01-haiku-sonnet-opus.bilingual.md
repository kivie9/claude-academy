# 5.1 — Haiku, Sonnet, Opus
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Platform & Model Foundations · **Chương 5:** Choosing Models
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`01-haiku-sonnet-opus.en.md`](./01-haiku-sonnet-opus.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Choosing Models · · · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The capability layer determines what Claude does. The model determines how well Claude does it, and at what cost in speed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Different model tiers in the Claude family span a range from efficient-and-fast to thorough-and-capable. Matching the tier to the task avoids both over-engineering routine work and under-resourcing high-stakes analysis.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Haiku
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Haiku** is the fastest and most efficient model in the Claude family. It handles structured tasks well: classification, extraction, formatting, straightforward summarization, and high-volume routine work where speed matters and the cost of an imperfect output is low. When a task runs at volume across hundreds of items in sequence, Haiku's speed advantage compounds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Sonnet
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Sonnet** is the balanced tier. It handles the full range of professional tasks with strong quality across task types: drafting, synthesis, analysis, research assistance, and document review. For most knowledge-worker work, Sonnet is the right starting point. If quality is falling short for a complex task, upgrade to Opus. If speed and volume are the primary requirements and the task is structured, then consider Haiku.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Opus
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Opus** is a higher-capability tier, offering more advanced performance than Sonnet and Haiku. Use it for tasks that require nuanced judgment, complex multi-step reasoning, ambiguous inputs that require interpretation, or any work where quality outranks speed. Client-facing deliverables, complex document analysis, strategic planning, and high-stakes synthesis across multiple sources are typical Opus candidates.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Decision logic
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> | Task profile | Model |
> | --- | --- |
> | Routine, structured extraction or classification at volume | Haiku |
> | Most professional drafting, synthesis, and analysis | Sonnet |
> | Complex judgment, high-stakes output, ambiguous or multi-layered inputs | Opus |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> On usage and cost

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Opus produces better output on complex tasks, with the tradeoff of running slower. For most knowledge work, Sonnet handles the task well. Reserve Opus for work where the quality ceiling genuinely matters. Use Haiku where volume and speed are the primary requirements and the task has clear structure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One additional dimension to keep in mind: on metered or usage-budgeted plans (including API access), this speed-versus-capability trade-off also becomes a per-call cost trade-off. A higher-capability tier such as Opus consumes more usage per call than Haiku or Sonnet, so on those plans "efficiency" means cost as well as speed. On the standard claude.ai subscription surface, treat efficiency (speed and usage headroom) as the practical proxy for cost; the selection logic above does not change.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The model picker lineup, the default model, and automatic model-switching behavior vary by plan and change over time; verify all three in the product at publish. The decision logic above applies regardless of which tiers are available to you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Please note**: as of June 2026 the shipped model family includes a fourth tier above Opus (Claude Fable 5, GA 2026-06-09), and Opus-tier latency is currently characterized as moderate rather than slow. The certification pins the three-tier Haiku/Sonnet/Opus frame, so this lesson teaches that frame; treat tier names and characteristics as a verify-at-delivery item. Not exam-relevant.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
