# 1.1 — Lesson 1
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Advanced Debugging and Incident Response · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/advanced-debugging-and-incident-response/489394
- **Bản tiếng Anh nguyên gốc:** [`01-lesson-1.en.md`](./01-lesson-1.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When an alert pages the on-call engineer, the first job is to find out whether it is real and what changed. The engineer reads dashboards, logs and recent deploys before deciding anything, sometimes from a phone at night.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add Claude Tag to the on-call channel and connect monitoring, paging and the code host. With **[proactive replies](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off)** on, Claude picks up each paging alert that tags it, so no one on the team has to tag it. Give it the job and the runbook once as a **[standing responsibility](https://claude.com/docs/claude-tag/users/proactivity#set-up-standing-work)**, and it posts what broke, why and a proposed fix in the alert's thread. In the thread, **[anyone on the team can reply to correct it](https://claude.com/docs/claude-tag/concepts/how-it-works#reply-in-the-thread-to-steer)**. Claude runs the rollback only after the on-call engineer approves it there. Then it opens the fix as a draft pull request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Set up
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Make sure Claude is in the channel:** `/invite @Claude`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Check what tools are connected:** `@Claude what can you access from this channel?`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For help, ask your admin or visit our [troubleshooting docs](https://claude.com/docs/claude-tag/users/troubleshooting).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What to ask Claude, and what it does
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Send this once, as a new message in your on-call channel. Claude saves it for the channel and investigates each paging alert that tags it after that. In your own message, say who to mention when something breaks and that Claude waits for a person's approval before a rollback, and link your runbook and owner list if they are not already in the channel.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The alert integration posted the two alerts below one Tuesday morning. Nobody on the team tagged Claude. It replied in the checkout alert's thread and covered both:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The alert integration includes @Claude in each alert. With Respond automatically on, Claude replied without a person tagging it. It mentioned Sana because the instruction says to mention whoever is on call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before approving, open the linked pull request and the latency dashboard and check that the deploy came before the latency rise.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Follow ups
*(VI: Chưa dịch tiêu đề)*

### Approve the rollback from the thread
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Anyone in the alert's thread can answer or correct Claude there ([reply in the thread to steer](https://claude.com/docs/claude-tag/concepts/how-it-works#reply-in-the-thread-to-steer)). When the on-call engineer approves, Claude runs the runbook's rollback step through the channel's deploy connection and confirms the recovery. Later it posts the fix as a draft pull request with an incident summary page.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Check the alerting dashboard on a schedule
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A [routine](https://claude.com/docs/claude-tag/users/proactivity#alert-investigation-when-a-monitor-fires) can compare the alerting dashboard with its state at the last check and post the same investigation for anything new. That way, a problem that builds slowly and pages nobody is still investigated. It posts only when something changed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Post the on-call handoff every Monday
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude can post the handoff for the incoming on-call engineer as a [scheduled routine](https://claude.com/docs/claude-tag/users/proactivity#scheduled-jobs). It builds the handoff from the week's alert threads in this channel, so the next person starts with what happened and what is still open. Keep a time zone in the message.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Ask Claude which routines are set up in this channel
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude lists a channel's routines when asked, and anyone in the channel can change or disable one by naming it ([manage standing work](https://claude.com/docs/claude-tag/users/proactivity#manage-standing-work)).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Tips
*(VI: Chưa dịch tiêu đề)*

### Tailor Claude's proactive replies in high-volume channels
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> With proactive replies on, Claude looks at every new post in the channel. That suits a channel where each new message is an alert someone would investigate anyway. It still works in noisier threads like a busy feed of warnings or deploy notices. In this case, specify to Claude in a message which types of posts it should look into and which to ignore.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Decide what Claude is allowed to change
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> What Claude can do in a channel's tool connection depends on the access and permissions your admin gives it there. In this channel that decides whether Claude runs the rollback step itself or writes it out for a person to run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Related resources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Learn more in the [Introduction to Claude Tag](/introduction-to-claude-tag) course.
> - [Get started with Claude Tag](https://claude.com/docs/claude-tag/users/getting-started): add @Claude to a channel and see what it can read there.
> - [Watch monitors and alerts](https://claude.com/docs/claude-tag/users/use-cases/watch-monitors): the Claude Tag docs on watching monitors and alerts.
> - [Claude on call: How Claude Tag serves as Anthropic's first responder for CI/CD failures](https://claude.com/blog/ai-ci-cd-on-call): how Anthropic's engineering team runs this in its CI on-call channel.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
