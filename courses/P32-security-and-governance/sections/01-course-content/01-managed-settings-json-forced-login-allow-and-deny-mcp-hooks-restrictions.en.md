# 1.1 — Managed-settings.json: forced login, allow and deny MCP, hooks restrictions

- **Source:** https://anthropic-partners.skilljar.com/security-and-governance/486613

---

HERO

LESSON 1 OF 6 · SECURITY AND GOVERNANCE

## The policy file users cannot override

By the end of this lesson, you can configure managed-settings.json for a new client deployment and know which controls to set before anyone logs in.

CLIENT PERSONA: FinCo

Your client

## FinCo Financial Services

FinCo is a 1,800-developer financial services firm modernizing core banking infrastructure. They are AWS-native, running all workloads in us-east-1 and us-west-2. They use Okta for identity management and SSO, and Jamf for macOS device management. Their security team has three non-negotiables before any new tooling can go live: all data processing must stay within approved AWS regions, every developer account must trace back to Okta, and any new AI tooling must clear a written security review. This is the client context for the security questionnaire you will build across Course 6.

SECTION 1: The governance layer

The governance layer

## managed-settings.json sits above everything. No user or project setting can override it .

1

Managed settings

IT-enforced via MDM or server push. Cannot be overridden by any other layer. This is where the organization's non-negotiable policy lives.

2

Command line arguments

Session-level overrides, applied when the CLI is invoked. Useful for automation scripts but temporary.

3

Local project settings

.claude/settings.local.json: developer-level, typically not committed to source control.

4

Shared project settings

.claude/settings.json: committed to source control, shared across the team.

5

User settings

~/.claude/settings.json: personal preferences, the lowest priority layer.

To remember

Every other settings layer serves the individual. managed-settings.json serves the organization. A developer can configure their personal settings.json, but **managed-settings.json means they cannot undo what the admin set.**

Try it · who wins?

Each layer wants to set the same value. Toggle a layer to "set" it and watch which one actually takes effect. The admin sets the managed layer first.

setting: autoUpdates

Managed settings

managed-settings.json · IT-enforced

Command line arguments

--setting · session only

Local project settings

.claude/settings.local.json

Shared project settings

.claude/settings.json

User settings

~/.claude/settings.json · personal

Nothing set yet. Set a value at one or more layers to see which wins.

Reset

SECTION 2: Delivery mechanisms

Delivery mechanisms

## Three ways to push it. Which one fits depends on the client's device management setup.

01

Server-managed

Pushed via the Claude.ai admin console (available on Teams and Enterprise plans), making it the right choice for organizations without existing MDM infrastructure.

**Fits a client who:** wants central control without standing up device management. The simplest path when there's no Jamf or Intune already in place. Enterprise unlocks the full managed-settings feature set; Teams provides basic admin console access.

02

MDM / OS policies

macOS managed preferences via Jamf; Windows registry via Intune or Group Policy. Best for organizations with existing device management in place.

**Fits a client who:** already manages developer endpoints. FinCo runs Jamf for macOS, so this is the natural fit for their rollout, no new infrastructure required.

03

File-based

Manual filesystem install to system directories. Appropriate for pilots, smaller deployments, or staged testing before a full MDM rollout.

**Fits a client who:** is testing before committing. Good for a pilot cohort, but it doesn't scale, plan the move to MDM or server-managed before a full deployment.

SECTION 3: Day 0 controls

Day 0 controls

## Lock down authentication and MCP access before anyone touches a keyboard .

Auth

forceLoginMethod

Enforces "claudeai" or "console" authentication. Blocks API key login, which bypasses SSO and audit controls.

**For FinCo:** set to `"claudeai"` so every login routes through Okta SSO. An API key would sidestep their "every account traces back to Okta" requirement.

Auth

forceLoginOrgUUID

Login fails unless the account belongs to the specified organization UUID. Prevents access from shadow personal accounts on the company domain.

**For FinCo:** pins logins to the corporate org, so a developer can't quietly sign in with a personal Claude account that happens to use their work email.

MCP

allowedMcpServers

Allowlist of approved MCP server names. An empty array enforces total lockdown: no MCP connections of any kind.

**For FinCo:** start narrow. An explicit allowlist (or an empty array during review) means no MCP server runs until the security team has signed off on it.

MCP

allowManagedMcpServersOnly

Only admin-defined MCP servers can be active. User-added servers are blocked regardless of the allowlist state.

**For FinCo:** this is the category-level control. It closes the whole class of "developer added their own server" risk, not just one server at a time. The answer to this lesson's scenario.

SECTION 4: Beyond Day 0

Beyond Day 0

## Hooks, permissions, version pinning, and org instructions complete the policy .

01

Hooks controls

allowManagedHooksOnly and disableAllHooks control which pre- and post-task scripts are permitted to run.

**Why it matters:** hooks run arbitrary scripts around tasks. `allowManagedHooksOnly` lets the org ship approved automation while blocking anything a developer wires up on their own.

02

Permission controls

allowManagedPermissionRulesOnly and disableAutoMode prevent users from overriding tool approval rules or enabling auto-accept globally.

**Why it matters:** `disableAutoMode` stops a developer from turning off the approval prompts entirely, keeping a human in the loop on tool calls in a regulated environment.

03

Version enforcement

requiredMinimumVersion and requiredMaximumVersion pin the CLI version range and exit at startup if the installed version falls outside it.

**Why it matters:** for clients with tested-version compliance rules, this is enforcement, not documentation. Claude Code refuses to start outside the approved range.

04

Org CLAUDE.md

The claudeMd key injects organization-wide instructions into every session as managed memory, applied before any project or user CLAUDE.md file.

**Why it matters:** because it loads first and can't be overridden, it's the place for non-negotiable instructions, not preferences a developer can quietly ignore.

SECTION 5: Org instructions best practices

Org instructions: what to write

## The managed CLAUDE.md sets policy. Four principles for writing it well.

01

Policy, not preferences

Security requirements, compliance rules, and IP handling constraints belong here. Coding style and output format preferences belong in project CLAUDE.md.

**The test:** would violating this create a compliance or legal issue? If yes, it's org instructions. If no, it belongs at the project or user layer where developers can adjust it.

02

Use Claude to draft them

Share the client's acceptable use policy or data handling guidelines with Claude and ask it to produce a draft managed CLAUDE.md. Then review and tighten.

**Why this works:** Claude produces instructions calibrated to the client's own language and policy structure. The consultant's job becomes editing and approving rather than writing from scratch.

03

Avoid over-restriction

Overly prescriptive org instructions degrade output quality and create developer friction. Constrain what must be constrained; leave Claude room to operate within those bounds.

**In practice:** a security team that adds 30 lines of stylistic rules alongside 3 compliance requirements buries the signal. Claude will attempt to satisfy all instructions equally, diluting the ones that actually matter.

04

Include the why

Add brief context alongside each constraint — "due to regulatory requirements" or "per our IP policy." Developers who understand a limitation are less likely to work around it.

**Secondary benefit:** rationale lines make org instructions easier to audit and update when policies change. A constraint without context is harder to evaluate when someone asks whether it still applies.

INTERACTION: Decision / Scenario

Check your understanding · Beyond Day 0

Two controls that hold

**requiredMinimumVersion** is an enforcement mechanism, not documentation: Claude Code exits at startup if the version falls outside the configured range. **Managed CLAUDE.md** loads before any personal or project CLAUDE.md and cannot be overridden by lower-priority layers.

Decision · Scenario

A client's security team flags that some developers have connected a personal GitHub MCP server that accesses repositories outside the approved list. You need to **add one setting to managed-settings.json to close this category of risk**. Which one?

A · disableAllHooks: true

Prevents any hook scripts from running during tasks.

B · allowManagedMcpServersOnly: true

Only admin-defined MCP servers can be active, regardless of what users add.

C · Add the server name to deniedMcpServers

Blocks this specific server by name.

D · forceLoginMethod: "claudeai"

Enforces SSO authentication method.

allowManagedMcpServersOnly addresses the category, not just the symptom. Denying one server by name still leaves the door open for any other unapproved server a developer might add next. This setting ensures only what the admin explicitly approves can be active, closing the class of risk rather than patching individual instances.

LESSON CLOSE LESSON 1 OF 6 COMPLETE The policy file is configured. Now *set the permission rules inside it*. You can now explain the **settings hierarchy**, configure the **Day 0 controls**, and push managed-settings.json via the right delivery mechanism for any client environment. UP NEXT · LESSON 2 Permission system and operation gating How Claude Code categorizes operations and where the admin draws the allow, ask, and deny boundary.
