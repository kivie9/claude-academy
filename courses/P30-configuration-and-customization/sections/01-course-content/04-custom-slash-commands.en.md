# 1.4 — Custom slash commands

- **Source:** https://anthropic-partners.skilljar.com/configuration-and-customization/486603

---

Lesson 4 of 5 · Configuration and Customization

Custom slash commands

LESSON 4 OF 5 · CONFIGURATION AND CUSTOMIZATION

## If you prompt it more than twice, make it a command.

By the end of this lesson, you'll be able to build a custom slash command from scratch and ship it as a reusable team asset.

SHOW ALL TOPICS BUTTON

Prefer to scroll? Show all topics

INITIAL DOWN ARROW — begins carousel at Topic 1

Next: **What commands are**

topic-0 placeholder: hero extracted above

TOPIC 1: What Commands Are (anatomy grid)

What Commands Are

## A command is a Markdown file with YAML frontmatter

There's no special syntax to learn. Custom slash commands turn repeated prompts into reusable, version-controlled team assets. Any `.md` file you drop into `.claude/commands/` becomes a slash command automatically. The filename determines the command name.

Location

.claude/commands/

Project-level. Committed to git. Available to every developer on the team.

Appears in Claude as /<filename>

Filename

Becomes the command name

Nest files inside folders to create namespaces.

review-pr.md → /review-pr · security/audit.md → /security:audit

Frontmatter

Optional YAML metadata

Controls behaviour: which tools the command can invoke, and what shows in the command picker.

allowed-tools · description

Arguments

$ARGUMENTS placeholder

Use it anywhere in the prompt body to pass text from the command invocation.

/review-pr 1234

NAV DOWN

Next: **Build a command**

TOPIC 2: Build a Command (code block + principle)

NAV UP

Build a Command

## From blank file to working command in four lines

Here's a complete custom command for reviewing pull requests against an engagement's security checklist. This is the kind of command worth shipping as a reusable artifact for clients.

.claude/commands/review-pr.md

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

Invoked as `/review-pr 847`. Claude substitutes `$ARGUMENTS` with `847`, restricts tool use to `Read` and `Bash(git *)`, and runs the checklist evaluation automatically.

Design principle

Write the command for the person who'll use it on the worst day of a sprint: under pressure, context-switching. The prompt body should be **specific enough to run without thinking** and short enough to read in under 30 seconds.

NAV DOWN

Next: **Team vs. personal commands**

TOPIC 3: Personal vs Project Commands

NAV UP

Scope

## Team commands vs. personal commands

Commands in `.claude/commands/` are project-level, committed to the repo and shared across the team. Personal commands live in `~/.claude/commands/` and are available in every project on that machine. Neither type requires registration or restart, Claude discovers new command files automatically. On a client engagement, the distinction matters: ship team commands to the repo as a delivery artifact, and coach individual developers to build their own personal library of shortcuts that persist across engagements.

NAV DOWN

Next: **Which command design is better?**

TOPIC 4: Decision + Artifact + Practice

NAV UP

Scenario

## Which command design is better?

A developer on a fintech client engagement wants to create a command for summarising code changes before a release. Which approach creates a more useful, reusable command?

Decision · Command Design

The developer drafts two versions of a `/release-summary` command. **Option A** has a brief prompt: "Summarise what changed in this release." **Option B** uses $ARGUMENTS for the version tag, specifies allowed tools (Read, Bash(git *)), and includes structured output format requirements and audience context (release notes for a non-technical stakeholder). Which ships as the better team command?

A · Short and flexible

The brief prompt leaves room for the developer to add context at invocation time, keeping it general-purpose.

B · Specific with $ARGUMENTS, tools, and audience

The structured version with allowed tools and output format can run without any thinking from the person using it.

**Option B is the better team command.** The whole point of a shared command is that any developer on the team can invoke it without reconstructing the prompt from scratch. Specifying the allowed tools, the $ARGUMENTS hook, and the output format in the command itself means the command runs consistently regardless of who calls it or how much context they have at that moment. Option A's flexibility is an illusion, it just pushes the cognitive work to invocation time, which defeats the purpose of building a reusable asset. For team delivery artifacts, specificity is the goal.

NAV DOWN

Next: **Command design at Vantage**

TOPIC 5: Branching Scenario (Command Design at Vantage)

NAV UP

Scenario · Make the call

## Command design at Vantage

Vantage Capital is a mid-size asset manager. You are setting up Claude Code for the quant engineering team two weeks before a major model release cycle. Three decisions, six points. Choices have consequences.

Simulation

Vantage Capital · Command rollout

You're standing up the team's command library now. **Click a card to commit to a choice.** Choices lock, consequences land, and your score travels with you. Green is the best call, orange is defensible, grey costs you.

Score · **0** / 6

STEP 1

1

Decision 1 of 3 · Where it lives

The team runs **git log --oneline -20** before every standup to review overnight changes. Where does the command belong?

Choose your move

A

~/.claude/commands/ on the lead engineer's machine

Select

B

.claude/commands/ in the repo, committed to git

Select

C

Leave it as a manual prompt, commands are for complex tasks

Select

STEP 2

2

Decision 2 of 3 · Sharpen the command

A senior quant wants a command to explain any function in the codebase. She drafts: "Explain this function." How should it be improved before shipping?

Choose your move

A

Ship it as-is, the brevity keeps it flexible

Select

B

Add $ARGUMENTS for the function name, set allowed-tools to Read, specify the audience (a quant analyst unfamiliar with this module)

Select

C

Add $ARGUMENTS only, keep everything else minimal

Select

STEP 3

3

Decision 3 of 3 · Personal or shared

One developer wants a personal command to format her notes in a specific style she uses. Where should it go?

Choose your move

A

.claude/commands/ in the team repo

Select

B

~/.claude/commands/ on her machine

Select

C

It should not be a command at all

Select

/cs-sim-steps SCORE PANEL

Scenario debrief

0 / 6

The path you took

Reset simulation

/cs-sim

Course artifact · Lesson 4 contribution

CLAUDE.md + Slash Command Catalogue

Your slash command catalogue entry

1

Write your command as a `.md` file in `.claude/commands/` of the sample repo. Use the frontmatter template from this lesson.

2

Confirm it appears in the Claude slash command picker by typing `/` in a Claude session on the repo.

3

Add a single-line description to the team's command catalogue document: command name, what it does, and which roles it's most useful for. This becomes the artifact you hand to the client at engagement close.

WRAP UP — merged into the Vantage scenario screen Lesson 4 of 5 complete A file in a folder. *A command for the team.* Custom commands are one of the highest-leverage configuration artifacts you can leave with a client. They encode institutional knowledge into the toolchain itself, so the best way to use Claude doesn't depend on whoever first figured it out. UP NEXT · LESSON 5 Output styles How outputStyle changes the way Claude communicates across every session, and how to configure it for different team workflows and client expectations.

Score:0/6
