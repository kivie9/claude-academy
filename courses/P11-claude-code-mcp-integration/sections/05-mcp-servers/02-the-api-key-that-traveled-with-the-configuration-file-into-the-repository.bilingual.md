# 5.2 — The API key that traveled with the configuration file into the repository
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 5:** MCP Servers
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`02-the-api-key-that-traveled-with-the-configuration-file-into-the-repository.en.md`](./02-the-api-key-that-traveled-with-the-configuration-file-into-the-repository.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · MCP Servers · · · 4 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The server was working, the team needed a shared setup, and cleaning up the authentication method felt like something you could do after the handoff. That shortcut turned a temporary hardcoded API key into a shared credential exposure the moment the configuration file was committed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What happened
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A developer connected to a data warehouse MCP server using a service account API key. To get the server working quickly during setup, the key was placed directly in the `.mcp.json` configuration file. The plan was to move it to an environment variable before sharing the setup with the team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The developer committed the `.mcp.json` to the project repository so teammates could connect to the same server by cloning the repo, and the key committed along with it. Within 48 hours, three teammates had cloned the repository, and a CI pipeline had triggered a fresh clone. The key was now in four places: the local machine, the repository history, the three teammate machines, and the CI runner’s file system.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After realizing this, the developer moved the key to an environment variable, updated the `.mcp.json`, and committed the corrected file. But the key was still in the commit history, and the service account had to be rotated. The rotation broke two external services that had been configured with the same key, and this took three hours of work to fix.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The corrected `.mcp.json` uses an environment variable reference instead of an inline value:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before (do not use)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> { "type": "http", "url": "https://warehouse.internal/mcp", "headers": { "Authorization": "Bearer sk-abc123..." .............inline credential } }

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After (correct)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> { "type": "http", "url": "https://warehouse.internal/mcp", "headers": { "Authorization": "Bearer ${WAREHOUSE_MCP_TOKEN}" ............env variable reference } }

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What to Watch Out for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> API keys committed to a configuration file are committed to repository history. Overwriting the file in a later commit does not remove the key from history; it only removes it from the current version. Any credential written inline in a committed file must be treated as compromised and rotated. The correct pattern is to put the value in an environment variable and reference the variable in the configuration file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To prevent the agent from writing credential values directly to committed files, use two layers. First, add a convention instruction to CLAUDE.md stating that credential values must never be written inline to .mcp.json. This signals the rule to the model during each session. Second, back that instruction with a PreToolUse hook that inspects write and edit operations against .mcp.json for patterns that look like inline credential values and exits with code to block the operation if one is detected. The CLAUDE.md instruction communicates the intent; the hook enforces it deterministically regardless of what the model decides to do. This is the same hook-versus-instruction distinction covered in the durable project context section: an instruction in CLAUDE.md can be followed inconsistently when the file grows or context shifts, and a hook fires at every relevant tool call without exception.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
