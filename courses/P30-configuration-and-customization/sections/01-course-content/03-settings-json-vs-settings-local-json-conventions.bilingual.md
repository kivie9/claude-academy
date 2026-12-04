# 1.3 — settings.json vs. settings.local.json conventions
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Configuration and Customization · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/configuration-and-customization/486602
- **Bản tiếng Anh nguyên gốc:** [`03-settings-json-vs-settings-local-json-conventions.en.md`](./03-settings-json-vs-settings-local-json-conventions.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Lesson 3 of 5 · Configuration and customization

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> settings.json vs. settings.local.json conventions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 3 OF 5 · CONFIGURATION AND CUSTOMIZATION

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two files. One shared, one yours.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you'll know exactly what belongs in the shared settings file and what belongs in your personal one, so you never accidentally commit a personal override into the team config.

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
> Begin: **The Two Files**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> topic-0 placeholder: hero extracted above

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1: The Two Files

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Two Files

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Same format, opposite purposes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Both files use the same JSON format and live in the `.claude/` directory of your project. The difference is entirely about ownership and visibility.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Shared · .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The team's configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Committed to git. Every developer who clones this repo picks up these settings automatically. Use for anything that should apply consistently across the whole team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Permission allow/deny rules
> - Hook definitions
> - Approved MCP server configurations
> - Company announcements

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal · .claude/settings.local.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Gitignored automatically when Claude Code creates it. Never committed. Use for personal overrides, experimental configurations, and anything machine-specific.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Personal permission mode preferences
> - Experimental config you're testing
> - Machine-specific tool paths
> - Excluding noise from other teams' CLAUDE.md files

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **What Goes Where**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2: What Goes Where (code block)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What Goes Where

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## If it only works on your machine, it doesn't go in the shared file
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's a well-structured project settings file for a team deployment. This is what you'd commit to the repo at the start of an engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.json · committed to git

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
// .claude/settings.json (shared with the team)

{
  
"$schema"
: 
"https://json.schemastore.org/claude-code-settings.json"
,
  
"permissions"
: {
    
"allow"
: [
      
"Bash(npm run lint)"
,
      
"Bash(npm run test *)"
,
      
"Bash(git status)"
,
      
"Bash(git log *)"

    ],
    
"deny"
: [
      
"Bash(curl *)"
,
      
"Read(./.env)"
,
      
"Read(./.env.*)"
,
      
"Read(./secrets/**)"

    ]
  },
  
"companyAnnouncements"
: [
    
"Review our coding guidelines at docs.acme.com/claude"

  ]
}
```

> **EN:**
> Notice what's **not** in the shared file: the `model` preference (that's a user setting), environment variables with credentials (never in a committed file), and any `defaultMode` override (that goes in the developer's local file). The `$schema` line enables autocomplete and inline validation in VS Code and Cursor, worth including in every project settings file you set up for a client.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Permissions Structure**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3: Permissions Structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Permissions Structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Deny evaluates first. Then ask. Then allow.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Permission rules follow a fixed evaluation order, and they merge across scopes rather than override. A developer's local allow list adds to the project's rules; it doesn't replace them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Deny* rules evaluated first

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If any deny rule matches the tool use, it's blocked, regardless of what allow rules say. Use deny to protect sensitive files and block risky commands. Example: `Read(./.env)`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Ask* rules evaluated next

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If no deny rule matches but an ask rule does, Claude prompts for confirmation. Useful for potentially risky operations you want humans to approve. Example: `Bash(git push *)`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Allow* rules evaluated next

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If a matching allow rule exists, the tool use proceeds without a prompt. Use for safe, commonly used commands you don't want interrupting the workflow. Example: `Bash(npm run test *)`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Default*: ask

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No rule matched. Claude asks for confirmation. This is the safe default: unknown tool uses require human approval.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Scenario**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: Interaction + Practice + Artifact

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Where does this configuration decision belong?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Apply what you've learned to a real deployment decision.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A team of 15 developers is starting a Claude Code deployment. The lead architect wants to **pre-approve npm run test and npm run lint for everyone** and **block curl commands**. They also want individual developers to be able to experiment with additional allow rules on their own machines without affecting anyone else. What's the right approach?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Put all rules in each developer's ~/.claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Distribute the settings file to each developer's user settings so they all start with the same configuration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Team rules in .claude/settings.json; personal experiments in .claude/settings.local.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Commit the shared allow/deny rules to the repo. Tell developers to use the local file for their own additions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Put everything in .claude/settings.local.json to keep it flexible

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use local settings for all configuration so developers can adjust as needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Correct: commit team rules to the project file, use local for personal additions.** The project `.claude/settings.json` is the right place for the shared allow/deny rules, every developer who clones the repo gets them automatically, with no manual distribution needed. The local file is gitignored, so developers can add personal allow rules without any risk of accidentally committing them or affecting colleagues. Option A (user settings) would require manually syncing the file to 15 machines and wouldn't automatically apply to new team members.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV DOWN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Permission Architecture at Apex**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 5: Branching Scenario (Permission Architecture at Apex)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NAV UP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Make the call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Permission architecture at Apex
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Apex Logistics is three weeks from go-live and you're configuring Claude Code for the platform team. Three decisions, six points. Choices have consequences.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Apex Logistics · Platform deployment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You're configuring the deployment now. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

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
> Decision 1 of 3 · Cross-machine guardrail

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Apex security requires **WebFetch(domain:internal-ledger.apex.com)** blocked across every engineer's machine, not just the platform repo. Where does this go?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Put a deny rule in .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A project-scope deny rule the platform repo inherits on clone.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configure it as a managed policy via IT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An org-wide policy IT pushes to every machine, above project and local config.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add it to each developer's settings.local.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask every engineer to add the deny rule to their own gitignored file.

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
> Decision 2 of 3 · Testing an MCP server

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You want to test a **new internal MCP server** locally before recommending it to the team. Where do you configure it?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add it to .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Commit the server to the shared project config straight away.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add it to .claude/settings.local.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configure it in your gitignored local file, scoped to this project.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add it to ~/.claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add it to your user settings so it loads in every project you open.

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
> Decision 3 of 3 · A team-wide allow rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The team agrees to pre-approve **Bash(docker compose up *)** for all developers. Where does the allow rule go?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Commit the allow rule to the shared project config.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.local.json for everyone

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Have each developer add the same allow rule to their own local file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Leave it unconfigured and approve manually each time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skip the rule and approve the command by hand on every run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps DEBRIEF

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deployment debrief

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
> Lesson 3 of 5 complete Team settings in one place. *Personal in another.* The distinction between **settings.json** and **settings.local.json** is simple, but getting it wrong creates configuration drift across the team. Commit the shared baseline, let individuals extend it locally, and the deployment stays consistent. UP NEXT · LESSON 4 Custom slash commands Anything you prompt Claude to do more than twice is a candidate for a custom command. You'll build one from scratch in the next lesson.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score:0/15

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
