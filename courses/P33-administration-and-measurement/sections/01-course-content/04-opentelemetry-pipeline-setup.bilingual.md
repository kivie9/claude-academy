# 1.4 — OpenTelemetry pipeline setup
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Administration and Measurement · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/administration-and-measurement/486622
- **Bản tiếng Anh nguyên gốc:** [`04-opentelemetry-pipeline-setup.en.md`](./04-opentelemetry-pipeline-setup.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 4 OF 6 · ADMINISTRATION AND MEASUREMENT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Route every execution event to your SIEM.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you will be able to configure and deploy an OTel pipeline for Claude Code, select the right exporter path for your client’s environment, and push the setup org-wide via managed settings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1: What OTel captures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it captures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The execution feed that metadata surfaces cannot give you.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Audit logs tell you who logged in. The Compliance API tells you what was said. OTel tells you what was run. Every tool call, bash command, and MCP invocation becomes a structured event that streams to your SIEM in real time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a client’s security team wants to know whether a developer ran a specific bash command against a production database, OTel is the only mechanism that can answer that. The event stream includes the tool name, the decision (approved or rejected), and with **OTEL_LOG_TOOL_DETAILS=1**, the command itself.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What you get

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Real-time OTLP stream of every tool call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Eight named metrics covering sessions, tokens, cost, lines of code, commits, PRs, code edit decisions, and active time. Structured log events for every tool call, API request, and MCP invocation. All stream to any OTLP-compatible backend.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Export options

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTLP, Prometheus, or console

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Metrics support OTLP, Prometheus, or console. Events (logs) support OTLP or console. You can route metrics to one backend and events to another using separate exporter env vars. Default protocol is gRPC on port 4317.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The privacy boundary

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt content is not captured by default

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Conversation text is **not captured** unless OTEL_LOG_USER_PROMPTS=1 is explicitly set. Tool parameters and bash commands require OTEL_LOG_TOOL_DETAILS=1 as a separate opt-in. Full tool output content (raw file contents, command output) requires OTEL_LOG_TOOL_CONTENT=1, which additionally requires the tracing beta (CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1) and is truncated at 60 KB. Both flags are off by default.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When to use it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Security alerting, cost attribution, dashboards

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Real-time security alerting, SIEM integration, cost attribution by team or cost center, tool usage dashboards, and any scenario where you need to know what Claude Code executed, not just that a session happened.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel captures **what was executed.** Compliance API captures **what was discussed.** Audit logs capture **admin events.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Pipeline architecture**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2: Pipeline architecture

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **What it captures**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pipeline architecture

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Five steps from zero to a live OTLP stream.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The configuration lives entirely in environment variables. No code changes, no SDK integration. The same five steps apply whether the client runs Splunk, Datadog, Cribl, or any OTLP backend.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enable the *master switch*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set **CLAUDE_CODE_ENABLE_TELEMETRY=1**. This is required. Nothing streams without it. All other OTel env vars are ignored if this flag is absent. This single variable is the gate for the entire pipeline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your exporters

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set **OTEL_METRICS_EXPORTER=otlp** for metrics and **OTEL_LOGS_EXPORTER=otlp** for events. Use **console** for local debugging. Prometheus is available if the client runs a Prometheus-compatible stack. You can mix exporters across signal types.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configure the OTLP endpoint and auth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set **OTEL_EXPORTER_OTLP_ENDPOINT** to the collector URL and **OTEL_EXPORTER_OTLP_HEADERS** with the Authorization bearer token. Default protocol is gRPC on port 4317. Use **OTEL_EXPORTER_OTLP_PROTOCOL=http/json** if the client’s collector does not support gRPC.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deploy via managed settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Push the env block to **managed-settings.json** via MDM. Env vars set here have high precedence and cannot be overridden by developers. This is the only scalable path for orgs with 100 or more developers. Sensitive tokens stay out of individual developer environments.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Verify with a short export interval

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Temporarily set **OTEL_METRIC_EXPORT_INTERVAL=10000** (10 seconds instead of the 60-second default). Run a session, check the backend for incoming data, then remove the override before the production rollout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Configuration by environment**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3: Configuration by environment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Pipeline architecture**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configuration by environment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Same vars. Three different configs.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The env vars are identical across environments. What changes is which exporters you point to, which optional signals you enable, and how you set the values. Each tab shows a complete, working config block.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Dev / local debug

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Production OTLP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Multi-team attribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Dev / local debug

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use console exporters while setting up. Nothing leaves the machine. Good for verifying that OTel is wired and emitting before pointing it at a real backend.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Config block

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
CLAUDE_CODE_ENABLE_TELEMETRY
=
1


OTEL_METRICS_EXPORTER
=
console


OTEL_LOGS_EXPORTER
=
console


OTEL_METRIC_EXPORT_INTERVAL
=
10000
  
# 10s for faster feedback; revert before production
```

> **EN:**
> **Console output lands in the terminal.** Run a short Claude Code session and look for metric and event output. If nothing appears, confirm CLAUDE_CODE_ENABLE_TELEMETRY=1 is set before the other vars in the environment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Production OTLP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Wire directly to the client’s OTLP collector. gRPC is the default and lowest-latency option. Use http/json if the collector does not support gRPC.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Config block

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
CLAUDE_CODE_ENABLE_TELEMETRY
=
1


OTEL_METRICS_EXPORTER
=
otlp


OTEL_LOGS_EXPORTER
=
otlp


OTEL_EXPORTER_OTLP_PROTOCOL
=
grpc


OTEL_EXPORTER_OTLP_ENDPOINT
=
http://collector.example.com:4317


OTEL_EXPORTER_OTLP_HEADERS
=
Authorization=Bearer your-token
```

> **EN:**
> **Deploy this via managed-settings.json, not .env.** The auth header contains a bearer token. Committing it to a repo or leaving it in a shared .env file exposes credentials. MDM-deployed managed settings keep the token out of developer reach.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Multi-team attribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add OTEL_RESOURCE_ATTRIBUTES to tag every metric and event with department, team, or cost center labels. These attributes flow through to dashboards automatically and drive cost attribution reports without any backend-side transforms.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Config block

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
CLAUDE_CODE_ENABLE_TELEMETRY
=
1


OTEL_METRICS_EXPORTER
=
otlp


OTEL_LOGS_EXPORTER
=
otlp


OTEL_EXPORTER_OTLP_ENDPOINT
=
http://collector.example.com:4317


OTEL_EXPORTER_OTLP_HEADERS
=
Authorization=Bearer your-token


OTEL_RESOURCE_ATTRIBUTES
=
department=engineering,team.id=platform,cost_center=eng-123
```

> **EN:**
> **Push a different OTEL_RESOURCE_ATTRIBUTES block per team via MDM.** Each team gets its labels baked in at deployment time. The collector receives pre-tagged data with no enrichment step required.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Signal types**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: Signal types

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Configuration by environment**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Signal types

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Eight metrics. Dozens of events. The opt-in flags determine what you see.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Metrics stream by default once you enable the master switch. Events require OTEL_LOGS_EXPORTER to be set. Everything else is opt-in. Flip each card to see what you get and what enables it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 1: Metrics

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Default on

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Metrics

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No additional opt-in

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What they cover

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Eight named time-series metrics: sessions, tokens, cost.usage (USD), lines of code, commits, pull requests, code edit decisions, and active time. All stream continuously once CLAUDE_CODE_ENABLE_TELEMETRY=1 is set. **No additional opt-ins required.** Cost.usage carries model, query_source, speed, effort, and tool attribution attributes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 2: Events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Execution stream

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTEL_LOGS_EXPORTER required

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What they cover

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Every tool call, API request, permission mode change, MCP connection, and auth event as a structured log. Require **OTEL_LOGS_EXPORTER=otlp**. Tool parameters and bash commands require **OTEL_LOG_TOOL_DETAILS=1** as a second opt-in. Full tool output content (raw file contents, command output) requires **OTEL_LOG_TOOL_CONTENT=1** plus the tracing beta (**CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1**), truncated at 60 KB.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 3: Cost attribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Attribution model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost attribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Built into cost.usage

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Attribute fields

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The cost.usage metric carries: **model, query_source, speed, effort, agent.name, skill.name, plugin.name, mcp_server.name, mcp_tool.name.** Add OTEL_RESOURCE_ATTRIBUTES to layer org-level labels (department, cost_center) on top. Both flow to dashboards without any backend-side transforms.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 4: Security events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Security signals

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Security events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Partial opt-in

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see coverage ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What requires opt-in

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tool decisions (approved or rejected), permission mode changes, and MCP server connections are captured by default when OTEL_LOGS_EXPORTER is set. Bash command content requires **OTEL_LOG_TOOL_DETAILS=1**. Full tool input and output content requires **OTEL_LOG_TOOL_CONTENT=1** plus the tracing beta (**CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1**); content is truncated at 60 KB. Enable only what the security policy requires.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Deployment decisions**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 5: Scored simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Signal types**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Deployment decisions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four configuration calls. Get the pipeline right.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Four decisions. Each one has a technically defensible wrong answer. Eight points total.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel deployment · Four decisions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You are deploying OTel for a 500-developer client. Their CISO wants tool execution events in Splunk. Engineering leadership wants department-level cost attribution. IT wants the config pushed via MDM so developers cannot change it. **Click a card to commit to a choice.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score · **0 / 8**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 4 · Tool execution in Splunk

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CISO wants every bash command run via Claude Code to appear as a structured event in Splunk. **Which configuration makes that happen?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set OTEL_METRICS_EXPORTER=otlp

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Metrics will flow to Splunk, including session counts, token usage, and cost.usage data. The CISO will have quantitative data on developer activity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set OTEL_LOGS_EXPORTER=otlp and OTEL_LOG_TOOL_DETAILS=1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tool execution events, including bash commands, stream to Splunk as structured log events. OTEL_LOG_TOOL_DETAILS adds the command content to each event.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set OTEL_LOGS_EXPORTER=otlp without tool details

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Session events, permission changes, and tool decisions will stream to Splunk. Bash command content will not be included without the OTEL_LOG_TOOL_DETAILS flag.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 2 of 4 · Department-level cost attribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engineering leadership wants cost.usage data broken out by department in dashboards. All 500 developers share one Claude org. **How do you attribute costs?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Create separate API keys per department

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> API key segmentation lets you route billing data to the right cost center at the API level. Each department uses its own key.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add OTEL_RESOURCE_ATTRIBUTES with department and cost_center labels via MDM

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTEL_RESOURCE_ATTRIBUTES tags every metric and event from a machine with the specified labels. Push different attribute blocks per team via MDM and the labels flow to dashboards automatically.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Create separate Claude orgs per department

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Separate orgs provide complete spend isolation. Each department’s usage is tracked independently with no risk of cross-contamination in reporting.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 3 of 4 · Org-wide deployment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IT needs to deploy the OTel config to 500 developer machines. Developers must not be able to override the telemetry settings. **What is the deployment path?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write an onboarding runbook and ask developers to set the env vars

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A well-documented runbook gives developers clear instructions. Most engineers will follow a clear setup guide if it is part of onboarding.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Push the env block in managed-settings.json via the MDM platform

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Env vars in managed-settings.json have high precedence and cannot be overridden by local developer env or .env files. This is the standard enterprise deployment pattern.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Commit the env vars to a shared .env file in the project root

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A shared .env checked into the main repo ensures every developer who clones the project gets the config automatically. It is a lightweight approach that requires no MDM infrastructure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 4 of 4 · Privacy question from the CISO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CISO asks: are developer conversations being captured in the OTel stream? **What is the accurate answer?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Yes, the pipeline captures conversation content for compliance purposes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Capturing conversation content is a significant compliance benefit. The CISO will want to know this data is being retained and can be reviewed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It can be captured if they opt in, so the CISO should check whether that flag is set

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The opt-in framing is accurate. Explaining that an explicit flag controls this puts the decision in the client’s hands.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No. Prompt content is not captured by default. OTEL_LOG_USER_PROMPTS=1 is an opt-in not in the current config

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel captures execution events, not conversation content. Prompt capture requires an explicit opt-in flag that is off by default and not included in this deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Final score

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 0 / 8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The path you took

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run the scenario again

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Artifact

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact · Lesson 4 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel Configuration + Dashboard Spec

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Build your artifact: OTel config block

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can now configure the full pipeline. This contribution is the **OTel config block** your client’s DevOps team will deploy — the environment variable stack and the managed-settings entry that routes telemetry to their backend.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write the environment variable block: CLAUDE_CODE_ENABLE_TELEMETRY=1, your chosen exporter type, and the endpoint for the client’s observability backend. Choose the exporter that fits their existing stack and note why.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write the managed-settings.json telemetry entry for org-wide deployment. This is what you hand to the DevOps lead — confirm it applies before developers install Claude Code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Note which signal types your config will stream by default (metrics and events) and which require explicit opt-in (prompt content, tool details). Document the opt-in decision for the client’s security review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 4 OF 6 COMPLETE Five env vars. One pipeline. *No guesswork.* You can configure a working OTel pipeline from scratch, explain the difference between metrics and events, and push the config org-wide via managed settings. The call that matters on most engagements: **OTel does not capture conversation content by default.** Prompt capture is an explicit opt-in that is off unless you set it. UP NEXT · LESSON 5 Audit logs and querying Lesson 5 covers the 180-day audit log window, the three access patterns (CSV export, Compliance API, and OTel SIEM), and how to pick the right one for each client scenario.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
