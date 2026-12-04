# 7.2 — Cumulative integration task: assembly
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 7:** Cumulative Integration Task
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`02-cumulative-integration-task-assembly.en.md`](./02-cumulative-integration-task-assembly.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Cumulative · Cumulative Integration Task · · · 6 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Now write the corrected version of all three files.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Produce the complete corrected content for settings.json, SKILL.md, and .mcp.json.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File 1: settings.json (corrected)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> { "permissions": { "defaultMode": "acceptEdits", "deny": ["Read(.env.production)"] } }

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File 2: SKILL.md (corrected)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> --- name: migration-validate description: Validates migration scripts before they run against production. --- ## Steps 1. Run: $CLAUDE_PROJECT_DIR/scripts/validate-migration.sh 2. Report validation results.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File 3: .mcp.json (corrected)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> { "mcpServers": { "data-warehouse": { "type": "http", "url": "https://warehouse.internal/mcp", "headers": { "Authorization": "Bearer ${WAREHOUSE_MCP_TOKEN}" } } } }

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> settings.json sets `defaultMode` to `acceptEdits` inside `permissions`; auto-approves file edits and common filesystem commands but gates destructive shell commands, the right tradeoff for a production migration workstation. The skill uses `$CLAUDE_PROJECT_DIR` so the path resolves from the project root on any machine after cloning. The MCP configuration references the credential as an environment variable so it is never committed to repository history.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How did your assembly compare?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Correct assembly Missing permission fix Missing path fix Missing secret fix

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
