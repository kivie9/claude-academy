# 3.3 — Checkpoint 2: drag the correct value
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 3:** Durable Project Context
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`03-checkpoint-2-drag-the-correct-value.en.md`](./03-checkpoint-2-drag-the-correct-value.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Durable Project Context · · · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. You are setting up a hook that enforces a path restriction, and the configuration below has two blanks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select the correct one: the lifecycle event that runs before a tool call executes, and the command the hook runs to block reads of `.env.production`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> { "hooks": { "________": [ { "matcher": "Read", "hooks": [{ "type": "command", "command": "________" }] } ] } }

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Blank 1: the lifecycle event

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> PreToolUse

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> PostToolUse

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> UserPromptSubmit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SessionStart

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Blank 2: the command

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A script that reads the tool call from stdin, checks the file path, and exits with code 2 when the path is .env.production (writing the reason to stderr).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A script that logs the tool call to an audit file and exits 0.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A script that prints a warning and exits 0 unconditionally.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
