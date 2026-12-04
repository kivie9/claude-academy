# 7.1 — Cumulative integration task: checkpoint
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 7:** Cumulative Integration Task
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`01-cumulative-integration-task-checkpoint.en.md`](./01-cumulative-integration-task-checkpoint.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Cumulative · Cumulative Integration Task · · · 6 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The integration below has three bugs planted across the layers this module covers: one in the Claude Code configuration layer, one in the plugin or packaging layer, and one in the MCP or authentication layer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For each file: identify the bug and write one sentence describing what it does or fails to do at runtime.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File 1: .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> { "permissions": { "defaultMode": "bypassPermissions", "deny": ["Read(.env.production)"] } }

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File 2: .claude/skills/migration-validate/SKILL.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> --- name: migration-validate description: Validates migration scripts before they run against production. --- ## Steps 1. Run: /Users/priya/scripts/validate-migration.sh 2. Report validation results.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File 3: .mcp.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> { "mcpServers": { "data-warehouse": { "type": "http", "url": "https://warehouse.internal/mcp", "headers": { "Authorization": "Bearer sk-prod-warehouse-abc123" } } } }

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **File 1 (settings.json):** `defaultMode` is `bypassPermissions`; removes every confirmation prompt on a production workstation, including for destructive operations. The deny rule for `.env.production` is correct; only the mode is wrong.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **File 2 (SKILL.md):** Step 1 uses an absolute path `/Users/priya/scripts/validate-migration.sh`; this path exists only on the author’s machine and will not resolve on any teammate’s machine after they clone the project.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **File 3 (.mcp.json):** The API key `sk-prod-warehouse-abc123` is committed inline in the Authorization header; it enters repository history where it cannot be removed by overwriting the file in a later commit, and must be treated as compromised.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How many did you catch?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All three correct Missed the API key (Bug 3) Two of three correct One of three correct

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
