# 1.2 — Test generation and debugging exercise
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Partner Badge: Claude Code Capstone · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/capstone-course/486633
- **Bản tiếng Anh nguyên gốc:** [`02-test-generation-and-debugging-exercise.en.md`](./02-test-generation-and-debugging-exercise.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ════════════════════════════════════════════════════════════════════════════════ CCDR · COURSE 9: THE CAPSTONE · LESSON 9.2 · TEST GENERATION AND DEBUGGING EXERCISE Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lesson 2 of 4 · The Capstone

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## By Day 8 the data is talking. The question is whether you're listening.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can run a test generation exercise in bash mode, read what the measurement stack is telling you about the team's first week, and make the intervention call when a developer is stuck.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ WHERE YOU ARE ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where you are

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The first week is done. Now you're reading the curve, not just running the tool.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Day 8 sits in an interesting place on the 30-day arc.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The cohort has had enough time to form habits: some good, some still finding their shape. Usage data from the measurement stack is starting to carry real signal rather than just noise from the install rush. This is the moment where your attention shifts: less configuring, more observing. The test generation exercise is the practical task for the day. What the team does with it, and what the numbers say about how the first week actually went, is what you're really watching.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ THE EXERCISE — FLOW ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The exercise

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Test generation is a natural fit for bash mode
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Most developers start Claude Code in the IDE, which is fine. But bash mode is worth demonstrating on its own, and test generation is one of the cleaner ways to show why.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Start in bash mode

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This shifts the interaction model in a way that's worth naming explicitly to the team. Instead of a conversational back-and-forth, you're working with Claude as a component in a shell pipeline. It's a different mental model, and it tends to click when developers see it running rather than described.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pipe the source file in

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The source file goes in, tests come out. This is the same pattern that connects to CI automation: once you've seen it work interactively, the jump to a headless pipeline feels smaller. That conversation comes in Lesson 9.3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Review and iterate with Default output

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The first output is rarely the final one. Default mode helps here: efficient, precise responses mean the team is reviewing signal rather than summaries. If they're reviewing changes together and want Claude to explain its decisions, Explanatory adds an insights section per output. Worth setting explicitly rather than leaving it to chance.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ MEASUREMENT — ANATOMY GRID ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Measurement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four numbers worth checking before Day 8 ends
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The scorecard from Administration and Measurement gives you four metrics that tell a story together. By Day 8 you have enough data for each one to mean something.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adoption signal (DAU)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How many developers are opening Claude Code on any given day. Target is 60% of the cohort by Week 3. Below 40% at Day 8 is an early warning — worth checking whether the friction is in the tool, the workflow, or just slow starts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement depth (sessions/user)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sessions per developer per day. Target is 2–3. Below 1.5 suggests developers are opening Claude Code but not building it into their workflow. Pair with active_time.total from the OTel stream for a fuller picture.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Stickiness (Week 2 retention)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The percentage of Day 1 users still active after the first week. Target is 80% or above. Drop-off after Week 1 often reflects novelty wearing off, not a product failure. Below 80% at Week 2 predicts churn at expansion.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Business case anchor (cost/developer)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost per developer, tracked weekly. Cost spikes without matching productivity gains are worth investigating early. This is also what the sponsor will ask about first — set up the tracking before they ask, not after.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ INTERVENTION — FIT CARDS ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The adoption curve

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Not every stuck developer needs the same response
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The supervised-to-agentic progression is predictable once you know what to look for. The distinction that matters isn't how long someone has been stuck. It's whether they're iterating or looping.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Still in the progression

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each attempt is moving somewhere different

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The developer is working through a hard task. The output isn't right yet, but each iteration is exploring a different part of the problem. This is the curve working as expected. Stepping in now interrupts learning that's actually happening. Wait.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Time to step in

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The same attempt, repeated without change

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The developer is looping, not iterating. Same prompt structure, same failure mode, no meaningful variation in approach. The task may be outside what Claude Code does well at their current stage, or the CLAUDE.md is missing context that would help. Assess the scope, then intervene.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ DECISION INTERACTION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Day 8, mid-afternoon. A developer flags you.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Scenario · Day 8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer has been attempting the same test generation task for 45 minutes in bash mode. The tests they're getting are syntactically valid but keep targeting the wrong behaviour. They've asked Claude to fix the approach **three times. Each response changes the structure but not the underlying problem.** What do you do?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Let them keep going

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working through failure is part of the learning curve. 45 minutes isn't long enough to call this stuck.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Step in and assess the scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Three attempts with the same failure mode is looping, not iterating. Find out whether the task itself is the problem, then decide.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Pull the OTel data first

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check the session metrics before making a judgment call. You need more signal than one observation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · Ask the client champion to handle it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Supporting developers through the learning curve is the champion's role, not yours on Day 8.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B is right: assess first, then decide.** The distinction that matters here is iterating versus looping. Three attempts with the same structural failure and no meaningful variation in approach is looping. That's the signal to step in. But "step in" means assess, not fix. Is the task itself outside what Claude Code handles well at this stage? Is the CLAUDE.md missing something that would help Claude understand the codebase? Find that out before you do anything else. Option C isn't wrong in principle, but the OTel data won't tell you what's happening in this specific session. That takes a conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ LESSON 2 OF 4 COMPLETE The data was there. *Now you know what to do with it.* You've run **test generation in bash mode**, checked the **four scorecard metrics**, and practiced the **intervention call**. The adoption curve is predictable once you know what iterating versus looping actually looks like. UP NEXT · LESSON 3 CI/CD via GitHub Actions integration By Day 14, the team is asking to automate what they've been doing interactively. Lesson 9.3 covers the headless pipeline, auth in CI, and the proxy configuration that catches most teams off guard.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
