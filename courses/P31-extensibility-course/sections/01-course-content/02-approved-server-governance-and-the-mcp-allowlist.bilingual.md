# 1.2 — Approved-server governance and the MCP allowlist
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Extensibility · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/extensibility-course/486606
- **Bản tiếng Anh nguyên gốc:** [`02-approved-server-governance-and-the-mcp-allowlist.en.md`](./02-approved-server-governance-and-the-mcp-allowlist.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 8 · EXTENSIBILITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Developers will ask. You need a defensible answer.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can configure the MCP server allowlist, explain the approval workflow to a client's security team, and handle the most common objection.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: Governance model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Defense in depth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## MCP governance sits inside a layered security model you already brief clients on
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Anthropic's defense-in-depth framework has five layers. MCP allowlisting sits in Layer 02, the platform and runtime layer. It's not a standalone MCP policy; it's part of how Claude Enterprise handles all connector access.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Identity & environment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SSO, SCIM provisioning, RBAC, and network access controls. The enterprise perimeter you already brief clients on — who gets access and at what level. Owned by the client's own infrastructure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Platform & runtime ← this lesson

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where a request actually runs: surfaces, sandboxes, egress, and connector consent. MCP allowlisting lives here. Owned jointly — Anthropic controls the platform; your org controls the policy configuration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Runtime safety

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic-run classifiers, per-surface system prompts, and usage policy enforcement wrapped around every model call. Catches novel jailbreaks and abuse patterns without requiring a model retrain.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model safety

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Safety properties trained directly into the weights — Constitutional AI, RLHF, and trained-in refusal. The layer no system prompt can undo. Owned entirely by Anthropic.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 05

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Observability & audit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit logs, Compliance API, OpenTelemetry, and analytics that cut across every other layer. Feeds the client's SIEM, legal hold, and compliance stack. Covered in the Administration module.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This lesson focuses on Layer 02. The specific controls you configure — the MCP server allowlist and egress domain restrictions — sit inside the platform and runtime layer, sandwiched between the identity perimeter the client already owns and the Anthropic-managed safety stack below. That framing matters in the security conversation: you're not asking a client to trust Claude with ungoverned connector access. You're showing them exactly where their policy levers sit within a stack that has four other layers running independently of what any developer can install.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: User-installed vs org-deployed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two control planes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## User-installed and org-deployed servers are governed differently
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Within Layer 02, there are two distinct mechanisms for getting an MCP server into a developer's environment — and they're governed differently. Understanding this split is essential for the security conversation. Most clients conflate the two, which is why the CISO's question ("can developers install anything?") has a nuanced answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User-installed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developer-controlled via local .mcp.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer can add a server to their own `~/.claude.json` or the project's `.mcp.json`. This affects only their own sessions. It's the developer's responsibility. To fully restrict user installs, the admin sets the override policy to deny in `managed-settings.json`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Org-deployed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two mechanisms: allowlist filtering and managed deployment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Deployment:** `managed-mcp.json` pushes fixed servers to every user automatically — no user action required. **Filtering:** `allowedMcpServers` in `managed-settings.json` controls which servers developers are *permitted* to add themselves. Setting `allowManagedMcpServersOnly: true` enforces the filter. These are separate controls — configure both on Day 0.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Configuring the allowlist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 0 configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The allowlist goes into managed-settings.json before kickoff
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The 30-Day Activation Plan lists MCP allowlist setup as a minimum org-level prerequisite for Day 0, alongside SSO/SCIM and spend reporting. It's not optional. Without an enforced MCP policy, developers may be able to connect to unapproved MCP servers — which creates the security exposure the client is trying to avoid.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Work with the client's platform or security team to define the initial approved server list. The pre-kickoff MCP inventory (what servers the team already uses) feeds directly into this. A practical starting set for most code-focused activations:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `// managed-settings.json — MCP allowlist section // allowedMcpServers entries must be objects, not bare strings { "allowManagedMcpServersOnly": true, // prevents unapproved installs "allowedMcpServers": [ { "serverUrl": "https://api.github.com/*" }, // code context, PR operations { "serverUrl": "https://linear.app/mcp/*" }, // ticketing and issue context { "serverCommand": ["npx", "-y", "@playwright/mcp@latest"] }, // browser automation / testing { "serverUrl": "https://*.client-internal.com/*" } // internal systems ] }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The `allowManagedMcpServersOnly: true` flag is the answer to the CISO's question. With it set, developers cannot install servers outside the approved list. Without it, the list is advisory, not enforced.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 4: Approval workflow

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement rhythm

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## New server requests need a standing review process, not an ad hoc one
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The initial allowlist won't cover everything the team needs by Week 3. Build the review process in Week 1 so requests don't stall the engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pre-kickoff: inventory what already exists

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The consultant and CoE lead catalogue MCP servers the team uses today. These go straight onto the approved list with no new evaluation needed. Unvetted servers get flagged for review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 0: set the initial allowlist with the security team

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Work with IT or the platform team to load the approved server list into `managed-settings.json`. Confirm egress domains. Set the user install policy. Share the pre-kickoff inventory 48 hours in advance so the team arrives ready to confirm, not to review for the first time. It should take under an hour.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Weekly: CoE touchpoint includes connector approvals

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The standing weekly CoE meeting covers governance. New connector requests go here. The CoE lead owns the decision; the security team reviews the egress domain for anything non-standard. Turnaround should be same-week, not same-month.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: True/False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## True or false?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Four statements about MCP governance. Mark each one before you see the explanation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mark each statement True or False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With default settings, developers can install any MCP server by adding it to their local `.mcp.json`, regardless of what the org allowlist says.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setting `allowManagedMcpServersOnly: true` in `managed-settings.json` blocks user installs outside the approved list. By default (without this flag), local installs are permitted. The flag is what turns the allowlist from advisory to enforced.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Egress domain allowlists can block outbound calls to non-approved hosts even if a developer successfully installs an unapproved MCP server.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Egress controls are a separate layer from the server allowlist. A server might be installed, but if the domain it calls isn't on the egress allowlist, the network call fails. Defence in depth: the layers work independently.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The MCP allowlist is a Week 4 task. It's safer to let the team experiment freely first, then lock things down at the end of the activation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The 30-Day Activation Plan explicitly lists MCP allowlist setup as a Day 0 prerequisite, alongside SSO/SCIM and spend reporting. "Experiment freely first" creates the exact security exposure the client is trying to avoid, and retrofitting governance after developers have formed habits is harder than setting it up cleanly at the start.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An OAuth-scoped MCP connection means Claude can only access the resources and data the authenticated developer is already authorised to reach.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OAuth scoping is the key answer to "what can Claude see?" Claude inherits the developer's permissions. It doesn't get new access. If a developer can't read a private repo, neither can Claude via MCP. In a security review, this is the detail that closes the "what can Claude see?" question.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MCP governance works through **two independent layers**: what can be installed (the server allowlist), and where it can connect (egress domain controls). Setting both is a Day 0 task, not a Day 30 task. The answer to "can developers install anything?" is a policy decision the admin makes. It's a flag in **managed-settings.json**, not a conversation about trust.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Engagement rhythm scenarios

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Apply the framework

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Engagement rhythm: three situations
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You are leading a 30-day financial services activation. The client has an active MCP allowlist and a CoE governance meeting every Thursday. Three moments in the engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Situation 1 · Pre-kickoff

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before the activation launched, a developer told you they rely on a Confluence MCP server daily. **What should have happened with that information?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Note it as a developer preference

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> They can install it locally on Day 1 using their personal config.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Wait for the developer to raise it at CoE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Let the weekly governance process handle it in Week 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Add it to the pre-kickoff MCP inventory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flag it for the Day 0 allowlist so it is approved without a separate security evaluation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C is correct.** Servers the team already uses go straight onto the approved list without a new security evaluation. That is the point of the pre-kickoff inventory. Day 0's allowlist call should be a confirmation of known tools, not a discovery session. Tools raised for the first time at Week 1 CoE create a gap where the developer either works without MCP context or installs outside the policy.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Situation 2 · Day 0

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The IT lead says the security team needs two more weeks to evaluate Playwright before approving it. The developer cohort onboards tomorrow. **What do you do?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Launch with approved servers, log Playwright as pending

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add Playwright to the next CoE agenda once IT clears it. The cohort onboards on schedule.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Delay the cohort until Playwright is approved

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A single unapproved server is enough reason to hold the launch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Add Playwright to the allowlist without approval

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Testing tools pose minimal risk. The evaluation can happen post-launch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A is correct.** Day 0 needs a safe allowlist, not a complete one. Launch with what is approved, log Playwright as pending, and add it to the next CoE agenda once IT signs off. Delaying the cohort hands your engagement's first impression to an evaluation timeline you do not control. Adding an unapproved server bypasses the process the client's security team just endorsed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Situation 3 · Week 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer needs a Figma MCP server for a design handoff milestone due Friday. The CoE meeting is Thursday. **What do you do?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Local install now, retroactive approval at CoE Thursday

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The developer installs today. You raise it at CoE for formal sign-off.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Contact the security team directly for same-day approval

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Bypass CoE for an expedited review given the deadline pressure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · CoE agenda Thursday, install if approved before Friday

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Put it on the Thursday agenda. Same-week turnaround means the developer can still hit the milestone.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C is correct.** Thursday approval, Friday use: same-week turnaround is what the 30-Day Activation Plan sets as the target, and CoE exists for exactly this situation. A local install before approval quietly undermines the policy the client's CISO signed off on. Bypassing CoE for a direct security track creates a parallel process that eventually conflicts with the governance structure you built.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The governance configuration you set here (allowlist entries, egress domain controls, OAuth scoping) defines the boundaries the plugin enforces. These settings travel with the plugin when it's distributed to the team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 2 OF 8 COMPLETE The allowlist is set. *Now handle the systems that aren't reachable yet.* MCP governance isn't a trust conversation. It's a configuration. The **allowlist** controls what can be installed, **egress domain controls** limit where it can call, and **OAuth scoping** means Claude can only reach what the developer already has permission to access. UP NEXT · LESSON 3 Remote MCP relay: bridging local development Some internal systems are allowlisted but not reachable from the developer's laptop. The remote MCP relay is the bridge. It takes about ten minutes to set up.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
