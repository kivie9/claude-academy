# 1.2 — Test generation and debugging exercise

- **Source:** https://anthropic-partners.skilljar.com/capstone-course/486633

---

════════════════════════════════════════════════════════════════════════════════ CCDR · COURSE 9: THE CAPSTONE · LESSON 9.2 · TEST GENERATION AND DEBUGGING EXERCISE Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

═══ HERO ═══

Lesson 2 of 4 · The Capstone

## By Day 8 the data is talking. The question is whether you're listening.

By the end of this lesson, you can run a test generation exercise in bash mode, read what the measurement stack is telling you about the team's first week, and make the intervention call when a developer is stuck.

═══ WHERE YOU ARE ═══

Where you are

## The first week is done. Now you're reading the curve, not just running the tool.

Day 8 sits in an interesting place on the 30-day arc.

The cohort has had enough time to form habits: some good, some still finding their shape. Usage data from the measurement stack is starting to carry real signal rather than just noise from the install rush. This is the moment where your attention shifts: less configuring, more observing. The test generation exercise is the practical task for the day. What the team does with it, and what the numbers say about how the first week actually went, is what you're really watching.

═══ THE EXERCISE — FLOW ═══

The exercise

## Test generation is a natural fit for bash mode

Most developers start Claude Code in the IDE, which is fine. But bash mode is worth demonstrating on its own, and test generation is one of the cleaner ways to show why.

1

Start in bash mode

This shifts the interaction model in a way that's worth naming explicitly to the team. Instead of a conversational back-and-forth, you're working with Claude as a component in a shell pipeline. It's a different mental model, and it tends to click when developers see it running rather than described.

2

Pipe the source file in

The source file goes in, tests come out. This is the same pattern that connects to CI automation: once you've seen it work interactively, the jump to a headless pipeline feels smaller. That conversation comes in Lesson 9.3.

3

Review and iterate with Default output

The first output is rarely the final one. Default mode helps here: efficient, precise responses mean the team is reviewing signal rather than summaries. If they're reviewing changes together and want Claude to explain its decisions, Explanatory adds an insights section per output. Worth setting explicitly rather than leaving it to chance.

═══ MEASUREMENT — ANATOMY GRID ═══

Measurement

## Four numbers worth checking before Day 8 ends

The scorecard from Administration and Measurement gives you four metrics that tell a story together. By Day 8 you have enough data for each one to mean something.

01

Adoption signal (DAU)

How many developers are opening Claude Code on any given day. Target is 60% of the cohort by Week 3. Below 40% at Day 8 is an early warning — worth checking whether the friction is in the tool, the workflow, or just slow starts.

02

Engagement depth (sessions/user)

Sessions per developer per day. Target is 2–3. Below 1.5 suggests developers are opening Claude Code but not building it into their workflow. Pair with active_time.total from the OTel stream for a fuller picture.

03

Stickiness (Week 2 retention)

The percentage of Day 1 users still active after the first week. Target is 80% or above. Drop-off after Week 1 often reflects novelty wearing off, not a product failure. Below 80% at Week 2 predicts churn at expansion.

04

Business case anchor (cost/developer)

Cost per developer, tracked weekly. Cost spikes without matching productivity gains are worth investigating early. This is also what the sponsor will ask about first — set up the tracking before they ask, not after.

═══ INTERVENTION — FIT CARDS ═══

The adoption curve

## Not every stuck developer needs the same response

The supervised-to-agentic progression is predictable once you know what to look for. The distinction that matters isn't how long someone has been stuck. It's whether they're iterating or looping.

Still in the progression

Each attempt is moving somewhere different

The developer is working through a hard task. The output isn't right yet, but each iteration is exploring a different part of the problem. This is the curve working as expected. Stepping in now interrupts learning that's actually happening. Wait.

Time to step in

The same attempt, repeated without change

The developer is looping, not iterating. Same prompt structure, same failure mode, no meaningful variation in approach. The task may be outside what Claude Code does well at their current stage, or the CLAUDE.md is missing context that would help. Assess the scope, then intervene.

═══ DECISION INTERACTION ═══

Decision · Scenario

## Day 8, mid-afternoon. A developer flags you.

Scenario · Day 8

A developer has been attempting the same test generation task for 45 minutes in bash mode. The tests they're getting are syntactically valid but keep targeting the wrong behaviour. They've asked Claude to fix the approach **three times. Each response changes the structure but not the underlying problem.** What do you do?

A · Let them keep going

Working through failure is part of the learning curve. 45 minutes isn't long enough to call this stuck.

B · Step in and assess the scope

Three attempts with the same failure mode is looping, not iterating. Find out whether the task itself is the problem, then decide.

C · Pull the OTel data first

Check the session metrics before making a judgment call. You need more signal than one observation.

D · Ask the client champion to handle it

Supporting developers through the learning curve is the champion's role, not yours on Day 8.

**B is right: assess first, then decide.** The distinction that matters here is iterating versus looping. Three attempts with the same structural failure and no meaningful variation in approach is looping. That's the signal to step in. But "step in" means assess, not fix. Is the task itself outside what Claude Code handles well at this stage? Is the CLAUDE.md missing something that would help Claude understand the codebase? Find that out before you do anything else. Option C isn't wrong in principle, but the OTel data won't tell you what's happening in this specific session. That takes a conversation.

═══ LESSON CLOSE ═══ LESSON 2 OF 4 COMPLETE The data was there. *Now you know what to do with it.* You've run **test generation in bash mode**, checked the **four scorecard metrics**, and practiced the **intervention call**. The adoption curve is predictable once you know what iterating versus looping actually looks like. UP NEXT · LESSON 3 CI/CD via GitHub Actions integration By Day 14, the team is asking to automate what they've been doing interactively. Lesson 9.3 covers the headless pipeline, auth in CI, and the proxy configuration that catches most teams off guard.
