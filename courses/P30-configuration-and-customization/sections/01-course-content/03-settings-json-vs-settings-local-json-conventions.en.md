# 1.3 — settings.json vs. settings.local.json conventions

- **Source:** https://anthropic-partners.skilljar.com/configuration-and-customization/486602

---

Lesson 3 of 5 · Configuration and customization

settings.json vs. settings.local.json conventions

LESSON 3 OF 5 · CONFIGURATION AND CUSTOMIZATION

## Two files. One shared, one yours.

By the end of this lesson, you'll know exactly what belongs in the shared settings file and what belongs in your personal one, so you never accidentally commit a personal override into the team config.

SHOW ALL TOPICS BUTTON

Prefer to scroll? Show all topics

INITIAL DOWN ARROW — begins carousel at Topic 1

Begin: **The Two Files**

topic-0 placeholder: hero extracted above

TOPIC 1: The Two Files

The Two Files

## Same format, opposite purposes

Both files use the same JSON format and live in the `.claude/` directory of your project. The difference is entirely about ownership and visibility.

Shared · .claude/settings.json

The team's configuration

Committed to git. Every developer who clones this repo picks up these settings automatically. Use for anything that should apply consistently across the whole team.

- Permission allow/deny rules

- Hook definitions

- Approved MCP server configurations

- Company announcements

Personal · .claude/settings.local.json

Your configuration

Gitignored automatically when Claude Code creates it. Never committed. Use for personal overrides, experimental configurations, and anything machine-specific.

- Personal permission mode preferences

- Experimental config you're testing

- Machine-specific tool paths

- Excluding noise from other teams' CLAUDE.md files

NAV DOWN

Next: **What Goes Where**

TOPIC 2: What Goes Where (code block)

NAV UP

What Goes Where

## If it only works on your machine, it doesn't go in the shared file

Here's a well-structured project settings file for a team deployment. This is what you'd commit to the repo at the start of an engagement.

.claude/settings.json · committed to git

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

Notice what's **not** in the shared file: the `model` preference (that's a user setting), environment variables with credentials (never in a committed file), and any `defaultMode` override (that goes in the developer's local file). The `$schema` line enables autocomplete and inline validation in VS Code and Cursor, worth including in every project settings file you set up for a client.

NAV DOWN

Next: **Permissions Structure**

TOPIC 3: Permissions Structure

NAV UP

Permissions Structure

## Deny evaluates first. Then ask. Then allow.

Permission rules follow a fixed evaluation order, and they merge across scopes rather than override. A developer's local allow list adds to the project's rules; it doesn't replace them.

1

*Deny* rules evaluated first

If any deny rule matches the tool use, it's blocked, regardless of what allow rules say. Use deny to protect sensitive files and block risky commands. Example: `Read(./.env)`

2

*Ask* rules evaluated next

If no deny rule matches but an ask rule does, Claude prompts for confirmation. Useful for potentially risky operations you want humans to approve. Example: `Bash(git push *)`

3

*Allow* rules evaluated next

If a matching allow rule exists, the tool use proceeds without a prompt. Use for safe, commonly used commands you don't want interrupting the workflow. Example: `Bash(npm run test *)`

4

*Default*: ask

No rule matched. Claude asks for confirmation. This is the safe default: unknown tool uses require human approval.

NAV DOWN

Next: **Scenario**

TOPIC 4: Interaction + Practice + Artifact

NAV UP

Scenario

## Where does this configuration decision belong?

Apply what you've learned to a real deployment decision.

Decision · Scenario

A team of 15 developers is starting a Claude Code deployment. The lead architect wants to **pre-approve npm run test and npm run lint for everyone** and **block curl commands**. They also want individual developers to be able to experiment with additional allow rules on their own machines without affecting anyone else. What's the right approach?

A · Put all rules in each developer's ~/.claude/settings.json

Distribute the settings file to each developer's user settings so they all start with the same configuration.

B · Team rules in .claude/settings.json; personal experiments in .claude/settings.local.json

Commit the shared allow/deny rules to the repo. Tell developers to use the local file for their own additions.

C · Put everything in .claude/settings.local.json to keep it flexible

Use local settings for all configuration so developers can adjust as needed.

**Correct: commit team rules to the project file, use local for personal additions.** The project `.claude/settings.json` is the right place for the shared allow/deny rules, every developer who clones the repo gets them automatically, with no manual distribution needed. The local file is gitignored, so developers can add personal allow rules without any risk of accidentally committing them or affecting colleagues. Option A (user settings) would require manually syncing the file to 15 machines and wouldn't automatically apply to new team members.

NAV DOWN

Next: **Permission Architecture at Apex**

TOPIC 5: Branching Scenario (Permission Architecture at Apex)

NAV UP

Scenario · Make the call

## Permission architecture at Apex

Apex Logistics is three weeks from go-live and you're configuring Claude Code for the platform team. Three decisions, six points. Choices have consequences.

Simulation

Apex Logistics · Platform deployment

You're configuring the deployment now. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

Credibility · **0** / 6

STEP 1

1

Decision 1 of 3 · Cross-machine guardrail

Apex security requires **WebFetch(domain:internal-ledger.apex.com)** blocked across every engineer's machine, not just the platform repo. Where does this go?

Choose your move

A

Put a deny rule in .claude/settings.json

A project-scope deny rule the platform repo inherits on clone.

Select

B

Configure it as a managed policy via IT

An org-wide policy IT pushes to every machine, above project and local config.

Select

C

Add it to each developer's settings.local.json

Ask every engineer to add the deny rule to their own gitignored file.

Select

STEP 2

2

Decision 2 of 3 · Testing an MCP server

You want to test a **new internal MCP server** locally before recommending it to the team. Where do you configure it?

Choose your move

A

Add it to .claude/settings.json

Commit the server to the shared project config straight away.

Select

B

Add it to .claude/settings.local.json

Configure it in your gitignored local file, scoped to this project.

Select

C

Add it to ~/.claude/settings.json

Add it to your user settings so it loads in every project you open.

Select

STEP 3

3

Decision 3 of 3 · A team-wide allow rule

The team agrees to pre-approve **Bash(docker compose up *)** for all developers. Where does the allow rule go?

Choose your move

A

.claude/settings.json

Commit the allow rule to the shared project config.

Select

B

.claude/settings.local.json for everyone

Have each developer add the same allow rule to their own local file.

Select

C

Leave it unconfigured and approve manually each time

Skip the rule and approve the command by hand on every run.

Select

/cs-sim-steps DEBRIEF

Deployment debrief

0 / 6

The path you took

Reset simulation

/cs-sim

Lesson 3 of 5 complete Team settings in one place. *Personal in another.* The distinction between **settings.json** and **settings.local.json** is simple, but getting it wrong creates configuration drift across the team. Commit the shared baseline, let individuals extend it locally, and the deployment stays consistent. UP NEXT · LESSON 4 Custom slash commands Anything you prompt Claude to do more than twice is a candidate for a custom command. You'll build one from scratch in the next lesson.

Score:0/15
