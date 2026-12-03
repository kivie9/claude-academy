# Claude Platform 101
**Tên tiếng Việt:** *(Chưa dịch — điền tiêu đề tiếng Việt tại đây)*

- **Link khóa học gốc:** https://anthropic.skilljar.com/claude-platform-101
- **Nhóm chủ đề:** Claude API & Cloud Engineering
- **Đã tải về:** **6 chương · 14 bài học đầy đủ**
- **Theo dõi tiến độ:** [`syllabus.md`](./syllabus.md)

---

## Summary / Tóm tắt

> **EN:** This course teaches developers to build on the Claude Platform from the ground up, whether you've made a few API calls or have only used Claude through a chat window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## About this course / Giới thiệu khóa học

> **EN:** There's a wide gap between chatting with Claude in a browser tab and building Claude into something you ship. A chat answers a question and the thread ends there. An application sends Claude structured requests, hands it tools, lets it act on real systems, and runs that loop for one user or a million. The Claude Platform exists to close that gap, and it's a different skill from prompting. Getting value out of it means understanding what's in a request, how an agent decides what to do, and where the costs and limits live.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** This course teaches developers to build on the Claude Platform from the ground up, whether you've made a few API calls or have only used Claude through a chat window. We start from first principles: what an API request contains, what an agent loop is, how the context window bounds what Claude can see, and how tools and permissions decide what it can do. The techniques later in the course then land as understanding instead of a list of calls to copy.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** You'll send your first request and read the response, then choose the right model for a job (Opus, Sonnet, or Haiku) and weigh the cost-and-latency trade-off on your own examples instead of guessing. From there you'll build the agent loop by hand to see how Claude acts, observes, and decides, then collapse that hand-written loop with the SDK's Tool Runner once you understand what it does for you. You'll give Claude reach through tool use, let it reason through hard problems with extended thinking, and keep spend predictable with workspaces, limits, and the Console Workbench.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** The middle of the course extends an agent beyond your own code: Anthropic's built-in tools (web search, code execution, web fetch) that run on Anthropic's infrastructure, Skills that package a procedure once and reuse it across calls, MCP servers that connect Claude to third-party tools without writing a schema, and the context-management patterns that keep a long-running agent inside the window and affordable past turn ten.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** The final section hands work off. You'll learn when to run your own loop and when to let Anthropic run a sandboxed, managed agent for you, then build one end to end, consuming the event stream as Anthropic runs the loop and reports back. A standalone lesson shows you how to build with the API using Claude Code itself, which is also why the rest of the course matters: you need to know what good code looks like to review what an agent writes for you. Every lesson ends with a runnable demo, so you finish each one with working code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prerequisites / Yêu cầu đầu vào

> **EN:** Comfort reading and writing code in at least one language, plus basic command-line familiarity. The demos use the TypeScript SDK (@anthropic-ai/sdk) with Node and npm. You don't need to be a TypeScript expert, but you should be able to follow along and run a script. (The platform also offers a Python SDK; the course examples are in TypeScript.) You'll need an Anthropic Console account and an API key from platform.claude.com, plus a small amount of prepaid credit to run the examples. You don't need prior experience building with LLMs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Who this course is for / Đối tượng học viên

> **EN:** Developers who've used Claude in a chat window and want to build it into their own applications, whether you're adding AI features to an existing product or prototyping an agent from scratch. If you've sent a handful of API calls but stalled at "how do I make this act on its own" or "how do I connect it to my real systems," this course is the bridge from a single request to a production agent. You don't need prior agent experience; each lesson builds on the one before it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Complete Curriculum / Danh sách bài học chi tiết

### Chương 1: What is the Claude Platform? (3 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 1.1 | What is the Claude Platform? | *(Chưa dịch)* | [`Mở bài học`](./sections/01-what-is-the-claude-platform/01-what-is-the-claude-platform.bilingual.md) |
| 1.2 | Your first API call | *(Chưa dịch)* | [`Mở bài học`](./sections/01-what-is-the-claude-platform/02-your-first-api-call.bilingual.md) |
| 1.3 | Choosing the right model | *(Chưa dịch)* | [`Mở bài học`](./sections/01-what-is-the-claude-platform/03-choosing-the-right-model.bilingual.md) |

### Chương 2: Teaching your Agent (3 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 2.1 | The agent loop explained | *(Chưa dịch)* | [`Mở bài học`](./sections/02-teaching-your-agent/01-the-agent-loop-explained.bilingual.md) |
| 2.2 | What is tool use? | *(Chưa dịch)* | [`Mở bài học`](./sections/02-teaching-your-agent/02-what-is-tool-use.bilingual.md) |
| 2.3 | What is thinking? | *(Chưa dịch)* | [`Mở bài học`](./sections/02-teaching-your-agent/03-what-is-thinking.bilingual.md) |

### Chương 3: Extending your Agent (4 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 3.1 | Built-in tools | *(Chưa dịch)* | [`Mở bài học`](./sections/03-extending-your-agent/01-built-in-tools.bilingual.md) |
| 3.2 | Skills | *(Chưa dịch)* | [`Mở bài học`](./sections/03-extending-your-agent/02-skills.bilingual.md) |
| 3.3 | MCP | *(Chưa dịch)* | [`Mở bài học`](./sections/03-extending-your-agent/03-mcp.bilingual.md) |
| 3.4 | Context management | *(Chưa dịch)* | [`Mở bài học`](./sections/03-extending-your-agent/04-context-management.bilingual.md) |

### Chương 4: Managed Agents (2 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 4.1 | What are managed agents? | *(Chưa dịch)* | [`Mở bài học`](./sections/04-managed-agents/01-what-are-managed-agents.bilingual.md) |
| 4.2 | Building your first managed agent | *(Chưa dịch)* | [`Mở bài học`](./sections/04-managed-agents/02-building-your-first-managed-agent.bilingual.md) |

### Chương 5: Building with Claude Code (1 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 5.1 | Building with Claude Code | *(Chưa dịch)* | [`Mở bài học`](./sections/05-building-with-claude-code/01-building-with-claude-code.bilingual.md) |

### Chương 6: Quiz (1 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 6.1 | Claude Platform 101 Quiz | *(Chưa dịch)* | [`Mở bài học`](./sections/06-quiz/01-claude-platform-101-quiz.bilingual.md) |
