# 8.2 — The agent that filled the window on session four
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production-Grade Prompting, Agents & Tool Use · **Chương 8:** Agent Memory
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-grade-prompting-agents-tool-use/486743/scorm/3k33sihfb1tww
- **Bản tiếng Anh nguyên gốc:** [`02-the-agent-that-filled-the-window-on-session-four.en.md`](./02-the-agent-that-filled-the-window-on-session-four.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Agent Memory · · · 2 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *The agent runs perfectly in development because you are running it in one long continuous session. The context window never fills, so in-context memory holds everything. But now, production runs multiple shorter sessions with more turns across more days, and the window fills at session four.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Postmortem: In-context state inflates until the window closes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> An agent was built to assist a support engineer with ongoing escalation cases. Development ran continuous sessions of 10 to 15 turns. In-context state held the full history correctly. The developer shipped without measuring token usage per session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In production, each session was shorter, but the state accumulated across sessions. By session four, the injected in-context history exceeded 40,000 tokens before the agent had processed a single tool call. Combined with the system prompt and registered tool schemas, over 45,000 tokens of the context budget were consumed before the session's first productive turn. As tool calls accumulated across the session, the remaining budget was exhausted before the agent could complete its analysis. The agent began returning incomplete results, a symptom that initially looked like a tool selection failure rather than a memory architecture problem.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The fix was a one-hour refactor to external storage: pull accumulated session history out of the live context, persist it to a database, and inject only the relevant subset at session start. The refactor under production pressure took significantly longer than it would have at design time. The storage layer, retrieval logic, and session management all needed decisions that should have been made before the first deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What to Watch Out for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Development used a single long session. Production used many short sessions with accumulated state. Those are different shapes, and in-context memory handles them differently. Measure the expected state size per session (history plus system prompt plus tool schemas) against the context limit before choosing in-context as the default.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
