# 1.5 — Output styles

- **Source:** https://anthropic-partners.skilljar.com/configuration-and-customization/486604

---

HERO

LESSON 5 OF 5 · CONFIGURATION AND CUSTOMIZATION

## Change how Claude talks to you.

By the end of this lesson, you'll be able to configure an output style that fits how your team works and recognize when to write a custom one instead.

SHOW ALL TOPICS BUTTON

Prefer to scroll? Show all topics

INITIAL DOWN ARROW — begins carousel at Topic 1

Next: **Two different levers**

TOPIC 1: Two different levers

Two different levers

## CLAUDE.md is what Claude knows . Output styles are how Claude communicates.

Both shape how Claude behaves in a session, but they operate on different things. Getting this distinction right helps you advise clients on which one to reach for.

**CLAUDE.md** gives Claude project memory: architecture, conventions, build commands, team standards. It's injected into the system prompt once, at session start, and tells Claude what it needs to know about the codebase. **Output styles** modify the system prompt to change communication tone and format, not knowledge. They affect how Claude presents its work: how much explanation it adds, whether it executes proactively or waits for explicit instructions, whether it leaves TODO markers for the developer to fill in. A team can have both: a CLAUDE.md that encodes project context and an output style that matches how that team wants to work.

Session start constraint

Output styles modify the system prompt at **session start**. Changing the setting mid-session has no effect. Changes apply after `/clear` or in a new session.

NAV DOWN

Next: **Built-in styles**

TOPIC 2: The four built-in styles

NAV UP

Built-in styles

## Four options. Default for most. Each other style fits a specific activation phase.

Set via `/config` in the session (saves to `settings.local.json`), or set `"outputStyle": "Explanatory"` directly in any settings file at the right scope.

01

Explanatory

Adds "Insights" sections explaining implementation choices and codebase patterns. The right call for an adoption phase, when engineers need to understand what Claude is doing, not just accept the output.

02

Proactive

Executes immediately and makes reasonable assumptions rather than asking. Faster and more autonomous than Default, but still shows permission prompts for consequential actions.

03

Learning

Collaborative mode. Explains reasoning AND places `TODO(human)` markers at key decision points, so developers complete critical pieces rather than accepting everything wholesale.

The fourth: Default

Standard engineering mode: efficient, precise, no added commentary. **Leave it here unless there's a specific reason to change it.** Most production teams don't need a different style once they're past initial adoption.

NAV DOWN

Next: **Custom styles**

TOPIC 3: Custom output styles

NAV UP

Custom styles

## When none of the built-ins fit, write your own.

A custom output style is a Markdown file with YAML frontmatter, stored in `.claude/output-styles/` at project, user, or managed level.

keep-coding-instructions: true

Adding a layer on top

Retains Claude's built-in engineering instructions (how to scope changes, verify work, write comments) and adds your communication format on top. Use for styles like "always lead with a diagram" or "structure all output as client-ready artifacts with headers, recommendations, and next steps."

keep-coding-instructions: false (default)

Replacing the persona entirely

Claude's built-in engineering instructions are removed. Use when Claude isn't doing software engineering at all: a writing assistant, a data analyst, a requirements formatter. The default is false, so omitting the flag removes the engineering context entirely.

Three patterns that come up on GSI engagements: an **engagement docs style** that structures all output as client-ready artifacts with structured headers and next steps; a **security review style** that formats every finding with severity, file path, line number, and recommended fix; and an **onboarding mode** that adds explanatory commentary for junior developers joining mid-engagement. All three use `keep-coding-instructions: true`.

NAV DOWN

Next: **Activation scenario**

TOPIC 4: Activation scenario + Artifact + Course close

NAV UP

SIMULATION

Applied scenario

## Three output style calls across a real activation. How well do you read the room?

Getting the output style right at each phase changes whether the team adopts Claude or just tolerates it.

Simulation

Hartfield Engineering · 3-day Claude Code activation

STICKY HUD

Activation quality **0**/6

STEP 1

1

Decision 1 of 3 · Day 1

The Hartfield engineers are comfortable with code but keep interrupting to ask why Claude made specific architecture choices. The questions are slowing the session.

Which output style do you set for Day 1?

Choose your move

A

Explanatory

Claude adds "Insights" sections explaining each decision automatically

Select

B

Learning

Collaborative mode with reasoning plus TODO markers at decision points

Select

C

Default

Standard engineering mode, no additional commentary

Select

STEP 2

2

Decision 2 of 3 · Day three

The team has built real confidence with Claude over two days. You're pushing toward the final deliverable before handoff. The commentary that helped on Day 1 is now overhead.

How do you reconfigure for the Day 3 productivity push?

Choose your move

A

Switch to Default

Clean engineering mode, no commentary. Let Claude work at full speed with a team that already trusts it.

Select

B

Switch to Proactive

More autonomous execution, assumes context rather than asking

Select

C

Keep Explanatory

Maintains the commentary the team has been using

Select

STEP 3

3

Decision 3 of 3 · Engagement close

Hartfield's tech lead asks for a way to make Claude always produce output in their internal documentation format: structured headers, recommendations, and next-step bullets. They want this to persist for the whole team.

What's the right mechanism?

Choose your move

A

Custom output style with keep-coding-instructions: true

Add a Markdown style file to .claude/output-styles/ in the project repo

Select

B

Add formatting instructions to CLAUDE.md

Include the format spec in the project's memory file

Select

C

Tell the team to include the format in every prompt

Document the format spec and train the team to use it each session

Select

/cs-sim-steps SCORE PANEL

Activation debrief

0 / 6

The path you took

Reset simulation

/cs-sim

ARTIFACT

Course artifact · Lesson 5 contribution

CLAUDE.md + Slash Command Catalogue

CLAUDE.md sample + slash command catalogue entry

Over five lessons, you've built the full configuration stack for a Claude Code engagement: a scope decision map (4.1), a project-level CLAUDE.md (4.2), a settings.json skeleton with permission rules (4.3), and a slash command with frontmatter and `$ARGUMENTS` (4.4). This lesson adds the final piece: **output style selection** for the activation context.

1

Decide the appropriate output style for your sample engagement. If it's an adoption-phase activation with engineers new to Claude Code, use Explanatory. If it's a productivity-focused team that already trusts Claude, leave it as Default.

2

If the client needs a custom format (client-ready docs, security findings, onboarding mode), write a simple output style file and add it to `.claude/output-styles/`. Include `keep-coding-instructions: true` unless the use case is entirely non-engineering.

3

Review the complete set: scope decision map, CLAUDE.md, settings.json with permission rules, slash command, output style. This is the configuration deliverable you hand to the client at engagement close.

With CLAUDE.md authored and a slash command in the catalogue, this client has everything needed to onboard developers consistently and replicate the setup across any repo they bring into the engagement.

PRACTICE

Practice

TRY THIS

Author a CLAUDE.md and one custom slash command for a sample repo. The CLAUDE.md should include project context, coding standards, and at least one workflow instruction. The slash command should handle something you would otherwise type more than twice. Give it a description, scope its allowed tools, and drop it into **.claude/commands/**.

COURSE CLOSE Configuration and Customization · Complete You can configure a client environment end to end. *Now configure it well.* Configuration is where engagement quality is decided, not during deployment. A well-scoped CLAUDE.md, a clear settings.json, a handful of reusable slash commands, and the right output style for the team: these are the differences between an activation that sticks and one that needs constant hand-holding. **You now have everything you need to build and deliver all of them.** Next Course Extensibility Course 5 covers how to extend Claude Code beyond its defaults: MCP servers, custom tools, and the integrations that turn a configured environment into a fully capable platform.

/cs-topic-4
