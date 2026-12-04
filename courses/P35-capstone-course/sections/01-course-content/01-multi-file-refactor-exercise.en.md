# 1.1 — Multi-file refactor exercise

- **Source:** https://anthropic-partners.skilljar.com/capstone-course/486632

---

════════════════════════════════════════════════════════════════════════════════ CCDR · COURSE 9: THE CAPSTONE · LESSON 9.1 · MULTI-FILE REFACTOR EXERCISE Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

═══ HERO ═══

Lesson 1 of 4 · The Capstone

## The first real task starts with what you put in place before it

By the end of this lesson, you can set up a client project for a multi-file refactor, write a CLAUDE.md that holds across the engagement, and make the parallel orchestration call with a clear rationale.

═══ WHERE YOU ARE ═══

Where you are

## The pilot is live and the environment is clean. Now comes the first real exercise.

Day 3 of a 30-day activation looks deceptively simple from the outside.

The cohort is in place. Installation went cleanly, which means the pre-kickoff checklist did its job. What the team learns from the first exercise depends less on the task itself and more on what you put in place before they run a single command. A CLAUDE.md that's missing key context, a config scope set wrong, or a permissions model that's too open: any of these will shape the first session in ways that are harder to undo once the team has formed habits around them.

═══ SETUP — FLOW DIAGRAM ═══

Setup

## Four things worth getting right before anyone runs a command

1

Confirm which config scope is active

There are four places Claude reads config, and they carry different weight: managed settings sit at the top and can't be overridden by anything below them. For a pilot, you want project scope doing the work: team settings apply, but individual developers can still adjust what's theirs. If managed-settings.json is already deployed, it's worth checking it's not quietly overriding anything you're about to configure at the project level.

2

Write the project CLAUDE.md

This is the context Claude reads at the start of every session. The principle that holds up across every engagement is simple: write what you'd otherwise re-explain every time. Architecture constraints, the testing framework, which files Claude shouldn't touch. Specific beats general here: "don't modify files in /billing/legacy/" is useful; "be careful with legacy code" is not.

3

Set the permissions model

Deny evaluates first, then ask, then allow. For a Day 3 refactor, putting file writes in ask mode is worth it, not because you don't trust the tool, but because visible confirmation builds the team's confidence in what's happening. Lock down any directories that are out of scope for this exercise.

4

Choose the output style

The Default style works well for Day 3 iteration: efficient, precise, no added commentary. If the team will be reviewing changes together and wants to understand what Claude decided and why, Explanatory adds an insights section per output that explains implementation choices. Set it explicitly — the right style for the session is a small thing that makes a noticeable difference.

═══ EXECUTION — SUBAGENTS ═══

Execution

## A multi-file refactor is the first good argument for parallel orchestration

When the refactor spans independent modules, running them sequentially is leaving time on the table, and the client team will notice.

The pattern that works here is the same one from the three-agent security audit in Extensibility: an orchestrator spawns subagents, each works an isolated module, and results feed back up. The property that makes it reliable is **context isolation**. Each subagent sees only what it needs for its specific task, which means a failure in one module doesn't cascade into the others, and the orchestrator stays clean throughout. Worth naming this explicitly with the client team on Day 3: it's one of the things that shifts how they think about scale.

Worth keeping in mind

The orchestrator doesn't refactor. It coordinates. **Each subagent sees only its module.**

═══ PROJECT CONTEXT — ANATOMY GRID ═══

Project context

## Four fields that prevent re-explaining the same things every session

A CLAUDE.md that's set up well becomes invisible: it just works. One that's too vague or too thin becomes a tax on every session.

01

Architecture constraints

What Claude shouldn't change: import patterns, file structure, folder ownership. If there are modules only certain teams should touch, say so explicitly. Vague guidance gets ignored.

02

Testing framework

How tests are written, how to run them, what a passing suite looks like. If there are known flaky tests, name them here. Otherwise Claude will chase failures that were already there before it touched anything.

03

Code conventions

Naming patterns, formatting standards, linting rules. The more specific, the more useful: "we use camelCase for variables, PascalCase for components" is better than "follow standard conventions."

04

Off-limits paths

Files and directories Claude shouldn't touch during this exercise. Be explicit about the reason where you can: it helps the team understand the boundary, not just follow it.

═══ DECISION INTERACTION ═══

Decision · Scenario

## The CLAUDE.md is in place. Now scope the refactor.

Scenario · Day 3

The client repo has three modules: **authentication, API layer, and a legacy billing module with a known unstable test suite.** The team wants to run the refactor across all three in parallel to save time. What's the right call?

A · Run all three in parallel

One subagent per module. Maximum throughput and the team can review all three outputs together.

B · Run auth and API in parallel, hold billing

Two subagents for the stable modules. Billing runs sequentially after the team reviews the test suite.

C · Run all three sequentially

Parallel orchestration is a Day 2 capability, not Day 3. Keep it simple for the first exercise.

D · Start with billing

Fix the unstable tests first, then run the full parallel refactor once the baseline is clean.

**B is right, and the reason matters.** Context isolation means each subagent fails independently, which sounds ideal until the baseline is unreliable. With an unstable test suite in billing, you can't tell whether the subagent's changes broke something or whether the tests were already broken before it touched anything. Auth and API are safe to run in parallel. Billing needs a sequential pass after you've looked at the test suite with the team. Option D isn't wrong as an instinct, but fixing the billing tests before any refactor happens is a bigger commitment than Day 3 can absorb.

═══ LESSON CLOSE ═══ LESSON 1 OF 4 COMPLETE The environment was right. *Now the work can start.* You've set up the **CLAUDE.md**, confirmed **config scope**, and made the **parallel orchestration call**. The first exercise ran because the scaffold was solid, not because the command was clever. UP NEXT · LESSON 2 Test generation and debugging exercise By Day 8, usage data is coming in and the team's adoption curve is becoming visible. Lesson 9.2 covers test generation, reading early signals, and knowing when to step in.
