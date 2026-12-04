# 1.1 — Configuration hierarchy and precedence

- **Source:** https://anthropic-partners.skilljar.com/configuration-and-customization/486600

---

HERO

LESSON 1 OF 5 · CONFIGURATION AND CUSTOMIZATION

## One config doesn't fit all. Four scopes solve that.

By the end of this lesson, you will know which scope wins when settings conflict and which one to reach for on a client engagement.

SHOW ALL TOPICS BUTTON

Prefer to scroll? Show all topics

INITIAL DOWN ARROW — begins carousel at Topic 1

Next: **Why four scopes?**

TOPIC 1: Why four scopes?

Topic 1 of 5

Why four scopes?

## There are four places Claude reads config, and they don't carry equal weight.

Claude Code reads configuration from four sources. When the same setting appears in more than one place, a fixed priority order decides which value applies.

The four sources are **Managed** (deployed by IT, the highest priority), **Local** (personal project overrides, git-ignored), **Project** (team-shared settings committed to the repo), and **User** (personal defaults that follow you across all projects). Each scope can only be overridden by something above it in the chain. Permissions are the exception: allow and deny lists merge across scopes rather than override, so a developer's local configuration adds to the project's rules rather than replacing them.

Working rule

Scope is an **ownership question** before it is a technical one. Who controls this setting? Who should it affect? Can they override it? Answer those three questions and the right scope picks itself.

Next: **The four scopes**

TOPIC 2: The four scopes

Back: **Why four scopes?**

Topic 2 of 5

The four scopes

## Each scope has a fixed location and a defined audience.

These two facts are what you need to choose the right one on any client engagement.

M

Managed

Deployed by IT via MDM, Group Policy, or a system-level config file. Applies to every session on the machine. Cannot be overridden by any user or project setting.

macOS: /Library/Application Support/ClaudeCode/ · Linux: /etc/claude-code/

L

Local

Personal overrides for one specific project. Git-ignored automatically when Claude Code creates the file. Applies only to you, only in this repo.

.claude/settings.local.json

P

Project

Shared team settings committed to git. Applies to everyone working on this repo. Use for allowed and denied tools, hooks, and approved MCP servers.

.claude/settings.json

U

User

Personal defaults across all your projects. Lowest priority: applies when no higher scope has set the value. Use for preferred model, editor keybindings, notification preferences.

~/.claude/settings.json

Next: **Precedence**

TOPIC 3: Precedence

Back: **The four scopes**

Topic 3 of 5

Precedence

## Managed can't be overridden. User is the last resort.

When Claude Code resolves a setting, it walks this chain from top to bottom and takes the first value it finds.

1

*Managed*: highest authority

Set by IT or DevOps via a system-level file. Applies to the whole machine. No user or project setting can override it. This is where client compliance requirements belong.

2

*CLI flags*: session-level overrides

Flags passed when launching Claude Code, such as `--allowedTools` or `--model`. Override all file-based settings for that session only. Not persisted.

3

*Local*: personal project override

`.claude/settings.local.json` in the repo. Your personal config for this project. Overrides project settings for your session only, without changing the shared file.

4

*Project*: shared team baseline

`.claude/settings.json` committed to git. Every collaborator on the repo gets these settings. Use for team standards: pre-approved commands, hooks, MCP servers.

5

*User*: personal fallback

`~/.claude/settings.json`. Applies when nothing above has set the value. The lowest priority in the chain.

Permission merge exception

Allow and deny rule lists are merged across scopes, not overridden. A `settings.local.json` allow rule adds to the project's list. A developer can expand their own permissions locally, but cannot remove a deny rule set at project or managed scope.

Next: **Choosing your scope**

TOPIC 4: Choosing your scope

Back: **Precedence**

Topic 4 of 5

Choosing your scope

## The question isn't what you're configuring. It's who owns it.

On most client engagements, the two decisions that matter most are whether a setting travels with the repo and whether it should be private to one developer.

Project scope

Travels with the repo

Any setting the whole team needs: pre-approved commands, denied tools, MCP server config, hooks. Committed to git, so every developer who checks out the repo gets it automatically. Change it once, it applies to everyone.

.claude/settings.json

Local scope

Stays on your machine

Personal config for this project: sandbox URLs, test credentials, experimental settings you're not ready to share. Git-ignored automatically. No risk of accidentally committing it or applying it to anyone else.

.claude/settings.local.json

Next: **Simulation**

TOPIC 5: Simulation

Back: **Choosing your scope**

Topic 5 of 5

Simulation · Make the call

## The Meridian Rollout

Day 3 of a Claude Code activation at Meridian Bank. Security and the development team both have requirements. Three decisions, up to 6 points.

Simulation

The Meridian Rollout

3 decisions · Up to 6 points

Credibility · **0** / 6

STEP 1

1

Decision 1 of 3 · Security requirement

Meridian Bank's security team wants to block all curl calls across every developer machine. The policy must survive a developer uninstalling and reinstalling Claude Code.

Which scope enforces that block reliably?

Choose your move

A

Managed scope

MDM-pushed policy, survives reinstall

Select

B

Project .claude/settings.json

Deny list in the repo config

Select

C

User settings

Per-machine developer preference

Select

STEP 2

2

Decision 2 of 3 · Developer preference

A developer on the Meridian team prefers a different model for their own workflow. They want to set that preference without affecting colleagues.

Which scope should they use?

Choose your move

A

Local scope

~/.claude/ stays on their machine, not committed

Select

B

User scope

Global user config, isolated to them

Select

C

Project settings.json

Visible to the whole team

Select

STEP 3

3

Decision 3 of 3 · Team allow rule

The Meridian team wants to pre-approve docker run for their deployment workflow -- for every developer, not just one.

Which scope holds that allow rule?

Choose your move

A

Project .claude/settings.json

Ships with the repo, applies to everyone

Select

B

Local scope

Per-developer checkout only

Select

C

Leave unconfigured

Approve manually each session

Select

/cs-sim-steps SCORE PANEL

Engagement debrief

0 / 6

The path you took

Reset simulation

/cs-sim

LESSON CLOSE Lesson 1 of 5 complete You know the order. *Now put something in it.* Scope is an ownership question as much as a technical one. On a client engagement, the distinction between **managed** (non-negotiable) and **project** (team baseline) is where security requirements either hold or collapse. UP NEXT · LESSON 2 CLAUDE.md: company-wide vs. repo-specific memory CLAUDE.md is how you give Claude persistent context across sessions. It has its own hierarchy. You'll learn what to put in each level and how to write instructions that actually change what Claude does.
