# 4.4 — Checkpoint 4: fix the broken plugin definition
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 4:** Packaging Workflows
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`04-checkpoint-4-fix-the-broken-plugin-definition.en.md`](./04-checkpoint-4-fix-the-broken-plugin-definition.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Packaging Workflows · · · 4 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. The following SKILL.md works on the author’s machine but will fail when a teammate clones the project and installs the plugin.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select the single defect, then select the correct fix.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> --- name: deploy-validate description: Validates a deployment configuration before release. --- ## Steps 1. Run the validation script: /Users/alexmorgan/projects/deploy-utils/validate.sh absolute path 2. If the script exits with a non-zero code, report the error to the developer. 3. If validation passes, confirm the deployment configuration is safe to proceed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Part 1 · Which is the defect?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> AThe skill name does not match the plugin name.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> BThe description is too short for the model to match.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CThe absolute path /Users/alexmorgan/projects/deploy-utils/validate.sh in step 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> DStep 2 should report to the user, not the developer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Part 2 · Which is the correct fix?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> AReplace the path with another absolute path that points to a shared network drive.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> BReplace the path with a home-directory shortcut: ~/projects/deploy-utils/validate.sh.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CReference the script from the project root using CLAUDE_PROJECT_DIR, so it resolves no matter where the project is cloned.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> DRemove step 1 so the skill no longer calls an external script.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
