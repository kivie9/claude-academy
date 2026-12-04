# 4.2 — Checkpoint 3: place the skill in the right runtime
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 4:** Packaging Workflows
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`02-checkpoint-3-place-the-skill-in-the-right-runtime.en.md`](./02-checkpoint-3-place-the-skill-in-the-right-runtime.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Checkpoint · Packaging Workflows · · · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. Three teams want to reuse the same review-checklist skill in different places.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For each, match what must be configured for the skill to load and run. Note: the source presents four runtime situations. All four are included here so the match stays complete.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer wants the skill to load when they ask for a review in the Claude Code terminal.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Place SKILL.md in .claude/skills with a description that matches review requests.Send the code-execution and skills beta headers and write the skill so its steps do not depend on local files or local tools.Enable filesystem sources by setting settingSources explicitly so the agent loads skills from the project. Do not rely on a default, and confirm current default behavior against the Agent SDK reference at build time.Define the agent as an API resource that lists the skill and set the managed-agents-2026-04-01 beta header on the calls. Write the skill so its steps do not depend on local files, because it will run in Anthropic’s sandbox.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A service calls the Messages API and wants the skill to run as part of the request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Place SKILL.md in .claude/skills with a description that matches review requests.Send the code-execution and skills beta headers and write the skill so its steps do not depend on local files or local tools.Enable filesystem sources by setting settingSources explicitly so the agent loads skills from the project. Do not rely on a default, and confirm current default behavior against the Agent SDK reference at build time.Define the agent as an API resource that lists the skill and set the managed-agents-2026-04-01 beta header on the calls. Write the skill so its steps do not depend on local files, because it will run in Anthropic’s sandbox.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A scheduled headless job uses Agent SDK and expects the skill from the repo to load.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Place SKILL.md in .claude/skills with a description that matches review requests.Send the code-execution and skills beta headers and write the skill so its steps do not depend on local files or local tools.Enable filesystem sources by setting settingSources explicitly so the agent loads skills from the project. Do not rely on a default, and confirm current default behavior against the Agent SDK reference at build time.Define the agent as an API resource that lists the skill and set the managed-agents-2026-04-01 beta header on the calls. Write the skill so its steps do not depend on local files, because it will run in Anthropic’s sandbox.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A product team wants the same review-checklist skill to run inside a long-running agent that Anthropic hosts, reachable by an agent ID across sessions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Place SKILL.md in .claude/skills with a description that matches review requests.Send the code-execution and skills beta headers and write the skill so its steps do not depend on local files or local tools.Enable filesystem sources by setting settingSources explicitly so the agent loads skills from the project. Do not rely on a default, and confirm current default behavior against the Agent SDK reference at build time.Define the agent as an API resource that lists the skill and set the managed-agents-2026-04-01 beta header on the calls. Write the skill so its steps do not depend on local files, because it will run in Anthropic’s sandbox.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Submit Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
