# 1.2 — Permission system and operation gating

- **Source:** https://anthropic-partners.skilljar.com/security-and-governance/486614

---

CCDR · Course 6 · Lesson 6.2 · Permission Gating Single-page HTML for Skilljar embed. Self-contained.

HERO

LESSON 2 OF 6 · SECURITY AND GOVERNANCE

## Permission by design: what Claude allows, asks, and blocks

By the end of this lesson, you can explain how Claude Code categorizes operations, configure which actions require approval, and show a client where the permission boundary sits.

SECTION 1: Allow, ask, deny

Allow, ask, deny

## Claude Code doesn't ask permission for everything. It asks for the right things.

Before any permission rules are configured, Claude Code operates without categorization. That makes it hard to audit what ran and harder to scope the blast radius when something goes wrong.

Before

No permission configuration

- All operations run without categorization.

- No audit trail for sensitive actions.

- Hard to scope the blast radius if something goes wrong.

- Developers don't know what Claude can do autonomously.

- run testsUngated

- git pushUngated

- rm -rfUngated

After

Configured permission gating

- Operations classified as allow, ask, or deny.

- Predictable behavior within defined boundaries.

- Every gated action is auditable.

- Developers know exactly where autonomy ends.

- run testsAllow

- git pushAsk

- rm -rfDeny

The allow/deny/ask classification is set in settings files and locked via `managed-settings.json` with `allowManagedPermissionRulesOnly: true`. Once locked, users cannot reclassify operations on their own.

SECTION 1b: Interactive operation classifier

Practice the call

## Classify each operation. Allow what's safe, ask on what's risky, deny what should never run.

The principle: allow non-destructive, high-frequency work; ask on irreversible actions and external network calls; deny what has no business running at all.

Operation classifier

Pick a category for each. You'll get the reasoning either way.

Not started

Run the test suite after saving a file npm test

Allow Ask Deny

**Allow.** Non-destructive and high-frequency. Gating it would interrupt the developer constantly without reducing real risk.

Read a source file into context cat src/app.js

Allow Ask Deny

**Allow.** A local read is reversible and carries no blast radius. This is exactly the kind of operation that should run silently.

Push commits to the shared repository git push origin

Allow Ask Deny

**Ask.** A push is irreversible and goes to a shared repo. FinCo needs every such action to carry a deliberate, traceable sign-off, so it's gated, not blocked.

Call an external API on first use POST api.jira

Allow Ask Deny

**Ask.** A network call leaves the local environment. Even a routine integration warrants confirmation on first run so the boundary stays visible and auditable.

Force-delete a directory tree rm -rf /

Allow Ask Deny

**Deny.** Catastrophic and irreversible, with no legitimate place in an assisted workflow. Deny removes the option entirely rather than relying on someone reading an approval prompt carefully.

Reset

SECTION 2: The ownership line

The ownership line

## Anthropic controls the model floor. You configure everything above it.

Anthropic owns

Model safety

Constitutional AI, RLHF safety training, weight-level refusal, and usage policy enforcement. Cannot be disabled or reconfigured by any customer.

**In a security review:** this is the line you point to when a client asks whether they can weaken the model's safety behavior. They can't, and that's a feature, not a gap.

Anthropic owns

Platform integrity

Runtime classifiers, pre-release evaluation, and platform-level protections. Applied universally, not per-tenant.

**In a security review:** applies to every tenant the same way. The client doesn't configure or see these, so they don't belong in the client's section of the questionnaire.

Client configures

Operation gating

Allow, ask, and deny rules, role-based access, connector consent, and permission policies. Configurable via managed settings.

**In a security review:** this is where your work as the consultant is visible. The allow/ask/deny model and who can change it is the heart of the client's section.

Client configures

Audit and governance

Managed settings, SSO and SCIM, data retention windows, Compliance API access, and review workflows.

**In a security review:** maps directly to FinCo's non-negotiables, Okta SSO, traceability, and the written review. Each one has a configurable control here.

Use this two-bucket split when a client asks who's responsible for what in a security review. Anthropic's layer cannot be turned off. The client layer is where the consultant's work is visible.

SECTION 3: Roles and connector consent

Roles and consent

## Role-based access controls who can configure Claude Code. Connector consent governs what it can connect to.

01

Primary Owner

Full organizational control, billing management, and access to all settings. The admin seat for the engagement lead.

**Who holds it at FinCo:** typically one accountable person on the client side. There's a single Primary Owner per org, so it's the seat for the person who answers for the whole deployment.

02

Owner

Member management, connector approval, and managed-settings configuration. The operational admin role for day-to-day governance.

**Who holds it at FinCo:** the security or platform team running day-to-day governance. This is the role that actually edits `managed-settings.json` and approves connectors.

03

Member

Can use Claude Code and configure personal settings within the boundaries the admin has set. Cannot override managed settings.

**Who holds it at FinCo:** the 1,800 developers. They work freely inside the guardrails but can't loosen them, which is exactly what the security team's non-negotiables require.

04

Connector consent

OAuth-scoped MCP connections require Owner approval before activating per-user resource access. An additional governance gate on top of the MCP allowlist.

**Why it's separate:** the allowlist says which servers may exist; consent governs whether a given user's resources can actually be accessed. Two gates, not one.

In the two-bucket model, the Owner controls settings in the managed-settings.json file and cannot be overridden by users. The Primary Owner controls settings that users can configure within the bounds the Owner sets. When a client asks "who can change this?", the answer is: if it is in managed settings, only the Owner can; if it is a user-configurable setting, the user can change it, but only within the constraints the Owner has already set.

SECTION 4: Custom roles and groups

Custom roles and groups

## The four defaults are a starting point. Custom roles and groups are how you govern at scale.

Admins can create roles beyond the four defaults and assign them to groups. The distinction between roles and groups is what keeps a deployment from accumulating unintended permissions over time.

Roles

Access controls

- Define what a user can do within Claude.

- Four built-in roles: Primary Owner, Owner, Admin, Member.

- Admins can create custom roles beyond these four.

- Roles are additive: a user in multiple groups accumulates all roles from each. Assign intentionally.

Groups

Collections of users

- Multi-purpose — not just access control.

- Govern spend limits by team or department.

- Control which plugins are distributed to which users.

- Created manually or synced from your IDP via SCIM.

Because roles stack, over-assigning groups creates unintended permission accumulation. The right question on most deployments is not "what role does this person need?" but "which group owns this function, and does this person belong in it?"

The most direct path today to controlling which connectors and skills a group can access is to bundle approved tools into an enterprise plugin and assign that plugin to the relevant groups via RBAC. This is how Day 1 access governance works at scale: engineers get pre-approved connectors by default, governed and deployed before anyone logs in.

On the roadmap

Connector-level role controls — the ability to restrict which roles can use a specific connector, or which capabilities within it — are **not yet available**. The planned model begins with on/off access per connector, then scoped capabilities within it. When a client asks whether they can control connector access by role, flag this as coming and use the plugin-plus-RBAC pattern as the current path.

SECTION 5: True-False

Check your understanding

## What's true about the permission model?

These are the distinctions that matter in a client security conversation.

Activity · True or false? Select an answer for each statement.

"A user with Member role can configure their own personal settings.json file."

True False

True. Members control their personal settings layer. They cannot override managed settings or shared project settings they don't have write access to. The managed layer sits above everything the individual can touch.

"An admin can use managed-settings.json to prevent users from setting their own allow/deny rules."

True False

True. Setting `allowManagedPermissionRulesOnly: true` locks the permission model to admin-defined rules. Users can no longer add or modify their own allow, ask, or deny entries.

"Claude Code always asks for user approval before running any bash command."

True False

False. Operations in the allow category run silently. Only ask and deny classifications trigger a prompt or block. The value of gating is deliberate categorization, not asking about everything.

"In Claude Enterprise, groups function purely as access control containers — one group maps to one set of permissions."

True False

False. Groups are multi-purpose. They govern access via roles, control spend limits by team or department, and determine which plugins are distributed to which users. A group can even be created purely for spend attribution with no role assignment at all.

**The permission model is layered:** Anthropic sets the floor, the admin sets policy via managed settings, and users operate within that policy. It's to make the boundary deliberate and auditable.

SECTION 6: Decision / Scenario

Decision · Scenario

## Classify the operations

Decision · Scenario

A FinCo developer's standard workflow includes three recurring operations: **automatically running the test suite after saving files**, **pushing commits to the corporate GitLab host**, and **calling an internal Jira API to update ticket status**. For a standard Claude Code deployment at FinCo, how should you classify these three operations?

A · All three as allow

Standard developer operations should run without interruption.

B · Test runs as allow, GitLab push as ask, Jira API call as ask

Gate irreversible actions and network calls; let safe automations run freely.

C · Test runs as allow, GitLab push as allow, Jira API call as ask

Let read-only and local operations run; gate external API calls.

D · All three as ask

Require approval for every operation to maintain audit coverage.

**Allowing git pushes without confirmation creates an audit gap for irreversible operations.** FinCo's security non-negotiable is that every action must be traceable. A push that goes out without approval cannot be undone, and there is no record of a deliberate sign-off. Network calls to external APIs also warrant confirmation on first use.

**Correct.** Test runs are safe to automate because they are non-destructive and high-frequency. Constant approval prompts would break the workflow. Git pushes are irreversible and should be confirmed. The Jira API call goes over the network to an external service, so it warrants an ask on first run even though it is a common operation.

**Close, but GitLab pushes should be ask, not allow.** A push is irreversible and goes to a shared repository. The consultant's job is to ensure the permission model reflects actual risk: a push to a shared repo is irreversible, which is why it's gated.

**Requiring approval for every operation defeats the purpose of AI-assisted development.** The goal is to put gates where they matter: irreversible actions and external network calls. Over-permissioning to ask creates alert fatigue and causes developers to approve without reading.

LESSON CLOSE

LESSON 2 OF 6 COMPLETE

## You can now identify who owns each permission decision at FinCo and assign the right operations to allow, ask, or deny.

You can classify operations by risk, apply the **two-bucket ownership model** in a client security review, and lock permission rules via managed settings so users cannot override them.

UP NEXT · LESSON 3

Sandboxed bash execution and filesystem scoping

How to define what Claude Code can touch and why a scoped sandbox enables autonomous operation rather than limiting it.
