# 1.5 — Lesson 5
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Runtime Guardrails and Production Security · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/runtime-guardrails-and-production-security/489389
- **Bản tiếng Anh nguyên gốc:** [`05-lesson-5.en.md`](./05-lesson-5.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Lesson 5](https://www.youtube-nocookie.com/embed/sXonYL7kAoc)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You handed Claude a task and let it run without watching every step. Now it says it's done. Before you ship that work, you need a way to check something you didn't even supervise. That check is what makes hands-off Claude Code safe to rely on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The idea here is simple: verify in proportion to how much rope you gave the run. If you watched the messages scroll by in a short session, a quick glance is enough. But an unattended run, or a job that fired in continuous integration with nobody in the loop, needs a real check. No one saw what happened, so you have to reconstruct it after the fact.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's a way to picture it. The less you watched, the more you verify.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Keep unattended runs in auto mode
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When a run goes unattended at work, keep it in auto mode rather than bypass permissions. In auto mode, the classifier still reviews most actions for danger. That's a safety net worth keeping.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> But be clear about what that net does and doesn't do. The classifier never judges whether the code is actually correct. It only flags dangerous actions. So your verification bar stays exactly where it was. Set that bar based on how unsupervised the run was.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Start with the diff, not the summary
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Don't start with Claude's summary of what it did. Start with the diff itself.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Run `/code-review` to walk the changes and flag issues.
> 2. Then put your own eyes on `git diff`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The trap is a tidy summary that reads perfectly fine, while the actual diff touched a file you honestly didn't expect it to touch. The summary won't tell you that. The diff will.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> So read what changed. Read the files that were part of the plan first, then look for anything outside it. A clean write-up is not proof of clean code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Turn tests into a gate, not a promise
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The real gate on an unsupervised run is whether the tests passed, and whether Claude actually ran them or only claimed that it did. Don't leave that to trust. Wire it as a hook so Claude can't skip it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A couple of hooks do the job:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A **stop hook** that runs your tests and refuses to end the turn on a failure.
> - A **post-tool-use hook** that lints and type checks after every edit.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key detail is the exit code. A hook that exits with `exit 2` feeds the failure straight back to Claude. Claude reads that failure and fixes it without you asking. Best of all, the check fires on every run, whether or not you remember to ask for it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Get a cold second opinion
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The sub-agent code review you'd run before a pull request works here too. Point it at an unsupervised run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Open a fresh session or sub-agent and have it review the changed code with no memory of how the code was built. Because it has no stake in the approach, it catches the things the original run talked itself past. A second reviewer with fresh eyes finds what the author rationalized away.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Putting it together
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Make the check as serious as the run was unsupervised:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Read the diff yourself.
> - Turn the tests into a hook that gates the turn.
> - Verify headless runs by their JSON result and exit code.
> - Get a cold second opinion on anything that matters.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Do that, and "Claude did it while I wasn't looking" no longer takes faith.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
