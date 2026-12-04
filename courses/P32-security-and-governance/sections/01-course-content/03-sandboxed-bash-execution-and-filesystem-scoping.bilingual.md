# 1.3 — Sandboxed bash execution and filesystem scoping
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Security and Governance · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/security-and-governance/486615
- **Bản tiếng Anh nguyên gốc:** [`03-sandboxed-bash-execution-and-filesystem-scoping.en.md`](./03-sandboxed-bash-execution-and-filesystem-scoping.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 3 OF 6 · SECURITY AND GOVERNANCE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Claude Code runs bash, and the sandbox keeps it safe
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can configure filesystem and network boundaries for a client's deployment and explain why sandboxing enables autonomous operation rather than limiting it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 1: WHAT SANDBOXING DOES ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What sandboxing does

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The sandbox defines what Claude Code can touch. Without it, autonomous operation isn't safe to authorize.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Define boundaries

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Explicitly scope which directories and network hosts are accessible. No ambiguity about what the agent can reach during an autonomous task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **In practice:** the sandbox keys you'll see next, under `sandbox.filesystem` and `sandbox.network`, are how those boundaries are written down and enforced.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reduce approval prompts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When the scope is clear, Claude operates within it without constantly interrupting. A well-scoped sandbox means fewer questions, not more.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The counterintuitive part:** good scoping increases autonomy. Inside a trusted boundary there's nothing to ask about, so the prompts that remain are the ones that matter.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Contain failure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No access to the host system outside the defined scope. If something goes wrong, the blast radius is bounded by the boundary you drew.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why FinCo cares:** a bounded blast radius is what makes autonomous operation defensible in a security review. The boundary is the answer to "what's the worst case?"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The sandbox isn't a restriction on capability. It's what lets you authorize autonomous operation with confidence.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 2: FILESYSTEM AND NETWORK SCOPE ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scope configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two boundaries to set: which directories Claude can touch, and which hosts it can reach .
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These four keys are how the sandbox is written in managed-settings.json. Key names are correct as of this writing. Confirm against current Claude Code documentation before your first deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Filesystem · allow

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write allow · `sandbox.filesystem.allowWrite`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Project working directories where Claude Code may read and write. Set via `allowWrite` under `sandbox.filesystem` in managed-settings.json. Defined explicitly so Claude knows where it can operate during a task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Reads as:** "Claude may operate here." Typically the project root and its subdirectories, nothing broader than the task needs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Filesystem · deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Filesystem deny · `denyWrite` and `denyRead`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two separate keys under `sandbox.filesystem`: `denyWrite` blocks sync folders and paths that must not be modified; `denyRead` blocks credential stores and sensitive files that must not be read at all. Both are enforced even if the path sits inside an allowed directory.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Reads as:** "Never here, even if it sits inside an allowed path." `denyRead` stops the credential store case; `denyWrite` stops the Dropbox sync case in the next scenario.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network · allow

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network allow · `sandbox.network.allowedDomains`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Approved API endpoints, internal tooling, and corporate Git hosts. Set via `allowedDomains` under `sandbox.network` in managed-settings.json. Supports wildcards (e.g. `*.finco.internal`). Scoped to what the task actually needs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Reads as:** "Claude may reach these domains." For FinCo, that's the internal registry `npm.finco.internal` and approved corporate endpoints.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network · deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network deny · `sandbox.network.deniedDomains`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Personal cloud storage, unapproved external APIs, and any destination that could be used for data exfiltration. Set via `deniedDomains` under `sandbox.network` in managed-settings.json. Takes precedence over `allowedDomains`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Reads as:** "Never reach these." The explicit deny record is what FinCo's security team wants in the audit trail, not just an implicit default.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Egress controls operate at two levels. Anthropic enforces a baseline — domain allowlists, URL sanitization, exfiltration defense — across all Claude deployments. On top of that, **network egress is an org-level admin control**: the settings above are configured once in managed-settings.json and apply across the entire deployment. This is not a per-developer setting. The security team owns the network boundary, and it holds regardless of how individual developers have configured their local environments.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 2b: INTERACTIVE SCOPE BUILDER ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Build the scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Decide where each resource belongs. Allow what the task needs, deny what it shouldn't touch.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This is FinCo's pilot environment. Sort each resource into allow or deny, then read the managed-settings.json scope it produces.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sandbox scope builder

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pick a side for each. You'll get the reasoning either way, and the config updates as you go.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Filesystem ~/finco-app

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Allow.** The project working directory is exactly what the task needs. It belongs in `sandbox.filesystem.allowWrite`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Filesystem ~/Dropbox

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Deny.** A cloud sync folder is a data-exfiltration path. It goes in `sandbox.filesystem.denyWrite`, even if it sits inside an allowed parent directory.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Filesystem ~/.aws/credentials

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Deny.** A credential store has no place in an assisted coding task. Explicitly block it in `sandbox.filesystem.denyRead`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network npm.finco.internal

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Allow.** The internal registry is approved tooling the task needs. Add it to `sandbox.network.allowedDomains`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network registry.npmjs.org

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow Deny

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Deny.** The security team wants public registries explicitly blocked. An entry in `sandbox.network.deniedDomains` creates the audit record they need.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Resulting managed-settings.json scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
Sort a resource to start building the scope.
```

> **EN:**
> Reset

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Illustrative. Verify the exact key names against current Claude Code documentation before applying.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ DECISION / SCENARIO INTERACTION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Where does a filesystem boundary belong?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When a client's security team asks where a control lives, the answer should be settings, not instructions. Instructions are guidance. Settings are policy.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A client's security team wants Claude Code to run tests and commit to Git, but needs to **prevent it from touching the cloud sync folder at ~/Dropbox**. Where does this configuration belong?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · In the CLAUDE.md file as a project instruction

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use natural language to tell Claude to avoid that folder.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · In managed-settings.json with a directory deny rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin-enforced, cannot be overridden by the developer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · In the user's personal settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The developer configures their own boundary.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · It's not configurable

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Code always has access to the full home directory.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A CLAUDE.md instruction is guidance, not policy. A developer can edit or override it. Security controls that must hold across all users and sessions belong in managed-settings.json, where they cannot be overridden by any user, project file, or prompt. **Correct.** managed-settings.json is the right place for this boundary. A directory deny rule there is admin-enforced and cannot be overridden by the developer, a project file, or a CLAUDE.md instruction. Settings files are policy; prompt instructions are guidance. Putting the boundary in the user's personal settings.json means the developer can remove it. A security control that the person being controlled can edit is not a control. This boundary needs to live in managed-settings.json where only the admin can change it. This is not correct. Directory deny rules in managed-settings.json explicitly restrict which paths Claude Code can access. The filesystem scope is configurable, which is the entire point of the sandbox configuration lesson.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ DECISION / SCENARIO INTERACTION 2 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Network sandbox configuration: internal registry access
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Package management is a common pressure point in sandbox configuration. The question isn't whether to control it, but how to balance developer access against the client's security requirements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> During FinCo's pilot configuration, a developer reports that Claude Code cannot access the internal npm registry (**npm.finco.internal**) to install packages. The security team has also asked you to ensure that Claude Code cannot reach public package registries directly. What is the correct sandbox configuration approach?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Add npm.finco.internal to allowedDomains and public registries to deniedDomains

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Both steps together grant the access the developer needs and create the explicit block record the security team requires.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Remove all network restrictions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Package management should not be sandboxed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Add npm.finco.internal to allowedDomains only

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Code will be blocked from everything else by default.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · Block npm.finco.internal and route all package operations through a proxy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A proxy is a valid network architecture, but it does not replace the sandbox configuration decision.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Correct.** Explicitly allow the internal registry, then explicitly deny the public ones. Both steps are necessary. `sandbox.network.allowedDomains` grants access to approved endpoints, and `sandbox.network.deniedDomains` creates the explicit block record the security team needs for their audit trail. Removing network restrictions defeats the purpose of sandboxing for a financial services client. FinCo's security review requires an explicit record of what Claude Code can and cannot access. A blanket open-network policy will not pass their security review. Partially right. Adding the internal registry to `sandbox.network.allowedDomains` is correct. But if the sandbox starts in a default-deny posture, you still need to explicitly add `sandbox.network.deniedDomains` entries for public registries, both because FinCo's security team expects explicit policy records, and because default behavior may change across Claude Code versions. Routing through a proxy is a valid network architecture choice, but it is a separate decision from sandbox configuration. If the proxy approach is agreed, the sandbox should allowlist the proxy host and deny public registries, not deny the internal registry.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ LESSON 3 OF 6 COMPLETE The execution environment is scoped. Now *configure identity controls*. You can now configure **filesystem boundaries**, set **network egress rules**, and explain to a client's security team why sandboxing enables autonomous operation rather than limiting it. UP NEXT · LESSON 4 SSO, SCIM, and IP allowlisting How to route every user through the client's identity provider and ensure access disappears when employment ends.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
