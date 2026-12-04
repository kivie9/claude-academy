# 1.2 — Analytics API for usage and adoption

- **Source:** https://anthropic-partners.skilljar.com/administration-and-measurement/486620

---

HERO

LESSON 2 OF 6 · ADMINISTRATION AND MEASUREMENT

## If you can't measure it, you can't defend it

By the end of this lesson you can pull adoption data from the Admin Console and OTel pipeline, score the deployment against four standard metrics, and run a Day 30 readout that holds up in the room.

TOPIC 1

The measurement stack

## Two tools. One question each.

Claude Code generates two distinct types of data. The Admin Console gives you adoption signals without any setup. The OTel pipeline gives you engineering metrics and business case anchors, but requires configuration first.

Most Day 30 readouts run entirely off the Admin Console. The OTel pipeline becomes important when the client needs data in their own dashboards, when you need code output metrics to build an ROI case, or when the deployment is large enough that per-developer cost tracking matters at scale.

Admin Console

No-code adoption dashboard

Available to Owners immediately after deployment. Navigate to **Settings > Analytics**. Shows daily active users, seat utilization, and org-level spend. Per-developer cost tracking requires OTel. No environment variable, no backend, no config file. Best for: Day 7, Day 14, and Day 30 readouts. Champion briefings. Any time you need adoption data in five minutes.

Admin Console

What you can pull

- Daily and weekly active users

- Sessions per user over time

- Org-level spend (per-user cost requires OTel)

- Seat assignment and utilization rate

OTel Pipeline

Programmatic telemetry

Set **CLAUDE_CODE_ENABLE_TELEMETRY=1** in the developer environment. Exports to console by default. Route to Prometheus, Grafana, or any OTLP-compatible backend for dashboards. Deploy org-wide via **managed-settings.json**. Best for: engineering metrics, ROI models, and large deployments where per-developer cost tracking matters.

OTel Pipeline

Key metrics available

- **session.count** and **active_time.total**

- **lines_of_code.count** and **commit.count**

- **pull_request.count**

- **cost.usage** and **token.usage**

**Analytics Chat** is also available in the Admin Console — a conversational interface for querying usage data without writing reports or exporting CSVs. Ask "which teams had the highest session counts last week?" directly in the console. It surfaces the same underlying data as the Analytics dashboard; the interface is what changes.

Working rule

The Admin Console answers **"Is it working?"** The OTel pipeline answers **"Is it working for the business?"**

TOPIC 2

The four scorecard metrics

## Four numbers. One story.

These are the metrics that go into a Day 30 readout. Flip each card for the watch-out and data source.

Card 1: DAU

Adoption signal

DAU

Target: 60% by Week 3

Flip to see the watch-out ›

Watch for

A plateau below 50% in Week 2 is an early warning signal. DAU below 40% at Week 4 means the rollout has a change management problem, not a product problem. **Where to find it:** Admin Console > Analytics > Active users.

Card 2: Sessions per User

Engagement depth

Sessions / User

Target: 2-3 per day

Flip to see the watch-out ›

Watch for

Sessions below 1.5/day suggest developers are opening Claude Code but not building it into their workflow. Pair this number with active_time.total for a fuller picture. **Where to find it:** Admin Console or OTel **active_time.total**.

Card 3: Week 2 Retention

Stickiness signal

Wk 2 Retention

Target: 80%+ past Week 2

Flip to see the watch-out ›

Watch for

Drop-off after the first week is common; it often reflects novelty wearing off rather than a product failure. Retention below 80% past Week 2 predicts churn at expansion. **Where to find it:** Admin Console cohort view.

Card 4: Cost per Developer

Business case anchor

Cost / Developer

Track weekly

Flip to see the watch-out ›

Watch for

Cost spikes without a matching increase in sessions or output signal runaway usage or a misconfigured spend limit. This number anchors the ROI conversation. **Where to find it:** Admin Console > Billing or OTel **cost.usage**.

The super-user pattern

In most deployments, **10 to 15 developers drive a disproportionate share of cost and output**. If cost spikes without a matching increase in adoption, look at the per-developer breakdown first — not the aggregate. The lever is model matching: workflows that don't need frontier-model capability can route to a lighter model. That conversation belongs in the Week 4 readout, not after a billing surprise.

TOPIC 3

Deploying OTel

## Three exporter paths. Pick the one that fits the client's stack.

The OTel pipeline routes telemetry from Claude Code to wherever the client wants it. The exporter you choose depends on their existing observability infrastructure and how many developers are in scope.

Console Debug

Prometheus Standard

Enterprise OTLP

Panel 1: Console

01

Console exporter

The default. Set one environment variable and telemetry prints to the developer's terminal. No backend required. Use this to verify the pipeline is working before committing to a backend configuration.

Configuration

# Enable telemetry (exports to console by default) CLAUDE_CODE_ENABLE_TELEMETRY=1

**For developers only.** Confirm metrics are flowing before the team invests time in a backend exporter configuration. If session.count and cost.usage appear in the console, the pipeline is working.

Panel 2: Prometheus

02

Prometheus exporter

The standard path for clients running Grafana or an existing Prometheus stack. Exposes a scrape endpoint on each developer machine. Suitable for engineering teams that already operate their own observability infrastructure.

Configuration

CLAUDE_CODE_ENABLE_TELEMETRY=1 OTEL_METRICS_EXPORTER=prometheus OTEL_EXPORTER_PROMETHEUS_PORT=9464

**Requires per-machine setup** unless deployed via a startup script or MDM. For teams over 20 developers, move to the OTLP path with managed-settings.json for consistent rollout.

Panel 3: Enterprise OTLP

03

Enterprise OTLP

The org-wide deployment path. Configure the telemetry endpoint in managed-settings.json and it applies to every developer machine automatically. Preferred for deployments over 50 developers or any engagement where consistency and central control matter.

managed-settings.json

// Add to your managed-settings.json { "telemetry": { "enabled": true, "otlpEndpoint": "https://otel.your-backend.com" } }

**Deploy before developers install Claude Code.** Telemetry configuration in managed-settings.json cannot be overridden by individual developers. This is the right path for any enterprise-grade deployment.

TOPIC 4

The Day 30 readout

## Four steps from raw data to a champion brief

The readout is not a data dump. It is a structured conversation that answers one question: does the deployment justify expansion? The sequence matters. Data without framing loses the room.

1

Lock baselines (*Day 1 or pre-kickoff*)

Capture developer velocity metrics before deployment starts: tickets closed per sprint, PRs per developer, self-reported time on repetitive tasks. If you miss this window, note it in the readout and flag it as a recommendation for the next rollout. A readout without a baseline can still make the case, but it cannot make the before/after case.

2

Pull Week 4 data from the Admin Console

Navigate to **Settings > Analytics**. Pull DAU, sessions per user, and Week 2 retention cohort for the four-week period. Export to CSV if the client needs to distribute the data internally. Cross-reference cost.usage from OTel if the pipeline was deployed for per-developer cost data.

3

Structure the scorecard

Rate each of the four metrics **Green** (at or above target), **Amber** (within 15% of target), or **Red** (below threshold). Write one sentence per metric explaining what the number means and what drives it. Do not present raw numbers without context. A champion who sees "DAU: 52%" without context will not know if that is good or bad.

4

Brief the champion

Lead with the headline: overall Green, Amber, or Red. Follow with the metric that most directly supports the expansion decision. Hold the detail for questions. If any metric is Red, come with a remediation plan, not just a number. The champion needs to leave the room knowing what happens next, not just what happened.

TOPIC 5: SCORED SCENARIO

Scenario · The Day 28 crunch

## Readout in 48 hours. Four decisions.

Day 28. The champion brief is in two days. The data is in. Four calls to make before you walk into that room. Eight points total.

Simulation

Day 28 · Champion readout prep

You are preparing the Day 30 champion brief. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

Score · **0** / 8

STEP 1

1

Decision 1 of 4 · Pulling adoption data

You need this week's adoption numbers for the brief. The OTel pipeline was not deployed. **Where do you go first?**

Choose your move

A

Admin Console > Analytics

The no-code dashboard available to all Owners. DAU, sessions, cost, and seat utilization are all there without any additional setup.

Select

B

Ask the developer lead for a headcount of active users

The developer lead has a good sense of who is actively using Claude Code on the team.

Select

C

Set up the OTel Prometheus exporter now and pull data from there

Getting the pipeline in place before the readout means the client will have a permanent dashboard in place before the readout.

Select

STEP 2

2

Decision 2 of 4 · Reading the numbers

Admin Console returns: **DAU 48%, sessions/user 1.6/day, Week 2 retention 84%.** OTel pipeline returns **cost/dev $3.10/day.** Targets were 60% DAU, 2-3 sessions, 80% retention. How do you characterize this in the scorecard?

Choose your move

A

Amber on DAU and sessions. Green on retention and cost. Present a push plan for the gaps.

Two metrics are behind target, two are solid. Name the gap, explain it, and come with a plan to close it before expansion.

Select

B

Green overall. Retention is strong and cost is low. The numbers tell a good story.

The pilot is healthy. Lead with what is working and frame DAU as room to grow.

Select

C

Red. DAU is 12 points off target in Week 4. Recommend a pilot extension before expansion.

Missing the primary adoption target this late in the pilot is a serious signal. Better to delay expansion than to scale a deployment that is not landing.

Select

STEP 3

3

Decision 3 of 4 · Missing baselines

The client did not capture developer velocity metrics before deployment. The champion asks for a before/after comparison. **How do you handle it?**

Choose your move

A

Present absolute progress against the four scorecard targets. Note the baseline gap and recommend capturing it at the next rollout.

The data you have is reliable. Build the readout around what you can defend, and flag the baseline recommendation as a process improvement for expansion.

Select

B

Ask developers to estimate their pre-deployment velocity and use those estimates as the baseline.

Developer memory is imperfect but it is better than nothing. Averaged across the team, estimates give a reasonable approximation of the starting point.

Select

C

Delay the readout by one week so developers can work without Claude Code and create a retrospective baseline.

A one-week delay is a small cost for having clean before/after data. The champion will appreciate the rigor.

Select

STEP 4

4

Decision 4 of 4 · The ROI question

The champion asks: **"This looks reasonable but how do I justify the annual cost to the CFO?"** DAU is 48%, sessions 1.6/day, cost $3.10/dev/day. What is your frame?

Choose your move

A

Anchor to cost per session against developer time cost. At $3.10/day and 1.6 sessions, that is under $2 per AI-assisted work session.

Compare that to the fully loaded hourly cost of a developer. The CFO will do that math. Your job is to give them the right inputs, not the conclusion.

Select

B

Developers using Claude Code 1.6 times a day are more productive. The cost pays for itself in velocity gains.

Productivity is the right frame. Claude Code reduces time on repetitive tasks and accelerates code review and documentation cycles.

Select

C

The ROI is hard to measure precisely at this stage. We need more data before making a cost argument.

Being rigorous about what we can and cannot claim will build more trust with the CFO than overstating the case.

Select

/cs-sim-steps SCORE PANEL

Debrief

0 / 8

The path you took

Run the scenario again

/cs-sim

Artifact

Course artifact · Lesson 2 contribution

OTel Configuration + Dashboard Spec

Build your artifact: dashboard panels

You've seen which metrics the Admin Console and OTel pipeline surface. This contribution is the **dashboard spec** — the panels your client will use to run the Day 30 readout. You'll add the cost layer in Lesson 6.

1.

Define two dashboard panels: sessions per developer and active developer count. For each, note the data source (Admin Console or OTel pipeline), the grouping attribute, and the reporting window (daily or weekly).

2.

Add a third panel for token volume by model. Note which model attribute the metric carries and what it tells you about workload distribution.

3.

Flag which panels require OTel to be deployed versus which are available from the Admin Console on Day 1. The client needs to know before kickoff if the data gap exists.

*Data source note: the Anthropic Analytics API surfaces aggregate usage data for general Claude (claude.ai). For Claude Code deployments specifically, session and cost metrics come via the OTel pipeline or the Admin Console — not the Analytics API. Use OTel or Admin Console as the source in your dashboard spec.*

LESSON CLOSE LESSON 2 OF 6 COMPLETE The data is there. *Now go get the room.* You know which tool gives you adoption data without setup, which four metrics go into the Day 30 scorecard, how to deploy the OTel pipeline at org scale, and how to structure the champion brief. **The Admin Console** is your first stop. **The scorecard** is your frame. The readout is yours to run. UP NEXT · LESSON 3 Audit logs and compliance reporting The adoption data is in the scorecard. Lesson 3 covers the audit log infrastructure that supports security reviews, compliance questionnaires, and data residency requirements.
