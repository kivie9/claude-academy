# 11.2 — Glossary
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production-Grade Prompting, Agents & Tool Use · **Chương 11:** Module Wrap-up
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-grade-prompting-agents-tool-use/486743/scorm/3k33sihfb1tww
- **Bản tiếng Anh nguyên gốc:** [`02-glossary.en.md`](./02-glossary.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> GlossaryKey Terms·3 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Key terms from this module
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Alphabetical. Click a term to expand its definition.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Claude Agent SDK
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A managed agent runtime distributed as @anthropic-ai/claude-agent-sdk (Typescript) / claude-agent-sdk (Python). It gives a partner programmatic access to the same agent loop that powers Claude Code: iteration, tool execution, observation, termination, so the partner can embed an agent inside their own product instead of running Claude Code in a terminal. Distinct from the Anthropic SDK, which is a thin convenience wrapper over the API and does not run an agent loop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Context Window
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The total number of tokens a model can process in a single request, including the system prompt, conversation history, tool definitions, tool results, and the model's own output. When the running total reaches the limit, earlier content must be removed or summarized before new content can be added.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Function signature
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Function signature is a programming term that means the declaration of a function: its name plus the list of parameters it accepts, including their names, types, and any default values.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### HITL
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Human-in-the-loop refers to inserting a human review or approval step into an automated process before consequential action is taken.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Refactor
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Refactor refers to changing the internal structure of code without changing what it does from the outside. You reorganize, rename, or rewrite the implementation to make it cleaner, faster, easier to test, or easier to extend, but the behavior the rest of the system sees stays the same.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### SOC 2
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Service Organization Control 2 is an audit framework developed by the American Institute of Certified Public Accountants (AICPA) for evaluating how a service organization handles customer data. It is the standard most commonly cited when a SaaS vendor or cloud service provider is asked to demonstrate that their security practices meet a recognized bar.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### State
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> State is the information an agent carries between turns: the conversation so far, what the user asked for, results from earlier tool calls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Stop_reason
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A field in the API response that tells your code why the model stopped generating. The two values most relevant to agentic loops are end_turn, which means Claude has finished and is not requesting any further action, and tool_use, which means Claude has issued one or more tool_use blocks and is waiting for results before continuing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Subagent
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A separate agent instance spun up by an orchestrating agent to handle a discrete subtask. Subagents do not inherit conversation history, skills, or context from the parent session, each starts clean and must be configured explicitly with the instructions and tools it needs. Results are returned to the orchestrator, which incorporates them into the broader task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Token
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The unit Claude uses to measure and process text. The characters-per-token average depends on the tokenizer of the model at hand and differs between model generations. Treat any chars-per-token rule of thumb as model-dependent and confirm current tokenizer behavior at build time. Tokens are consumed by everything in the context window: prompts, responses, tool schemas, and tool results. They are the basis for both pricing and context budget calculations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tool_use_block
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A content block returned by the assistant when Claude wants to call a function. Contains the tool name, a unique ID, and the input arguments Claude wants passed to your code. Every tool_use block must be answered by a matching tool_result block in the immediately following user turn, with the same ID preserved exactly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
