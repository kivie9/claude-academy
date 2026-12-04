# 1.4 — Lesson 4
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Runtime Guardrails and Production Security · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/runtime-guardrails-and-production-security/489388
- **Bản tiếng Anh nguyên gốc:** [`04-lesson-4.en.md`](./04-lesson-4.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Lesson 4](https://www.youtube-nocookie.com/embed/IS6larFJBK8)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Permission modes let you decide once what Claude is allowed to run without stopping to ask you. Instead of approving every action one prompt at a time, you pick a mode that matches the job and let Claude work at the level of trust you're comfortable with.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You've already met a few of these modes. Every time you hit shift-tab, you cycle through them: manual, accept edits, and plan. Those cover the everyday, hands-on work. The rest of the modes are where hands-off Claude Code really lives, and the one to reach for there is auto.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The six permission modes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's the full set. Each mode draws a different line between what runs freely and what needs your sign-off.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Manual** reads only, without prompting. Everything else asks first.
> - **Accept edits** runs reads, file edits, and common file system bash commands without asking. This is for iterating on code that you review after the fact.
> - **Plan** researches and proposes changes without editing anything. Reads run freely, and when auto mode is available, auto's classifier reviews the commands Claude runs to explore and lets the approved ones run without a prompt.
> - **Auto** accepts everything, with a separate classifier model reviewing most actions before they run.
> - **Don't ask** allows file reads inside your working directories and pre-approved tools. Anything that would prompt is auto-denied.
> - **Bypass permissions** skips all checks. This is the equivalent of the dangerously-skip-permissions flag. Only run it inside an isolated container or virtual machine.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cycling with shift-tab
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You don't need to memorize a command for each mode. Press shift-tab to cycle through the everyday ones: manual, accept edits, plan, and auto. The status bar at the bottom always shows which mode you're currently in, so you can glance down and know exactly what Claude is allowed to do.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How auto mode works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Auto is the hands-off mode. Claude runs on its own, but before most actions execute, a separate classifier model reviews them. The classifier guards intent. It's watching for moves that escalate beyond what you actually asked for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's the kind of thing it's designed to block:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Production deploys and migrations
> - Force pushing, or piping downloaded code straight into a shell
> - Sending sensitive data to external endpoints
> - Irreversibly destroying files that existed before the session

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> And it waves through the everyday work: local edits in your project, installing dependencies from your lock file, read-only requests, and pushing to your own branch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What the classifier can't do
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The classifier checks intent, not correctness. It won't catch whether the code actually works. So if you ask Claude to refactor authentication and it writes broken authentication, the classifier waves it through, because broken isn't dangerous.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> That's why you pair auto mode with a stop hook that runs your tests. The two work together:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Auto mode watches what Claude is *trying* to do while it runs.
> - The stop hook confirms the code actually runs once Claude finishes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One guards intent before most actions, the other guards correctness after. Auto mode's guardrails are still evolving, so check the docs for the current block and allow lists.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Don't ask, for unattended runs
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Don't ask is the right move whenever no human is around to approve prompts: CI pipelines, scheduled jobs, overnight batches. Claude still runs what needs no approval in Manual mode, such as file reads inside your working directories, plus the tools you pre-approved. Anything that would otherwise prompt gets auto-denied. That's the whole point. Your pipeline keeps moving instead of hanging on an approval no one is there to give.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Match the mode to the job
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> There are several permission modes, and you reach the everyday ones by cycling shift-tab. To sum it up:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Auto** is the hands-off mode. The classifier checks intent before most actions, and a stop hook checks correctness after.
> - **Don't ask** covers unattended pipelines where no one is there to approve.
> - **Bypass permissions** belongs only inside isolated containers and VMs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pick the mode that fits what you're doing, and let Claude run at that level.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
