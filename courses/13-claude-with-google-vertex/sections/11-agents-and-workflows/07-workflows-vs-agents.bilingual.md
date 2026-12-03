# 11.7 — Workflows vs agents
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289245
- **Bản tiếng Anh nguyên gốc:** [`07-workflows-vs-agents.en.md`](./07-workflows-vs-agents.en.md)
- **Video bài giảng:** Video Player - 11 - 007 - Workflows vs Agents.mp4
- **File phụ đề (.srt):** [`11-07-workflows-vs-agents.en.srt`](../../transcripts/11-07-workflows-vs-agents.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI-powered applications, you'll need to choose between two main architectural patterns: workflows and agents. Each has distinct advantages and trade-offs that make them suitable for different scenarios.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Workflows
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Workflows are a predefined series of calls to Claude designed to solve a known problem or set of problems. Think of them as a recipe - you know exactly what ingredients you need and what steps to follow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You'll want to use workflows when you can picture the flow of steps ahead of time. The key insight is breaking down a big task into much smaller, more specific subtasks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Benefits of Workflows
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Claude can focus on one subtask at a time, generally leading to higher accuracy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Far easier to evaluate and test, since you know each exact step

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - More predictable and reliable execution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Downsides of Workflows
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Far less flexible - dedicated to solving specific types of tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Generally more constrained user experience - you need to know the exact inputs to the flow

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Agents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> With agents, Claude is given a set of basic tools and we expect it to formulate a plan to use these tools to complete a task. Instead of following a predetermined path, Claude creatively figures out how to handle challenges.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Benefits of Agents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Allow for more flexible user experience

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Far more flexible task completion - Claude can combine tools in unexpected ways to complete a wide variety of tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Can create their own inputs based on user queries and ask for more input when needed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Downsides of Agents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Lower successful task completion rate compared to workflows

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - More challenging to instrument, test, and evaluate since you often don't know what series of steps the agent will execute

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Choosing the Right Approach
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> While agents are really interesting from a technical perspective, remember that your primary goal as an engineer is to solve problems reliably. Users probably don't care that you've built a fancy agent - they want a product that works 100% of the time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The general recommendation is to always focus on implementing workflows where possible, and only resort to agents when they are truly required. Workflows give you the predictability and reliability that most production applications need, while agents provide flexibility for scenarios where the exact solution path can't be predetermined.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's wrap up by comparing and contrasting some different aspects of workflows and agents. First, recall that workflows are a predefined series of calls to Claude. We often use workflows when we have a good idea of the exact series of steps that are needed to complete a task. With agents, on the other hand, we don't know exactly what task will be provided, so we instead provide a solid set of basic tools and expect Claude to combine these tools together to complete a given task. You might have noticed that a common theme around workflows is that we take a big task and we divide it up into much smaller tasks. Each of these smaller tasks are much more specific in nature, allowing Claude to focus on a single area at a time. This increased focus generally leads to higher accuracy for completing a task compared to agents.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:46]:** Because we know the exact series of steps that a workflow executes, they're also far easier to test and evaluate. With Agents, we aren't constrained to a series of steps etched in stone. Instead, Claude can creatively figure out how to handle a wide variety of challenges. Along with this flexibility, we also get flexibility in the user experience. While workflows expect to receive a very particular set of inputs, Agents can create their own inputs based on queries received from the user, and Agents can also ask user for more input when it's needed. The downside to agents is that they generally have a lower successful task completion rate compared to workflows because we are delegating so much work to Claude. In addition, they're also harder to test and evaluate, since we often don't have a good idea of what series of steps an agent will execute to complete a given task.

**VI [00:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:35]:** At the end of the day, agents are really interesting, but remember, your primary goal as an engineer is to solve problems reliably. Users probably don't care that you've made a fancy agent. They really just want a product that's built to work 100% of the time. So with this in mind, the general recommendation is to always focus on implementing workflows where possible and only resort to agents when they are truly required.

**VI [01:35]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
