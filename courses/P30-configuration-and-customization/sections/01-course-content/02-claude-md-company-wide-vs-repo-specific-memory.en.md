# 1.2 — CLAUDE.md: company-wide vs. repo-specific memory

- **Source:** https://anthropic-partners.skilljar.com/configuration-and-customization/486601

---

Lesson 2 of 5 · Configuration and customization

CLAUDE.md: company-wide vs. repo-specific memory

LESSON 2 OF 5 · CONFIGURATION AND CUSTOMIZATION

## CLAUDE.md is your project's persistent memory.

By the end of this lesson, you'll know how to use CLAUDE.md to give Claude persistent project context, so you stop re-explaining the same things every session.

SHOW ALL TOPICS BUTTON

Prefer to scroll? Show all topics

INITIAL DOWN ARROW — begins carousel at Topic 1

Next: **The Memory Hierarchy**

topic-0 placeholder: hero extracted above

TOPIC 1: The Memory Hierarchy

The Memory Hierarchy

## Five scopes, loaded broadest to most specific

CLAUDE.md files can live in several locations. They don't override each other. They concatenate. Claude reads all of them, from the broadest scope down to the most specific, so a project instruction appears in context after an org-wide policy.

Managed Policy

Organisation-wide

Deployed by IT via configuration management. Applies to every session on the machine. Cannot be excluded by developers. It's always loaded.

macOS: /Library/Application Support/ClaudeCode/CLAUDE.md

User

Personal defaults

Your preferences across all projects: coding style, error handling approach, personal shortcuts. Follows you everywhere.

~/.claude/CLAUDE.md

Project

Team instructions

Architecture decisions, coding standards, build commands, and common workflows. Committed to source control and shared with the team. The most important one to get right.

./CLAUDE.md or ./.claude/CLAUDE.md

Local

Personal project notes

Your sandbox URLs, personal test data, or notes you don't want committed. Add CLAUDE.local.md to .gitignore.

./CLAUDE.local.md

For large repos, CLAUDE.md files in **subdirectories** load on demand, when Claude reads files in that directory, rather than at session start. In a monorepo, your frontend/, backend/, and test-cases/ subdirectories each carry their own CLAUDE.md with context relevant to that module. Claude loads them only when working in those directories, keeping the initial context lean.

NAV DOWN

Next: **What to Include**

TOPIC 2: What to Include

NAV UP

What to Include

## Write what you'd otherwise re-explain every session

The test for inclusion is simple: if you typed it into chat last session, it belongs in CLAUDE.md. If Claude does it right without the rule, delete it.

Add to CLAUDE.md when Claude makes the same mistake twice, when a code review catches something Claude should have known about this codebase, when you type the same correction into chat that you typed last session, or when a new team member would need the same context to be productive. Keep it to facts Claude should hold in every session: build commands, naming conventions, architectural decisions, "always do X" rules. If an entry is a multi-step procedure or only matters for one part of the codebase, move it to a skill or a path-scoped rule instead.

The pruning rule

If Claude does it right **without the instruction,** delete the instruction. Bloated CLAUDE.md files degrade adherence, shorter is more effective.

NAV DOWN

Next: **Writing That Works**

TOPIC 3: Writing That Works

NAV UP

Writing That Works

## Specific beats general, every time

CLAUDE.md instructions are loaded as context, not enforced configuration. How you write them determines how consistently Claude follows them.

Vague: doesn't work

Format code properly

Too abstract to act on. Claude might interpret "properly" differently every session. Nothing about this instruction can be verified.

Specific: works

Use 2-space indentation. Run npm test before committing.

Concrete enough to verify. Claude can check whether it followed the rule. Reviewers can check too.

Target **under 200 lines** per CLAUDE.md file. Longer files consume more context and reduce adherence. Use markdown headers to group related instructions. Link to documentation using `@path/to/file` syntax instead of copying content, the imported file loads at session start alongside the CLAUDE.md that references it. Run **/init** in a new project to bootstrap a CLAUDE.md automatically, Claude analyses your codebase and drafts build commands, conventions, and project structure. Refine from there.

NAV DOWN

Next: **Large Repo Patterns**

TOPIC 4: Large Repo Patterns

NAV UP

Large Repo Patterns

## In a monorepo, the hierarchy works for you

Enterprise client repos are rarely a single codebase. The CLAUDE.md hierarchy is designed for this. Each module carries its own context, and Claude loads it only when relevant.

A well-structured enterprise monorepo might carry CLAUDE.md files at the monorepo root (system overview, team structure, modernisation strategy), at each service boundary (API design, data models, service architecture for the backend; UI patterns and component library for the frontend), and in the test-cases directory (coverage requirements, automation strategy). The **root-level CLAUDE.md** loads at every session. The **subdirectory files** load on demand when Claude touches files in that area. If another team's CLAUDE.md files are getting picked up and creating noise, use `claudeMdExcludes` in your local settings to skip them, this works from any scope except managed policy.

NAV DOWN

Next: **Check your understanding**

TOPIC 5: Interaction + Artifact + Practice

NAV UP

Check your understanding

## Four statements about CLAUDE.md. True or false?

These are the misconceptions that show up most often when teams first configure Claude Code on an engagement.

Activity · True or false? Select an answer for each statement.

"CLAUDE.md instructions are enforced. Claude must follow them regardless of what happens in the session."

True False

False. CLAUDE.md content is loaded as context, not enforced configuration. Claude reads it and tries to follow it, but there's no guarantee of strict compliance, especially for vague or conflicting instructions. For hard enforcement at a lifecycle event, write a hook instead.

"A project CLAUDE.md is the right place to store personal sandbox URLs and test data."

True False

False. Project CLAUDE.md is committed to source control and shared with the team. Personal and machine-specific notes belong in CLAUDE.local.md, which should be added to .gitignore, so it never leaves your machine.

"Running /init in a project that already has a CLAUDE.md will overwrite the existing file."

True False

False. If a CLAUDE.md already exists, /init suggests improvements rather than overwriting. It's safe to run at any point in the engagement as a way to catch things Claude has inferred about the project that you haven't written down yet.

"Developers can exclude an organisation-wide managed CLAUDE.md using claudeMdExcludes in their local settings."

True False

False. claudeMdExcludes works on user, project, and local CLAUDE.md files, but managed policy files cannot be excluded. That's by design: if an IT team deployed an org-wide CLAUDE.md, it applies to every session on the machine, and individual developers cannot opt out.

**The key distinction:** CLAUDE.md shapes Claude's behaviour. It is not a constraint layer. For behaviour you need to enforce unconditionally, use hooks (which run as shell commands at fixed lifecycle events) or managed settings (which apply before Claude ever runs). CLAUDE.md is powerful for the vast majority of team and project guidance, just write specific, concise, verifiable instructions and prune them when they're no longer needed.

NAV DOWN

Next: **The Whitmore Engagement**

TOPIC 6: Branching Scenario (The Whitmore Engagement)

NAV UP

Simulation

The Whitmore Engagement

You're four days into a new engagement at Whitmore Group, configuring how Claude remembers this codebase. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

Credibility · **0** / 6

STEP 1

1

Decision 1 of 3 · The architecture log

Whitmore's platform team has a **60-page architectural decision log**. They want Claude to know all of it. How do you handle it in CLAUDE.md?

Choose your move

A

Paste the full log

Paste the full 60 pages into CLAUDE.md.

Select

B

Summarise and @-reference

Write a 3-paragraph architecture summary and reference the full doc with @docs/architecture.md.

Select

C

Build commands only

Skip architecture: just add build commands and test runners.

Select

STEP 2

2

Decision 2 of 3 · A recurring mistake

Two weeks in, Claude keeps suggesting a **deprecated ORM pattern** the team migrated away from 6 months ago. What do you do?

Choose your move

A

Escalate to Anthropic

Escalate to Anthropic: this is a model behaviour issue.

Select

B

Add a 'What NOT to do' entry

Add a 'What NOT to do' entry to CLAUDE.md explicitly calling out the deprecated pattern.

Select

C

Correct it every session

Correct it every session in the conversation.

Select

STEP 3

3

Decision 3 of 3 · Scaling the file

A Whitmore engineer asks: **'Our CLAUDE.md is getting long. Should I split out the personal preferences?'** What do you advise?

Choose your move

A

Move to the User-level file

Personal preferences belong in the User-level CLAUDE.md (~/.claude/CLAUDE.md), not the repo CLAUDE.md.

Select

B

Keep one file

Keep everything in one CLAUDE.md for simplicity.

Select

C

Delete them

Personal preferences don't belong in Claude at all.

Select

/cs-sim-steps DEBRIEF

Engagement debrief

0 / 6

The path you took

Reset simulation

Course artifact · Lesson 2 contribution

CLAUDE.md + Slash Command Catalogue

CLAUDE.md + Slash Command Catalogue

By the end of this course you'll have a configured CLAUDE.md and a custom slash command ready to deploy on a client engagement. This lesson contributes the **repo-level CLAUDE.md** for your sample project.

1

Create a CLAUDE.md in the root of your sample repo. Use a `## Build & Test` section first, write the exact commands needed to build and run tests. These are the instructions Claude needs in every session.

2

Add a `## Architecture` section. Write 2–3 sentences on project structure and any non-obvious architectural decisions. Use `@path/to/doc` to reference existing documentation rather than duplicating it.

3

Add a `## Code Style` section with 2–3 specific, verifiable rules. Apply the vague-to-specific test: each rule should be checkable. If you'd have to make a judgment call to verify it, it's too vague.

LESSON 2 OF 5 COMPLETE You can now teach Claude your repo. *Every session.* The **CLAUDE.md hierarchy** lets you layer instructions from org-wide policy down to personal project notes. Write specific, concise, verifiable rules, and prune them when they're no longer needed. That's the whole discipline. UP NEXT · LESSON 3 settings.json vs. settings.local.json conventions Two files, one shared with the team and one personal. The most common configuration mistake on a new engagement is getting them confused.
