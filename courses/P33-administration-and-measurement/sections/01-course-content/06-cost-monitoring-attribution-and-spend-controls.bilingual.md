# 1.6 — Cost monitoring, attribution, and spend controls
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Administration and Measurement · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/administration-and-measurement/486624
- **Bản tiếng Anh nguyên gốc:** [`06-cost-monitoring-attribution-and-spend-controls.en.md`](./06-cost-monitoring-attribution-and-spend-controls.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 6 OF 6 · ADMINISTRATION AND MEASUREMENT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cost without attribution is just a number.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you will be able to identify the three visibility layers for spend data, explain how the cost.usage metric enables per-team attribution, and configure spend limits using the Admin API.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1: Three visibility layers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Visibility layers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three surfaces. Each answers a different spend question.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Cost visibility on a Claude Code engagement does not come from a single dashboard. Three surfaces cover different use cases, and the right one depends on whether the client needs an overview, a programmatic query, or per-team attribution in a SIEM.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In practice, most clients use all three: the Admin dashboard for daily awareness, the Analytics API for building internal cost reports, and the OTel cost.usage metric for charge-back attribution across teams.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin dashboard

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Organization settings shows **Spend by model and feature** as a visual overview. Updated daily. No API access required. Useful for executives who need a summary view but not for programmatic reporting or per-team breakdowns.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Analytics API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A programmatic interface providing **aggregated spend and usage by workspace**. Daily snapshots. Supports querying by date range and exporting for BI tools. Covers all Claude usage, not just Claude Code. Authentication requires an admin API key.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel cost.usage metric

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The **claude_code.cost.usage** metric in the OTel stream carries spend in USD per session. It is the only surface that supports per-team attribution via OTEL_RESOURCE_ATTRIBUTES labels. Real-time, not batched. Covered in depth in Topic 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The cost.usage metric**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2: The cost.usage metric

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Visibility layers**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost metric

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The metric that makes charge-back possible.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> claude_code.cost.usage reports estimated spend in USD per Claude Code session, tagged with the attributes that make per-team reporting work. It is the attribution surface that no other visibility layer provides.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it measures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Attribution attributes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Approximation caveat

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 1: What it measures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it measures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> claude_code.cost.usage emits a running USD spend value at the end of each Claude Code session. It accumulates across API requests within that session and reflects the cost of input tokens, output tokens, cache reads, and cache creation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The companion metric

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **claude_code.token.usage** breaks spend into token counts by type: input, output, cacheRead, and cacheCreation, all attributed with the same model and team labels as the cost metric.
> - Use token.usage when a client needs to understand the composition of their cost, not just the total. Cache read versus cache creation ratios tell you whether session design is efficient.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The metric is emitted per session, not per request.** A long session accumulates as it runs. Query your SIEM for the session total, not individual data points, when building cost reports.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 2: Attribution attributes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Attribution attributes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Every cost.usage data point carries a set of built-in attributes, plus any custom labels applied via OTEL_RESOURCE_ATTRIBUTES. This combination is what makes per-team and per-project charge-back possible.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Built-in attributes on every data point

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **model**: which Claude model was used (e.g. claude-sonnet-4-6)
> - **query_source**: where the request originated: human, subtask, or tool_use
> - **agent.name, skill.name, plugin.name, mcp_server.name, mcp_tool.name**: when the session used these features, the relevant name is tagged automatically

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Custom labels via MDM

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Set **OTEL_RESOURCE_ATTRIBUTES="department=engineering,team.id=platform,cost_center=eng-123"** in the managed settings file to add org-defined labels to every metric from devices in that scope.
> - Deploy different attribute values per team by scoping the MDM profile. All metrics from a developer in the Platform team carry team.id=platform automatically.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Custom attributes are additive.** They do not replace the built-in attributes. A data point will carry both the model label and your custom cost_center label simultaneously.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 3: Approximation caveat

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Approximation caveat

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The cost.usage metric reports **estimated spend.** It is a client-side approximation based on published model pricing applied to token counts. The authoritative billing figure comes from the API provider: Anthropic Console, Amazon Bedrock, or Google Vertex.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What this means in practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use the OTel cost metric for charge-back allocation, team budgeting, and trend monitoring.
> - Use the API provider's billing dashboard for the actual invoice number. Never quote the OTel figure as the billable amount to a finance team.
> - Variance is typically small but can appear during model pricing changes or when caching behavior shifts. Reconcile against official billing quarterly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **This caveat belongs in every cost monitoring briefing to the client.** It prevents a mismatch between the "spend by team" number the SIEM reports and the line item on the invoice.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Spend limits and controls**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3: Spend limits and attribution controls (flip cards 2x2)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The cost.usage metric**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Spend controls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Limits, labels, alerts, and the one caveat to carry forward.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Four decisions that come up on every cost and governance conversation. Flip each card to see how to implement it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 1: Spend limits via Admin API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Budget enforcement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Spend limits via Admin API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Available now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip for implementation ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How to set it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Admin API **/organizations/{id}/spend-limits** endpoint sets monthly hard caps per workspace. When a workspace hits its limit, Claude Code requests fail gracefully until the cap resets or is raised. Set limits per team workspace, not at the org level, for granular enforcement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 2: Multi-team attribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Charge-back setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Multi-team attribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Via MDM config

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip for implementation ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How to set it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set **OTEL_RESOURCE_ATTRIBUTES** per team scope in the MDM managed-settings profile. Every metric from devices in that scope carries the team label. Build a SIEM dashboard that groups cost.usage by the label. This is the charge-back architecture for multi-team rollouts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 3: Alert design

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Proactive monitoring

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Spend alert design

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel required

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip for implementation ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How to set it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Create a SIEM rule on **claude_code.cost.usage** that fires when the rolling daily or weekly total for a team label exceeds a threshold. Pair it with a Slack or email alert. This is proactive; the Admin API spend limit is the hard stop for when the alert is not enough.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 4: Approximation caveat

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Finance briefing note

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel cost is an estimate

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Always disclose

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip for the detail ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What to tell finance

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The cost.usage metric is a **client-side approximation**, not the billing figure. Use it for team allocation and trend monitoring. For the actual invoice, point finance to the API provider: Anthropic Console, AWS Bedrock billing, or GCP Vertex billing. Reconcile quarterly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Cost scenario**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4: Scored simulation + Course close

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Spend limits and controls**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Cost architecture decisions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three asks. Pick the right visibility layer each time.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A CTO, a finance team, and a security team each want something different from the cost data. Six points total.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost visibility · Three decisions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each stakeholder has a specific ask. The wrong surface either lacks the granularity they need or reports the wrong number. **Click a card to commit to a choice.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score · **0 / 6**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1: CTO wants total monthly spend overview

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 3 · Executive visibility

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CTO wants a monthly spend summary to share in the leadership review. They do not need per-team breakdown, just total spend by model. **Which surface fits?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Build a dashboard from the OTel cost.usage metric stream

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The SIEM receives cost.usage in real time. Build a dashboard that groups total spend by model over the month.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Direct the CTO to the Admin dashboard in Organization settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Admin dashboard shows Spend by model and feature as a visual overview. It is updated daily and requires no additional setup. Any Owner can share a screenshot or export the view.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pull a report from the API provider's billing console

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Anthropic Console or AWS Bedrock billing dashboard shows actual invoiced spend by model. This is the authoritative source.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 2: Finance needs per-team charge-back

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 2 of 3 · Finance team charge-back

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Finance wants to charge Claude Code spend back to the eight engineering teams using it. They need a monthly figure per team. **What do you set up?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Create eight workspaces and pull spend per workspace from the Analytics API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Analytics API returns spend by workspace. Eight workspaces, one per team, would produce eight cost figures to share with finance.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deploy OTEL_RESOURCE_ATTRIBUTES with team labels via MDM and build a SIEM query on cost.usage

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each team's managed-settings profile gets a team.id label. The SIEM groups cost.usage by team.id and exports a monthly total per team for finance.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Export monthly audit logs and calculate per-team spend from sign-in events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit logs show which users were active. Cross-reference user team membership with the Admin dashboard total to estimate per-team spend.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 3: Finance questions whether OTel cost matches the invoice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 3 of 3 · Finance reconciliation question

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The finance team flags that the monthly spend figure from the SIEM is 3% lower than the Anthropic Console invoice. **What do you tell them?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Escalate: the OTel pipeline may have dropped events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A 3% gap suggests OTel events were lost in transit. Check the SIEM for gaps in event time series and investigate the exporter configuration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Explain that the OTel figure is an estimate. The Console invoice is the authoritative billing number.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use the OTel cost metric for team allocation. For the actual invoice amount, always reference the API provider billing console. Reconcile quarterly and treat small variances as expected.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Switch finance to the Analytics API for spend reporting

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Analytics API provides aggregated spend data direct from the platform. It should align more closely with the Console billing figure than the OTel estimate.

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
> 0 / 6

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
> Course artifact · Lesson 6 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel Configuration + Dashboard Spec

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Build your artifact

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You've worked through every layer of the Claude Code observability stack. This final contribution adds the cost layer to your dashboard spec and completes the artifact — an **OTel config block** and a **four-panel dashboard spec** ready to hand to a client's DevOps lead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add the cost attribution panel to your dashboard spec: cost.usage by team per week, with model and query_source as secondary attributes. This is the panel that drives the chargeback conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Define the spend alert threshold for your client: the per-user monthly cap that should trigger a notification before the invoice arrives. Note whether you'll set this via the Admin API or the Admin Console.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Review your complete artifact: OTel config block plus four dashboard panels (sessions, active developers, token volume by model, cost by team). This is what you bring to the Day 1 DevOps handoff.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try this

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You've built a complete picture of how Claude Code deployments are observed, governed, and controlled. To put it into practice: set up Claude Code in three environments (local CLI, IDE, and dev container) and run a headless script end-to-end in each. Comparing the output across all three is how you get comfortable with the instrumentation patterns before you configure them for a client.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> COURSE CLOSE — Course 7 complete Administration and measurement · Complete You can now *see the whole operation.* Across this course, you built a complete picture of how a Claude Code deployment is observed, governed, and controlled. **OTel for execution events.** **Compliance API for conversation oversight.** **Audit logs for admin governance.** **Cost attribution for finance and charge-back.** These are the surfaces your clients will ask about on every engagement, and you now know which question belongs to which surface. Next course Delivery Methodology Delivery Methodology takes you through the full arc of a Claude Code activation: scoping the engagement, running a productive pilot, managing rollout, and structuring the handoff so the client keeps going after the engagement closes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
