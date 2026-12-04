# 1.4 — OpenTelemetry pipeline setup

- **Source:** https://anthropic-partners.skilljar.com/administration-and-measurement/486622

---

HERO

LESSON 4 OF 6 · ADMINISTRATION AND MEASUREMENT

## Route every execution event to your SIEM.

By the end of this lesson, you will be able to configure and deploy an OTel pipeline for Claude Code, select the right exporter path for your client’s environment, and push the setup org-wide via managed settings.

TOPIC 1: What OTel captures

What it captures

## The execution feed that metadata surfaces cannot give you.

Audit logs tell you who logged in. The Compliance API tells you what was said. OTel tells you what was run. Every tool call, bash command, and MCP invocation becomes a structured event that streams to your SIEM in real time.

When a client’s security team wants to know whether a developer ran a specific bash command against a production database, OTel is the only mechanism that can answer that. The event stream includes the tool name, the decision (approved or rejected), and with **OTEL_LOG_TOOL_DETAILS=1**, the command itself.

What you get

Real-time OTLP stream of every tool call

Eight named metrics covering sessions, tokens, cost, lines of code, commits, PRs, code edit decisions, and active time. Structured log events for every tool call, API request, and MCP invocation. All stream to any OTLP-compatible backend.

Export options

OTLP, Prometheus, or console

Metrics support OTLP, Prometheus, or console. Events (logs) support OTLP or console. You can route metrics to one backend and events to another using separate exporter env vars. Default protocol is gRPC on port 4317.

The privacy boundary

Prompt content is not captured by default

Conversation text is **not captured** unless OTEL_LOG_USER_PROMPTS=1 is explicitly set. Tool parameters and bash commands require OTEL_LOG_TOOL_DETAILS=1 as a separate opt-in. Full tool output content (raw file contents, command output) requires OTEL_LOG_TOOL_CONTENT=1, which additionally requires the tracing beta (CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1) and is truncated at 60 KB. Both flags are off by default.

When to use it

Security alerting, cost attribution, dashboards

Real-time security alerting, SIEM integration, cost attribution by team or cost center, tool usage dashboards, and any scenario where you need to know what Claude Code executed, not just that a session happened.

Working rule

OTel captures **what was executed.** Compliance API captures **what was discussed.** Audit logs capture **admin events.**

Next: **Pipeline architecture**

TOPIC 2: Pipeline architecture

Back: **What it captures**

Pipeline architecture

## Five steps from zero to a live OTLP stream.

The configuration lives entirely in environment variables. No code changes, no SDK integration. The same five steps apply whether the client runs Splunk, Datadog, Cribl, or any OTLP backend.

1

Enable the *master switch*

Set **CLAUDE_CODE_ENABLE_TELEMETRY=1**. This is required. Nothing streams without it. All other OTel env vars are ignored if this flag is absent. This single variable is the gate for the entire pipeline.

2

Choose your exporters

Set **OTEL_METRICS_EXPORTER=otlp** for metrics and **OTEL_LOGS_EXPORTER=otlp** for events. Use **console** for local debugging. Prometheus is available if the client runs a Prometheus-compatible stack. You can mix exporters across signal types.

3

Configure the OTLP endpoint and auth

Set **OTEL_EXPORTER_OTLP_ENDPOINT** to the collector URL and **OTEL_EXPORTER_OTLP_HEADERS** with the Authorization bearer token. Default protocol is gRPC on port 4317. Use **OTEL_EXPORTER_OTLP_PROTOCOL=http/json** if the client’s collector does not support gRPC.

4

Deploy via managed settings

Push the env block to **managed-settings.json** via MDM. Env vars set here have high precedence and cannot be overridden by developers. This is the only scalable path for orgs with 100 or more developers. Sensitive tokens stay out of individual developer environments.

5

Verify with a short export interval

Temporarily set **OTEL_METRIC_EXPORT_INTERVAL=10000** (10 seconds instead of the 60-second default). Run a session, check the backend for incoming data, then remove the override before the production rollout.

Next: **Configuration by environment**

TOPIC 3: Configuration by environment

Back: **Pipeline architecture**

Configuration by environment

## Same vars. Three different configs.

The env vars are identical across environments. What changes is which exporters you point to, which optional signals you enable, and how you set the values. Each tab shows a complete, working config block.

Dev / local debug

Production OTLP

Multi-team attribution

01

Dev / local debug

Use console exporters while setting up. Nothing leaves the machine. Good for verifying that OTel is wired and emitting before pointing it at a real backend.

Config block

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

**Console output lands in the terminal.** Run a short Claude Code session and look for metric and event output. If nothing appears, confirm CLAUDE_CODE_ENABLE_TELEMETRY=1 is set before the other vars in the environment.

02

Production OTLP

Wire directly to the client’s OTLP collector. gRPC is the default and lowest-latency option. Use http/json if the collector does not support gRPC.

Config block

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

**Deploy this via managed-settings.json, not .env.** The auth header contains a bearer token. Committing it to a repo or leaving it in a shared .env file exposes credentials. MDM-deployed managed settings keep the token out of developer reach.

03

Multi-team attribution

Add OTEL_RESOURCE_ATTRIBUTES to tag every metric and event with department, team, or cost center labels. These attributes flow through to dashboards automatically and drive cost attribution reports without any backend-side transforms.

Config block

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

**Push a different OTEL_RESOURCE_ATTRIBUTES block per team via MDM.** Each team gets its labels baked in at deployment time. The collector receives pre-tagged data with no enrichment step required.

Next: **Signal types**

TOPIC 4: Signal types

Back: **Configuration by environment**

Signal types

## Eight metrics. Dozens of events. The opt-in flags determine what you see.

Metrics stream by default once you enable the master switch. Events require OTEL_LOGS_EXPORTER to be set. Everything else is opt-in. Flip each card to see what you get and what enables it.

Card 1: Metrics

Default on

Metrics

No additional opt-in

Flip to see coverage ›

What they cover

Eight named time-series metrics: sessions, tokens, cost.usage (USD), lines of code, commits, pull requests, code edit decisions, and active time. All stream continuously once CLAUDE_CODE_ENABLE_TELEMETRY=1 is set. **No additional opt-ins required.** Cost.usage carries model, query_source, speed, effort, and tool attribution attributes.

Card 2: Events

Execution stream

Events

OTEL_LOGS_EXPORTER required

Flip to see coverage ›

What they cover

Every tool call, API request, permission mode change, MCP connection, and auth event as a structured log. Require **OTEL_LOGS_EXPORTER=otlp**. Tool parameters and bash commands require **OTEL_LOG_TOOL_DETAILS=1** as a second opt-in. Full tool output content (raw file contents, command output) requires **OTEL_LOG_TOOL_CONTENT=1** plus the tracing beta (**CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1**), truncated at 60 KB.

Card 3: Cost attribution

Attribution model

Cost attribution

Built into cost.usage

Flip to see coverage ›

Attribute fields

The cost.usage metric carries: **model, query_source, speed, effort, agent.name, skill.name, plugin.name, mcp_server.name, mcp_tool.name.** Add OTEL_RESOURCE_ATTRIBUTES to layer org-level labels (department, cost_center) on top. Both flow to dashboards without any backend-side transforms.

Card 4: Security events

Security signals

Security events

Partial opt-in

Flip to see coverage ›

What requires opt-in

Tool decisions (approved or rejected), permission mode changes, and MCP server connections are captured by default when OTEL_LOGS_EXPORTER is set. Bash command content requires **OTEL_LOG_TOOL_DETAILS=1**. Full tool input and output content requires **OTEL_LOG_TOOL_CONTENT=1** plus the tracing beta (**CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1**); content is truncated at 60 KB. Enable only what the security policy requires.

Next: **Deployment decisions**

TOPIC 5: Scored simulation

Back: **Signal types**

Scenario · Deployment decisions

## Four configuration calls. Get the pipeline right.

Four decisions. Each one has a technically defensible wrong answer. Eight points total.

Simulation

OTel deployment · Four decisions

You are deploying OTel for a 500-developer client. Their CISO wants tool execution events in Splunk. Engineering leadership wants department-level cost attribution. IT wants the config pushed via MDM so developers cannot change it. **Click a card to commit to a choice.**

Score · **0 / 8**

1

Decision 1 of 4 · Tool execution in Splunk

The CISO wants every bash command run via Claude Code to appear as a structured event in Splunk. **Which configuration makes that happen?**

Choose your move

A

Set OTEL_METRICS_EXPORTER=otlp

Metrics will flow to Splunk, including session counts, token usage, and cost.usage data. The CISO will have quantitative data on developer activity.

Select

B

Set OTEL_LOGS_EXPORTER=otlp and OTEL_LOG_TOOL_DETAILS=1

Tool execution events, including bash commands, stream to Splunk as structured log events. OTEL_LOG_TOOL_DETAILS adds the command content to each event.

Select

C

Set OTEL_LOGS_EXPORTER=otlp without tool details

Session events, permission changes, and tool decisions will stream to Splunk. Bash command content will not be included without the OTEL_LOG_TOOL_DETAILS flag.

Select

2

Decision 2 of 4 · Department-level cost attribution

Engineering leadership wants cost.usage data broken out by department in dashboards. All 500 developers share one Claude org. **How do you attribute costs?**

Choose your move

A

Create separate API keys per department

API key segmentation lets you route billing data to the right cost center at the API level. Each department uses its own key.

Select

B

Add OTEL_RESOURCE_ATTRIBUTES with department and cost_center labels via MDM

OTEL_RESOURCE_ATTRIBUTES tags every metric and event from a machine with the specified labels. Push different attribute blocks per team via MDM and the labels flow to dashboards automatically.

Select

C

Create separate Claude orgs per department

Separate orgs provide complete spend isolation. Each department’s usage is tracked independently with no risk of cross-contamination in reporting.

Select

3

Decision 3 of 4 · Org-wide deployment

IT needs to deploy the OTel config to 500 developer machines. Developers must not be able to override the telemetry settings. **What is the deployment path?**

Choose your move

A

Write an onboarding runbook and ask developers to set the env vars

A well-documented runbook gives developers clear instructions. Most engineers will follow a clear setup guide if it is part of onboarding.

Select

B

Push the env block in managed-settings.json via the MDM platform

Env vars in managed-settings.json have high precedence and cannot be overridden by local developer env or .env files. This is the standard enterprise deployment pattern.

Select

C

Commit the env vars to a shared .env file in the project root

A shared .env checked into the main repo ensures every developer who clones the project gets the config automatically. It is a lightweight approach that requires no MDM infrastructure.

Select

4

Decision 4 of 4 · Privacy question from the CISO

The CISO asks: are developer conversations being captured in the OTel stream? **What is the accurate answer?**

Choose your move

A

Yes, the pipeline captures conversation content for compliance purposes

Capturing conversation content is a significant compliance benefit. The CISO will want to know this data is being retained and can be reviewed.

Select

B

It can be captured if they opt in, so the CISO should check whether that flag is set

The opt-in framing is accurate. Explaining that an explicit flag controls this puts the decision in the client’s hands.

Select

C

No. Prompt content is not captured by default. OTEL_LOG_USER_PROMPTS=1 is an opt-in not in the current config

OTel captures execution events, not conversation content. Prompt capture requires an explicit opt-in flag that is off by default and not included in this deployment.

Select

/cs-sim-steps

Final score

0 / 8

The path you took

Run the scenario again

/cs-sim

Artifact

Course artifact · Lesson 4 contribution

OTel Configuration + Dashboard Spec

Build your artifact: OTel config block

You can now configure the full pipeline. This contribution is the **OTel config block** your client’s DevOps team will deploy — the environment variable stack and the managed-settings entry that routes telemetry to their backend.

1.

Write the environment variable block: CLAUDE_CODE_ENABLE_TELEMETRY=1, your chosen exporter type, and the endpoint for the client’s observability backend. Choose the exporter that fits their existing stack and note why.

2.

Write the managed-settings.json telemetry entry for org-wide deployment. This is what you hand to the DevOps lead — confirm it applies before developers install Claude Code.

3.

Note which signal types your config will stream by default (metrics and events) and which require explicit opt-in (prompt content, tool details). Document the opt-in decision for the client’s security review.

LESSON CLOSE LESSON 4 OF 6 COMPLETE Five env vars. One pipeline. *No guesswork.* You can configure a working OTel pipeline from scratch, explain the difference between metrics and events, and push the config org-wide via managed settings. The call that matters on most engagements: **OTel does not capture conversation content by default.** Prompt capture is an explicit opt-in that is off unless you set it. UP NEXT · LESSON 5 Audit logs and querying Lesson 5 covers the 180-day audit log window, the three access patterns (CSV export, Compliance API, and OTel SIEM), and how to pick the right one for each client scenario.
