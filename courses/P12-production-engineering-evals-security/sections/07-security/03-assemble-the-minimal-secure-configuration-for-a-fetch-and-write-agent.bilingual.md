# 7.3 — Assemble the minimal secure configuration for a fetch-and-write agent
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Engineering, Evals & Security · **Chương 7:** Security
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46
- **Bản tiếng Anh nguyên gốc:** [`03-assemble-the-minimal-secure-configuration-for-a-fetch-and-write-agent.en.md`](./03-assemble-the-minimal-secure-configuration-for-a-fetch-and-write-agent.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Security · · · 10 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The scenario is an agent that fetches untrusted web content and writes to a single protected path while acting under a scoped identity. Assemble the minimal configuration for this agent. Write the four controls it must include and explain in one sentence what each one enforces. Leave out anything that does not belong.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Piece 1 · hook on a lifecycle event

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> on: PreToolUse # runs before the tool executes if tool == "write_file" and not path.startswith("/workspace/output"): deny("write outside permitted path") # returns permissionDecision: "deny"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Piece 2 · deny rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> deny_paths: ["/etc", "/secrets", "~/.aws"] # explicit filesystem denies

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Piece 3 · secret reference

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> api_key: os.environ["SERVICE_API_KEY"] # not committed config

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Piece 4 · audit-log line

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> log_audit(action, path, result) # on every privileged action

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compare with model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
