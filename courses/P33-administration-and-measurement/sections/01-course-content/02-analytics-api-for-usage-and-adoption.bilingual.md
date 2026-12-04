# 1.2 — Analytics API for usage and adoption
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Administration and Measurement · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/administration-and-measurement/486620
- **Bản tiếng Anh nguyên gốc:** [`02-analytics-api-for-usage-and-adoption.en.md`](./02-analytics-api-for-usage-and-adoption.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 6 · ADMINISTRATION AND MEASUREMENT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## If you can't measure it, you can't defend it
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can pull adoption data from the Admin Console and OTel pipeline, score the deployment against four standard metrics, and run a Day 30 readout that holds up in the room.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The measurement stack

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two tools. One question each.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Code generates two distinct types of data. The Admin Console gives you adoption signals without any setup. The OTel pipeline gives you engineering metrics and business case anchors, but requires configuration first.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Most Day 30 readouts run entirely off the Admin Console. The OTel pipeline becomes important when the client needs data in their own dashboards, when you need code output metrics to build an ROI case, or when the deployment is large enough that per-developer cost tracking matters at scale.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin Console

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No-code adoption dashboard

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Available to Owners immediately after deployment. Navigate to **Settings > Analytics**. Shows daily active users, seat utilization, and org-level spend. Per-developer cost tracking requires OTel. No environment variable, no backend, no config file. Best for: Day 7, Day 14, and Day 30 readouts. Champion briefings. Any time you need adoption data in five minutes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin Console

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What you can pull

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Daily and weekly active users
> - Sessions per user over time
> - Org-level spend (per-user cost requires OTel)
> - Seat assignment and utilization rate

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel Pipeline

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Programmatic telemetry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set **CLAUDE_CODE_ENABLE_TELEMETRY=1** in the developer environment. Exports to console by default. Route to Prometheus, Grafana, or any OTLP-compatible backend for dashboards. Deploy org-wide via **managed-settings.json**. Best for: engineering metrics, ROI models, and large deployments where per-developer cost tracking matters.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel Pipeline

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Key metrics available

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **session.count** and **active_time.total**
> - **lines_of_code.count** and **commit.count**
> - **pull_request.count**
> - **cost.usage** and **token.usage**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Analytics Chat** is also available in the Admin Console — a conversational interface for querying usage data without writing reports or exporting CSVs. Ask "which teams had the highest session counts last week?" directly in the console. It surfaces the same underlying data as the Analytics dashboard; the interface is what changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Admin Console answers **"Is it working?"** The OTel pipeline answers **"Is it working for the business?"**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The four scorecard metrics

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four numbers. One story.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are the metrics that go into a Day 30 readout. Flip each card for the watch-out and data source.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 1: DAU

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adoption signal

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> DAU

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Target: 60% by Week 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see the watch-out ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Watch for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A plateau below 50% in Week 2 is an early warning signal. DAU below 40% at Week 4 means the rollout has a change management problem, not a product problem. **Where to find it:** Admin Console > Analytics > Active users.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 2: Sessions per User

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement depth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sessions / User

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Target: 2-3 per day

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see the watch-out ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Watch for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sessions below 1.5/day suggest developers are opening Claude Code but not building it into their workflow. Pair this number with active_time.total for a fuller picture. **Where to find it:** Admin Console or OTel **active_time.total**.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 3: Week 2 Retention

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Stickiness signal

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Wk 2 Retention

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Target: 80%+ past Week 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see the watch-out ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Watch for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Drop-off after the first week is common; it often reflects novelty wearing off rather than a product failure. Retention below 80% past Week 2 predicts churn at expansion. **Where to find it:** Admin Console cohort view.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 4: Cost per Developer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Business case anchor

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost / Developer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Track weekly

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see the watch-out ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Watch for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost spikes without a matching increase in sessions or output signal runaway usage or a misconfigured spend limit. This number anchors the ROI conversation. **Where to find it:** Admin Console > Billing or OTel **cost.usage**.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The super-user pattern

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In most deployments, **10 to 15 developers drive a disproportionate share of cost and output**. If cost spikes without a matching increase in adoption, look at the per-developer breakdown first — not the aggregate. The lever is model matching: workflows that don't need frontier-model capability can route to a lighter model. That conversation belongs in the Week 4 readout, not after a billing surprise.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deploying OTel

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three exporter paths. Pick the one that fits the client's stack.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The OTel pipeline routes telemetry from Claude Code to wherever the client wants it. The exporter you choose depends on their existing observability infrastructure and how many developers are in scope.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Console Debug

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prometheus Standard

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise OTLP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 1: Console

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Console exporter

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The default. Set one environment variable and telemetry prints to the developer's terminal. No backend required. Use this to verify the pipeline is working before committing to a backend configuration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Enable telemetry (exports to console by default) CLAUDE_CODE_ENABLE_TELEMETRY=1
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **For developers only.** Confirm metrics are flowing before the team invests time in a backend exporter configuration. If session.count and cost.usage appear in the console, the pipeline is working.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 2: Prometheus

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prometheus exporter

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The standard path for clients running Grafana or an existing Prometheus stack. Exposes a scrape endpoint on each developer machine. Suitable for engineering teams that already operate their own observability infrastructure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE_CODE_ENABLE_TELEMETRY=1 OTEL_METRICS_EXPORTER=prometheus OTEL_EXPORTER_PROMETHEUS_PORT=9464

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Requires per-machine setup** unless deployed via a startup script or MDM. For teams over 20 developers, move to the OTLP path with managed-settings.json for consistent rollout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 3: Enterprise OTLP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise OTLP

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The org-wide deployment path. Configure the telemetry endpoint in managed-settings.json and it applies to every developer machine automatically. Preferred for deployments over 50 developers or any engagement where consistency and central control matter.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> managed-settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> // Add to your managed-settings.json { "telemetry": { "enabled": true, "otlpEndpoint": "https://otel.your-backend.com" } }

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Deploy before developers install Claude Code.** Telemetry configuration in managed-settings.json cannot be overridden by individual developers. This is the right path for any enterprise-grade deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Day 30 readout

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four steps from raw data to a champion brief
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The readout is not a data dump. It is a structured conversation that answers one question: does the deployment justify expansion? The sequence matters. Data without framing loses the room.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lock baselines (*Day 1 or pre-kickoff*)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Capture developer velocity metrics before deployment starts: tickets closed per sprint, PRs per developer, self-reported time on repetitive tasks. If you miss this window, note it in the readout and flag it as a recommendation for the next rollout. A readout without a baseline can still make the case, but it cannot make the before/after case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pull Week 4 data from the Admin Console

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Navigate to **Settings > Analytics**. Pull DAU, sessions per user, and Week 2 retention cohort for the four-week period. Export to CSV if the client needs to distribute the data internally. Cross-reference cost.usage from OTel if the pipeline was deployed for per-developer cost data.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Structure the scorecard

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Rate each of the four metrics **Green** (at or above target), **Amber** (within 15% of target), or **Red** (below threshold). Write one sentence per metric explaining what the number means and what drives it. Do not present raw numbers without context. A champion who sees "DAU: 52%" without context will not know if that is good or bad.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Brief the champion

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lead with the headline: overall Green, Amber, or Red. Follow with the metric that most directly supports the expansion decision. Hold the detail for questions. If any metric is Red, come with a remediation plan, not just a number. The champion needs to leave the room knowing what happens next, not just what happened.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 5: SCORED SCENARIO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · The Day 28 crunch

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Readout in 48 hours. Four decisions.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Day 28. The champion brief is in two days. The data is in. Four calls to make before you walk into that room. Eight points total.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 28 · Champion readout prep

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You are preparing the Day 30 champion brief. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score · **0** / 8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 4 · Pulling adoption data

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You need this week's adoption numbers for the brief. The OTel pipeline was not deployed. **Where do you go first?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin Console > Analytics

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The no-code dashboard available to all Owners. DAU, sessions, cost, and seat utilization are all there without any additional setup.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask the developer lead for a headcount of active users

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The developer lead has a good sense of who is actively using Claude Code on the team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set up the OTel Prometheus exporter now and pull data from there

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Getting the pipeline in place before the readout means the client will have a permanent dashboard in place before the readout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 2 of 4 · Reading the numbers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin Console returns: **DAU 48%, sessions/user 1.6/day, Week 2 retention 84%.** OTel pipeline returns **cost/dev $3.10/day.** Targets were 60% DAU, 2-3 sessions, 80% retention. How do you characterize this in the scorecard?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Amber on DAU and sessions. Green on retention and cost. Present a push plan for the gaps.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two metrics are behind target, two are solid. Name the gap, explain it, and come with a plan to close it before expansion.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Green overall. Retention is strong and cost is low. The numbers tell a good story.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The pilot is healthy. Lead with what is working and frame DAU as room to grow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Red. DAU is 12 points off target in Week 4. Recommend a pilot extension before expansion.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Missing the primary adoption target this late in the pilot is a serious signal. Better to delay expansion than to scale a deployment that is not landing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 3 of 4 · Missing baselines

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The client did not capture developer velocity metrics before deployment. The champion asks for a before/after comparison. **How do you handle it?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Present absolute progress against the four scorecard targets. Note the baseline gap and recommend capturing it at the next rollout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The data you have is reliable. Build the readout around what you can defend, and flag the baseline recommendation as a process improvement for expansion.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask developers to estimate their pre-deployment velocity and use those estimates as the baseline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developer memory is imperfect but it is better than nothing. Averaged across the team, estimates give a reasonable approximation of the starting point.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Delay the readout by one week so developers can work without Claude Code and create a retrospective baseline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A one-week delay is a small cost for having clean before/after data. The champion will appreciate the rigor.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 4 of 4 · The ROI question

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The champion asks: **"This looks reasonable but how do I justify the annual cost to the CFO?"** DAU is 48%, sessions 1.6/day, cost $3.10/dev/day. What is your frame?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anchor to cost per session against developer time cost. At $3.10/day and 1.6 sessions, that is under $2 per AI-assisted work session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compare that to the fully loaded hourly cost of a developer. The CFO will do that math. Your job is to give them the right inputs, not the conclusion.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developers using Claude Code 1.6 times a day are more productive. The cost pays for itself in velocity gains.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Productivity is the right frame. Claude Code reduces time on repetitive tasks and accelerates code review and documentation cycles.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The ROI is hard to measure precisely at this stage. We need more data before making a cost argument.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Being rigorous about what we can and cannot claim will build more trust with the CFO than overstating the case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps SCORE PANEL

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Debrief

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
> Course artifact · Lesson 2 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OTel Configuration + Dashboard Spec

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Build your artifact: dashboard panels

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You've seen which metrics the Admin Console and OTel pipeline surface. This contribution is the **dashboard spec** — the panels your client will use to run the Day 30 readout. You'll add the cost layer in Lesson 6.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Define two dashboard panels: sessions per developer and active developer count. For each, note the data source (Admin Console or OTel pipeline), the grouping attribute, and the reporting window (daily or weekly).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add a third panel for token volume by model. Note which model attribute the metric carries and what it tells you about workload distribution.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flag which panels require OTel to be deployed versus which are available from the Admin Console on Day 1. The client needs to know before kickoff if the data gap exists.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Data source note: the Anthropic Analytics API surfaces aggregate usage data for general Claude (claude.ai). For Claude Code deployments specifically, session and cost metrics come via the OTel pipeline or the Admin Console — not the Analytics API. Use OTel or Admin Console as the source in your dashboard spec.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 2 OF 6 COMPLETE The data is there. *Now go get the room.* You know which tool gives you adoption data without setup, which four metrics go into the Day 30 scorecard, how to deploy the OTel pipeline at org scale, and how to structure the champion brief. **The Admin Console** is your first stop. **The scorecard** is your frame. The readout is yours to run. UP NEXT · LESSON 3 Audit logs and compliance reporting The adoption data is in the scorecard. Lesson 3 covers the audit log infrastructure that supports security reviews, compliance questionnaires, and data residency requirements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
