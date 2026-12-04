# 6.3 — Checkpoint 6: diagnose the authentication failure from a trace
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 6:** Enterprise Integration
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`03-checkpoint-6-diagnose-the-authentication-failure-from-a-trace.en.md`](./03-checkpoint-6-diagnose-the-authentication-failure-from-a-trace.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Enterprise Integration · · · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now: read the connection trace below.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Name the authentication failure mechanism, then select the correct targeted fix from three options.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Connection trace

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> [MCP Client] Connecting to https://data-api.internal/mcp ... [MCP Client] GET /auth/token, 401 Unauthorized [MCP Client] Reading credential from: /home/jenkins/.config/mcp-credentials.json [MCP Client] Credential value: WAREHOUSE_TOKEN= sk-****[redacted] [MCP Client] Retrying with credential, 401 Unauthorized [MCP Client] Connection failed after 3 attempts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> AFix A: Rotate the API key and update /home/jenkins/.config/mcp-credentials.json with the new value.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> BFix B: Rotate the rejected key, then move the credential out of the file and inject it as an environment variable in the CI pipeline runner configuration. Update the MCP configuration to reference the variable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CFix C: Switch from API key authentication to OAuth for this service.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
