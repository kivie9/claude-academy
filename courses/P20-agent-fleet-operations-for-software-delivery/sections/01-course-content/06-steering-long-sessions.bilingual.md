# 1.6 — Steering long sessions
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Agent Fleet Operations for Software Delivery · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/agent-fleet-operations-for-software-delivery/489403
- **Bản tiếng Anh nguyên gốc:** [`06-steering-long-sessions.en.md`](./06-steering-long-sessions.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Steering long sessions](https://www.youtube-nocookie.com/embed/RWH3Z0ROCVc)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompting Claude to knock out a quick task is easy. You ask, it works, you check the result. But long tasks are a different game. Refactoring across a dozen files or building out a new feature can take hours. And the more you have to steer Claude along the way, the longer it drags on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The good news is that you have a lot of tools to help Claude during these long sessions. It really comes down to two habits: scope the work before Claude starts, and steer it while it runs. Let's walk through both.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Scope the work first with plan mode
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before Claude writes a single line, get it to lay out a plan. In plan mode, Claude does its research without editing your source files. It reads the code, figures out what needs to change, and hands you a plan to review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you get that plan, actually read it. Don't skim it. The more thorough the plan, the fewer surprises you'll hit once Claude starts executing. If something's off or missing, just ask Claude to add it where you want. Iterating on a plan is much faster than letting Claude run and hoping for the best, then cleaning up the mess.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Steer while Claude works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once Claude is running, you have a few ways to keep it pointed in the right direction. The first is compaction.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Compact
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Compact summarizes your conversation, uses that summary as the new context, and deletes the old messages. This frees up your context window so Claude can keep going. The risk is that something important gets dropped in the summary, and Claude drifts off course.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> So don't just run `/compact` on its own. Add instructions after the command to tell Claude how to summarize. For example, if you finished debugging a while back and now you only care about some API changes, say so:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `/compact Focus on the --version flag implementation`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anything you write after the command shapes what the summary keeps. That's your steering wheel for context.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Rewind
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When Claude heads down the wrong path, you don't have to prompt your way back out. Rewind takes you to your last checkpoint. Every user prompt creates a checkpoint you can revert to. To open the menu, double tap escape on an empty prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> From the rewind menu you get a few options:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Restore code and conversation** - roll back both together.
> - **Restore conversation** - roll back just the chat.
> - **Restore code** - roll back just the files.
> - **Summarize from here** - summarizes everything after the checkpoint. Great if you had a side conversation and just want to free up some space.
> - **Summarize up to here** - summarizes everything before the checkpoint. Great when you had a long setup phase you want to compress, but you want to keep the implementation parts intact.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Let Claude run more autonomously
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Everything so far assumes you're hands-on, watching and correcting. If you want something more autonomous, there's goal and loop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Goal
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Goal sets a completion condition. You describe what "done" looks like, and Claude keeps working across turns until a fast evaluator confirms those conditions are met. It won't just stop the first time it thinks it's finished.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `/goal all tests in src/billing pass, and the type checker reports zero errors`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To cancel it, run `/goal clear`. One important constraint: the evaluator only reads the transcript. So your condition has to be checkable from the output Claude actually produces, like the results of a test run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Loop
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Loop runs a prompt on an interval between turns, either fixed or self-paced. Use it to poll something external, like a CI run or a deploy, and act when the state changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To stop a self-paced loop while it waits for its next run, press escape. A loop on a fixed interval keeps running until you ask Claude to cancel it or seven days pass.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Run parallel work with worktrees
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The steering metaphor so far assumes one steering wheel in one car. But when you're running multiple agents on the same codebase, you don't want two steering wheels in one car. That's unsafe. Two Claude sessions fighting over the same files leads to conflicts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> That's where worktrees come in. Instead of sessions stepping on each other, each one gets its own independent file tree.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Because each agent has its own tree, they can't clobber each other's changes. When a session exits, a clean worktree is automatically removed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> There's one helpful file to know about. A `.worktreeinclude` file at the repo root lists git-ignored files to copy into each worktree. This is useful for things like an environment variable file or a local config that you need in every worktree but don't want to commit to version control.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Putting it together
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Handling long Claude Code sessions comes down to a handful of habits:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Scope your work first, then steer.
> 2. Direct your compaction so the summary keeps what matters.
> 3. Use the rewind menu to course correct when Claude drifts.
> 4. Set a goal when you can describe "done" better than you can describe the steps.
> 5. Run parallel work in worktrees.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Do that, and you can trust a long run without babysitting every step of it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
