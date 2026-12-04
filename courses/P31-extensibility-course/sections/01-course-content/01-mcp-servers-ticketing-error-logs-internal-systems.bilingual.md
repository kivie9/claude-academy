# 1.1 — MCP servers: ticketing, error logs, internal systems
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Extensibility · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/extensibility-course/486605
- **Bản tiếng Anh nguyên gốc:** [`01-mcp-servers-ticketing-error-logs-internal-systems.en.md`](./01-mcp-servers-ticketing-error-logs-internal-systems.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 1 OF 8 · EXTENSIBILITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## MCP connects Claude Code to your client's systems.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can connect Claude Code to a client's ticketing, error monitoring, or internal API and explain the connection model to the client's platform team in terms they'll understand.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: What MCP is

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The connection model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## MCP reaches outside the terminal to connect Claude to the client's tools
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Code ships with tools for reading files, running code, and searching the web. MCP is the standard that lets you add more, specific to the client's environment, specific to the engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MCP (Model Context Protocol) is an open standard for connecting Claude to external systems. When you install an MCP server, you're giving Claude three new categories of capability in that environment. The model stays the same; what it can reach changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tools

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Actions Claude can take in the external system: creating a ticket, querying a database, triggering a pipeline run. The model decides which tool to call and what to pass it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Resources

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Data Claude can read from the external system: open tickets, recent error logs, API schemas. Loaded into context on demand, not constantly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reusable context templates the server exposes, such as a standardised preamble that loads the client's API documentation before any coding task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scoping

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MCP servers can be project-level (one repo), user-level (one developer), or org-level (all developers). The right scope depends on whether this is personal setup or a team deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: How to connect

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Installation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## One install command—config placement determines scope
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The install pattern is consistent across all MCP servers. Where the config file lands is what changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run `claude mcp add` followed by the server name and any configuration the server requires. For `--scope project`, Claude Code writes the result to `.mcp.json`; the default local scope writes to `~/.claude.json`. Three real examples from the Activation Plan starter kit:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `# Ticketing - pull issue context before writing a fix claude mcp add linear # Browser automation and end-to-end testing claude mcp add --transport stdio playwright -- npx @playwright/mcp@latest # Verify the server loaded and check what tools it exposed /mcp`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After installation, run `/mcp` at the start of any session to see the connected MCP servers and the tools they expose. That list is what Claude can actually reach in the current session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Config placement:** `.mcp.json` in the project root scopes the server to that project only. `~/.claude.json` with `--scope user` makes it available across all of that developer's projects. Note: the default scope (local) also writes to `~/.claude.json` but keys it to the current project; the server won't appear elsewhere. Org-level deployment goes through `managed-settings.json` (covered in the next lesson).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Three archetypes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenarios

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three MCP archetypes that come up on nearly every activation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The Activation Plan pre-kickoff checklist asks: what MCP servers does this client already use? These are the categories to inventory.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ticketing systems

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Jira, Linear, GitHub Issues. Claude pulls ticket context before writing a fix: no copy-paste, no context loss. The "Ticket to PR" pattern from the Enablement Deck starts here. Without this connection, developers manually copy ticket descriptions into the session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Error logs and observability

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel, Datadog, Sentry. Claude reads recent error traces directly when debugging. This compresses the loop between "error appeared in production" and "fix is underway." For clients doing modernisation work, this is high signal.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Internal systems

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Private APIs, internal databases, service catalogues, Confluence, proprietary tooling. These require a custom or client-built MCP server, or the MCP tunnel when the system isn't reachable from the developer's laptop. Both are covered in Lesson 5.3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 4: What Claude sees after connection

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The framing that lands with clients

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## MCP is a context amplifier, not a data integration project
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The business case for MCP isn't "Claude can read Jira." It's something sharper than that.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a developer fixes a bug today, they open the ticket, read the description, switch to the editor, open the relevant files, then start typing. MCP collapses the first two steps: when the ticket context is already loaded into Claude's session, the developer starts with Claude already oriented — no context loss.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What this means for security and platform teams** For the security and platform teams, the framing depends on how the MCP server authenticates. For OAuth-scoped servers, Claude inherits the user's own permissions — the MCP server surfaces what the user already has access to, nothing more. That distinction usually resolves the "what can Claude see?" question in the security review. But servers using static API keys, service accounts, or `headersHelper` credentials may grant access that differs from the user's own. Always confirm how the MCP server authenticates and what tools it exposes before deploying to a team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Framing for the client conversation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Properly scoped MCP servers should not grant access beyond what the user or configured credential can reach. It reduces how many context switches developers make to get there. Always review how the MCP server authenticates and what it exposes before deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Decision

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The platform team has a constraint
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You're setting up MCP on Day 3 of the activation. The client's platform team flags a restriction.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Architecture

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The platform team says: **"Our security policy blocks external network calls from developer laptops. All traffic has to stay on the corporate network. We still want Claude Code to reach the internal Jira instance. What MCP configuration fits?"**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Use a cloud-hosted MCP server that proxies Jira

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Route all Jira calls through a hosted MCP proxy. The developer's laptop talks to the proxy; the proxy talks to Jira.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Skip MCP and have developers copy-paste ticket context manually

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Treat this as a blocker and fall back to manual context loading until the policy is reviewed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Run a local stdio MCP server that calls Jira via the corporate network

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The MCP server runs as a subprocess on the developer's laptop. Traffic to Jira goes through the corporate network path, with no external calls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C is correct.** The key is MCP transport type. A local stdio server runs as a subprocess on the developer's machine. It uses whatever network path the laptop already has. If the laptop can reach Jira via the corporate network or VPN, the MCP server can too. No external calls, no new firewall exceptions required. Option A still makes an external call from the laptop (to the proxy). Option B treats a solvable configuration problem as a blocker and wastes the team's first week.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 1 OF 8 COMPLETE You know how to connect. *Now learn how to govern.* MCP gives Claude access to the client's environment through a consistent interface: **tools, resources, and prompts** scoped to what the developer already has permission to reach. The install is one command; the right **transport type and scoping level** depend on the client's security posture. UP NEXT · LESSON 2 Approved-server governance and the MCP allowlist The client's CISO will ask: can developers install any MCP server they want? The allowlist is your answer. Configure it before kickoff, not after.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
