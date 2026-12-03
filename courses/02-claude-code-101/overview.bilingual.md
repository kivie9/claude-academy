# Claude Code 101
**Tên tiếng Việt:** *(Chưa dịch — điền tiêu đề tiếng Việt tại đây)*

- **Link khóa học gốc:** https://anthropic.skilljar.com/claude-code-101
- **Nhóm chủ đề:** Claude Code & Agents
- **Đã tải về:** **5 chương · 13 bài học đầy đủ**
- **Theo dõi tiến độ:** [`syllabus.md`](./syllabus.md)

---

## Summary / Tóm tắt

> **EN:** Learn how to use Claude Code effectively in your daily development workflow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## About this course / Giới thiệu khóa học

> **EN:** AI coding agents are changing what it means to write software. Tasks that used to take an afternoon — tracing a bug across a large codebase, scaffolding a new service, reviewing a stack of pull requests — can now happen in a single focused session, with an agent that reads your code, runs your commands, and edits files alongside you. But getting real value from an agent requires more than installing it and typing a request. It requires understanding how the agent thinks, what context it has access to, and how to steer it when it heads in the wrong direction.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** This course teaches developers how to use Claude Code effectively, whether you're new to software engineering or an experienced engineer who hasn't yet worked with AI coding agents. We start from first principles — what an agentic loop actually is, how the context window shapes what Claude can see, how tools and permissions determine what it can do — so that the techniques later in the course make sense rather than feeling like a list of tricks to memorize.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** You'll learn how to install Claude Code across multiple environments (terminal, VS Code, JetBrains, Claude Desktop, and the web), and how to write prompts that get good results on the first try using approval mode, auto-accept, and Plan Mode. The core of the course is the Explore → Plan → Code → Commit workflow: a repeatable rhythm for breaking down a task, letting Claude propose an approach, reviewing the work as it happens, and landing it cleanly. We also cover code review with Claude Code and the context-management commands (/compact, /clear, /context) that keep long sessions productive.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** The final section is about making Claude Code your own. You'll write a CLAUDE.md file so Claude remembers your project's conventions across sessions, build custom subagents and skills for tasks you repeat often, connect external systems through MCP servers, and write hooks that add deterministic guardrails around what Claude is allowed to do. By the end, you'll have a setup tailored to how you actually work — not a generic install.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prerequisites / Yêu cầu đầu vào

> **EN:** Basic familiarity with a code editor and the command line. You'll also need a Claude account (Pro, Max, or Enterprise) or an API key. No prior experience with AI tools is assumed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Who this course is for / Đối tượng học viên

> **EN:** New developers entering software engineering who want AI-assisted workflows from the start, and experienced engineers curious about coding agents but who haven't taken the plunge yet. If you've tried a coding assistant before and found the results underwhelming, this course is designed to show you what changes when you work with an agent rather than against it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Complete Curriculum / Danh sách bài học chi tiết

### Chương 1: What is Claude Code? (2 bài)
**Tên chương (VI):** *(Chưa dịch)*

> **EN:** Before you write your first prompt, it helps to know what's actually happening when Claude Code runs. This section explains what separates an AI coding agent from a chat-based assistant, then walks through the agentic loop — gather context, take action, verify results — and the tools and permissions that govern each step. You'll come away with a mental model that makes everything in the rest of the course click.

**VI:** *(Nhập bản dịch mô tả chương tại đây)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 1.1 | What is Claude Code? | *(Chưa dịch)* | [`Mở bài học`](./sections/01-what-is-claude-code/01-what-is-claude-code.bilingual.md) |
| 1.2 | How Claude Code works | *(Chưa dịch)* | [`Mở bài học`](./sections/01-what-is-claude-code/02-how-claude-code-works.bilingual.md) |

### Chương 2: Your first prompt (2 bài)
**Tên chương (VI):** *(Chưa dịch)*

> **EN:** Get Claude Code running wherever you already work — in the terminal, inside VS Code or JetBrains, in Claude Desktop, or on the web. Then write your first prompt and see how approval mode, auto-accept, and Plan Mode change the way Claude responds, so you can pick the right level of oversight for the task in front of you.

**VI:** *(Nhập bản dịch mô tả chương tại đây)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 2.1 | Installing Claude Code | *(Chưa dịch)* | [`Mở bài học`](./sections/02-your-first-prompt/01-installing-claude-code.bilingual.md) |
| 2.2 | Your first prompt | *(Chưa dịch)* | [`Mở bài học`](./sections/02-your-first-prompt/02-your-first-prompt.bilingual.md) |

### Chương 3: Daily workflows (3 bài)
**Tên chương (VI):** *(Chưa dịch)*

> **EN:** This is where Claude Code becomes part of how you ship. Learn the Explore → Plan → Code → Commit rhythm for tackling real tasks, use the context-management commands to keep long sessions fast and focused, and put Claude to work reviewing code — your own and your teammates' — before it lands.

**VI:** *(Nhập bản dịch mô tả chương tại đây)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 3.1 | The explore → plan → code → commit workflow | *(Chưa dịch)* | [`Mở bài học`](./sections/03-daily-workflows/01-the-explore-plan-code-commit-workflow.bilingual.md) |
| 3.2 | Context management | *(Chưa dịch)* | [`Mở bài học`](./sections/03-daily-workflows/02-context-management.bilingual.md) |
| 3.3 | Code review | *(Chưa dịch)* | [`Mở bài học`](./sections/03-daily-workflows/03-code-review.bilingual.md) |

### Chương 4: Customizing Claude Code (5 bài)
**Tên chương (VI):** *(Chưa dịch)*

> **EN:** Out of the box, Claude Code is general-purpose. This section shows you how to make it yours: write a CLAUDE.md file so it remembers your project's conventions, build subagents and skills for the workflows you repeat, wire in external systems through MCP servers, and add hooks for deterministic guardrails. By the end you'll have a setup tuned to the way your team actually works.

**VI:** *(Nhập bản dịch mô tả chương tại đây)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 4.1 | The CLAUDE.md file | *(Chưa dịch)* | [`Mở bài học`](./sections/04-customizing-claude-code/01-the-claude-md-file.bilingual.md) |
| 4.2 | Subagents | *(Chưa dịch)* | [`Mở bài học`](./sections/04-customizing-claude-code/02-subagents.bilingual.md) |
| 4.3 | Skills | *(Chưa dịch)* | [`Mở bài học`](./sections/04-customizing-claude-code/03-skills.bilingual.md) |
| 4.4 | MCP | *(Chưa dịch)* | [`Mở bài học`](./sections/04-customizing-claude-code/04-mcp.bilingual.md) |
| 4.5 | Hooks | *(Chưa dịch)* | [`Mở bài học`](./sections/04-customizing-claude-code/05-hooks.bilingual.md) |

### Chương 5: Quiz (1 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 5.1 | Course quiz | *(Chưa dịch)* | [`Mở bài học`](./sections/05-quiz/01-course-quiz.bilingual.md) |
