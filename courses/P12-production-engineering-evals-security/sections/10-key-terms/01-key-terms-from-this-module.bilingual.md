# 10.1 — Key terms from this module
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 10:** Key Terms
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`01-key-terms-from-this-module.en.md`](./01-key-terms-from-this-module.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Glossary · Key Terms · · · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Alphabetical. Click a term to expand its definition.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Agentic search

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Letting the model issue its own queries, read the results, and refine across several rounds instead of fetching a fixed set of context once. It handles multi-step questions and changing corpora at higher token and latency cost and avoids the staleness and infrastructure of a maintained index.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Eval

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A set of input cases, expected behaviors, and grades that defines what a feature must do before it ships. Running an eval produces a score on a holdout set, which turns "done" from a judgment call into a number you can track as you change the prompt, tools, or model.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Exponential backoff

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A retry strategy that waits a growing interval between attempts, up to a cap and a fixed number of tries, often with random jitter. It prevents immediate retries from deepening a rate limit, and it honors a retry-after value when the response provides one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hook-based guardrail

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A check that runs at a fixed point in the Claude Code agent lifecycle, such as PreToolUse before a tool call, and can block an action and log it. Unlike a prompt instruction, a hook is an enforced control that runs before the protected action, which is the distinction a regulated review cares about.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Integration test

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A test that exercises the seam where two components hand off, such as retrieval output passed into a model call. It catches the silent failures that unit and functional tests miss, because each component can pass alone while the handoff between them is wrong.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LLM-as-judge

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A grading method that uses a second model call with a rubric to score open-ended outputs that no code rule can check. It returns a score with reasoning, and it is only trustworthy after you calibrate it against human-labeled cases and measure agreement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Orchestrator-worker pattern

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A multi-agent shape where a lead agent plans a task, spawns subagents that work in parallel each with its own context and compiles their results. It helps on broad tasks that split into independent parts, at roughly fifteen times the token cost of a single chat in Anthropic's reported case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt injection

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An attack where instructions hidden inside content the agent fetches are treated as commands, because the model reads its whole context as one stream with no built-in boundary between trusted instructions and untrusted data. The defense is to treat fetched content as data and enforce the action boundary outside the prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Retriable versus terminal error

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The first distinction for any production failure. A retriable error, such as a rate limit or overload, is likely to succeed on a later attempt and gets backoff. A terminal error, such as a bad request, will fail again identically and should fail fast instead of wasting the retry budget.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
