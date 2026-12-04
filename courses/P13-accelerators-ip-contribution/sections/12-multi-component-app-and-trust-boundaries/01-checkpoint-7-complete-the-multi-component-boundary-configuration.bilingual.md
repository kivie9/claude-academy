# 12.1 — Checkpoint 7: Complete the multi-component boundary configuration
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 12:** Multi-component app and trust boundaries
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`01-checkpoint-7-complete-the-multi-component-boundary-configuration.en.md`](./01-checkpoint-7-complete-the-multi-component-boundary-configuration.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Multi-component app and trust boundaries · · · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. The multi-component app below is wired, with two blanks left. Drag the correct control onto the seam that receives untrusted fetched content and drag the correct identity scope onto the most privileged component.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The partial app

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# components wired: API -> Claude Code task -> MCP server fetched = code_task.run(fetch_url=customer_page) # BLANK 1: control on the seam receiving untrusted fetched content next_call(input=drop here(fetched)) # MCP server reaches the customer system (most privileged component) mcp_server = MCPServer( system=customer_db, scope=drop here, # BLANK 2: identity scope )
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Drag tokens (shared bank, two are distractors)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> treat_as_dataleast_privilege_read_onlyrun_as_instructionsfull_access

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
