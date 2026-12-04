# 4.1 — The parts an architect assembles solutions from
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Platform & Solution Design · **Chương 4:** 16 min
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-solution-design/486647/scorm/2gvs1pi0tq0sq
- **Bản tiếng Anh nguyên gốc:** [`01-the-parts-an-architect-assembles-solutions-from.en.md`](./01-the-parts-an-architect-assembles-solutions-from.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · 16 min · · · Platform Map & Primitives*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Every pattern and architecture in this course is an assembly of a small set of primitives. Name them once, here, so the later lessons become combinations of parts you already recognize.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This screen names the seven primitives, their job, and a one-line statement to teach you what each one is for. You are not choosing among them yet; you are learning what each one is for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Seven primitives, seven jobs
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Read each primitive as a single job. Rather than going deep on any one primitive, keep a wholistic view of all seven for now. A key skill as an architect is composing these primitives to develop a solution.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Click each card to flip it: the front names the primitive and its one-word job, the back gives the one-line definition.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Act

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Tools
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What lets the model take an action or fetch a result from your code, a function the model can call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Connect

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### MCP
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A protocol for exposing a set of tools so multiple Claude clients can reach the same entry points.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Isolate / parallelize

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Subagents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hand a scoped sub-task to a separate context so work runs in isolation or in parallel.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Guarantee

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Hooks
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deterministic code that fires on defined events to enforce a rule the model cannot skip.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Package a procedure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Skills
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A versioned, reusable unit (instructions plus optional scripts) that packages a repeatable procedure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Coordinate peers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Agent Teams
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Multiple agents working as coordinated peers, each owning part of a larger goal.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compose at runtime

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Dynamic Workflows
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Assemble the steps of a workflow at runtime rather than fixing them in advance.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Agent Teams (coordinated peer agents) and Dynamic Workflows (runtime composition) extend older vocabulary of single agents and fixed workflows. You will see them named in current practitioner conversations even though many existing systems predate them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why inventory them now
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The patterns taught later in this module, the augmented call, the workflow, the agent, are not abstract categories. Each pattern is a particular assembly of the seven primitives. A workflow is steps wired in your code, often using tools. An agent is the model choosing its own sequence of tool calls. A multi-agent system is an orchestrator delegating to subagents. When you reach those lessons, you will be composing primitives you have already named, not meeting them for the first time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario: A failure that came from missing shared vocabulary

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In an architecture review, someone said "we'll use an agent." Five people in the room heard five different things: one heard a single tool-using model, one heard a multi-step workflow, one heard a team of subagents, one heard Claude Code, and one heard a chatbot. The design conversation stalled for twenty minutes before anyone realized they were describing different architectures with the same word. By establishing a common understanding of the primitive vocabulary, the team can operate with clarity and efficiency.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost · Complexity · Risk

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cost:** Reaching for a heavier primitive than the job requires is paid for in latency, tokens, and operational surface area, every request. E.g., Using a team of agents when a single tool call would suffice.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Complexity:** Each primitive added to a design is a part to build, observe, and govern. The discipline is to use the fewest primitives necessary to meet the requirement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Risk:** Without a shared vocabulary, teams cannot effectively communicate because they do not agree on what the parts are.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
