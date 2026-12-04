# 1.5 — Output styles
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Configuration and Customization · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/configuration-and-customization/486604
- **Bản tiếng Anh nguyên gốc:** [`05-output-styles.en.md`](./05-output-styles.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 5 OF 5 · CONFIGURATION AND CUSTOMIZATION

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Change how Claude talks to you.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you'll be able to configure an output style that fits how your team works and recognize when to write a custom one instead.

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
> Next: **Two different levers**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1: Two different levers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two different levers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## CLAUDE.md is what Claude knows . Output styles are how Claude communicates.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Both shape how Claude behaves in a session, but they operate on different things. Getting this distinction right helps you advise clients on which one to reach for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **CLAUDE.md** gives Claude project memory: architecture, conventions, build commands, team standards. It's injected into the system prompt once, at session start, and tells Claude what it needs to know about the codebase. **Output styles** modify the system prompt to change communication tone and format, not knowledge. They affect how Claude presents its work: how much explanation it adds, whether it executes proactively or waits for explicit instructions, whether it leaves TODO markers for the developer to fill in. A team can have both: a CLAUDE.md that encodes project context and an output style that matches how that team wants to work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Session start constraint

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Output styles modify the system prompt at **session start**. Changing the setting mid-session has no effect. Changes apply after `/clear` or in a new session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Built-in styles**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2: The four built-in styles

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Built-in styles

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four options. Default for most. Each other style fits a specific activation phase.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Set via `/config` in the session (saves to `settings.local.json`), or set `"outputStyle": "Explanatory"` directly in any settings file at the right scope.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Explanatory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adds "Insights" sections explaining implementation choices and codebase patterns. The right call for an adoption phase, when engineers need to understand what Claude is doing, not just accept the output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Proactive

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Executes immediately and makes reasonable assumptions rather than asking. Faster and more autonomous than Default, but still shows permission prompts for consequential actions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Learning

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Collaborative mode. Explains reasoning AND places `TODO(human)` markers at key decision points, so developers complete critical pieces rather than accepting everything wholesale.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The fourth: Default

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Standard engineering mode: efficient, precise, no added commentary. **Leave it here unless there's a specific reason to change it.** Most production teams don't need a different style once they're past initial adoption.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Custom styles**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3: Custom output styles

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Custom styles

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When none of the built-ins fit, write your own.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A custom output style is a Markdown file with YAML frontmatter, stored in `.claude/output-styles/` at project, user, or managed level.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> keep-coding-instructions: true

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adding a layer on top

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Retains Claude's built-in engineering instructions (how to scope changes, verify work, write comments) and adds your communication format on top. Use for styles like "always lead with a diagram" or "structure all output as client-ready artifacts with headers, recommendations, and next steps."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> keep-coding-instructions: false (default)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Replacing the persona entirely

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude's built-in engineering instructions are removed. Use when Claude isn't doing software engineering at all: a writing assistant, a data analyst, a requirements formatter. The default is false, so omitting the flag removes the engineering context entirely.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Three patterns that come up on GSI engagements: an **engagement docs style** that structures all output as client-ready artifacts with structured headers and next steps; a **security review style** that formats every finding with severity, file path, line number, and recommended fix; and an **onboarding mode** that adds explanatory commentary for junior developers joining mid-engagement. All three use `keep-coding-instructions: true`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Activation scenario**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: Activation scenario + Artifact + Course close

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SIMULATION

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Applied scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three output style calls across a real activation. How well do you read the room?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Getting the output style right at each phase changes whether the team adopts Claude or just tolerates it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hartfield Engineering · 3-day Claude Code activation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STICKY HUD

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activation quality **0**/6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 3 · Day 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Hartfield engineers are comfortable with code but keep interrupting to ask why Claude made specific architecture choices. The questions are slowing the session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which output style do you set for Day 1?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Explanatory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude adds "Insights" sections explaining each decision automatically

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Learning

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Collaborative mode with reasoning plus TODO markers at decision points

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Default

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Standard engineering mode, no additional commentary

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
> Decision 2 of 3 · Day three

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The team has built real confidence with Claude over two days. You're pushing toward the final deliverable before handoff. The commentary that helped on Day 1 is now overhead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How do you reconfigure for the Day 3 productivity push?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Switch to Default

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Clean engineering mode, no commentary. Let Claude work at full speed with a team that already trusts it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Switch to Proactive

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> More autonomous execution, assumes context rather than asking

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keep Explanatory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Maintains the commentary the team has been using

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
> Decision 3 of 3 · Engagement close

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hartfield's tech lead asks for a way to make Claude always produce output in their internal documentation format: structured headers, recommendations, and next-step bullets. They want this to persist for the whole team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What's the right mechanism?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Custom output style with keep-coding-instructions: true

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add a Markdown style file to .claude/output-styles/ in the project repo

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add formatting instructions to CLAUDE.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Include the format spec in the project's memory file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tell the team to include the format in every prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Document the format spec and train the team to use it each session

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps SCORE PANEL

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activation debrief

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
> /cs-sim

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ARTIFACT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact · Lesson 5 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE.md + Slash Command Catalogue

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE.md sample + slash command catalogue entry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Over five lessons, you've built the full configuration stack for a Claude Code engagement: a scope decision map (4.1), a project-level CLAUDE.md (4.2), a settings.json skeleton with permission rules (4.3), and a slash command with frontmatter and `$ARGUMENTS` (4.4). This lesson adds the final piece: **output style selection** for the activation context.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decide the appropriate output style for your sample engagement. If it's an adoption-phase activation with engineers new to Claude Code, use Explanatory. If it's a productivity-focused team that already trusts Claude, leave it as Default.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If the client needs a custom format (client-ready docs, security findings, onboarding mode), write a simple output style file and add it to `.claude/output-styles/`. Include `keep-coding-instructions: true` unless the use case is entirely non-engineering.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Review the complete set: scope decision map, CLAUDE.md, settings.json with permission rules, slash command, output style. This is the configuration deliverable you hand to the client at engagement close.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With CLAUDE.md authored and a slash command in the catalogue, this client has everything needed to onboard developers consistently and replicate the setup across any repo they bring into the engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> PRACTICE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TRY THIS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Author a CLAUDE.md and one custom slash command for a sample repo. The CLAUDE.md should include project context, coding standards, and at least one workflow instruction. The slash command should handle something you would otherwise type more than twice. Give it a description, scope its allowed tools, and drop it into **.claude/commands/**.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> COURSE CLOSE Configuration and Customization · Complete You can configure a client environment end to end. *Now configure it well.* Configuration is where engagement quality is decided, not during deployment. A well-scoped CLAUDE.md, a clear settings.json, a handful of reusable slash commands, and the right output style for the team: these are the differences between an activation that sticks and one that needs constant hand-holding. **You now have everything you need to build and deliver all of them.** Next Course Extensibility Course 5 covers how to extend Claude Code beyond its defaults: MCP servers, custom tools, and the integrations that turn a configured environment into a fully capable platform.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-topic-4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
