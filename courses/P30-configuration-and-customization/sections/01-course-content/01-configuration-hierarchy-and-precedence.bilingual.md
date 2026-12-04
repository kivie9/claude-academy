# 1.1 — Configuration hierarchy and precedence
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Configuration and Customization · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/configuration-and-customization/486600
- **Bản tiếng Anh nguyên gốc:** [`01-configuration-hierarchy-and-precedence.en.md`](./01-configuration-hierarchy-and-precedence.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 1 OF 5 · CONFIGURATION AND CUSTOMIZATION

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## One config doesn't fit all. Four scopes solve that.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you will know which scope wins when settings conflict and which one to reach for on a client engagement.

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
> Next: **Why four scopes?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1: Why four scopes?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Topic 1 of 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why four scopes?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## There are four places Claude reads config, and they don't carry equal weight.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Code reads configuration from four sources. When the same setting appears in more than one place, a fixed priority order decides which value applies.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The four sources are **Managed** (deployed by IT, the highest priority), **Local** (personal project overrides, git-ignored), **Project** (team-shared settings committed to the repo), and **User** (personal defaults that follow you across all projects). Each scope can only be overridden by something above it in the chain. Permissions are the exception: allow and deny lists merge across scopes rather than override, so a developer's local configuration adds to the project's rules rather than replacing them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scope is an **ownership question** before it is a technical one. Who controls this setting? Who should it affect? Can they override it? Answer those three questions and the right scope picks itself.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The four scopes**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2: The four scopes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Why four scopes?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Topic 2 of 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The four scopes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Each scope has a fixed location and a defined audience.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These two facts are what you need to choose the right one on any client engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> M

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Managed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deployed by IT via MDM, Group Policy, or a system-level config file. Applies to every session on the machine. Cannot be overridden by any user or project setting.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> macOS: /Library/Application Support/ClaudeCode/ · Linux: /etc/claude-code/

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> L

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Local

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal overrides for one specific project. Git-ignored automatically when Claude Code creates the file. Applies only to you, only in this repo.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.local.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> P

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Project

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Shared team settings committed to git. Applies to everyone working on this repo. Use for allowed and denied tools, hooks, and approved MCP servers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> U

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal defaults across all your projects. Lowest priority: applies when no higher scope has set the value. Use for preferred model, editor keybindings, notification preferences.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ~/.claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Precedence**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3: Precedence

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The four scopes**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Topic 3 of 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Precedence

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Managed can't be overridden. User is the last resort.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When Claude Code resolves a setting, it walks this chain from top to bottom and takes the first value it finds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Managed*: highest authority

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set by IT or DevOps via a system-level file. Applies to the whole machine. No user or project setting can override it. This is where client compliance requirements belong.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *CLI flags*: session-level overrides

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flags passed when launching Claude Code, such as `--allowedTools` or `--model`. Override all file-based settings for that session only. Not persisted.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Local*: personal project override

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `.claude/settings.local.json` in the repo. Your personal config for this project. Overrides project settings for your session only, without changing the shared file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Project*: shared team baseline

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `.claude/settings.json` committed to git. Every collaborator on the repo gets these settings. Use for team standards: pre-approved commands, hooks, MCP servers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *User*: personal fallback

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `~/.claude/settings.json`. Applies when nothing above has set the value. The lowest priority in the chain.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Permission merge exception

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow and deny rule lists are merged across scopes, not overridden. A `settings.local.json` allow rule adds to the project's list. A developer can expand their own permissions locally, but cannot remove a deny rule set at project or managed scope.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Choosing your scope**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: Choosing your scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Precedence**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Topic 4 of 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choosing your scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The question isn't what you're configuring. It's who owns it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> On most client engagements, the two decisions that matter most are whether a setting travels with the repo and whether it should be private to one developer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Project scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Travels with the repo

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Any setting the whole team needs: pre-approved commands, denied tools, MCP server config, hooks. Committed to git, so every developer who checks out the repo gets it automatically. Change it once, it applies to everyone.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Local scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Stays on your machine

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal config for this project: sandbox URLs, test credentials, experimental settings you're not ready to share. Git-ignored automatically. No risk of accidentally committing it or applying it to anyone else.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.local.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Simulation**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 5: Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Choosing your scope**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Topic 5 of 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation · Make the call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Meridian Rollout
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Day 3 of a Claude Code activation at Meridian Bank. Security and the development team both have requirements. Three decisions, up to 6 points.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Meridian Rollout

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3 decisions · Up to 6 points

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
> Decision 1 of 3 · Security requirement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Meridian Bank's security team wants to block all curl calls across every developer machine. The policy must survive a developer uninstalling and reinstalling Claude Code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which scope enforces that block reliably?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Managed scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MDM-pushed policy, survives reinstall

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Project .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deny list in the repo config

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Per-machine developer preference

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
> Decision 2 of 3 · Developer preference

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer on the Meridian team prefers a different model for their own workflow. They want to set that preference without affecting colleagues.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which scope should they use?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Local scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ~/.claude/ stays on their machine, not committed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Global user config, isolated to them

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Project settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Visible to the whole team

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
> Decision 3 of 3 · Team allow rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Meridian team wants to pre-approve docker run for their deployment workflow -- for every developer, not just one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which scope holds that allow rule?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Project .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ships with the repo, applies to everyone

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Local scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Per-developer checkout only

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Leave unconfigured

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Approve manually each session

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps SCORE PANEL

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
> /cs-sim

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE Lesson 1 of 5 complete You know the order. *Now put something in it.* Scope is an ownership question as much as a technical one. On a client engagement, the distinction between **managed** (non-negotiable) and **project** (team baseline) is where security requirements either hold or collapse. UP NEXT · LESSON 2 CLAUDE.md: company-wide vs. repo-specific memory CLAUDE.md is how you give Claude persistent context across sessions. It has its own hierarchy. You'll learn what to put in each level and how to write instructions that actually change what Claude does.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
