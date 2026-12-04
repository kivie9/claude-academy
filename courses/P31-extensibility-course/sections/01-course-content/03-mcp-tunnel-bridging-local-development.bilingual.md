# 1.3 — MCP tunnel: bridging local development
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Extensibility · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/extensibility-course/486607
- **Bản tiếng Anh nguyên gốc:** [`03-mcp-tunnel-bridging-local-development.en.md`](./03-mcp-tunnel-bridging-local-development.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 3 OF 8 · EXTENSIBILITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The client's internal API isn't reachable. The relay is.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you know when to use the remote MCP relay pattern, how to set it up, and how to explain it to a client's platform team without it becoming a security escalation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: The problem

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The last-mile problem

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Allowlisted but unreachable: when the remote MCP relay bridges the gap
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The MCP allowlist controls what can be approved. The relay controls what's actually reachable. They solve different problems.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The scenario comes up on nearly every enterprise engagement: a developer needs Claude Code to connect to an internal REST API, a database, or a private service. The system is legitimate and already approved for MCP access. But it only accepts connections from inside the corporate network, and Claude Code is running on a developer's laptop that can't directly reach it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Without this MCP tunnel, the developer copies API responses manually into the Claude Code session. That works for a one-off task. It's unsustainable for a team, and it defeats the purpose of the MCP connection.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What the relay actually does

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The remote MCP relay is a **relay between Claude Code and an MCP server** running inside the client's network. The developer's laptop talks to the relay endpoint; the relay endpoint talks to the internal system. The security boundary stays intact.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The relay pattern is the same concept as a reverse proxy or API gateway: the relay sits between the client and the target system, and only the defined protocol passes through it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: When to use it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Architecture decision

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Use the relay pattern only when direct connection isn't possible
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The relay adds latency and an extra point of failure. Don't use it if a direct connection works.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Direct MCP connection

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Target system is reachable from the developer's environment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SaaS tools (GitHub, Linear, Slack), VPN-accessible systems, or anything the developer's machine can reach directly. Run `claude mcp add` and the connection works. No tunnel needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Remote MCP relay

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Target system is behind a network boundary the laptop can't cross

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Internal APIs that only accept requests from specific subnets, air-gapped environments, or systems where the client won't open a firewall rule for developer laptops. The relay bridges the gap without exposing the target internal system directly to every developer laptop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Connecting to internal systems: the relay pattern and the security conversation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The 30-Day Activation Plan introduces this connection pattern in Week 1 as part of Claude Code 101. Treat it as standard setup for any client with internal systems, not an edge case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The approach: deploy an MCP server inside the corporate network where it can reach the internal system, then expose it via an HTTP or SSE endpoint that developers can reach over VPN. Claude Code connects using the `sse` or `http` transport. Configure it in `.mcp.json`:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `# Configure in .mcp.json — connect to an MCP server running inside the corporate network { "mcpServers": { "internal-api": { "type": "sse", "url": "https://mcp.client-internal.com/sse" } } } # Or via the CLI claude mcp add --transport sse internal-api https://mcp.client-internal.com/sse`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What the platform team needs to know** The MCP server carries only MCP protocol traffic — tool call requests and responses. It does not give Claude Code general network access to the internal environment. The MCP server running inside the network controls exactly which tools and resources are exposed. The security boundary is at the MCP server.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Authentication to the MCP endpoint can go through OAuth (for HTTP/SSE servers that support it), static headers (API keys or bearer tokens), or `headersHelper` for custom authentication such as internal SSO, Kerberos, or short-lived tokens. OAuth is common when the client's identity platform supports it, but not all internal systems require it. Configure authentication in `.mcp.json` to match how the MCP server expects credentials.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Decision

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Which scenario calls for the relay pattern?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Three situations from a typical activation week: one needs the relay, and the others don't.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Architecture

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You're configuring MCP connections for a client's developer cohort. Which situation is the right use case for the remote MCP relay?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Connecting to GitHub for code context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The team wants Claude Code to access PR history and file contents from their GitHub repositories.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Connecting to an internal Confluence instance

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer needs Claude Code to call an internal Confluence instance that's only reachable from inside the corporate network.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Deploying an approved MCP server across the whole org

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CoE wants every developer to have access to the Linear MCP server without individual installation steps.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B is correct.** The relay pattern fits exactly this case: a system that's approved and legitimate, but only reachable from inside the corporate network. Deploy an MCP server inside that network, expose it via HTTP or SSE, and connect Claude Code to it over VPN. Confluence behind a VPN-only perimeter is the canonical example. **A:** GitHub is a SaaS tool with a public endpoint. A direct MCP connection works without a relay — adding one introduces unnecessary complexity and latency. **C:** Org-wide deployment is a `managed-mcp.json` job, not a relay scenario. The relay solves a network reachability problem; managed deployment solves a distribution problem. These are different decisions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECOND INTERACTION: Security objection

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The platform team pushes back. How do you respond?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The tunnel setup is technically correct, but the objection is architectural. Three ways to respond, and one of them works.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Security framing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The client’s platform security lead says: ‘We can’t allow Claude Code to make calls through a tunnel. We don’t know what traffic is flowing through it.’ What do you say?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Agree and remove the tunnel

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Agree and remove the tunnel from the setup, since the client’s security preference takes precedence.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Explain what the tunnel carries

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Explain that the tunnel carries only MCP protocol traffic: tool calls and responses. It’s not a VPN and it doesn’t open a general network path to the internal environment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Tell them to raise a security exception

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tell the platform team to raise a security exception so they can review tunnel traffic logs after deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B is correct.** The relay carries only MCP tool calls (what Claude asks the server to do) and responses (what the server returns). It is not a VPN. It doesn’t give Claude Code general network access to the internal environment. Explaining this distinction resolves the objection in most cases. **A:** Removing the relay means developers can’t reach the internal system at all. Before conceding, explain what the relay actually carries. The concern is usually based on a misunderstanding of what it does. **C:** Log review doesn’t address the concern. The platform team is worried about what data flows now, not retrospective visibility. Resolve the architectural question first (what the relay carries) before discussing monitoring.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If the client has internal systems behind a network boundary, the relay configuration becomes an additional entry in the plugin’s `.mcp.json`, packaged alongside the standard MCP server configs in Lesson 5.8.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 3 OF 8 COMPLETE MCP is connected. *Now build what runs on top of it.* The remote MCP relay solves a specific problem: an **internal system** that's approved and legitimate, but behind a network boundary Claude Code can't cross directly. Deploy an MCP server inside the network, expose it via HTTP or SSE, and connect through it — it carries only **MCP protocol traffic**, not general network access. Configure authentication to match the MCP server's requirements: OAuth, static headers, or custom credentials via **headersHelper**. UP NEXT · LESSON 4 Skills: packaging reusable task expertise The client's standards live in documents that no one reads consistently. Skills package them into something Claude loads automatically: the right format, the right constraints, every session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
