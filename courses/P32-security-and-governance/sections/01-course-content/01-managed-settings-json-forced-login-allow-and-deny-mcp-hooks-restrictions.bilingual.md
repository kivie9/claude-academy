# 1.1 — Managed-settings.json: forced login, allow and deny MCP, hooks restrictions
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Security and Governance · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/security-and-governance/486613
- **Bản tiếng Anh nguyên gốc:** [`01-managed-settings-json-forced-login-allow-and-deny-mcp-hooks-restrictions.en.md`](./01-managed-settings-json-forced-login-allow-and-deny-mcp-hooks-restrictions.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 1 OF 6 · SECURITY AND GOVERNANCE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The policy file users cannot override
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can configure managed-settings.json for a new client deployment and know which controls to set before anyone logs in.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLIENT PERSONA: FinCo

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your client

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## FinCo Financial Services
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> FinCo is a 1,800-developer financial services firm modernizing core banking infrastructure. They are AWS-native, running all workloads in us-east-1 and us-west-2. They use Okta for identity management and SSO, and Jamf for macOS device management. Their security team has three non-negotiables before any new tooling can go live: all data processing must stay within approved AWS regions, every developer account must trace back to Okta, and any new AI tooling must clear a written security review. This is the client context for the security questionnaire you will build across Course 6.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: The governance layer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The governance layer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## managed-settings.json sits above everything. No user or project setting can override it .
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Managed settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IT-enforced via MDM or server push. Cannot be overridden by any other layer. This is where the organization's non-negotiable policy lives.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Command line arguments

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Session-level overrides, applied when the CLI is invoked. Useful for automation scripts but temporary.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Local project settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.local.json: developer-level, typically not committed to source control.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Shared project settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.json: committed to source control, shared across the team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ~/.claude/settings.json: personal preferences, the lowest priority layer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To remember

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Every other settings layer serves the individual. managed-settings.json serves the organization. A developer can configure their personal settings.json, but **managed-settings.json means they cannot undo what the admin set.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it · who wins?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each layer wants to set the same value. Toggle a layer to "set" it and watch which one actually takes effect. The admin sets the managed layer first.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> setting: autoUpdates

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Managed settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> managed-settings.json · IT-enforced

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Command line arguments

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> --setting · session only

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Local project settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.local.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Shared project settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> .claude/settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ~/.claude/settings.json · personal

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Nothing set yet. Set a value at one or more layers to see which wins.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reset

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: Delivery mechanisms

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Delivery mechanisms

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three ways to push it. Which one fits depends on the client's device management setup.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Server-managed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pushed via the Claude.ai admin console (available on Teams and Enterprise plans), making it the right choice for organizations without existing MDM infrastructure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Fits a client who:** wants central control without standing up device management. The simplest path when there's no Jamf or Intune already in place. Enterprise unlocks the full managed-settings feature set; Teams provides basic admin console access.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MDM / OS policies

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> macOS managed preferences via Jamf; Windows registry via Intune or Group Policy. Best for organizations with existing device management in place.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Fits a client who:** already manages developer endpoints. FinCo runs Jamf for macOS, so this is the natural fit for their rollout, no new infrastructure required.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File-based

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Manual filesystem install to system directories. Appropriate for pilots, smaller deployments, or staged testing before a full MDM rollout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Fits a client who:** is testing before committing. Good for a pilot cohort, but it doesn't scale, plan the move to MDM or server-managed before a full deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Day 0 controls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 0 controls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Lock down authentication and MCP access before anyone touches a keyboard .
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Auth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> forceLoginMethod

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enforces "claudeai" or "console" authentication. Blocks API key login, which bypasses SSO and audit controls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **For FinCo:** set to `"claudeai"` so every login routes through Okta SSO. An API key would sidestep their "every account traces back to Okta" requirement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Auth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> forceLoginOrgUUID

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Login fails unless the account belongs to the specified organization UUID. Prevents access from shadow personal accounts on the company domain.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **For FinCo:** pins logins to the corporate org, so a developer can't quietly sign in with a personal Claude account that happens to use their work email.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MCP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> allowedMcpServers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allowlist of approved MCP server names. An empty array enforces total lockdown: no MCP connections of any kind.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **For FinCo:** start narrow. An explicit allowlist (or an empty array during review) means no MCP server runs until the security team has signed off on it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MCP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> allowManagedMcpServersOnly

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Only admin-defined MCP servers can be active. User-added servers are blocked regardless of the allowlist state.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **For FinCo:** this is the category-level control. It closes the whole class of "developer added their own server" risk, not just one server at a time. The answer to this lesson's scenario.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 4: Beyond Day 0

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Beyond Day 0

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Hooks, permissions, version pinning, and org instructions complete the policy .
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hooks controls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> allowManagedHooksOnly and disableAllHooks control which pre- and post-task scripts are permitted to run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why it matters:** hooks run arbitrary scripts around tasks. `allowManagedHooksOnly` lets the org ship approved automation while blocking anything a developer wires up on their own.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Permission controls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> allowManagedPermissionRulesOnly and disableAutoMode prevent users from overriding tool approval rules or enabling auto-accept globally.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why it matters:** `disableAutoMode` stops a developer from turning off the approval prompts entirely, keeping a human in the loop on tool calls in a regulated environment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Version enforcement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> requiredMinimumVersion and requiredMaximumVersion pin the CLI version range and exit at startup if the installed version falls outside it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why it matters:** for clients with tested-version compliance rules, this is enforcement, not documentation. Claude Code refuses to start outside the approved range.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Org CLAUDE.md

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The claudeMd key injects organization-wide instructions into every session as managed memory, applied before any project or user CLAUDE.md file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why it matters:** because it loads first and can't be overridden, it's the place for non-negotiable instructions, not preferences a developer can quietly ignore.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 5: Org instructions best practices

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Org instructions: what to write

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The managed CLAUDE.md sets policy. Four principles for writing it well.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Policy, not preferences

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Security requirements, compliance rules, and IP handling constraints belong here. Coding style and output format preferences belong in project CLAUDE.md.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The test:** would violating this create a compliance or legal issue? If yes, it's org instructions. If no, it belongs at the project or user layer where developers can adjust it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use Claude to draft them

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Share the client's acceptable use policy or data handling guidelines with Claude and ask it to produce a draft managed CLAUDE.md. Then review and tighten.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why this works:** Claude produces instructions calibrated to the client's own language and policy structure. The consultant's job becomes editing and approving rather than writing from scratch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Avoid over-restriction

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Overly prescriptive org instructions degrade output quality and create developer friction. Constrain what must be constrained; leave Claude room to operate within those bounds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **In practice:** a security team that adds 30 lines of stylistic rules alongside 3 compliance requirements buries the signal. Claude will attempt to satisfy all instructions equally, diluting the ones that actually matter.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Include the why

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add brief context alongside each constraint — "due to regulatory requirements" or "per our IP policy." Developers who understand a limitation are less likely to work around it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Secondary benefit:** rationale lines make org instructions easier to audit and update when policies change. A constraint without context is harder to evaluate when someone asks whether it still applies.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Decision / Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding · Beyond Day 0

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two controls that hold

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **requiredMinimumVersion** is an enforcement mechanism, not documentation: Claude Code exits at startup if the version falls outside the configured range. **Managed CLAUDE.md** loads before any personal or project CLAUDE.md and cannot be overridden by lower-priority layers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A client's security team flags that some developers have connected a personal GitHub MCP server that accesses repositories outside the approved list. You need to **add one setting to managed-settings.json to close this category of risk**. Which one?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · disableAllHooks: true

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prevents any hook scripts from running during tasks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · allowManagedMcpServersOnly: true

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Only admin-defined MCP servers can be active, regardless of what users add.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Add the server name to deniedMcpServers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Blocks this specific server by name.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · forceLoginMethod: "claudeai"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enforces SSO authentication method.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> allowManagedMcpServersOnly addresses the category, not just the symptom. Denying one server by name still leaves the door open for any other unapproved server a developer might add next. This setting ensures only what the admin explicitly approves can be active, closing the class of risk rather than patching individual instances.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 1 OF 6 COMPLETE The policy file is configured. Now *set the permission rules inside it*. You can now explain the **settings hierarchy**, configure the **Day 0 controls**, and push managed-settings.json via the right delivery mechanism for any client environment. UP NEXT · LESSON 2 Permission system and operation gating How Claude Code categorizes operations and where the admin draws the allow, ask, and deny boundary.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
