# 2.3 — Checkpoint 1: assemble the settings file and place the human gate
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 2:** Permission Modes & Human Gates
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`03-checkpoint-1-assemble-the-settings-file-and-place-the-human-gate.en.md`](./03-checkpoint-1-assemble-the-settings-file-and-place-the-human-gate.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Permission Modes & Human Gates · · · 4 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. You are configuring Claude Code for a trusted local refactor of the payments module.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The refactor should auto-approve file edits but must never run destructive shell commands, and the file `.env.production` must never be readable by the agent. Below are settings.json pieces.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Part 1: Select the setting.json pieces that assemble the correct configuration
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Select two pieces.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ✓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Piece A.** `{ "permissions": { "defaultMode": "default"} }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ✓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Piece B.** `{ "permissions": { "defaultMode": "bypassPermissions" } }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ✓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Piece C.** `{ "permissions": { "allow": ["Bash(npm run:*)"], "deny": ["Bash(rm:*)", "Bash(git push:*)"] } }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ✓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Piece D.** `{ "permissions": { "deny": ["Read(.env.production)"] } }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ✓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Piece E.** `{ "permissions": { "allow": ["Bash(*)", "Edit(*)"] } }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Part 2
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Your settings allow the agent to edit files automatically. During the refactor the agent proposes a change to a deployment configuration file that several production services read. Where should a human gate sit for that one action? Choose the single best answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> aNowhere: the settings already auto-approve edits, so let it run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> bA human reviews and approves the change to the deployment configuration file before the write executes, because a wrong value there is hard to undo and reaches systems outside the file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> cAdd bypassPermissions so the agent never pauses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> dReview the change only after the write, during the next pull request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
