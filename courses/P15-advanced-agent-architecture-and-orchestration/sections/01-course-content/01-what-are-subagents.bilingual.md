# 1.1 — What are subagents?
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Advanced Agent Architecture and Orchestration · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/advanced-agent-architecture-and-orchestration/489368
- **Bản tiếng Anh nguyên gốc:** [`01-what-are-subagents.en.md`](./01-what-are-subagents.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: What are subagents?](https://www.youtube-nocookie.com/embed/jKErNxuxPXg)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Subagents are specialized assistants that Claude Code can delegate tasks to. Think of them as focused helpers: each one runs in its own conversation context window, does its work, and returns a summary to the main thread. The intermediate steps -- all the file reads, searches, and tool calls -- stay isolated and never clutter your main conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Subagents Matter
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Every time you chat with Claude Code, you're adding to the main context window. Every tool call, every file read, every search result gets stored there. That space is finite, and once it fills up, Claude starts losing track of earlier parts of the conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Subagents solve this by spinning up a separate context window. The subagent's starting context includes:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **A custom system prompt** from your configuration file that defines the subagent's role and behavior
> - **A task description** written by the parent agent based on what you asked for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The subagent then works on its own. It reads files, runs searches, edits code -- whatever it needs to do. When it's done, only a summary comes back to your main conversation. Claude Code saves the rest of the subagent's conversation in a separate transcript file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This means your main context stays clean. You get the answer without all the noise of the journey it took to find it. The tradeoff is that your main conversation doesn't see how the subagent reached its conclusions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A Practical Example
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Say you're exploring an unfamiliar codebase and you want to know which service handles refunds. Without a subagent, Claude might read 15 files, run several searches, and trace through multiple function calls. All of that fills your context window, even though you only needed one fact.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With a subagent, the experience is much cleaner. You ask the question, the Explore subagent spins up, does all that digging in its own context, and hands back a focused answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your main context window only records the question and the summary -- not the 15 files that were read along the way.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Built-in Subagents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Code ships with several built-in subagents you can use right away:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **General purpose subagent** -- for multi-step tasks that require both exploration and action
> - **Explore** -- for fast searching and navigation of codebases
> - **Plan** -- used during plan mode for research and analysis of your codebase before presenting a plan

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Custom Subagents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Beyond the built-in options, you can create your own subagents with custom system prompts and tool access. This lets you define specialized agents tailored to your workflow -- a code reviewer, a test writer, a documentation generator, or anything else you need.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key Takeaways
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Subagents give you three main benefits:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - They break work into focused pieces, letting each subagent concentrate on a specific task
> - They keep your main context window clean by isolating all the intermediate work
> - They bring back just the information you need as a concise summary

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Whether you're using the built-in subagents or creating your own, they're a practical way to get more out of longer Claude Code sessions. The less noise in your main context, the longer and more effectively you can work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
