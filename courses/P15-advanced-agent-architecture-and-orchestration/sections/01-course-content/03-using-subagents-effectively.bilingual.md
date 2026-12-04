# 1.3 — Using subagents effectively
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Advanced Agent Architecture and Orchestration · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/advanced-agent-architecture-and-orchestration/489370
- **Bản tiếng Anh nguyên gốc:** [`03-using-subagents-effectively.en.md`](./03-using-subagents-effectively.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Using subagents effectively](https://www.youtube-nocookie.com/embed/n5LoKZ8Oa-A)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You know how to create subagents and design them well. Now the question is: when do they actually help, and when do they get in the way? The difference comes down to one thing -- whether the intermediate work matters to your main thread.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When subagents shine
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Subagents work best when the exploration is separate from the execution. If each step in a task depends on what the previous step discovered, you want that work in your main thread. But if you just need an answer and don't care about the journey, delegate it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Subagents excel at tasks where:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You need a result, not a play-by-play of how it was found
> - The exploratory work would clutter your main thread's context
> - The task benefits from a fresh perspective or a custom system prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Research tasks
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Research is the classic subagent use case. Consider investigating how authentication works in an unfamiliar codebase. Your main thread needs to know *where* the JWT is validated, but it doesn't need to see every file that was searched along the way.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A research subagent can read dozens of files, trace through function calls, and explore different code paths. All that exploration stays in the subagent's context. Your main thread receives a clean summary like:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
JWT validation happens in middleware/auth.js line 42,
called from the Express router in route/api.js
```

> **EN:**
> The subagent did the heavy lifting. Your main thread gets exactly what it needs to move forward.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Code Reviews
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude reviews code more effectively when the code is presented as being authored by someone else. If you built a feature over many turns with your main thread, asking that same thread to review it often produces weak feedback. Claude was involved in creating it, so it has trouble seeing it with fresh eyes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A reviewer subagent sees the changes in a separate context. It runs `git diff`, reads the modified files, and applies its specialized review criteria without the history of how the code was written. This separation also lets you encode project-specific review standards in the subagent's system prompt, ensuring consistent review criteria across the team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Custom System Prompts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Code's default system prompt emphasizes concise, code-focused responses. That works great for coding, but not for everything.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here are two cases where a custom system prompt makes the subagent genuinely better than the main thread:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Copywriting subagent** -- Give it instructions about tone, audience, and style. Claude Code's default prompt tends toward concise technical writing, which really isn't what you want for a landing page or email campaign. A copywriting subagent can have completely different instructions about voice and structure.
> - **Styling subagent** -- Tell it in its system prompt to read your design system files first, so it knows your color variables, spacing conventions, and component patterns before it starts writing any CSS.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When Subagents Hurt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The overhead of launching a subagent -- hiding its work from the main thread and compressing its findings into a summary -- only makes sense when the subagent does something the main thread can't. There are three common anti-patterns to watch out for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Expert Claims
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Subagents that claim expertise rarely help. Prompts like "you are a Python expert" or "you are a Kubernetes specialist" add no value because Claude already has that knowledge. There's nothing a so-called expert subagent can do that your main thread can't do directly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Sequential Pipelines
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Sequential subagent pipelines create problems. Consider a three-agent flow: one to reproduce a bug, one to debug it, and one to fix it. Pipelines work when tasks are truly independent. They fail when each step depends on discoveries from the previous step -- and bug fixing almost always does. Information gets lost in the handoff between agents.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Test Runners
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Test runner subagents tend to hide information you need. When tests fail, you want the full output to diagnose issues. A subagent that returns "tests failed" forces you to create additional debug scripts to get details that would have been visible in direct output. Testing has shown that the test runner pattern performed worst among all configurations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Decision Rule
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you're deciding whether to use a subagent, ask yourself one question: **does the intermediate work matter?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If the answer is no -- you just need the final result -- delegate it to a subagent. If the answer is yes -- you need to see and react to what's happening along the way -- keep it in your main thread.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use subagents for:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Research and exploration
> - Code reviews
> - Tasks that need a custom system prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Avoid subagents for:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - "Expert" personas that don't add real capability
> - Multi-step pipelines where each step depends on the last
> - Running tests where you need full output for debugging

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
