# 1.2 — CLAUDE.md: company-wide vs. repo-specific memory
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Configuration and Customization · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/configuration-and-customization/486601
- **Bản tiếng Anh nguyên gốc:** [`02-claude-md-company-wide-vs-repo-specific-memory.en.md`](./02-claude-md-company-wide-vs-repo-specific-memory.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Lesson 2 of 5 · Configuration and customization

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE.md: company-wide vs. repo-specific memory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 5 · CONFIGURATION AND CUSTOMIZATION

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## CLAUDE.md is your project's persistent memory.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you'll know how to use CLAUDE.md to give Claude persistent project context, so you stop re-explaining the same things every session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SHOW ALL TOPICS BUTTON

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prefer to scroll? Show all topics

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INITIAL DOWN ARROW — begins carousel at Topic 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The Memory Hierarchy**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> topic-0 placeholder: hero extracted above

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1: The Memory Hierarchy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Memory Hierarchy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Five scopes, loaded broadest to most specific
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> CLAUDE.md files can live in several locations. They don't override each other. They concatenate. Claude reads all of them, from the broadest scope down to the most specific, so a project instruction appears in context after an org-wide policy.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Managed Policy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Organisation-wide

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deployed by IT via configuration management. Applies to every session on the machine. Cannot be excluded by developers. It's always loaded.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> macOS: /Library/Application Support/ClaudeCode/CLAUDE.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal defaults

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your preferences across all projects: coding style, error handling approach, personal shortcuts. Follows you everywhere.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ~/.claude/CLAUDE.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Project

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Team instructions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Architecture decisions, coding standards, build commands, and common workflows. Committed to source control and shared with the team. The most important one to get right.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ./CLAUDE.md or ./.claude/CLAUDE.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Local

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal project notes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your sandbox URLs, personal test data, or notes you don't want committed. Add CLAUDE.local.md to .gitignore.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ./CLAUDE.local.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For large repos, CLAUDE.md files in **subdirectories** load on demand, when Claude reads files in that directory, rather than at session start. In a monorepo, your frontend/, backend/, and test-cases/ subdirectories each carry their own CLAUDE.md with context relevant to that module. Claude loads them only when working in those directories, keeping the initial context lean.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **What to Include**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2: What to Include

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What to Include

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Write what you'd otherwise re-explain every session
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The test for inclusion is simple: if you typed it into chat last session, it belongs in CLAUDE.md. If Claude does it right without the rule, delete it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add to CLAUDE.md when Claude makes the same mistake twice, when a code review catches something Claude should have known about this codebase, when you type the same correction into chat that you typed last session, or when a new team member would need the same context to be productive. Keep it to facts Claude should hold in every session: build commands, naming conventions, architectural decisions, "always do X" rules. If an entry is a multi-step procedure or only matters for one part of the codebase, move it to a skill or a path-scoped rule instead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The pruning rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If Claude does it right **without the instruction,** delete the instruction. Bloated CLAUDE.md files degrade adherence, shorter is more effective.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Writing That Works**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3: Writing That Works

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Writing That Works

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Specific beats general, every time
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> CLAUDE.md instructions are loaded as context, not enforced configuration. How you write them determines how consistently Claude follows them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Vague: doesn't work

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Format code properly

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Too abstract to act on. Claude might interpret "properly" differently every session. Nothing about this instruction can be verified.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Specific: works

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use 2-space indentation. Run npm test before committing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Concrete enough to verify. Claude can check whether it followed the rule. Reviewers can check too.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Target **under 200 lines** per CLAUDE.md file. Longer files consume more context and reduce adherence. Use markdown headers to group related instructions. Link to documentation using `@path/to/file` syntax instead of copying content, the imported file loads at session start alongside the CLAUDE.md that references it. Run **/init** in a new project to bootstrap a CLAUDE.md automatically, Claude analyses your codebase and drafts build commands, conventions, and project structure. Refine from there.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Large Repo Patterns**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: Large Repo Patterns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Large Repo Patterns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## In a monorepo, the hierarchy works for you
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Enterprise client repos are rarely a single codebase. The CLAUDE.md hierarchy is designed for this. Each module carries its own context, and Claude loads it only when relevant.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A well-structured enterprise monorepo might carry CLAUDE.md files at the monorepo root (system overview, team structure, modernisation strategy), at each service boundary (API design, data models, service architecture for the backend; UI patterns and component library for the frontend), and in the test-cases directory (coverage requirements, automation strategy). The **root-level CLAUDE.md** loads at every session. The **subdirectory files** load on demand when Claude touches files in that area. If another team's CLAUDE.md files are getting picked up and creating noise, use `claudeMdExcludes` in your local settings to skip them, this works from any scope except managed policy.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Check your understanding**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 5: Interaction + Artifact + Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four statements about CLAUDE.md. True or false?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are the misconceptions that show up most often when teams first configure Claude Code on an engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activity · True or false? Select an answer for each statement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "CLAUDE.md instructions are enforced. Claude must follow them regardless of what happens in the session."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. CLAUDE.md content is loaded as context, not enforced configuration. Claude reads it and tries to follow it, but there's no guarantee of strict compliance, especially for vague or conflicting instructions. For hard enforcement at a lifecycle event, write a hook instead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "A project CLAUDE.md is the right place to store personal sandbox URLs and test data."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. Project CLAUDE.md is committed to source control and shared with the team. Personal and machine-specific notes belong in CLAUDE.local.md, which should be added to .gitignore, so it never leaves your machine.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Running /init in a project that already has a CLAUDE.md will overwrite the existing file."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. If a CLAUDE.md already exists, /init suggests improvements rather than overwriting. It's safe to run at any point in the engagement as a way to catch things Claude has inferred about the project that you haven't written down yet.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Developers can exclude an organisation-wide managed CLAUDE.md using claudeMdExcludes in their local settings."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. claudeMdExcludes works on user, project, and local CLAUDE.md files, but managed policy files cannot be excluded. That's by design: if an IT team deployed an org-wide CLAUDE.md, it applies to every session on the machine, and individual developers cannot opt out.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The key distinction:** CLAUDE.md shapes Claude's behaviour. It is not a constraint layer. For behaviour you need to enforce unconditionally, use hooks (which run as shell commands at fixed lifecycle events) or managed settings (which apply before Claude ever runs). CLAUDE.md is powerful for the vast majority of team and project guidance, just write specific, concise, verifiable instructions and prune them when they're no longer needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The Whitmore Engagement**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 6: Branching Scenario (The Whitmore Engagement)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Whitmore Engagement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You're four days into a new engagement at Whitmore Group, configuring how Claude remembers this codebase. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Credibility · **0** / 6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 3 · The architecture log

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Whitmore's platform team has a **60-page architectural decision log**. They want Claude to know all of it. How do you handle it in CLAUDE.md?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Paste the full log

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Paste the full 60 pages into CLAUDE.md.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Summarise and @-reference

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write a 3-paragraph architecture summary and reference the full doc with @docs/architecture.md.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Build commands only

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skip architecture: just add build commands and test runners.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 2 of 3 · A recurring mistake

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two weeks in, Claude keeps suggesting a **deprecated ORM pattern** the team migrated away from 6 months ago. What do you do?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Escalate to Anthropic

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Escalate to Anthropic: this is a model behaviour issue.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add a 'What NOT to do' entry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add a 'What NOT to do' entry to CLAUDE.md explicitly calling out the deprecated pattern.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Correct it every session

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Correct it every session in the conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 3 of 3 · Scaling the file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A Whitmore engineer asks: **'Our CLAUDE.md is getting long. Should I split out the personal preferences?'** What do you advise?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Move to the User-level file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal preferences belong in the User-level CLAUDE.md (~/.claude/CLAUDE.md), not the repo CLAUDE.md.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keep one file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keep everything in one CLAUDE.md for simplicity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Delete them

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal preferences don't belong in Claude at all.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps DEBRIEF

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement debrief

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 0 / 6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The path you took

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reset simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact · Lesson 2 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE.md + Slash Command Catalogue

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE.md + Slash Command Catalogue

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> By the end of this course you'll have a configured CLAUDE.md and a custom slash command ready to deploy on a client engagement. This lesson contributes the **repo-level CLAUDE.md** for your sample project.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Create a CLAUDE.md in the root of your sample repo. Use a `## Build & Test` section first, write the exact commands needed to build and run tests. These are the instructions Claude needs in every session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add a `## Architecture` section. Write 2–3 sentences on project structure and any non-obvious architectural decisions. Use `@path/to/doc` to reference existing documentation rather than duplicating it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add a `## Code Style` section with 2–3 specific, verifiable rules. Apply the vague-to-specific test: each rule should be checkable. If you'd have to make a judgment call to verify it, it's too vague.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 5 COMPLETE You can now teach Claude your repo. *Every session.* The **CLAUDE.md hierarchy** lets you layer instructions from org-wide policy down to personal project notes. Write specific, concise, verifiable rules, and prune them when they're no longer needed. That's the whole discipline. UP NEXT · LESSON 3 settings.json vs. settings.local.json conventions Two files, one shared with the team and one personal. The most common configuration mistake on a new engagement is getting them confused.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
