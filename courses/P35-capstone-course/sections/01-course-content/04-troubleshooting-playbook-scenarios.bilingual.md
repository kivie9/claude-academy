# 1.4 — Troubleshooting playbook scenarios
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Partner Badge: Claude Code Capstone · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/capstone-course/486635
- **Bản tiếng Anh nguyên gốc:** [`04-troubleshooting-playbook-scenarios.en.md`](./04-troubleshooting-playbook-scenarios.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ════════════════════════════════════════════════════════════════════════════════ CCDR · COURSE 9: THE CAPSTONE · LESSON 9.4 · TROUBLESHOOTING PLAYBOOK Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lesson 4 of 4 · The Capstone

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Weeks 3 and 4 are not about fixing things. They're about reading them.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can diagnose the four failure modes that surface in the final stretch of a 30-day activation, hand off to a champion who can own the tool independently, and leave behind a plan the client can actually use.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ WHERE YOU ARE ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where you are

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Weeks 3 and 4 feel different from the first two. They should.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The energy changes at this point in any activation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The install rush is well behind you. The excitement of the first working CI run has settled into something more like routine, which is exactly what you want. What surfaces now are the quieter problems: the CLAUDE.md that hasn't been touched since Day 3, the developer who's been looping on the same task type for two weeks without flagging it, the pipeline that works most of the time. Your job in the final stretch is to clean those up, get the champion ready to own the tool, and produce a handoff that doesn't require you to stay on the call. The 30-day readout is already taking shape. Everything you do now feeds into it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TROUBLESHOOTING PLAYBOOK — ANATOMY GRID ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Troubleshooting playbook

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four failure modes that surface in the final stretch
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> None of these are dramatic. That's what makes them easy to miss until they've already blunted the Day 30 readout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Context drift

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CLAUDE.md was written on Day 3 and hasn't been updated since. The codebase has moved. Suggestions start feeling slightly off: not wrong, just not quite right for where the code is now. Fix: review the CLAUDE.md with the champion, update the architecture and conventions sections to reflect the current state.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Permission creep

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tool permissions have widened over the pilot as developers needed access to more of the codebase. What was a tightly scoped setup on Day 3 has grown. This matters most in the CI pipeline: broad permissions in a non-interactive context are hard to audit. Confirm the allowedTools scope still matches the actual workflow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adoption plateau

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Early adopters are at Stage 3 or 4 on the curve. A segment of the cohort is still at Stage 1: supervised mode only, low task completion, moderate acceptance rate. They haven't flagged it because they're not visibly stuck. Surface this from the measurement stack before the Day 30 readout, not after.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pipeline variability

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The GitHub Actions workflow mostly works, but not always. Variable output from the same prompt across runs is usually a context length or model output issue, not a pipeline bug. Check whether the pipeline is passing enough context and whether the output format is being constrained. Consistency matters more than performance at this stage.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ CHAMPION HANDOFF — FIT CARDS ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Champion handoff

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The handoff isn't an event. It's a state you work toward.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A champion who needs to call you the week after you leave isn't ready. The distinction between ready and not ready isn't confidence. It's capability.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Not ready yet

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> They know how to use it. They don't know how to own it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The champion can run Claude Code on their own tasks. But they defer to you for troubleshooting questions, haven't touched the CLAUDE.md, and couldn't explain the measurement stack to their manager. They're a capable user, not an owner. More time or structured ownership tasks are needed before you leave.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ready to hand off

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> They can diagnose, maintain, and advocate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The champion has updated the CLAUDE.md at least once without prompting. They can answer basic troubleshooting questions from the team. They know what the measurement stack is tracking and can read the numbers. There is a named escalation path for anything beyond their scope. That's the bar.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ DECISION INTERACTION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Week 4. The champion sends you a message.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Scenario · Week 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A few developers are telling the champion that Claude Code's suggestions have started feeling "off," not technically wrong, but not quite right for the codebase. The CI pipeline is clean. Individual sessions are productive. **Nothing in the OTel data flags a clear problem.** What's the most likely cause?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · The model has changed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic may have updated the underlying model. Open a support ticket to confirm and request a rollback.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · The CLAUDE.md hasn't kept up with the codebase

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Context drift: the CLAUDE.md was written weeks ago and the codebase has evolved. Claude is working from stale context.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · The team is asking for tasks outside the scoped use case

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developers may have expanded their use of Claude Code beyond what the pilot was designed for. Scope the tasks back to the original use case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · Switch the team to verbose mode

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> More detailed responses will give developers better context about Claude's reasoning and help them correct the output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B: context drift.** The symptom here is qualitative, not quantitative: nothing in the metrics is broken, but the suggestions feel misaligned. That pattern almost always points to the CLAUDE.md falling behind the codebase, especially on a four-week pilot where the architecture and conventions have continued to evolve. Claude is working accurately against a description of the codebase that no longer reflects the actual codebase. The fix is a CLAUDE.md review with the champion: update the architecture section, refresh the conventions, and add anything that's changed since setup. Option C isn't irrelevant; scope creep is worth watching for, but it would show up differently. Out-of-scope tasks produce errors or incomplete output, not suggestions that are subtly off.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ COURSE ARTIFACT ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Leave something behind that works without you
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The activation plan is the handoff document. It tells the champion what was set up, what to watch, and what to do when something doesn't look right.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course 9 artifact

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Technical Activation Plan

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your reference for the 30-day arc, from the FDE and Architect perspective

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This plan covers what you set up, what you monitored, and what the champion needs to own after you leave. Use it as your working document on the next engagement: update it as you go rather than writing it at the end.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Days 1–3 · Environment setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE.md written with architecture overview, conventions, allowed tools, and project structure. Confirmed by at least one developer running a real task before Day 3 closes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MCP servers configured if needed. Permissions scoped to the pilot use case, no broader than required. Subagent and parallel orchestration demonstrated to the cohort.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Measurement stack active: OTel connected, four scorecard metrics instrumented (adoption rate, tasks per session, code acceptance rate, time per task). Baseline captured.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 8 · First read of the data

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Test generation exercise run in bash mode with the cohort. Concise vs. verbose output mode discussed and set for the team's workflow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Four scorecard metrics reviewed. Any developer showing looping (not iterating) patterns identified and assessed: task scope or CLAUDE.md gap resolved before Day 14.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 14 · CI/CD integration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> GitHub Actions workflow live. API key in repo secrets. ANTHROPIC_BASE_URL set explicitly in the workflow step. allowedTools scoped to what the pipeline actually needs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> First successful headless run confirmed. Proxy routing verified: runner reaching the gateway, not Anthropic's API directly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Weeks 3–4 · Handoff preparation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE.md reviewed and updated with champion. Architecture and conventions sections reflect the codebase as it exists now, not as it was on Day 3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adoption plateau developers identified from the measurement stack and given a structured task to move them forward before the Day 30 readout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 30 readout drafted: headline metric, supporting data against agreed success criteria, and the renewal conversation framed around a specific next step, not a follow-up to schedule.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Champion handoff checklist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Champion has updated the CLAUDE.md at least once without prompting
> - Champion can answer basic troubleshooting questions from the cohort
> - Champion knows what the four scorecard metrics mean and where to find them
> - Named escalation path exists for issues beyond the champion's scope
> - CI pipeline documentation written and handed to the team, not just the champion
> - Day 30 readout reviewed with champion before the sponsor session

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ COURSE CLOSE ═══ The Capstone · Complete You can run a Claude Code activation *start to finish.* Four lessons. Day 3 to Day 30. You've set up the environment, read the early signals, wired the CI pipeline, handled the late-stage failures, and handed off to a champion who can own it. The **Technical Activation Plan** is yours to take into the next engagement. Final step · Assessment Delivery Readiness Assessment The final assessment draws on all nine courses. Scenario-based, cross-functional, and timed. Complete it to earn your Claude Code Delivery Readiness certification.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
