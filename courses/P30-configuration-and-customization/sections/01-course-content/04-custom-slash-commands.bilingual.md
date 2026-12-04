# 1.4 — Custom slash commands
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Configuration and Customization · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/configuration-and-customization/486603
- **Bản tiếng Anh nguyên gốc:** [`04-custom-slash-commands.en.md`](./04-custom-slash-commands.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Lesson 4 of 5 · Configuration and Customization

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Custom slash commands

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 4 OF 5 · CONFIGURATION AND CUSTOMIZATION

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## If you prompt it more than twice, make it a command.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you'll be able to build a custom slash command from scratch and ship it as a reusable team asset.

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
> Next: **What commands are**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> topic-0 placeholder: hero extracted above

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1: What Commands Are (anatomy grid)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What Commands Are

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A command is a Markdown file with YAML frontmatter
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> There's no special syntax to learn. Custom slash commands turn repeated prompts into reusable, version-controlled team assets. Any `.md` file you drop into `.claude/commands/` becomes a slash command automatically. The filename determines the command name.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Location

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/commands/

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Project-level. Committed to git. Available to every developer on the team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Appears in Claude as /<filename>

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Filename

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Becomes the command name

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Nest files inside folders to create namespaces.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> review-pr.md → /review-pr · security/audit.md → /security:audit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Frontmatter

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Optional YAML metadata

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Controls behaviour: which tools the command can invoke, and what shows in the command picker.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> allowed-tools · description

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Arguments

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> $ARGUMENTS placeholder

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use it anywhere in the prompt body to pass text from the command invocation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /review-pr 1234

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Build a command**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2: Build a Command (code block + principle)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Build a Command

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## From blank file to working command in four lines
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's a complete custom command for reviewing pull requests against an engagement's security checklist. This is the kind of command worth shipping as a reusable artifact for clients.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/commands/review-pr.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
---


description
: 
Review a pull request against the security checklist


allowed-tools
: 
Read, Bash(git *)


---



## PR Review: $ARGUMENTS


You are reviewing PR 
$ARGUMENTS
 against Acme Corp's security checklist.

Run `git diff main` to inspect the changed files, then evaluate:

- No credentials, tokens, or API keys in changed files
- No new 
eval()
 or dynamic code execution patterns
- No new external network calls without logging
- Dependency changes have corresponding security review notes

Summarise your findings as: approved / needs changes / blocked.
For each finding, cite the specific file and line number.
```

> **EN:**
> Invoked as `/review-pr 847`. Claude substitutes `$ARGUMENTS` with `847`, restricts tool use to `Read` and `Bash(git *)`, and runs the checklist evaluation automatically.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Design principle

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write the command for the person who'll use it on the worst day of a sprint: under pressure, context-switching. The prompt body should be **specific enough to run without thinking** and short enough to read in under 30 seconds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Team vs. personal commands**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3: Personal vs Project Commands

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Team commands vs. personal commands
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Commands in `.claude/commands/` are project-level, committed to the repo and shared across the team. Personal commands live in `~/.claude/commands/` and are available in every project on that machine. Neither type requires registration or restart, Claude discovers new command files automatically. On a client engagement, the distinction matters: ship team commands to the repo as a delivery artifact, and coach individual developers to build their own personal library of shortcuts that persist across engagements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Which command design is better?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: Decision + Artifact + Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Which command design is better?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A developer on a fintech client engagement wants to create a command for summarising code changes before a release. Which approach creates a more useful, reusable command?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Command Design

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The developer drafts two versions of a `/release-summary` command. **Option A** has a brief prompt: "Summarise what changed in this release." **Option B** uses $ARGUMENTS for the version tag, specifies allowed tools (Read, Bash(git *)), and includes structured output format requirements and audience context (release notes for a non-technical stakeholder). Which ships as the better team command?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Short and flexible

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The brief prompt leaves room for the developer to add context at invocation time, keeping it general-purpose.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Specific with $ARGUMENTS, tools, and audience

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The structured version with allowed tools and output format can run without any thinking from the person using it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Option B is the better team command.** The whole point of a shared command is that any developer on the team can invoke it without reconstructing the prompt from scratch. Specifying the allowed tools, the $ARGUMENTS hook, and the output format in the command itself means the command runs consistently regardless of who calls it or how much context they have at that moment. Option A's flexibility is an illusion, it just pushes the cognitive work to invocation time, which defeats the purpose of building a reusable asset. For team delivery artifacts, specificity is the goal.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Command design at Vantage**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 5: Branching Scenario (Command Design at Vantage)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Make the call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Command design at Vantage
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Vantage Capital is a mid-size asset manager. You are setting up Claude Code for the quant engineering team two weeks before a major model release cycle. Three decisions, six points. Choices have consequences.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Vantage Capital · Command rollout

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You're standing up the team's command library now. **Click a card to commit to a choice.** Choices lock, consequences land, and your score travels with you. Green is the best call, orange is defensible, grey costs you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score · **0** / 6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 3 · Where it lives

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The team runs **git log --oneline -20** before every standup to review overnight changes. Where does the command belong?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ~/.claude/commands/ on the lead engineer's machine

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/commands/ in the repo, committed to git

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Leave it as a manual prompt, commands are for complex tasks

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
> Decision 2 of 3 · Sharpen the command

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A senior quant wants a command to explain any function in the codebase. She drafts: "Explain this function." How should it be improved before shipping?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ship it as-is, the brevity keeps it flexible

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add $ARGUMENTS for the function name, set allowed-tools to Read, specify the audience (a quant analyst unfamiliar with this module)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add $ARGUMENTS only, keep everything else minimal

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
> Decision 3 of 3 · Personal or shared

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One developer wants a personal command to format her notes in a specific style she uses. Where should it go?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/commands/ in the team repo

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ~/.claude/commands/ on her machine

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It should not be a command at all

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps SCORE PANEL

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario debrief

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
> Course artifact · Lesson 4 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE.md + Slash Command Catalogue

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your slash command catalogue entry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write your command as a `.md` file in `.claude/commands/` of the sample repo. Use the frontmatter template from this lesson.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Confirm it appears in the Claude slash command picker by typing `/` in a Claude session on the repo.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add a single-line description to the team's command catalogue document: command name, what it does, and which roles it's most useful for. This becomes the artifact you hand to the client at engagement close.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> WRAP UP — merged into the Vantage scenario screen Lesson 4 of 5 complete A file in a folder. *A command for the team.* Custom commands are one of the highest-leverage configuration artifacts you can leave with a client. They encode institutional knowledge into the toolchain itself, so the best way to use Claude doesn't depend on whoever first figured it out. UP NEXT · LESSON 5 Output styles How outputStyle changes the way Claude communicates across every session, and how to configure it for different team workflows and client expectations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score:0/6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
