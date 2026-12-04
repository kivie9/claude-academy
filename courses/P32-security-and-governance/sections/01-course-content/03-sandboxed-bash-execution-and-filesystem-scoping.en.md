# 1.3 — Sandboxed bash execution and filesystem scoping

- **Source:** https://anthropic-partners.skilljar.com/security-and-governance/486615

---

═══ HERO ═══

LESSON 3 OF 6 · SECURITY AND GOVERNANCE

## Claude Code runs bash, and the sandbox keeps it safe

By the end of this lesson, you can configure filesystem and network boundaries for a client's deployment and explain why sandboxing enables autonomous operation rather than limiting it.

═══ SECTION 1: WHAT SANDBOXING DOES ═══

What sandboxing does

## The sandbox defines what Claude Code can touch. Without it, autonomous operation isn't safe to authorize.

01

Define boundaries

Explicitly scope which directories and network hosts are accessible. No ambiguity about what the agent can reach during an autonomous task.

**In practice:** the sandbox keys you'll see next, under `sandbox.filesystem` and `sandbox.network`, are how those boundaries are written down and enforced.

02

Reduce approval prompts

When the scope is clear, Claude operates within it without constantly interrupting. A well-scoped sandbox means fewer questions, not more.

**The counterintuitive part:** good scoping increases autonomy. Inside a trusted boundary there's nothing to ask about, so the prompts that remain are the ones that matter.

03

Contain failure

No access to the host system outside the defined scope. If something goes wrong, the blast radius is bounded by the boundary you drew.

**Why FinCo cares:** a bounded blast radius is what makes autonomous operation defensible in a security review. The boundary is the answer to "what's the worst case?"

The sandbox isn't a restriction on capability. It's what lets you authorize autonomous operation with confidence.

═══ SECTION 2: FILESYSTEM AND NETWORK SCOPE ═══

Scope configuration

## Two boundaries to set: which directories Claude can touch, and which hosts it can reach .

These four keys are how the sandbox is written in managed-settings.json. Key names are correct as of this writing. Confirm against current Claude Code documentation before your first deployment.

Filesystem · allow

Write allow · `sandbox.filesystem.allowWrite`

Project working directories where Claude Code may read and write. Set via `allowWrite` under `sandbox.filesystem` in managed-settings.json. Defined explicitly so Claude knows where it can operate during a task.

**Reads as:** "Claude may operate here." Typically the project root and its subdirectories, nothing broader than the task needs.

Filesystem · deny

Filesystem deny · `denyWrite` and `denyRead`

Two separate keys under `sandbox.filesystem`: `denyWrite` blocks sync folders and paths that must not be modified; `denyRead` blocks credential stores and sensitive files that must not be read at all. Both are enforced even if the path sits inside an allowed directory.

**Reads as:** "Never here, even if it sits inside an allowed path." `denyRead` stops the credential store case; `denyWrite` stops the Dropbox sync case in the next scenario.

Network · allow

Network allow · `sandbox.network.allowedDomains`

Approved API endpoints, internal tooling, and corporate Git hosts. Set via `allowedDomains` under `sandbox.network` in managed-settings.json. Supports wildcards (e.g. `*.finco.internal`). Scoped to what the task actually needs.

**Reads as:** "Claude may reach these domains." For FinCo, that's the internal registry `npm.finco.internal` and approved corporate endpoints.

Network · deny

Network deny · `sandbox.network.deniedDomains`

Personal cloud storage, unapproved external APIs, and any destination that could be used for data exfiltration. Set via `deniedDomains` under `sandbox.network` in managed-settings.json. Takes precedence over `allowedDomains`.

**Reads as:** "Never reach these." The explicit deny record is what FinCo's security team wants in the audit trail, not just an implicit default.

Egress controls operate at two levels. Anthropic enforces a baseline — domain allowlists, URL sanitization, exfiltration defense — across all Claude deployments. On top of that, **network egress is an org-level admin control**: the settings above are configured once in managed-settings.json and apply across the entire deployment. This is not a per-developer setting. The security team owns the network boundary, and it holds regardless of how individual developers have configured their local environments.

═══ SECTION 2b: INTERACTIVE SCOPE BUILDER ═══

Build the scope

## Decide where each resource belongs. Allow what the task needs, deny what it shouldn't touch.

This is FinCo's pilot environment. Sort each resource into allow or deny, then read the managed-settings.json scope it produces.

Sandbox scope builder

Pick a side for each. You'll get the reasoning either way, and the config updates as you go.

Filesystem ~/finco-app

Allow Deny

**Allow.** The project working directory is exactly what the task needs. It belongs in `sandbox.filesystem.allowWrite`.

Filesystem ~/Dropbox

Allow Deny

**Deny.** A cloud sync folder is a data-exfiltration path. It goes in `sandbox.filesystem.denyWrite`, even if it sits inside an allowed parent directory.

Filesystem ~/.aws/credentials

Allow Deny

**Deny.** A credential store has no place in an assisted coding task. Explicitly block it in `sandbox.filesystem.denyRead`.

Network npm.finco.internal

Allow Deny

**Allow.** The internal registry is approved tooling the task needs. Add it to `sandbox.network.allowedDomains`.

Network registry.npmjs.org

Allow Deny

**Deny.** The security team wants public registries explicitly blocked. An entry in `sandbox.network.deniedDomains` creates the audit record they need.

Resulting managed-settings.json scope

```
Sort a resource to start building the scope.
```

Reset

Illustrative. Verify the exact key names against current Claude Code documentation before applying.

═══ DECISION / SCENARIO INTERACTION ═══

Decision · Scenario

## Where does a filesystem boundary belong?

When a client's security team asks where a control lives, the answer should be settings, not instructions. Instructions are guidance. Settings are policy.

Decision · Scenario

A client's security team wants Claude Code to run tests and commit to Git, but needs to **prevent it from touching the cloud sync folder at ~/Dropbox**. Where does this configuration belong?

A · In the CLAUDE.md file as a project instruction

Use natural language to tell Claude to avoid that folder.

B · In managed-settings.json with a directory deny rule

Admin-enforced, cannot be overridden by the developer.

C · In the user's personal settings.json

The developer configures their own boundary.

D · It's not configurable

Claude Code always has access to the full home directory.

A CLAUDE.md instruction is guidance, not policy. A developer can edit or override it. Security controls that must hold across all users and sessions belong in managed-settings.json, where they cannot be overridden by any user, project file, or prompt. **Correct.** managed-settings.json is the right place for this boundary. A directory deny rule there is admin-enforced and cannot be overridden by the developer, a project file, or a CLAUDE.md instruction. Settings files are policy; prompt instructions are guidance. Putting the boundary in the user's personal settings.json means the developer can remove it. A security control that the person being controlled can edit is not a control. This boundary needs to live in managed-settings.json where only the admin can change it. This is not correct. Directory deny rules in managed-settings.json explicitly restrict which paths Claude Code can access. The filesystem scope is configurable, which is the entire point of the sandbox configuration lesson.

═══ DECISION / SCENARIO INTERACTION 2 ═══

Decision · Scenario

## Network sandbox configuration: internal registry access

Package management is a common pressure point in sandbox configuration. The question isn't whether to control it, but how to balance developer access against the client's security requirements.

Decision · Scenario

During FinCo's pilot configuration, a developer reports that Claude Code cannot access the internal npm registry (**npm.finco.internal**) to install packages. The security team has also asked you to ensure that Claude Code cannot reach public package registries directly. What is the correct sandbox configuration approach?

A · Add npm.finco.internal to allowedDomains and public registries to deniedDomains

Both steps together grant the access the developer needs and create the explicit block record the security team requires.

B · Remove all network restrictions

Package management should not be sandboxed.

C · Add npm.finco.internal to allowedDomains only

Claude Code will be blocked from everything else by default.

D · Block npm.finco.internal and route all package operations through a proxy

A proxy is a valid network architecture, but it does not replace the sandbox configuration decision.

**Correct.** Explicitly allow the internal registry, then explicitly deny the public ones. Both steps are necessary. `sandbox.network.allowedDomains` grants access to approved endpoints, and `sandbox.network.deniedDomains` creates the explicit block record the security team needs for their audit trail. Removing network restrictions defeats the purpose of sandboxing for a financial services client. FinCo's security review requires an explicit record of what Claude Code can and cannot access. A blanket open-network policy will not pass their security review. Partially right. Adding the internal registry to `sandbox.network.allowedDomains` is correct. But if the sandbox starts in a default-deny posture, you still need to explicitly add `sandbox.network.deniedDomains` entries for public registries, both because FinCo's security team expects explicit policy records, and because default behavior may change across Claude Code versions. Routing through a proxy is a valid network architecture choice, but it is a separate decision from sandbox configuration. If the proxy approach is agreed, the sandbox should allowlist the proxy host and deny public registries, not deny the internal registry.

═══ LESSON CLOSE ═══ LESSON 3 OF 6 COMPLETE The execution environment is scoped. Now *configure identity controls*. You can now configure **filesystem boundaries**, set **network egress rules**, and explain to a client's security team why sandboxing enables autonomous operation rather than limiting it. UP NEXT · LESSON 4 SSO, SCIM, and IP allowlisting How to route every user through the client's identity provider and ensure access disappears when employment ends.
