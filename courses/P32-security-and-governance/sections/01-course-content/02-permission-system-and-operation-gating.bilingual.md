# 1.2 — Permission system and operation gating
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Security and Governance · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/security-and-governance/486614
- **Bản tiếng Anh nguyên gốc:** [`02-permission-system-and-operation-gating.en.md`](./02-permission-system-and-operation-gating.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> CCDR · Course 6 · Lesson 6.2 · Permission Gating Single-page HTML for Skilljar embed. Self-contained.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 6 · SECURITY AND GOVERNANCE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Permission by design: what Claude allows, asks, and blocks
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can explain how Claude Code categorizes operations, configure which actions require approval, and show a client where the permission boundary sits.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: Allow, ask, deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow, ask, deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Claude Code doesn't ask permission for everything. It asks for the right things.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before any permission rules are configured, Claude Code operates without categorization. That makes it hard to audit what ran and harder to scope the blast radius when something goes wrong.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No permission configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - All operations run without categorization.
> - No audit trail for sensitive actions.
> - Hard to scope the blast radius if something goes wrong.
> - Developers don't know what Claude can do autonomously.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - run testsUngated
> - git pushUngated
> - rm -rfUngated

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configured permission gating

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Operations classified as allow, ask, or deny.
> - Predictable behavior within defined boundaries.
> - Every gated action is auditable.
> - Developers know exactly where autonomy ends.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - run testsAllow
> - git pushAsk
> - rm -rfDeny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The allow/deny/ask classification is set in settings files and locked via `managed-settings.json` with `allowManagedPermissionRulesOnly: true`. Once locked, users cannot reclassify operations on their own.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1b: Interactive operation classifier

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Practice the call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Classify each operation. Allow what's safe, ask on what's risky, deny what should never run.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The principle: allow non-destructive, high-frequency work; ask on irreversible actions and external network calls; deny what has no business running at all.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Operation classifier

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pick a category for each. You'll get the reasoning either way.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Not started

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run the test suite after saving a file npm test

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Ask Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Allow.** Non-destructive and high-frequency. Gating it would interrupt the developer constantly without reducing real risk.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Read a source file into context cat src/app.js

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Ask Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Allow.** A local read is reversible and carries no blast radius. This is exactly the kind of operation that should run silently.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Push commits to the shared repository git push origin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Ask Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Ask.** A push is irreversible and goes to a shared repo. FinCo needs every such action to carry a deliberate, traceable sign-off, so it's gated, not blocked.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Call an external API on first use POST api.jira

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Ask Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Ask.** A network call leaves the local environment. Even a routine integration warrants confirmation on first run so the boundary stays visible and auditable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Force-delete a directory tree rm -rf /

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Ask Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Deny.** Catastrophic and irreversible, with no legitimate place in an assisted workflow. Deny removes the option entirely rather than relying on someone reading an approval prompt carefully.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reset

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: The ownership line

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The ownership line

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Anthropic controls the model floor. You configure everything above it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Anthropic owns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model safety

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Constitutional AI, RLHF safety training, weight-level refusal, and usage policy enforcement. Cannot be disabled or reconfigured by any customer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **In a security review:** this is the line you point to when a client asks whether they can weaken the model's safety behavior. They can't, and that's a feature, not a gap.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic owns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Platform integrity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Runtime classifiers, pre-release evaluation, and platform-level protections. Applied universally, not per-tenant.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **In a security review:** applies to every tenant the same way. The client doesn't configure or see these, so they don't belong in the client's section of the questionnaire.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Client configures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Operation gating

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow, ask, and deny rules, role-based access, connector consent, and permission policies. Configurable via managed settings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **In a security review:** this is where your work as the consultant is visible. The allow/ask/deny model and who can change it is the heart of the client's section.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Client configures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit and governance

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Managed settings, SSO and SCIM, data retention windows, Compliance API access, and review workflows.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **In a security review:** maps directly to FinCo's non-negotiables, Okta SSO, traceability, and the written review. Each one has a configurable control here.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use this two-bucket split when a client asks who's responsible for what in a security review. Anthropic's layer cannot be turned off. The client layer is where the consultant's work is visible.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Roles and connector consent

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Roles and consent

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Role-based access controls who can configure Claude Code. Connector consent governs what it can connect to.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Primary Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Full organizational control, billing management, and access to all settings. The admin seat for the engagement lead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Who holds it at FinCo:** typically one accountable person on the client side. There's a single Primary Owner per org, so it's the seat for the person who answers for the whole deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Member management, connector approval, and managed-settings configuration. The operational admin role for day-to-day governance.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Who holds it at FinCo:** the security or platform team running day-to-day governance. This is the role that actually edits `managed-settings.json` and approves connectors.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Member

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Can use Claude Code and configure personal settings within the boundaries the admin has set. Cannot override managed settings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Who holds it at FinCo:** the 1,800 developers. They work freely inside the guardrails but can't loosen them, which is exactly what the security team's non-negotiables require.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Connector consent

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OAuth-scoped MCP connections require Owner approval before activating per-user resource access. An additional governance gate on top of the MCP allowlist.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why it's separate:** the allowlist says which servers may exist; consent governs whether a given user's resources can actually be accessed. Two gates, not one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In the two-bucket model, the Owner controls settings in the managed-settings.json file and cannot be overridden by users. The Primary Owner controls settings that users can configure within the bounds the Owner sets. When a client asks "who can change this?", the answer is: if it is in managed settings, only the Owner can; if it is a user-configurable setting, the user can change it, but only within the constraints the Owner has already set.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 4: Custom roles and groups

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Custom roles and groups

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The four defaults are a starting point. Custom roles and groups are how you govern at scale.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Admins can create roles beyond the four defaults and assign them to groups. The distinction between roles and groups is what keeps a deployment from accumulating unintended permissions over time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Roles

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Access controls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Define what a user can do within Claude.
> - Four built-in roles: Primary Owner, Owner, Admin, Member.
> - Admins can create custom roles beyond these four.
> - Roles are additive: a user in multiple groups accumulates all roles from each. Assign intentionally.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Groups

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Collections of users

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Multi-purpose — not just access control.
> - Govern spend limits by team or department.
> - Control which plugins are distributed to which users.
> - Created manually or synced from your IDP via SCIM.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Because roles stack, over-assigning groups creates unintended permission accumulation. The right question on most deployments is not "what role does this person need?" but "which group owns this function, and does this person belong in it?"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The most direct path today to controlling which connectors and skills a group can access is to bundle approved tools into an enterprise plugin and assign that plugin to the relevant groups via RBAC. This is how Day 1 access governance works at scale: engineers get pre-approved connectors by default, governed and deployed before anyone logs in.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> On the roadmap

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Connector-level role controls — the ability to restrict which roles can use a specific connector, or which capabilities within it — are **not yet available**. The planned model begins with on/off access per connector, then scoped capabilities within it. When a client asks whether they can control connector access by role, flag this as coming and use the plugin-plus-RBAC pattern as the current path.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 5: True-False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What's true about the permission model?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are the distinctions that matter in a client security conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activity · True or false? Select an answer for each statement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "A user with Member role can configure their own personal settings.json file."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True. Members control their personal settings layer. They cannot override managed settings or shared project settings they don't have write access to. The managed layer sits above everything the individual can touch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "An admin can use managed-settings.json to prevent users from setting their own allow/deny rules."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True. Setting `allowManagedPermissionRulesOnly: true` locks the permission model to admin-defined rules. Users can no longer add or modify their own allow, ask, or deny entries.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Claude Code always asks for user approval before running any bash command."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. Operations in the allow category run silently. Only ask and deny classifications trigger a prompt or block. The value of gating is deliberate categorization, not asking about everything.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "In Claude Enterprise, groups function purely as access control containers — one group maps to one set of permissions."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. Groups are multi-purpose. They govern access via roles, control spend limits by team or department, and determine which plugins are distributed to which users. A group can even be created purely for spend attribution with no role assignment at all.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The permission model is layered:** Anthropic sets the floor, the admin sets policy via managed settings, and users operate within that policy. It's to make the boundary deliberate and auditable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 6: Decision / Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Classify the operations
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A FinCo developer's standard workflow includes three recurring operations: **automatically running the test suite after saving files**, **pushing commits to the corporate GitLab host**, and **calling an internal Jira API to update ticket status**. For a standard Claude Code deployment at FinCo, how should you classify these three operations?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · All three as allow

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Standard developer operations should run without interruption.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Test runs as allow, GitLab push as ask, Jira API call as ask

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Gate irreversible actions and network calls; let safe automations run freely.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Test runs as allow, GitLab push as allow, Jira API call as ask

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Let read-only and local operations run; gate external API calls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · All three as ask

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Require approval for every operation to maintain audit coverage.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Allowing git pushes without confirmation creates an audit gap for irreversible operations.** FinCo's security non-negotiable is that every action must be traceable. A push that goes out without approval cannot be undone, and there is no record of a deliberate sign-off. Network calls to external APIs also warrant confirmation on first use.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Correct.** Test runs are safe to automate because they are non-destructive and high-frequency. Constant approval prompts would break the workflow. Git pushes are irreversible and should be confirmed. The Jira API call goes over the network to an external service, so it warrants an ask on first run even though it is a common operation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Close, but GitLab pushes should be ask, not allow.** A push is irreversible and goes to a shared repository. The consultant's job is to ensure the permission model reflects actual risk: a push to a shared repo is irreversible, which is why it's gated.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Requiring approval for every operation defeats the purpose of AI-assisted development.** The goal is to put gates where they matter: irreversible actions and external network calls. Over-permissioning to ask creates alert fatigue and causes developers to approve without reading.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 6 COMPLETE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## You can now identify who owns each permission decision at FinCo and assign the right operations to allow, ask, or deny.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can classify operations by risk, apply the **two-bucket ownership model** in a client security review, and lock permission rules via managed settings so users cannot override them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> UP NEXT · LESSON 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sandboxed bash execution and filesystem scoping

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How to define what Claude Code can touch and why a scoped sandbox enables autonomous operation rather than limiting it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
