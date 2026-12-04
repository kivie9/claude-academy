# 5.1 — Delegation Mapping: Redesigning Workflows with Claude Inside
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Workflow Integration & Solution Design · **Chương 5:** Delegation Mapping
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/workflow-integration-solution-design/486638/scorm/3d1npd3vxzw4l
- **Bản tiếng Anh nguyên gốc:** [`01-delegation-mapping-redesigning-workflows-with-claude-inside.en.md`](./01-delegation-mapping-redesigning-workflows-with-claude-inside.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Delegation Mapping · · · 12 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is the core skill of the module. Before you redesign a workflow around Claude, map it step by step and decide, for each step, who owns it: AI, a human, or both together.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The mapping is judged on three criteria, and getting it right determines whether the workflow compounds value or quietly accumulates risk.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three steps, three criteria
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> For each step in a workflow, classify it as AI-appropriate, human-retained, or collaborative, judged against:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Criterion

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Reversibility
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Can the step be undone if Claude gets it wrong? Reversible steps tolerate more delegation; irreversible ones demand human involvement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Criterion

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Stakes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What is the cost of an error at this step? High-cost steps stay human-owned or human-reviewed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Criterion

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Accountability
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Who is answerable for this step's outcome? Accountability does not delegate, even when the drafting does.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Building the redesign
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once mapped, embed the right feature at each AI step: a Skill for repeatable procedure steps, code execution for data steps. Consistency from a configured Skill beats heroic prompting that depends on remembering the right wording every time. The human-retained steps become explicit review gates, not afterthoughts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Contract review is a common first-win workflow for business teams, so it is worth mapping fully.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two worked maps, same criteria
*(VI: Chưa dịch tiêu đề)*

### Tab: Contract review
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> | Workflow step | Delegation | Why |
> | --- | --- | --- |
> | Extract clauses from the contract | AI-appropriate | Reversible, low stakes, mechanical |
> | Flag departures from the company playbook | AI-appropriate | Reversible; a Skill carries the playbook rules |
> | Draft the redline and rationale | Collaborative | AI drafts, human judges each edit |
> | Approve or reject each change | Human-retained | High stakes, accountability does not delegate |
> | Compute financial exposure of a penalty clause | AI-appropriate (code execution) | Numeric; must be computed, not estimated |
> | Sign and send | Human-retained | Irreversible, external, legally binding |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Note that the AI does real work here, including the redline draft, not just a summary. The human owns the decisions and the irreversible steps. That split is the redesign.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: Onboarding documents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The same three criteria produce a very different outcome when stakes and reversibility change. A People team generates offer letters and onboarding packets from templates.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Workflow step | Delegation | Why |
> | --- | --- | --- |
> | Pull new-hire details from the HRIS export | AI-appropriate (code execution) | Mechanical, reversible, must be exact |
> | Draft the offer letter from the approved template | AI-appropriate | Reversible draft; a Skill carries the template |
> | Personalize the welcome note | Collaborative | AI drafts, hiring manager adds the human voice |
> | Confirm compensation figures match the approved req | Human-retained | High stakes, accountability does not delegate |
> | Send the signed offer | Human-retained | Irreversible, legally binding |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Notice the pattern is identical to contract review even though the work is unrelated: mechanical and draft steps delegate, the figure-confirmation and the irreversible action are human-retained. The criteria decide the split.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Recognizing over-delegation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> It is an incorrect approach to give AI more than the risk profile justifies: letting Claude approve clauses, or send the contract, because it drafted them well. Drafting quality is not a license to delegate the decision. When the map gives an irreversible or high-accountability step to AI, that is over-delegation, and it is exactly where the second team in the introduction went wrong.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Common mapping errors
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Halo delegation.** A step gets handed to AI because the previous step went well. Each step is judged on its own.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Collapsing collaborative into automate.** "AI drafts, human reviews" quietly becomes "AI drafts" when the review gate is never actually staffed. A collaborative step with no real reviewer is an automated step.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Mapping the tool, as opposed to the work.** Teams sometimes map around the features they like (a Skill they built) rather than the actual workflow steps. Map the work first, then adjust the features.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
